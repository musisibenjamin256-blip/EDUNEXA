# EDUNEXA DEFAULT ROLE MATRIX
## Version 2 Ã¢â‚¬â€ Proposed Role-to-Permission Mapping

Status: DRAFT Ã¢â‚¬â€ Pending review and approval
Product: EduNexa Global School Management
Permission source: EDUNEXA_CENTRAL_PERMISSION_CATALOGUE_V2.md

---

## 1. Purpose

This document defines the proposed default permission assignments for EduNexa institutional roles and platform roles.

It is a design specification only.

It does not authorise Prisma schema changes, database migrations, SQL execution, or application permission enforcement changes.

## 2. Governing principles

1. All permissions must exist in the centrally managed EduNexa permission catalogue.
2. Institutions may create custom roles using only centrally defined institutional permissions.
3. Institutions cannot create, rename, or invent permission keys.
4. Platform permissions are never assignable through institutional role administration.
5. Explicit DENY overrides every applicable GRANT.
6. No matching GRANT means access is denied.
7. Role permissions do not bypass institution membership, account status, CampusAccess, or scope restrictions.
8. Default role permissions must follow least privilege.
9. Sensitive operations require appropriate approval, separation of duties, and audit records.
10. Custom roles must not become a route to privilege escalation.

## 3. Institutional roles

The proposed matrix must cover:

- INSTITUTION_ADMIN
- DIRECTOR
- HEADTEACHER
- DEPUTY_HEADTEACHER
- DOS
- BURSAR
- SECRETARY
- TEACHER
- LIBRARIAN
- WARDEN
- REGISTRAR
- FINANCE_OFFICER
- HR_MANAGER
- CAMPUS_MANAGER
- DEPARTMENT_HEAD
- COUNSELLOR
- TRANSPORT_MANAGER
- LIBRARY_ASSISTANT
- STUDENT
- PARENT
- CUSTOM

Existing institution role identifiers must be preserved.

## 4. Platform roles

Platform roles are governed separately from institution roles.

The initial platform role set is:

- NONE
- PLATFORM_ADMIN
- PLATFORM_SUPPORT

Platform permissions must never be inherited from an institution role.

Platform support access must be time-limited, purpose-bound, approved where required, and fully audited.

## 5. Permission assignment structure

Each role-to-permission mapping must specify:

- Role
- Permission key
- Default effect
- Permitted scope
- Conditions
- Approval requirements
- Audit requirements
- Sensitive-data restrictions

Only permissions classified as institutional permissions may be assigned to institutional roles.

## 6. Scope restrictions

The role matrix must respect the approved scope catalogue:

- PLATFORM
- INSTITUTION
- CAMPUS
- DEPARTMENT
- CLASS
- ASSIGNED_RECORD
- OWN_OR_LINKED_RECORD

A role's scope must never expand the user's CampusAccess.

## 7. Sensitive operations

The following operations require additional safeguards:

- Financial approvals, refunds, reversals, and payroll approval.
- Marks correction, marks unlocking, results unlocking, and results publication.
- Staff access to sensitive HR records.
- Access to student medical, counselling, safeguarding, and discipline records.
- Bulk exports of student, staff, financial, or institutional records.
- Delegation and emergency access.
- Platform support access and institution impersonation.

No role should automatically receive unrestricted authority over all these operations.

## 8. Separation of duties

The detailed matrix must prevent a person from approving their own sensitive transactions or changes where separation of duties applies.

At minimum, review:

- Payment creation versus payment approval.
- Refund initiation versus refund approval.
- Payroll preparation versus payroll approval.
- Marks entry versus results approval or publication.
- Permission administration versus approval of one's own privilege escalation.
- Curriculum version preparation versus independent approval.

## 9. Student and parent restrictions

Student permissions must be restricted to the student's own verified account and records.

Parent permissions must be restricted to verified ParentStudent relationships and the relevant institution membership.

Neither role may obtain access by supplying another student's identifier.

## 10. Custom roles

Custom institutional roles:

- Use centrally defined institutional permission keys only.
- Cannot receive platform permissions.
- Must obey scope restrictions.
- Must obey DENY precedence.
- Must not bypass separation of duties.
- Must be auditable.
- Must not grant permissions beyond the authority of the institution's authorised role administrators.

## 11. Versioning and change control

Changes to default role mappings must be versioned and audited.

Existing assignments must not silently gain elevated privileges when defaults change.

The implementation design must specify how role-matrix updates affect existing memberships and custom roles.

## 12. Approval status

This document remains a proposal until the user reviews and approves:

1. The role responsibilities.
2. The default permission mappings.
3. Sensitive-operation restrictions.
4. Platform-role separation.
5. Custom-role administration rules.
6. Versioning and change-control rules.

No database or schema implementation is authorised by this document alone.

---

END OF DOCUMENT

## 13. PROPOSED LEADERSHIP ROLE MAPPINGS

Status: PROPOSED Ã¢â‚¬â€ Pending review and approval.

Only centrally defined institutional permission keys may be assigned. Unlisted permissions are denied by default.

### 13.1 INSTITUTION_ADMIN

Default scope: INSTITUTION, narrowed by CampusAccess.

GRANT:
- institution.dashboard.view
- institution.profile.view
- institution.profile.update
- institution.settings.view
- institution.settings.manage
- institution.branding.view
- institution.branding.manage
- institution.academic_calendar.view
- institution.academic_calendar.manage
- campuses.view
- campuses.create
- campuses.update
- campuses.manage_settings
- campuses.assign_members
- campuses.manage_access
- memberships.view
- memberships.invite
- memberships.create
- memberships.update
- memberships.suspend
- memberships.reactivate
- memberships.revoke
- memberships.assign_roles
- memberships.manage_campus_access
- institution_roles.view
- institution_roles.create
- institution_roles.update
- institution_roles.archive
- institution_roles.assign_permissions
- institution_permissions.view
- institution_permissions.manage_overrides
- institution_permissions.manage_membership_overrides
- institution_permissions.review_changes
- students.view
- students.create
- students.update
- students.archive
- students.restore
- students.transfer
- students.withdraw
- students.reinstate
- students.assign_class
- students.assign_campus
- students.manage_documents
- students.view_documents
- students.export
- students.import
- students.manage_status
- admissions.view
- admissions.create
- admissions.update
- admissions.manage_documents
- admissions.withdraw_application
- admissions.export
- parents.view
- parents.create
- parents.update
- parents.archive
- parents.link_students
- parents.unlink_students
- parents.verify_relationships
- parents.manage_contacts
- parents.export

Restrictions:
- No platform permissions may be assigned, inherited or delegated through an institutional role.
- Only centrally defined institutional permission keys may be assigned.
- The administrator's authority is limited by an explicit delegation ceiling.
- An administrator cannot assign, approve or activate permissions that exceed their delegation ceiling.
- An administrator cannot grant themselves additional permissions directly or indirectly through a custom role.
- An administrator cannot approve their own permission changes, privilege escalations or sensitive access requests.
- High-risk permission changes require independent approval by another authorised reviewer.
- The independent reviewer must have sufficient authority to approve the requested change.
- The administrator cannot use custom roles, membership overrides or permission overrides to bypass these restrictions.
- Campus access assignments cannot exceed the administrator's authorised campus-management authority.
- CampusAccess remains mandatory and cannot be bypassed by role assignments.
- Suspension, revocation or modification of another administrator's access must be authorised and audited.
- The institution must retain at least one appropriately authorised administrator, subject to its approved continuity policy.
- Student, parent and admission exports must respect authorised scope, data sensitivity and approved purpose.
- Bulk exports must record the requesting user, approving authority where required, purpose, scope and time.
- No default students.view_sensitive permission.
- No unrestricted access to medical, counselling, safeguarding or protected student records.
- All role creation, permission assignments, overrides, approvals, delegations and revocations must be auditable.
- Temporary delegation must have a defined scope, purpose, expiry and revocation process.
- No permission assignment may override account status, active membership, institution boundaries or CampusAccess.

### 13.2 DIRECTOR

Default scope: INSTITUTION, narrowed by CampusAccess.

GRANT:
- institution.dashboard.view
- institution.profile.view
- institution.settings.view
- institution.branding.view
- institution.academic_calendar.view
- campuses.view
- memberships.view
- institution_roles.view
- institution_permissions.view
- students.view
- admissions.view
- parents.view

Restrictions:
- Institutional oversight does not imply unrestricted operational control.
- No default role or permission administration.
- No default sensitive student-record access.
- No default bulk export authority.
- Sensitive approvals require separation of duties.

### 13.3 HEADTEACHER

Default scope: CAMPUS, narrowed by CampusAccess.

GRANT:
- institution.dashboard.view
- institution.academic_calendar.view
- campuses.view
- students.view
- students.create
- students.update
- students.archive
- students.restore
- students.transfer
- students.withdraw
- students.reinstate
- students.assign_class
- students.assign_campus
- students.manage_documents
- students.view_documents
- students.manage_status
- admissions.view
- admissions.create
- admissions.update
- admissions.review
- admissions.approve
- admissions.reject
- admissions.offer_admission
- admissions.confirm_enrolment
- admissions.withdraw_application
- admissions.manage_documents
- parents.view
- parents.create
- parents.update
- parents.link_students
- parents.unlink_students
- parents.verify_relationships
- parents.manage_contacts

Restrictions:
- Admission decisions must comply with the institution's approved admission policy, eligibility criteria, capacity limits, documentation requirements and applicable law.
- The Headteacher may review applications and exercise admission decision permissions only within the authority assigned by the institution's configured admission approval workflow.
- Where the workflow requires an independent approver, the Headteacher may not bypass that requirement or treat possession of an admission permission as a substitute for the required approval.
- A person must not approve or authorise their own decision where separation of duties or independent approval is required.
- Admission rejection, approval, offer issuance and enrolment confirmation must follow the configured sequence of authorised decisions and required checks.
- Admission offers and enrolment confirmations must not be issued before all required approvals and eligibility checks have been completed.
- Admission decisions must record the responsible actor, decision, timestamp, reason and applicable approval history.
- Admission permissions do not authorise bypassing institutional admission policy, required documents, eligibility checks, capacity controls or approval workflow rules.
- Student access is restricted to authorised campuses.
- Class operations require appropriate academic responsibility.
- No default students.view_sensitive permission.
- No default role or permission administration.
- No automatic finance, payroll or HR authority.
### 13.4 DEPUTY_HEADTEACHER

