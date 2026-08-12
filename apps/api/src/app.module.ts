import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PlatformModule } from "./platform/platform.module";
import { IdentityModule } from "./identity/identity.module";
import { CatalogModule } from "./catalog/catalog.module";
import { InventoryModule } from "./inventory/inventory.module";
import { CommerceModule } from "./commerce/commerce.module";
import { OrderingModule } from "./ordering/ordering.module";
import { MediaModule } from "./media/media.module";
import { SuppliersModule } from "./suppliers/suppliers.module";
import { SettingsModule } from "./settings/settings.module";
import { UsersModule } from "./users/users.module";
import { NotificationsModule } from "./notifications/notifications.module";
import { WishlistModule } from "./wishlist/wishlist.module";
import { LeadsModule } from "./leads/leads.module";
import { CmsModule } from "./cms/cms.module";
import { CollectionsModule } from "./collections/collections.module";
import { ProjectsModule } from "./projects/projects.module";
import { ReportsModule } from "./reports/reports.module";
import { CorrelationMiddleware } from "./platform/correlation.middleware";
import { RateLimitMiddleware } from "./platform/rate-limit.middleware";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [".env", "../../.env"],
    }),
    PlatformModule,
    NotificationsModule,
    IdentityModule,
    CatalogModule,
    InventoryModule,
    CommerceModule,
    OrderingModule,
    MediaModule,
    SuppliersModule,
    SettingsModule,
    UsersModule,
    WishlistModule,
    LeadsModule,
    CmsModule,
    CollectionsModule,
    ProjectsModule,
    ReportsModule,
  ],
  providers: [CorrelationMiddleware, RateLimitMiddleware],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(CorrelationMiddleware, RateLimitMiddleware)
      .forRoutes("*");
  }
}
