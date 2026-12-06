# EDUNEXA PERMISSION DATA MODEL SPECIFICATION — VERSION 2

Status: PROPOSED — AWAITING APPROVAL
Product: EduNexa Global School Management
Architecture: Multi-institution, multi-campus permission engine

## 1. PURPOSE

Define a secure, centrally governed and extensible permission data model for EduNexa.

This specification builds on the existing database architecture without replacing existing user, institution, membership, campus, academic or operational relationships.

This is a design document only.

It does not authorise Prisma schema changes, migrations, SQL execution, database deployment or permission activation.

## 2. EXISTING STRUCTURES TO PRESERVE

Reuse and preserve:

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

Preserve the existing Role, InstitutionRole and PlatformRole enums.

Do not create duplicate campus-access or parent-child relationship systems.

Do not confuse the existing academic Assignment model with a permission record-assignment system.

## 3. CENTRAL PERMISSION CATALOGUE

### Permission

EduNexa centrally owns the permission catalogue.

Proposed fields:

- id
- key: unique, immutable identifier
- name
- description
- module
- securityDomain: PLATFORM or INSTITUTION
- active
- createdAt
- updatedAt
- retiredAt

Rules:

1. Only EduNexa can create, modify or retire permission definitions.
2. Institutions cannot invent permission keys.
3. Retired permission keys cannot be reused.
4. Institutions cannot change a permission's security domain.
5. Historical permission assignments must remain identifiable.
6. Permission keys must remain stable across releases.

### PermissionAllowedScope

A centrally governed relationship defining the scopes supported by each permission.

Proposed fields:

- id
- permissionId
- scopeType
- createdAt

Constraints:

- Unique permissionId + scopeType.
- PLATFORM permissions support PLATFORM scope only.
- INSTITUTION permissions may support the approved institutional scopes.
- Institutions cannot create additional scope types.
- A permission assignment cannot use a scope that its permission does not support.

## 4. APPROVED SCOPE CATALOGUE

The seven approved scopes are:

1. PLATFORM
2. INSTITUTION
3. CAMPUS
4. DEPARTMENT
5. CLASS
6. ASSIGNED_RECORD
7. OWN_OR_LINKED_RECORD

Scope definitions:

PLATFORM:
Platform-level operations only. Must be evaluated independently from institutional memberships.

INSTITUTION:
Access within one active institutional membership and its institution.

CAMPUS:
Access restricted to an authorised campus.

DEPARTMENT:
Access restricted to an authorised department and its permitted campus boundaries.

CLASS:
Access restricted to specifically authorised classes.

ASSIGNED_RECORD:
Access restricted to records for which the user has a valid, active assignment relationship.

OWN_OR_LINKED_RECORD:
Access restricted to records connected to the authenticated user's own profile or a verified relationship.

Important:

- Scope is a restriction, not an additional source of authority.
- A scope cannot expand the user's existing access.
- Institution-wide access does not imply platform access.
- Campus access cannot be expanded by a permission grant.
- Scope inheritance must be explicit, never assumed.

## 5. PERMISSION EFFECTS

### PermissionEffect

Approved values:

- GRANT
- DENY

Rules:

1. Explicit DENY always overrides GRANT.
2. A DENY cannot be cancelled by a custom role, individual override or delegation.
3. A more specific scope cannot silently cancel a broader applicable DENY.
4. Conflicting records must have deterministic resolution.
5. Expired or revoked assignments cannot grant access.
6. Missing permission means access is not granted.

## 6. PLATFORM ROLE PERMISSIONS

### PlatformRolePermission

Proposed fields:

- id
- platformRole
- permissionId
- createdAt

Constraints:

- Unique platformRole + permissionId.
- Only PLATFORM-domain permissions.
- Only EduNexa-authorised platform administrators can manage these mappings.
- Institution administrators cannot modify platform permissions.
- Platform permissions cannot be assigned through institution custom roles or institutional memberships.

The existing User.platformRole remains available.

A user must be active and have an authorised platform role before platform permissions are considered.

## 7. INSTITUTION ROLE DEFAULTS

### InstitutionRolePermission

Proposed fields:

- id
- institutionRole
- permissionId
- createdAt

Constraints:

- Unique institutionRole + permissionId.
- Only INSTITUTION-domain permissions.
- Defaults are centrally governed by EduNexa.
- Institution administrators cannot directly modify central defaults.

Role defaults should be versionable so that future changes do not silently rewrite historical permission decisions.

### InstitutionRolePermissionOverride

Proposed fields:

- id
- institutionId
- institutionRole
- permissionId
- effect
- reason
- createdByUserId
- createdAt
- updatedAt

Rules:

- Institution-specific adjustments affect only that institution.
- Only authorised institution administrators can manage them.
- Only INSTITUTION-domain permissions are permitted.
- Every change must be audited.
- Overrides cannot create new permission keys.
- Overrides cannot bypass tenant, campus or platform boundaries.

## 8. INSTITUTION CUSTOM ROLES

### InstitutionCustomRole

Proposed fields:

- id
- institutionId
- name
- description
- active
- createdByUserId
- createdAt
- updatedAt
- archivedAt

Constraints:

- Unique institutionId + name.
- Each role belongs to exactly one institution.
- Archived roles cannot receive new assignments.
- Historical memberships must remain traceable.
- Custom roles cannot contain PLATFORM permissions.

### InstitutionCustomRolePermission

Proposed fields:

- id
- customRoleId
- institutionId
- permissionId
- createdAt

Constraints:

- Unique customRoleId + permissionId.
- Only INSTITUTION-domain permissions.
- The custom role and institution must match.
- Only centrally defined permission keys may be assigned.

### InstitutionMembership extension

Proposed addition:

- customRoleId: optional

Rules:

- Preserve InstitutionMembership.role.
- CUSTOM requires a valid customRoleId.
- Non-CUSTOM roles must not have customRoleId.
- The custom role must belong to the same institution as the membership.
- Archived roles cannot be newly assigned.
- Existing memberships must remain valid during migration.

## 9. INDIVIDUAL MEMBERSHIP OVERRIDES

### MembershipPermissionOverride

Proposed fields:

- id
- institutionId
- membershipId
- permissionId
- effect
- scopeType
- campusId: optional
- departmentId: optional
- classId: optional
- reason
- createdByUserId
- expiresAt: optional
- createdAt
- updatedAt

Rules:

1. Every override belongs to one institution membership.
2. The membership must belong to the stated institution.
3. Only INSTITUTION-domain permissions are permitted.
4. The scope must be allowed by the permission catalogue.
5. Campus, department and class targets must belong to the same institution.
6. Campus-specific access must also pass CampusAccess verification.
7. Expired overrides cannot grant access.
8. Explicit DENY takes precedence.
9. Duplicate and conflicting active overrides must be prevented.
10. Changes must be audited.

Database design must account for PostgreSQL NULL behaviour in unique constraints. Where necessary, use appropriate composite constraints or partial unique indexes.

## 10. DEPARTMENT ARCHITECTURE

### Department

Proposed fields:

- id
- institutionId
- campusId: optional
- name
- code
- description
- active
- createdAt
- updatedAt

A department may be:

- Institution-wide; or
- Campus-specific.

A campus-specific department must belong to a campus within the same institution.

### StaffDepartmentAssignment

Proposed relationship:

- id
- institutionId
- departmentId
- staffId
- startsAt
- endsAt: optional
- active
- createdAt

Rules:

- A staff member may have multiple department assignments if authorised.
- Department membership must be institution-consistent.
- Campus-specific departments must respect staff campus access.
- Expired assignments cannot grant access.
- Changes must be auditable.

The existing Staff.department text field must be preserved during transition.

Existing text values must not be automatically converted without verified mapping.

Do not remove the existing field until a separately approved migration establishes safe data preservation.

## 11. CLASS ACCESS

Class permissions must use existing relationships.

For teachers, validate access through:

TeacherAssignment
→ ClassSubject
→ ClassRoom

Rules:

- Assignment must be active.
- Assignment must belong to the correct institution.
- Assignment must belong to an authorised campus.
- ClassSubject must belong to the specified class.
- Ended or revoked teacher assignments cannot grant access.
- Teachers must not be able to select arbitrary class IDs to expand access.

