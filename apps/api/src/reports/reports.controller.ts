import { Controller, Get, UseGuards } from "@nestjs/common";
import { AuthGuard } from "../identity/auth.guard";
import { Permissions } from "../identity/permissions.decorator";
import { PermissionsGuard } from "../identity/permissions.guard";
import { ReportsService } from "./reports.service";

type ReportsSummaryDto = {
  orders: {
    total: number;
    byStatus: Record<string, number>;
    revenueMinor: number;
    currency: "IRR";
  };
  leads: {
    total: number;
    open: number;
    byStatus: Record<string, number>;
  };
  inventory: {
    skuCount: number;
    lowStock: number;
    outOfStock: number;
    lowStockItems: Array<{ sku: string; productName: string; available: number }>;
  };
  generatedAt: string;
};

@Controller()
export class ReportsController {
  constructor(private readonly reports: ReportsService) {}

  @Get("admin/reports/summary")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("order:read:any")
  summary(): Promise<ReportsSummaryDto> {
    return this.reports.summary();
  }
}
