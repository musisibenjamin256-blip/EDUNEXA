# EDUNEXA CENTRAL PERMISSION CATALOGUE — VERSION 2

Status: PROPOSED — AWAITING REVIEW AND APPROVAL
Product: EduNexa Global School Management
Security model: Central permission catalogue with institution-level role configuration

## 1. PURPOSE

Define the centrally governed permission keys available throughout EduNexa.

This catalogue is the authoritative list of capabilities that the permission engine may recognise.

It covers the school operating system and the wider EduNexa platform.

It is designed for a multi-institution, multi-campus education ecosystem.

This document is a proposal. It does not authorise implementation, database changes, migrations or activation of permissions.

## 2. GOVERNANCE PRINCIPLES

1. EduNexa centrally creates and maintains all permission keys.
2. Institutions cannot invent, rename or modify permission keys.
3. Institutions may configure their roles using approved institutional permission keys.
4. Platform permissions are separate from institutional permissions.
5. Every permission has a unique, stable key.
6. Retired keys must never be silently reused.
7. Every permission must have a description and security domain.
8. Every permission must declare its allowed scope or scopes.
9. Sensitive permissions must have additional security controls.
10. A permission grant never bypasses authentication, institution membership, CampusAccess or tenant isolation.
11. Missing permission means access is denied.
12. Explicit DENY overrides GRANT.
13. The catalogue must support future modules without changing the meaning of existing keys.

## 3. STANDARD ACTION DEFINITIONS

The following action meanings guide the catalogue:

- view: Read authorised information.
- create: Create a new record.
- update: Modify an existing record.
- delete: Permanently delete where permitted by policy.
- archive: Retire a record without destroying its history.
- restore: Restore an archived record where permitted.
- manage: Perform a defined group of administrative operations.
- approve: Approve an operation initiated by another authorised person.
- reject: Reject a submitted operation.
- submit: Submit an item for review or approval.
- publish: Make approved information officially available.
- unpublish: Withdraw published information where policy allows.
- export: Export authorised data.
- import: Import authorised data.
- assign: Assign a resource or responsibility.
- revoke: Withdraw a permission, assignment or authorisation.
- configure: Change approved settings.
- review: Perform an independent review.
- execute: Perform a controlled operational action.

The word manage must not automatically imply unrestricted deletion, approval, publication or export. Those capabilities must be explicitly defined.

## 4. PLATFORM PERMISSIONS

Security domain: PLATFORM

These permissions are reserved for EduNexa platform operations.

### Platform administration

- platform.dashboard.view
- platform.settings.view
- platform.settings.manage
- platform.modules.view
- platform.modules.manage
- platform.feature_flags.view
- platform.feature_flags.manage
- platform.maintenance.manage
- platform.system_health.view

### Institution platform management

- platform.institutions.view
- platform.institutions.create
- platform.institutions.update
- platform.institutions.suspend
- platform.institutions.reactivate
- platform.institutions.archive
- platform.institutions.verify
- platform.institutions.impersonate

Impersonation must require a separate controlled workflow, a documented reason and complete audit history.

### Platform users and support

- platform.users.view
- platform.users.manage
- platform.users.suspend
- platform.users.reactivate
- platform.support.view
- platform.support.manage
- platform.support.access_tenant
- platform.support.resolve_incidents

Tenant support access must be time-limited, purpose-limited and auditable.

### Platform security

- platform.security.view
- platform.security.manage
- platform.permissions.catalogue.view
- platform.permissions.catalogue.manage
- platform.roles.defaults.view
- platform.roles.defaults.manage
- platform.audit.view
- platform.audit.export
- platform.security.incidents.manage

### Platform integrations and services

- platform.integrations.view
- platform.integrations.manage
- platform.api_clients.view
- platform.api_clients.manage
- platform.webhooks.view
- platform.webhooks.manage
- platform.billing.view
- platform.billing.manage
- platform.subscriptions.view
- platform.subscriptions.manage

## 5. INSTITUTION AND CAMPUS MANAGEMENT

Security domain: INSTITUTION

### Institution profile

- institution.dashboard.view
- institution.profile.view
- institution.profile.update
- institution.settings.view
- institution.settings.manage
- institution.branding.view
- institution.branding.manage
- institution.academic_calendar.view
- institution.academic_calendar.manage

### Campuses

- campuses.view
- campuses.create
- campuses.update
- campuses.archive
- campuses.manage_settings
- campuses.assign_members
- campuses.manage_access

Campus access must remain constrained by the existing CampusAccess model.

### Memberships and accounts