Other authorised institutional roles may receive class scope through approved role or membership permissions.

## 12. ASSIGNED RECORD ACCESS

ASSIGNED_RECORD must rely on trusted assignment relationships.

Do not grant access merely because a user knows a record ID.

Each supported resource type must have a verified assignment relationship or an explicitly approved resource-specific access mechanism.

The architecture must ensure:

- Institution consistency.
- Correct campus boundaries.
- Active assignment status.
- Valid assignment ownership.
- Expiry or revocation handling.
- Auditable assignment changes.

Do not use the academic Assignment model as a generic permission assignment.

Avoid unrestricted polymorphic record references without validated resource ownership and tenant checks.

## 13. OWN AND LINKED RECORD ACCESS

### Student access

Use the existing Student.user relationship.

A student may access only their own verified student profile and authorised related records.

### Parent access

Use:

User
→ Parent
→ ParentStudent
→ Student

Before allowing parent access, verify:

1. The authenticated user is active.
2. The Parent profile belongs to that authenticated user.
3. The parent has an active membership in the institution.
4. The ParentStudent relationship is valid.
5. The student belongs to that same institution.
6. Any applicable campus restrictions are satisfied.
7. The requested record is within the parent's permitted linked-record access.

A parent must not access another parent's children or unrelated student records.

Revoked or invalid parent-child relationships must immediately stop granting access.

### Staff access

Use the existing Staff.user relationship for verified staff self-access.

Own-record access must not automatically grant access to other staff records.

## 14. TEMPORARY DELEGATION

### PermissionDelegation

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

Rules:

- Delegator and recipient must belong to the same institution.
- Delegator must have authority to delegate.
- Delegation cannot exceed the delegator's effective permission or scope.
- Platform permissions cannot be delegated through institutional memberships.
- Delegation must have a valid start and expiry.
- Revoked delegation cannot grant access.
- Delegation cannot override explicit DENY.
- Delegation cannot bypass CampusAccess.
- All delegation events must be audited.

Approval requirements should be configurable for sensitive permissions.

## 15. EMERGENCY ACCESS

### EmergencyAccessGrant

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

1. Require a documented reason.
2. Restrict access to necessary records and permissions.
3. Sensitive emergency access requires an independent approver.
4. Self-approval is prohibited.
5. Approval requirements must be configurable by risk level.
6. Access must expire automatically.
7. Revocation must immediately stop access.
8. Emergency access cannot bypass authentication, tenant isolation or CampusAccess.
9. Emergency access cannot grant platform permissions.
10. Bulk exports must not be enabled implicitly.
11. Every use must generate an audit event.
12. Post-use review must be mandatory.
13. Emergency access must not silently override explicit security DENY rules.

The exceptional access workflow must be separately evaluated and auditable.

## 16. PERMISSION AUDIT HISTORY

### PermissionAuditEvent

Proposed fields:

- id
- institutionId: optional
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

- Permission audit history must be append-only through normal application operations.
- Record the responsible actor.
- Record before and after states where applicable.
- Record denied access attempts for security-sensitive operations.
- Record delegation and emergency-access lifecycle events.
- Protect sensitive audit information.
- Platform events must remain distinguishable from institution events.
- Preserve existing AuditLog.
- Decide whether existing AuditLog is reused for selected events or integrated with a dedicated permission audit model before implementation.

## 17. TENANT AND DATABASE INTEGRITY

The data model must enforce tenant consistency wherever possible.

Use institution-aware composite foreign keys for relationships involving:

- Memberships
- Custom roles
- Campuses
- Departments
- Classes
- Staff assignments
- Permission overrides
- Delegations
- Emergency access

Never rely exclusively on frontend filtering for tenant isolation.

Every institutional API operation must derive and validate institution context from authenticated server-side membership.

Never trust institutionId, campusId, membershipId, classId or record IDs supplied by a client without server-side verification.

## 18. PERMISSION RESOLUTION ENGINE

Recommended evaluation sequence:

1. Authenticate the user.
2. Verify user active status.
3. Identify the security domain.
4. For platform operations, evaluate platform permissions independently.
5. For institutional operations, verify active institution membership.
6. Verify CampusAccess.
7. Resolve centrally defined role defaults.
8. Apply institution-specific role adjustments.
9. Resolve custom-role permissions where applicable.
10. Apply individual membership overrides.
11. Evaluate valid delegations.
12. Evaluate explicit DENY precedence.
13. Enforce the narrowest applicable scope.
14. Verify real resource relationships and ownership.
15. Apply sensitive-record restrictions.
16. Apply separation-of-duties controls.
17. Evaluate emergency access only through its separate workflow.
18. Record required security and audit events.

Important resolution rules:

- DENY always overrides GRANT.
- No matching GRANT means no access.
- Expired, inactive or revoked assignments cannot grant access.
- A grant cannot expand CampusAccess.
- A grant cannot cross institution boundaries.
- A grant cannot create platform authority.
- Emergency access cannot silently bypass security boundaries.

## 19. SEPARATION OF DUTIES AND FINANCIAL CONTROLS

The permission engine must support rules preventing incompatible actions by the same person.

Examples requiring future policy configuration:

- Creating and approving the same financial transaction.
- Initiating and independently approving sensitive refunds.
- Changing sensitive permission assignments and approving one's own changes.
- Performing restricted examination-result operations without required approval.

These controls should be centrally defined and configurable by risk level.

## 20. PERMISSION CACHE AND REVOCATION

Permission decisions may be cached for performance only if security is preserved.

Requirements:

- Membership suspension must invalidate applicable access.
- User deactivation must invalidate access.
- CampusAccess changes must invalidate affected access.
- Permission DENY changes must take effect promptly.
- Role changes must invalidate affected permissions.
- Delegation expiry or revocation must stop access.
- ParentStudent relationship revocation must stop linked access.
- Emergency grant expiry or revocation must stop access.

Sensitive operations must not rely on stale cached permission decisions.

## 21. IMPLEMENTATION PHASES

Phase 1:
- Central permission catalogue.
- Allowed scope catalogue.
- Platform role mappings.
- Institution role defaults.
- Custom institutional roles.
- Individual membership overrides.
- Core permission resolution service.

Phase 2:
- Department structure.
- Staff department assignments.
- Class scope enforcement.
- Assigned-record scope relationships.
- Parent and student linked-record enforcement.

Phase 3:
- Temporary delegation.
- Separation of duties.
- Financial approval controls.
- Permission audit enhancements.

Phase 4:
- Emergency access workflow.
- Independent approvals.
- Post-use review.
- Advanced security monitoring.

Phasing does not remove any approved security requirement. It establishes a safe implementation order.

## 22. MIGRATION SAFEGUARDS

- Preserve existing user accounts.
- Preserve existing institutional memberships.
- Preserve existing campus assignments.
- Preserve existing academic and operational relationships.
- Preserve all existing role enums.
- Do not automatically assign custom roles.
- Do not automatically grant permissions to existing users.
- Preserve existing Staff.department values.
- Do not delete existing AuditLog records.
- Generate and inspect schema diffs before migration.
- Test against a restored database copy.
- Prepare rollback procedures.
- Verify tenant integrity before deployment.
- Obtain explicit approval before any migration.

## 23. DECISIONS STILL REQUIRING FORMAL APPROVAL

The following details must be finalised before schema implementation:

1. Complete centrally governed permission catalogue.
2. Initial default role-to-permission matrix.
3. Permission versioning and update policy.
4. Exact database representation of allowed scopes.
5. Scope-specific uniqueness and conflict constraints.
6. Department ownership and staff assignment policy.
7. Supported record-assignment relationships.
8. Delegation approval requirements.
9. Emergency-access risk levels and approval requirements.
10. AuditLog integration strategy.
11. Custom-role archival and reassignment policy.
12. Permission cache invalidation strategy.
13. Migration, testing and rollback strategy.

## 24. APPROVAL STATUS

This Version 2 document incorporates the recommended security and data-integrity refinements.

It remains a proposed architecture.

It does not authorise implementation.

No Prisma schema changes, database migrations, SQL execution, deployment or permission activation are authorised by this document alone.
