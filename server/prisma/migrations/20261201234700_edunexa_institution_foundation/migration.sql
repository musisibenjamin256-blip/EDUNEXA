-- EduNexa Institution Foundation
-- Corrected, data-preserving migration
-- DO NOT EXECUTE UNTIL FULL REVIEW IS COMPLETE.

BEGIN;

-- 1. Create EduNexa institution-related enums.

CREATE TYPE "InstitutionRole" AS ENUM (
    'INSTITUTION_ADMIN', 'DIRECTOR', 'HEADTEACHER',
    'DEPUTY_HEADTEACHER', 'DOS', 'BURSAR', 'SECRETARY',
    'TEACHER', 'LIBRARIAN', 'WARDEN', 'STUDENT', 'PARENT',
    'REGISTRAR', 'FINANCE_OFFICER', 'HR_MANAGER',
    'CAMPUS_MANAGER', 'DEPARTMENT_HEAD', 'COUNSELLOR',
    'TRANSPORT_MANAGER', 'LIBRARY_ASSISTANT', 'CUSTOM'
);

CREATE TYPE "PlatformRole" AS ENUM (
    'NONE', 'PLATFORM_ADMIN', 'PLATFORM_SUPPORT'
);

CREATE TYPE "InstitutionType" AS ENUM (
    'EARLY_CHILDHOOD', 'PRIMARY', 'SECONDARY', 'TVET',
    'COLLEGE', 'UNIVERSITY', 'PROFESSIONAL',
    'INTERNATIONAL', 'OTHER'
);

CREATE TYPE "CampusType" AS ENUM (
    'PHYSICAL', 'VIRTUAL'
);

CREATE TYPE "InstitutionStatus" AS ENUM (
    'PENDING', 'ACTIVE', 'SUSPENDED', 'CLOSED'
);

CREATE TYPE "MembershipStatus" AS ENUM (
    'INVITED', 'ACTIVE', 'SUSPENDED'
);

CREATE TYPE "CampusAccessScope" AS ENUM (
    'ALL_CAMPUSES', 'SELECTED_CAMPUSES'
);
-- 2. Create the core EduNexa institutional tables.

CREATE TABLE "Institution" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "type" "InstitutionType" NOT NULL DEFAULT 'SECONDARY',
    "status" "InstitutionStatus" NOT NULL DEFAULT 'PENDING',
    "registrationNumber" TEXT,
    "country" TEXT NOT NULL DEFAULT 'Uganda',
    "countryCode" TEXT NOT NULL DEFAULT 'UG',
    "timezone" TEXT NOT NULL DEFAULT 'Africa/Kampala',
    "currencyCode" TEXT NOT NULL DEFAULT 'UGX',
    "defaultLanguage" TEXT NOT NULL DEFAULT 'en',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Institution_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Campus" (
    "id" TEXT NOT NULL,
    "institutionId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "CampusType" NOT NULL DEFAULT 'PHYSICAL',
    "address" TEXT,
    "city" TEXT,
    "countryCode" TEXT NOT NULL DEFAULT 'UG',
    "timezone" TEXT NOT NULL DEFAULT 'Africa/Kampala',
    "active" BOOLEAN NOT NULL DEFAULT TRUE,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Campus_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "InstitutionMembership" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "institutionId" TEXT NOT NULL,
    "role" "InstitutionRole" NOT NULL,
    "status" "MembershipStatus" NOT NULL DEFAULT 'INVITED',
    "accessScope" "CampusAccessScope" NOT NULL DEFAULT 'SELECTED_CAMPUSES',
    "joinedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InstitutionMembership_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CampusAccess" (
    "id" TEXT NOT NULL,
    "membershipId" TEXT NOT NULL,
    "campusId" TEXT NOT NULL,
    "institutionId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CampusAccess_pkey" PRIMARY KEY ("id")
);
-- 3. Add unique indexes for institutional identity and relationships.

CREATE UNIQUE INDEX "Institution_slug_key"
ON "Institution"("slug");

CREATE INDEX "Campus_institutionId_idx"
ON "Campus"("institutionId");

