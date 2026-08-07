-- CreateTable
CREATE TABLE "Supplier" (
    "id" UUID NOT NULL,
    "nameFa" VARCHAR(200) NOT NULL,
    "nameEn" VARCHAR(200),
    "phone" VARCHAR(20),
    "note" TEXT,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,
    "deletedAt" TIMESTAMPTZ(3),

    CONSTRAINT "Supplier_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Supplier_deletedAt_idx" ON "Supplier"("deletedAt");

-- Seed default supplier for existing products
INSERT INTO "Supplier" ("id", "nameFa", "nameEn", "createdAt", "updatedAt")
VALUES (
  'a0000000-0000-4000-8000-000000000001',
  'پیش‌فرض',
  'Default',
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
);

-- AlterTable: add nullable first, backfill, then require
ALTER TABLE "Product" ADD COLUMN "supplierId" UUID;

UPDATE "Product"
SET "supplierId" = 'a0000000-0000-4000-8000-000000000001'
WHERE "supplierId" IS NULL;

ALTER TABLE "Product" ALTER COLUMN "supplierId" SET NOT NULL;

-- CreateIndex
CREATE INDEX "Product_supplierId_idx" ON "Product"("supplierId");

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_supplierId_fkey"
  FOREIGN KEY ("supplierId") REFERENCES "Supplier"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
