import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { prisma } from "./db.js";
import classesRouter from "./classes.js";
import studentsRouter from "./students.js";
import boardingRouter from "./boarding.js";
import assessmentSchedulesRouter from "./assessmentSchedules.js";
import assessmentSchemesRouter from "./assessmentSchemes.js";
import {
  authenticate,
  allowRoles,
  requireInstitutionContext,
  requireCampusContext,
  allowInstitutionRoles
} from "./middleware.js";

const app = express();
app.use(helmet());
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    "http://127.0.0.1:5175"
  ]
}));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));
app.use("/api/auth", rateLimit({ windowMs: 15 * 60 * 1000, limit: 30 }));
app.get("/api/health", (_req, res) => res.json({ status: "ok", school: "Caring Heart Secondary School" }));

app.post("/api/auth/login", async (req, res) => {
  const parsed = z.object({
    email: z.string().email(),
    password: z.string().min(1)
  }).safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Enter a valid email and password."
    });
  }

  const user = await prisma.user.findUnique({
    where: {
      email: parsed.data.email.toLowerCase()
    },
    include: {
      memberships: {
        where: {
          status: "ACTIVE",
          institution: {
            status: "ACTIVE"
          }
        },
        include: {
         institution: {
  select: {
    id: true,
    name: true,
    slug: true,
    type: true,
    status: true,
    country: true,
    countryCode: true,
    timezone: true,
    currencyCode: true,
    campuses: {
      where: {
        active: true
      },
      select: {
        id: true,
        name: true,
        code: true,
        active: true
      },
      orderBy: {
        name: "asc"
      }
    }
  }
},
          campusAccess: {
            include: {
              campus: {
                select: {
                  id: true,
                  name: true,
                  code: true,
                  active: true
                }
              }
            }
          }
        },
        orderBy: {
          createdAt: "asc"
        }
      }
    }
  });

  if (!user || !user.active || !(await bcrypt.compare(
    parsed.data.password,
    user.passwordHash
  ))) {
    return res.status(401).json({
      message: "Incorrect login details."
    });
  }

    const memberships = user.memberships.map((membership) => ({
    id: membership.id,
    institutionId: membership.institutionId,
    role: membership.role,
    status: membership.status,
    accessScope: membership.accessScope,
    institution: membership.institution,
    campuses: membership.accessScope === "ALL_CAMPUSES"
      ? membership.institution.campuses
      : membership.campusAccess
          .filter((access) => access.campus.active)
          .map((access) => access.campus)
  }));
  const token = jwt.sign(
    {
      sub: user.id,
      role: user.role,
      name: user.name
    },
    process.env.JWT_SECRET,
    { expiresIn: "8h" }
  );

  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      platformRole: user.platformRole,
      mustChangePassword: user.mustChangePassword
    },
    memberships
  });
});

app.use("/api", authenticate);

app.get("/api/me", async (req, res) => {
  const user = await prisma.user.findUnique({
    where: {
      id: req.user.sub
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      platformRole: true,
      active: true,
      mustChangePassword: true,
      memberships: {
        where: {
          status: "ACTIVE",
          institution: {
            status: "ACTIVE"
          }
        },
        include: {
          institution: {
  select: {
    id: true,
    name: true,
    slug: true,
    type: true,
    status: true,
    country: true,
    countryCode: true,
    timezone: true,
    currencyCode: true,
    campuses: {
      where: {
        active: true
      },
      select: {
        id: true,
        name: true,
        code: true,
        active: true
      },
      orderBy: {
        name: "asc"
      }
    }
  }
},
          campusAccess: {
            include: {
              campus: {
                select: {
                  id: true,
                  name: true,
                  code: true,
                  active: true
                }
              }
            }
          }
        },
        orderBy: {
          createdAt: "asc"
        }
      }
    }
  });

  if (!user || !user.active) {
    return res.status(401).json({
      message: "Your account is inactive or no longer exists."
    });
  }
const memberships = user.memberships.map((membership) => ({
  id: membership.id,
  institutionId: membership.institutionId,
  role: membership.role,
  status: membership.status,
  accessScope: membership.accessScope,
  institution: membership.institution,
  campuses: membership.accessScope === "ALL_CAMPUSES"
    ? membership.institution.campuses
    : membership.campusAccess
        .filter((access) => access.campus.active)
        .map((access) => access.campus)
}));

  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    platformRole: user.platformRole,
    mustChangePassword: user.mustChangePassword,
    memberships
  });
});
// Authentication is already applied above.

