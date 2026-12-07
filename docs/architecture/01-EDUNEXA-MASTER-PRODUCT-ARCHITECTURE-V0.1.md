# EDUNEXA MASTER PRODUCT ARCHITECTURE

## Global School Management and Education Ecosystem

**Document status:** APPROVED  
**Version:** 0.1  
**Approval date:** 7 December 2026  
**Document identifier:** Pending governance assignment  
**Product:** EduNexa  
**Original institutional reference:** Caring Heart Secondary School, Uganda  
**Implementation status:** NOT AUTHORISED

---

## 1. Purpose and authority

This document consolidates EduNexa's twelve proposed product areas into one coherent product architecture.

It establishes:

- The product's overall structure.
- The responsibilities of each product area.
- The ownership of the existing 62 Prisma models.
- Relationships and dependencies between product areas.
- The distinction between existing foundations, partial implementations and proposed capabilities.
- Architectural principles and future acceptance criteria.

This document is supplementary to the existing approved architecture baseline. It does not replace or modify:

1. `docs/architecture/00-EDUNEXA-ARCHITECTURE-BLUEPRINT-AND-DEVELOPMENT-CONSTITUTION-V1.0.md`
2. `docs/architecture/global-governance/V1.0/00-MASTER-ARCHITECTURE.md`
3. Approved curriculum architecture documents ENX-TECH-CURRICULUM-001, ENX-TECH-CURRICULUM-002, ENX-TECH-CURRICULUM-003 and ENX-TECH-CURRICULUM-004.

Where this product architecture appears to conflict with an approved governance or technical architecture decision, the approved governing document takes precedence. Conflicts must be identified and resolved through the established architecture governance process.

This document does not authorise implementation.

## 2. Product vision

EduNexa is intended to become a complete intelligent school operating system that grows into a global education ecosystem.

It should serve different educational institutions, countries, curricula, education systems and institutional structures.

EduNexa is not designed exclusively for one school or one national education system.

The product must support:

- Multiple institutions.
- Multiple campuses.
- Different institution types.
- Different national and international curricula.
- Multiple curricula within an institution.
- Different academic structures and calendars.
- Flexible institutional roles and permissions.
- Connected academic, financial, operational and administrative workflows.
- Global governance with institution-level operational independence.

Caring Heart Secondary School remains an institutional customer and tenant reference. EduNexa is the wider product platform.

## 3. Architectural principles

The following principles guide all twelve product areas.

### 3.1 Global platform, independent institutions

Institutions operate within a shared platform but retain their own institutional records, operational responsibilities and delegated authority.

### 3.2 Multi-institution and multi-campus architecture

Institution and campus context must be respected throughout applicable operations.

### 3.3 Clear ownership

Every core record must have a defined primary product owner. Shared use does not create duplicate ownership.

### 3.4 One source of truth

Product areas must consume authoritative records from their owning domains rather than creating competing copies.

### 3.5 Configurable educational systems

EduNexa must not assume that all institutions use identical curricula, grade structures, assessment policies or academic calendars.

### 3.6 Controlled governance

Review, approval, publication, adoption and operational execution must remain distinct stages where applicable.

### 3.7 Historical integrity

Important academic, financial, institutional and governance histories must be preserved.

### 3.8 Security by design

Identity, authority, permission evaluation, institutional boundaries and sensitive-data protection must be considered in every module.

### 3.9 Evidence-based implementation

A database model is not proof of a completed feature. A backend endpoint is not proof of a complete user-facing workflow.

### 3.10 Controlled implementation

Architecture approval, work-package approval and implementation authorisation are separate decisions.

## 4. The twelve product areas

### Area 01 — Command Centre

**Purpose:** Provide institutional and platform-level intelligence, operational visibility and decision support.

Proposed capabilities:

- Institutional dashboard.
- Platform administration overview.
- Institutional performance summaries.
- Academic intelligence.
- Financial intelligence.
- Operational intelligence.
- Student population summaries.
- Alerts and exceptions.
- Cross-module insights.
- Executive reporting.

**Model ownership:** No dedicated Prisma models currently assigned.

The Command Centre is an aggregation and decision-support environment. It consumes information from the other product areas.

It must respect platform, institution, campus and user permissions when displaying information.