CREATE UNIQUE INDEX "Campus_institutionId_code_key"
ON "Campus"("institutionId", "code");

CREATE UNIQUE INDEX "Campus_id_institutionId_key"
ON "Campus"("id", "institutionId");

CREATE INDEX "InstitutionMembership_institutionId_idx"
ON "InstitutionMembership"("institutionId");

CREATE UNIQUE INDEX "InstitutionMembership_userId_institutionId_key"
ON "InstitutionMembership"("userId", "institutionId");

CREATE UNIQUE INDEX "InstitutionMembership_id_institutionId_key"
ON "InstitutionMembership"("id", "institutionId");

CREATE INDEX "CampusAccess_campusId_idx"
ON "CampusAccess"("campusId");

CREATE INDEX "CampusAccess_institutionId_idx"
ON "CampusAccess"("institutionId");

CREATE UNIQUE INDEX "CampusAccess_membershipId_campusId_key"
ON "CampusAccess"("membershipId", "campusId");

-- 4. Add protective foreign keys.

ALTER TABLE "Campus"
ADD CONSTRAINT "Campus_institutionId_fkey"
FOREIGN KEY ("institutionId")
REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "InstitutionMembership"
ADD CONSTRAINT "InstitutionMembership_userId_fkey"
FOREIGN KEY ("userId")
REFERENCES "User"("id")
ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "InstitutionMembership"
ADD CONSTRAINT "InstitutionMembership_institutionId_fkey"
FOREIGN KEY ("institutionId")
REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "CampusAccess"
ADD CONSTRAINT "CampusAccess_membershipId_institutionId_fkey"
FOREIGN KEY ("membershipId", "institutionId")
REFERENCES "InstitutionMembership"("id", "institutionId")
ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CampusAccess"
ADD CONSTRAINT "CampusAccess_campusId_institutionId_fkey"
FOREIGN KEY ("campusId", "institutionId")
REFERENCES "Campus"("id", "institutionId")
ON DELETE CASCADE ON UPDATE CASCADE;
-- 5. Add institution and campus identifiers to existing tables.
-- These columns remain nullable temporarily for safe backfilling.

ALTER TABLE "Announcement"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "AssessmentCategory"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "AssessmentSchedule"
ADD COLUMN "institutionId" TEXT,
ADD COLUMN "campusId" TEXT;

ALTER TABLE "Assignment"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "Attendance"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "AuditLog"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "BoardingHouse"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "Book"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "ClassRoom"
ADD COLUMN "institutionId" TEXT,
ADD COLUMN "campusId" TEXT,
ADD COLUMN "streamKey" TEXT NOT NULL DEFAULT '';

ALTER TABLE "DisciplineCase"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "Exam"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "ExamMark"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "FeeInvoice"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "FeePayment"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "GradingScale"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "LibraryLoan"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "Staff"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "Student"
ADD COLUMN "institutionId" TEXT,
ADD COLUMN "campusId" TEXT;

ALTER TABLE "Subject"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "Vehicle"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "ClassSubject"
ADD COLUMN "institutionId" TEXT,
ADD COLUMN "campusId" TEXT;

ALTER TABLE "ParentStudent"
ADD COLUMN "institutionId" TEXT;

ALTER TABLE "User"
ADD COLUMN "platformRole" "PlatformRole" NOT NULL DEFAULT 'NONE';
-- 6. Create the first EduNexa institution.

INSERT INTO "Institution" (
    "id",
    "name",
    "slug",
    "type",
    "status",
    "country",
    "countryCode",
    "timezone",
    "currencyCode",
    "defaultLanguage",
    "createdAt",
    "updatedAt"
)
VALUES (
    'edunexa_chss_2026',
    'Caring Heart Secondary School',
    'caring-heart-secondary-school',
    'SECONDARY',
    'ACTIVE',
    'Uganda',
    'UG',
    'Africa/Kampala',
    'UGX',
    'en',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
);

-- 7. Create Caring Heart's first campus.

