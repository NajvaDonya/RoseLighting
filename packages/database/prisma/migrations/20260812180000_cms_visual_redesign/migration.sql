-- AlterTable
ALTER TABLE "CmsSection" ADD COLUMN IF NOT EXISTS "sortOrder" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "CmsSection" ADD COLUMN IF NOT EXISTS "enabled" BOOLEAN NOT NULL DEFAULT true;
CREATE INDEX IF NOT EXISTS "CmsSection_sortOrder_idx" ON "CmsSection"("sortOrder");

-- CreateTable
CREATE TABLE IF NOT EXISTS "CmsSectionRevision" (
    "id" UUID NOT NULL,
    "sectionId" UUID NOT NULL,
    "payload" JSONB NOT NULL,
    "status" "CmsSectionStatus" NOT NULL,
    "note" VARCHAR(300),
    "createdBy" UUID,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "CmsSectionRevision_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "CmsSectionRevision_sectionId_createdAt_idx" ON "CmsSectionRevision"("sectionId", "createdAt");

DO $$ BEGIN
  ALTER TABLE "CmsSectionRevision" ADD CONSTRAINT "CmsSectionRevision_sectionId_fkey" FOREIGN KEY ("sectionId") REFERENCES "CmsSection"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS "Collection" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(80) NOT NULL,
    "titleFa" VARCHAR(200) NOT NULL,
    "titleEn" VARCHAR(200),
    "description" TEXT,
    "coverUrl" VARCHAR(500),
    "heroUrl" VARCHAR(500),
    "published" BOOLEAN NOT NULL DEFAULT false,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,
    "deletedAt" TIMESTAMPTZ(3),
    CONSTRAINT "Collection_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "Collection_slug_key" ON "Collection"("slug");

CREATE TABLE IF NOT EXISTS "CollectionProduct" (
    "collectionId" UUID NOT NULL,
    "productId" UUID NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "CollectionProduct_pkey" PRIMARY KEY ("collectionId","productId")
);

CREATE INDEX IF NOT EXISTS "CollectionProduct_productId_idx" ON "CollectionProduct"("productId");

DO $$ BEGIN
  ALTER TABLE "CollectionProduct" ADD CONSTRAINT "CollectionProduct_collectionId_fkey" FOREIGN KEY ("collectionId") REFERENCES "Collection"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE "CollectionProduct" ADD CONSTRAINT "CollectionProduct_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS "Project" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(80) NOT NULL,
    "titleFa" VARCHAR(200) NOT NULL,
    "location" VARCHAR(200),
    "projectType" VARCHAR(120),
    "description" TEXT,
    "coverUrl" VARCHAR(500),
    "gallery" JSONB NOT NULL DEFAULT '[]',
    "designer" VARCHAR(200),
    "year" INTEGER,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,
    "deletedAt" TIMESTAMPTZ(3),
    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "Project_slug_key" ON "Project"("slug");