### Area 02 — Institution Management

**Purpose:** Manage the institutional structures and academic operating context in which EduNexa operates.

Proposed capabilities:

- Institution registry.
- Institution profiles.
- Campus management.
- Institution configuration.
- Academic year management.
- Institution activation and status.
- Campus configuration.
- Institutional operating settings.
- Institution-level reporting.

**Primary models:**

- `Institution`
- `Campus`
- `AcademicYear`

**Important boundary:** Institution Management defines institutional structures and operating context. It does not own global curriculum definitions or daily classroom operations.

### Area 03 — People and Community

**Purpose:** Manage the people who participate in educational institutions.

Proposed capabilities:

- Student management.
- Parent and guardian management.
- Staff management.
- User and account management.
- Admissions and enrolment.
- Student profiles and history.
- Parent-student relationships.
- Employment information.
- Account activation and suspension.
- Institutional community records.

**Primary models:**

- `User`
- `Student`
- `Staff`
- `Parent`
- `ParentStudent`

**Approved product requirement:** Admissions must support both online applications and direct school registration through one central admissions workflow.

The proposed common lifecycle is:

Application received → review → document verification → admission decision → offer and acceptance → enrolment confirmation → student record creation or activation → class and campus allocation.

Application submission and approval must not automatically be treated as completed enrolment.

The full admissions application, document verification, offer and acceptance workflow has not been verified in the current implementation.

### Area 04 — Global Curriculum Centre

**Purpose:** Define, maintain and govern curriculum structures and educational standards from different jurisdictions and curriculum authorities.

Proposed capabilities:

- Curriculum authority registry.
- Curriculum registry.
- Curriculum version management.
- Education-level definitions.
- Grade-level structures.
- Curriculum subject frameworks.
- Subject requirements.
- Compulsory and optional subjects.
- Elective frameworks.
- Subject compatibility rules.
- Curriculum change history.
- Review and approval.
- Curriculum version transitions.

**Primary models:**

- `CurriculumAuthority`
- `Curriculum`
- `CurriculumVersion`
- `CurriculumVersionChange`
- `CurriculumVersionReview`
- `CurriculumVersionApproval`
- `CurriculumEducationLevel`
- `GradeLevel`
- `CurriculumSubject`
- `CurriculumSubjectRequirement`
- `CurriculumElectiveGroup`
- `CurriculumElectiveGroupSubject`
- `CurriculumSubjectCompatibilityRule`
- `CurriculumVersionTransition`

**Important boundary:** This area defines global curriculum standards. It does not directly manage the daily teaching arrangements of an institution.

The existing Prisma foundations are substantial, but a complete global curriculum administration interface and operational publishing workflow have not been verified.

### Area 05 — Academic Excellence

**Purpose:** Manage the institution's daily teaching and learning environment.

Proposed capabilities:

- Academic structure.
- Class management.
- Subject management.
- Class-subject allocation.
- Teacher assignments.
- Timetable management.
- Student attendance.
- Teaching activities.
- Assignments and homework.
- Learning progress monitoring.
- Academic operational reporting.

**Primary models:**

- `ClassRoom`
- `Subject`
- `ClassSubject`
- `TeacherAssignment`
- `Attendance`
- `Assignment`

**Important boundary:** Academic Excellence delivers teaching and learning using the curriculum and subject structures made available through Curriculum Implementation and Student Pathways.

Existing class, subject, attendance and assignment foundations are present. Full class-subject allocation, teacher assignment and timetable workflows require verification.

### Area 06 — Assessment and Results

**Purpose:** Manage institutional assessment, examinations, marks, grading, result processing and publication.

Proposed capabilities:

- Assessment configuration.
- Grading scales.
- Assessment categories.
- Assessment schemes.
- Assessment scheduling.
- Examination management.
- Marks entry.
- Marks validation.
- Result calculation.
- Result approval.
- Report cards.
- Results publication.
- Academic performance analysis.
- National and external examination records.

**Primary models:**

- `Exam`
- `ExamMark`
- `GradingScale`
- `AssessmentCategory`
- `AssessmentSchedule`
- `AssessmentScheme`
- `AssessmentSchemeCategory`
- `AssessmentSchemeItem`

