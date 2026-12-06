-- AlterTable
ALTER TABLE "ClassRoom" ADD COLUMN     "active" BOOLEAN NOT NULL DEFAULT true;

-- CreateIndex
CREATE INDEX "ClassRoom_institutionId_campusId_active_idx" ON "ClassRoom"("institutionId", "campusId", "active");
