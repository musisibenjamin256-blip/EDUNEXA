# EDUNEXA PRODUCT AREA SPECIFICATIONS REGISTER

## Global School Management and Education Ecosystem

| Document Control | Value |
|---|---|
| Document Title | EduNexa Product Area Specifications Register |
| Document Identifier | Pending governance assignment |
| Version | 0.1 |
| Date | 7 December 2026 |
| Status | DRAFT — FOR REVIEW |
| Parent Architecture | EduNexa Master Product Architecture v0.1 |
| Implementation Authority | NOT AUTHORISED |

---

## 1. PURPOSE

This register provides a controlled inventory of the twelve product areas defined in the EduNexa Master Product Architecture v0.1.

It records:
- Product area ownership and scope.
- Primary Prisma model ownership.
- Detailed specification maturity.
- Cross-area dependencies.
- Technical verification requirements.
- Outstanding architecture work.
- Approval and change-control status.

This register is subordinate to the approved Master Product Architecture and does not replace approved technical architecture documents.

## 2. GOVERNANCE AND AUTHORITY

This document is a product architecture tracking instrument.

Its creation or approval does not authorise:
- Prisma schema changes.
- Prisma client generation.
- SQL execution or database writes.
- Database migrations.
- Source-code or configuration changes.
- Deployment or production activation.
- Implementation work packages.

Every implementation activity requires separate explicit authorisation.

Existing approved architecture documents and decisions retain precedence.

## 3. STATUS DEFINITIONS

| Status | Meaning |
|---|---|
| Defined | Area identified in the Master Product Architecture. |
| Specified | Detailed product-area specification prepared. |
| Technically Verified | Schema, relationships, routes, permissions and UI inspected against requirements. |
| Implemented | Capability built and supported by implementation evidence. |
| Approved | Exact document or decision formally approved. |
| Not Assessed | Evidence insufficient to assign a reliable status. |

A database model does not, by itself, prove that a product capability is implemented or operational.

---

## 4. THE TWELVE PRODUCT AREAS

### AREA 01 — COMMAND CENTRE

**Purpose:** Provide role-appropriate dashboards, alerts, summaries, operational oversight and coordinated access to institutional activities.

**Primary models:** No dedicated primary Prisma model assigned in Master Product Architecture v0.1.

**Dependencies:**
- Institution Management.
- People and Community.
- Academic Excellence.
- Assessment and Results.
- Finance Centre.
- School Operations.
- Student Welfare.
- Communication.
- Governance and Security.

**Specification status:** Defined at master-architecture level. Detailed specification consolidation remains outstanding.

**Verification requirements:**
- Identify dashboard data sources and ownership.
- Define platform-level and institution-level views.
- Verify role, institution and campus scoping.
- Define alert severity, freshness and drill-down behaviour.
- Separate read-only analytics from actions that modify records.

### AREA 02 — INSTITUTION MANAGEMENT

**Purpose:** Manage institutions, campuses, academic years and institutional operational context.

**Primary Prisma models:**
- Institution
- Campus
- AcademicYear

**Dependencies:**
- Governance and Security.
- People and Community.
- Global Curriculum Centre.
- Curriculum Implementation and Student Pathways.
- All institution-scoped operational areas.

**Specification status:** Defined at master-architecture level. Detailed specification consolidation remains outstanding.

**Verification requirements:**
- Institution and campus lifecycle.
- Academic-year ownership and historical handling.
- Institution and campus context selection.
- Consistent scope enforcement.
- Institution onboarding, suspension and closure.

### AREA 03 — PEOPLE AND COMMUNITY

**Purpose:** Manage users, students, staff, parents and their institutional relationships.

**Primary Prisma models:**
- User
- Student
- Staff
- Parent
- ParentStudent

**Dependencies:**
- Institution Management.
- Governance and Security.
- Academic Excellence.
- Assessment and Results.
- Finance Centre.
- School Operations.
- Student Welfare.
- Communication.