**Important architectural rule:** Marks entry, result processing, approval and publication must remain separate controlled stages.

The existing examination, grading-scale and assessment-category foundations have backend and frontend support. Assessment scheme and schedule backend foundations exist, but their complete frontend workflows have not been verified. Complete marks processing, report cards and results publication have not been verified.

### Area 07 — Curriculum Implementation and Student Pathways

**Purpose:** Connect global curriculum standards to institutional adoption, operational subject offerings and individual learner pathways.

Proposed capabilities:

- Curriculum adoption.
- Curriculum version selection.
- Institutional education levels.
- Institutional grade configuration.
- Campus education levels and grades.
- Subject offerings.
- Compulsory and elective subject availability.
- Student subject selection.
- Subject selection validation.
- Learner pathways.
- Subject change requests.
- Curriculum version migration.
- Implementation monitoring.

**Primary models:**

- `InstitutionCurriculum`
- `InstitutionEducationLevel`
- `InstitutionGradeLevel`
- `CampusGradeLevel`
- `CampusEducationLevel`
- `InstitutionSubjectOffering`
- `CurriculumVersionTransitionReview`
- `CurriculumVersionTransitionApproval`
- `CurriculumVersionTransitionEvent`
- `CurriculumSubjectMapping`
- `StudentSubjectSelection`
- `StudentSubjectSelectionEvent`
- `StudentSubjectChangeRequest`
- `StudentSubjectChangeRequestEvent`

**Important boundary:** This area implements adopted curriculum structures. It does not redefine the global curriculum standards maintained in Area 04.

Curriculum migration must preserve historical learner records and approved historical versions.

The existing models provide database foundations, but complete institutional adoption, subject-selection and migration workflows remain unverified.

### Area 08 — Finance Centre

**Purpose:** Manage institutional billing, payments, collections, financial controls and reporting.

Proposed capabilities:

- Fee configuration.
- Student billing.
- Invoice generation.
- Bulk invoicing.
- Payment recording.
- Payment verification.
- Receipts.
- Discounts and exemptions.
- Scholarships and bursaries.
- Refunds and reversals.
- Bank and mobile money reconciliation.
- Financial reporting.
- External payment integrations.

**Primary models:**

- `FeeInvoice`
- `FeePayment`

Existing backend foundations include invoice creation, payment recording, payment-method tracking, outstanding-balance handling, payment-reference uniqueness and transactional payment processing.

The payment endpoint is not yet integrated into the current frontend workflow. Fee configuration, receipt generation, refunds and reconciliation require further verification.

### Area 09 — School Operations

**Purpose:** Manage institutional resources and operational services.

Proposed capabilities:

- Library management.
- Boarding management.
- Transport management.
- Facilities management.
- Asset management.
- Maintenance management.
- Operational inventory.
- Resource allocation.
- Operational reporting.

**Primary models:**

- `Book`
- `LibraryLoan`
- `BoardingHouse`
- `BoardingAssignment`
- `Vehicle`

Boarding has a substantial existing backend and frontend workflow, including house management, assignments, eligibility, transfers, discharges and history.

Books and vehicles have generic resource foundations. A complete library-loan workflow and full transport management workflow have not been verified.

Facilities, asset management, maintenance and inventory capabilities are proposed and require further architecture and model assessment.

### Area 10 — Student Welfare

**Purpose:** Support learner wellbeing, safeguarding, discipline, inclusion and personal development.

Proposed capabilities:

- Discipline management.
- Safeguarding.
- Counselling.
- Health and wellbeing support.
- Student support plans.
- Inclusion and accessibility.
- Positive behaviour recognition.
- Mentorship.
- Welfare case management.
- Welfare monitoring.

**Primary model:**

- `DisciplineCase`

Student identity and attendance records are shared from People and Community and Academic Excellence respectively.

The `DisciplineCase` model exists, but a complete discipline workflow and wider safeguarding, counselling and health-management capabilities have not been verified.

Sensitive welfare information must have stronger confidentiality controls than ordinary administrative records.

### Area 11 — Communication

**Purpose:** Connect institutions, staff, learners and parents through controlled communication services.

Proposed capabilities:

- Announcements.
- Parent communication.
- Student notifications.
- Staff communication.
- Direct messaging.
- In-app notifications.
- Email and SMS.
- Mobile push notifications.
- Events and calendar notices.
- Communication templates.
- Delivery and engagement reporting.

**Primary model:**

- `Announcement`

The existing announcement backend and frontend foundations support institution-scoped announcements and audience filtering.

Direct messaging, external delivery services, delivery tracking, event management and notification preferences have not been verified.

### Area 12 — Governance and Security

**Purpose:** Govern platform authority, institutional permissions, identity protection, auditability, privacy and compliance.

Proposed capabilities:

- Platform governance.
- Institution governance.
- Identity and account security.
- Roles and permissions.
- Institution membership.
- Campus access.
- Audit and accountability.
- Data protection and privacy.
- Security monitoring.
- Compliance management.
- Integration governance.
- Controlled system configuration.

**Primary models:**

- `InstitutionMembership`
- `CampusAccess`
- `AuditLog`

**Shared identity model:** `User`, primarily owned by People and Community.

Existing foundations include platform roles, institution memberships, campus access, authentication, institution-context middleware, permission middleware and audit logging.

A unified permission catalogue, comprehensive administration interface, advanced security monitoring and compliance management require further verification.

---

## 5. Reconciled Prisma model ownership register

The existing inventory contains exactly 62 distinct Prisma models.

Each model is assigned one primary product owner below. Shared relationships are documented separately and do not create duplicate ownership.

### 5.1 Ownership summary

| Product area | Primary model count |
|---|---:|
| 01. Command Centre | 0 |
| 02. Institution Management | 3 |
| 03. People and Community | 5 |
| 04. Global Curriculum Centre | 14 |
| 05. Academic Excellence | 6 |
| 06. Assessment and Results | 8 |
| 07. Curriculum Implementation and Student Pathways | 14 |
| 08. Finance Centre | 2 |
| 09. School Operations | 5 |
| 10. Student Welfare | 1 |
| 11. Communication | 1 |
| 12. Governance and Security | 3 |
| **TOTAL** | **62** |

### 5.2 Complete model register

**Area 02 — Institution Management (3)**

1. `Institution`
2. `Campus`
3. `AcademicYear`

**Area 03 — People and Community (5)**

4. `User`
5. `Student`
6. `Staff`
7. `Parent`
8. `ParentStudent`

**Area 04 — Global Curriculum Centre (14)**

9. `CurriculumAuthority`
10. `Curriculum`
11. `CurriculumVersion`
12. `CurriculumVersionChange`
13. `CurriculumVersionReview`
14. `CurriculumVersionApproval`
15. `CurriculumEducationLevel`
16. `GradeLevel`
17. `CurriculumSubject`
18. `CurriculumSubjectRequirement`
19. `CurriculumElectiveGroup`
20. `CurriculumElectiveGroupSubject`
21. `CurriculumSubjectCompatibilityRule`
22. `CurriculumVersionTransition`

**Area 05 — Academic Excellence (6)**

23. `ClassRoom`
24. `Subject`
25. `ClassSubject`
26. `TeacherAssignment`
27. `Attendance`
28. `Assignment`

**Area 06 — Assessment and Results (8)**

29. `Exam`
30. `ExamMark`
31. `GradingScale`
32. `AssessmentCategory`
33. `AssessmentSchedule`
34. `AssessmentScheme`
35. `AssessmentSchemeCategory`
36. `AssessmentSchemeItem`

**Area 07 — Curriculum Implementation and Student Pathways (14)**

37. `InstitutionCurriculum`
38. `InstitutionEducationLevel`
39. `InstitutionGradeLevel`
40. `CampusGradeLevel`
41. `CampusEducationLevel`
42. `InstitutionSubjectOffering`
43. `CurriculumVersionTransitionReview`
44. `CurriculumVersionTransitionApproval`
45. `CurriculumVersionTransitionEvent`
46. `CurriculumSubjectMapping`
47. `StudentSubjectSelection`
48. `StudentSubjectSelectionEvent`
49. `StudentSubjectChangeRequest`
50. `StudentSubjectChangeRequestEvent`

**Area 08 — Finance Centre (2)**

51. `FeeInvoice`
52. `FeePayment`

**Area 09 — School Operations (5)**