Default scope: CAMPUS, limited to delegated responsibilities.

GRANT:
- institution.dashboard.view
- institution.academic_calendar.view
- campuses.view
- students.view
- students.create
- students.update
- students.assign_class
- students.view_documents
- admissions.view
- admissions.create
- admissions.update
- admissions.review
- admissions.manage_documents
- parents.view
- parents.manage_contacts

Restrictions:
- No default final admissions approval or rejection.
- No default student transfer, withdrawal, reinstatement, archive or restore authority.
- No default institution settings or role administration.
- No default sensitive student-record access.
- Additional authority requires explicit delegation.

### 13.5 DOS

Default scope: CAMPUS, restricted to authorised academic responsibilities.

GRANT:
- institution.dashboard.view
- institution.academic_calendar.view
- campuses.view
- students.view
- students.update
- students.assign_class
- students.view_documents
- admissions.view
- admissions.review
- parents.view

Restrictions:
- Focuses on academic and student administration.
- No default final admissions approval or rejection.
- No default institution, campus, membership or role administration.
- No default sensitive student-record access.
- Class access requires current authorised responsibilities.
- No automatic finance, payroll or HR authority.

### 13.6 SHARED LEADERSHIP SECURITY RULES

1. Active membership and account status are mandatory.
2. CampusAccess remains a mandatory access boundary.
3. Explicit DENY overrides every applicable GRANT.
4. No matching GRANT means access is denied.
5. Sensitive records require separate permission and purpose checks.
6. Financial, payroll, examination and results approvals enforce separation of duties.
7. Permission changes must be audited.
8. Delegation must be scoped and time-limited.
9. Emergency access must be separately authorised, time-limited and audited.
10. A role title alone never establishes access to an individual record.

### 13.7 REVIEW STATUS

These five mappings are proposals pending user review and approval.

No Prisma schema changes, migrations, SQL execution or database changes are authorised by this section.

## 14. PROPOSED SPECIALIST FINANCIAL ROLE MAPPINGS

Status: DRAFT Ã¢â‚¬â€ Pending review and approval.
Permission source: EDUNEXA CENTRAL PERMISSION CATALOGUE V2.

### 14.1 BURSAR

Default scope: CAMPUS, narrowed by CampusAccess and assigned financial responsibilities.

GRANT:
- finance.dashboard.view
- fees.structure.view
- fees.invoices.view
- fees.invoices.create
- fees.invoices.update
- fees.payments.view
- fees.payments.record
- fees.balances.view
- fees.statements.generate
- fees.refunds.view
- fees.refunds.request
- finance.reconciliation.view
- finance.reports.view
- finance.budgets.view

Restrictions:
- Cannot approve invoices they created or modified.
- Cannot approve or execute their own refund requests.
- Cannot verify payments they personally recorded.
- No default authority to reverse payments or void invoices.
- Cannot independently approve financial transactions.
- Discounts and scholarships require separately delegated authority and institutional controls.
- Financial records and operations are restricted to authorised campuses and assigned responsibilities.
- Cannot automatically access payroll approval, payroll processing or procurement approval.
- Financial initiation, approval and execution must follow institutional separation-of-duties controls.

### 14.2 FINANCE_OFFICER

Default scope: INSTITUTION, narrowed by CampusAccess and assigned financial responsibilities.

GRANT:
- finance.dashboard.view
- fees.structure.view
- fees.invoices.view
- fees.payments.view
- fees.payments.verify
- fees.balances.view
- fees.refunds.view
- fees.refunds.approve
- fees.refunds.reject
- finance.transactions.approve
- finance.reconciliation.view
- finance.reconciliation.manage
- finance.reports.view
- finance.reports.export
- finance.periods.manage
- finance.budgets.view
- finance.budgets.manage

Restrictions:
- Cannot approve their own transactions or refund requests.
- Cannot approve payments they personally recorded or verified.
- Cannot execute refunds they approved.
- Refund execution requires separately authorised execution authority and completion of the required approval workflow.
- Cannot bypass financial limits, approval thresholds, institutional policy or audit requirements.
- Financial exports must be purpose-limited, appropriately scoped and audited.
- Cannot automatically receive payroll approval, payroll processing or procurement approval.
- Financial initiation, verification, approval and execution must follow institutional separation-of-duties controls.

### 14.3 SHARED FINANCIAL SECURITY RULES

- Financial permissions remain subject to active membership, account status, CampusAccess and applicable record scope.
- A user must not approve their own financial initiation where independent approval is required.
- Approval and execution are separate authorities; one does not automatically grant the other.
- Refund approval and refund execution must remain separately controlled.
- Payment recording and payment verification must support independent verification.
- Invoice creation or modification does not automatically authorise invoice approval or voiding.
- Financial approval thresholds and delegation limits must be enforced by the backend.
- Financial actions must record the responsible actor, timestamp, action, amount where applicable, reason and approval history.
- Financial reports and exports must respect institutional and campus boundaries.
- No role assignment may bypass explicit DENY, separation of duties or audit requirements.
- Payroll and procurement permissions remain unassigned by these two role mappings and require separate review.

### 14.4 REVIEW STATUS

BURSAR and FINANCE_OFFICER mappings are proposed and pending approval.
These mappings are documentation only and do not authorise database, schema, migration or application changes.

## 15. PROPOSED REGISTRAR AND HR_MANAGER ROLE MAPPINGS

### 15.1 REGISTRAR

Default scope: INSTITUTION.
Actual access is restricted by active InstitutionMembership, CampusAccess, assigned responsibilities and applicable record-level controls.

GRANT permissions (17):

- students.view
- students.create
- students.update
- students.assign_class
- students.assign_campus
- students.manage_documents
- students.view_documents
- students.manage_status
- students.export
- admissions.view
- admissions.create
- admissions.update
- admissions.review
- admissions.manage_documents
- admissions.withdraw_application
- admissions.confirm_enrolment
- admissions.export

Restrictions:
- Does not receive students.view_sensitive by default.
- Does not receive students.archive, students.restore, students.transfer, students.withdraw or students.reinstate by default.
- Does not receive students.import by default.
- Does not receive admissions.approve, admissions.reject or admissions.offer_admission by default.
- Application review and ordinary application editing do not grant admission approval authority.
- Enrolment confirmation must follow the configured admission approval and verification workflow.
- Student records and documents must remain within authorised campus and assigned responsibilities.
- Student and admission exports must be purpose-limited, appropriately scoped, justified and audited.
- Sensitive student information requires additional authorisation and enhanced controls.

### 15.2 HR_MANAGER

Default scope: INSTITUTION.
Actual access is restricted by active InstitutionMembership, CampusAccess, assigned responsibilities and applicable record-level controls.

GRANT permissions (18):

- staff.view
- staff.create
- staff.update
- staff.manage_documents
- hr.employment.view
- hr.employment.create
- hr.employment.update
- hr.contracts.view
- hr.contracts.manage
- hr.leave.view
- hr.leave.review
- hr.leave.manage
- departments.view
- departments.create
- departments.update
- departments.assign_staff
- staff.assign_departments
- staff.manage_assignments

Restrictions:
- Does not receive staff.view_sensitive by default.
- Does not receive staff.archive, staff.restore, staff.export, staff.import or staff.manage_status by default.
- Does not receive hr.employment.approve or hr.employment.terminate by default.
- Does not receive hr.leave.approve or hr.leave.apply by default.
- Does not receive hr.performance.view, hr.performance.create, hr.performance.update, hr.performance.review or hr.performance.approve by default.
- Employment administration does not automatically grant employment approval or termination authority.
- Leave review and leave management do not automatically grant leave approval authority.
- Staff records, contracts and employment documents must remain within authorised institutional, campus and assigned responsibilities.
- Sensitive personnel records require additional authorisation and enhanced controls.
- Does not automatically receive payroll, finance or procurement permissions.

### 15.3 SHARED REGISTRAR AND HR SECURITY RULES

- All permissions remain subject to active account status, active institutional membership, CampusAccess, applicable scope and record-level access controls.
- No matching grant means access is denied.
- Sensitive student and staff information requires enhanced authorisation and controls.
- Bulk exports require purpose limitation, appropriate scope, reason capture, applicable approval and audit logging.
- A user must not approve their own work where independent approval is required.
- Admission, enrolment, employment and leave actions must follow their configured institutional workflows.
- Review, creation or modification permissions do not automatically grant approval authority.
- Sensitive actions must record the responsible actor, timestamp, action, reason and relevant approval history.
- Neither role may bypass explicit DENY rules, separation of duties or institutional policy.
- Neither role may create arbitrary permission keys, self-elevate or exceed its authorised delegation.
- Payroll and other financial permissions remain separate and are not granted by these role mappings.

### 15.4 REVIEW STATUS

REGISTRAR and HR_MANAGER mappings have been approved for inclusion in the role-matrix draft.
These mappings are documentation only and do not authorise database, Prisma schema, migration, SQL or application changes.
Implementation requires separate review and explicit authorisation.
## 16. PROPOSED CAMPUS_MANAGER AND DEPARTMENT_HEAD ROLE MAPPINGS

### 16.1 CAMPUS_MANAGER

Default scope: CAMPUS.
Actual access is restricted by active InstitutionMembership, explicit CampusAccess and assigned campus responsibilities.

GRANT permissions (13):

- campuses.view
- campuses.update
- campuses.manage_settings
- campus_grade_levels.view
- classes.view
- timetables.view
- timetables.create
- timetables.update
- timetables.manage_rooms
- timetables.view_conflicts
- attendance.view
- attendance.view_analysis
- attendance.manage_sessions

Restrictions:
- Does not receive campuses.create or campuses.archive by default.
- Does not receive campuses.assign_members or campuses.manage_access by default.
- Does not receive institution-wide membership, account or role administration permissions.
- Does not receive institution-wide settings, branding or academic calendar management permissions.
- Does not automatically manage institutional curriculum adoption or protected official curriculum definitions.
- Does not receive marks approval, results approval, official results publication or financial approval permissions.
- Cannot access another campus without separately authorised CampusAccess.
- Campus operations must remain within the manager's explicitly assigned campus responsibilities.

