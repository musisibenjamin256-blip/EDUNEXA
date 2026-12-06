import express from "express";
import { z } from "zod";
import { prisma } from "./db.js";
import {
  requireInstitutionContext,
  requireCampusContext,
  allowInstitutionRoles
} from "./middleware.js";
const router = express.Router();
// Every Boarding request requires verified institution and campus access.
router.use(requireInstitutionContext, requireCampusContext);
// Only these institution roles may access Boarding operations.
const boardingRoles = [
  "INSTITUTION_ADMIN",
  "DIRECTOR",
  "HEADTEACHER",
  "CAMPUS_MANAGER",
  "WARDEN"
];
const houseCreateSchema = z.object({
  name: z.string().trim().min(1).max(100),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]),
  capacity: z.number().int().positive().max(10000)
}).strict();
const houseUpdateSchema = z.object({
  name: z.string().trim().min(1).max(100).optional(),
  capacity: z.number().int().positive().max(10000).optional()
}).strict();
const assignmentSchema = z.object({
  studentId: z.string().trim().min(1),
  boardingHouseId: z.string().trim().min(1),
  notes: z.string().trim().max(1000).optional().nullable()
}).strict();
const transferSchema = z.object({
  targetBoardingHouseId: z.string().trim().min(1),
  notes: z.string().trim().max(1000).optional().nullable()
}).strict();
const dischargeSchema = z.object({
  notes: z.string().trim().max(1000).optional().nullable()
}).strict();
function institutionScope(req) {
  return {
    institutionId: req.institutionContext.institutionId,
    campusId: req.institutionContext.campusId
  };
}
function auditData(req, action, entity, entityId, details = {}) {
  return {
    userId: req.user.sub,
    institutionId: req.institutionContext.institutionId,
    action,
    entity,
    entityId,
    details: JSON.stringify({
      campusId: req.institutionContext.campusId,
      ...details
    })
  };
}
function sendValidationError(res, parsed, message) {
  return res.status(400).json({
    message,
    errors: parsed.error.flatten()
  });
}
// Boarding route definitions.
// List Boarding houses in the verified campus.
router.get(
  "/houses",
  allowInstitutionRoles(...boardingRoles),
  async (req, res, next) => {
    try {
      const scope = institutionScope(req);
      const houses = await prisma.boardingHouse.findMany({
        where: scope,
        select: {
          id: true,
          name: true,
          gender: true,
          capacity: true,
          status: true,
          _count: {
            select: {
              boardingAssignments: {
                where: { status: "ACTIVE" }
              }
            }
          }
        },
        orderBy: { name: "asc" }
      });
      res.json(houses.map(house => ({
        ...house,
        occupied: house._count.boardingAssignments,
        available: Math.max(
          0,
          house.capacity - house._count.boardingAssignments
        ),
        _count: undefined
      })));
    } catch (error) {
      next(error);
    }
  }
);
// Create a Boarding house in the verified campus.
router.post(
  "/houses",
  allowInstitutionRoles(...boardingRoles),
  async (req, res, next) => {
    try {
      const parsed = houseCreateSchema.safeParse(req.body);
      if (!parsed.success) {
        return sendValidationError(
          res,
          parsed,
          "Invalid Boarding house details."
        );
      }
      const scope = institutionScope(req);
      const house = await prisma.$transaction(async tx => {
        const created = await tx.boardingHouse.create({
          data: {
            ...parsed.data,
            ...scope
          },
          select: {
            id: true,
            name: true,
            gender: true,
            capacity: true,
            status: true,
          }
        });
        await tx.auditLog.create({
          data: auditData(
            req,
            "CREATE",
            "boardingHouse",
            created.id,
            {
              name: created.name,
              gender: created.gender,
              capacity: created.capacity
            }
          )
        });
        return created;
      });
      res.status(201).json({
        ...house,
        occupied: 0,
        available: house.capacity
      });
    } catch (error) {
      next(error);
    }
  }
);
// Edit a Boarding house without reducing capacity below occupancy.
router.patch(
  "/houses/:id",
  allowInstitutionRoles(...boardingRoles),
  async (req, res, next) => {
    try {
      const parsed = houseUpdateSchema.safeParse(req.body);
      if (
        !parsed.success ||
        Object.keys(req.body).length === 0
      ) {
        return res.status(400).json({
          message: "Invalid or empty house update.",
          errors: parsed.success ? undefined : parsed.error.flatten()
        });
      }
      const scope = institutionScope(req);
      const house = await prisma.$transaction(async tx => {
        await tx.$queryRaw`
          SELECT "id"
          FROM "BoardingHouse"
          WHERE "id" = ${req.params.id}
            AND "institutionId" = ${scope.institutionId}
            AND "campusId" = ${scope.campusId}
          FOR UPDATE
        `;
        const existing = await tx.boardingHouse.findFirst({
          where: { id: req.params.id, ...scope }
        });
        if (!existing) {
          const error = new Error("Boarding house not found.");
          error.status = 404;
          throw error;
        }
        if (parsed.data.capacity !== undefined) {
          const occupied = await tx.boardingAssignment.count({
            where: {
              boardingHouseId: existing.id,
              ...scope,
              status: "ACTIVE"
            }
          });
          if (parsed.data.capacity < occupied) {
            const error = new Error(
              "Capacity cannot be lower than current occupancy."
            );
            error.status = 409;
            throw error;
          }
        }
        const updated = await tx.boardingHouse.update({
          where: { id_institutionId_campusId: {
            id: existing.id,
            institutionId: scope.institutionId,
            campusId: scope.campusId
          }},
          data: parsed.data,
          select: {
            id: true,
            name: true,
            gender: true,
            capacity: true,
            status: true,
          }
        });
        await tx.auditLog.create({
          data: auditData(
            req,
            "UPDATE",
            "boardingHouse",
            updated.id,
            { changes: parsed.data }
          )
        });
        return updated;
      });
      res.json(house);
    } catch (error) {
      if (error.status) {
        return res.status(error.status).json({
          message: error.message
        });
      }
      next(error);
    }
  }
);
// Deactivate a Boarding house while preserving assignment history.
router.post(
  "/houses/:id/deactivate",
  allowInstitutionRoles(...boardingRoles),
  async (req, res, next) => {
    try {
      const scope = institutionScope(req);
      const result = await prisma.$transaction(async tx => {
        await tx.$queryRaw`
          SELECT "id"
          FROM "BoardingHouse"
          WHERE "id" = ${req.params.id}
            AND "institutionId" = ${scope.institutionId}
            AND "campusId" = ${scope.campusId}
          FOR UPDATE
        `;
        const existing = await tx.boardingHouse.findFirst({
          where: { id: req.params.id, ...scope },
          select: { id: true, status: true }
        });
        if (!existing) {
          const error = new Error("Boarding house not found.");
          error.status = 404;
          throw error;
        }
        if (existing.status === "INACTIVE") {
          const error = new Error("This Boarding house is already inactive.");
          error.status = 409;
          throw error;
        }
        const updated = await tx.boardingHouse.update({
          where: {
            id_institutionId_campusId: {
              id: existing.id,
              institutionId: scope.institutionId,
              campusId: scope.campusId
            }
          },
          data: { status: "INACTIVE" },
          select: {
            id: true,
            name: true,
            gender: true,
            capacity: true,
            status: true
          }
        });
        await tx.auditLog.create({
          data: auditData(
            req,
            "DEACTIVATE",
            "boardingHouse",
            updated.id
          )
        });
        return updated;
      });
      res.json({
        message: "Boarding house deactivated. Existing assignments were preserved.",
        house: result
      });
    } catch (error) {
      if (error.status) {
        return res.status(error.status).json({
          message: error.message
        });
      }
      next(error);
    }
  }
);
// Assign an active learner to a Boarding house.
router.post(
  "/assignments",
  allowInstitutionRoles(...boardingRoles),
  async (req, res, next) => {
    try {
      const parsed = assignmentSchema.safeParse(req.body);
      if (!parsed.success) {
        return sendValidationError(
          res,
          parsed,
          "Invalid learner assignment details."
        );
      }
      const scope = institutionScope(req);
      const { studentId, boardingHouseId, notes } = parsed.data;
      const assignment = await prisma.$transaction(async tx => {
        // Lock the house so concurrent assignments cannot exceed capacity.
        await tx.$queryRaw`
          SELECT "id"
          FROM "BoardingHouse"
          WHERE "id" = ${boardingHouseId}
            AND "institutionId" = ${scope.institutionId}
            AND "campusId" = ${scope.campusId}
          FOR UPDATE
        `;
        // Lock the learner while checking assignment eligibility.
        await tx.$queryRaw`
          SELECT "id"
          FROM "Student"
          WHERE "id" = ${studentId}
            AND "institutionId" = ${scope.institutionId}
            AND "campusId" = ${scope.campusId}
          FOR UPDATE
        `;
        const house = await tx.boardingHouse.findFirst({
          where: {
            id: boardingHouseId,
            ...scope
          },
          select: {
            id: true,
            name: true,
            gender: true,
            capacity: true,
            status: true
          }
        });
        if (!house) {
          const error = new Error("Boarding house not found in this campus.");
          error.status = 404;
          throw error;
        }
        if (house.status !== "ACTIVE") {
          const error = new Error("This Boarding house is inactive.");
          error.status = 409;
          throw error;
        }
        const student = await tx.student.findFirst({
          where: {
            id: studentId,
            ...scope
          },
          select: {
            id: true,
            admissionNo: true,
            firstName: true,
            lastName: true,
            otherNames: true,
            gender: true,
            active: true
          }
        });
        if (!student) {
          const error = new Error("Learner not found in this campus.");
          error.status = 404;
          throw error;
        }
        if (!student.active) {
          const error = new Error("An inactive learner cannot be assigned.");
          error.status = 409;
          throw error;
        }
        if (student.gender !== house.gender) {
          const error = new Error(
            "Learner gender does not match the Boarding house."
          );
          error.status = 400;
          throw error;
        }
        const existing = await tx.boardingAssignment.findFirst({
          where: {
            studentId,
            ...scope,
            status: "ACTIVE"
          },
          select: { id: true, boardingHouseId: true }
        });
        if (existing) {
          const error = new Error(
            "This learner already has an active Boarding assignment."
          );
          error.status = 409;
          throw error;
        }
        const occupied = await tx.boardingAssignment.count({
          where: {
            boardingHouseId,
            ...scope,
            status: "ACTIVE"
          }
        });
        if (occupied >= house.capacity) {
          const error = new Error("This Boarding house has reached capacity.");
          error.status = 409;
          throw error;
        }
        const created = await tx.boardingAssignment.create({
          data: {
            ...scope,
            studentId,
            boardingHouseId,
            notes: notes ?? null
          },
          select: {
            id: true,
            status: true,
            assignedAt: true,
            notes: true,
            student: {
              select: {
                id: true,
                admissionNo: true,
                firstName: true,
                lastName: true,
                otherNames: true,
                gender: true
              }
            },
            boardingHouse: {
              select: {
                id: true,
                name: true,
                gender: true
              }
            }
          }
        });
        await tx.auditLog.create({
          data: auditData(
            req,
            "ASSIGN",
            "boardingAssignment",
            created.id,
            {
              studentId,
              boardingHouseId
            }
          )
        });
        return created;
      });
      res.status(201).json(assignment);
    } catch (error) {
      if (error.status) {
        return res.status(error.status).json({
          message: error.message
        });
      }
      if (error.code === "P2002") {
        return res.status(409).json({
          message: "This learner already has an active Boarding assignment."
        });
      }
      next(error);
    }
  }
);
// List current and historical Boarding assignments in this campus.
router.get(
  "/assignments",
  allowInstitutionRoles(...boardingRoles),
  async (req, res, next) => {
    try {
      const scope = institutionScope(req);
      const assignments = await prisma.boardingAssignment.findMany({
        where: scope,
        select: {
          id: true,
          status: true,
          assignedAt: true,
          endedAt: true,
          notes: true,
          student: {
            select: {
              id: true,
              admissionNo: true,
              firstName: true,
              lastName: true,
              otherNames: true,
              gender: true,
              active: true
            }
          },
          boardingHouse: {
            select: {
              id: true,
              name: true,
              gender: true,
              status: true
            }
          }
        },
        orderBy: { assignedAt: "desc" },
        take: 500
      });
      res.json(assignments);
    } catch (error) {
      next(error);
    }
  }
);
// Retrieve the Boarding history of one learner.
router.get(
  "/students/:studentId/history",
  allowInstitutionRoles(...boardingRoles),
  async (req, res, next) => {
    try {
      const scope = institutionScope(req);
      const student = await prisma.student.findFirst({
        where: {
          id: req.params.studentId,
          ...scope
        },
        select: { id: true }
      });
      if (!student) {
        return res.status(404).json({
          message: "Learner not found in this campus."
        });
      }
      const history = await prisma.boardingAssignment.findMany({
        where: {
          studentId: student.id,
          ...scope
        },
        select: {
          id: true,
          status: true,
          assignedAt: true,
          endedAt: true,
          notes: true,
          boardingHouse: {
            select: {
              id: true,
              name: true,
              gender: true
            }
          }
        },
        orderBy: { assignedAt: "desc" }
      });
      res.json(history);
    } catch (error) {
      next(error);
    }
  }
);
// List active learners who do not have an active Boarding assignment.
router.get(
  "/eligible-students",
  allowInstitutionRoles(...boardingRoles),
  async (req, res, next) => {
    try {
      const scope = institutionScope(req);
      const students = await prisma.student.findMany({
        where: {
          ...scope,
          active: true,
          boardingAssignments: {
            none: { status: "ACTIVE" }
          }
        },
        select: {
          id: true,
          admissionNo: true,
          firstName: true,
          lastName: true,
          otherNames: true,
          gender: true
        },
        orderBy: [
          { lastName: "asc" },
          { firstName: "asc" }
        ],
        take: 500
      });
      res.json(students);
    } catch (error) {
      next(error);
    }
  }
);
// Transfer a learner to another Boarding house.
router.post(
  "/assignments/:id/transfer",
  allowInstitutionRoles(...boardingRoles),
  async (req, res, next) => {
    try {
      const parsed = transferSchema.safeParse(req.body);
      if (!parsed.success) {
        return sendValidationError(
          res,
          parsed,
          "Invalid Boarding transfer details."
        );
      }
      const scope = institutionScope(req);
      const { targetBoardingHouseId, notes } = parsed.data;
      const transferred = await prisma.$transaction(async tx => {
        const current = await tx.boardingAssignment.findFirst({
          where: {
            id: req.params.id,
            ...scope,
            status: "ACTIVE"
          },
          select: {
            id: true,
            studentId: true,
            boardingHouseId: true
          }
        });
        if (!current) {
          const error = new Error("Active Boarding assignment not found.");
          error.status = 404;
          throw error;
        }
        if (current.boardingHouseId === targetBoardingHouseId) {
          const error = new Error(
            "The learner is already assigned to this house."
          );
          error.status = 400;
          throw error;
        }
        // Lock both houses in deterministic order.
        const houseIds = [
          current.boardingHouseId,
          targetBoardingHouseId
        ].sort();
        for (const houseId of houseIds) {
          await tx.$queryRaw`
            SELECT "id"
            FROM "BoardingHouse"
            WHERE "id" = ${houseId}
              AND "institutionId" = ${scope.institutionId}
              AND "campusId" = ${scope.campusId}
            FOR UPDATE
          `;
        }
        await tx.$queryRaw`
          SELECT "id"
          FROM "Student"
          WHERE "id" = ${current.studentId}
            AND "institutionId" = ${scope.institutionId}
            AND "campusId" = ${scope.campusId}
          FOR UPDATE
        `;
        // Re-check the assignment after acquiring the learner lock.
        const stillActive = await tx.boardingAssignment.findFirst({
          where: {
            id: current.id,
            ...scope,
            status: "ACTIVE",
            boardingHouseId: current.boardingHouseId
          },
          select: { id: true, boardingHouseId: true }
        });
        if (!stillActive) {
          const error = new Error(
            "The learner's Boarding assignment has changed. Refresh and try again."
          );
          error.status = 409;
          throw error;
        }
        const student = await tx.student.findFirst({
          where: {
            id: current.studentId,
            ...scope,
            active: true
          },
          select: {
            id: true,
            admissionNo: true,
            firstName: true,
            lastName: true,
            otherNames: true,
            gender: true
          }
        });
        if (!student) {
          const error = new Error("Active learner not found.");
          error.status = 404;
          throw error;
        }
        const targetHouse = await tx.boardingHouse.findFirst({
          where: {
            id: targetBoardingHouseId,
            ...scope
          },
          select: {
            id: true,
            name: true,
            gender: true,
            capacity: true,
            status: true
          }
        });
        if (!targetHouse) {
          const error = new Error(
            "Target Boarding house not found in this campus."
          );
          error.status = 404;
          throw error;
        }
        if (targetHouse.status !== "ACTIVE") {
          const error = new Error("Target Boarding house is inactive.");
          error.status = 409;
          throw error;
        }
        if (student.gender !== targetHouse.gender) {
          const error = new Error(
            "Learner gender does not match the target Boarding house."
          );
          error.status = 400;
          throw error;
        }
        const occupied = await tx.boardingAssignment.count({
          where: {
            boardingHouseId: targetHouse.id,
            ...scope,
            status: "ACTIVE"
          }
        });
        if (occupied >= targetHouse.capacity) {
          const error = new Error(
            "Target Boarding house has reached capacity."
          );
          error.status = 409;
          throw error;
        }
        const endedAt = new Date();
        const closedAssignment = await tx.boardingAssignment.updateMany({
          where: {
            id: current.id,
            ...scope,
            status: "ACTIVE",
            boardingHouseId: current.boardingHouseId
          },
          data: {
            status: "TRANSFERRED",
            endedAt
          }
        });
        if (closedAssignment.count !== 1) {
          const error = new Error(
            "The learner's active Boarding assignment changed. Refresh and try again."
          );
          error.status = 409;
          throw error;
        }
        const created = await tx.boardingAssignment.create({
          data: {
            ...scope,
            studentId: student.id,
            boardingHouseId: targetHouse.id,
            notes: notes ?? null
          },
          select: {
            id: true,
            status: true,
            assignedAt: true,
            notes: true,
            student: {
              select: {
                id: true,
                admissionNo: true,
                firstName: true,
                lastName: true,
                otherNames: true,
                gender: true
              }
            },
            boardingHouse: {
              select: {
                id: true,
                name: true,
                gender: true
              }
            }
          }
        });
        await tx.auditLog.create({
          data: auditData(
            req,
            "TRANSFER",
            "boardingAssignment",
            created.id,
            {
              previousAssignmentId: current.id,
              previousHouseId: current.boardingHouseId,
              targetHouseId: targetHouse.id,
              studentId: student.id
            }
          )
        });
        return created;
      });
      res.json(transferred);
    } catch (error) {
      if (error.status) {
        return res.status(error.status).json({
          message: error.message
        });
      }
      if (error.code === "P2002") {
        return res.status(409).json({
          message: "The learner already has an active Boarding assignment."
        });
      }
      next(error);
    }
  }
);
// Discharge a learner from their active Boarding assignment.
router.post(
  "/assignments/:id/discharge",
  allowInstitutionRoles(...boardingRoles),
  async (req, res, next) => {
    try {
      const parsed = dischargeSchema.safeParse(req.body ?? {});
      if (!parsed.success) {
        return sendValidationError(
          res,
          parsed,
          "Invalid Boarding discharge details."
        );
      }
      const scope = institutionScope(req);
      const discharged = await prisma.$transaction(async tx => {
        const current = await tx.boardingAssignment.findFirst({
          where: {
            id: req.params.id,
            ...scope,
            status: "ACTIVE"
          },
          select: {
            id: true,
            studentId: true,
            boardingHouseId: true
          }
        });
        if (!current) {
          const error = new Error("Active Boarding assignment not found.");
          error.status = 404;
          throw error;
        }
        // Lock the house first, matching the transfer lock order.
        await tx.$queryRaw`
          SELECT "id"
          FROM "BoardingHouse"
          WHERE "id" = ${current.boardingHouseId}
            AND "institutionId" = ${scope.institutionId}
            AND "campusId" = ${scope.campusId}
          FOR UPDATE
        `;
        // Then lock the learner to synchronize assignment changes.
        await tx.$queryRaw`
          SELECT "id"
          FROM "Student"
          WHERE "id" = ${current.studentId}
            AND "institutionId" = ${scope.institutionId}
            AND "campusId" = ${scope.campusId}
          FOR UPDATE
        `;
        const activeAssignment = await tx.boardingAssignment.findFirst({
          where: {
            id: current.id,
            ...scope,
            status: "ACTIVE"
          },
          select: { id: true, boardingHouseId: true }
        });
        if (!activeAssignment || activeAssignment.boardingHouseId !== current.boardingHouseId) {
          const error = new Error(
            "This Boarding assignment is no longer active."
          );
          error.status = 409;
          throw error;
        }
        const endedAt = new Date();
        const result = await tx.boardingAssignment.update({
          where: { id: current.id },
          data: {
            status: "DISCHARGED",
            endedAt,
            // Preserve the original assignment notes.
          },
          select: {
            id: true,
            status: true,
            assignedAt: true,
            endedAt: true,
            notes: true,
            student: {
              select: {
                id: true,
                admissionNo: true,
                firstName: true,
                lastName: true,
                otherNames: true,
                gender: true
              }
            },
            boardingHouse: {
              select: {
                id: true,
                name: true,
                gender: true
              }
            }
          }
        });
        await tx.auditLog.create({
          data: auditData(
            req,
            "DISCHARGE",
            "boardingAssignment",
            result.id,
            {
              studentId: current.studentId,
              boardingHouseId: current.boardingHouseId,
              dischargeNote: parsed.data.notes ?? null
            }
          )
        });
        return result;
      });
      res.json(discharged);
    } catch (error) {
      if (error.status) {
        return res.status(error.status).json({
          message: error.message
        });
      }
      next(error);
    }
  }
);

export default router;

