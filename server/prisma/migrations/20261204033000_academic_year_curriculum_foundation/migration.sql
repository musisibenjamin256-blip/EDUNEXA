-- CreateEnum
CREATE TYPE "AcademicYearStatus" AS ENUM ('PLANNED', 'ACTIVE', 'COMPLETED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "AcademicYearScope" AS ENUM ('INSTITUTION', 'CAMPUS');

-- CreateEnum
CREATE TYPE "CurriculumAuthorityType" AS ENUM ('NATIONAL', 'INTERNATIONAL', 'REGIONAL', 'OTHER');

-- CreateEnum
CREATE TYPE "CurriculumType" AS ENUM ('NATIONAL', 'INTERNATIONAL', 'REGIONAL', 'OTHER');

-- CreateEnum
CREATE TYPE "CurriculumVersionStatus" AS ENUM ('DRAFT', 'ACTIVE', 'RETIRED');

-- CreateEnum
CREATE TYPE "SubjectRequirementType" AS ENUM ('COMPULSORY', 'ELECTIVE', 'OPTIONAL');

-- AlterTable
ALTER TABLE "AssessmentScheme" ADD COLUMN     "academicYearId" TEXT;

-- AlterTable
ALTER TABLE "ClassRoom" ADD COLUMN     "academicYearId" TEXT;

-- AlterTable
ALTER TABLE "Exam" ADD COLUMN     "academicYearId" TEXT;

-- CreateTable
CREATE TABLE "AcademicYear" (
    "id" TEXT NOT NULL,
    "institutionId" TEXT NOT NULL,
    "campusId" TEXT,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "status" "AcademicYearStatus" NOT NULL DEFAULT 'PLANNED',
    "scope" "AcademicYearScope" NOT NULL DEFAULT 'INSTITUTION',
    "isDefault" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AcademicYear_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CurriculumAuthority" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "countryCode" TEXT,
    "authorityType" "CurriculumAuthorityType" NOT NULL,
    "website" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CurriculumAuthority_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Curriculum" (
    "id" TEXT NOT NULL,
    "authorityId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "curriculumType" "CurriculumType" NOT NULL,
    "description" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Curriculum_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CurriculumVersion" (
    "id" TEXT NOT NULL,
    "curriculumId" TEXT NOT NULL,
    "version" TEXT NOT NULL,
    "title" TEXT,
    "effectiveFrom" TIMESTAMP(3),
    "effectiveTo" TIMESTAMP(3),
    "status" "CurriculumVersionStatus" NOT NULL DEFAULT 'DRAFT',
    "sourceUrl" TEXT,
    "sourceReference" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CurriculumVersion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CurriculumEducationLevel" (
    "id" TEXT NOT NULL,
    "curriculumVersionId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "sequence" INTEGER NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CurriculumEducationLevel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GradeLevel" (
    "id" TEXT NOT NULL,
    "educationLevelId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "sequence" INTEGER NOT NULL,
    "minimumAge" INTEGER,
    "maximumAge" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GradeLevel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CurriculumSubject" (
    "id" TEXT NOT NULL,
    "curriculumVersionId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CurriculumSubject_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CurriculumSubjectRequirement" (
    "id" TEXT NOT NULL,
    "curriculumSubjectId" TEXT NOT NULL,
    "gradeLevelId" TEXT NOT NULL,
    "requirementType" "SubjectRequirementType" NOT NULL,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CurriculumSubjectRequirement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InstitutionCurriculum" (
    "id" TEXT NOT NULL,
    "institutionId" TEXT NOT NULL,
    "curriculumVersionId" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "activatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deactivatedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InstitutionCurriculum_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InstitutionEducationLevel" (
    "id" TEXT NOT NULL,
    "institutionId" TEXT NOT NULL,
    "curriculumEducationLevelId" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "activatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deactivatedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InstitutionEducationLevel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InstitutionGradeLevel" (
    "id" TEXT NOT NULL,
    "institutionEducationLevelId" TEXT NOT NULL,
    "gradeLevelId" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "activatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deactivatedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InstitutionGradeLevel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CampusGradeLevel" (
    "id" TEXT NOT NULL,
    "campusId" TEXT NOT NULL,
    "institutionGradeLevelId" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "activatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deactivatedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CampusGradeLevel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CampusEducationLevel" (
    "id" TEXT NOT NULL,
    "campusId" TEXT NOT NULL,
    "institutionEducationLevelId" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "activatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deactivatedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CampusEducationLevel_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AcademicYear_institutionId_status_idx" ON "AcademicYear"("institutionId", "status");

-- CreateIndex
CREATE INDEX "AcademicYear_institutionId_isDefault_idx" ON "AcademicYear"("institutionId", "isDefault");

-- CreateIndex
CREATE INDEX "AcademicYear_campusId_status_idx" ON "AcademicYear"("campusId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "AcademicYear_institutionId_code_key" ON "AcademicYear"("institutionId", "code");

-- CreateIndex
CREATE UNIQUE INDEX "AcademicYear_id_institutionId_key" ON "AcademicYear"("id", "institutionId");

-- CreateIndex
CREATE UNIQUE INDEX "CurriculumAuthority_code_key" ON "CurriculumAuthority"("code");

-- CreateIndex
CREATE INDEX "CurriculumAuthority_countryCode_idx" ON "CurriculumAuthority"("countryCode");

-- CreateIndex
CREATE INDEX "CurriculumAuthority_authorityType_active_idx" ON "CurriculumAuthority"("authorityType", "active");

-- CreateIndex
CREATE UNIQUE INDEX "Curriculum_code_key" ON "Curriculum"("code");

-- CreateIndex
CREATE INDEX "Curriculum_authorityId_idx" ON "Curriculum"("authorityId");

-- CreateIndex
CREATE INDEX "Curriculum_curriculumType_active_idx" ON "Curriculum"("curriculumType", "active");

-- CreateIndex
CREATE INDEX "CurriculumVersion_curriculumId_status_idx" ON "CurriculumVersion"("curriculumId", "status");

-- CreateIndex
CREATE INDEX "CurriculumVersion_effectiveFrom_effectiveTo_idx" ON "CurriculumVersion"("effectiveFrom", "effectiveTo");

-- CreateIndex
CREATE UNIQUE INDEX "CurriculumVersion_curriculumId_version_key" ON "CurriculumVersion"("curriculumId", "version");

-- CreateIndex
CREATE INDEX "CurriculumEducationLevel_curriculumVersionId_sequence_idx" ON "CurriculumEducationLevel"("curriculumVersionId", "sequence");

-- CreateIndex
CREATE UNIQUE INDEX "CurriculumEducationLevel_curriculumVersionId_code_key" ON "CurriculumEducationLevel"("curriculumVersionId", "code");

-- CreateIndex
CREATE INDEX "GradeLevel_educationLevelId_sequence_idx" ON "GradeLevel"("educationLevelId", "sequence");

-- CreateIndex
CREATE UNIQUE INDEX "GradeLevel_educationLevelId_code_key" ON "GradeLevel"("educationLevelId", "code");

-- CreateIndex
CREATE INDEX "CurriculumSubject_curriculumVersionId_name_idx" ON "CurriculumSubject"("curriculumVersionId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "CurriculumSubject_curriculumVersionId_code_key" ON "CurriculumSubject"("curriculumVersionId", "code");

-- CreateIndex
CREATE INDEX "CurriculumSubjectRequirement_gradeLevelId_requirementType_idx" ON "CurriculumSubjectRequirement"("gradeLevelId", "requirementType");

-- CreateIndex
CREATE UNIQUE INDEX "CurriculumSubjectRequirement_curriculumSubjectId_gradeLevel_key" ON "CurriculumSubjectRequirement"("curriculumSubjectId", "gradeLevelId");

-- CreateIndex
CREATE INDEX "InstitutionCurriculum_institutionId_active_idx" ON "InstitutionCurriculum"("institutionId", "active");

-- CreateIndex
CREATE INDEX "InstitutionCurriculum_curriculumVersionId_idx" ON "InstitutionCurriculum"("curriculumVersionId");

-- CreateIndex
CREATE UNIQUE INDEX "InstitutionCurriculum_institutionId_curriculumVersionId_key" ON "InstitutionCurriculum"("institutionId", "curriculumVersionId");

-- CreateIndex
CREATE INDEX "InstitutionEducationLevel_institutionId_active_idx" ON "InstitutionEducationLevel"("institutionId", "active");

-- CreateIndex
CREATE INDEX "InstitutionEducationLevel_curriculumEducationLevelId_idx" ON "InstitutionEducationLevel"("curriculumEducationLevelId");

-- CreateIndex
CREATE UNIQUE INDEX "InstitutionEducationLevel_institutionId_curriculumEducation_key" ON "InstitutionEducationLevel"("institutionId", "curriculumEducationLevelId");

-- CreateIndex
CREATE INDEX "InstitutionGradeLevel_institutionEducationLevelId_active_idx" ON "InstitutionGradeLevel"("institutionEducationLevelId", "active");

-- CreateIndex
CREATE INDEX "InstitutionGradeLevel_gradeLevelId_idx" ON "InstitutionGradeLevel"("gradeLevelId");

-- CreateIndex
CREATE UNIQUE INDEX "InstitutionGradeLevel_institutionEducationLevelId_gradeLeve_key" ON "InstitutionGradeLevel"("institutionEducationLevelId", "gradeLevelId");

-- CreateIndex
CREATE INDEX "CampusGradeLevel_campusId_active_idx" ON "CampusGradeLevel"("campusId", "active");

-- CreateIndex
CREATE INDEX "CampusGradeLevel_institutionGradeLevelId_idx" ON "CampusGradeLevel"("institutionGradeLevelId");

-- CreateIndex
CREATE UNIQUE INDEX "CampusGradeLevel_campusId_institutionGradeLevelId_key" ON "CampusGradeLevel"("campusId", "institutionGradeLevelId");

-- CreateIndex
CREATE INDEX "CampusEducationLevel_campusId_active_idx" ON "CampusEducationLevel"("campusId", "active");

-- CreateIndex
CREATE INDEX "CampusEducationLevel_institutionEducationLevelId_idx" ON "CampusEducationLevel"("institutionEducationLevelId");

-- CreateIndex
CREATE UNIQUE INDEX "CampusEducationLevel_campusId_institutionEducationLevelId_key" ON "CampusEducationLevel"("campusId", "institutionEducationLevelId");

-- CreateIndex
CREATE UNIQUE INDEX "AssessmentScheme_classSubjectId_academicYearId_term_version_key" ON "AssessmentScheme"("classSubjectId", "academicYearId", "term", "version");

-- AddForeignKey
ALTER TABLE "AcademicYear" ADD CONSTRAINT "AcademicYear_institutionId_fkey" FOREIGN KEY ("institutionId") REFERENCES "Institution"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AcademicYear" ADD CONSTRAINT "AcademicYear_campusId_institutionId_fkey" FOREIGN KEY ("campusId", "institutionId") REFERENCES "Campus"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ClassRoom" ADD CONSTRAINT "ClassRoom_academicYearId_institutionId_fkey" FOREIGN KEY ("academicYearId", "institutionId") REFERENCES "AcademicYear"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Exam" ADD CONSTRAINT "Exam_academicYearId_institutionId_fkey" FOREIGN KEY ("academicYearId", "institutionId") REFERENCES "AcademicYear"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentScheme" ADD CONSTRAINT "AssessmentScheme_academicYearId_institutionId_fkey" FOREIGN KEY ("academicYearId", "institutionId") REFERENCES "AcademicYear"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Curriculum" ADD CONSTRAINT "Curriculum_authorityId_fkey" FOREIGN KEY ("authorityId") REFERENCES "CurriculumAuthority"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CurriculumVersion" ADD CONSTRAINT "CurriculumVersion_curriculumId_fkey" FOREIGN KEY ("curriculumId") REFERENCES "Curriculum"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CurriculumEducationLevel" ADD CONSTRAINT "CurriculumEducationLevel_curriculumVersionId_fkey" FOREIGN KEY ("curriculumVersionId") REFERENCES "CurriculumVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GradeLevel" ADD CONSTRAINT "GradeLevel_educationLevelId_fkey" FOREIGN KEY ("educationLevelId") REFERENCES "CurriculumEducationLevel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CurriculumSubject" ADD CONSTRAINT "CurriculumSubject_curriculumVersionId_fkey" FOREIGN KEY ("curriculumVersionId") REFERENCES "CurriculumVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CurriculumSubjectRequirement" ADD CONSTRAINT "CurriculumSubjectRequirement_curriculumSubjectId_fkey" FOREIGN KEY ("curriculumSubjectId") REFERENCES "CurriculumSubject"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CurriculumSubjectRequirement" ADD CONSTRAINT "CurriculumSubjectRequirement_gradeLevelId_fkey" FOREIGN KEY ("gradeLevelId") REFERENCES "GradeLevel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InstitutionCurriculum" ADD CONSTRAINT "InstitutionCurriculum_institutionId_fkey" FOREIGN KEY ("institutionId") REFERENCES "Institution"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InstitutionCurriculum" ADD CONSTRAINT "InstitutionCurriculum_curriculumVersionId_fkey" FOREIGN KEY ("curriculumVersionId") REFERENCES "CurriculumVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InstitutionEducationLevel" ADD CONSTRAINT "InstitutionEducationLevel_institutionId_fkey" FOREIGN KEY ("institutionId") REFERENCES "Institution"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InstitutionEducationLevel" ADD CONSTRAINT "InstitutionEducationLevel_curriculumEducationLevelId_fkey" FOREIGN KEY ("curriculumEducationLevelId") REFERENCES "CurriculumEducationLevel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InstitutionGradeLevel" ADD CONSTRAINT "InstitutionGradeLevel_institutionEducationLevelId_fkey" FOREIGN KEY ("institutionEducationLevelId") REFERENCES "InstitutionEducationLevel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InstitutionGradeLevel" ADD CONSTRAINT "InstitutionGradeLevel_gradeLevelId_fkey" FOREIGN KEY ("gradeLevelId") REFERENCES "GradeLevel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CampusGradeLevel" ADD CONSTRAINT "CampusGradeLevel_campusId_fkey" FOREIGN KEY ("campusId") REFERENCES "Campus"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CampusGradeLevel" ADD CONSTRAINT "CampusGradeLevel_institutionGradeLevelId_fkey" FOREIGN KEY ("institutionGradeLevelId") REFERENCES "InstitutionGradeLevel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CampusEducationLevel" ADD CONSTRAINT "CampusEducationLevel_campusId_fkey" FOREIGN KEY ("campusId") REFERENCES "Campus"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CampusEducationLevel" ADD CONSTRAINT "CampusEducationLevel_institutionEducationLevelId_fkey" FOREIGN KEY ("institutionEducationLevelId") REFERENCES "InstitutionEducationLevel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
