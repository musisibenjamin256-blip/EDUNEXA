# EDUNEXA PERMISSION SCOPE CATALOGUE

## 1. Purpose

Define the access boundaries used by the EduNexa central permission engine.

A permission answers WHAT a user may do.
A scope answers WHERE or WHICH records the user may access.

A permission grant must never bypass its applicable scope restrictions.

## 2. Approved initial scope catalogue

### 2.1 PLATFORM
Key: PLATFORM

Allows authorised operations across the EduNexa platform.

Restrictions:
- Requires an active platform role and the corresponding platform permission.
- Cannot be granted through an institution custom role.
- Does not automatically permit unrestricted access to institutional student, financial or sensitive records.

### 2.2 INSTITUTION
Key: INSTITUTION

Restricts access to one institution.

Restrictions:
- Requires an active membership in that institution.
- Every relevant query must be restricted to the institution identifier.
- Cannot grant access to another institution.
- Campus restrictions and sensitive-record rules still apply.

### 2.3 CAMPUS
Key: CAMPUS

Restricts access to explicitly authorised campuses.

Restrictions:
- Requires an active institutional membership.
- Must respect the existing CampusAccess records.
- A user with selected-campus access cannot access other campuses.
- A campus permission cannot expand the user's CampusAccess assignments.

### 2.4 DEPARTMENT
Key: DEPARTMENT

Restricts access to assigned academic or operational departments.

Restrictions:
- The user must have an authorised department assignment.
- Department ownership must be checked on the backend.
- Department access cannot bypass institution or campus restrictions.
- Department changes must be audited.

### 2.5 CLASS
Key: CLASS

Restricts access to assigned classes.

Restrictions:
- The user must have an authorised class assignment.
- A teacher cannot access every class merely because they possess a general teacher permission.
- Class assignments must be checked against the active institution and academic year.
- Student records accessed through a class must still respect sensitive-record restrictions.

### 2.6 ASSIGNED_RECORD
Key: ASSIGNED_RECORD

Restricts access to records explicitly assigned to the user.

Restrictions:
- Assignment must be established by an authorised workflow.
- Assignment must identify the responsible user.
- Assignment may have a start date and expiry date.
- Expired or revoked assignments cannot grant access.
- Assignment changes must be audited.

### 2.7 OWN_OR_LINKED_RECORD
Key: OWN_OR_LINKED_RECORD

Restricts access to the user's own records or records connected through a verified relationship.

Restrictions:
- Students may access their own authorised records.
- Parents may access records of verified linked children.
- Relationship status must be checked on the backend.
- A user cannot supply an arbitrary student identifier to bypass relationship checks.
- Sensitive records may require additional permissions even when a relationship exists.

## 3. Scope enforcement hierarchy

All access checks must enforce the following boundaries:

1. Active authenticated user.
2. Correct security domain: PLATFORM or INSTITUTION.
3. Active institution and membership where institutional access is required.
4. Valid campus access where applicable.
5. Permission grant and explicit-denial resolution.
6. Scope-specific ownership, assignment or relationship verification.
7. Additional sensitive-record restrictions.
8. Audit requirements for protected operations.

Failure at any mandatory step must deny access.

## 4. Combined scopes

EduNexa must support combinations of scope restrictions.

Examples:

- INSTITUTION + DEPARTMENT
- INSTITUTION + CAMPUS
- CAMPUS + CLASS
- CAMPUS + DEPARTMENT
- CLASS + ASSIGNED_RECORD
- INSTITUTION + OWN_OR_LINKED_RECORD

A combination narrows access; it must never expand access beyond the user's other restrictions.

## 5. Important examples

### Teacher
Permission: attendance.record
Scope: CLASS

The teacher can record attendance only for assigned classes within an authorised institution and campus.

### Campus manager
Permission: institution.campuses.update
Scope: CAMPUS

The campus manager can update authorised campus information but cannot manage unrelated campuses.

### Parent
Permission: assessments.results.view
Scope: OWN_OR_LINKED_RECORD

The parent can view authorised results for verified linked children, not other students.

### Student
Permission: students.profiles.view_own
Scope: OWN_OR_LINKED_RECORD

The student can view their own authorised profile.

### Counsellor
Permission: counselling.records.view
Scope: ASSIGNED_RECORD

The counsellor can access only assigned counselling records, subject to additional sensitive-record controls.

### Platform administrator
Permission: curriculum.catalogue.manage
Scope: PLATFORM

The authorised platform administrator can manage the centrally governed curriculum catalogue.

## 6. Relationship to existing database structures

The initial implementation must preserve and use:

- Institution
- Campus
- InstitutionMembership
- CampusAccess
- User
- Existing academic and operational relationships

Do not create duplicate institution or campus access systems.

Additional assignment relationships may be introduced only after reviewing existing models and identifying genuine gaps.

## 7. Scope integrity

1. Scope identifiers must be validated on the backend.
2. Cross-institution references must be rejected.
3. Cross-campus access must be rejected unless explicitly authorised.
4. Missing assignments must not be treated as unrestricted access.
5. Missing ownership or relationship evidence must result in denial.
6. Scope restrictions must apply to list, search, detail, update, delete, export and reporting endpoints.
7. Frontend filtering is not sufficient.
8. Scope changes must be audited.
9. Scope resolution must be covered by automated tests.
10. Sensitive records require additional checks beyond ordinary scope verification.

## 8. Approval status

The seven initial scope categories are approved as the architectural direction for EduNexa.

Their exact Prisma representation, assignment relationships, validation rules and runtime enforcement remain subject to technical review.

No Prisma schema changes or database migrations are authorised by this document alone.
