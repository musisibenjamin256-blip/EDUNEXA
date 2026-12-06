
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

const scheduleFields = {
  title: z.string().trim().min(1).max(150),
  examId: z.string().min(1),
  classId: z.string().min(1),
  subjectId: z.string().min(1),
  examDate: z.coerce.date(),
  startTime: z.string().trim().max(10).nullable().optional(),
  endTime: z.string().trim().max(10).nullable().optional(),
  venue: z.string().trim().max(150).nullable().optional(),
  instructions: z.string().trim().max(2000).nullable().optional()
};

const createScheduleSchema = z.object(scheduleFields).strict();
const updateScheduleSchema = createScheduleSchema.partial().strict();

const cancelScheduleSchema = z.object({
  cancelReason: z.string().trim().max(1000).nullable().optional()
}).strict();

const scheduleInclude = {
  exam: true,
  classRoom: true,
  subject: true
};

async function writeAudit(tx, req, action, scheduleId, details) {
  await tx.auditLog.create({
    data: {
      userId: req.institutionContext.userId,
      institutionId: req.institutionContext.institutionId,
      action,
      entity: "AssessmentSchedule",
      entityId: scheduleId,
      details
    }
  });
}

async function validateScheduleRelations(institutionId, campusId, data) {
  const [exam, classRoom, subject, classSubject] = await Promise.all([
    prisma.exam.findFirst({
      where: { id: data.examId, institutionId },
      select: { id: true }
    }),
    prisma.classRoom.findFirst({
      where: { id: data.classId, institutionId, campusId },
      select: { id: true }
    }),
    prisma.subject.findFirst({
      where: { id: data.subjectId, institutionId },
      select: { id: true }
    }),
    prisma.classSubject.findFirst({
      where: {
        institutionId,
        campusId,
        classId: data.classId,
        subjectId: data.subjectId
      },
      select: { id: true }
    })
  ]);

  if (!exam) return "The selected exam does not belong to this institution.";
  if (!classRoom) return "The selected class does not belong to this campus.";
  if (!subject) return "The selected subject does not belong to this institution.";
  if (!classSubject) return "This subject is not assigned to the selected class.";

  return null;
}

// GET: View schedules.
router.get("/", async (req, res, next) => {
  try {
    const { institutionId, campusId, role, userId } = req.institutionContext;

    const where = { institutionId, campusId };

    if (req.query.status !== undefined) {
      const parsedStatus = z.enum(["SCHEDULED", "CANCELLED"])
        .safeParse(req.query.status);

      if (!parsedStatus.success) {
        return res.status(400).json({ message: "Invalid schedule status." });
      }

      where.status = parsedStatus.data;
    }

    if (role === "TEACHER") {
      const staff = await prisma.staff.findFirst({
        where: { institutionId, userId, active: true },
        select: { id: true }
      });

      if (!staff) return res.json([]);

      const assignments = await prisma.teacherAssignment.findMany({
        where: {
          institutionId,
          campusId,
          staffId: staff.id,
          active: true,
          classSubject: { institutionId, campusId }
        },
        select: {
          classSubject: {
            select: { classId: true, subjectId: true }
          }
        }
      });

      const assignedPairs = assignments.map(item => ({
        classId: item.classSubject.classId,
        subjectId: item.classSubject.subjectId
      }));

      if (assignedPairs.length === 0) return res.json([]);

      where.OR = assignedPairs;
    }

    const schedules = await prisma.assessmentSchedule.findMany({
      where,
      include: scheduleInclude,
      orderBy: [
        { examDate: "asc" },
        { startTime: "asc" }
      ]
    });

    return res.json(schedules);
  } catch (error) {
    next(error);
  }
});

