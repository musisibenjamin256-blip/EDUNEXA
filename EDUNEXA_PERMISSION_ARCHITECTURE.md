# EDUNEXA PERMISSION ARCHITECTURE

## 1. Existing foundation

EduNexa already has:
- User
- Institution
- Campus
- InstitutionMembership
- CampusAccess
- PlatformRole
- InstitutionRole
- MembershipStatus
- CampusAccessScope

These structures must be preserved and extended, not replaced.

## 2. Architectural principle

Permissions attach to institutional memberships, not globally to users.

A person may hold different roles and permissions in different institutions.

Platform permissions and institution permissions are separate security domains.

## 3. Proposed permission models

### Permission
Central catalogue of capabilities.
Fields should include:
- id
- key (unique)
- name
- description
- module
- scope (PLATFORM or INSTITUTION)
- active
- createdAt
- updatedAt

### PlatformRolePermission
Assigns catalogue permissions to platform roles.

### InstitutionRolePermission
Defines default permissions for existing institutional roles.

### InstitutionRolePermissionOverride
Allows an institution to adjust default permissions for its own institutional roles.

### InstitutionCustomRole
Defines custom roles owned by an institution.
Custom roles must not be shared between institutions.

### InstitutionCustomRolePermission
Assigns institution-scoped permissions to custom roles.

### MembershipPermissionOverride
Grants or denies individual permissions for an institutional membership.
May be restricted to a particular campus.

### InstitutionMembership extension
Add an optional customRoleId relationship.
Preserve existing role enum and existing memberships.
A custom role must belong to the same institution as the membership.

## 4. Permission resolution

- Verify active user.
- Verify active institution membership.
- Verify institution status.
- Verify campus selection and CampusAccess.
- Resolve the requested permission.
- Apply institution role defaults and institution overrides.
- Apply custom role permissions when a custom role is assigned.
- Apply membership-specific overrides.
- Explicit denial takes precedence over grants.
- Enforce campus scope.
- Reject permissions from the wrong security domain.

Platform permission checks must remain independent.

## 5. Security requirements

- Every new protected API must enforce server-side permissions.
- Never trust role or permission values supplied by the browser.
- Never allow a custom role to grant platform permissions.
- Never allow cross-institution role assignment.
- Never allow a campus override for a campus outside the membership institution.
- Log permission changes with actor, timestamp, reason and before/after values.
- Protect system-managed permissions and roles from unauthorised modification.
- Validate all permission assignments transactionally.

## 6. Initial permission catalogue

Platform:
- curriculum.catalogue.view
- curriculum.catalogue.manage
- curriculum.version.create
- curriculum.version.review
- curriculum.version.approve
- curriculum.version.publish
- curriculum.version.retire

Institution:
- curriculum.adoption.view
- curriculum.adoption.manage
- curriculum.transition.create
- curriculum.transition.review
- curriculum.transition.approve
- curriculum.transition.implement
- subjects.offerings.view
- subjects.offerings.manage
- subjects.enrolments.view
- subjects.enrolments.manage
- subjects.changes.request
- subjects.changes.review
- subjects.changes.approve
- subjects.changes.implement
- permissions.roles.view
- permissions.roles.manage
- permissions.assignments.manage
- audit.logs.view

These are initial proposed keys. Their final catalogue and default assignments must be reviewed before implementation.

## 7. Implementation safeguards

- Inspect existing schema relationships before editing.
- Preserve all existing memberships and campus access records.
- Generate and review Prisma migrations without deploying them.
- Test permission resolution for platform, institution, custom-role and campus cases.
- Test explicit denials and cross-tenant access attempts.
- Never mark the permission system complete until backend tests pass.