app.get("/api/dashboard", requireInstitutionContext, async (req, res) => {
  try {
    const context = req.institutionContext;
    const institutionId = context.institutionId;
    const role = context.role;
    const campusId = context.campusId;

    const dashboardRoles = [
      "INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER",
      "DEPUTY_HEADTEACHER", "DOS", "BURSAR", "SECRETARY",
      "TEACHER", "LIBRARIAN", "WARDEN"
    ];

    if (!dashboardRoles.includes(role)) {
      return res.status(403).json({
        message: "You are not authorised to view this dashboard."
      });
    }

    if (context.accessScope !== "ALL_CAMPUSES" && !campusId) {
      return res.status(403).json({
        message: "Select an authorised campus before viewing the dashboard."
      });
    }

    const studentWhere = {
      institutionId,
      active: true,
      ...(campusId ? { campusId } : {})
    };

    const invoiceWhere = {
      institutionId,
      status: { in: ["UNPAID", "PART_PAID"] },
      ...(campusId ? { student: { campusId } } : {})
    };

    const canViewFinance = [
      "INSTITUTION_ADMIN", "DIRECTOR", "BURSAR"
    ].includes(role);

    const [
      students,
      staff,
      classes,
      unpaid,
      announcements,
      recentStudents
    ] = await Promise.all([
      prisma.student.count({ where: studentWhere }),
      campusId
        ? Promise.resolve(null)
        : prisma.staff.count({
            where: { institutionId, active: true }
          }),
      prisma.classRoom.count({
        where: {
          institutionId,
          ...(campusId ? { campusId } : {})
        }
      }),
      canViewFinance
        ? prisma.feeInvoice.count({ where: invoiceWhere })
        : Promise.resolve(null),
      prisma.announcement.findMany({
        where: { institutionId, published: true },
        orderBy: { createdAt: "desc" },
        take: 5
      }),
      prisma.student.findMany({
        where: studentWhere,
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          admissionNo: true,
          firstName: true,
          lastName: true,
          createdAt: true
        }
      })
    ]);

    return res.json({
      students,
      staff,
      classes,
      unpaidInvoices: unpaid,
      announcements,
      recentStudents
    });
  } catch (error) {
    console.error("Dashboard loading error:", error);
    return res.status(500).json({
      message: "Could not load the institutional dashboard."
    });
  }
});

// Resource API: each resource is explicitly mapped to a Prisma model.
const resources = {
  subjects: {
    model: "subject",
    institutionRoles: ["INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER", "DOS"],
    readRoles: ["INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER", "DOS", "TEACHER", "STUDENT"],
    fields: ["code", "name"]
  },
  books: {
    model: "book",
    institutionRoles: ["INSTITUTION_ADMIN", "DIRECTOR", "LIBRARIAN"],
    readRoles: ["INSTITUTION_ADMIN", "DIRECTOR", "LIBRARIAN", "TEACHER", "STUDENT"],
    fields: ["isbn", "title", "author", "category", "copies"]
  },
  transport: {
    model: "vehicle",
    institutionRoles: ["INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER", "SECRETARY"],
    readRoles: ["INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER", "SECRETARY", "WARDEN", "STUDENT", "PARENT"],
    fields: ["registration", "description", "driverName", "route", "capacity"]
  },
  announcements: {
    model: "announcement",
    institutionRoles: ["INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER", "DEPUTY_HEADTEACHER", "SECRETARY", "DOS"],
    readRoles: ["INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER", "DEPUTY_HEADTEACHER", "SECRETARY", "DOS", "TEACHER", "STUDENT", "PARENT"],
    fields: ["title", "body", "audience", "published"]
  },
  assignments: {
    model: "assignment",
    institutionRoles: ["INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER", "DOS", "TEACHER"],
    readRoles: ["INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER", "DOS", "TEACHER"],
    fields: ["title", "subject", "className", "description", "dueDate"]
  }
};
const gradingScalesRouter = express.Router();
gradingScalesRouter.use(authenticate, requireInstitutionContext);
// Institution-scoped grading scales.
gradingScalesRouter.get("/", async (req, res, next) => {
  try {
    const rows = await prisma.gradingScale.findMany({
      where: {
        institutionId: req.institutionContext.institutionId,
        active: true
      },
      orderBy: [
        { minScore: "desc" },
        { name: "asc" }
      ]
    });

    res.json(rows);
  } catch (error) {
    next(error);
  }
});
gradingScalesRouter.post(
  "/",
  allowInstitutionRoles("INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER"),
  async (req, res, next) => {
    try {
      const schema = z.object({
        name: z.string().trim().min(1),
        minScore: z.coerce.number().min(0).max(100),
        maxScore: z.coerce.number().min(0).max(100),
        grade: z.string().trim().min(1),
        points: z.coerce.number().optional(),
        description: z.string().optional(),
        remarks: z.string().optional()
      }).refine(data => data.minScore <= data.maxScore, {
        message: "Minimum score cannot exceed maximum score."
      });
      const parsed = schema.safeParse(req.body);

      if (!parsed.success) {
        return res.status(400).json({
          message: "Enter valid grading scale details."
        });
      }

      const row = await prisma.gradingScale.create({
        data: {
          ...parsed.data,
          institutionId: req.institutionContext.institutionId
        }
      });

      await prisma.auditLog.create({
        data: {
          userId: req.institutionContext.userId,
          institutionId: req.institutionContext.institutionId,
          action: "CREATE",
          entity: "grading-scales",
          entityId: row.id
        }
      });

      res.status(201).json(row);
    } catch (error) {
      next(error);
    }
  }
);

