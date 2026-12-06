-- EduNexa Boarding Foundation
CREATE TYPE "BoardingHouseStatus" AS ENUM ('ACTIVE', 'INACTIVE');
CREATE TYPE "BoardingAssignmentStatus" AS ENUM ('ACTIVE', 'TRANSFERRED', 'DISCHARGED');
-- Existing BoardingHouse table is empty, so campusId can safely be required.
ALTER TABLE "BoardingHouse"
ADD COLUMN "campusId" TEXT NOT NULL,
ADD COLUMN "status" "BoardingHouseStatus" NOT NULL DEFAULT 'ACTIVE';
CREATE TABLE "BoardingAssignment" (
    "id" TEXT NOT NULL,
    "institutionId" TEXT NOT NULL,
    "campusId" TEXT NOT NULL,
    "studentId" TEXT NOT NULL,
    "boardingHouseId" TEXT NOT NULL,
    "status" "BoardingAssignmentStatus" NOT NULL DEFAULT 'ACTIVE',
    "assignedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endedAt" TIMESTAMP(3),
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "BoardingAssignment_pkey" PRIMARY KEY ("id")
);
-- Assignment lookup indexes.
CREATE INDEX "BoardingAssignment_studentId_institutionId_campusId_idx"
ON "BoardingAssignment"("studentId", "institutionId", "campusId");
CREATE INDEX "BoardingAssignment_boardingHouseId_institutionId_campusId_idx"
ON "BoardingAssignment"("boardingHouseId", "institutionId", "campusId");
CREATE INDEX "BoardingAssignment_institutionId_campusId_status_idx"
ON "BoardingAssignment"("institutionId", "campusId", "status");
-- Preserve the existing institution-only index.
CREATE INDEX "BoardingHouse_institutionId_campusId_idx"
ON "BoardingHouse"("institutionId", "campusId");
CREATE UNIQUE INDEX "BoardingHouse_id_institutionId_campusId_key"
ON "BoardingHouse"("id", "institutionId", "campusId");
CREATE UNIQUE INDEX "Student_id_institutionId_campusId_key"
ON "Student"("id", "institutionId", "campusId");
-- Enforce one active boarding assignment per learner.
CREATE UNIQUE INDEX "BoardingAssignment_one_active_per_student"
ON "BoardingAssignment"("studentId")
WHERE "status" = 'ACTIVE';
-- Campus must belong to the same institution as the boarding house.
ALTER TABLE "BoardingHouse"
ADD CONSTRAINT "BoardingHouse_campusId_institutionId_fkey"
FOREIGN KEY ("campusId", "institutionId")
REFERENCES "Campus"("id", "institutionId")
ON DELETE RESTRICT ON UPDATE CASCADE;
-- Learner and boarding house must share institution and campus.
ALTER TABLE "BoardingAssignment"
ADD CONSTRAINT "BoardingAssignment_studentId_institutionId_campusId_fkey"
FOREIGN KEY ("studentId", "institutionId", "campusId")
REFERENCES "Student"("id", "institutionId", "campusId")
ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "BoardingAssignment"
ADD CONSTRAINT "BoardingAssignment_boardingHouseId_institutionId_campusId_fkey"
FOREIGN KEY ("boardingHouseId", "institutionId", "campusId")
REFERENCES "BoardingHouse"("id", "institutionId", "campusId")
ON DELETE RESTRICT ON UPDATE CASCADE;