import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import { Test, TestingModule } from "@nestjs/testing";
import { INestApplication, ValidationPipe } from "@nestjs/common";
import request from "supertest";
import { AppModule } from "../../src/app.module";
import { ProblemFilter } from "../../src/platform/problem.filter";

const OTP_CODE = process.env.OTP_DEV_CODE ?? "123456";

describe("purchase flow integration", () => {
  let app: INestApplication | undefined;
  let initError: string | undefined;

  before(async () => {
    if (!process.env.DATABASE_URL) {
      initError = "DATABASE_URL not set";
      return;
    }
    try {
      const moduleFixture: TestingModule = await Test.createTestingModule({
        imports: [AppModule],
      }).compile();

      app = moduleFixture.createNestApplication();
      app.setGlobalPrefix("api/v1");
      app.useGlobalPipes(
        new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true }),
      );
      app.useGlobalFilters(new ProblemFilter());
      await app.init();

      const health = await request(app.getHttpServer()).get("/api/v1/health");
      if (health.status !== 200) {
        initError = `Postgres unreachable (health ${health.status}) — start docker compose`;
        await app.close();
        app = undefined;
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      initError = /ECONNREFUSED|Can't reach database|P1001/i.test(msg)
        ? "Postgres unreachable — start docker compose"
        : msg;
      try {
        await app?.close();
      } catch {
        /* ignore */
      }
      app = undefined;
    }
  });

  after(async () => {
    try {
      await app?.close();
    } catch {
      /* ignore */
    }
  });

  it("OTP → cart → checkout → sandbox pay", async (t) => {
    if (!app) {
      t.skip(initError || "API unavailable");
      return;
    }

    const phone = `+98912${String(Date.now()).slice(-7)}`;
    await request(app.getHttpServer())
      .post("/api/v1/auth/otp/request")
      .send({ phone })
      .expect(202);

    const authRes = await request(app.getHttpServer())
      .post("/api/v1/auth/otp/verify")
      .send({ phone, code: OTP_CODE })
      .expect(200);

    const token = authRes.body.accessToken as string;
    assert.ok(token);

    const products = await request(app.getHttpServer())
      .get("/api/v1/products")
      .set("Accept-Language", "fa")
      .expect(200);

    const first = products.body.data?.[0];
    if (!first?.slug) {
      t.skip("no seeded products");
      return;
    }

    const detail = await request(app.getHttpServer())
      .get(`/api/v1/products/${first.slug}`)
      .set("Accept-Language", "fa")
      .expect(200);

    const variantId = detail.body.variants?.[0]?.id;
    assert.ok(variantId);

    await request(app.getHttpServer())
      .post("/api/v1/cart")
      .set("Authorization", `Bearer ${token}`)
      .set("Idempotency-Key", `cart-${Date.now()}`)
      .send({ variantId, quantity: 1 })
      .expect(200);

    const checkout = await request(app.getHttpServer())
      .post("/api/v1/checkout")
      .set("Authorization", `Bearer ${token}`)
      .set("Idempotency-Key", `checkout-${Date.now()}`)
      .send({
        shippingAddress: {
          fullName: "Integration Test",
          line1: "Test St",
          city: "Tehran",
          postalCode: "1234567890",
          phone,
        },
      })
      .expect(201);

    const orderId = checkout.body.id as string;
    assert.ok(orderId);

    const paid = await request(app.getHttpServer())
      .post("/api/v1/payments/sandbox/complete")
      .set("Authorization", `Bearer ${token}`)
      .send({ orderId })
      .expect(200);

    assert.equal(paid.body.status, "PAID");
  });
});
