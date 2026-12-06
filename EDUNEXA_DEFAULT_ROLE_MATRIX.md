# EDUNEXA DEFAULT ROLE PERMISSION MATRIX

## 1. Purpose

This document defines the proposed default responsibilities of EduNexa institutional roles.

It is a design document, not an implementation record. No permissions are activated by this document.

## 2. Security principles

1. Existing Role, InstitutionRole and PlatformRole enums must be preserved.
2. Institutional permissions belong to InstitutionMembership, not globally to User.
3. Access requires an active user, active institution, active membership and valid campus access where applicable.
4. Users receive only the permissions necessary for their responsibilities.
5. Explicit DENY overrides GRANT.
6. Campus restrictions apply independently of role permissions.
7. Custom roles can receive only institution-level permissions.
8. Platform permissions must never be assigned through institutional roles.
9. Sensitive actions must be recorded in an audit trail.
10. Student and parent access must be restricted to authorised personal or linked records.

## 3. Proposed institutional role responsibilities

### INSTITUTION_ADMIN
- Manage institution configuration and operational settings.
- Manage institutional memberships and invitations.
- Manage institutional custom roles and permission assignments.
- Manage campus access assignments.
- View institutional reports and audit records where authorised.
- Must not automatically receive EduNexa platform administration permissions.

### DIRECTOR
- Overall institutional oversight.
- Review institutional performance and reports.
- Approve designated institutional decisions.
- Oversee academic, finance, staffing and operational functions.
- Does not automatically receive platform catalogue management permissions.

### HEADTEACHER
- Lead school operations and academic administration.
- Oversee students, staff, classes and academic activities.
- Review and approve delegated academic and operational actions.
- Access reports within authorised institutional scope.

### DEPUTY_HEADTEACHER
- Perform delegated leadership responsibilities.
- Oversee assigned academic and operational functions.
- Exercise only the approval authority explicitly assigned.

### DOS
- Manage academic administration.
- Coordinate examinations, assessments and results workflows.
- Manage authorised academic schedules and subject administration.
- Review academic records and academic reports.

### BURSAR
- Oversee institutional financial operations.
- Manage authorised fee structures, invoices, payments and financial reports.
- Approve financial transactions within assigned limits.
- Must not automatically receive unrestricted HR or academic permissions.

### FINANCE_OFFICER
- Process authorised invoices, payments and financial records.
- View and reconcile financial transactions.
- Access financial reports according to assigned responsibilities.
- Approval limits must be configurable.

### SECRETARY
- Manage authorised administrative records and correspondence.
- Support admissions and student administration.
- Manage authorised announcements and institutional documents.
- Financial access must be explicitly assigned.

### REGISTRAR
- Manage admissions, enrolment and student academic records.
- Maintain authorised registration information.
- Coordinate authorised student record changes.
- Must not automatically receive finance-management permissions.

### TEACHER
- Access assigned classes and subjects.
- Record attendance for authorised classes.
- Enter and submit authorised assessment marks.
- View authorised student academic information.
- Must not automatically publish results or change institutional grading policies.

### LIBRARIAN
- Manage library catalogues, books, loans and returns.
- Manage authorised library reports and inventory.

### LIBRARY_ASSISTANT
- Perform assigned library circulation and inventory tasks.
- Must not automatically manage library-wide settings or staff permissions.

### WARDEN
- Manage authorised boarding operations.
- Access assigned boarding houses, allocations and relevant student welfare records.
- Record authorised boarding incidents.

### HR_MANAGER
- Manage authorised staff records and HR processes.
- Coordinate staff recruitment, contracts, leave and HR reporting.
- Access sensitive staff records only where explicitly permitted.

### CAMPUS_MANAGER
- Manage authorised campus operations.
- Access records and operational functions within assigned campus scope.
- Must not automatically manage other campuses.

### DEPARTMENT_HEAD
- Oversee an assigned academic department.
- Access authorised departmental staff, subjects and academic reports.
- Must not automatically manage unrelated departments.

### COUNSELLOR
- Access assigned counselling and student welfare records.
- Record authorised counselling activities.
- Sensitive counselling records require additional restrictions and audit controls.

### TRANSPORT_MANAGER
- Manage authorised transport routes, vehicles, allocations and transport operations.
- Access relevant student transport information.

### STUDENT
- View their own authorised profile, timetable, attendance, assignments, results and fee information.
- Submit authorised requests.
- Cannot access another student's private records.

### PARENT
- View authorised information for linked children.
- View relevant attendance, academic progress, announcements and fee information.
- Submit authorised requests.
- Cannot access records belonging to unrelated students.

### CUSTOM
- Receives only permissions explicitly assigned to its institution-owned custom role.
- Cannot receive platform-level permissions.
- Must belong to the same institution as the membership using it.

## 4. Platform role separation

### PLATFORM_ADMIN
- Manage global EduNexa platform configuration.
- Manage the official curriculum catalogue and protected platform-wide structures.
- Manage platform-level roles and permissions.
- Access institution administration functions only through explicitly authorised platform capabilities.

### PLATFORM_SUPPORT
- Receive only explicitly assigned support permissions.
- Support access must be audited.
- No automatic unrestricted access to student, parent, financial or counselling records.
- Any exceptional access must be authorised, limited and recorded.

### NONE
- No platform-level permissions.

## 5. Permission action categories

The permission catalogue should support granular actions such as:

- VIEW
- CREATE
- UPDATE
- DELETE
- SUBMIT
- REVIEW
- APPROVE
- REJECT
- PUBLISH
- ARCHIVE
- EXPORT
- ASSIGN
- MANAGE

Not every module needs every action.

## 6. Permission domains

Permissions should be grouped into modules:

- Institution and campus administration
- Users, memberships and access control
- Students and admissions
- Staff and human resources
- Academics and classes
- Curriculum catalogue and institutional adoption
- Subject offerings and student subject selection
- Timetables and academic scheduling
- Assessment, examinations and results
- Attendance
- Fees, invoicing and payments
- Library
- Boarding
- Transport
- Discipline and student welfare
- Counselling
- Announcements and communication
- Reports and exports
- Audit logs
- Platform administration

## 7. Permission resolution

The proposed permission resolution sequence is:

1. Authenticate the user.
2. Verify the user's active status.
3. Verify the active institution and membership.
4. Verify campus access and selected campus where applicable.
5. Load the relevant default institutional role permissions.
6. Apply institution-specific role adjustments.
7. Apply custom-role permissions when the membership uses a custom role.
8. Apply membership-specific overrides.
9. Apply explicit-denial precedence.
10. Verify permission scope before allowing the operation.
11. Record sensitive actions in the audit trail.

An explicit DENY must override a GRANT regardless of which permission-assignment layer supplied it.

## 8. Important implementation safeguards

- Existing users and memberships must remain valid.
- Existing role enums must not be removed or renamed.
- Custom roles must be institution-owned.
- Platform and institutional permissions must remain separate.
- Campus-specific permission assignments must not bypass CampusAccess.
- Role and permission changes must record the actor, date, reason and before/after values.
- Sensitive records require additional access controls.
- Backend routes must enforce permissions; hiding buttons in the frontend is not security.
- New modules must use the permission engine rather than relying on legacy allowRoles checks.
- Existing legacy routes must be audited and migrated progressively.

## 9. Approval status

This document records the approved architectural direction.

The exact permission keys, default role-to-permission assignments, data model, validation rules and migration plan still require review and approval.

No Prisma schema changes or database migrations are authorised by this document alone.