**Specification status:** Defined at master-architecture level. Detailed specification consolidation remains outstanding.

**Verification requirements:**
- Identity versus institutional membership separation.
- Student, staff and parent lifecycle.
- Parent-student relationship validation.
- Duplicate detection and record correction.
- Personal information confidentiality.

### AREA 04 — GLOBAL CURRICULUM CENTRE

**Purpose:** Govern global curriculum identities, authorities, versions, education levels, grade levels, subject definitions, requirements, elective structures and transitions.

**Primary Prisma models:**
- CurriculumAuthority
- Curriculum
- CurriculumVersion
- CurriculumVersionChange
- CurriculumVersionReview
- CurriculumVersionApproval
- CurriculumEducationLevel
- GradeLevel
- CurriculumSubject
- CurriculumSubjectRequirement
- CurriculumElectiveGroup
- CurriculumElectiveGroupSubject
- CurriculumSubjectCompatibilityRule
- CurriculumVersionTransition

**Dependencies:**
- Institution Management.
- Academic Excellence.
- Assessment and Results.
- Curriculum Implementation and Student Pathways.
- Governance and Security.

**Specification status:** Defined and governed by the approved curriculum architecture package.

**Verification requirements:**
- Preserve global curriculum identity and versioning architecture.
- Verify exact-version review and approval.
- Verify publication and immutability rules.
- Verify curriculum authority and jurisdiction relationships.
- Verify subject identity separately from curriculum-specific definitions.
- Preserve approved transition structures.

### AREA 05 — ACADEMIC EXCELLENCE

**Purpose:** Manage teaching and learning structures, classes, subjects, teacher assignments, attendance and assignments.

**Primary Prisma models:**
- ClassRoom
- Subject
- ClassSubject
- TeacherAssignment
- Attendance
- Assignment

**Dependencies:**
- Institution Management.
- People and Community.
- Global Curriculum Centre.
- Curriculum Implementation and Student Pathways.
- Assessment and Results.
- Student Welfare.
- Communication.

**Specification status:** Defined at master-architecture level. Detailed specification consolidation remains outstanding.

**Verification requirements:**
- Class and academic-year relationships.
- Subject identity and institutional subject usage.
- Class-subject and teacher-assignment constraints.
- Attendance capture, correction and audit.
- Assignment ownership, deadlines and submissions.
- Institution and campus scoping.

### AREA 06 — ASSESSMENT AND RESULTS

**Purpose:** Manage examinations, assessment structures, grading, marks, schedules, result analysis and publication.

**Primary Prisma models:**
- Exam
- ExamMark
- GradingScale
- AssessmentCategory
- AssessmentSchedule
- AssessmentScheme
- AssessmentSchemeCategory
- AssessmentSchemeItem

**Dependencies:**
- Institution Management.
- People and Community.
- Global Curriculum Centre.
- Academic Excellence.
- Curriculum Implementation and Student Pathways.
- Communication.
- Governance and Security.

**Specification status:** Defined at master-architecture level. Detailed specification consolidation remains outstanding.

**Verification requirements:**
- Assessment scheme lifecycle and versioning.
- Assessment categories, weighting and grading.
- Examination scheduling and mark entry.
- Moderation and result validation.
- Result analysis, report cards and publication permissions.
- Published-result correction and audit controls.

### AREA 07 — CURRICULUM IMPLEMENTATION AND STUDENT PATHWAYS

**Purpose:** Manage institutional curriculum adoption, campus education and grade levels, subject offerings, mappings, student subject selections and curriculum transitions.

**Primary Prisma models:**
- InstitutionCurriculum
- InstitutionEducationLevel
- InstitutionGradeLevel
- CampusGradeLevel
- CampusEducationLevel
- InstitutionSubjectOffering
- CurriculumVersionTransitionReview
- CurriculumVersionTransitionApproval
- CurriculumVersionTransitionEvent
- CurriculumSubjectMapping
- StudentSubjectSelection
- StudentSubjectSelectionEvent
- StudentSubjectChangeRequest
- StudentSubjectChangeRequestEvent