- memberships.view
- memberships.invite
- memberships.create
- memberships.update
- memberships.suspend
- memberships.reactivate
- memberships.revoke
- memberships.assign_roles
- memberships.manage_campus_access

### Institutional roles and permissions

- institution_roles.view
- institution_roles.create
- institution_roles.update
- institution_roles.archive
- institution_roles.assign_permissions
- institution_permissions.view
- institution_permissions.manage_overrides
- institution_permissions.manage_membership_overrides
- institution_permissions.review_changes

Institutions may use only centrally defined institutional permission keys.

## 6. STUDENT MANAGEMENT

- students.view
- students.view_sensitive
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

Sensitive student information requires additional controls.

## 7. ADMISSIONS AND ENROLMENT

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
- admissions.export

Admission approval must be distinct from ordinary application editing.

## 8. PARENTS AND GUARDIANS

- parents.view
- parents.create
- parents.update
- parents.archive
- parents.link_students
- parents.unlink_students
- parents.verify_relationships
- parents.manage_contacts
- parents.export

Parent access to student information must be evaluated through the authenticated Parent profile and verified ParentStudent relationship.

These permissions must not allow a parent to access unrelated students.

## 9. STAFF AND HUMAN RESOURCE MANAGEMENT

### Staff records

- staff.view
- staff.view_sensitive
- staff.create
- staff.update
- staff.archive
- staff.restore
- staff.manage_documents
- staff.export
- staff.import
- staff.manage_status

### Employment

- hr.employment.view
- hr.employment.create
- hr.employment.update
- hr.employment.approve
- hr.employment.terminate
- hr.contracts.view
- hr.contracts.manage
- hr.leave.view
- hr.leave.apply
- hr.leave.review
- hr.leave.approve
- hr.leave.manage

### Staff organisation

- departments.view
- departments.create
- departments.update
- departments.archive
- departments.assign_staff
- departments.remove_staff
- staff.assign_departments
- staff.manage_assignments

### Staff performance

- hr.performance.view
- hr.performance.create
- hr.performance.update
- hr.performance.review
- hr.performance.approve

## 10. CURRICULUM MANAGEMENT

### Central curriculum catalogue

- curriculum.catalogue.view
- curriculum.catalogue.manage
- curriculum.authorities.view
- curriculum.authorities.manage
- curriculum.versions.view
- curriculum.versions.create
- curriculum.versions.update
- curriculum.versions.review
- curriculum.versions.approve
- curriculum.versions.publish
- curriculum.versions.archive
- curriculum.requirements.manage

Central catalogue management is reserved for appropriately authorised EduNexa curriculum administrators.

### Institutional curriculum adoption

- curriculum.adoption.view
- curriculum.adoption.manage
- curriculum.transitions.create
- curriculum.transitions.review
- curriculum.transitions.approve
- curriculum.transitions.execute
- curriculum.transitions.rollback

Institutions must not modify protected official curriculum definitions.

## 11. ACADEMIC STRUCTURE

### Education levels and grades

- academic_levels.view
- academic_levels.manage
- grade_levels.view
- grade_levels.manage
- campus_grade_levels.view
- campus_grade_levels.manage

### Subjects

- subjects.view
- subjects.create
- subjects.update
- subjects.archive
- subjects.assign_to_classes
- subjects.manage_offerings
- subjects.manage_requirements

### Classes and streams

- classes.view
- classes.create
- classes.update
- classes.archive
- classes.assign_students
- classes.remove_students
- classes.manage_streams
- classes.manage_class_subjects

### Subject selection

- subject_selection.view
- subject_selection.configure
- subject_selection.open
- subject_selection.submit
- subject_selection.review
- subject_selection.approve
- subject_selection.reject
- subject_selection.change
- subject_selection.manage_rules
- subject_selection.view_analysis

## 12. TIMETABLE AND SCHEDULING

- timetables.view
- timetables.create
- timetables.update
- timetables.publish
- timetables.unpublish
- timetables.archive
- timetables.manage_rooms
- timetables.manage_teacher_assignments
- timetables.manage_constraints
- timetables.view_conflicts
- timetables.resolve_conflicts

## 13. ATTENDANCE MANAGEMENT

- attendance.view
- attendance.create
- attendance.update
- attendance.submit
- attendance.review
- attendance.approve
- attendance.correct
- attendance.manage_sessions
- attendance.view_analysis
- attendance.export

Corrections to previously approved attendance must remain traceable.

## 14. ASSESSMENTS AND EXAMINATIONS

### Assessment structures

- assessments.view
- assessments.create
- assessments.update
- assessments.archive
- assessments.manage_schedules
- assessments.manage_categories
- assessments.manage_schemes
- assessments.activate_schemes
- assessments.publish_schemes

