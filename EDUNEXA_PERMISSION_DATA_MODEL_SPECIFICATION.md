# EDUNEXA PERMISSION DATA MODEL SPECIFICATION

## 1. Purpose

Define the proposed database architecture for the EduNexa central permission engine.

This specification builds on the existing User, Institution, Campus, InstitutionMembership, CampusAccess, Staff, ClassRoom, ClassSubject, TeacherAssignment, Student, Parent, ParentStudent and AuditLog models.

It is a design specification, not an implementation instruction.

## 2. Existing structures to preserve

The following models must be reused:

- User
- Institution
- Campus
- InstitutionMembership
- CampusAccess
- Staff
- ClassRoom
- ClassSubject
- TeacherAssignment
- Student
- Parent
- ParentStudent
- AuditLog

Existing relationships must not be duplicated unnecessarily.

Existing Role, InstitutionRole and PlatformRole enums must remain available.

## 3. Proposed central permission catalogue

### Model: Permission

Purpose:
Stores centrally governed EduNexa permission definitions.

Proposed fields:

- id
- key: unique immutable permission identifier
- name
- description
- module
- securityDomain: PLATFORM or INSTITUTION
- active
- createdAt
- updatedAt
- retiredAt: optional

Rules:

1. Permission keys are centrally defined.
2. Institutions cannot create permission definitions.
3. Permission keys must not be silently reused after retirement.
4. Security domain cannot be changed through institution administration.
5. Retired permissions remain identifiable in historical records.
6. Permission definitions should have stable identifiers.

### Model: PlatformRolePermission

Purpose:
Defines default permissions for platform roles.

Proposed fields:

- id
- platformRole
- permissionId
- createdAt

Relationships:

- Permission
- PlatformRole enum

Constraints:

- Unique platformRole + permissionId.
- Only PLATFORM-domain permissions may be assigned.
- Institution administrators cannot modify these assignments.

### Model: InstitutionRolePermission

Purpose:
Defines centrally managed default permissions for institutional roles.

Proposed fields:

- id
- institutionRole
- permissionId
- createdAt

Relationships:

- Permission
- InstitutionRole enum

Constraints:

- Unique institutionRole + permissionId.
- Only INSTITUTION-domain permissions may be assigned.
- Default assignments are centrally governed by EduNexa.

## 4. Institution-specific permission adjustments

### Model: InstitutionRolePermissionOverride

Purpose:
Allows an institution to adjust the default permissions of its own institutional roles.

Proposed fields:

- id
- institutionId
- institutionRole
- permissionId
- effect: GRANT or DENY
- reason
- createdByUserId
- createdAt
- updatedAt

Relationships:

- Institution
- Permission
- User as creator

Constraints:

- Unique institutionId + institutionRole + permissionId.
- Only INSTITUTION-domain permissions are allowed.
- Changes require an authorised permission-management capability.
- Before and after values must be audited.

## 5. Institution custom roles

### Model: InstitutionCustomRole

Purpose:
Allows institutions to create custom job roles from the protected permission catalogue.

Proposed fields:

- id
- institutionId
- name
- description
- active
- createdByUserId
- createdAt
- updatedAt
- archivedAt: optional

Relationships:

- Institution
- User as creator
- InstitutionCustomRolePermission records
- InstitutionMembership records

Constraints:

- Unique institutionId + name.
- Custom roles belong to exactly one institution.
- Archived roles cannot receive new assignments.
- Existing historical assignments must remain traceable.
- Custom roles cannot grant PLATFORM permissions.

### Model: InstitutionCustomRolePermission

Purpose:
Connects custom roles to centrally defined permissions.

Proposed fields:

- id
- customRoleId
- institutionId
- permissionId
- createdAt

Relationships:

- InstitutionCustomRole
- Institution
- Permission

Constraints:

- Unique customRoleId + permissionId.
- Only INSTITUTION-domain permissions are allowed.
- The custom role and permission assignment must belong to the same institution context.
- Permission definitions cannot be modified by this relationship.

### InstitutionMembership extension

Proposed addition:

- customRoleId: optional

Rules:

1. Existing InstitutionMembership.role remains available.
2. A membership using role CUSTOM must have a valid customRoleId.
3. A non-CUSTOM membership must not have customRoleId.
4. The custom role must belong to the same institution as the membership.
5. Existing memberships must remain valid during migration.
6. The role and customRoleId combination must be validated consistently in the database and backend.

## 6. Individual membership overrides

### Model: MembershipPermissionOverride

Purpose:
Allows authorised administrators to grant or deny a specific permission for an individual institutional membership.

Proposed fields:

- id
- institutionId
- membershipId
- permissionId
- effect: GRANT or DENY
- scopeType: optional approved scope
- campusId: optional
- departmentId: optional
- classId: optional
- reason
- createdByUserId
- expiresAt: optional
- createdAt
- updatedAt

Relationships:

- Institution
- InstitutionMembership
- Permission
- User as creator
- Applicable scope targets

Constraints:

- Membership must belong to the specified institution.
- Permission must belong to the INSTITUTION domain.
- Campus, department and class targets must belong to the same institution.
- Only valid scope combinations are accepted.
- Expired overrides cannot grant access.
- Conflicting active overrides must have deterministic resolution.
- All changes must be audited.

## 7. Temporary delegation

### Model: PermissionDelegation

Purpose:
Allows an authorised person to temporarily delegate specified institutional capabilities.

