import { HttpStatus, Injectable } from "@nestjs/common";
import { InventoryMovementType, Prisma } from "@rose-lighting/database";
import { PrismaService } from "../platform/prisma.service";
import { problem } from "../platform/http-error";
import {
  applyRelease,
  applyReserve,
  applySale,
} from "./inventory.math";

@Injectable()
export class InventoryService {
  constructor(private readonly prisma: PrismaService) {}

  private async getMainInventory(
    tx: Prisma.TransactionClient,
    variantId: string,
  ) {
    const warehouse = await tx.warehouse.findUnique({ where: { code: "MAIN" } });
    if (!warehouse) {
      throw problem(HttpStatus.CONFLICT, "STATE_CONFLICT", "MAIN warehouse missing");
    }
    const inv = await tx.inventory.findUnique({
      where: {
        warehouseId_variantId: {
          warehouseId: warehouse.id,
          variantId,
        },
      },
    });
    if (!inv) {
      throw problem(HttpStatus.CONFLICT, "STATE_CONFLICT", "Inventory row missing");
    }
    return inv;
  }

  async reserve(
    variantId: string,
    quantity: number,
    orderId?: string,
    tx?: Prisma.TransactionClient,
  ) {
    const run = async (client: Prisma.TransactionClient) => {
      const inv = await this.getMainInventory(client, variantId);
      let next;
      try {
        next = applyReserve(inv, quantity);
      } catch {
        throw problem(
          HttpStatus.CONFLICT,
          "INSUFFICIENT_STOCK",
          "Not enough available inventory",
        );
      }
      await client.inventory.update({
        where: { id: inv.id },
        data: { reserved: next.reserved },
      });
      await client.inventoryMovement.create({
        data: {
          inventoryId: inv.id,
          type: InventoryMovementType.RESERVE,
          quantity,
          reason: "order-reserve",
          orderId,
        },
      });
    };
    if (tx) return run(tx);
    return this.prisma.$transaction(run);
  }

  async release(
    variantId: string,
    quantity: number,
    orderId?: string,
    tx?: Prisma.TransactionClient,
  ) {
    const run = async (client: Prisma.TransactionClient) => {
      const inv = await this.getMainInventory(client, variantId);
      let next;
      try {
        next = applyRelease(inv, quantity);
      } catch {
        throw problem(
          HttpStatus.CONFLICT,
          "STATE_CONFLICT",
          "Cannot release more than reserved",
        );
      }
      await client.inventory.update({
        where: { id: inv.id },
        data: { reserved: next.reserved },
      });
      await client.inventoryMovement.create({
        data: {
          inventoryId: inv.id,
          type: InventoryMovementType.RELEASE,
          quantity,
          reason: "order-release",
          orderId,
        },
      });
    };
    if (tx) return run(tx);
    return this.prisma.$transaction(run);
  }

  async sale(
    variantId: string,
    quantity: number,
    orderId?: string,
    tx?: Prisma.TransactionClient,
  ) {
    const run = async (client: Prisma.TransactionClient) => {
      const inv = await this.getMainInventory(client, variantId);
      let next;
      try {
        next = applySale(inv, quantity);
      } catch {
        throw problem(
          HttpStatus.CONFLICT,
          "STATE_CONFLICT",
          "Cannot complete sale against inventory",
        );
      }
      await client.inventory.update({
        where: { id: inv.id },
        data: { onHand: next.onHand, reserved: next.reserved },
      });
      await client.inventoryMovement.create({
        data: {
          inventoryId: inv.id,
          type: InventoryMovementType.SALE,
          quantity,
          reason: "payment-succeeded",
          orderId,
        },
      });
    };
    if (tx) return run(tx);
    return this.prisma.$transaction(run);
  }
}