### Examination operations

- exams.view
- exams.create
- exams.update
- exams.manage_candidates
- exams.manage_timetables
- exams.manage_centres
- exams.manage_invigilation
- exams.archive

### Marks

- marks.view
- marks.enter
- marks.update
- marks.submit
- marks.review
- marks.approve
- marks.import
- marks.export
- marks.lock
- marks.unlock

Marks access must be constrained by assigned classes, subjects, assessment responsibilities and institutional policy.

## 15. RESULTS AND REPORTING

- results.view
- results.analyse
- results.calculate
- results.review
- results.approve
- results.publish
- results.unpublish
- results.correct
- results.lock
- results.unlock
- results.export
- marksheets.view
- marksheets.generate
- report_cards.view
- report_cards.generate
- report_cards.publish
- report_cards.withdraw
- report_comments.view
- report_comments.create
- report_comments.update
- report_comments.approve
- national_examinations.view
- national_examinations.manage

Publication and correction of official results must be separately controlled and audited.

## 16. SCHOOL FINANCE

### Fees and invoicing

- finance.dashboard.view
- fees.structure.view
- fees.structure.manage
- fees.invoices.view
- fees.invoices.create
- fees.invoices.update
- fees.invoices.void
- fees.invoices.approve
- fees.payments.view
- fees.payments.record
- fees.payments.verify
- fees.payments.reverse
- fees.balances.view
- fees.statements.generate
- fees.discounts.manage
- fees.scholarships.manage

### Refunds and financial approvals

- fees.refunds.view
- fees.refunds.request
- fees.refunds.approve
- fees.refunds.reject
- fees.refunds.execute
- finance.transactions.approve
- finance.reconciliation.view
- finance.reconciliation.manage

Financial initiation, approval and execution must support separation of duties.

### Financial reporting

- finance.reports.view
- finance.reports.export
- finance.periods.manage
- finance.budgets.view
- finance.budgets.manage

## 17. PAYROLL AND PROCUREMENT

### Payroll

- payroll.view
- payroll.create
- payroll.update
- payroll.calculate
- payroll.review
- payroll.approve
- payroll.process
- payroll.export

### Procurement

- procurement.view
- procurement.create
- procurement.update
- procurement.submit
- procurement.review
- procurement.approve
- procurement.reject
- procurement.receive
- procurement.close

## 18. INVENTORY AND ASSETS

- inventory.view
- inventory.create
- inventory.update
- inventory.archive
- inventory.receive
- inventory.issue
- inventory.transfer
- inventory.adjust
- inventory.verify
- inventory.export
- assets.view
- assets.create
- assets.update
- assets.assign
- assets.transfer
- assets.retire
- assets.dispose

## 19. LIBRARY MANAGEMENT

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

## 20. BOARDING AND ACCOMMODATION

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

## 21. TRANSPORT MANAGEMENT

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

## 22. DISCIPLINE AND STUDENT WELFARE

### Discipline

- discipline.view
- discipline.create
- discipline.update
- discipline.review
- discipline.resolve
- discipline.close
- discipline.export

### Counselling and welfare

- welfare.cases.view
- welfare.cases.create
- welfare.cases.update
- welfare.cases.assign
- welfare.cases.close
- welfare.records.view_sensitive
- welfare.records.manage_sensitive

Sensitive counselling and welfare records require strict need-to-know access and enhanced auditing.

## 23. COMMUNICATION AND SCHOOL COMMUNITY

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

## 24. ASSIGNMENTS AND LEARNING ACTIVITIES

- learning.assignments.view
- learning.assignments.create
- learning.assignments.update
- learning.assignments.publish
- learning.assignments.archive
- learning.submissions.view
- learning.submissions.submit
- learning.submissions.review
- learning.submissions.grade
- learning.resources.view
- learning.resources.create
- learning.resources.update
- learning.resources.publish

## 25. REPORTS AND ANALYTICS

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

Report permissions must not bypass the underlying access restrictions of the records being reported.

## 26. DOCUMENTS AND RECORDS

- documents.view
- documents.upload
- documents.update
- documents.archive
- documents.download
- documents.share
- documents.verify
- records.view
- records.create
- records.update
- records.archive
- records.restore
- records.export

Sensitive documents require additional access checks.

## 27. SYSTEM SETTINGS AND INTEGRATIONS

- settings.view
- settings.manage
- settings.academics.manage
- settings.finance.manage
- settings.notifications.manage
- settings.security.view
- settings.security.manage
- integrations.view
- integrations.manage
- integrations.configure
- integrations.revoke
- api_access.view
- api_access.manage