Proposed fields:

- id
- institutionId
- delegatorMembershipId
- recipientMembershipId
- permissionId
- scopeType
- campusId: optional
- departmentId: optional
- classId: optional
- reason
- startsAt
- expiresAt
- revokedAt: optional
- createdAt

Constraints:

1. Delegator and recipient must belong to the same institution.
2. Delegator must possess authority to delegate the specified permission.
3. Delegation cannot exceed the delegator's own scope.
4. Platform permissions cannot be delegated through institutional memberships.
5. Delegation must expire automatically.
6. Revoked delegation cannot grant access.
7. Delegation cannot override an explicit DENY.
8. Delegation history must remain auditable.

## 8. Emergency access

### Model: EmergencyAccessGrant

Purpose:
Provides controlled, exceptional and time-limited access to protected institutional records.

Proposed fields:

- id
- institutionId
- membershipId
- permissionId
- scopeType
- targetRecordType
- targetRecordId
- reason
- requestedAt
- approvedByMembershipId: optional
- startsAt
- expiresAt
- revokedAt: optional
- reviewStatus
- reviewedByMembershipId: optional
- reviewedAt: optional
- createdAt

Rules:

- Emergency access requires a documented reason.
- Access must be limited to necessary records and capabilities.
- Approval requirements must be configurable.
- Expiry and revocation must be enforced.
- Emergency access cannot bypass platform security boundaries.
- Emergency use must trigger audit events.
- Post-use review must be supported.
- Emergency access must not grant unrestricted bulk exports.

## 9. Department structure

### Proposed Model: Department

Purpose:
Provides a proper institutional department relationship.

Proposed fields:

- id
- institutionId
- campusId: optional, depending on department ownership policy
- name
- code
- description
- active
- createdAt
- updatedAt

Relationships:

- Institution
- Optional Campus
- Staff
- Department permission assignments

Constraints:

- Department must belong to one institution.
- Campus-specific departments must belong to a campus in the same institution.
- Department access cannot bypass institution or campus access.
- Existing Staff.department text values must be preserved during any future transition.
- Existing staff records must not be automatically reassigned without verified mapping.

The relationship between departments and campuses must be finalised before implementation.

## 10. Permission-specific audit history

### Proposed Model: PermissionAuditEvent

Purpose:
Provides a detailed audit trail for permission and access-control changes.

Proposed fields:

- id
- institutionId: optional for platform events
- actorUserId
- actorMembershipId: optional
- action
- targetType
- targetId
- permissionId: optional
- beforeState: optional JSON
- afterState: optional JSON
- reason: optional
- outcome
- createdAt

Rules:

- Audit events must be append-only through normal application operations.
- Permission changes must identify the responsible actor.
- Delegation and emergency access must be traceable.
- Platform events must not be confused with institutional events.
- Sensitive audit data must be protected.
- Existing AuditLog must be preserved.
- Integration or reuse of AuditLog must be decided before implementation.

## 11. Approved permission scopes

The initial scope catalogue contains:

- PLATFORM
- INSTITUTION
- CAMPUS
- DEPARTMENT
- CLASS
- ASSIGNED_RECORD
- OWN_OR_LINKED_RECORD

Scope identifiers must be validated against real records.

The backend must enforce all applicable institution, campus, department, class, ownership and relationship restrictions.

## 12. Permission resolution rules

The proposed resolution sequence is:

1. Authenticate the user and verify active status.
2. Verify the correct security domain.
3. Verify active institution and membership for institutional operations.
4. Verify campus access where applicable.
5. Load centrally defined default role permissions.
6. Apply institution-specific role adjustments.
7. Apply custom-role permissions where assigned.
8. Apply individual membership overrides.
9. Apply valid temporary delegations where permitted.
10. Evaluate explicit DENY precedence.
11. Enforce the narrowest applicable scope.
12. Apply sensitive-record and separation-of-duties checks.
13. Evaluate emergency access only through its separate controlled workflow.
14. Record required audit events.

Explicit DENY must override GRANT regardless of the source of the grant.

Emergency access must not silently cancel a security boundary or platform restriction.

## 13. Important unresolved design decisions

These must be settled before Prisma implementation:

1. Exact permission-effect enum and conflict-resolution rules.
2. Whether role defaults are centrally managed or versioned.
3. Exact scope assignment representation.
4. Department ownership across multiple campuses.
5. Parent relationship verification and revocation.
6. Delegation approval and expiry rules.
7. Emergency access approval requirements.
8. Audit event integration with existing AuditLog.
9. Custom-role deletion, archival and reassignment policy.
10. Database-level enforcement of tenant consistency.
11. Permission caching and immediate revocation behaviour.
12. Migration and rollback strategy.

## 14. Migration safeguards

- Preserve all existing user accounts.
- Preserve existing institutional memberships.
- Preserve existing campus assignments.
- Preserve all existing academic and operational relationships.
- Do not delete or rename existing role enums.
- Do not automatically assign custom roles.
- Do not grant permissions to existing users until the approved role matrix is implemented and reviewed.
- Generate and inspect a schema diff before any migration.
- Test against a restored database copy.
- Obtain explicit approval before executing any migration.

## 15. Approval status

This document proposes the permission data model and its relationships.

It is not a completed Prisma schema and does not authorise schema modification, SQL execution, database deployment or permission activation.

No Prisma schema changes or database migrations are authorised by this document alone.
