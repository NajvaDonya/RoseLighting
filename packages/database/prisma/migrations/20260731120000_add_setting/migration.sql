-- CreateTable
CREATE TABLE "Setting" (
    "key" VARCHAR(80) NOT NULL,
    "value" VARCHAR(500) NOT NULL,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "Setting_pkey" PRIMARY KEY ("key")
);

-- Seed default installment fee percent
INSERT INTO "Setting" ("key", "value", "updatedAt")
VALUES ('installmentFeePercent', '0', CURRENT_TIMESTAMP);