53. `Book`
54. `LibraryLoan`
55. `BoardingHouse`
56. `BoardingAssignment`
57. `Vehicle`

**Area 10 — Student Welfare (1)**

58. `DisciplineCase`

**Area 11 — Communication (1)**

59. `Announcement`

**Area 12 — Governance and Security (3)**

60. `InstitutionMembership`
61. `CampusAccess`
62. `AuditLog`

**Reconciliation result:** 62 unique models, 62 primary ownership assignments, zero duplicate ownership assignments.

### 5.3 Shared model relationships

Primary ownership does not mean exclusive use.

Important shared models and relationships include:

- **User:** Identity and account infrastructure shared across the entire platform.
- **Student:** Learner identity primarily owned by People and Community; referenced by academics, assessment, finance, operations and welfare.
- **AcademicYear:** Owned by Institution Management; provides academic-period context across academic and institutional operations.
- **Subject:** Operationally owned by Academic Excellence; connected to curriculum definitions and institutional subject offerings.
- **CurriculumVersion:** Owned by Global Curriculum Centre; adopted and implemented through Area 07.
- **CurriculumVersionTransition:** Owned by Global Curriculum Centre, with implementation and transition workflows shared with Area 07.
- **Attendance:** Owned by Academic Excellence; may support welfare monitoring.
- **AuditLog:** Owned by Governance and Security; supports accountability across all areas.

Shared use must not create competing sources of truth.

---

## 6. Cross-area architecture and dependencies

The twelve areas form one connected system.

### 6.1 Global curriculum to classroom

Global Curriculum Centre → Curriculum Implementation and Student Pathways → Academic Excellence → Assessment and Results.

This is the core educational delivery chain.

### 6.2 Learner lifecycle

People and Community → Curriculum Implementation and Student Pathways → Academic Excellence → Assessment and Results → Student Welfare.

Finance Centre, Communication and School Operations support this lifecycle.

### 6.3 Institutional lifecycle

Institution Management → People and Community → Academic Excellence, Finance Centre, School Operations and other operational areas.

### 6.4 Governance across the platform

Governance and Security provides cross-cutting authority, access control, privacy and auditability.

### 6.5 Command Centre

Command Centre aggregates authorised information from all product areas and presents it according to the user's platform, institution and campus authority.

---

## 7. Current implementation evidence register

The following classification distinguishes verified foundations from unverified product capabilities.

**Evidence categories**

- **E1 — Substantial workflow:** A significant connected backend and frontend workflow has been verified.
- **E2 — Backend and frontend foundation:** Both sides exist, but this does not prove a complete workflow.
- **E3 — Backend foundation:** Backend endpoints or services exist, but complete frontend integration is missing or unverified.
- **E4 — Database foundation:** Prisma models exist, but operational routes and workflows are unverified.
- **E5 — Proposed or unverified:** No sufficient implementation evidence has been established.

| Area | Current evidence | Main gaps |
|---|---|---|
| Command Centre | E5 for full intelligence platform; basic dashboard exists | Global intelligence, detailed analytics and complete operational reporting |
| Institution Management | Database foundations; some context and campus controls exist | Complete institutional administration and academic-year workflows |
| People and Community | E2/E3 for student and staff management | Unified admissions, guardian management and full enrolment lifecycle |
| Global Curriculum Centre | E4 | Complete operational curriculum governance interface and workflows |
| Academic Excellence | E2/E3 for classes, subjects, attendance and assignments; E4 for some relationships | Class-subject allocation, teacher assignment, timetables and advanced learning workflows |
| Assessment and Results | E2 for examinations, grading scales and categories; E3 for schemes and schedules; E4 for marks | Marks workflow, result calculation, approvals, report cards and publication |
| Curriculum Implementation and Student Pathways | E4 | Complete adoption, subject selection, pathway and migration workflows |
| Finance Centre | E2 for invoice foundations; E3 for payment processing | Frontend payment integration, receipts, fee structures, refunds and reconciliation |
| School Operations | E1 for substantial boarding workflows; E2 for books and vehicles; E4 for library loans | Complete library and transport workflows; facilities, assets and inventory |
| Student Welfare | E4 for DisciplineCase | Discipline workflow, safeguarding, counselling and wider welfare management |
| Communication | E2 for announcements | Messaging, external channels, notifications and delivery tracking |
| Governance and Security | E2/E3 foundations for identity, memberships, campus access and audit | Unified permission catalogue, advanced security, privacy and compliance workflows |

