
import jwt from "jsonwebtoken";
import { prisma } from "./db.js";

// Verify the login token.
export function authenticate(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ")
    ? header.slice(7)
    : null;

  if (!token) {
    return res.status(401).json({ message: "Please sign in." });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({
      message: "Session expired. Sign in again."
    });
  }
}

// Temporary legacy role check for routes not yet migrated.
export function allowRoles(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user?.role)) {
      return res.status(403).json({
        message: "You do not have permission for this action."
      });
    }
    next();
  };
}

// Verify active user, institution and membership from the database.
export async function requireInstitutionContext(req, res, next) {
  try {
    const institutionId = req.headers["x-institution-id"];
    const campusId = req.headers["x-campus-id"];

    if (typeof institutionId !== "string" || !institutionId.trim()) {
      return res.status(400).json({
        message: "Select an institution before continuing."
      });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.sub },
      select: { id: true, active: true, platformRole: true }
    });

    if (!user || !user.active) {
      return res.status(401).json({
        message: "Your account is inactive or no longer exists."
      });
    }

    const membership = await prisma.institutionMembership.findFirst({
      where: {
        userId: user.id,
        institutionId,
        status: "ACTIVE",
        institution: { status: "ACTIVE" }
      },
      include: {
        institution: true,
        campusAccess: {
          include: { campus: true }
        }
      }
    });

    if (!membership) {
      return res.status(403).json({
        message: "You do not have active access to this institution."
      });
    }

    let selectedCampus = null;

    if (campusId !== undefined) {
      if (typeof campusId !== "string" || !campusId.trim()) {
        return res.status(400).json({
          message: "Invalid campus selection."
        });
      }

      const campus = await prisma.campus.findFirst({
        where: {
          id: campusId,
          institutionId,
          active: true
        }
      });

      if (!campus) {
        return res.status(403).json({
          message: "The selected campus is unavailable."
        });
      }

      const hasAccess =
        membership.accessScope === "ALL_CAMPUSES" ||
        membership.campusAccess.some(
          access =>
            access.campusId === campus.id &&
            access.institutionId === institutionId &&
            access.campus.active
        );

      if (!hasAccess) {
        return res.status(403).json({
          message: "You do not have access to this campus."
        });
      }

      selectedCampus = campus;
    }

    req.institutionContext = {
      userId: user.id,
      institutionId: membership.institutionId,
      institution: membership.institution,
      membershipId: membership.id,
      role: membership.role,
      accessScope: membership.accessScope,
      campusId: selectedCampus?.id || null,
      campus: selectedCampus
    };

    next();
  } catch (error) {
    next(error);
  }
}

// Require a verified campus for campus-specific routes.
export function requireCampusContext(req, res, next) {
  if (!req.institutionContext) {
    return res.status(403).json({
      message: "Institution access must be verified first."
    });
  }

  if (!req.institutionContext.campusId) {
    return res.status(400).json({
      message: "Select an authorized campus before continuing."
    });
  }

  next();
}

// Check permissions against the verified institution membership.
export function allowInstitutionRoles(...roles) {
  return (req, res, next) => {
    if (!req.institutionContext) {
      return res.status(403).json({
        message: "Institution access must be verified first."
      });
    }

    if (!roles.includes(req.institutionContext.role)) {
      return res.status(403).json({
        message: "You do not have permission for this action."
      });
    }

    next();
  };
}

// Separate platform permissions from institution permissions.
export function allowPlatformRoles(...roles) {
  return async (req, res, next) => {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.user.sub },
        select: { active: true, platformRole: true }
      });

      if (!user || !user.active) {
        return res.status(401).json({
          message: "Your account is inactive or no longer exists."
        });
      }

      if (!roles.includes(user.platformRole)) {
        return res.status(403).json({
          message: "You do not have platform-level permission."
        });
      }

      req.platformUser = user;
      next();
    } catch (error) {
      next(error);
    }
  };
}