INSERT INTO "Campus" (
    "id",
    "institutionId",
    "code",
    "name",
    "type",
    "countryCode",
    "timezone",
    "active",
    "createdAt",
    "updatedAt"
)
VALUES (
    'edunexa_chss_main_2026',
    'edunexa_chss_2026',
    'MAIN',
    'Main Campus',
    'PHYSICAL',
    'UG',
    'Africa/Kampala',
    TRUE,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
);

-- 8. Create the existing administrator's institution membership.

INSERT INTO "InstitutionMembership" (
    "id",
    "userId",
    "institutionId",
    "role",
    "status",
    "accessScope",
    "joinedAt",
    "createdAt",
    "updatedAt"
)
VALUES (
    'edunexa_chss_admin_2026',
    (SELECT "id" FROM "User" WHERE "email" = 'admin@caringheart.ug'),
    'edunexa_chss_2026',
    'INSTITUTION_ADMIN',
    'ACTIVE',
    'ALL_CAMPUSES',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
);
-- 9. Associate all existing school records with Caring Heart.

UPDATE "Announcement"
SET "institutionId" = 'edunexa_chss_2026';

UPDATE "AssessmentCategory"
SET "institutionId" = 'edunexa_chss_2026';

UPDATE "AssessmentSchedule"
SET
    "institutionId" = 'edunexa_chss_2026',
    "campusId" = 'edunexa_chss_main_2026';

UPDATE "Assignment"
SET "institutionId" = 'edunexa_chss_2026';

UPDATE "Attendance"
SET "institutionId" = 'edunexa_chss_2026';

UPDATE "AuditLog"
SET "institutionId" = 'edunexa_chss_2026';

UPDATE "BoardingHouse"
SET "institutionId" = 'edunexa_chss_2026';

UPDATE "Book"
SET "institutionId" = 'edunexa_chss_2026';

UPDATE "ClassRoom"
SET
    "institutionId" = 'edunexa_chss_2026',
    "campusId" = 'edunexa_chss_main_2026';

UPDATE "ClassRoom" SET "streamKey" = COALESCE("stream", '');

UPDATE "DisciplineCase"
SET "institutionId" = 'edunexa_chss_2026';

UPDATE "Exam"
SET "institutionId" = 'edunexa_chss_2026';

UPDATE "ExamMark"
SET "institutionId" = 'edunexa_chss_2026';

UPDATE "FeeInvoice"
SET "institutionId" = 'edunexa_chss_2026';

UPDATE "FeePayment" AS p
SET "institutionId" = i."institutionId"
FROM "FeeInvoice" AS i
WHERE p."invoiceId" = i."id";

UPDATE "GradingScale"
SET "institutionId" = 'edunexa_chss_2026';

UPDATE "LibraryLoan"
SET "institutionId" = 'edunexa_chss_2026';

UPDATE "Staff"
SET "institutionId" = 'edunexa_chss_2026';

UPDATE "Student"
SET
    "institutionId" = 'edunexa_chss_2026',
    "campusId" = 'edunexa_chss_main_2026';

UPDATE "Subject"
SET "institutionId" = 'edunexa_chss_2026';


UPDATE "Vehicle"
SET "institutionId" = 'edunexa_chss_2026';
-- 10. Keep the existing administrator outside the global platform-admin role.
-- Their institution authority comes from InstitutionMembership.

DO $admin_guard$
DECLARE
  affected_rows INTEGER;
  membership_count INTEGER;
BEGIN
  UPDATE "User"
  SET "platformRole" = 'NONE'
  WHERE "email" = 'admin@caringheart.ug';

  GET DIAGNOSTICS affected_rows = ROW_COUNT;

  IF affected_rows <> 1 THEN
    RAISE EXCEPTION 'Expected exactly one administrator update; updated %.', affected_rows;
  END IF;

  SELECT COUNT(*) INTO membership_count
  FROM "InstitutionMembership"
  WHERE "id" = 'edunexa_chss_admin_2026'
    AND "userId" = (SELECT "id" FROM "User" WHERE "email" = 'admin@caringheart.ug')
    AND "institutionId" = 'edunexa_chss_2026'
    AND "role" = 'INSTITUTION_ADMIN'
    AND "status" = 'ACTIVE'
    AND "accessScope" = 'ALL_CAMPUSES';

  IF membership_count <> 1 THEN
    RAISE EXCEPTION 'Caring Heart administrator membership validation failed.';
  END IF;
