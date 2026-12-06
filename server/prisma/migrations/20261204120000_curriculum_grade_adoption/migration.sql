-- DropForeignKey
ALTER TABLE "CampusEducationLevel" DROP CONSTRAINT "CampusEducationLevel_campusId_fkey";

-- DropForeignKey
ALTER TABLE "CampusEducationLevel" DROP CONSTRAINT "CampusEducationLevel_institutionEducationLevelId_fkey";

-- DropForeignKey
ALTER TABLE "CampusGradeLevel" DROP CONSTRAINT "CampusGradeLevel_campusId_fkey";

-- DropForeignKey
ALTER TABLE "CampusGradeLevel" DROP CONSTRAINT "CampusGradeLevel_institutionGradeLevelId_fkey";

-- DropForeignKey
ALTER TABLE "InstitutionGradeLevel" DROP CONSTRAINT "InstitutionGradeLevel_gradeLevelId_fkey";

-- DropForeignKey
ALTER TABLE "InstitutionGradeLevel" DROP CONSTRAINT "InstitutionGradeLevel_institutionEducationLevelId_fkey";

-- DropIndex
DROP INDEX "CampusEducationLevel_campusId_institutionEducationLevelId_key";

-- AlterTable
ALTER TABLE "CampusEducationLevel" ADD COLUMN     "institutionId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "CampusGradeLevel" ADD COLUMN     "institutionEducationLevelId" TEXT NOT NULL,
ADD COLUMN     "institutionId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "ClassRoom" ADD COLUMN     "campusGradeLevelId" TEXT;

-- AlterTable
ALTER TABLE "InstitutionGradeLevel" ADD COLUMN     "curriculumEducationLevelId" TEXT NOT NULL,
ADD COLUMN     "institutionId" TEXT NOT NULL;

-- CreateIndex
CREATE INDEX "CampusEducationLevel_institutionId_active_idx" ON "CampusEducationLevel"("institutionId", "active");

-- CreateIndex
CREATE UNIQUE INDEX "CampusEducationLevel_campusId_institutionId_institutionEduc_key" ON "CampusEducationLevel"("campusId", "institutionId", "institutionEducationLevelId");

-- CreateIndex
CREATE INDEX "CampusGradeLevel_institutionId_active_idx" ON "CampusGradeLevel"("institutionId", "active");

-- CreateIndex
CREATE UNIQUE INDEX "CampusGradeLevel_id_institutionId_campusId_key" ON "CampusGradeLevel"("id", "institutionId", "campusId");

-- CreateIndex
CREATE INDEX "ClassRoom_campusGradeLevelId_institutionId_campusId_idx" ON "ClassRoom"("campusGradeLevelId", "institutionId", "campusId");

-- CreateIndex
CREATE UNIQUE INDEX "GradeLevel_id_educationLevelId_key" ON "GradeLevel"("id", "educationLevelId");

-- CreateIndex
CREATE UNIQUE INDEX "InstitutionEducationLevel_id_institutionId_key" ON "InstitutionEducationLevel"("id", "institutionId");

-- CreateIndex
CREATE UNIQUE INDEX "InstitutionEducationLevel_id_institutionId_curriculumEducat_key" ON "InstitutionEducationLevel"("id", "institutionId", "curriculumEducationLevelId");

-- CreateIndex
CREATE INDEX "InstitutionGradeLevel_institutionId_active_idx" ON "InstitutionGradeLevel"("institutionId", "active");

-- CreateIndex
CREATE UNIQUE INDEX "InstitutionGradeLevel_id_institutionId_institutionEducation_key" ON "InstitutionGradeLevel"("id", "institutionId", "institutionEducationLevelId");

-- AddForeignKey
ALTER TABLE "ClassRoom" ADD CONSTRAINT "ClassRoom_campusGradeLevelId_institutionId_campusId_fkey" FOREIGN KEY ("campusGradeLevelId", "institutionId", "campusId") REFERENCES "CampusGradeLevel"("id", "institutionId", "campusId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InstitutionGradeLevel" ADD CONSTRAINT "InstitutionGradeLevel_institutionEducationLevelId_institut_fkey" FOREIGN KEY ("institutionEducationLevelId", "institutionId", "curriculumEducationLevelId") REFERENCES "InstitutionEducationLevel"("id", "institutionId", "curriculumEducationLevelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InstitutionGradeLevel" ADD CONSTRAINT "InstitutionGradeLevel_gradeLevelId_curriculumEducationLeve_fkey" FOREIGN KEY ("gradeLevelId", "curriculumEducationLevelId") REFERENCES "GradeLevel"("id", "educationLevelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CampusGradeLevel" ADD CONSTRAINT "CampusGradeLevel_campusId_institutionId_fkey" FOREIGN KEY ("campusId", "institutionId") REFERENCES "Campus"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CampusGradeLevel" ADD CONSTRAINT "CampusGradeLevel_campusId_institutionId_institutionEducati_fkey" FOREIGN KEY ("campusId", "institutionId", "institutionEducationLevelId") REFERENCES "CampusEducationLevel"("campusId", "institutionId", "institutionEducationLevelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CampusGradeLevel" ADD CONSTRAINT "CampusGradeLevel_institutionGradeLevelId_institutionId_ins_fkey" FOREIGN KEY ("institutionGradeLevelId", "institutionId", "institutionEducationLevelId") REFERENCES "InstitutionGradeLevel"("id", "institutionId", "institutionEducationLevelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CampusEducationLevel" ADD CONSTRAINT "CampusEducationLevel_campusId_institutionId_fkey" FOREIGN KEY ("campusId", "institutionId") REFERENCES "Campus"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CampusEducationLevel" ADD CONSTRAINT "CampusEducationLevel_institutionEducationLevelId_instituti_fkey" FOREIGN KEY ("institutionEducationLevelId", "institutionId") REFERENCES "InstitutionEducationLevel"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

