-- CreateEnum
CREATE TYPE "AssessmentSchemeStatus" AS ENUM ('DRAFT', 'ACTIVE', 'PUBLISHED', 'ARCHIVED');

-- AlterTable
ALTER TABLE "ExamMark" ADD COLUMN     "gradePoints" DOUBLE PRECISION,
ADD COLUMN     "gradedAt" TIMESTAMP(3),
ADD COLUMN     "gradingScaleId" TEXT,
ADD COLUMN     "gradingScaleMaxScore" DOUBLE PRECISION,
ADD COLUMN     "gradingScaleMinScore" DOUBLE PRECISION,
ADD COLUMN     "gradingScaleName" TEXT,
ADD COLUMN     "percentage" DOUBLE PRECISION;

-- CreateTable
CREATE TABLE "TeacherAssignment" (
    "id" TEXT NOT NULL,
    "institutionId" TEXT NOT NULL,
    "campusId" TEXT NOT NULL,
    "staffId" TEXT NOT NULL,
    "classSubjectId" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "assignedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TeacherAssignment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AssessmentScheme" (
    "id" TEXT NOT NULL,
    "institutionId" TEXT NOT NULL,
    "campusId" TEXT NOT NULL,
    "classSubjectId" TEXT NOT NULL,
    "academicYear" INTEGER NOT NULL,
    "term" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "version" INTEGER NOT NULL DEFAULT 1,
    "status" "AssessmentSchemeStatus" NOT NULL DEFAULT 'DRAFT',
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AssessmentScheme_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AssessmentSchemeCategory" (
    "id" TEXT NOT NULL,
    "institutionId" TEXT NOT NULL,
    "schemeId" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,
    "weightPercent" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AssessmentSchemeCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AssessmentSchemeItem" (
    "id" TEXT NOT NULL,
    "institutionId" TEXT NOT NULL,
    "schemeId" TEXT NOT NULL,
    "schemeCategoryId" TEXT NOT NULL,
    "examId" TEXT NOT NULL,
    "weightPercent" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AssessmentSchemeItem_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TeacherAssignment_institutionId_campusId_idx" ON "TeacherAssignment"("institutionId", "campusId");

-- CreateIndex
CREATE INDEX "TeacherAssignment_staffId_institutionId_idx" ON "TeacherAssignment"("staffId", "institutionId");

-- CreateIndex
CREATE INDEX "TeacherAssignment_classSubjectId_institutionId_campusId_idx" ON "TeacherAssignment"("classSubjectId", "institutionId", "campusId");

-- CreateIndex
CREATE INDEX "TeacherAssignment_institutionId_campusId_active_idx" ON "TeacherAssignment"("institutionId", "campusId", "active");

-- CreateIndex
CREATE INDEX "AssessmentScheme_institutionId_campusId_status_idx" ON "AssessmentScheme"("institutionId", "campusId", "status");

-- CreateIndex
CREATE INDEX "AssessmentScheme_classSubjectId_academicYear_term_idx" ON "AssessmentScheme"("classSubjectId", "academicYear", "term");

-- CreateIndex
CREATE UNIQUE INDEX "AssessmentScheme_id_institutionId_key" ON "AssessmentScheme"("id", "institutionId");

-- CreateIndex
CREATE UNIQUE INDEX "AssessmentScheme_classSubjectId_academicYear_term_version_key" ON "AssessmentScheme"("classSubjectId", "academicYear", "term", "version");

-- CreateIndex
CREATE INDEX "AssessmentSchemeCategory_institutionId_idx" ON "AssessmentSchemeCategory"("institutionId");

-- CreateIndex
CREATE UNIQUE INDEX "AssessmentSchemeCategory_id_schemeId_institutionId_key" ON "AssessmentSchemeCategory"("id", "schemeId", "institutionId");

-- CreateIndex
CREATE UNIQUE INDEX "AssessmentSchemeCategory_schemeId_categoryId_key" ON "AssessmentSchemeCategory"("schemeId", "categoryId");

-- CreateIndex
CREATE INDEX "AssessmentSchemeItem_institutionId_idx" ON "AssessmentSchemeItem"("institutionId");

-- CreateIndex
CREATE INDEX "AssessmentSchemeItem_schemeCategoryId_schemeId_idx" ON "AssessmentSchemeItem"("schemeCategoryId", "schemeId");

-- CreateIndex
CREATE UNIQUE INDEX "AssessmentSchemeItem_schemeId_examId_key" ON "AssessmentSchemeItem"("schemeId", "examId");

-- CreateIndex
CREATE UNIQUE INDEX "ClassSubject_id_institutionId_campusId_key" ON "ClassSubject"("id", "institutionId", "campusId");

-- CreateIndex
CREATE UNIQUE INDEX "Staff_id_institutionId_key" ON "Staff"("id", "institutionId");

-- AddForeignKey
ALTER TABLE "TeacherAssignment" ADD CONSTRAINT "TeacherAssignment_institutionId_fkey" FOREIGN KEY ("institutionId") REFERENCES "Institution"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TeacherAssignment" ADD CONSTRAINT "TeacherAssignment_campusId_institutionId_fkey" FOREIGN KEY ("campusId", "institutionId") REFERENCES "Campus"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TeacherAssignment" ADD CONSTRAINT "TeacherAssignment_staffId_institutionId_fkey" FOREIGN KEY ("staffId", "institutionId") REFERENCES "Staff"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TeacherAssignment" ADD CONSTRAINT "TeacherAssignment_classSubjectId_institutionId_campusId_fkey" FOREIGN KEY ("classSubjectId", "institutionId", "campusId") REFERENCES "ClassSubject"("id", "institutionId", "campusId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentScheme" ADD CONSTRAINT "AssessmentScheme_institutionId_fkey" FOREIGN KEY ("institutionId") REFERENCES "Institution"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentScheme" ADD CONSTRAINT "AssessmentScheme_campusId_institutionId_fkey" FOREIGN KEY ("campusId", "institutionId") REFERENCES "Campus"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentScheme" ADD CONSTRAINT "AssessmentScheme_classSubjectId_institutionId_campusId_fkey" FOREIGN KEY ("classSubjectId", "institutionId", "campusId") REFERENCES "ClassSubject"("id", "institutionId", "campusId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentSchemeCategory" ADD CONSTRAINT "AssessmentSchemeCategory_institutionId_fkey" FOREIGN KEY ("institutionId") REFERENCES "Institution"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentSchemeCategory" ADD CONSTRAINT "AssessmentSchemeCategory_schemeId_institutionId_fkey" FOREIGN KEY ("schemeId", "institutionId") REFERENCES "AssessmentScheme"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentSchemeCategory" ADD CONSTRAINT "AssessmentSchemeCategory_categoryId_institutionId_fkey" FOREIGN KEY ("categoryId", "institutionId") REFERENCES "AssessmentCategory"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentSchemeItem" ADD CONSTRAINT "AssessmentSchemeItem_schemeId_institutionId_fkey" FOREIGN KEY ("schemeId", "institutionId") REFERENCES "AssessmentScheme"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentSchemeItem" ADD CONSTRAINT "AssessmentSchemeItem_schemeCategoryId_schemeId_institution_fkey" FOREIGN KEY ("schemeCategoryId", "schemeId", "institutionId") REFERENCES "AssessmentSchemeCategory"("id", "schemeId", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentSchemeItem" ADD CONSTRAINT "AssessmentSchemeItem_examId_institutionId_fkey" FOREIGN KEY ("examId", "institutionId") REFERENCES "Exam"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;