END
$admin_guard$;
DO $guard$
BEGIN
  IF EXISTS (
    SELECT 1 FROM "FeePayment" p
    LEFT JOIN "FeeInvoice" i ON i."id" = p."invoiceId"
    WHERE i."id" IS NULL
       OR p."institutionId" IS NULL
       OR p."institutionId" <> i."institutionId"
  ) THEN
    RAISE EXCEPTION 'FeePayment tenant backfill failed.';
  END IF;
END
$guard$;

-- EduNexa comprehensive tenant validation.
-- Verify institution, campus, and existing tenant assignments before constraints.

DO $tenant_guard$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM "Institution"
    WHERE "id" = 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Caring Heart institution record is missing.';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM "Campus"
    WHERE "id" = 'edunexa_chss_main_2026'
      AND "institutionId" = 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Caring Heart Main Campus is missing or incorrectly assigned.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "Announcement"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for Announcement.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "AssessmentCategory"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for AssessmentCategory.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "AssessmentSchedule"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for AssessmentSchedule.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "Assignment"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for Assignment.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "Attendance"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for Attendance.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "AuditLog"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for AuditLog.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "BoardingHouse"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for BoardingHouse.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "Book"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for Book.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "ClassRoom"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for ClassRoom.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "DisciplineCase"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for DisciplineCase.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "Exam"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for Exam.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "ExamMark"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for ExamMark.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "FeeInvoice"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for FeeInvoice.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "FeePayment"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for FeePayment.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "GradingScale"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for GradingScale.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "LibraryLoan"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for LibraryLoan.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "Staff"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for Staff.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "Student"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for Student.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "Subject"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for Subject.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "Vehicle"
    WHERE "institutionId" IS DISTINCT FROM 'edunexa_chss_2026'
  ) THEN
    RAISE EXCEPTION 'Tenant validation failed for Vehicle.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "Student"
    WHERE "campusId" IS DISTINCT FROM 'edunexa_chss_main_2026'
  ) THEN
    RAISE EXCEPTION 'Student campus validation failed.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "ClassRoom"
    WHERE "campusId" IS DISTINCT FROM 'edunexa_chss_main_2026'
  ) THEN
    RAISE EXCEPTION 'ClassRoom campus validation failed.';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM "Student" s
    LEFT JOIN "ClassRoom" c ON c."id" = s."classId"
    WHERE s."classId" IS NOT NULL
      AND (
        c."id" IS NULL
        OR s."institutionId" IS DISTINCT FROM c."institutionId"
        OR s."campusId" IS DISTINCT FROM c."campusId"
      )
  ) THEN
    RAISE EXCEPTION 'Student classroom missing or tenant/campus mismatch.';
  END IF;
END
$tenant_guard$;

DO $assessment_schedule_guard$
BEGIN
  IF EXISTS (
    SELECT 1 FROM "AssessmentSchedule" s
    WHERE s."campusId" IS DISTINCT FROM 'edunexa_chss_main_2026'
  ) THEN
    RAISE EXCEPTION 'Campus validation failed for AssessmentSchedule.';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM "AssessmentSchedule" s
    LEFT JOIN "Exam" e
      ON e."id" = s."examId"
     AND e."institutionId" = s."institutionId"
    WHERE e."id" IS NULL
  ) THEN
    RAISE EXCEPTION 'Exam institution validation failed for AssessmentSchedule.';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM "AssessmentSchedule" s
    LEFT JOIN "ClassRoom" c
      ON c."id" = s."classId"
     AND c."institutionId" = s."institutionId"
     AND c."campusId" = s."campusId"
    WHERE c."id" IS NULL
  ) THEN
    RAISE EXCEPTION 'Classroom campus validation failed for AssessmentSchedule.';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM "AssessmentSchedule" s
    LEFT JOIN "Subject" sub
      ON sub."id" = s."subjectId"
     AND sub."institutionId" = s."institutionId"
    WHERE sub."id" IS NULL
  ) THEN
    RAISE EXCEPTION 'Subject institution validation failed for AssessmentSchedule.';
  END IF;