## 28. AUDIT, SECURITY AND DATA GOVERNANCE

- audit.view
- audit.export
- security.events.view
- security.events.review
- security.incidents.manage
- security.sessions.view
- security.sessions.revoke
- permissions.audit.view
- permissions.audit.export
- permissions.delegations.view
- permissions.delegations.create
- permissions.delegations.revoke
- permissions.emergency.request
- permissions.emergency.approve
- permissions.emergency.revoke
- permissions.emergency.review

### Data privacy

- privacy.requests.view
- privacy.requests.manage
- privacy.data_access.review
- privacy.data_export.approve
- privacy.retention.manage
- privacy.consent.view
- privacy.consent.manage

Data privacy operations must follow applicable law and institutional policy.

## 29. STUDENT AND PARENT PORTAL

- portal.student.dashboard.view
- portal.student.profile.view
- portal.student.academics.view
- portal.student.attendance.view
- portal.student.fees.view
- portal.student.assignments.view
- portal.student.assignments.submit
- portal.parent.dashboard.view
- portal.parent.children.view
- portal.parent.children.academics.view
- portal.parent.children.attendance.view
- portal.parent.children.fees.view
- portal.parent.communications.view
- portal.parent.subject_selection.submit

Portal permissions must always be constrained by OWN_OR_LINKED_RECORD and verified ownership or relationship checks.

## 30. AI AND INTELLIGENT SERVICES

- ai.features.view
- ai.features.manage
- ai.assistance.use
- ai.analytics.use
- ai.recommendations.view
- ai.recommendations.approve
- ai.automations.view
- ai.automations.manage
- ai.automations.approve
- ai.audit.view

AI capabilities must never independently override access control or expose records beyond the user's effective permissions.

Sensitive data must follow separate privacy and processing rules.

## 31. SENSITIVE PERMISSION CLASSIFICATION

The following permission groups require enhanced controls:

- Platform impersonation and tenant support access.
- Platform security and permission catalogue management.
- Institution role and permission administration.
- Sensitive student records.
- Counselling and welfare records.
- Staff employment and payroll records.
- Financial refunds and transaction approvals.
- Marks correction, locking and unlocking.
- Official results publication and correction.
- Emergency access.
- Bulk data exports.
- Privacy and data governance operations.

Enhanced controls may include:

- Independent approval.
- Separation of duties.
- Reason capture.
- Short-lived authorisation.
- Strong audit logging.
- Additional authentication.
- Restricted scope.
- Export limits.

## 32. PERMISSION KEY AND SCOPE GOVERNANCE

Every permission must eventually have a formal catalogue record containing:

- Key.
- Display name.
- Description.
- Module.
- Security domain.
- Allowed scopes.
- Sensitivity classification.
- Whether approval is required.
- Whether separation of duties applies.
- Whether export is allowed.
- Whether delegation is allowed.
- Whether emergency access is permitted.
- Active or retired status.

A permission key must not automatically inherit every scope.

PLATFORM permissions use PLATFORM scope only.

Institution permissions may use approved institutional scopes where appropriate.

OWN_OR_LINKED_RECORD and ASSIGNED_RECORD require verified relationships and assignment checks.

## 33. EXCLUSIONS AND FUTURE EXPANSION

This catalogue is a proposed initial catalogue, not a claim that every listed module is implemented.

Future additions may include:

- Learning management system.
- Online examinations.
- Digital credentials.
- Alumni management.
- Parent engagement.
- Education marketplace.
- Multi-country compliance.
- External examination integrations.
- Advanced institutional analytics.
- Research and education ecosystem services.

New permission keys must be centrally reviewed and documented before use.

## 34. REVIEW REQUIREMENTS

Before approval, review:

1. Whether all current EduNexa modules are represented.
2. Whether any permission keys overlap or duplicate each other.
3. Whether sensitive permissions are correctly identified.
4. Whether platform and institutional permissions are separated.
5. Whether actions such as approve, publish, export and delete are independently controlled.
6. Whether portal permissions are properly restricted to own or linked records.
7. Whether every permission can be assigned an appropriate scope.
8. Whether future modules can be added without changing existing permission meanings.

## 35. APPROVAL STATUS

This document proposes Version 2 of the EduNexa central permission catalogue.

It is not yet the final approved permission catalogue.

It does not authorise permission activation, Prisma schema changes, database migrations, SQL execution or deployment.

The catalogue must be reviewed before the default role-to-permission matrix is finalised.

No Prisma schema changes or database migrations are authorised by this document alone.