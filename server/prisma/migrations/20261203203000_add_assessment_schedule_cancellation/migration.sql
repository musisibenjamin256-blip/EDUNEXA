-- CreateEnum
CREATE TYPE "AssessmentScheduleStatus" AS ENUM ('SCHEDULED', 'CANCELLED');

-- AlterTable
ALTER TABLE "AssessmentSchedule"
ADD COLUMN "cancelReason" TEXT,
ADD COLUMN "cancelledAt" TIMESTAMP(3),
ADD COLUMN "status" "AssessmentScheduleStatus" NOT NULL DEFAULT 'SCHEDULED',
ADD COLUMN "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateIndex
CREATE INDEX "AssessmentSchedule_institutionId_campusId_status_idx"
ON "AssessmentSchedule"("institutionId", "campusId", "status");