### 16.2 DEPARTMENT_HEAD

Default scope: DEPARTMENT.
Actual access is restricted by active InstitutionMembership, CampusAccess, assigned department responsibilities and applicable class and subject assignments.

GRANT permissions (24):

- departments.view
- departments.update
- subjects.view
- subjects.assign_to_classes
- subjects.manage_offerings
- classes.view
- classes.manage_class_subjects
- timetables.view
- timetables.create
- timetables.update
- timetables.manage_teacher_assignments
- timetables.view_conflicts
- attendance.view
- attendance.review
- attendance.view_analysis
- assessments.view
- exams.view
- marks.view
- marks.review
- results.view
- results.analyse
- report_comments.view
- report_comments.create
- report_comments.update

Restrictions:
- Does not receive departments.create, departments.archive, departments.assign_staff or departments.remove_staff by default.
- Does not receive institution-wide academic structure or protected central curriculum catalogue administration permissions.
- Does not receive marks.approve, marks.lock or marks.unlock by default.
- Does not receive results.approve, results.publish, results.unpublish, results.correct, results.lock or results.unlock by default.
- Does not receive report_comments.approve or report_cards.publish by default.
- Cannot access unrelated departments' records.
- Academic access must remain restricted to authorised campuses, assigned departments, classes, subjects and assessment responsibilities.
- Does not automatically receive sensitive student, counselling, HR, payroll or financial permissions.
- Department leadership does not automatically grant institution-wide academic approval or publication authority.

### 16.3 SHARED CAMPUS AND DEPARTMENT SECURITY RULES

- All permissions remain subject to active account status, active institutional membership, CampusAccess, applicable scope and record-level access controls.
- Campus scope must not expand the user's explicit CampusAccess assignments.
- Department scope must not expand the user's assigned department, class or subject responsibilities.
- No matching grant means access is denied.
- Explicit DENY overrides GRANT.
- Academic and operational actions must follow configured institutional workflows.
- Official marks approval, results approval, publication and correction remain separately controlled.
- Sensitive operations must have appropriate authorisation and audit logging.
- Neither role may self-elevate, bypass separation of duties or create arbitrary permission keys.
- Neither role automatically receives institution-wide administration, financial approval or payroll authority.

### 16.4 REVIEW STATUS

CAMPUS_MANAGER and DEPARTMENT_HEAD mappings have been approved for inclusion in the role-matrix draft.
These mappings are documentation only and do not authorise database, Prisma schema, migration, SQL or application changes.
Implementation requires separate review and explicit authorisation.

## 17. PROPOSED LIBRARY_ASSISTANT AND LIBRARIAN ROLE MAPPINGS

### 17.1 LIBRARY_ASSISTANT

Default scope: CAMPUS.

Actual access is restricted by active InstitutionMembership, explicit CampusAccess, assigned campus responsibilities and authorised library records.

GRANT permissions:
- library.dashboard.view
- library.books.view
- library.loans.view
- library.loans.issue
- library.loans.return
- library.loans.renew

Restrictions:
- No library.books.create, library.books.update or library.books.archive.
- No library.catalogue.manage.
- No library.loans.manage beyond the separately granted routine circulation operations.
- No library.fines.view or library.fines.manage by default.
- No library.reports.view by default.
- No library administration, staff permission administration or institution-wide system administration.
- No access to another campus without separately authorised CampusAccess.
- Routine circulation actions must follow institutional borrowing, return and renewal policies.

### 17.2 LIBRARIAN

Default scope: CAMPUS.

Actual access is restricted by active InstitutionMembership, explicit CampusAccess, assigned campus responsibilities and authorised library records.

GRANT permissions:
- library.dashboard.view
- library.books.view
- library.books.create
- library.books.update
- library.books.archive
- library.catalogue.manage
- library.loans.view
- library.loans.issue
- library.loans.return
- library.loans.renew
- library.loans.manage
- library.fines.view
- library.fines.manage
- library.reports.view

Restrictions:
- No institution-wide access merely by virtue of the Librarian role.
- No access to another campus without separately authorised CampusAccess.
- No general accounting, financial approval, cash management, refund or payment execution authority.
- No student confidential records, HR, payroll or system administration by default.
- Fine creation, adjustment, waiver and other sensitive actions must follow institutional policy, applicable approval workflows and audit requirements.
- Library catalogue and circulation administration must remain within the authorised campus and library responsibilities.

### 17.3 SHARED LIBRARY SECURITY RULES

- Both roles require an active account and active institution membership.
- All access is subject to explicit CampusAccess and applicable scope and record-level restrictions.
- Campus scope cannot expand explicit CampusAccess.
- No matching grant means deny.
- Explicit DENY overrides GRANT.
- Library assistants cannot inherit librarian administration permissions merely through routine circulation duties.
- Librarians cannot inherit institution-wide financial or administrative permissions merely through library leadership responsibilities.
- Sensitive library operations must be appropriately authorised and audit logged.
- Neither role may self-elevate, bypass separation of duties or create arbitrary permission keys.

### 17.4 REVIEW STATUS

LIBRARY_ASSISTANT and LIBRARIAN mappings have been approved for inclusion in the role-matrix draft.

These mappings are documentation only and do not authorise database, Prisma schema, migration, SQL or application changes.

Implementation requires separate review and explicit authorisation.

## 18. PROPOSED TRANSPORT_ASSISTANT AND TRANSPORT_MANAGER ROLE MAPPINGS

### 18.1 TRANSPORT_ASSISTANT

Default scope: CAMPUS.

Actual access is restricted by active InstitutionMembership, explicit CampusAccess, assigned campus responsibilities and authorised transport records.

GRANT permissions:
- transport.dashboard.view
- transport.vehicles.view
- transport.routes.view
- transport.assignments.view
- transport.drivers.view

Restrictions:
- No transport.vehicles.manage, transport.routes.manage or transport.assignments.manage.
- No transport.drivers.manage.
- No transport.incidents.manage.
- No access to transport operations outside authorised campus responsibilities.
- No student confidential records, general financial authority, HR or payroll access by default.
- Routine transport activities must follow institutional safety and learner safeguarding policies.

### 18.2 TRANSPORT_MANAGER

Default scope: CAMPUS.

Actual access is restricted by active InstitutionMembership, explicit CampusAccess, assigned campus responsibilities and authorised transport records.

GRANT permissions:
- transport.dashboard.view
- transport.vehicles.view
- transport.vehicles.manage
- transport.routes.view
- transport.routes.manage
- transport.assignments.view
- transport.assignments.manage
- transport.drivers.view
- transport.drivers.manage
- transport.incidents.view
- transport.incidents.manage

Restrictions:
- No institution-wide authority merely by virtue of the Transport Manager role.
- No access to another campus without separately authorised CampusAccess.
- No payroll, salary, accounting or general financial approval authority.
- Driver management does not automatically grant access to all HR records.
- Student transport assignments must follow authorised student and guardian data-access rules.
- Vehicle and driver safety documentation must follow institutional policy.
- Transport incidents involving learners must follow applicable safeguarding and reporting procedures.

### 18.3 SHARED TRANSPORT SECURITY RULES

- Both roles require an active account and active institution membership.
- All access is subject to explicit CampusAccess, applicable scope and record-level restrictions.
- Campus scope cannot expand explicit CampusAccess.
- No matching grant means deny.
- Explicit DENY overrides GRANT.
- Transport assistants cannot inherit management permissions merely through routine operational duties.
- Transport managers cannot inherit institution-wide financial, payroll or HR authority through transport responsibilities.
- Sensitive transport operations must be appropriately authorised and audit logged.
- Neither role may self-elevate, bypass separation of duties or create arbitrary permission keys.

### 18.4 REVIEW STATUS

TRANSPORT_ASSISTANT and TRANSPORT_MANAGER mappings have been approved for inclusion in the role-matrix draft.

These mappings are documentation only and do not authorise database, Prisma schema, migration, SQL or application changes.

Implementation requires separate review and explicit authorisation.


## 19. PROPOSED PROCUREMENT_OFFICER AND STOREKEEPER ROLE MAPPINGS

### 19.1 PROCUREMENT_OFFICER

Default scope: CAMPUS

GRANT permissions:
- procurement.view
- procurement.create
- procurement.update
- procurement.submit
- procurement.review

DENY permissions:
- procurement.approve
- procurement.reject
- procurement.receive
- procurement.close

Responsibilities:
- Prepare and update procurement requests.
- Submit procurement requests for authorised decisions.
- Review procurement records within assigned authority.
- Support the institution's purchasing process.

Restrictions:
- Cannot approve or reject procurement decisions.
- Cannot independently receive goods into inventory through the procurement workflow.
- Cannot close procurement transactions.
- No payment processing, payroll or financial approval authority through this role.
- Cannot approve their own requests or bypass separation of duties.

### 19.2 STOREKEEPER

Default scope: CAMPUS

GRANT permissions:
- inventory.view
- inventory.receive
- inventory.issue
- inventory.transfer
- inventory.verify
- inventory.export

DENY permissions:
- inventory.create
- inventory.update
- inventory.archive
- inventory.adjust

Responsibilities:
- Record authorised physical stock receipts.
- Issue stock according to approved procedures.
- Record authorised inventory transfers.
- Verify stock and produce inventory reports.

Restrictions:
- Cannot independently adjust stock balances.
- Cannot create, update or archive inventory records through this role.
- Cannot approve procurement decisions or process payments.
- Stock adjustments require a separately authorised approval process.

### 19.3 SHARED PROCUREMENT AND INVENTORY SECURITY RULES

- Both roles require an active account and active institution membership.
- Both roles default to CAMPUS scope.
- All access remains subject to explicit CampusAccess, applicable scope and record-level restrictions.
- Campus scope cannot expand explicit CampusAccess.
- No matching grant means deny.
- Explicit DENY overrides GRANT.
- Procurement approval and rejection remain separate from routine procurement preparation.
- Physical inventory receipt uses inventory.receive; procurement.receive remains denied to both roles by default.
- Inventory adjustments require separate authorisation and appropriate audit logging.
- Neither role may self-elevate, bypass separation of duties or create arbitrary permission keys.
- Neither role receives general financial, payroll or institution-wide authority through this mapping.

