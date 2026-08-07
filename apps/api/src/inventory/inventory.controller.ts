import { Body, Controller, Get, HttpStatus, Post, Req, UseGuards } from "@nestjs/common";

import { InventoryMovementType, ProductStatus } from "@rose-lighting/database";

import { AuthGuard, type AuthRequest } from "../identity/auth.guard";

import { PermissionsGuard } from "../identity/permissions.guard";

import { Permissions } from "../identity/permissions.decorator";

import { PrismaService } from "../platform/prisma.service";

import { problem } from "../platform/http-error";

import { AdjustInventoryDto } from "./dto/adjust-inventory.dto";



@Controller("admin/inventory")

@UseGuards(AuthGuard, PermissionsGuard)

export class InventoryController {

  constructor(private readonly prisma: PrismaService) {}



  @Get()

  @Permissions("inventory:read:any")

  async list() {

    const rows = await this.prisma.inventory.findMany({
      where: {
        variant: {
          deletedAt: null,
          product: {
            deletedAt: null,
            status: ProductStatus.ACTIVE,
          },
        },
      },

      include: {

        variant: { include: { product: true } },

        warehouse: true,

      },

      orderBy: { variant: { sku: "asc" } },

    });

    return {

      data: rows.map((r) => ({

        sku: r.variant.sku,

        productName: r.variant.product.nameFa,

        warehouseCode: r.warehouse.code,

        onHand: r.onHand,

        reserved: r.reserved,

        available: r.onHand - r.reserved,

      })),

    };

  }



  @Post("adjust")

  @Permissions("inventory:update:any")

  async adjust(@Req() req: AuthRequest, @Body() dto: AdjustInventoryDto) {

    const variant = await this.prisma.productVariant.findFirst({

      where: {
        sku: dto.sku,
        deletedAt: null,
        product: {
          deletedAt: null,
          status: ProductStatus.ACTIVE,
        },
      },

    });

    if (!variant) {

      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "SKU not found");

    }



    const warehouse = await this.prisma.warehouse.findUnique({

      where: { code: dto.warehouseCode ?? "MAIN" },

    });

    if (!warehouse) {

      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "Warehouse not found");

    }



    const inv = await this.prisma.inventory.findUnique({

      where: {

        warehouseId_variantId: {

          warehouseId: warehouse.id,

          variantId: variant.id,

        },

      },

    });

    if (!inv) {

      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "Inventory row missing");

    }



    const nextOnHand = inv.onHand + dto.delta;

    if (nextOnHand < 0 || nextOnHand < inv.reserved) {

      throw problem(

        HttpStatus.CONFLICT,

        "STATE_CONFLICT",

        "Adjustment would make onHand negative or below reserved",

      );

    }



    await this.prisma.$transaction(async (tx) => {

      await tx.inventory.update({

        where: { id: inv.id },

        data: { onHand: nextOnHand },

      });

      await tx.inventoryMovement.create({

        data: {

          inventoryId: inv.id,

          type: InventoryMovementType.ADJUSTMENT,

          quantity: Math.abs(dto.delta),

          reason: dto.reason ?? "admin-adjust",

        },

      });

      await tx.auditLog.create({

        data: {

          actorId: req.user!.sub,

          action: "inventory.adjust",

          target: `inventory:${inv.id}`,

          outcome: "success",

          metadata: { sku: dto.sku, delta: dto.delta, reason: dto.reason ?? null },

        },

      });

    });



    return {

      sku: dto.sku,

      onHand: nextOnHand,

      reserved: inv.reserved,

      available: nextOnHand - inv.reserved,

    };

  }

}


