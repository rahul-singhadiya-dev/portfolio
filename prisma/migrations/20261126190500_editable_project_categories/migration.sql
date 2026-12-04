-- AlterTable: preserve existing enum values as TEXT before dropping enum
ALTER TABLE "Project"
    ALTER COLUMN "category" TYPE TEXT USING "category"::TEXT,
    ALTER COLUMN "category" SET DEFAULT 'FULL_STACK';

-- DropEnum (frees the ProjectCategory type name in PostgreSQL)
DROP TYPE "ProjectCategory";

-- CreateTable
CREATE TABLE "ProjectCategory" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProjectCategory_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ProjectCategory_slug_key" ON "ProjectCategory"("slug");

-- CreateIndex
CREATE INDEX "ProjectCategory_sortOrder_idx" ON "ProjectCategory"("sortOrder");

-- Seed default project filter categories
INSERT INTO "ProjectCategory" ("id", "slug", "label", "sortOrder", "createdAt", "updatedAt")
VALUES
    ('cat_full_stack', 'FULL_STACK', 'Full-Stack', 0, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('cat_frontend', 'FRONTEND', 'Frontend', 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('cat_backend', 'BACKEND', 'Backend', 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('cat_cloud', 'CLOUD', 'Cloud', 3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT ("slug") DO NOTHING;
