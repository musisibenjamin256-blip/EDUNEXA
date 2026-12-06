# EDUNEXA CENTRAL PERMISSION CATALOGUE AND ENFORCEMENT
## ARCHITECTURE SPECIFICATION V1.0

## DOCUMENT CONTROL

| Attribute | Value |
|---|---|
| Document ID | ENX-GOV-PERMISSION-001 |
| Version | 1.0 |
| Status | Approved Architecture Baseline |
| Architecture Programme | EduNexa Global Governance Architecture |
| Approval Date | 2026-12-04 |
| Implementation Status | Not authorised |

---

# 1. PURPOSE

This document defines the architecture for centrally defining, governing, assigning and enforcing permissions across EduNexa's global platform.

It establishes how platform-level authority is separated from institution-level authority, how permission definitions are protected, and how backend operations are authorised using the full security context.

The architecture ensures that institutions can configure their own operational roles without gaining the ability to create platform authority or redefine centrally protected permissions.

# 2. APPROVED FOUNDATIONAL DECISION

**Central Protected Permission Catalogue + Separate Platform and Institution Authority + Context-Aware Permission Enforcement.**

The following decisions are binding:

1. Permission keys are centrally defined and permanently identifiable.
2. Platform and institution permissions are separate authority scopes.
3. Institutions may create custom roles only from centrally defined permissions eligible for institution use.
4. Institutions cannot invent arbitrary permission keys or redefine centrally protected permissions.
5. Roles are collections of permissions, not independent authority sources.
6. Backend operations require context-aware authorisation.
7. Platform and institution enforcement remain separate.
8. Separation of duties applies to privileged governance operations.
9. Permission dependencies and incompatibilities are centrally controlled.
10. Permission and role lifecycle changes are auditable.
11. Authorisation defaults to deny.
12. Frontend visibility is never sufficient proof of authority.

# 3. SCOPE

This architecture applies to:

- Global platform administration.
- Central governance domains.
- Governance proposals and reviews.
- Approval and publication.
- Platform audit.
- Source Registry.
- Policy configuration.
- Geographic Catalogue.
- Curriculum Catalogue.
- Institution administration.
- Campus administration.
- Staff and student operations.
- Institution-defined roles.
- User membership and access.
- Privileged system operations.

It covers permission definition, classification, assignment, evaluation, enforcement and audit.

# 4. CORE SECURITY PRINCIPLES

## 4.1 Central Permission Authority

EduNexa shall maintain a central authority responsible for defining permission identities and their meaning.

Permission keys shall not be invented independently by institutions or users.

## 4.2 Separation of Authority

The platform shall distinguish:

- Platform authority.
- Institution authority.
- Campus authority.
- Resource-level authority.

A user authorised to manage an institution shall not automatically have authority over the EduNexa global platform.

## 4.3 Least Privilege

Users shall receive only the permissions necessary for their authorised responsibilities.

## 4.4 Default Deny

If an authorisation decision cannot be established confidently, the operation shall be denied.

## 4.5 Backend Enforcement

Every protected operation shall be checked by trusted backend services.

Hiding a button, menu item or screen does not constitute security enforcement.

# 5. LOGICAL SECURITY ARCHITECTURE

```mermaid id="p5w8n3"
flowchart TD
    A[Authenticated User]
    B[Identity and Membership Context]
    C[Central Permission Catalogue]
    D[Platform Authority]
    E[Institution Authority]
    F[Campus and Resource Scope]
    G[Role and Permission Assignment]
    H[Context-Aware Authorisation Service]
    I[Policy and Separation-of-Duties Checks]
    J{Authorisation Decision}
    K[Allow Operation]
    L[Deny Operation]
    M[Platform Audit or Institution Audit]

    A --> B
    C --> G
    D --> H
    E --> H
    F --> H
    B --> H
    G --> H
    H --> I
    I --> J
    J --> K
    J --> L
    K --> M
    L --> M
```

# 6. CENTRAL PERMISSION CATALOGUE

## 6.1 Purpose

The Central Permission Catalogue defines the authorised permission vocabulary used throughout EduNexa.

It provides a consistent and protected source of permission identities, descriptions, scope, risk classification and assignment eligibility.

## 6.2 Permission Definition

A logical permission definition may include:

| Attribute | Purpose |
|---|---|
| Permission ID | Permanent permission identity |
| Permission key | Stable machine-readable identifier |
| Name | Human-readable name |
| Description | Meaning and intended use |
| Authority scope | Platform, institution, campus or resource |
| Domain | Relevant platform or business domain |
| Action | Permitted operation |
| Resource type | Resource affected |
| Risk classification | Security and operational risk |
| Assignment eligibility | Whether an institution may assign it |
| Lifecycle status | Active, deprecated or retired |
| Dependencies | Required companion permissions |
| Incompatibilities | Prohibited combinations |
| Version | Definition version |

This is a logical architecture, not an authorised database schema.

## 6.3 Permanent Permission Keys

Permission keys shall remain stable.

Renaming a display label shall not silently change the meaning of the permission.

A material change in authority or meaning shall require controlled review and a new version or replacement identity as appropriate.

Retired permission keys shall not be casually reused for unrelated authority.

# 7. PERMISSION CLASSIFICATION

Permissions shall be classified by authority scope.

## 7.1 Platform Permissions

These govern global EduNexa authority, including:

- Platform administration.
- Governance domain registration.
- Central catalogue management.
- Global policy administration.
- Central permission management.
- Platform audit access.
- Global publication authority.
- Emergency governance authority.
- Platform security administration.

Platform permissions shall be granted only through authorised platform governance.

## 7.2 Institution Permissions

These govern operations within an institution, including:

- Institution administration.
- Student management.
- Staff management.
- Attendance.
- Fees.
- Academics.
- Examinations.
- Boarding.
- Transport.
- Library.
- Institution reporting.

Institution permissions shall remain limited to the institution in which the user has valid authority.

## 7.3 Campus Permissions

Where institutions operate multiple campuses, permissions may be limited to authorised campuses.

Campus scope shall not imply authority over other campuses.

## 7.4 Resource-Level Permissions

Where appropriate, authority may be restricted to a specific resource or resource category.

Examples include:

- A particular class.
- A particular examination.
- A defined financial resource.
- A particular department.
- A specified record.

# 8. PLATFORM AND INSTITUTION AUTHORITY SEPARATION

## 8.1 Platform Authority

Platform authority is assigned and governed by EduNexa's central security and governance controls.

It shall not be derived from an institution role.

## 8.2 Institution Authority

Institution authority is granted within a specific institution.

A user may have different roles or permissions across different institutions.

Institution authority shall be resolved using the relevant membership and scope context.

## 8.3 No Authority Escalation

An institution shall not:

- Create platform permission keys.
- Grant platform administration.
- Redefine central permission meaning.
- Change global permission risk classification.
- Bypass platform security controls.
- Approve its own global authority.
- Modify central catalogue governance authority.

## 8.4 Separate Audit Scope

Platform authority actions shall be recorded in Platform Audit.

Institution operational actions shall use the institution-scoped audit architecture.

The two streams shall not be casually merged.

# 9. ROLE ARCHITECTURE

## 9.1 Roles as Permission Collections

A role is a controlled collection of permission assignments.

A role shall not create authority beyond the permissions it contains.

## 9.2 Platform Roles

Platform roles shall be defined and controlled by the platform authority.

Their assignment shall be restricted to authorised administrators and approved governance procedures.

## 9.3 Institution Roles

Institutions may define operational roles using eligible centrally defined institution permissions.

Examples may include:

- Headteacher.
- Deputy Headteacher.
- Director.
- Bursar.
- Secretary.
- Teacher.
- Librarian.
- Warden.
- Class Teacher.
- Examination Officer.

These are illustrative role categories, not automatic grants of authority.

## 9.4 Custom Institution Roles

An institution may create a custom role only from permission keys that the central catalogue explicitly permits for institution assignment.

An institution may configure role names and eligible permission combinations, but it shall not redefine the underlying permission meaning.

## 9.5 Role Integrity

The platform shall prevent:

- Invalid permission references.
- Prohibited permission combinations.
- Platform permissions in institution roles.
- Unauthorised role escalation.
- Assignment of retired permissions.
- Self-granting of prohibited privileges.

# 10. CONTEXT-AWARE AUTHORISATION

## 10.1 Purpose

The Authorisation Service shall evaluate more than the user's role label.

It shall consider the full security context of the requested operation.

## 10.2 Evaluation Context

The evaluation may include:

- Authenticated user identity.
- Platform role.
- Institution membership.
- Membership status.
- Campus access.
- Permission assignments.
- Role assignments.
- Requested action.
- Resource identity.
- Resource ownership.
- Institution scope.
- Campus scope.
- Domain scope.
- Record lifecycle status.
- Separation-of-duties conditions.
- Applicable policy requirements.
- Relevant security restrictions.

## 10.3 Authorisation Outcomes

| Outcome | Meaning |
|---|---|
| ALLOW | All required authorisation checks passed |
| DENY | Authority is missing or prohibited |
| INSUFFICIENT_CONTEXT | Required security information is unavailable |
| REQUIRES_HIGHER_AUTHORITY | Additional authority is required |
| POLICY_RESTRICTED | Applicable policy prevents the operation |
| SCOPE_MISMATCH | User authority does not cover the requested resource |

Only an explicit valid ALLOW decision shall permit the protected operation.

# 11. AUTHORISATION ENFORCEMENT

## 11.1 Backend Enforcement

Every protected backend operation shall enforce the relevant permission and scope checks.

A client request shall not be trusted merely because it originates from an authenticated session.

## 11.2 Resource Ownership

The service shall verify that the target resource belongs to the scope in which the user has authority.

Changing an institution identifier or resource identifier in a request shall not grant access.

## 11.3 Server-Controlled Identity

The platform shall derive authority from trusted authentication, membership and permission records.

It shall not accept user-supplied role names or permission arrays as proof of authority.

## 11.4 Consistent Enforcement

All relevant backend entry points shall use the same protected authorisation principles.

Alternative routes, background jobs and service-to-service operations shall not bypass mandatory checks.

# 12. SEPARATION OF DUTIES

Privileged operations shall enforce separation of duties.

Examples include:

- Proposal creation versus approval.
- Review versus final approval.
- Approval versus publication.
- Permission definition versus permission assignment.
- Emergency authority versus retrospective audit review.

The architecture shall support:

- Incompatible permission combinations.
- Restricted self-approval.
- Restricted self-assignment.
- Higher-level approval.
- Independent review.
- Privileged operation monitoring.

# 13. PERMISSION DEPENDENCIES AND INCOMPATIBILITIES

The central catalogue shall define permission dependencies and prohibited combinations.

Examples:

- Publication permission may require approval and domain-specific authority.
- Platform permission administration may require additional security authority.
- Emergency publication may require a separate exceptional authority.
- Certain approval and publication combinations may be prohibited for one actor.

Dependencies shall be explicit and evaluated by trusted backend services.

A role shall not bypass incompatibility rules by combining otherwise valid permissions.

# 14. PERMISSION AND ROLE LIFECYCLE

## 14.1 Permission Lifecycle

The architecture supports:

- Draft definition.
- Review.
- Approval.
- Activation.
- Deprecation.
- Retirement.

## 14.2 Role Lifecycle

The architecture supports:

- Role creation.
- Configuration.
- Validation.
- Approval where required.
- Activation.
- Modification.
- Suspension.
- Retirement.

## 14.3 Assignment Lifecycle

Permission and role assignments shall preserve:

- Assigning authority.
- Assigned user.
- Role or permission.
- Scope.
- Effective period.
- Assignment status.
- Revocation history.

A revoked assignment shall not remain effective merely because a client retains old session data.

# 15. PLATFORM AND INSTITUTION PERMISSION ENFORCEMENT

The platform shall maintain distinct enforcement paths.

## 15.1 Platform Enforcement

Platform enforcement governs:

- Global administration.
- Governance domains.
- Central catalogue operations.
- Platform policies.
- Central permission administration.
- Platform Audit.
- Global publication.

## 15.2 Institution Enforcement

Institution enforcement governs:

- Institution operations.
- Campus access.
- Institution resources.
- Local roles.
- School administration.
- Institution-scoped records.

## 15.3 Boundary Protection

Institution permission checks shall not substitute for platform permission checks.

Platform authority shall not automatically grant unrestricted access to every institution resource.

Both authority and scope shall be evaluated.

# 16. EXISTING EDUNEXA ARCHITECTURE COMPATIBILITY

The existing EduNexa architecture contains useful foundations that shall be evaluated and preserved where compatible.

Relevant structures include:

- User.
- User.role.
- User.platformRole.
- InstitutionMembership.
- CampusAccess.
- Existing role definitions.
- Authentication middleware.
- Existing allowRoles checks.
- Existing institution-scoped resource access.

The architecture shall build on these foundations without assuming that existing role checks alone provide complete global permission enforcement.

The distinction between platform and institution authority shall be preserved.

Existing institution operational permissions shall not be casually replaced by central governance permissions.

# 17. GOVERNANCE ENGINE INTEGRATION

The Central Permission Catalogue shall integrate with:

- Governance Domain Registry.
- Governed Record Reference Service.
- Proposal and Change Services.
- Review and Recommendation Services.
- Approval Enforcement.
- Publication Enforcement.
- Version Coordination.
- Source Registry.
- Policy Evaluation Service.
- Platform Audit.
- Integrity and Recovery Services.

Every governance operation shall evaluate the required authority before execution.

# 18. POLICY ENGINE INTEGRATION

Permission enforcement and policy evaluation are distinct but complementary.

A user may possess a permission while the requested operation remains prohibited by policy.

A policy may permit an operation while the user lacks the permission to execute it.

Both checks shall pass.

Policy evaluation shall not manufacture user authority.

Permission assignment shall not override mandatory policy restrictions.

# 19. PLATFORM AUDIT INTEGRATION

Platform Audit shall record significant platform permission actions, including:

- Permission definition creation.
- Permission modification.
- Permission approval.
- Permission activation.
- Permission deprecation.
- Role creation and modification.
- Privileged role assignment.
- Permission assignment.
- Permission revocation.
- Failed privileged operations.
- Authority escalation attempts.
- Separation-of-duties violations.
- Emergency permission use.
- Authorisation policy changes.

Institution-level permission and role actions shall be recorded within the applicable institution audit boundary.

# 20. SECURITY AND RESILIENCE

The architecture shall support:

- Default deny.
- Least privilege.
- Trusted identity resolution.
- Secure session handling.
- Scope verification.
- Permission revocation.
- Privilege escalation protection.
- Audit integrity.
- Service-to-service authentication.
- Failure-safe authorisation.
- Monitoring of repeated denied operations.

If the authorisation service cannot establish a valid decision, the protected operation shall not proceed.

# 21. MONITORING AND ACCESS REVIEW

The platform shall support monitoring of:

- Privileged account assignments.
- Excessive permissions.
- Dormant privileged assignments.
- Invalid role configurations.
- Repeated denied operations.
- Cross-institution access attempts.
- Platform/institution scope violations.
- Emergency privilege usage.
- Permission incompatibilities.
- Unauthorised privilege escalation.

Periodic access reviews shall be supported by the responsible platform or institution authority.

# 22. ACCEPTANCE AND CONFORMANCE CRITERIA

The Central Permission Catalogue and Enforcement Architecture is conformant when:

1. Permission keys are centrally defined.
2. Permission identities are stable and protected.
3. Platform and institution authority are separate.
4. Institution roles use only eligible central permission keys.
5. Institutions cannot invent platform permissions.
6. Roles represent controlled permission collections.
7. Context-aware authorisation is enforced by the backend.
8. Resource scope is independently verified.
9. Client-side visibility is not treated as security.
10. User-supplied role claims are not trusted.
11. Separation-of-duties rules are enforced.
12. Permission dependencies and incompatibilities are evaluated.
13. Permission and role lifecycle changes are controlled.
14. Revocation is respected.
15. Platform and institution enforcement remain distinct.
16. Existing compatible EduNexa security structures are preserved.
17. Policy evaluation remains separate from permission enforcement.
18. Significant actions are recorded in the correct audit stream.
19. Failure to establish authority results in denial.

# 23. IMPLEMENTATION BOUNDARY

This document establishes the approved Central Permission Catalogue and Enforcement Architecture V1.0.

It does not authorise:

- Prisma schema changes.
- Database migrations.
- SQL execution.
- Database writes.
- Permission catalogue implementation.
- Role restructuring.
- Authentication middleware modification.
- Backend authorisation implementation.
- Frontend permission changes.
- Platform privilege assignment.
- Institution role migration.
- Destructive operations.

Implementation requires separate explicit authorisation.

---

**END OF CENTRAL PERMISSION CATALOGUE AND ENFORCEMENT ARCHITECTURE V1.0**