### 19.4 REVIEW STATUS

PROCUREMENT_OFFICER and STOREKEEPER mappings have been approved for inclusion in the role-matrix draft.

These mappings are documentation only and do not authorise database, Prisma schema, migration, SQL or application changes.

Implementation requires separate review and explicit authorisation.

## 20. PROPOSED WARDEN AND STUDENT_WELFARE_OFFICER ROLE MAPPINGS

### 20.1 WARDEN

Default scope: CAMPUS

GRANT permissions:
- boarding.dashboard.view
- boarding.houses.view
- boarding.houses.manage
- boarding.rooms.view
- boarding.rooms.manage
- boarding.assignments.view
- boarding.assignments.create
- boarding.assignments.update
- boarding.assignments.end
- boarding.roll_calls.manage
- boarding.incidents.view
- boarding.incidents.manage

Responsibilities:
- Manage boarding houses and rooms within the assigned campus.
- Manage authorised learner accommodation assignments.
- Conduct and record boarding roll calls.
- Record and manage boarding incidents.
- Support learner safety and accommodation oversight.

Restrictions:
- No general student-record or unrestricted medical-record access.
- No access to confidential counselling records through this role.
- No general discipline, financial, payroll or HR authority.
- Boarding incidents involving safeguarding concerns must follow institutional safeguarding procedures.
- Cannot exceed assigned campus access.

### 20.2 STUDENT_WELFARE_OFFICER

Default scope: CAMPUS, restricted to assigned welfare responsibilities.

GRANT permissions:
- welfare.cases.view
- welfare.cases.create
- welfare.cases.update
- welfare.cases.assign
- welfare.cases.close

DENY permissions:
- welfare.records.view_sensitive
- welfare.records.manage_sensitive

Responsibilities:
- Register and manage student welfare cases.
- Coordinate authorised welfare interventions.
- Assign cases to appropriately authorised personnel.
- Record case progress and closure decisions.
- Coordinate referrals through approved institutional procedures.

Restrictions:
- Sensitive counselling and welfare records require separate, explicit authorisation.
- Access must be limited to assigned cases and legitimate need-to-know.
- Sensitive access must be enhanced-audited.
- No unrestricted medical, counselling or safeguarding access.
- No automatic discipline, finance, payroll or HR authority.

### 20.3 SHARED BOARDING AND STUDENT WELFARE SECURITY RULES

- Both roles require an active account and active institution membership.
- CampusAccess remains mandatory.
- Explicit DENY overrides GRANT.
- No matching GRANT means deny.
- Welfare case access must respect case assignment and record-level restrictions.
- Sensitive records must not become accessible merely because someone holds a leadership or welfare role.
- Sensitive access must be separately approved, justified, time-limited where appropriate and audited.
- Boarding incidents involving safeguarding concerns must follow applicable safeguarding and reporting procedures.
- Neither role may self-elevate, bypass separation of duties or create arbitrary permission keys.

### 20.4 REVIEW STATUS

WARDEN and STUDENT_WELFARE_OFFICER mappings have been approved for inclusion in the role-matrix draft.

These mappings are documentation only and do not authorise database, Prisma schema, migration, SQL or application changes.

Implementation requires separate review and explicit authorisation.

## 21. PROPOSED DISCIPLINE_OFFICER AND DISCIPLINE_MANAGER ROLE MAPPINGS

### 21.1 DISCIPLINE_OFFICER

- Default scope: CAMPUS

GRANT:
- discipline.view
- discipline.create
- discipline.update

DENY:
- discipline.review
- discipline.resolve
- discipline.close
- discipline.export

Restrictions:
- Access is limited to the authorised campus.
- Case handling is limited to assigned or otherwise explicitly authorised cases.
- The role does not grant authority over suspension, expulsion, finance, HR or academic results.
- Sensitive counselling and welfare records remain separately protected.
- Explicit DENY overrides GRANT; no matching grant means access is denied.

### 21.2 DISCIPLINE_MANAGER

- Default scope: CAMPUS

GRANT:
- discipline.view
- discipline.create
- discipline.update
- discipline.review
- discipline.resolve
- discipline.close

DENY:
- discipline.export

Restrictions:
- Access is limited to the authorised campus.
- Oversight is limited to cases within the manager's authorised campus responsibilities.
- The role does not grant authority over suspension, expulsion, finance, HR or academic results.
- Sensitive counselling and welfare records remain separately protected.
- Explicit DENY overrides GRANT; no matching grant means access is denied.

### 21.3 SHARED SECURITY SAFEGUARDS

- The user must have an active account and active institutional membership.
- CampusAccess is mandatory and remains a separate access boundary.
- Scope restrictions, case assignment and record-level checks must be enforced by the backend.
- Neither role grants access to sensitive counselling or welfare records solely by virtue of its role.
- Discipline exports require separate explicit authorisation.
- Neither role may create arbitrary permission keys, self-elevate or bypass approval controls.
- All discipline actions must be auditable.

### 21.4 REVIEW STATUS

- The proposed mappings are approved for inclusion in this draft role matrix.
- This is a documentation change only and does not authorise schema changes, migrations, database operations or application implementation.
- Implementation requires separate review and explicit authorisation.

## 22. PROPOSED COMMUNICATIONS_OFFICER AND COMMUNICATIONS_MANAGER ROLE MAPPINGS

### 22.1 COMMUNICATIONS_OFFICER

- Default scope: CAMPUS

GRANT:
- announcements.view
- announcements.create
- announcements.update
- announcements.submit
- communications.view
- communications.send
- communications.view_delivery_status

DENY:
- announcements.approve
- announcements.publish
- announcements.withdraw
- communications.manage_templates
- communications.manage_recipients
- communications.manage_channels

Restrictions:
- Access is limited to the authorised campus and approved communication responsibilities.
- Officers cannot approve or publish their own announcements.
- Recipient access must follow institutional privacy and access rules.
- Bulk messaging and sensitive communications require appropriate authorisation.
- All communication activity must be auditable.

### 22.2 COMMUNICATIONS_MANAGER

- Default scope: CAMPUS

GRANT:
- announcements.view
- announcements.create
- announcements.update
- announcements.submit
- announcements.approve
- announcements.publish
- announcements.withdraw
- communications.view
- communications.send
- communications.manage_templates
- communications.manage_recipients
- communications.view_delivery_status
- communications.manage_channels

Restrictions:
- Access is limited to the authorised campus and institutional communication responsibilities.
- Announcement approval and publication must follow institutional approval policies.
- Contact information and recipient lists remain subject to privacy and access controls.
- Bulk messaging and sensitive communications require appropriate authorisation.
- All communication activity must be auditable.
- All permissions not explicitly granted remain denied.

### 22.3 SHARED SECURITY SAFEGUARDS

- The user must have an active account and active institutional membership.
- CampusAccess is mandatory and remains a separate access boundary.
- Scope restrictions and recipient-level access checks must be enforced by the backend.
- Explicit DENY overrides GRANT; no matching grant means access is denied.
- Neither role automatically grants finance, HR, academic-result or platform administration permissions.
- Neither role may create arbitrary permission keys, self-elevate or bypass approval controls.

### 22.4 REVIEW STATUS

- The proposed mappings are approved for inclusion in this draft role matrix.
- This is a documentation change only and does not authorise schema changes, migrations, database operations or application implementation.
- Implementation requires separate review and explicit authorisation.

## 23. PROPOSED LEARNING_COORDINATOR AND LEARNING_ASSESSOR ROLE MAPPINGS

### 23.1 LEARNING_COORDINATOR

- Default scope: CAMPUS

GRANT:
- learning.assignments.view
- learning.assignments.create
- learning.assignments.update
- learning.assignments.publish
- learning.assignments.archive
- learning.resources.view
- learning.resources.create
- learning.resources.update
- learning.resources.publish
- learning.submissions.view

DENY:
- learning.submissions.submit
- learning.submissions.review
- learning.submissions.grade

Restrictions:
- Access is limited to the authorised campus and assigned learning coordination responsibilities.
- The role may coordinate learning activities and resources but does not automatically grant authority to grade learner submissions.
- Student submissions and records remain subject to their underlying access restrictions.
- All learning activity management must be auditable.

### 23.2 LEARNING_ASSESSOR

- Default scope: CLASS

GRANT:
- learning.assignments.view
- learning.submissions.view
- learning.submissions.review
- learning.submissions.grade
- learning.resources.view

DENY:
- learning.assignments.create
- learning.assignments.update
- learning.assignments.publish
- learning.assignments.archive
- learning.submissions.submit
- learning.resources.create
- learning.resources.update
- learning.resources.publish

Restrictions:
- Access is limited to explicitly assigned classes and authorised subjects.
- The assessor may review and grade only submissions within assigned teaching responsibilities.
- The role does not grant student submission authority.
- Grades and feedback must be auditable.
- Official examination administration and result publication require separate permissions.

### 23.3 SHARED SECURITY SAFEGUARDS

- The user must have an active account and active institutional membership.
- CampusAccess remains a separate mandatory access boundary.
- CLASS scope must be checked against explicitly assigned classes and authorised subjects.
- Backend enforcement must verify class, subject, learner and submission relationships.
- Explicit DENY overrides GRANT; no matching grant means access is denied.
- Neither role automatically grants unrestricted student-record access or examination administration.
- Neither role may create arbitrary permission keys, self-elevate or bypass approval controls.

### 23.4 REVIEW STATUS

- The proposed mappings are approved for inclusion in this draft role matrix.
- This is a documentation change only and does not authorise schema changes, migrations, database operations or application implementation.
- Implementation requires separate review and explicit authorisation.

## 24. PROPOSED REPORTS_OFFICER AND ANALYTICS_MANAGER ROLE MAPPINGS

### 24.1 REPORTS_OFFICER

- Default scope: CAMPUS

GRANT:
- reports.dashboard.view
- reports.students.view
- reports.staff.view
- reports.academics.view
- reports.attendance.view
- reports.operations.view
- reports.generate

DENY:
- reports.finance.view
- reports.export
- analytics.institution.view
- analytics.finance.view

Restrictions:
- Access is limited to the authorised campus and underlying record permissions.
- The role may generate authorised operational reports but cannot access restricted financial reports.
- Report generation must not bypass student, staff or other record-level access controls.
- Report access and generation must be auditable.