gradingScalesRouter.patch(
  "/:id",
  allowInstitutionRoles("INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER"),
  async (req, res, next) => {
    try {
      const schema = z.object({
        name: z.string().trim().min(1).optional(),
        minScore: z.coerce.number().min(0).max(100).optional(),
        maxScore: z.coerce.number().min(0).max(100).optional(),
        grade: z.string().trim().min(1).optional(),
        points: z.coerce.number().optional().nullable(),
        description: z.string().optional().nullable(),
        remarks: z.string().optional().nullable()
      }).strict();

      const parsed = schema.safeParse(req.body);

      if (!parsed.success || Object.keys(parsed.data || {}).length === 0) {
        return res.status(400).json({
          message: "Enter valid grading scale details."
        });
      }

      const existing = await prisma.gradingScale.findFirst({
        where: {
          id: req.params.id,
          institutionId: req.institutionContext.institutionId
        }
      });

      if (!existing) {
        return res.status(404).json({
          message: "Grading scale not found."
        });
      }

      const minScore = parsed.data.minScore ?? existing.minScore;
      const maxScore = parsed.data.maxScore ?? existing.maxScore;

      if (minScore > maxScore) {
        return res.status(400).json({
          message: "Minimum score cannot exceed maximum score."
        });
      }

      const row = await prisma.gradingScale.update({
        where: { id: existing.id },
        data: parsed.data
      });

      await prisma.auditLog.create({
        data: {
          userId: req.institutionContext.userId,
          institutionId: req.institutionContext.institutionId,
          action: "UPDATE",
          entity: "grading-scales",
          entityId: row.id
        }
      });

      res.json(row);
    } catch (error) {
      next(error);
    }
  }
);

gradingScalesRouter.post(
  "/:id/archive",
  allowInstitutionRoles("INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER"),
  async (req, res, next) => {
    try {
      const existing = await prisma.gradingScale.findFirst({
        where: {
          id: req.params.id,
          institutionId: req.institutionContext.institutionId,
          active: true
        }
      });

      if (!existing) {
        return res.status(404).json({
          message: "Active grading scale not found."
        });
      }

      const row = await prisma.gradingScale.update({
        where: { id: existing.id },
        data: { active: false }
      });

      await prisma.auditLog.create({
        data: {
          userId: req.institutionContext.userId,
          institutionId: req.institutionContext.institutionId,
          action: "ARCHIVE",
          entity: "grading-scales",
          entityId: row.id
        }
      });

      res.json({
        message: "Grading scale archived successfully.",
        record: row
      });
    } catch (error) {
      next(error);
    }
  }
);
gradingScalesRouter.delete(
  "/:id",
  allowInstitutionRoles("INSTITUTION_ADMIN", "DIRECTOR"),
  async (req, res) => {
    return res.status(403).json({
      message: "Grading scales are protected academic records. Deactivate them instead of deleting them."
    });
  }
);

app.use("/api/grading-scales", gradingScalesRouter);

// EduNexa Assessment Categories API Ã¢â‚¬â€ institution-scoped category management.
const assessmentCategoriesRouter = express.Router();

assessmentCategoriesRouter.use(authenticate, requireInstitutionContext);

const assessmentCategorySchema = z.object({
  name: z.string().trim().min(1).max(100),
  description: z.string().trim().max(500).nullable().optional(),
  weight: z.number().min(0).max(100).optional()
}).strict();

const assessmentCategoryEditSchema = assessmentCategorySchema.partial();

assessmentCategoriesRouter.get("/", async (req, res) => {
  try {
    const rows = await prisma.assessmentCategory.findMany({
      where: {
        institutionId: req.institutionContext.institutionId,
        active: true
      },
      orderBy: { name: "asc" }
    });

    res.json(rows);
  } catch (error) {
    console.error("Assessment categories fetch failed:", error);
    res.status(500).json({ error: "Failed to load assessment categories." });
  }
});

assessmentCategoriesRouter.post(
  "/",
  allowInstitutionRoles("INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER", "DOS"),
  async (req, res) => {
    try {
      const parsed = assessmentCategorySchema.safeParse(req.body);

      if (!parsed.success) {
        return res.status(400).json({
          error: "Invalid assessment category details.",
          details: parsed.error.flatten()
        });
      }

      const row = await prisma.assessmentCategory.create({
        data: {
          ...parsed.data,
          institutionId: req.institutionContext.institutionId
        }
      });

      await prisma.auditLog.create({
        data: {
          userId: req.institutionContext.userId,
          institutionId: req.institutionContext.institutionId,
          action: "CREATE",
          entity: "assessment-categories",
          entityId: row.id
        }
      });

      res.status(201).json(row);
    } catch (error) {
      if (error?.code === "P2002") {
        return res.status(409).json({
          error: "An assessment category with this name already exists."
        });
      }

      console.error("Assessment category creation failed:", error);
      res.status(500).json({ error: "Failed to create assessment category." });
    }
  }
);

assessmentCategoriesRouter.patch(
  "/:id",
  allowInstitutionRoles("INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER", "DOS"),
  async (req, res) => {
    try {
      const parsed = assessmentCategoryEditSchema.safeParse(req.body);

      if (!parsed.success || Object.keys(parsed.data || {}).length === 0) {
        return res.status(400).json({
          error: "Provide valid assessment category fields to update.",
          details: parsed.success ? undefined : parsed.error.flatten()
        });
      }

      const existing = await prisma.assessmentCategory.findFirst({
        where: {
          id: req.params.id,
          institutionId: req.institutionContext.institutionId,
          active: true
        }
      });

      if (!existing) {
        return res.status(404).json({ error: "Assessment category not found." });
      }

      const row = await prisma.assessmentCategory.update({
        where: { id: existing.id },
        data: parsed.data
      });

      await prisma.auditLog.create({
        data: {
          userId: req.institutionContext.userId,
          institutionId: req.institutionContext.institutionId,
          action: "UPDATE",
          entity: "assessment-categories",
          entityId: row.id
        }
      });

      res.json(row);
    } catch (error) {
      if (error?.code === "P2002") {
        return res.status(409).json({
          error: "An assessment category with this name already exists."
        });
      }

      console.error("Assessment category update failed:", error);
      res.status(500).json({ error: "Failed to update assessment category." });
    }
  }
);

