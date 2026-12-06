# EDUNEXA CENTRAL PERMISSION CATALOGUE

## 1. Governance

EduNexa centrally owns and manages the permission catalogue.

Institutions may create custom roles using centrally defined permissions.
Institutions may not invent, modify or register arbitrary permission keys.

Each permission must have:
- A unique immutable key.
- A human-readable name.
- A description.
- A module.
- A security domain: PLATFORM or INSTITUTION.
- An applicable scope.
- An active or retired status.

Retired permissions must remain identifiable in historical audit records.

## 2. Institution and campus administration

- institution.profile.view
- institution.profile.update
- institution.settings.view
- institution.settings.manage
- institution.campuses.view
- institution.campuses.create
- institution.campuses.update
- institution.campuses.deactivate
- institution.academic_years.view
- institution.academic_years.create
- institution.academic_years.update
- institution.academic_years.activate
- institution.academic_years.close

## 3. Users, memberships and access control

- access.users.view
- access.users.invite
- access.users.update
- access.users.deactivate
- access.memberships.view
- access.memberships.create
- access.memberships.update
- access.memberships.suspend
- access.memberships.reactivate
- access.campus_assignments.view
- access.campus_assignments.manage
- permissions.catalogue.view
- permissions.roles.view
- permissions.roles.create
- permissions.roles.update
- permissions.roles.archive
- permissions.assignments.view
- permissions.assignments.manage
- permissions.overrides.view
- permissions.overrides.manage

Institutions cannot create or modify central permission definitions.

## 4. Students and admissions

- students.records.view
- students.records.create
- students.records.update
- students.records.archive
- students.admissions.view
- students.admissions.create
- students.admissions.review
- students.admissions.approve
- students.enrolment.view
- students.enrolment.manage
- students.transfers.view
- students.transfers.create
- students.transfers.approve
- students.guardians.view
- students.guardians.manage
- students.documents.view
- students.documents.manage
- students.profiles.view_own
- students.profiles.update_own

## 5. Staff and human resources

- hr.staff.view
- hr.staff.create
- hr.staff.update
- hr.staff.archive
- hr.contracts.view
- hr.contracts.manage
- hr.leave.view
- hr.leave.request
- hr.leave.review
- hr.leave.approve
- hr.payroll.view
- hr.payroll.manage
- hr.performance.view
- hr.performance.manage
- hr.recruitment.view
- hr.recruitment.manage
- hr.confidential_records.view

## 6. Academics, classes and subjects

- academics.classes.view
- academics.classes.create
- academics.classes.update
- academics.classes.archive
- academics.class_assignments.view
- academics.class_assignments.manage
- academics.subjects.view
- academics.subjects.create
- academics.subjects.update
- academics.subjects.archive
- academics.departments.view
- academics.departments.manage
- academics.teacher_assignments.view
- academics.teacher_assignments.manage
- academics.academic_records.view
- academics.academic_records.update

## 7. Central curriculum catalogue - PLATFORM DOMAIN

- curriculum.catalogue.view
- curriculum.catalogue.manage
- curriculum.authorities.manage
- curriculum.create
- curriculum.update
- curriculum.archive
- curriculum.version.view
- curriculum.version.create
- curriculum.version.update_draft
- curriculum.version.review
- curriculum.version.approve
- curriculum.version.publish
- curriculum.version.retire
- curriculum.grade_structure.manage
- curriculum.official_subjects.manage
- curriculum.requirements.manage
- curriculum.elective_groups.manage
- curriculum.compatibility_rules.manage
- curriculum.version_history.view

These permissions belong exclusively to the PLATFORM security domain.

## 8. Institutional curriculum adoption

- curriculum.adoption.view
- curriculum.adoption.manage
- curriculum.education_levels.manage
- curriculum.grade_availability.manage
- curriculum.campus_grade_availability.manage
- curriculum.institutional_mappings.view
- curriculum.institutional_mappings.manage
- curriculum.transition.view
- curriculum.transition.create
- curriculum.transition.review
- curriculum.transition.approve
- curriculum.transition.implement
- curriculum.transition.history.view

These permissions belong to the INSTITUTION security domain.

## 9. Subject offerings and student subject selection

- subjects.offerings.view
- subjects.offerings.create
- subjects.offerings.update
- subjects.offerings.archive
- subjects.enrolments.view
- subjects.enrolments.manage
- subjects.changes.request
- subjects.changes.view
- subjects.changes.review
- subjects.changes.approve
- subjects.changes.reject
- subjects.changes.implement
- subjects.selection.rules.view
- subjects.selection.rules.manage
- subjects.selection.reports.view

## 10. Timetables and scheduling

- timetable.view
- timetable.create
- timetable.update
- timetable.approve
- timetable.publish
- timetable.archive
- timetable.teacher_assignments.manage
- timetable.room_assignments.manage
- timetable.exams_schedule.view
- timetable.exams_schedule.manage

## 11. Assessment, examinations and results

