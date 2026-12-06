import express from "express";
import { z } from "zod";
import { prisma } from "./db.js";
import {
  requireInstitutionContext,
  requireCampusContext,
  allowInstitutionRoles
} from "./middleware.js";

const router = express.Router();

// Every Classes request requires verified institution and campus access.
router.use(requireInstitutionContext, requireCampusContext);

const classManagers = [
  "INSTITUTION_ADMIN",
  "DIRECTOR",
  "HEADTEACHER",
  "DOS"
];

const classViewers = [
  ...classManagers,
  "SECRETARY"
];

const classCreateSchema = z.object({
  name: z.string().trim().min(1).max(100),
  level: z.string().trim().min(1).max(50),
  stream: z.union([
    z.string().trim().max(50),
    z.null()
  ]).optional().transform(value => value === "" ? null : value),
  year: z.coerce.number().int().min(2000).max(2100)
}).strict();

const classUpdateSchema = classCreateSchema.partial().strict();

// List active classes in the verified institution and selected campus.
router.get("/", allowInstitutionRoles(...classViewers), async (req, res, next) => {
  try {
    const { institutionId, campusId } = req.institutionContext;

    const rows = await prisma.classRoom.findMany({
      where: {
        institutionId,
        campusId,
        active: true
      },
      orderBy: [
        { year: "desc" },
        { level: "asc" },
        { name: "asc" },
        { streamKey: "asc" }
      ],
      take: 250
    });

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// Create a class using verified institution and campus IDs.
router.post("/", allowInstitutionRoles(...classManagers), async (req, res, next) => {
  try {
    const parsed = classCreateSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: "Enter a valid class name, level and year."
      });
    }

    const { institutionId, campusId, userId } = req.institutionContext;

    const row = await prisma.classRoom.create({
      data: {
        ...parsed.data,
        streamKey: parsed.data.stream?.toLocaleLowerCase() ?? "",
        institutionId,
        campusId
      }
    });

    await prisma.auditLog.create({
      data: {
        userId,
        institutionId,
        action: "CREATE",
        entity: "classRoom",
        entityId: row.id
      }
    });

    res.status(201).json(row);
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        message: "A class with these details already exists in this campus."
      });
    }
    next(error);
  }
});

// Update only an active class belonging to this institution and campus.
router.patch("/:id", allowInstitutionRoles(...classManagers), async (req, res, next) => {
  try {
    const parsed = classUpdateSchema.safeParse(req.body);

    if (!parsed.success || Object.keys(parsed.data || {}).length === 0) {
      return res.status(400).json({
        message: "Enter valid class details to update."
      });
    }

    const { institutionId, campusId, userId } = req.institutionContext;
    const data = { ...parsed.data };

    if (Object.prototype.hasOwnProperty.call(parsed.data, "stream")) {
      data.streamKey = parsed.data.stream?.toLocaleLowerCase() ?? "";
    }

    const result = await prisma.classRoom.updateMany({
      where: {
        id: req.params.id,
        institutionId,
        campusId,
        active: true
      },
      data
    });

    if (result.count === 0) {
      return res.status(404).json({
        message: "Active class record not found."
      });
    }

    const row = await prisma.classRoom.findFirst({
      where: {
        id: req.params.id,
        institutionId,
        campusId,
        active: true
      }
    });

    await prisma.auditLog.create({
      data: {
        userId,
        institutionId,
        action: "UPDATE",
        entity: "classRoom",
        entityId: row.id
      }
    });

    res.json(row);
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        message: "A class with these details already exists in this campus."
      });
    }
    next(error);
  }
});

// Archive classes; never physically delete academic records.
router.post("/:id/archive", allowInstitutionRoles(...classManagers), async (req, res, next) => {
  try {
    const { institutionId, campusId, userId } = req.institutionContext;

    const result = await prisma.classRoom.updateMany({
      where: {
        id: req.params.id,
        institutionId,
        campusId,
        active: true
      },
      data: {
        active: false
      }
    });

    if (result.count === 0) {
      return res.status(404).json({
        message: "Active class record not found."
      });
    }

    await prisma.auditLog.create({
      data: {
        userId,
        institutionId,
        action: "ARCHIVE",
        entity: "classRoom",
        entityId: req.params.id
      }
    });

    res.json({
      message: "Class archived successfully."
    });
  } catch (error) {
    next(error);
  }
});

export default router;