assessmentCategoriesRouter.post(
  "/:id/archive",
  allowInstitutionRoles("INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER", "DOS"),
  async (req, res) => {
    try {
      const existing = await prisma.assessmentCategory.findFirst({
        where: {
          id: req.params.id,
          institutionId: req.institutionContext.institutionId,
          active: true
        }
      });

      if (!existing) {
        return res.status(404).json({ error: "Assessment category not found." });
      }

      const row = await prisma.assessmentCategory.update({
        where: { id: existing.id },
        data: { active: false }
      });

      await prisma.auditLog.create({
        data: {
          userId: req.institutionContext.userId,
          institutionId: req.institutionContext.institutionId,
          action: "ARCHIVE",
          entity: "assessment-categories",
          entityId: row.id
        }
      });

      res.json({ message: "Assessment category archived successfully.", row });
    } catch (error) {
      console.error("Assessment category archive failed:", error);
      res.status(500).json({ error: "Failed to archive assessment category." });
    }
  }
);

assessmentCategoriesRouter.delete("/:id", (req, res) => {
  res.status(403).json({
    error: "Permanent deletion of assessment categories is not permitted. Archive the category instead."
  });
});

app.use("/api/assessment-categories", assessmentCategoriesRouter);

// EduNexa Staff API ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â institution-scoped staff management.
const staffRouter = express.Router();

staffRouter.use(authenticate, requireInstitutionContext);

const staffManagers = [
  "INSTITUTION_ADMIN",
  "DIRECTOR",
  "HEADTEACHER",
  "HR_MANAGER"
];

const staffCreateSchema = z.object({
  staffNo: z.string().trim().min(1),
  firstName: z.string().trim().min(1),
  lastName: z.string().trim().min(1),
  email: z.union([z.string().trim().email(), z.literal("")]).nullable().optional()
    .transform(value => value === "" ? null : value),
  phone: z.string().trim().nullable().optional(),
  department: z.string().trim().nullable().optional(),
  jobTitle: z.string().trim().min(1)
}).strict();

const staffUpdateSchema = staffCreateSchema.partial();

// View active staff in the verified institution.
// Secretaries have view-only access.
staffRouter.get("/", allowInstitutionRoles(...staffManagers, "SECRETARY"), async (req, res, next) => {
  try {
    const rows = await prisma.staff.findMany({
      where: {
        institutionId: req.institutionContext.institutionId,
        active: true
      },
      orderBy: [
        { firstName: "asc" },
        { lastName: "asc" }
      ],
      take: 250
    });

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// Create staff.
staffRouter.post("/", allowInstitutionRoles(...staffManagers), async (req, res, next) => {
  try {
    const parsed = staffCreateSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: "Enter a staff number, first name, last name and job title."
      });
    }

    const institutionId = req.institutionContext.institutionId;

    const row = await prisma.staff.create({
      data: {
        ...parsed.data,
        institutionId
      }
    });

    await prisma.auditLog.create({
      data: {
        userId: req.institutionContext.userId,
        institutionId,
        action: "CREATE",
        entity: "staff",
        entityId: row.id
      }
    });

    res.status(201).json(row);
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        message: "That staff number or email already exists in this institution."
      });
    }
    next(error);
  }
});

// Update staff within the verified institution.
staffRouter.patch("/:id", allowInstitutionRoles(...staffManagers), async (req, res, next) => {
  try {
    const parsed = staffUpdateSchema.safeParse(req.body);

    if (!parsed.success || Object.keys(parsed.data || {}).length === 0) {
      return res.status(400).json({
        message: "Enter valid staff details to update."
      });
    }

    const institutionId = req.institutionContext.institutionId;

    const existing = await prisma.staff.findFirst({
      where: {
        id: req.params.id,
        institutionId,
        active: true
      }
    });

    if (!existing) {
      return res.status(404).json({ message: "Staff record not found." });
    }

    const row = await prisma.staff.update({
      where: { id: existing.id },
      data: parsed.data
    });

    await prisma.auditLog.create({
      data: {
        userId: req.institutionContext.userId,
        institutionId,
        action: "UPDATE",
        entity: "staff",
        entityId: row.id
      }
    });

    res.json(row);
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        message: "That staff number or email already exists in this institution."
      });
    }
    next(error);
  }
});

// Archive staff instead of permanently deleting employment history.
staffRouter.post("/:id/archive", allowInstitutionRoles(...staffManagers), async (req, res, next) => {
  try {
    const institutionId = req.institutionContext.institutionId;

    const result = await prisma.staff.updateMany({
      where: {
        id: req.params.id,
        institutionId,
        active: true
      },
      data: { active: false }
    });

    if (result.count === 0) {
      return res.status(404).json({
        message: "Active staff record not found."
      });
    }

    await prisma.auditLog.create({
      data: {
        userId: req.institutionContext.userId,
        institutionId,
        action: "ARCHIVE",
        entity: "staff",
        entityId: req.params.id
      }
    });

    res.json({ message: "Staff record archived successfully." });
  } catch (error) {
    next(error);
  }
});