**Dependencies:**
- Institution Management.
- People and Community.
- Global Curriculum Centre.
- Academic Excellence.
- Assessment and Results.
- Governance and Security.

**Specification status:** Defined and governed by approved curriculum architecture and implementation/migration documents.

**Verification requirements:**
- Institution curriculum adoption.
- Campus-specific offerings.
- Academic-year and institution scope.
- Subject mapping and student selections.
- Subject change requests and event history.
- Curriculum transition review and approval.
- Historical student pathway preservation.

### AREA 08 — FINANCE CENTRE

**Purpose:** Manage institutional financial operations, including fee invoices, payments, balances and financial oversight.

**Primary Prisma models:**
- FeeInvoice
- FeePayment

**Dependencies:**
- Institution Management.
- People and Community.
- Student Welfare where applicable.
- Communication.
- Governance and Security.
- Command Centre.

**Specification status:** Defined at master-architecture level. Detailed specification consolidation remains outstanding.

**Verification requirements:**
- Invoice ownership and student linkage.
- Academic period and institution scope.
- Payment allocation and receipts.
- Reversals and reconciliation.
- Financial permissions and separation of duties.
- Reporting, arrears and refunds.

### AREA 09 — SCHOOL OPERATIONS

**Purpose:** Manage library, boarding, transport, facilities, assets, maintenance, operational supplies and operational monitoring.

**Product modules:**
- Library Management.
- Boarding Management.
- Transport Management.
- Facilities Management.
- Asset Management.
- Maintenance Management.
- Operational Supplies.
- Operational Monitoring.

**Primary Prisma models:**
- Book
- LibraryLoan
- BoardingHouse
- BoardingAssignment
- Vehicle

**Specification status:** Detailed module hierarchy and design principles developed in working discussions. Controlled specification document and formal approval remain outstanding.

**Dependencies:**
- Institution Management.
- People and Community.
- Finance Centre.
- Student Welfare.
- Communication.
- Governance and Security.

**Verification requirements:**
- Library catalogue, copy-level inventory and loan workflows.
- Boarding capacity, assignment, movement and history.
- Vehicle assignment, routes, safety and operational status.
- Facilities, assets, maintenance and supplies.
- Campus scoping and operational audit.
- Finance integration boundaries.

### AREA 10 — STUDENT WELFARE

**Purpose:** Support student discipline, safeguarding, counselling, health and wellbeing, inclusion, positive behaviour and welfare case management.

**Product modules:**
- Student Discipline Management.
- Safeguarding and Child Protection.
- Counselling and Psychosocial Support.
- Student Health and Wellbeing.
- Student Support and Inclusion.
- Behaviour and Character Development.
- Welfare Case Management.
- Welfare Intelligence.

**Primary Prisma model:**
- DisciplineCase

**Shared records:**
- Student.
- Attendance.

**Specification status:** Detailed module hierarchy and confidentiality principles developed in working discussions. Controlled specification document and formal approval remain outstanding.

**Dependencies:**
- People and Community.
- Academic Excellence.
- School Operations.
- Communication.
- Governance and Security.
- Finance Centre where applicable.

**Verification requirements:**
- Discipline case lifecycle and history.
- Distinct safeguarding, counselling, health and discipline boundaries.
- Restricted access to sensitive welfare information.
- Case ownership, referral and follow-up.
- Support plans and audit history.
- Proposed future models must not be assumed to exist.

### AREA 11 — COMMUNICATION

**Purpose:** Provide institutional announcements, parent, student and staff communication, messaging, notifications, events, templates and communication intelligence.

**Product modules:**
- Announcements.
- Parent Communication.
- Student Communication.
- Staff Communication.
- Messaging Centre.
- Notifications Centre.
- Events and School Calendar.
- Communication Templates.
- Communication Intelligence.

**Primary Prisma model:**
- Announcement