### 24.2 ANALYTICS_MANAGER

- Default scope: INSTITUTION

GRANT:
- reports.dashboard.view
- reports.students.view
- reports.staff.view
- reports.academics.view
- reports.attendance.view
- reports.finance.view
- reports.operations.view
- reports.generate
- reports.export
- analytics.dashboard.view
- analytics.institution.view
- analytics.campus.view
- analytics.academics.view
- analytics.finance.view

Restrictions:
- Access is limited to the authorised institution and its permitted campuses.
- Institution-wide analytics must not expose records outside the user's authorised institution.
- Financial analytics remain subject to underlying financial data permissions and sensitivity controls.
- Export operations must enforce scope, data sensitivity and audit requirements.
- The role does not automatically grant permission to modify source records.

### 24.3 SHARED SECURITY SAFEGUARDS

- The user must have an active account and active institutional membership.
- CampusAccess remains a separate mandatory access boundary.
- Report permissions must never bypass underlying access restrictions of records being reported.
- Sensitive student, staff and financial records require their own authorisation checks.
- Institution-wide analytics must not be granted to campus-only users.
- Explicit DENY overrides GRANT; no matching grant means access is denied.
- Report generation and export operations must be auditable.
- Neither role may create arbitrary permission keys, self-elevate or bypass approval controls.

### 24.4 REVIEW STATUS

- The proposed mappings are approved for inclusion in this draft role matrix.
- This is a documentation change only and does not authorise schema changes, migrations, database operations or application implementation.
- Implementation requires separate review and explicit authorisation.

## 25. PROPOSED DOCUMENTS_OFFICER AND RECORDS_OFFICER ROLE MAPPINGS

### 25.1 DOCUMENTS_OFFICER

- Default scope: CAMPUS

GRANT:
- documents.view
- documents.upload
- documents.update
- documents.download
- documents.verify

DENY:
- documents.archive
- documents.share
- records.export

Restrictions:
- Access is limited to the authorised campus and underlying document permissions.
- Sensitive documents require additional authorisation checks.
- Downloading must not bypass document confidentiality restrictions.
- Document uploads, updates and verification must be auditable.

### 25.2 RECORDS_OFFICER

- Default scope: CAMPUS

GRANT:
- records.view
- records.create
- records.update
- records.archive
- records.restore

DENY:
- records.export
- documents.share
- documents.archive

Restrictions:
- Access is limited to authorised institutional records within the assigned campus.
- The role does not automatically grant unrestricted access to student, staff, financial or safeguarding records.
- Archiving and restoration must follow applicable record-retention rules and be auditable.
- Sensitive records require additional authorisation checks.

### 25.3 SHARED SECURITY SAFEGUARDS

- The user must have an active account and active institutional membership.
- CampusAccess remains a separate mandatory access boundary.
- Sensitive documents require additional access checks.
- Downloading, sharing and exporting must enforce confidentiality, scope and record-level restrictions.
- Archiving and restoration operations must be auditable.
- Explicit DENY overrides GRANT; no matching grant means access is denied.
- Neither role may create arbitrary permission keys, self-elevate or bypass approval controls.

### 25.4 REVIEW STATUS

- The proposed mappings are approved for inclusion in this draft role matrix.
- This is a documentation change only and does not authorise schema changes, migrations, database operations or application implementation.
- Implementation requires separate review and explicit authorisation.

## 26. PROPOSED SETTINGS_OFFICER, SECURITY_ADMINISTRATOR AND INTEGRATION_ADMINISTRATOR ROLE MAPPINGS

### 26.1 SETTINGS_OFFICER

- Default scope: INSTITUTION

GRANT:
- settings.view
- settings.academics.manage
- settings.notifications.manage

DENY:
- settings.manage
- settings.finance.manage
- settings.security.manage
- integrations.manage
- api_access.manage

Restrictions:
- The role may manage authorised academic and notification settings within the institution.
- General unrestricted settings administration remains separately controlled.
- Finance and security settings require separate authorisation.
- All settings changes must be auditable.

### 26.2 SECURITY_ADMINISTRATOR

- Default scope: INSTITUTION

GRANT:
- settings.view
- settings.security.view
- settings.security.manage

DENY:
- settings.finance.manage
- integrations.manage
- integrations.configure
- integrations.revoke
- api_access.manage

Restrictions:
- Security configuration access is limited to the authorised institution.
- Security changes must be auditable.
- This role does not automatically grant integration administration or financial settings authority.
- Security credentials and sensitive configuration values must be protected.

### 26.3 INTEGRATION_ADMINISTRATOR

- Default scope: INSTITUTION

GRANT:
- integrations.view
- integrations.manage
- integrations.configure
- integrations.revoke
- api_access.view
- api_access.manage

DENY:
- settings.security.manage
- settings.finance.manage

Restrictions:
- Integration and API administration is limited to the authorised institution.
- Integration credentials and API secrets must not be exposed in ordinary reports or logs.
- Integration configuration and revocation must be auditable.
- API access must be appropriately authenticated, institution-bound and revocable.
- This role does not automatically grant security settings or financial settings authority.

### 26.4 SHARED SECURITY SAFEGUARDS

- The user must have an active account and active institutional membership.
- Institution scope must never permit cross-tenant access.
- CampusAccess and other applicable access boundaries remain mandatory.
- Settings changes must record the actor, affected institution and relevant before-and-after values where applicable.
- Academic, finance, security and integration administration remain separately controlled.
- Security-sensitive credentials and secrets must be protected.
- Explicit DENY overrides GRANT; no matching grant means access is denied.
- The broad settings.manage permission remains excluded from these three roles and reserved for separately governed administration.
- No role may create arbitrary permission keys, self-elevate or bypass approval controls.

### 26.5 REVIEW STATUS

- The three proposed role mappings are approved for inclusion in this draft role matrix.
- This is a documentation change only and does not authorise schema changes, migrations, database operations or application implementation.
- Implementation requires separate review and explicit authorisation.

## 27. PROPOSED AUDIT, SECURITY, ACCESS GOVERNANCE, EMERGENCY ACCESS AND DATA PRIVACY ROLE MAPPINGS

### 27.1 AUDIT_COMPLIANCE_OFFICER

- Default scope: INSTITUTION

GRANT:
- audit.view
- audit.export
- permissions.audit.view
- permissions.audit.export

DENY:
- security.incidents.manage
- security.sessions.revoke
- permissions.delegations.create
- permissions.delegations.revoke
- permissions.emergency.approve
- permissions.emergency.revoke

Restrictions:
- May review and export authorised institutional audit evidence.
- Audit access must not permit unauthorised alteration or deletion of audit records.
- Sensitive exports must be logged and appropriately restricted.
- Audit access does not grant operational security or privilege-administration authority.

### 27.2 SECURITY_OPERATIONS_ADMINISTRATOR

- Default scope: INSTITUTION

GRANT:
- security.events.view
- security.events.review
- security.incidents.manage
- security.sessions.view
- security.sessions.revoke

DENY:
- permissions.delegations.create
- permissions.delegations.revoke
- permissions.emergency.approve
- permissions.emergency.revoke
- privacy.data_export.approve
- privacy.retention.manage

Restrictions:
- May investigate security events and manage authorised security incidents.
- Session revocation must be justified and auditable.
- Security operations must remain institution-bound.
- This role does not automatically grant privacy governance or permission delegation authority.

### 27.3 ACCESS_GOVERNANCE_ADMINISTRATOR

- Default scope: INSTITUTION

GRANT:
- permissions.audit.view
- permissions.delegations.view
- permissions.delegations.create
- permissions.delegations.revoke

DENY:
- permissions.emergency.approve
- permissions.emergency.revoke
- permissions.emergency.review
- security.incidents.manage
- privacy.data_export.approve

Restrictions:
- May create and revoke only authorised, policy-compliant permission delegations.
- Delegations must have defined permissions, scope, duration and revocation conditions.
- A delegation must never exceed the delegator's authorised delegation ceiling.
- No self-elevation or approval bypass is permitted.
- Emergency access approval remains independently controlled.

### 27.4 EMERGENCY_ACCESS_APPROVER

- Default scope: INSTITUTION

GRANT:
- permissions.emergency.approve
- permissions.emergency.revoke
- permissions.emergency.review

DENY:
- permissions.emergency.request
- permissions.delegations.create
- permissions.delegations.revoke

Restrictions:
- Emergency access requests require documented justification.
- No person may approve their own emergency access request.
- Approval must be independent and limited in scope and duration.
- Emergency access must be logged, reviewed and revoked when no longer justified.
- Emergency access must not bypass institution boundaries or other mandatory security controls.

### 27.5 DATA_PRIVACY_OFFICER

- Default scope: INSTITUTION

GRANT:
- privacy.requests.view
- privacy.requests.manage
- privacy.data_access.review
- privacy.data_export.approve
- privacy.retention.manage
- privacy.consent.view
- privacy.consent.manage

DENY:
- security.sessions.revoke
- permissions.delegations.create
- permissions.emergency.approve
- permissions.emergency.revoke

Restrictions:
- Privacy operations must comply with applicable law and institutional policy.
- Data access reviews must verify the requester, purpose and lawful authority.
- Data exports require appropriate review, approval, scope limits and audit records.
- Retention and consent changes must be documented and auditable.
- Privacy authority does not grant unrestricted access to all personal records.

### 27.6 SHARED SECURITY AND GOVERNANCE SAFEGUARDS

- Every role requires an active account and active institutional membership.
- Institution scope must never permit cross-tenant access.
- CampusAccess and all other applicable access boundaries remain mandatory.
- Explicit DENY overrides GRANT; no matching grant means access is denied.
- Audit records must be protected against unauthorised alteration and deletion.
- Security investigations and incident actions must be auditable.
- Permission delegations must remain within the delegator's authorised delegation ceiling.
- Emergency access requires independent approval, documented justification, restricted scope, limited duration and subsequent review.
- No individual may approve their own emergency access request.
- Privacy operations must follow applicable law and institutional policy.
- Sensitive data exports require appropriate approval, logging and export limits.
- No arbitrary permission creation, self-elevation or approval bypass is permitted.

### 27.7 REVIEW STATUS