app.use("/api/staff", staffRouter);
app.use("/api/classes", classesRouter);
app.get("/api/students", requireInstitutionContext, async (req, res, next) => {
  const context = req.institutionContext;
  const role = context.role;

  // Staff and other roles continue to the existing student-management router.
  if (!["STUDENT", "PARENT"].includes(role)) {
    return next();
  }

  try {
    const institutionId = context.institutionId;
    const campusId = context.campusId;

    // Restricted campus memberships must select an authorised campus.
    if (context.accessScope !== "ALL_CAMPUSES" && !campusId) {
      return res.status(403).json({
        message: "Select an authorised campus before viewing student records."
      });
    }

    const studentWhere = {
      institutionId,
      active: true,
      ...(campusId ? { campusId } : {})
    };

    const safeStudentSelect = {
      id: true,
      admissionNo: true,
      firstName: true,
      lastName: true,
      otherNames: true,
      gender: true,
      classRoom: {
        select: {
          name: true,
          level: true,
          stream: true,
          year: true
        }
      }
    };

    if (role === "STUDENT") {
      const student = await prisma.student.findFirst({
        where: {
          ...studentWhere,
          userId: context.userId
        },
        select: safeStudentSelect
      });

      if (!student) {
        return res.status(404).json({
          message: "Your active student record was not found."
        });
      }

      return res.json([student]);
    }

    const parent = await prisma.parent.findUnique({
      where: { userId: context.userId },
      select: { id: true }
    });

    if (!parent) {
      return res.status(404).json({
        message: "Your parent account was not found."
      });
    }

    const links = await prisma.parentStudent.findMany({
      where: {
        parentId: parent.id,
        institutionId,
        student: {
          is: studentWhere
        }
      },
      select: {
        relationship: true,
        student: {
          select: safeStudentSelect
        }
      },
      orderBy: {
        student: {
          firstName: "asc"
        }
      }
    });

    return res.json(
      links.map((link) => ({
        ...link.student,
        relationship: link.relationship
      }))
    );
  } catch (error) {
    console.error("Student self-service access error:", error);
    return res.status(500).json({
      message: "Could not load the authorised student records."
    });
  }
});

app.use("/api/students", studentsRouter);
app.use("/api/boarding", boardingRouter);


// Secure institution-scoped Exams API
const examsRouter = express.Router();

examsRouter.use(authenticate, requireInstitutionContext);

const examCreateSchema = z.object({
  name: z.string().trim().min(1).max(150),
  term: z.string().trim().min(1).max(50),
  year: z.coerce.number().int().min(1900).max(2200),
  examDate: z.coerce.date().nullable().optional()
}).strict();

const examUpdateSchema = examCreateSchema.partial().strict();

examsRouter.get("/", async (req, res) => {
  try {
    const exams = await prisma.exam.findMany({
      where: {
        institutionId: req.institutionContext.institutionId
      },
      orderBy: [
        { year: "desc" },
        { examDate: "desc" },
        { name: "asc" }
      ],
      take: 250
    });

    res.json(exams);
  } catch (error) {
    console.error("Exams list error:", error);
    res.status(500).json({ error: "Unable to load exams." });
  }
});

examsRouter.post(
  "/",
  allowInstitutionRoles("INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER", "DOS"),
  async (req, res) => {
    try {
      const parsed = examCreateSchema.safeParse(req.body);

      if (!parsed.success) {
        return res.status(400).json({
          error: "Invalid exam details.",
          details: parsed.error.flatten()
        });
      }

      const institutionId = req.institutionContext.institutionId;

      const exam = await prisma.exam.create({
        data: {
          ...parsed.data,
          institutionId
        }
      });

      await prisma.auditLog.create({
        data: {
          userId: req.institutionContext.userId,
          institutionId,
          action: "CREATE",
          entity: "Exam",
          entityId: exam.id
        }
      });

      res.status(201).json(exam);
    } catch (error) {
      if (error.code === "P2002") {
        return res.status(409).json({
          error: "An exam with this name, term and year already exists."
        });
      }

      console.error("Exam creation error:", error);
      res.status(500).json({ error: "Unable to create exam." });
    }
  }
);

examsRouter.patch(
  "/:id",
  allowInstitutionRoles("INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER", "DOS"),
  async (req, res) => {
    try {
      const parsed = examUpdateSchema.safeParse(req.body);

      if (!parsed.success || Object.keys(parsed.data || {}).length === 0) {
        return res.status(400).json({
          error: "Provide valid exam details to update.",
          details: parsed.success ? undefined : parsed.error.flatten()
        });
      }

      const institutionId = req.institutionContext.institutionId;

      const existing = await prisma.exam.findFirst({
        where: {
          id: req.params.id,
          institutionId
        }
      });

      if (!existing) {
        return res.status(404).json({ error: "Exam not found." });
      }

      const exam = await prisma.exam.update({
        where: { id: existing.id },
        data: parsed.data
      });

      await prisma.auditLog.create({
        data: {
          userId: req.institutionContext.userId,
          institutionId,
          action: "UPDATE",
          entity: "Exam",
          entityId: exam.id
        }
      });

      res.json(exam);
    } catch (error) {
      if (error.code === "P2002") {
        return res.status(409).json({
          error: "An exam with this name, term and year already exists."
        });
      }

      console.error("Exam update error:", error);
      res.status(500).json({ error: "Unable to update exam." });
    }
  }
);