These classifications reflect the implementation evidence reviewed so far, not a final comprehensive source-code audit.

A feature must not be described as operational merely because its model exists or because an endpoint has been created.

---

## 8. Product navigation principles

The twelve areas establish the top-level product architecture, but they do not require every database model to become a navigation item.

Navigation must distinguish:

1. Primary product workspaces.
2. Operational modules.
3. Configuration and administration.
4. Governance and approval workflows.
5. Reports and analytics.
6. Shared platform services.

Menus must reflect user responsibilities and permissions.

The Command Centre should provide the user's starting workspace, with access to the other areas determined by their authority.

---

## 9. Global acceptance criteria

The complete EduNexa platform should eventually satisfy the following criteria.

### Institutional architecture

- Multiple institutions and campuses.
- Institution-specific configuration.
- Campus-specific access boundaries.
- Flexible academic years and structures.

### Educational architecture

- Multiple curriculum systems.
- Version-controlled curriculum definitions.
- Institutional curriculum adoption.
- Flexible subject offerings and pathways.
- Connected teaching, assessment and results.

### Operational architecture

- Connected student and staff management.
- Financial accountability.
- Operational resource management.
- Student welfare and communication.

### Governance architecture

- Platform and institutional authority separation.
- Consistent permission evaluation.
- Auditability.
- Historical integrity.
- Privacy and security controls.
- Jurisdiction-aware compliance.

### Product experience

- Consistent global product identity.
- Role-aware dashboards.
- Clear navigation.
- Consistent design language.
- Responsive user experience.
- Accessible workflows.

---

## 10. Remaining architecture and verification work

Before implementation planning, the following must be completed:

1. Verify all 62 models against the current Prisma schema.
2. Verify primary ownership and shared relations against the actual schema.
3. Complete route registration and frontend integration mapping.
4. Verify role and permission enforcement for every sensitive workflow.
5. Identify missing relationships, workflow states and required validations.
6. Identify missing models only after reviewing the existing schema and approved technical architecture.
7. Map product areas to dashboards and navigation.
8. Define visual and interaction standards.
9. Establish implementation dependencies and work packages.
10. Produce a controlled implementation-readiness report.

No new database models or source-code changes should be proposed merely to make the product architecture appear complete.

---

## 11. Transformation roadmap

The overall transformation remains organised into eight stages.

| Stage | Description | Status |
|---|---|---|
| 1 | Complete database inventory | Complete |
| 2 | Model-to-product mapping and verification | Substantially complete; verification ongoing |
| 3 | Product areas and workflow organisation | Twelve areas specified; consolidation in review |
| 4 | Dashboard redesign architecture | Not started |
| 5 | Navigation redesign architecture | Not started |
| 6 | Visual redesign architecture | Not started |
| 7 | Implementation preparation and readiness audit | Not started |
| 8 | Controlled implementation | Not authorised |

Stages 4–7 must produce controlled specifications and readiness evidence before any implementation work package is authorised.

Stage 8 requires separate explicit authorisation.

---

## 12. Governance and change control

This document is an approved supplementary architecture specification.

Its approval does not amend existing approved documents.

Any material change after approval must be documented and reviewed under the established governance process.

Approval of this document must not be interpreted as blanket permission to modify application code, Prisma schema, database records, infrastructure or deployments.

---

## 13. Final status declaration

**Document:** EduNexa Master Product Architecture  
**Version:** 0.1  
**Status:** APPROVED  
**Approval date:** 7 December 2026  
**Implementation:** NOT AUTHORISED  
**Database changes:** NOT AUTHORISED  
**Prisma changes:** NOT AUTHORISED  
**Source-code changes:** NOT AUTHORISED  
**Deployment changes:** NOT AUTHORISED

The architecture consolidates twelve product areas and assigns primary ownership to all 62 inventoried Prisma models.

It establishes the proposed global product structure and the evidence categories needed to distinguish existing functionality from future capabilities.

**End of Approved Document — Version 0.1**
