# EDUNEXA — MASTER CURRICULUM AND SUBJECT-SELECTION PLAN

## Project vision
EduNexa is a multi-institution school operating system supporting different curriculum authorities, curricula, versions, institutions and campuses.

## 1. Official curriculum catalogue
- Curriculum authorities and curricula.
- Multiple immutable historical versions.
- Draft creation and full-version copying.
- Education levels, grades and official subjects.
- Compulsory, elective, elective-group and optional requirements.
- Elective groups and configurable selection limits.
- Subject compatibility and incompatibility rules.
- Version comparison and change history.
- Independent review, approval, publication and retirement.
- Corrective versions with documented reasons.

## 2. Institutional curriculum adoption
- Multiple curricula per institution.
- Institution-wide education-level adoption.
- Campus-level education and grade availability.
- Institution-controlled version upgrades.
- Historical adoption preservation.
- No automatic class or student transfers.

## 3. Subject offerings
- Institution, campus, academic-year and grade scope.
- Curriculum-version-aware offerings.
- Mapping official subjects to existing operational subjects.
- No duplicate operational subjects.
- Validated elective and compatibility rules.

## 4. Student subject enrolment
- Individual student subject selections, separate from ClassSubject.
- Compulsory and elective validation.
- Duplicate active-selection prevention.
- Historical snapshots and selection events.
- Withdrawal, transfer and completion.

## 5. Subject-change workflow
- ADD, DROP and REPLACE requests.
- Review, approval, rejection and cancellation.
- Requester/reviewer/approver separation.
- Transactional implementation.
- Immutable history and preservation of prior selections.

## 6. Curriculum version transitions
- Source and target version selection.
- Added, removed, renamed, replaced and equivalent subject mappings.
- Grade, education-level, class and student transition plans.
- Target academic year and effective date.
- Independent review and approval.
- Institution-controlled implementation.
- Preserve historical results and original curriculum references.

## 7. Permissions and security
- Central permission catalogue.
- Default role permissions.
- Custom institutional roles.
- Individual permission grants and denials.
- Campus-scoped authorisation.
- Separate platform and institution permissions.
- Tenant isolation and server-side checks.

## 8. Audit and integrity
- Actor, timestamp, reason and before/after values.
- Append-only workflow history.
- Composite foreign keys and database constraints.
- Database triggers where necessary.
- Transactional operations.
- Protection against concurrent changes.
- Published-version immutability.

## 9. Caring Heart data preservation
Preserve these operational subjects:
- History and Political Education — HIS.
- Information and Communication Technology — ICT.
- Mathematics — MTC.

Preserve all nine existing ClassSubject assignments across Senior 1, Senior 3 and Senior 4.

Preserve the four existing curriculum education-level records and sixteen grade-level records.

Do not duplicate subjects or automatically assign existing classes to curriculum grades.

The current NCDC catalogue is a working draft, not an officially verified published catalogue.

Preserve the 2027 academic year and its 1 February 2027 start date.

## 10. Implementation stages
1. Security and configurable permissions.
2. Curriculum catalogue and version governance.
3. Review, approval and publication.
4. Institutional adoption.
5. Subject-selection rules and offerings.
6. Student subject enrolment.
7. Subject-change workflows.
8. Curriculum version transitions.
9. Audit, database integrity and API hardening.
10. User interfaces and comprehensive testing.

## 11. Migration safety
- Maintain verified backups.
- Test backup restoration.
- Review every generated migration.
- Identify destructive SQL.
- Test against a separate restored database.
- Never deploy unreviewed SQL.
- Require explicit approval before database changes.

## 12. Definition of completion
Every requirement must be designed, implemented, authorised, validated, tested and verified.

A Prisma model alone does not mean a feature is complete.

Maintain a requirement-by-requirement implementation checklist.