examsRouter.delete(
  "/:id",
  allowInstitutionRoles("INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER", "DOS"),
  async (req, res) => {
    const institutionId = req.institutionContext.institutionId;

    const exam = await prisma.exam.findFirst({
      where: {
        id: req.params.id,
        institutionId
      }
    });

    if (!exam) {
      return res.status(404).json({ error: "Exam not found." });
    }

    return res.status(409).json({
      error: "Exam deletion is disabled to protect academic records. A controlled archive process will be introduced later."
    });
  }
);

app.use("/api/exams", examsRouter);
const pick = (obj, fields) => {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    return {};
  }

  return Object.fromEntries(
    fields
      .filter((key) => Object.prototype.hasOwnProperty.call(obj, key) && obj[key] !== undefined)
      .map((key) => [key, obj[key]])
  );
};

for (const [resource, config] of Object.entries(resources)) {
  const router = express.Router();

  // Every generic resource request must have a verified institution membership.
  router.use(requireInstitutionContext);

  router.get("/", async (req, res) => {
    try {
      const context = req.institutionContext;
      const readRoles = config.readRoles;

      // Deny by default if the resource has no valid reader-role policy.
      if (
        !Array.isArray(readRoles) ||
        readRoles.length === 0 ||
        !readRoles.includes(context.role)
      ) {
        return res.status(403).json({
          message: "You are not authorised to view this resource."
        });
      }

      const where = {
        institutionId: context.institutionId
      };

      // Students and parents may only see published ALL-audience announcements.
      if (
        resource === "announcements" &&
        ["STUDENT", "PARENT"].includes(context.role)
      ) {
        where.published = true;
        where.audience = "ALL";
      }

      const rows = await prisma[config.model].findMany({
        where,
        orderBy: config.model === "subject"
          ? { name: "asc" }
          : config.model === "book"
            ? { title: "asc" }
            : { id: "asc" },
        take: 250
      });

      return res.json(rows);
    } catch (error) {
      console.error(`Could not load ${resource}:`, error);
      return res.status(500).json({ message: "Could not load records." });
    }
  });

  router.post(
    "/",
    allowInstitutionRoles(...config.institutionRoles),
    async (req, res) => {
      const fields = pick(req.body, config.fields);

      if (!Object.keys(fields).length) {
        return res.status(400).json({ message: "No valid fields supplied." });
      }

      try {
        const institutionId = req.institutionContext.institutionId;
        const userId = req.institutionContext.userId;

        const row = await prisma.$transaction(async (tx) => {
          const created = await tx[config.model].create({
            data: {
              ...fields,
              institutionId
            }
          });

          await tx.auditLog.create({
            data: {
              institutionId,
              userId,
              action: "CREATE",
              entity: resource,
              entityId: created.id
            }
          });

          return created;
        });

        res.status(201).json(row);
      } catch (error) {
        console.error(`Could not create ${resource}:`, error);

        res.status(400).json({
          message: error.code === "P2002"
            ? "A record with that unique value already exists in this institution."
            : "Could not create record. Check the supplied fields."
        });
      }
    }
  );

  router.patch(
    "/:id",
    allowInstitutionRoles(...config.institutionRoles),
    async (req, res) => {
      const fields = pick(req.body, config.fields);

      if (!Object.keys(fields).length) {
        return res.status(400).json({ message: "No valid fields supplied." });
      }

      try {
        const institutionId = req.institutionContext.institutionId;
        const userId = req.institutionContext.userId;

        const row = await prisma.$transaction(async (tx) => {
          const existing = await tx[config.model].findFirst({
            where: {
              id: req.params.id,
              institutionId
            }
          });

          if (!existing) return null;

          const updated = await tx[config.model].update({
            where: { id: existing.id },
            data: fields
          });

          await tx.auditLog.create({
            data: {
              institutionId,
              userId,
              action: "UPDATE",
              entity: resource,
              entityId: updated.id
            }
          });

          return updated;
        });

        if (!row) {
          return res.status(404).json({ message: "Record not found in this institution." });
        }

        res.json(row);
      } catch (error) {
        console.error(`Could not update ${resource}:`, error);

        res.status(400).json({
          message: error.code === "P2002"
            ? "A record with that unique value already exists in this institution."
            : "Could not update record. Check the supplied fields."
        });
      }
    }
  );

  router.delete(
    "/:id",
    allowInstitutionRoles(...config.institutionRoles),
    async (_req, res) => {
      return res.status(409).json({
        message: "Permanent deletion is disabled to protect institutional records. An approved archival process is required."
      });
    }
  );

  app.use(`/api/${resource}`, router);
}

