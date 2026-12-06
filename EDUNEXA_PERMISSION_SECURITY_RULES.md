# EDUNEXA PERMISSION SECURITY RULES

## 1. Purpose

Define mandatory security rules for EduNexa's central permission engine.

These rules apply to platform administration, institutions, campuses, departments, classes and individual records.

This is an architecture specification, not evidence of implementation.

## 2. Separation of duties

1. Permission to create or enter information does not automatically grant permission to approve it.
2. Mark entry, mark review, mark approval and result publication must be separate capabilities.
3. Where configured, the person who enters marks must not approve those same marks.
4. Financial payment recording, verification and reversal must be separately authorised.
5. Expense creation and expense approval must support separation of duties.
6. Curriculum version creation, review, approval and publication must be separately controlled.
7. Subject-change requests, reviews, approvals and implementation must be independently configurable.
8. Institutions may configure additional approval thresholds.
9. High-risk operations may require a second authorised person.
10. Every approval decision must identify the responsible user and timestamp.

## 3. Financial security

1. Payment recording must not automatically grant payment verification.
2. Payment verification must not automatically grant payment reversal.
3. Expense creation must not automatically grant expense approval.
4. Financial approval limits must be configurable.
5. Transactions exceeding an approver's limit must require escalation.
6. Financial records must be scoped to the authorised institution and campus.
7. Financial exports require explicit permission.
8. Reversed or corrected transactions must retain their original audit history.
9. Financial permissions must not automatically grant access to confidential HR or counselling records.

## 4. Sensitive records

Additional controls must protect:

- Counselling records.
- Student welfare records.
- Discipline investigations.
- Confidential HR records.
- Medical or safeguarding records where supported.
- Financial records and sensitive payment information.

Rules:

1. Module-level permission alone may not be sufficient for sensitive records.
2. Record-level access must be checked.
3. Access to assigned cases or authorised responsibilities must be enforced.
4. Sensitive record access must be audited.
5. Exports of sensitive information require separate permission.
6. Unauthorised users must not discover sensitive records through search, reports or API responses.
7. Sensitive record restrictions must be enforced in the backend.

## 5. Permission scopes

EduNexa should support these scopes:

### PLATFORM
Global EduNexa platform operations.

### INSTITUTION
Operations across one authorised institution.

### CAMPUS
Operations restricted to an authorised campus.

### DEPARTMENT
Operations restricted to an assigned department.

### CLASS
Operations restricted to assigned classes.

### OWN_RECORD
Access restricted to the user's own records.

### LINKED_RECORD
Access restricted to records connected through an authorised relationship, such as a parent and child.

### ASSIGNED_RECORD
Access restricted to records explicitly assigned to the user.

Scope restrictions must be enforced independently of permission grants.

A broad permission must not bypass a narrower data-access restriction.

## 6. Temporary delegation

1. Authorised managers may delegate specified permissions to another eligible user.
2. Delegation must have a start time and expiry time.
3. Delegation must identify the delegating user and recipient.
4. Delegation must have a recorded reason.
5. Delegation must be restricted to the delegator's own authority.
6. Delegation must not grant platform permissions through institutional authority.
7. Delegation may be revoked before expiry.
8. Expired delegation must stop granting access automatically.
9. Delegation must not silently change the recipient's permanent role.
10. Delegation history must remain auditable.

## 7. Emergency access

1. Emergency access must be exceptional, not a normal administrative shortcut.
2. The requesting user must provide a reason.
3. Emergency access must be limited to necessary records and capabilities.
4. Access must have a short, defined expiry.
5. Sensitive access must generate an audit event.
6. Emergency access must be reviewed after use.
7. Emergency access must not silently override platform security boundaries.
8. Emergency access must not permit unrestricted bulk exports.
9. Institutions may configure additional emergency approval requirements.
10. Emergency access must be revocable.

## 8. Explicit denial and permission precedence

1. Explicit DENY takes precedence over GRANT.
2. A membership override must not silently bypass a higher-level explicit denial.
3. Campus restrictions remain effective even when a role has a broad module permission.
4. An inactive permission cannot grant access.
5. An expired delegation cannot grant access.
6. Suspended memberships cannot grant institutional access.
7. Inactive users cannot access protected resources.
8. Platform permissions must remain separate from institution permissions.

## 9. Tenant and campus isolation

1. Every institutional operation must establish an authenticated institution context.
2. The active membership must belong to the requested institution.
3. Campus access must be verified for the selected campus.
4. Cross-institution relationships must be rejected unless explicitly designed and authorised.
5. Database queries must be scoped to the correct institution.
6. User-supplied institution or campus identifiers must never be trusted without verification.
7. New API routes must not rely only on frontend navigation restrictions.
8. Cross-tenant access attempts should be recorded as security events.

## 10. Auditing

Audit records should capture:

- Actor user.
- Institution and campus context.
- Action performed.
- Permission involved.
- Target record.
- Timestamp.
- Outcome.
- Reason where required.
- Before and after values where appropriate.
- Delegation or emergency-access reference where applicable.

Audit records must be protected against unauthorised editing and deletion.

## 11. Backend enforcement

1. Permissions must be checked on the backend for every protected operation.
2. Frontend button visibility is not a security boundary.
3. API responses must not expose unauthorised fields.
4. List, search, export and reporting endpoints must enforce the same access scope.
5. New modules must use the central permission engine.
6. Legacy role-based routes must be reviewed and migrated progressively.
7. Failed authorisation must deny access by default.
8. Security checks must be covered by automated tests.
9. Permission changes must take effect according to a defined cache invalidation policy.
10. Sensitive operations must be tested against cross-institution and cross-campus access attempts.

## 12. Implementation safeguards

Before implementation:

- Finalise permission keys and scope semantics.
- Finalise role defaults and override precedence.
- Define delegation and emergency-access models.
- Define audit event requirements.
- Review existing API routes.
- Review current database relationships.
- Prepare a migration and rollback plan.
- Test against a restored database copy.

No production database change may occur without a separately reviewed and approved migration plan.

## 13. Approval status

This document defines proposed mandatory security requirements for EduNexa.

Implementation details, schema design, validation, automated tests and migration procedures remain subject to technical review and explicit approval.

No Prisma schema changes or database migrations are authorised by this document alone.