- The five proposed role mappings are approved for inclusion in this draft role matrix.
- This is a documentation change only.
- No Prisma schema changes, database operations, SQL execution, migrations or application implementation are authorised by this section.
- Implementation requires separate review and explicit authorisation.

## 28. PROPOSED STUDENT AND PARENT PORTAL ROLE MAPPINGS

### 28.1 STUDENT_PORTAL_USER

- Default scope: OWN_OR_LINKED_RECORD

GRANT:
- portal.student.dashboard.view
- portal.student.profile.view
- portal.student.academics.view
- portal.student.attendance.view
- portal.student.fees.view
- portal.student.assignments.view
- portal.student.assignments.submit

DENY:
- portal.parent.dashboard.view
- portal.parent.children.view
- portal.parent.children.academics.view
- portal.parent.children.attendance.view
- portal.parent.children.fees.view
- portal.parent.communications.view
- portal.parent.subject_selection.submit

Restrictions:
- The student may access only their own verified student account and records.
- Assignment submissions must be linked to assignments available to that student.
- Students cannot change official marks, attendance, fee balances or other protected institutional records.
- Student access must respect account status, enrolment status and institutional policy.

### 28.2 PARENT_PORTAL_USER

- Default scope: OWN_OR_LINKED_RECORD

GRANT:
- portal.parent.dashboard.view
- portal.parent.children.view
- portal.parent.children.academics.view
- portal.parent.children.attendance.view
- portal.parent.children.fees.view
- portal.parent.communications.view
- portal.parent.subject_selection.submit

DENY:
- portal.student.dashboard.view
- portal.student.profile.view
- portal.student.academics.view
- portal.student.attendance.view
- portal.student.fees.view
- portal.student.assignments.view
- portal.student.assignments.submit

Restrictions:
- Parents may access only children with a verified, active parent-student relationship.
- Access must be checked separately for every child and every requested record.
- A parent linked to multiple children may view only those children's authorised records.
- Subject selections must be submitted only for verified linked children and within the applicable selection period and institutional rules.
- Parents cannot alter official academic results, attendance, financial balances or student records.

### 28.3 SHARED PORTAL SECURITY SAFEGUARDS

- Both roles require an active user account and applicable institutional membership.
- OWN_OR_LINKED_RECORD scope is mandatory.
- Server-side ownership and parent-student relationship verification must occur on every applicable request.
- Institution and campus boundaries remain mandatory.
- Access must never be granted solely because a client supplies a student ID, URL parameter or selected child identifier.
- Revoked or inactive parent-student relationships must immediately remove the corresponding access.
- Sensitive records remain subject to additional privacy restrictions.
- Assignment submissions and subject-selection submissions must be validated against the relevant student, child relationship, academic year and institutional rules.
- All portal access and submissions must be auditable.
- No self-elevation, arbitrary permission creation or bypass of institutional approval rules is permitted.

### 28.4 REVIEW STATUS

- The two proposed portal role mappings are approved for inclusion in this draft role matrix.
- This is a documentation change only.
- No Prisma schema changes, database operations, SQL execution, migrations or application implementation are authorised by this section.
- Implementation requires separate review and explicit authorisation.

## 29. PROPOSED AI AND INTELLIGENT SERVICES ROLE MAPPINGS

### 29.1 AI_ASSISTANCE_USER

- Default scope: OWN_OR_LINKED_RECORD

GRANT:
- ai.features.view
- ai.assistance.use

DENY:
- ai.features.manage
- ai.analytics.use
- ai.recommendations.view
- ai.recommendations.approve
- ai.automations.view
- ai.automations.manage
- ai.automations.approve
- ai.audit.view

Restrictions:
- AI assistance may only use information the user is independently authorised to access.
- AI-generated content does not become an official institutional decision without the required human review.
- Sensitive information must follow applicable privacy and processing rules.

### 29.2 AI_ANALYTICS_USER

- Default scope: CAMPUS

GRANT:
- ai.features.view
- ai.analytics.use

DENY:
- ai.features.manage
- ai.assistance.use
- ai.recommendations.view
- ai.recommendations.approve
- ai.automations.view
- ai.automations.manage
- ai.automations.approve
- ai.audit.view

Restrictions:
- Analytics must respect campus boundaries and the user's underlying data permissions.
- Aggregated or anonymised results must not be used to reconstruct unauthorised personal records.
- Sensitive analytics require additional privacy controls.

### 29.3 AI_FEATURES_ADMINISTRATOR

- Default scope: INSTITUTION

GRANT:
- ai.features.view
- ai.features.manage

DENY:
- ai.assistance.use
- ai.analytics.use
- ai.recommendations.view
- ai.recommendations.approve
- ai.automations.view
- ai.automations.manage
- ai.automations.approve
- ai.audit.view

Restrictions:
- Feature configuration must remain within centrally approved platform capabilities.
- Configuration changes must be audited.
- This role cannot approve recommendations or automations merely because it manages AI features.

### 29.4 AI_RECOMMENDATION_APPROVER

- Default scope: INSTITUTION

GRANT:
- ai.features.view
- ai.recommendations.view
- ai.recommendations.approve

DENY:
- ai.features.manage
- ai.assistance.use
- ai.analytics.use
- ai.automations.view
- ai.automations.manage
- ai.automations.approve
- ai.audit.view

Restrictions:
- Recommendations must be reviewed before approval.
- The approver must not approve their own recommendation.
- Approval does not bypass institutional policies, statutory requirements or existing approval workflows.
- High-impact recommendations require appropriate human oversight.

### 29.5 AI_AUTOMATION_MANAGER

- Default scope: INSTITUTION

GRANT:
- ai.features.view
- ai.automations.view
- ai.automations.manage

DENY:
- ai.features.manage
- ai.assistance.use
- ai.analytics.use
- ai.recommendations.view
- ai.recommendations.approve
- ai.automations.approve
- ai.audit.view

Restrictions:
- Automation creation and modification must be audited.
- Managed automations must remain within the manager's authorised institutional scope.
- Creating or modifying an automation does not authorise its independent activation where approval is required.
- Destructive, financial, sensitive or high-impact automations require appropriate safeguards and approval.

### 29.6 AI_AUTOMATION_APPROVER

- Default scope: INSTITUTION

GRANT:
- ai.features.view
- ai.automations.view
- ai.automations.approve

DENY:
- ai.features.manage
- ai.assistance.use
- ai.analytics.use
- ai.recommendations.view
- ai.recommendations.approve
- ai.automations.manage
- ai.audit.view

Restrictions:
- Approval must be independent of automation creation or modification.
- An approver must not approve an automation they created or materially modified.
- Approval must include sufficient information about purpose, scope, risks and expected effects.
- Approval does not remove ongoing monitoring or audit requirements.

### 29.7 AI_AUDITOR

- Default scope: INSTITUTION

GRANT:
- ai.audit.view

DENY:
- ai.features.view
- ai.features.manage
- ai.assistance.use
- ai.analytics.use
- ai.recommendations.view
- ai.recommendations.approve
- ai.automations.view
- ai.automations.manage
- ai.automations.approve

Restrictions:
- Audit access is read-only.
- Auditors must not alter AI configurations, recommendations, approvals or automation execution records.
- Audit access must itself be logged and subject to privacy restrictions.
- Access to sensitive audit evidence must follow applicable need-to-know rules.

### 29.8 SHARED AI SECURITY, PRIVACY AND GOVERNANCE SAFEGUARDS

- AI capabilities must never independently override effective access permissions.
- AI must not expose records beyond the requesting user's effective permissions.
- Institution, campus, department, class, assignment and record-level boundaries must be enforced wherever applicable.
- AI processing must respect ownership, verified relationships and assigned-record restrictions.
- Sensitive student, staff, financial, counselling and welfare information must follow separate privacy and processing rules.
- AI-generated recommendations must not automatically become official institutional decisions.
- High-impact automations require independent approval before activation.
- Recommendation and automation approval must enforce separation of duties.
- Users must not approve their own recommendations or automations.
- AI usage, configuration changes, recommendations, approvals and automation executions must be auditable.
- AI administrators must not create arbitrary permission keys, self-elevate or bypass approval workflows.
- Platform-level AI governance remains separate from institutional AI administration.
- All AI permissions remain subject to account status, institutional membership and applicable access boundaries.

### 29.9 REVIEW STATUS

- Seven proposed AI role mappings are approved for inclusion in this draft role matrix.
- The mappings use only the centrally defined AI permission keys.
- This is a documentation change only.
- No Prisma schema changes, database operations, SQL execution, migrations or application implementation are authorised by this section.
- Implementation requires separate review and explicit authorisation.

## 30. SENSITIVE PERMISSION CLASSIFICATION AND ENHANCED SECURITY CONTROLS

### 30.1 CLASSIFICATION PRINCIPLES

- Sensitive permissions must be classified according to the confidentiality, integrity, financial, operational, legal and safety impact of their use.
- Classification applies to the permission and the protected operation, not merely to the user's job title.
- Sensitive permissions require enhanced controls proportionate to their risk.
- A user's role or seniority does not remove mandatory security controls.
- Sensitive permission classification is centrally governed by EduNexa.
- Institutions may apply stricter controls but may not weaken centrally mandated protections.
- Classification must not automatically grant access or expand an existing permission scope.

### 30.2 SENSITIVE PERMISSION GROUPS

The following groups require enhanced controls:

1. Platform impersonation and tenant support access.
2. Platform security and permission catalogue management.
3. Institution role and permission administration.
4. Sensitive student records.
5. Counselling and welfare records.
6. Staff employment and payroll records.
7. Financial refunds and transaction approvals.
8. Marks correction, locking and unlocking.
9. Official results publication and correction.
10. Emergency access.
11. Bulk data exports.
12. Privacy and data governance operations.

Restrictions:
- Every permission within these groups must receive an appropriate sensitivity classification.
- Classification must consider the actual operation, affected records and possible consequences of misuse.
- Platform-level sensitive permissions remain separate from institutional permissions.
- Sensitive access must never be inferred from an unrelated role or permission.

### 30.3 ENHANCED CONTROL REQUIREMENTS

Depending on the classification and risk of an operation, applicable controls include:

- Independent approval by an authorised person.
- Separation of duties between requester, executor and approver.
- Mandatory reason capture before sensitive operations.
- Short-lived authorisation for temporary or elevated access.
- Strong audit logging of access, changes, approvals and outcomes.
- Additional authentication for high-risk operations.
- Restricted scope limited to the minimum necessary records and actions.
- Export limits and appropriate data-loss prevention controls.
- Periodic review of sensitive permissions and their assigned users.

Restrictions:
- Controls must be enforced server-side.
- Client-side checks alone are insufficient.
- A permission grant does not bypass mandatory approval or authentication requirements.
- Failed and denied sensitive operations should be logged where appropriate.
- Audit records must preserve the actor, institution, action, target, time, reason and approval context where applicable.

### 30.4 SCOPE AND RECORD PROTECTION

- Sensitive permissions must use only explicitly approved scopes.
- Platform permissions must remain within PLATFORM scope.
- Institutional permissions must respect institution and campus boundaries.
- Department, class, assigned-record and own-or-linked-record restrictions must be enforced wherever applicable.
- Ownership, parent-student relationships and staff-record relationships must be independently verified.
- A broad institutional role must not automatically expose every sensitive record.
- Access must follow least privilege and need-to-know principles.
- Sensitive data returned through reports, analytics, AI services or exports remains subject to the same underlying access restrictions.

### 30.5 BULK EXPORT AND DATA DISCLOSURE CONTROLS

- Bulk exports of sensitive or personal information require appropriate authorisation.
- Export permissions must be distinct from ordinary view permissions.
- High-risk exports may require independent approval and additional authentication.
- Export requests must capture purpose, requester, scope and intended use.
- Export limits must be configurable within centrally approved security boundaries.
- Export activity must be auditable.
- Unauthorised disclosure, excessive extraction and attempts to bypass export restrictions are prohibited.
- Exported information remains subject to applicable privacy, retention and confidentiality requirements.

### 30.6 EMERGENCY AND TEMPORARY ACCESS

- Emergency access must be exceptional, justified and limited to a genuine operational or safety need.
- Emergency access requires an appropriate reason and a defined scope.
- Emergency authorisation must be short-lived and automatically expire.
- Independent approval and subsequent review must apply according to the risk and urgency of the situation.
- Emergency access must be fully auditable.
- Emergency access must not create permanent role assignments or unrestricted privileges.
- A person must not approve their own emergency access request.
- Emergency access must not bypass institution isolation, platform boundaries or mandatory legal restrictions.

### 30.7 SEPARATION OF DUTIES AND APPROVAL INTEGRITY

- Requesting, approving and executing sensitive operations must be separated where required by risk classification.
- Users must not approve their own sensitive transactions, privilege changes or access requests.
- Financial refunds and transaction approvals require appropriate independent controls.
- Marks correction, locking, unlocking and official results publication require appropriate academic approval and audit controls.
- Role and permission administration must respect delegation limits and prohibit self-elevation.
- Emergency access approvals must remain separate from the requester's own authority.
- Approval records must be linked to the operation they authorise.
- Changes to approved operations must trigger renewed review where material.

### 30.8 CENTRAL GOVERNANCE AND PERIODIC REVIEW

- EduNexa centrally maintains sensitive permission classifications and mandatory control requirements.
- Every sensitive permission must have a documented classification and applicable control profile.
- Classification changes must be reviewed, approved and versioned.
- Institutions may adopt stricter controls within the centrally approved framework.
- Institutions may not invent permission keys or weaken protected controls.
- Sensitive permission assignments must be reviewed periodically.
- Inactive accounts, expired memberships and revoked access must immediately lose the corresponding effective access.
- Audit and privacy governance must remain independently reviewable.
- This framework must be reviewed as new modules, sensitive operations and regulatory requirements are introduced.

### 30.9 REVIEW STATUS

- The 12 sensitive permission groups and their enhanced control framework are approved for inclusion in this draft role matrix.
- This section establishes security classification and control requirements; it does not create new permission keys or grant access.
- The controls applicable to each permission must be formally mapped in the central permission catalogue.
- This is a documentation change only.
- No Prisma schema changes, database operations, SQL execution, migrations or application implementation are authorised by this section.
- Implementation requires separate review and explicit authorisation.

## 31. PERMISSION KEY AND SCOPE GOVERNANCE

### 31.1 FORMAL PERMISSION CATALOGUE RECORDS

Every centrally defined permission must eventually have a formal catalogue record containing all of the following metadata:

1. Key.
2. Display name.
3. Description.
4. Module.
5. Security domain.
6. Allowed scopes.
7. Sensitivity classification.
8. Whether approval is required.
9. Whether separation of duties applies.
10. Whether export is allowed.
11. Whether delegation is allowed.
12. Whether emergency access is permitted.
13. Active or retired status.

Governance requirements:
- Permission records must use consistent, documented metadata.
- Permission keys must be unique and centrally controlled.
- Metadata must accurately describe the permission's purpose and security restrictions.
- Missing or incomplete security metadata must not be treated as permission to grant unrestricted access.
- Permission records must be reviewable and auditable.

### 31.2 CENTRAL PERMISSION KEY GOVERNANCE

- EduNexa centrally owns and governs the official permission catalogue.
- Only centrally reviewed and approved permission keys may be used by the permission engine.
- Institutions may create custom roles using eligible, centrally defined permission keys.
- Institutions must not create arbitrary permission keys or redefine the meaning of existing keys.
- A custom role must not alter a permission's security domain, allowed scopes, sensitivity classification or mandatory controls.
- New permission keys must undergo central review and documentation before use.
- Retired permission keys must not be assigned to new roles.
- Existing assignments involving retired keys must be reviewed and handled through an approved transition process.
- Permission key changes must preserve auditability and historical meaning.

### 31.3 SCOPE GOVERNANCE PRINCIPLES

EduNexa recognises these seven permission scopes:

- PLATFORM.
- INSTITUTION.
- CAMPUS.
- DEPARTMENT.
- CLASS.
- ASSIGNED_RECORD.
- OWN_OR_LINKED_RECORD.

Rules:
- A permission must receive only explicitly approved scopes.
- A permission key must never automatically inherit every available scope.
- Allowed scopes must be documented in its central catalogue record.
- The scope of a role assignment must be compatible with the permission's approved scopes.
- Scope must be enforced on the server for every protected operation.
- A role assignment must not expand the user's authorised institution, campus or record access.
- Where a scope is not explicitly permitted, access must be denied.

### 31.4 PLATFORM PERMISSION RESTRICTIONS

- Platform permissions use PLATFORM scope only.
- Platform permissions are separate from institutional permissions.
- Platform permissions must not be granted through institution roles or institution custom roles.
- Institutional administrators must not create, assign or modify platform permissions.
- Platform permission holders must operate only within their centrally authorised platform responsibilities.
- Platform access must not automatically grant access to the contents of every institution.
- Tenant support, impersonation and other sensitive platform operations remain subject to their enhanced controls and audit requirements.
- Platform permissions must never be used to bypass institutional data boundaries or mandatory access controls.

### 31.5 INSTITUTIONAL PERMISSION SCOPES

Institutional permissions may use only approved institutional scopes:

- INSTITUTION.
- CAMPUS.
- DEPARTMENT.
- CLASS.
- ASSIGNED_RECORD.
- OWN_OR_LINKED_RECORD.

Rules:
- Each institutional permission must specify which of these scopes it supports.
- INSTITUTION scope remains limited to the relevant institution.
- CAMPUS scope must respect the user's separately authorised CampusAccess.
- DEPARTMENT and CLASS scopes must verify the relevant institutional structure and membership.
- ASSIGNED_RECORD scope must verify the user's current authorised assignment.
- OWN_OR_LINKED_RECORD scope must verify ownership or an authorised relationship.
- Institutional scope must never be interpreted as PLATFORM scope.
- Multiple campuses or institutions must not be included unless separately authorised.

### 31.6 RELATIONSHIP AND ASSIGNMENT VERIFICATION

- ASSIGNED_RECORD access requires verification of a valid, current assignment.
- OWN_OR_LINKED_RECORD access requires verification of a valid, current ownership or relationship.
- Parent access requires verification of the active parent-student relationship.
- Student access requires verification that the record belongs to that student.
- Staff access to assigned classes, subjects or records requires verification of the relevant assignment.
- Relationship and assignment checks must be performed server-side on every relevant protected request.
- Client-supplied record identifiers must never be trusted as proof of ownership, assignment or relationship.
- Revoked, expired or invalid relationships must immediately stop authorising access.
- A permission grant alone is insufficient where the required relationship or assignment cannot be verified.

### 31.7 PERMISSION LIFECYCLE AND CHANGE GOVERNANCE

- Permission creation, activation, retirement and material metadata changes require central governance.
- Changes to allowed scopes must undergo security review.
- Changes to sensitivity classification, approval requirements, separation of duties, export eligibility or delegation eligibility must undergo appropriate review.
- Permission catalogue changes must be versioned and auditable.
- Historical records must retain enough information to explain which permission definition applied at the time of an action.
- Role mappings must be reviewed when permission definitions or scopes change.
- Changes must not silently expand existing users' effective access.
- Retired permissions must follow a documented migration or removal process.
- Institutions may adopt stricter local restrictions but may not weaken centrally mandated safeguards.

### 31.8 REVIEW STATUS

- The permission key and scope governance requirements are approved for inclusion in this default role matrix.
- The 13-field permission catalogue record is a required governance standard.
- The seven recognised scopes remain distinct and must not be treated as interchangeable.
- Platform permissions remain separate from institutional permissions.
- Institution custom roles may use eligible centrally defined permission keys only.
- This section is a documentation change only.
- It does not create permission records, assign permissions or implement access-control logic.
- No Prisma schema changes, database operations, SQL execution, migrations or application implementation are authorised by this section.
- Implementation requires separate review and explicit authorisation.


## 32. EXCLUSIONS AND FUTURE EXPANSION

### 32.1 CATALOGUE AND IMPLEMENTATION DISTINCTION

- This default role matrix documents proposed and approved role-to-permission design; it does not claim that every listed or future module is implemented.
- A documented permission does not prove that its associated feature, interface, service or workflow exists.
- A role mapping must not be treated as evidence that a permission has been implemented or enabled in the application.
- Planned capabilities remain distinct from operational capabilities until separately designed, approved and implemented.
- Existing permission meanings and security boundaries must be preserved as EduNexa expands.