app.get("/api/attendance", requireInstitutionContext, async (req, res) => {
  try {
    const context = req.institutionContext;
    const allowedRoles = [
      "INSTITUTION_ADMIN", "DIRECTOR", "HEADTEACHER",
      "DEPUTY_HEADTEACHER", "DOS", "TEACHER", "SECRETARY"
    ];

    if (!allowedRoles.includes(context.role)) {
      return res.status(403).json({
        message: "You are not authorised to view attendance records."
      });
    }

    if (context.accessScope !== "ALL_CAMPUSES" && !context.campusId) {
      return res.status(403).json({
        message: "Select an authorised campus before viewing attendance."
      });
    }

    const where = {
      institutionId: context.institutionId,
      ...(context.campusId
        ? { student: { is: { campusId: context.campusId } } }
        : {})
    };

    const rows = await prisma.attendance.findMany({
      where,
      orderBy: { date: "desc" },
      take: 250,
      select: {
        id: true,
        studentId: true,
        date: true,
        status: true,
        remarks: true,
        student: {
          select: {
            id: true,
            admissionNo: true,
            firstName: true,
            lastName: true,
            otherNames: true,
            classRoom: {
              select: {
                name: true,
                level: true,
                stream: true,
                year: true
              }
            }
          }
        }
      }
    });

    return res.json(rows);
  } catch (error) {
    console.error("Attendance loading error:", error);
    return res.status(500).json({
      message: "Could not load attendance records."
    });
  }
});
app.post(
  "/api/attendance",
  allowRoles("SUPER_ADMIN","DIRECTOR","HEADTEACHER","DOS","TEACHER","SECRETARY"),
  requireInstitutionContext,
  async (req, res) => {
    const schema = z.object({
      studentId: z.string().trim().min(1),
      date: z.string().trim().min(1),
      status: z.enum(["PRESENT","ABSENT","LATE","EXCUSED"]),
      remarks: z.string().optional()
    }).strict();
    const parsed = schema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid attendance details." });
    }

    const context = req.institutionContext;
    const institutionId = context.institutionId;
    const date = new Date(parsed.data.date);

    if (!Number.isFinite(date.getTime())) {
      return res.status(400).json({ message: "Invalid attendance date." });
    }
    if (context.accessScope !== "ALL_CAMPUSES" && !context.campusId) {
      return res.status(403).json({
        message: "Select an authorised campus before recording attendance."
      });
    }

    try {
      const result = await prisma.$transaction(async (tx) => {
        const student = await tx.student.findFirst({
          where: {
            id: parsed.data.studentId,
            institutionId,
            ...(context.campusId ? { campusId: context.campusId } : {})
          },
          select: { id: true }
        });
        if (!student) return null;

        const existing = await tx.attendance.findFirst({
          where: { studentId: student.id, institutionId, date },
          select: { id: true }
        });
        const row = await tx.attendance.upsert({
          where: { studentId_date: { studentId: student.id, date } },
          create: {
            studentId: student.id,
            institutionId,
            date,
            status: parsed.data.status,
            remarks: parsed.data.remarks
          },
          update: { status: parsed.data.status, remarks: parsed.data.remarks }
        });

        await tx.auditLog.create({
          data: {
            userId: context.userId,
            institutionId,
            action: existing ? "UPDATE" : "CREATE",
            entity: "attendance",
            entityId: row.id,
            details: JSON.stringify({ studentId: student.id, date: date.toISOString() })
          }
        });
        return row;
      }, { isolationLevel: "Serializable" });

      if (!result) {
        return res.status(404).json({
          message: "Student not found in this institution and campus."
        });
      }
      return res.json(result);
    } catch (error) {
      console.error("Attendance save error:", error);
      return res.status(error.code === "P2034" ? 409 : 500).json({
        message: error.code === "P2034"
          ? "Attendance changed concurrently. Retry the request."
          : "Could not save attendance."
      });
    }
  }
);
app.get("/api/fees", requireInstitutionContext, async (req, res) => {
  try {
    const context = req.institutionContext;
    const allowedRoles = [
      "INSTITUTION_ADMIN", "DIRECTOR", "BURSAR"
    ];

    if (!allowedRoles.includes(context.role)) {
      return res.status(403).json({
        message: "You are not authorised to view financial records."
      });
    }

    if (context.accessScope !== "ALL_CAMPUSES" && !context.campusId) {
      return res.status(403).json({
        message: "Select an authorised campus before viewing financial records."
      });
    }

    const where = {
      institutionId: context.institutionId,
      ...(context.campusId
        ? { student: { is: { campusId: context.campusId } } }
        : {})
    };

    const rows = await prisma.feeInvoice.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 250,
      select: {
        id: true,
        studentId: true,
        description: true,
        term: true,
        year: true,
        amount: true,
        status: true,
        createdAt: true,
        student: {
          select: {
            id: true,
            admissionNo: true,
            firstName: true,
            lastName: true,
            otherNames: true,
            classRoom: {
              select: {
                name: true,
                level: true,
                stream: true,
                year: true
              }
            }
          }
        },
        payments: {
          select: {
            id: true,
            amount: true,
            method: true,
            reference: true,
            paidAt: true
          },
          orderBy: { paidAt: "desc" }
        }
      }
    });

    return res.json(rows);
  } catch (error) {
    console.error("Financial records loading error:", error);
    return res.status(500).json({
      message: "Could not load financial records."
    });
  }
});
app.post(
  "/api/fees",
  allowRoles("SUPER_ADMIN","DIRECTOR","HEADTEACHER","BURSAR"),
  requireInstitutionContext,
  async (req, res) => {
    const schema = z.object({
      studentId: z.string().trim().min(1),
      description: z.string().trim().min(2),
      term: z.string().trim().min(1),
      year: z.coerce.number().int(),
      amount: z.coerce.number().positive().max(9999999999.99)
    }).strict();
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        message: "Enter a student, description, term, year and positive amount."
      });
    }

    const amountCents = Math.round(parsed.data.amount * 100);
    if (Math.abs(parsed.data.amount * 100 - amountCents) > 1e-7) {
      return res.status(400).json({ message: "Invoice amount must use at most two decimal places." });
    }

    const context = req.institutionContext;
    const institutionId = context.institutionId;
    if (context.accessScope !== "ALL_CAMPUSES" && !context.campusId) {
      return res.status(403).json({
        message: "Select an authorised campus before creating an invoice."
      });
    }

    try {
      const result = await prisma.$transaction(async (tx) => {
        const student = await tx.student.findFirst({
          where: {
            id: parsed.data.studentId,
            institutionId,
            ...(context.campusId ? { campusId: context.campusId } : {})
          },
          select: { id: true }
        });
        if (!student) return null;

        const invoice = await tx.feeInvoice.create({
          data: {
            studentId: student.id,
            institutionId,
            description: parsed.data.description,
            term: parsed.data.term,
            year: parsed.data.year,
            amount: amountCents / 100
          }
        });
        await tx.auditLog.create({
          data: {
            userId: context.userId,
            institutionId,
            action: "CREATE",
            entity: "feeInvoice",
            entityId: invoice.id,
            details: JSON.stringify({ studentId: student.id, amount: amountCents / 100 })
          }
        });
        return invoice;
      });

      if (!result) {
        return res.status(404).json({
          message: "Student not found in this institution and campus."
        });
      }
      return res.status(201).json(result);
    } catch (error) {
      console.error("Invoice creation error:", error);
      return res.status(500).json({ message: "Could not create invoice." });
    }
  }
);
app.post(
  "/api/fees/:id/payments",
  allowRoles("SUPER_ADMIN","DIRECTOR","BURSAR"),
  requireInstitutionContext,
  async (req, res) => {
    const parsed = z.object({
      amount: z.coerce.number().positive().max(9999999999.99),
      method: z.enum(["CASH","BANK","MOBILE_MONEY","OTHER"]),
      reference: z.string().trim().min(1).max(200)
    }).strict().safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        message: "Enter a positive amount, payment method and unique payment reference."
      });
    }

    const context = req.institutionContext;
    const institutionId = context.institutionId;
    if (context.accessScope !== "ALL_CAMPUSES" && !context.campusId) {
      return res.status(403).json({
        message: "Select an authorised campus before recording a payment."
      });
    }

    const amountCents = Math.round(parsed.data.amount * 100);
    if (Math.abs(parsed.data.amount * 100 - amountCents) > 1e-7) {
      return res.status(400).json({ message: "Payment amount must use at most two decimal places." });
    }

    try {
      let result;
      for (let attempt = 0; attempt < 3; attempt += 1) {
        try {
          result = await prisma.$transaction(async (tx) => {
            const invoice = await tx.feeInvoice.findFirst({
              where: {
                id: req.params.id,
                institutionId,
                ...(context.campusId
                  ? { student: { is: { campusId: context.campusId } } }
                  : {})
              },
              include: {
                payments: { select: { id: true, amount: true, reference: true } }
              }
            });
            if (!invoice) return { kind: "not-found" };
            if (invoice.payments.some(payment => payment.reference === parsed.data.reference)) {
              return { kind: "duplicate" };
            }

            const invoiceCents = Math.round(Number(invoice.amount) * 100);
            const paidCents = invoice.payments.reduce(
              (total, payment) => total + Math.round(Number(payment.amount) * 100),
              0
            );
            if (paidCents + amountCents > invoiceCents) {
              return { kind: "overpayment" };
            }

            const payment = await tx.feePayment.create({
              data: {
                institutionId,
                invoiceId: invoice.id,
                amount: amountCents / 100,
                method: parsed.data.method,
                reference: parsed.data.reference
              }
            });
            const newStatus = paidCents + amountCents >= invoiceCents
              ? "PAID"
              : "PART_PAID";
            await tx.feeInvoice.update({
              where: { id: invoice.id },
              data: { status: newStatus }
            });

            await tx.auditLog.create({
              data: {
                userId: context.userId,
                institutionId,
                action: "CREATE",
                entity: "feePayment",
                entityId: payment.id,
                details: JSON.stringify({
                  invoiceId: invoice.id,
                  amount: amountCents / 100,
                  method: parsed.data.method,
                  reference: parsed.data.reference
                })
              }
            });
            await tx.auditLog.create({
              data: {
                userId: context.userId,
                institutionId,
                action: "UPDATE",
                entity: "feeInvoice",
                entityId: invoice.id,
                details: JSON.stringify({ status: newStatus })
              }
            });
            return { kind: "created", payment };
          }, { isolationLevel: "Serializable" });
          break;
        } catch (error) {
          if (error.code !== "P2034" || attempt === 2) throw error;
        }
      }

      if (result.kind === "not-found") {
        return res.status(404).json({ message: "Invoice not found in this institution and campus." });
      }
      if (result.kind === "duplicate") {
        return res.status(409).json({ message: "This payment reference has already been recorded for the invoice." });
      }
      if (result.kind === "overpayment") {
        return res.status(400).json({ message: "Payment exceeds the outstanding balance." });
      }
      return res.status(201).json(result.payment);
    } catch (error) {
      console.error("Payment recording error:", error);
      return res.status(error.code === "P2034" ? 409 : 500).json({
        message: error.code === "P2034"
          ? "Payment changed concurrently. Retry the request."
          : "Could not record payment."
      });
    }
  }
);
app.use("/api/assessment-schedules", assessmentSchedulesRouter);
app.use("/api/assessment-schemes", assessmentSchemesRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Unexpected server error." });
});

const port = Number(process.env.PORT || 4000);
app.listen(port, () => console.log(`Caring Heart API listening on ${port}`));







