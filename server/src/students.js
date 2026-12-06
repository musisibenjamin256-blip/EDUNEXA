
import express from "express";
import { z } from "zod";
import { prisma } from "./db.js";
import {
  requireInstitutionContext,
  requireCampusContext,
  allowInstitutionRoles
} from "./middleware.js";

const router = express.Router();

// Every learner request must have a verified institution and campus.
router.use(requireInstitutionContext, requireCampusContext);

const learnerManagers = [
  "INSTITUTION_ADMIN",
  "DIRECTOR",
  "HEADTEACHER",
  "DEPUTY_HEADTEACHER",
  "DOS",
  "SECRETARY"
];

const learnerArchivists = [
  "INSTITUTION_ADMIN",
  "DIRECTOR",
  "HEADTEACHER"
];

const learnerSchema = z.object({
  admissionNo: z.string().trim().min(1).max(50),
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  otherNames: z.string().trim().max(100).optional().nullable(),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]),
  dateOfBirth: z.preprocess(value => value === "" || value === null ? null : value, z.coerce.date().nullable().optional()),
  guardianName: z.string().trim().max(150).optional().nullable(),
  guardianPhone: z.string().trim().max(30).optional().nullable(),
  guardianEmail: z.string().trim().email().optional().nullable().or(z.literal("")),
  address: z.string().trim().max(500).optional().nullable(),
  classId: z.preprocess(value => value === "" ? null : value, z.string().trim().min(1).nullable().optional())
}).strict();

const learnerUpdateSchema = learnerSchema.partial().strict();

function cleanOptionalValues(data) {
  const cleaned = { ...data };

  for (const key of Object.keys(cleaned)) {
    if (cleaned[key] === "") cleaned[key] = null;
  }

  return cleaned;
}

async function writeAuditLog(req, action, entityId, details = null) {
  await prisma.auditLog.create({
    data: {
      userId: req.user.sub,
      institutionId: req.institutionContext.institutionId,
      action,
      entity: "student",
      entityId,
      details
    }
  });
}

// List active learners in the verified institution and campus.
router.get(
  "/",
  allowInstitutionRoles(...learnerManagers),
  async (req, res, next) => {
    try {
      const rows = await prisma.student.findMany({
        where: {
          institutionId: req.institutionContext.institutionId,
          campusId: req.institutionContext.campusId,
          active: true
        },
        select: {
          id: true,
          admissionNo: true,
          firstName: true,
          lastName: true,
          otherNames: true,
          gender: true,
          dateOfBirth: true,
          classId: true,
          guardianName: true,
          guardianPhone: true,
          guardianEmail: true,
          address: true,
          active: true,
          createdAt: true,
          classRoom: {
            select: {
              id: true,
              name: true,
              level: true,
              stream: true,
              year: true
            }
          }
        },
        orderBy: { createdAt: "desc" },
        take: 250
      });

      res.json(rows);
    } catch (error) {
      next(error);
    }
  }
);

// Register a learner.
router.post(
  "/",
  allowInstitutionRoles(...learnerManagers),
  async (req, res, next) => {
    try {
      const parsed = learnerSchema.safeParse(req.body);

      if (!parsed.success) {
        return res.status(400).json({
          message: "Invalid learner details.",
          errors: parsed.error.flatten()
        });
      }

      const data = cleanOptionalValues(parsed.data);
      const institutionId = req.institutionContext.institutionId;
      const campusId = req.institutionContext.campusId;

      if (data.classId) {
        const classroom = await prisma.classRoom.findFirst({
          where: {
            id: data.classId,
            institutionId,
            campusId,
            active: true
          },
          select: { id: true }
        });

        if (!classroom) {
          return res.status(400).json({
            message: "The selected class is not available in this campus."
          });
        }
      }

      const learner = await prisma.student.create({
        data: {
          ...data,
          institutionId,
          campusId
        },
        select: {
          id: true,
          admissionNo: true,
          firstName: true,
          lastName: true,
          otherNames: true,
          gender: true,
          dateOfBirth: true,
          classId: true,
          guardianName: true,
          guardianPhone: true,
          guardianEmail: true,
          address: true,
          active: true,
          createdAt: true
        }
      });

      await writeAuditLog(req, "CREATE", learner.id, "Learner registered");

      res.status(201).json(learner);
    } catch (error) {
      if (error.code === "P2002") {
        return res.status(409).json({
          message: "That admission number already exists in this institution."
        });
      }

      next(error);
    }
  }
);

// Edit an existing active learner.
router.patch(
  "/:id",
  allowInstitutionRoles(...learnerManagers),
  async (req, res, next) => {
    try {
      const parsed = learnerUpdateSchema.safeParse(req.body);

      if (!parsed.success || Object.keys(req.body).length === 0) {
        return res.status(400).json({
          message: "Invalid or empty learner update.",
          errors: parsed.success ? undefined : parsed.error.flatten()
        });
      }

      const data = cleanOptionalValues(parsed.data);
      const institutionId = req.institutionContext.institutionId;
      const campusId = req.institutionContext.campusId;

      const existing = await prisma.student.findFirst({
        where: {
          id: req.params.id,
          institutionId,
          campusId,
          active: true
        },
        select: { id: true }
      });

      if (!existing) {
        return res.status(404).json({
          message: "Learner not found."
        });
      }

      if (data.classId) {
        const classroom = await prisma.classRoom.findFirst({
          where: {
            id: data.classId,
            institutionId,
            campusId,
            active: true
          },
          select: { id: true }
        });

        if (!classroom) {
          return res.status(400).json({
            message: "The selected class is not available in this campus."
          });
        }
      }

      await prisma.student.updateMany({
        where: {
          id: req.params.id,
          institutionId,
          campusId,
          active: true
        },
        data
      });

      const learner = await prisma.student.findFirst({
        where: {
          id: req.params.id,
          institutionId,
          campusId,
          active: true
        },
        select: {
          id: true,
          admissionNo: true,
          firstName: true,
          lastName: true,
          otherNames: true,
          gender: true,
          dateOfBirth: true,
          classId: true,
          guardianName: true,
          guardianPhone: true,
          guardianEmail: true,
          address: true,
          active: true,
          createdAt: true
        }
      });

      await writeAuditLog(req, "UPDATE", learner.id, "Learner details updated");

      res.json(learner);
    } catch (error) {
      if (error.code === "P2002") {
        return res.status(409).json({
          message: "That admission number already exists in this institution."
        });
      }

      next(error);
    }
  }
);

// Archive a learner. Physical deletion is not permitted here.
router.post(
  "/:id/archive",
  allowInstitutionRoles(...learnerArchivists),
  async (req, res, next) => {
    try {
      const institutionId = req.institutionContext.institutionId;
      const campusId = req.institutionContext.campusId;

      const result = await prisma.student.updateMany({
        where: {
          id: req.params.id,
          institutionId,
          campusId,
          active: true
        },
        data: { active: false }
      });

      if (result.count === 0) {
        return res.status(404).json({
          message: "Active learner not found."
        });
      }

      await writeAuditLog(req, "ARCHIVE", req.params.id, "Learner archived");

      res.json({
        message: "Learner archived successfully."
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