**Specification status:** Detailed module hierarchy and design principles developed in working discussions. Controlled specification document and formal approval remain outstanding.

**Dependencies:**
- Institution Management.
- People and Community.
- Academic Excellence.
- Assessment and Results.
- Finance Centre.
- School Operations.
- Student Welfare.
- Governance and Security.

**Verification requirements:**
- Audience selection, scheduling and publication.
- Parent access through validated parent-student relationships.
- Direct and group messaging, moderation and history.
- Distinguish queued, sent, delivered, failed and read notification states.
- Events, reminders and calendar ownership.
- Templates, localisation, privacy and auditability.
- Do not claim SMS, email or push delivery is operational without evidence.

### AREA 12 — GOVERNANCE AND SECURITY

**Purpose:** Govern platform and institution authority, identity, roles, permissions, memberships, campus access, audit, privacy, security monitoring, compliance, integrations and controlled configuration.

**Product modules:**
- Platform Governance.
- Institution Governance.
- Identity and Account Management.
- Roles and Permission Management.
- Institution and Campus Access.
- Audit and Accountability.
- Data Protection and Privacy.
- Security Monitoring and Incident Management.
- Compliance and Regulatory Governance.
- Integration and API Governance.
- Controlled System Configuration.

**Primary Prisma models:**
- InstitutionMembership
- CampusAccess
- AuditLog

**Shared model:**
- User, owned by People and Community.

**Specification status:** Detailed module hierarchy, model ownership and governance boundaries developed in working discussions. Controlled specification document and formal approval remain outstanding.

**Dependencies:**
- Institution Management.
- People and Community.
- All product areas requiring identity, authorisation, institution/campus context, audit or controlled configuration.

**Verification requirements:**
- Platform authority distinct from institution authority.
- Identity separate from membership, roles and permissions.
- Policy evaluation and permission enforcement both required.
- Institution and campus boundaries and revocation.
- Institution-scoped AuditLog distinct from platform-level audit.
- Separation of duties and approval history.
- Verify privacy, retention, security incidents, compliance, integrations and configuration.
- Do not assume every governance capability has a dedicated Prisma model.

---

## 5. PRIMARY MODEL OWNERSHIP REGISTER

The following assignments reproduce the Master Product Architecture v0.1.

| Area | Primary model count |
|---|---:|
| 01 — Command Centre | 0 |
| 02 — Institution Management | 3 |
| 03 — People and Community | 5 |
| 04 — Global Curriculum Centre | 14 |
| 05 — Academic Excellence | 6 |
| 06 — Assessment and Results | 8 |
| 07 — Curriculum Implementation and Student Pathways | 14 |
| 08 — Finance Centre | 2 |
| 09 — School Operations | 5 |
| 10 — Student Welfare | 1 |
| 11 — Communication | 1 |
| 12 — Governance and Security | 3 |
| **TOTAL** | **62** |

The total of 62 is inherited from the Master Product Architecture v0.1 and must be rechecked against the controlled Prisma schema before technical sign-off.

Cross-area use does not transfer model ownership:
- User is owned by People and Community and shared with Governance and Security.
- Student and Attendance are shared records consumed by Student Welfare.
- Proposed future model concepts are not part of the 62-model ownership register unless separately approved.

## 6. CROSS-AREA DEPENDENCIES

| Dependency | Architectural relationship |
|---|---|
| Institution Management → all institution-scoped areas | Institution, campus and academic-year context establishes operational boundaries. |
| People and Community → people-facing areas | Shared identity and person records support school workflows. |
| Global Curriculum Centre → Curriculum Implementation | Global definitions are adopted and configured by institutions and campuses. |
| Curriculum Implementation → Academic Excellence | Institutional grade and subject offerings inform teaching structures. |
| Academic Excellence → Assessment and Results | Classes, subjects, teachers and academic activity inform assessment workflows. |
| People and Community → Finance Centre | Student and parent relationships support fee account workflows. |
| People and Community → Student Welfare | Student identity and relationships anchor welfare records. |
| Communication ← operational areas | Events and operational changes may trigger communications. |
| Governance and Security → all areas | Identity, access, policy, audit and configuration govern platform use. |
| Command Centre ← all areas | Dashboards aggregate operational information under role and scope controls. |