END
$assessment_schedule_guard$;
DO $class_parent_empty_guard$
BEGIN
  IF EXISTS (SELECT 1 FROM "ClassSubject") THEN
    RAISE EXCEPTION
      'ClassSubject is not empty. Stop and prepare an explicit data backfill.';
  END IF;

  IF EXISTS (SELECT 1 FROM "ParentStudent") THEN
    RAISE EXCEPTION
      'ParentStudent is not empty. Stop and prepare an explicit data backfill.';
  END IF;
END
$class_parent_empty_guard$;

ALTER TABLE "ClassSubject" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "ClassSubject" ALTER COLUMN "campusId" SET NOT NULL;
ALTER TABLE "ParentStudent" ALTER COLUMN "institutionId" SET NOT NULL;

ALTER TABLE "Announcement" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "AssessmentCategory" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "AssessmentSchedule" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "AssessmentSchedule" ALTER COLUMN "campusId" SET NOT NULL;
ALTER TABLE "Assignment" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "Attendance" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "AuditLog" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "BoardingHouse" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "Book" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "ClassRoom" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "DisciplineCase" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "Exam" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "ExamMark" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "ExamMark" ALTER COLUMN "subjectId" SET NOT NULL;

ALTER TABLE "FeeInvoice" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "FeePayment" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "GradingScale" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "LibraryLoan" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "Staff" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "Student" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "Subject" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "Vehicle" ALTER COLUMN "institutionId" SET NOT NULL;
ALTER TABLE "ClassRoom" ALTER COLUMN "campusId" SET NOT NULL;
ALTER TABLE "Student" ALTER COLUMN "campusId" SET NOT NULL;

CREATE INDEX "Announcement_institutionId_idx" ON "Announcement"("institutionId");
CREATE INDEX "AssessmentCategory_institutionId_idx" ON "AssessmentCategory"("institutionId");
CREATE INDEX "AssessmentSchedule_institutionId_idx" ON "AssessmentSchedule"("institutionId");
CREATE INDEX "AssessmentSchedule_institutionId_campusId_idx" ON "AssessmentSchedule"("institutionId", "campusId");
CREATE INDEX "Assignment_institutionId_idx" ON "Assignment"("institutionId");
CREATE INDEX "Attendance_institutionId_idx" ON "Attendance"("institutionId");

CREATE INDEX "AuditLog_institutionId_idx" ON "AuditLog"("institutionId");
CREATE INDEX "BoardingHouse_institutionId_idx" ON "BoardingHouse"("institutionId");
CREATE INDEX "Book_institutionId_idx" ON "Book"("institutionId");
CREATE INDEX "ClassRoom_institutionId_campusId_idx" ON "ClassRoom"("institutionId", "campusId");
CREATE INDEX "DisciplineCase_institutionId_idx" ON "DisciplineCase"("institutionId");

CREATE INDEX "Exam_institutionId_idx" ON "Exam"("institutionId");
CREATE INDEX "ExamMark_institutionId_idx" ON "ExamMark"("institutionId");
CREATE INDEX "FeeInvoice_institutionId_idx" ON "FeeInvoice"("institutionId");
CREATE UNIQUE INDEX "FeeInvoice_id_institutionId_key"
ON "FeeInvoice"("id", "institutionId");
CREATE INDEX "LibraryLoan_institutionId_idx" ON "LibraryLoan"("institutionId");
CREATE INDEX "Staff_institutionId_idx" ON "Staff"("institutionId");