### 32.2 FUTURE LEARNING AND ASSESSMENT EXPANSION

Potential future areas include:

- Learning management system.
- Online examinations.

Future learning and assessment permissions must:
- Distinguish content access, learner participation, assessment creation, marking, approval and publication.
- Preserve student, teacher, class, subject and institutional boundaries.
- Protect assessment integrity and examination security.
- Undergo central permission catalogue review before use.

### 32.3 CREDENTIALS AND COMMUNITY EXPANSION

Potential future areas include:

- Digital credentials.
- Alumni management.
- Parent engagement.

Future permissions must:
- Distinguish issuing, viewing, verifying, revoking and managing digital credentials.
- Protect alumni personal records and institutional relationships.
- Preserve verified parent, guardian and learner relationships.
- Apply appropriate consent, privacy and record-retention controls.
- Avoid granting access to unrelated student, parent or alumni records.

### 32.4 GLOBAL EDUCATION ECOSYSTEM EXPANSION

Potential future areas include:

- Education marketplace.
- Multi-country compliance.
- Research and education ecosystem services.

Future permissions must:
- Respect country-specific legal, regulatory and education requirements.
- Preserve institution and tenant isolation across the global ecosystem.
- Distinguish platform governance from institutional administration.
- Protect research data, intellectual property and personal information.
- Apply appropriate marketplace participant, provider, purchaser and platform responsibilities.
- Undergo central security, privacy and governance review before adoption.

### 32.5 INTEGRATIONS AND ANALYTICS EXPANSION

Potential future areas include:

- External examination integrations.
- Advanced institutional analytics.

Future permissions must:
- Distinguish integration viewing, configuration, activation, revocation and credential management.
- Protect external service credentials and institutional data exchanged through integrations.
- Restrict external examination data to authorised institutional and academic workflows.
- Ensure analytics access does not bypass underlying record permissions.
- Apply privacy, data minimisation, export and audit controls.
- Prevent integrations from silently expanding user privileges or crossing institution boundaries.

### 32.6 CENTRAL APPROVAL OF FUTURE PERMISSIONS

- New permission keys must be centrally reviewed and documented before use.
- No institution may invent arbitrary permission keys.
- Future permission definitions must include the required catalogue metadata.
- Each new permission must have explicitly approved scopes.
- Sensitivity, approval, separation-of-duties, export, delegation and emergency-access requirements must be assessed.
- New modules must not silently change the meaning of existing permission keys.
- Existing role assignments must not receive additional privileges merely because a new module is introduced.
- Future permissions must follow the established platform and institutional separation rules.
- New permissions and role mappings require appropriate review and explicit approval.
- Future additions must preserve auditability, backward compatibility and tenant isolation.

### 32.7 REVIEW STATUS

- The future expansion areas listed in this section are recognised as potential EduNexa capabilities.
- Their inclusion does not mean that their modules, permissions or workflows are implemented.
- No future permission keys are created by this section.
- No existing role receives additional permission grants through this section.
- Future module permissions require separate central review, documentation and approval.
- This is a documentation change only.
- No Prisma schema changes, database operations, SQL execution, migrations or application implementation are authorised by this section.
- Implementation requires separate review and explicit authorisation.


## 33. PERMISSION CATALOGUE AND DEFAULT ROLE MATRIX REVIEW REQUIREMENTS

### 33.1 MODULE COVERAGE REVIEW

Before approval, verify that all currently defined EduNexa modules and their required permission responsibilities are represented in the central permission catalogue and default role matrix.

Identify missing module coverage, incomplete permission groups and responsibilities that have not been assigned an appropriate permission key.

Do not assume that a documented module or permission is implemented in the application.

### 33.2 PERMISSION DUPLICATION AND OVERLAP REVIEW

Review permission keys for:
- Duplicate or substantially equivalent permission meanings.
- Overlapping responsibilities that could create ambiguity.
- Permission descriptions that do not clearly define the authorised action.
- Inconsistent naming and scope definitions.
- Unintended privilege expansion through broad permissions.

Existing permission meanings must not be silently changed to resolve duplication or overlap. Any proposed correction must be centrally reviewed and documented.

### 33.3 SENSITIVE PERMISSION REVIEW

Verify that sensitive permissions are correctly identified and classified.

Review whether appropriate safeguards exist for sensitive student and staff records, counselling and welfare information, financial operations, marks and results, security administration, emergency access, bulk exports and privacy operations.

Confirm that approval, audit, separation-of-duties, scope and access restrictions are appropriate to the sensitivity of each operation.

### 33.4 PLATFORM AND INSTITUTIONAL SEPARATION REVIEW

Verify that platform-level permissions are distinct from institution-level permissions.

Institutional roles and custom institutional roles must not grant platform privileges.

Confirm that platform administration, tenant support and impersonation capabilities remain centrally governed and cannot be obtained through ordinary institutional role assignment.

### 33.5 INDEPENDENT ACTION REVIEW

Review whether approval, publication, export and deletion responsibilities are appropriately controlled.

Confirm that high-impact actions have independent permission controls where required.

Check that approval workflows prevent self-approval where separation of duties applies and that publishing or releasing official information cannot be achieved merely through permission to create or edit it.

### 33.6 STUDENT AND PARENT PORTAL REVIEW

Verify that student and parent permissions are restricted to the user's own records or properly linked records.

Confirm that parent-student relationships, active accounts, institution membership and relevant campus boundaries are checked on every applicable request.

Client-supplied identifiers must not be treated as proof of ownership or relationship.

Revoked or invalid relationships must not continue to provide access.

### 33.7 PERMISSION SCOPE REVIEW

Verify that every permission has an appropriate, explicitly defined scope.

Review the approved scope model:
- PLATFORM.
- INSTITUTION.
- CAMPUS.
- DEPARTMENT.
- CLASS.
- ASSIGNED_RECORD.
- OWN_OR_LINKED_RECORD.

Confirm that scopes cannot expand institution membership, CampusAccess, record ownership or other mandatory access boundaries.

Where a permission requires a narrower scope or additional relationship checks, document those requirements explicitly.

### 33.8 FUTURE EXPANSION COMPATIBILITY REVIEW

Verify that future modules and centrally approved permission keys can be introduced without silently changing existing permission meanings.

New permissions must be centrally reviewed, documented and classified before use.

Existing role mappings must not automatically acquire new privileges because a new permission key or module is introduced.

Any proposed changes to existing keys, scopes or role mappings must undergo controlled review and preserve backward compatibility, auditability and tenant isolation.

### 33.9 REVIEW EVIDENCE AND APPROVAL STATUS

The review process must record:
- Review date and document versions examined.
- Reviewer and approval authority.
- Modules and permission groups examined.
- Identified gaps, overlaps and security concerns.
- Required corrective actions and their completion status.
- Unresolved issues and accepted risks.
- Final review decision and approval status.

Documenting these requirements does not constitute completion of the review or final approval of the permission catalogue or role matrix.

This section establishes documentation and review requirements only. It does not authorise permission activation, Prisma schema changes, database migrations, SQL execution, application implementation or deployment.

## 34. CENTRAL PERMISSION CATALOGUE APPROVAL STATUS

### 34.1 DOCUMENT STATUS

The EduNexa Central Permission Catalogue Version 2 and its corresponding default role-to-permission matrix are controlled design documents.

Their preparation and documentation do not constitute final approval.

Until the required review and formal approval are completed, the catalogue and matrix must retain their proposed or pending status.

### 34.2 REQUIRED REVIEW COMPLETION

Before final approval, the central permission catalogue and default role matrix must undergo the review requirements defined in Section 33.

The review must examine:
- Module and permission coverage.
- Duplicate, overlapping or ambiguous permission definitions.
- Sensitive permission classifications and safeguards.
- Separation of platform and institutional permissions.
- Independent controls for approval, publication, export and deletion.
- Student and parent portal record restrictions.
- Permission scope suitability.
- Compatibility with future module expansion.

Review completion must be supported by documented findings and evidence.

### 34.3 FINDINGS AND CORRECTIVE ACTIONS

All identified gaps, overlaps, inconsistencies and security concerns must be recorded.

Required corrective actions must identify their responsible authority, expected resolution and completion status.

Unresolved material security or governance issues must be addressed before approval or explicitly rejected as reasons to defer approval.

No identified issue may be silently ignored or treated as resolved without documented justification.

### 34.4 APPROVAL AUTHORITY

Final approval of the central permission catalogue and default role matrix must be granted through authorised central EduNexa governance.

Individual institutions may review and configure institution-level roles within the centrally approved permission catalogue but cannot independently approve, redefine or extend the central permission catalogue.

Institutional approval must not grant platform privileges or override central permission governance.

### 34.5 VERSION CONTROL

The approved catalogue and default role matrix must have identifiable version numbers and approval records.

Changes to permission keys, descriptions, security classifications, allowed scopes, default role mappings or governance requirements must undergo controlled review.

Previously approved versions and their approval records must remain traceable.

Changes must not silently alter existing permission meanings, expand privileges or invalidate required audit history.

### 34.6 IMPLEMENTATION AUTHORISATION

Approval of the catalogue and default role matrix is a governance decision and does not, by itself, authorise implementation.

Prisma schema changes, database migrations, SQL execution, permission activation, application code changes and deployment require separate explicit authorisation.

Implementation must follow an independently reviewed technical design and controlled release process.

Documented permission definitions and role mappings must not be represented as implemented functionality without evidence of actual implementation and verification.

### 34.7 FINAL APPROVAL RECORD

The formal approval record must identify:
- Approved catalogue version.
- Approved default role matrix version.
- Review completion date.
- Reviewers and approving authority.
- Summary of findings and corrective actions.
- Outstanding conditions or formally accepted risks.
- Approval decision and effective date.
- Any separate implementation authorisation, if granted.

Approval records must be retained for governance, audit and future version comparison.

### 34.8 CURRENT REVIEW STATUS

The central permission catalogue and default role matrix remain proposed design documents pending completion of the required review and formal central approval.

The documentation work in this matrix does not itself establish final approval or implementation.

No permission activation, Prisma schema changes, database migrations, SQL execution, application implementation or deployment is authorised by this section.