## 7. SPECIFICATION MATURITY SNAPSHOT

| Areas | Current recorded position | Outstanding work |
|---|---|---|
| 01–03 | Defined in master architecture | Consolidate detailed specifications and acceptance criteria. |
| 04 | Defined and governed by approved curriculum architecture | Link controlled decisions and technical evidence. |
| 05–06 | Defined in master architecture | Consolidate specifications and verify routes, UI, permissions and workflows. |
| 07 | Defined and governed by approved curriculum architecture and migration plan | Link decisions and verify evidence without initiating migrations. |
| 08 | Defined in master architecture | Consolidate finance specification and verify financial controls. |
| 09–12 | Detailed module hierarchies developed in working discussions | Create controlled specifications, complete technical verification and obtain formal approval. |

No area is marked technically verified or fully implemented by this register. Those statuses require evidence-based review.

## 8. TECHNICAL VERIFICATION EVIDENCE

Each area should be verified against applicable evidence:

1. Exact Prisma model definitions, relations, indexes and constraints.
2. Backend route files and route-registration points.
3. Authentication and authorisation middleware.
4. Institution and campus context enforcement.
5. Frontend navigation, pages, forms, tables and workflows.
6. Validation, lifecycle transitions, archival and deletion behaviour.
7. Audit events and historical record handling.
8. Relevant tests, execution results and known limitations.
9. Evidence date and reviewer.
10. Outstanding defects, risks and decisions.

A model's presence in schema.prisma is not sufficient evidence of a complete feature.

## 9. OUTSTANDING ARCHITECTURE WORK

- Consolidate controlled detailed specifications for Areas 01–08.
- Convert working specifications for Areas 09–12 into controlled documents or an approved specification package.
- Assign stable document identifiers.
- Record formal approval decisions and exact approved versions.
- Complete cross-area dependency and interface reviews.
- Verify model ownership and relationships against the controlled Prisma schema.
- Verify backend, frontend, permissions and workflows.
- Record unresolved architecture decisions and owners.
- Establish traceability from product requirements to acceptance criteria and later implementation work packages.

## 10. CHANGE CONTROL

Changes must:
- Preserve the approved Master Product Architecture and higher-level decisions.
- Identify the exact section and reason for change.
- Record the source decision or evidence.
- Distinguish proposed, reviewed, approved and implemented states.
- Receive applicable review and approval before becoming authoritative.
- Use a new controlled version for material changes.
- Preserve prior approved versions.

Changes to model ownership, domain boundaries, curriculum governance, institution/campus authority, security policy or cross-area dependencies require review against governing architecture documents.

## 11. APPROVAL RECORD

| Approval item | Record |
|---|---|
| Document version | 0.1 |
| Current status | DRAFT — FOR REVIEW |
| Prepared date | 7 December 2026 |
| Product architecture review | Pending |
| Technical architecture review | Pending |
| Governance approval | Pending |
| Approval reference | Pending |
| Implementation authorisation | NOT AUTHORISED |

Approval of this register will establish a product-area specification tracking baseline only. It will not authorise implementation, schema changes, database migrations, SQL execution, source-code changes or deployment.

## 12. FINAL STATUS DECLARATION

This document is a draft register subordinate to the EduNexa Master Product Architecture v0.1. It records the twelve product areas, primary model ownership assignments, known dependencies and current specification maturity.

It does not certify that all listed capabilities are implemented, technically verified, secure or operational. It does not replace approved technical architecture documents or grant implementation authority.

**CURRENT STATUS: DRAFT — FOR REVIEW.**

**IMPLEMENTATION STATUS: NOT AUTHORISED.**