CREATE INDEX "GradingScale_institutionId_idx" ON "GradingScale"("institutionId");
CREATE INDEX "LibraryLoan_studentId_institutionId_idx" ON "LibraryLoan"("studentId", "institutionId");
CREATE INDEX "LibraryLoan_bookId_institutionId_idx" ON "LibraryLoan"("bookId", "institutionId");
CREATE INDEX "ParentStudent_studentId_idx" ON "ParentStudent"("studentId");
CREATE INDEX "ParentStudent_institutionId_idx" ON "ParentStudent"("institutionId");
CREATE INDEX "ClassSubject_institutionId_campusId_idx"
ON "ClassSubject"("institutionId", "campusId");
CREATE INDEX "Student_institutionId_campusId_idx" ON "Student"("institutionId", "campusId");

CREATE INDEX "AuditLog_userId_idx" ON "AuditLog"("userId");
CREATE INDEX "AuditLog_createdAt_idx" ON "AuditLog"("createdAt");
CREATE INDEX "DisciplineCase_studentId_institutionId_idx" ON "DisciplineCase"("studentId", "institutionId");
CREATE INDEX "Subject_institutionId_idx" ON "Subject"("institutionId");
CREATE INDEX "Vehicle_institutionId_idx" ON "Vehicle"("institutionId");

-- 11. Remove old global unique indexes.
-- Their replacements will be scoped to each institution.

DROP INDEX "Book_isbn_key";
DROP INDEX "ClassRoom_name_stream_year_key";
DROP INDEX "Staff_email_key";
DROP INDEX "Staff_staffNo_key";
DROP INDEX "Staff_userId_key";
DROP INDEX "Student_admissionNo_key";
DROP INDEX "Student_userId_key";
DROP INDEX "Subject_code_key";
DROP INDEX "Vehicle_registration_key";

-- 12. Create institution-scoped unique indexes.

CREATE UNIQUE INDEX "AssessmentCategory_id_institutionId_key"
ON "AssessmentCategory"("id", "institutionId");

CREATE UNIQUE INDEX "Book_id_institutionId_key"
ON "Book"("id", "institutionId");

CREATE UNIQUE INDEX "Exam_id_institutionId_key"
ON "Exam"("id", "institutionId");

CREATE UNIQUE INDEX "AssessmentCategory_institutionId_name_key"
ON "AssessmentCategory"("institutionId", "name");

CREATE UNIQUE INDEX "Book_institutionId_isbn_key"
ON "Book"("institutionId", "isbn");

CREATE UNIQUE INDEX "ClassRoom_institutionId_campusId_name_streamKey_year_key"
ON "ClassRoom"("institutionId", "campusId", "name", "streamKey", "year");

CREATE UNIQUE INDEX "ClassRoom_id_institutionId_campusId_key"
ON "ClassRoom"("id", "institutionId", "campusId");

CREATE UNIQUE INDEX "Exam_institutionId_name_term_year_key"
ON "Exam"("institutionId", "name", "term", "year");

CREATE UNIQUE INDEX "Staff_institutionId_staffNo_key"
ON "Staff"("institutionId", "staffNo");

CREATE UNIQUE INDEX "Staff_institutionId_email_key"
ON "Staff"("institutionId", "email");
CREATE UNIQUE INDEX "Staff_institutionId_userId_key"
ON "Staff"("institutionId", "userId");

CREATE UNIQUE INDEX "Student_id_institutionId_key"
ON "Student"("id", "institutionId");

CREATE UNIQUE INDEX "Subject_id_institutionId_key"
ON "Subject"("id", "institutionId");

CREATE UNIQUE INDEX "Student_institutionId_admissionNo_key"
ON "Student"("institutionId", "admissionNo");
CREATE UNIQUE INDEX "Student_institutionId_userId_key"
ON "Student"("institutionId", "userId");

CREATE UNIQUE INDEX "Subject_institutionId_code_key"
ON "Subject"("institutionId", "code");

CREATE UNIQUE INDEX "Vehicle_institutionId_registration_key"
ON "Vehicle"("institutionId", "registration");
-- 13. Replace the old student-class foreign key with tenant-safe relationships.

ALTER TABLE "Student"
DROP CONSTRAINT "Student_classId_fkey";

