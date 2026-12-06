import express from "express";
import { z } from "zod";
import { prisma } from "./db.js";
import {
  authenticate,
  requireInstitutionContext,
  requireCampusContext,
  allowInstitutionRoles
} from "./middleware.js";

const router = express.Router();

const MANAGEMENT_ROLES = [
  "INSTITUTION_ADMIN",
  "DIRECTOR",
  "HEADTEACHER",
  "DOS"
];

router.use(
  authenticate,
  requireInstitutionContext,
  requireCampusContext
);

const createSchemeSchema = z.object({
  classSubjectId: z.string().min(1),
  academicYear: z.number().int().min(2000).max(2100),
  academicYearId: z.string().nullable().optional(),
  term: z.string().trim().min(1).max(50),
  name: z.string().trim().min(1).max(150)
}).strict();

function institution(req) {
  return req.institutionContext;
}

function schemeInclude() {
  return {
    classSubject: {
      include: {
        classRoom: true,
        subject: true
      }
    },
    academicYearRecord: true,
    categories: {
      include: {
        category: true,
        items: {
          include: {
            exam: true
          }
        }
      }
    }
  };
}

async function writeAudit(tx, req, action, entityId, details = {}) {
  const context = institution(req);

  await tx.auditLog.create({
    data: {
      institutionId: context.institutionId,
      userId: context.userId,
      action,
      entity: "AssessmentScheme",
      entityId,
      details: JSON.stringify(details)
    }
  });
}

async function canViewScheme(req, scheme) {
  const context = institution(req);

  if (context.role !== "TEACHER") {
    return true;
  }

  const staff = await prisma.staff.findFirst({
    where: {
      institutionId: context.institutionId,
      userId: context.userId,
      active: true
    },
    select: { id: true }
  });

  if (!staff) return false;

  const assignment = await prisma.teacherAssignment.findFirst({
    where: {
      institutionId: context.institutionId,
      campusId: context.campusId,
      staffId: staff.id,
      classSubjectId: scheme.classSubjectId,
      active: true,
      endedAt: null
    },
    select: { id: true }
  });

  return Boolean(assignment);
}

// GET /api/assessment-schemes
router.get("/", async (req, res, next) => {
  try {
    const context = institution(req);

    const where = {
      institutionId: context.institutionId,
      campusId: context.campusId
    };

    if (context.role === "TEACHER") {
      const staff = await prisma.staff.findFirst({
        where: {
          institutionId: context.institutionId,
          userId: context.userId,
          active: true
        },
        select: { id: true }
      });

      if (!staff) return res.json([]);

      const assignments = await prisma.teacherAssignment.findMany({
        where: {
          institutionId: context.institutionId,
          campusId: context.campusId,
          staffId: staff.id,
          active: true,
          endedAt: null
        },
        select: { classSubjectId: true }
      });

      where.classSubjectId = {
        in: assignments.map(item => item.classSubjectId)
      };
    }

    const schemes = await prisma.assessmentScheme.findMany({
      where,
      include: schemeInclude(),
      orderBy: [
        { academicYear: "desc" },
        { term: "asc" },
        { name: "asc" },
        { version: "desc" }
      ]
    });

    return res.json(schemes);
  } catch (error) {
    next(error);
  }
});

// POST /api/assessment-schemes
router.post(
  "/",
  allowInstitutionRoles(...MANAGEMENT_ROLES),
  async (req, res, next) => {
    try {
      const parsed = createSchemeSchema.safeParse(req.body);

      if (!parsed.success) {
        return res.status(400).json({
          message: "Invalid assessment scheme details.",
          errors: parsed.error.flatten()
        });
      }

      const context = institution(req);
      const data = parsed.data;

      const classSubject = await prisma.classSubject.findFirst({
        where: {
          id: data.classSubjectId,
          institutionId: context.institutionId,
          campusId: context.campusId,
          classRoom: { active: true }
        },
        include: {
          classRoom: true,
          subject: true
        }
      });

      if (!classSubject) {
        return res.status(400).json({
          message: "The selected class and subject are not available in this campus."
        });
      }

      if (data.academicYearId) {
        const academicYear = await prisma.academicYear.findFirst({
          where: {
            id: data.academicYearId,
            institutionId: context.institutionId,
            OR: [
              {
                scope: "INSTITUTION",
                campusId: null
              },
              {
                scope: "CAMPUS",
                campusId: context.campusId
              }
            ]
          }
        });

        if (!academicYear) {
          return res.status(400).json({
            message: "The selected academic year is not available to this campus."
          });
        }
      }

      const existing = await prisma.assessmentScheme.findFirst({
        where: {
          institutionId: context.institutionId,
          campusId: context.campusId,
          classSubjectId: data.classSubjectId,
          academicYear: data.academicYear,
          term: data.term,
          version: 1
        }
      });

      if (existing) {
        return res.status(409).json({
          message: "A version 1 scheme already exists for this class, subject, year and term."
        });
      }

      const scheme = await prisma.$transaction(async tx => {
        const created = await tx.assessmentScheme.create({
          data: {
            institutionId: context.institutionId,
            campusId: context.campusId,
            classSubjectId: data.classSubjectId,
            academicYear: data.academicYear,
            academicYearId: data.academicYearId || null,
            term: data.term,
            name: data.name,
            version: 1,
            status: "DRAFT"
          },
          include: schemeInclude()
        });

        await writeAudit(
          tx,
          req,
          "ASSESSMENT_SCHEME_CREATED",
          created.id,
          {
            name: created.name,
            classSubjectId: created.classSubjectId,
            academicYear: created.academicYear,
            term: created.term
          }
        );

        return created;
      });

      return res.status(201).json(scheme);
    } catch (error) {
      next(error);
    }
  }
);

export default router;