- assessments.view
- assessments.create
- assessments.update
- assessments.archive
- assessments.categories.manage
- assessments.schemes.view
- assessments.schemes.manage
- assessments.schemes.activate
- assessments.schemes.publish
- assessments.marks.view
- assessments.marks.enter
- assessments.marks.update
- assessments.marks.submit
- assessments.marks.review
- assessments.marks.approve
- assessments.results.analyse
- assessments.results.view
- assessments.results.publish
- assessments.results.unpublish
- assessments.reports.generate
- assessments.report_comments.manage
- assessments.grading.manage
- assessments.national_exams.view
- assessments.national_exams.manage

## 12. Attendance

- attendance.view
- attendance.record
- attendance.update
- attendance.review
- attendance.approve
- attendance.reports.view
- attendance.reports.export
- attendance.student_view_own
- attendance.parent_view_linked

## 13. Finance and fees

- finance.dashboard.view
- finance.fee_structures.view
- finance.fee_structures.manage
- finance.invoices.view
- finance.invoices.create
- finance.invoices.update
- finance.invoices.waive
- finance.payments.view
- finance.payments.record
- finance.payments.verify
- finance.payments.reverse
- finance.expenses.view
- finance.expenses.create
- finance.expenses.approve
- finance.budgets.view
- finance.budgets.manage
- finance.reports.view
- finance.reports.export
- finance.student_fees.view_own
- finance.parent_fees.view_linked

## 14. Library

- library.catalogue.view
- library.catalogue.manage
- library.inventory.view
- library.inventory.manage
- library.loans.view
- library.loans.issue
- library.loans.return
- library.loans.manage
- library.fines.manage
- library.reports.view

## 15. Boarding and accommodation

- boarding.dashboard.view
- boarding.houses.view
- boarding.houses.manage
- boarding.rooms.view
- boarding.rooms.manage
- boarding.allocations.view
- boarding.allocations.manage
- boarding.checkin.record
- boarding.checkout.record
- boarding.incidents.view
- boarding.incidents.record
- boarding.incidents.manage
- boarding.reports.view

## 16. Transport

- transport.dashboard.view
- transport.vehicles.view
- transport.vehicles.manage
- transport.routes.view
- transport.routes.manage
- transport.allocations.view
- transport.allocations.manage
- transport.attendance.record
- transport.maintenance.manage
- transport.reports.view

## 17. Discipline, welfare and counselling

- discipline.records.view
- discipline.records.create
- discipline.records.update
- discipline.cases.review
- discipline.cases.resolve
- welfare.records.view
- welfare.records.manage
- counselling.records.view
- counselling.records.create
- counselling.records.update
- counselling.records.restrict
- counselling.reports.view

Sensitive counselling and welfare records require additional safeguards beyond ordinary role permissions.

## 18. Communication and announcements

- communication.announcements.view
- communication.announcements.create
- communication.announcements.update
- communication.announcements.approve
- communication.announcements.publish
- communication.messages.send
- communication.messages.view
- communication.templates.manage
- communication.notifications.manage

## 19. Reports and data exports

- reports.dashboard.view
- reports.academic.view
- reports.financial.view
- reports.students.view
- reports.staff.view
- reports.attendance.view
- reports.custom.create
- reports.export
- reports.scheduled.manage

Export permission does not automatically grant permission to view every underlying record.

## 20. Audit and compliance

- audit.logs.view
- audit.logs.export
- audit.security_events.view
- audit.permission_changes.view
- audit.compliance_reports.view

Audit history must be protected against unauthorised modification or deletion.

## 21. Platform administration - PLATFORM DOMAIN

- platform.dashboard.view
- platform.institutions.view
- platform.institutions.create
- platform.institutions.manage
- platform.institutions.suspend
- platform.users.view
- platform.users.manage
- platform.roles.manage
- platform.permissions.catalogue.manage
- platform.permissions.assign
- platform.support.manage
- platform.security_events.view
- platform.audit.view
- platform.audit.export
- platform.configuration.manage
- platform.integrations.manage

Platform permissions must never be granted through institution custom roles.

## 22. Special access rules

1. A permission key is not sufficient by itself to grant access.
2. Institution membership and campus access must be verified.
3. Own-record and linked-child permissions require ownership or relationship checks.
4. Sensitive records require additional record-level restrictions.
5. Approval actions may require separation of duties.
6. Financial approval limits must be enforced separately.
7. Published results and protected curriculum versions require controlled change workflows.
8. Export permissions must respect the user's underlying record access.
9. Explicit DENY overrides GRANT.
10. Every sensitive permission change must be audited.

## 23. Catalogue governance

Permission keys are centrally defined by EduNexa.

Institutions may:
- View available institutional permissions.
- Create custom roles.
- Combine approved permissions into custom roles.
- Assign custom roles to authorised memberships.
- Request new permissions from EduNexa.

Institutions may not:
- Invent permission keys.
- Change the security domain of a permission.
- Turn an institutional permission into a platform permission.
- Grant permissions beyond their own authority.
- Bypass campus, ownership or record-level restrictions.

## 24. Approval status

This is the proposed initial permission catalogue.

The permission definitions, action semantics, scope rules, role assignments and data model require technical review before implementation.

No Prisma schema changes or database migrations are authorised by this document alone.
