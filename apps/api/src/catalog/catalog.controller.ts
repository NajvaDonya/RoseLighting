import {
  Body,
  Controller,
  Delete,
  Get,
  Header,
  Param,
  Patch,
  Post,
  Query,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { memoryStorage } from "multer";
import type { Response } from "express";
import { CatalogService } from "./catalog.service";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import { AuthGuard } from "../identity/auth.guard";
import { PermissionsGuard } from "../identity/permissions.guard";
import { Permissions } from "../identity/permissions.decorator";

@Controller()
export class CatalogController {
  constructor(private readonly catalog: CatalogService) {}

  @Get("categories")
  listCategories() {
    return this.catalog.listCategories();
  }

  @Get("products")
  listProducts(
    @Query("categorySlug") categorySlug?: string,
    @Query("cursor") cursor?: string,
    @Query("q") q?: string,
  ) {
    return this.catalog.listProducts(categorySlug, cursor, q);
  }

  @Get("search")
  search(
    @Query("q") q?: string,
    @Query("categorySlug") categorySlug?: string,
    @Query("cursor") cursor?: string,
  ) {
    return this.catalog.listProducts(categorySlug, cursor, q);
  }

  @Get("products/:slug")
  getProduct(@Param("slug") slug: string) {
    return this.catalog.getBySlug(slug);
  }

  @Get("admin/products/import/template")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("product:create:any")
  @Header("Content-Type", "text/csv; charset=utf-8")
  @Header("Content-Disposition", 'attachment; filename="products-template.csv"')
  downloadImportTemplate(@Res() res: Response) {
    const csv = this.catalog.getProductImportTemplateCsv();
    res.send(csv);
  }

  @Post("admin/products/import")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("product:create:any")
  @UseInterceptors(
    FileInterceptor("file", {
      storage: memoryStorage(),
      limits: { fileSize: 2 * 1024 * 1024 },
    }),
  )
  importProducts(@UploadedFile() file: Express.Multer.File) {
    return this.catalog.importProductsFromCsv(file);
  }

  @Post("admin/products")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("product:create:any")
  createProduct(@Body() dto: CreateProductDto) {
    return this.catalog.createProduct(dto);
  }

  @Patch("admin/products/:id")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("product:update:any")
  updateProduct(@Param("id") id: string, @Body() dto: UpdateProductDto) {
    return this.catalog.updateProduct(id, dto);
  }

  @Delete("admin/products/:id")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("product:update:any")
  deleteProduct(@Param("id") id: string) {
    return this.catalog.deleteProduct(id);
  }
}