ALTER TABLE "Student"
ADD CONSTRAINT "Student_campusId_institutionId_fkey"
FOREIGN KEY ("campusId", "institutionId")
REFERENCES "Campus"("id", "institutionId")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "Student"
ADD CONSTRAINT "Student_classId_institutionId_campusId_fkey"
FOREIGN KEY ("classId", "institutionId", "campusId")
REFERENCES "ClassRoom"("id", "institutionId", "campusId")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "ClassRoom"
ADD CONSTRAINT "ClassRoom_campusId_institutionId_fkey"
FOREIGN KEY ("campusId", "institutionId")
REFERENCES "Campus"("id", "institutionId")
ON DELETE RESTRICT ON UPDATE CASCADE;
-- 14. Protect all institution-owned records from institution deletion.

ALTER TABLE "Student"
ADD CONSTRAINT "Student_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "Staff"
ADD CONSTRAINT "Staff_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "ClassRoom"
ADD CONSTRAINT "ClassRoom_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "Subject"
ADD CONSTRAINT "Subject_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "Attendance"
ADD CONSTRAINT "Attendance_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "Exam"
ADD CONSTRAINT "Exam_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "ExamMark"
ADD CONSTRAINT "ExamMark_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "FeeInvoice"
ADD CONSTRAINT "FeeInvoice_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "FeePayment"
ADD CONSTRAINT "FeePayment_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "FeePayment"
DROP CONSTRAINT "FeePayment_invoiceId_fkey";

ALTER TABLE "FeePayment"
ADD CONSTRAINT "FeePayment_invoiceId_institutionId_fkey"
FOREIGN KEY ("invoiceId", "institutionId")
REFERENCES "FeeInvoice"("id", "institutionId")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "Book"
ADD CONSTRAINT "Book_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "LibraryLoan"
ADD CONSTRAINT "LibraryLoan_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "BoardingHouse"
ADD CONSTRAINT "BoardingHouse_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "Vehicle"
ADD CONSTRAINT "Vehicle_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "Announcement"
ADD CONSTRAINT "Announcement_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "DisciplineCase"
ADD CONSTRAINT "DisciplineCase_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "Assignment"
ADD CONSTRAINT "Assignment_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "AuditLog"
ADD CONSTRAINT "AuditLog_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;



ALTER TABLE "GradingScale"
ADD CONSTRAINT "GradingScale_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "AssessmentCategory"
ADD CONSTRAINT "AssessmentCategory_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "AssessmentSchedule"
ADD CONSTRAINT "AssessmentSchedule_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "ClassSubject"
DROP CONSTRAINT "ClassSubject_classId_fkey";
ALTER TABLE "ClassSubject"
DROP CONSTRAINT "ClassSubject_subjectId_fkey";
ALTER TABLE "ClassSubject"
ADD CONSTRAINT "ClassSubject_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "ClassSubject"
ADD CONSTRAINT "ClassSubject_campusId_institutionId_fkey"
FOREIGN KEY ("campusId", "institutionId")
REFERENCES "Campus"("id", "institutionId")
ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "ClassSubject"
ADD CONSTRAINT "ClassSubject_classId_institutionId_campusId_fkey"
FOREIGN KEY ("classId", "institutionId", "campusId")
REFERENCES "ClassRoom"("id", "institutionId", "campusId")
ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ClassSubject"
ADD CONSTRAINT "ClassSubject_subjectId_institutionId_fkey"
FOREIGN KEY ("subjectId", "institutionId")
REFERENCES "Subject"("id", "institutionId")
ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ParentStudent"
ADD CONSTRAINT "ParentStudent_institutionId_fkey"
FOREIGN KEY ("institutionId") REFERENCES "Institution"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "ParentStudent"
DROP CONSTRAINT "ParentStudent_studentId_fkey";

ALTER TABLE "ParentStudent"
ADD CONSTRAINT "ParentStudent_studentId_institutionId_fkey"
FOREIGN KEY ("studentId", "institutionId")
REFERENCES "Student"("id", "institutionId")
ON DELETE CASCADE ON UPDATE CASCADE;

 -- Tenant-safe composite foreign keys: attendance, exams and exam marks