// POST: Create a schedule.
router.post(
  "/",
  allowInstitutionRoles(...MANAGEMENT_ROLES),
  async (req, res, next) => {
    try {
      const parsed = createScheduleSchema.safeParse(req.body);

      if (!parsed.success) {
        return res.status(400).json({
          message: "Invalid assessment schedule details.",
          errors: parsed.error.flatten()
        });
      }

      const { institutionId, campusId } = req.institutionContext;

      const relationError = await validateScheduleRelations(
        institutionId,
        campusId,
        parsed.data
      );

      if (relationError) {
        return res.status(400).json({ message: relationError });
      }

      const schedule = await prisma.$transaction(async tx => {
        const created = await tx.assessmentSchedule.create({
          data: { ...parsed.data, institutionId, campusId },
          include: scheduleInclude
        });

        await writeAudit(
          tx,
          req,
          "CREATE",
          created.id,
          "Created assessment schedule."
        );

        return created;
      });

      return res.status(201).json(schedule);
    } catch (error) {
      next(error);
    }
  }
);

// PATCH: Edit a scheduled assessment.
router.patch(
  "/:id",
  allowInstitutionRoles(...MANAGEMENT_ROLES),
  async (req, res, next) => {
    try {
      const parsed = updateScheduleSchema.safeParse(req.body);

      if (!parsed.success || Object.keys(req.body || {}).length === 0) {
        return res.status(400).json({
          message: "Invalid or empty schedule update.",
          errors: parsed.success ? undefined : parsed.error.flatten()
        });
      }

      const { institutionId, campusId } = req.institutionContext;

      const existing = await prisma.assessmentSchedule.findFirst({
        where: {
          id: req.params.id,
          institutionId,
          campusId,
          status: "SCHEDULED"
        }
      });

      if (!existing) {
        return res.status(404).json({
          message: "Scheduled assessment not found."
        });
      }

      const updatedFields = { ...existing, ...parsed.data };

      const relationError = await validateScheduleRelations(
        institutionId,
        campusId,
        updatedFields
      );

      if (relationError) {
        return res.status(400).json({ message: relationError });
      }

      const schedule = await prisma.$transaction(async tx => {
        const updated = await tx.assessmentSchedule.update({
          where: { id: existing.id },
          data: parsed.data,
          include: scheduleInclude
        });

        await writeAudit(
          tx,
          req,
          "UPDATE",
          updated.id,
          "Updated assessment schedule."
        );

        return updated;
      });

      return res.json(schedule);
    } catch (error) {
      next(error);
    }
  }
);

// POST: Cancel a schedule and preserve its history.
router.post(
  "/:id/cancel",
  allowInstitutionRoles(...MANAGEMENT_ROLES),
  async (req, res, next) => {
    try {
      const parsed = cancelScheduleSchema.safeParse(req.body || {});

      if (!parsed.success) {
        return res.status(400).json({
          message: "Invalid cancellation details."
        });
      }

      const { institutionId, campusId } = req.institutionContext;

      const existing = await prisma.assessmentSchedule.findFirst({
        where: {
          id: req.params.id,
          institutionId,
          campusId,
          status: "SCHEDULED"
        },
        select: { id: true }
      });

      if (!existing) {
        return res.status(404).json({
          message: "Scheduled assessment not found or already cancelled."
        });
      }

      const schedule = await prisma.$transaction(async tx => {
        const cancelled = await tx.assessmentSchedule.update({
          where: { id: existing.id },
          data: {
            status: "CANCELLED",
            cancelledAt: new Date(),
            cancelReason: parsed.data.cancelReason ?? null
          },
          include: scheduleInclude
        });

        await writeAudit(
          tx,
          req,
          "CANCEL",
          cancelled.id,
          parsed.data.cancelReason || "Assessment schedule cancelled."
        );

        return cancelled;
      });

      return res.json(schedule);
    } catch (error) {
      next(error);
    }
  }
);

// DELETE: Never permanently delete assessment history.
router.delete(
  "/:id",
  allowInstitutionRoles(...MANAGEMENT_ROLES),
  async (req, res) => {
    const existing = await prisma.assessmentSchedule.findFirst({
      where: {
        id: req.params.id,
        institutionId: req.institutionContext.institutionId,
        campusId: req.institutionContext.campusId
      },
      select: { id: true }
    });

    if (!existing) {
      return res.status(404).json({
        message: "Assessment schedule not found."
      });
    }

    return res.status(409).json({
      message: "Permanent deletion is disabled. Cancel the schedule instead."
    });
  }
);

export default router;
