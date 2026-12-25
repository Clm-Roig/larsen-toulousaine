ALTER TABLE "Band" ADD COLUMN "facebookUrl" TEXT;
ALTER TABLE "Band" ADD COLUMN "instagramUrl" TEXT;

ALTER TABLE "Organization" ADD COLUMN "facebookUrl" TEXT;
ALTER TABLE "Organization" ADD COLUMN "instagramUrl" TEXT;
ALTER TABLE "Organization" ADD COLUMN "contactText" TEXT;
ALTER TABLE "Organization" ADD COLUMN "isLocal" BOOLEAN NOT NULL DEFAULT TRUE;