ALTER TABLE "Attendance" DROP CONSTRAINT IF EXISTS "Attendance_studentId_fkey";
ALTER TABLE "Attendance" ADD CONSTRAINT "Attendance_studentId_institutionId_fkey" FOREIGN KEY ("studentId", "institutionId") REFERENCES "Student"("id", "institutionId") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Exam" DROP CONSTRAINT IF EXISTS "Exam_categoryId_fkey";
ALTER TABLE "Exam" ADD CONSTRAINT "Exam_categoryId_institutionId_fkey" FOREIGN KEY ("categoryId", "institutionId") REFERENCES "AssessmentCategory"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "ExamMark" DROP CONSTRAINT IF EXISTS "ExamMark_examId_fkey";
ALTER TABLE "ExamMark" DROP CONSTRAINT IF EXISTS "ExamMark_studentId_fkey";
ALTER TABLE "ExamMark" DROP CONSTRAINT IF EXISTS "ExamMark_subjectId_fkey";
ALTER TABLE "ExamMark" ADD CONSTRAINT "ExamMark_examId_institutionId_fkey" FOREIGN KEY ("examId", "institutionId") REFERENCES "Exam"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "ExamMark" ADD CONSTRAINT "ExamMark_studentId_institutionId_fkey" FOREIGN KEY ("studentId", "institutionId") REFERENCES "Student"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "ExamMark" ADD CONSTRAINT "ExamMark_subjectId_institutionId_fkey" FOREIGN KEY ("subjectId", "institutionId") REFERENCES "Subject"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

 -- Tenant-safe composite foreign keys: invoices, library loans and discipline
ALTER TABLE "FeeInvoice" DROP CONSTRAINT IF EXISTS "FeeInvoice_studentId_fkey";
ALTER TABLE "FeeInvoice" ADD CONSTRAINT "FeeInvoice_studentId_institutionId_fkey" FOREIGN KEY ("studentId", "institutionId") REFERENCES "Student"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "LibraryLoan" DROP CONSTRAINT IF EXISTS "LibraryLoan_bookId_fkey";
ALTER TABLE "LibraryLoan" DROP CONSTRAINT IF EXISTS "LibraryLoan_studentId_fkey";
ALTER TABLE "LibraryLoan" ADD CONSTRAINT "LibraryLoan_bookId_institutionId_fkey" FOREIGN KEY ("bookId", "institutionId") REFERENCES "Book"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "LibraryLoan" ADD CONSTRAINT "LibraryLoan_studentId_institutionId_fkey" FOREIGN KEY ("studentId", "institutionId") REFERENCES "Student"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "DisciplineCase" DROP CONSTRAINT IF EXISTS "DisciplineCase_studentId_fkey";
ALTER TABLE "DisciplineCase" ADD CONSTRAINT "DisciplineCase_studentId_institutionId_fkey" FOREIGN KEY ("studentId", "institutionId") REFERENCES "Student"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

 -- Tenant-safe composite foreign keys: assessment schedules
ALTER TABLE "AssessmentSchedule" DROP CONSTRAINT IF EXISTS "AssessmentSchedule_examId_fkey";
ALTER TABLE "AssessmentSchedule" DROP CONSTRAINT IF EXISTS "AssessmentSchedule_classId_fkey";
ALTER TABLE "AssessmentSchedule" DROP CONSTRAINT IF EXISTS "AssessmentSchedule_subjectId_fkey";
ALTER TABLE "AssessmentSchedule" ADD CONSTRAINT "AssessmentSchedule_examId_institutionId_fkey" FOREIGN KEY ("examId", "institutionId") REFERENCES "Exam"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "AssessmentSchedule" ADD CONSTRAINT "AssessmentSchedule_classId_institutionId_campusId_fkey" FOREIGN KEY ("classId", "institutionId", "campusId") REFERENCES "ClassRoom"("id", "institutionId", "campusId") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "AssessmentSchedule" ADD CONSTRAINT "AssessmentSchedule_subjectId_institutionId_fkey" FOREIGN KEY ("subjectId", "institutionId") REFERENCES "Subject"("id", "institutionId") ON DELETE RESTRICT ON UPDATE CASCADE;

COMMIT;
