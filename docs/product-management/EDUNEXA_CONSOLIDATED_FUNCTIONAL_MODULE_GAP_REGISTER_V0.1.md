# EDUNEXA
## CONSOLIDATED FUNCTIONAL MODULE GAP REGISTER

**Document status:** Draft for Review  
**Version:** 0.1  
**Assessment reference date:** 7 December 2026  
**Product:** EduNexa — Global School Management Platform  
**Institutional reference environment:** Caring Heart Secondary School, Uganda  
**Scope:** 15 functional modules  
**Governance status:** Working assessment document; not an implementation authorisation

---

## 1. Purpose

This document consolidates the known functional, technical, workflow, integration, security and operational gaps across the 15 EduNexa functional modules.

It provides a single working reference for:

- Understanding the current state of each module.
- Identifying incomplete or unverified capabilities.
- Avoiding repeated assessments of previously reviewed modules.
- Organising future architecture and implementation preparation.
- Identifying dependencies between modules.
- Supporting evidence-based prioritisation.

This register consolidates previous module assessments and the approved EduNexa Master Product Architecture V0.1. It does not replace approved technical architecture, security remediation plans or curriculum implementation governance documents.

## 2. Assessment conventions

### 2.1 Evidence classifications

| Classification | Meaning |
|---|---|
| E1 | Substantial workflow evidence exists |
| E2 | Backend and frontend foundations exist |
| E3 | Backend foundation exists |
| E4 | Database foundation exists |
| E5 | Proposed or unverified capability |

These classifications describe the available evidence, not the overall quality or completeness of a module.

### 2.2 Gap classifications

- **Known gap:** A missing or incomplete capability identified in the previous assessment.
- **Verification required:** Evidence is insufficient to confirm operational completeness.
- **Future capability:** A planned product capability not yet established as implemented.
- **Security concern:** An authorisation, privacy, tenant-isolation or auditability matter requiring controlled review.

An unverified capability must not automatically be classified as absent.

---

# 3. Consolidated functional module gap register

## MODULE 01 — GLOBAL APPLICATION SHELL

**Purpose:** Provide the shared application environment, navigation, context awareness and consistent user experience.

**Known gaps and outstanding work:**

1. Complete role-aware navigation across all product modules.
2. Consistent institution and campus context handling throughout the application.
3. Reliable integration between frontend navigation and registered backend routes.
4. Consistent loading, empty, error, success and restricted-access states.
5. Responsive layouts across desktop, tablet and mobile.
6. Accessibility and consistent interaction patterns.
7. Clear handling of expired sessions and unauthorised access.
8. Consistent user profile, notification and account navigation.
9. Verification of all module entry points and route permissions.

**Evidence position:** Shared application foundations exist; complete navigation and route integration require further verification.

## MODULE 02 — COMMAND CENTRE

**Purpose:** Provide school leadership with a unified operational and decision-support dashboard.

**Existing evidence:** A basic dashboard endpoint and frontend dashboard are present. The known dashboard includes summary cards for students, staff, classes and unpaid invoices, announcements and recent students.

**Known gaps and outstanding work:**

1. Expand beyond the existing basic summary cards.
2. Introduce attendance, academic performance, assessment and operational indicators.
3. Provide role-aware dashboards for different institutional responsibilities.
4. Add actionable alerts, pending approvals and operational exceptions.
5. Develop trend analysis and historical comparisons.
6. Provide reporting and drill-down capabilities.
7. Correctly distinguish unavailable or restricted metrics from genuine zero values.
8. Verify announcement audience and campus filtering.
9. Verify privacy controls for recently displayed student information.
10. Verify ALL_CAMPUSES access end to end.
11. Establish clear ownership and definitions for dashboard metrics.

**Evidence position:** Basic dashboard foundation exists. Full institutional intelligence and analytics capabilities remain unverified or incomplete.

## MODULE 03 — STUDENT INFORMATION SYSTEM

**Purpose:** Manage the student lifecycle from admission to enrolment, progression and departure.

**Existing evidence:** Student backend routes support institution/campus-scoped listing, creation, updates and archiving. Basic student and parent self-view functionality exists.

**Known gaps and outstanding work:**

1. Complete admissions and application management.
2. Formalise admission review and approval workflows.
3. Complete enrolment and registration lifecycle management.
4. Develop comprehensive guardian and parent relationship management.
5. Complete student transfer, progression and withdrawal workflows.
6. Improve search, filtering and pagination beyond the existing 250-record list cap.
7. Verify class, campus and academic-year validation.
8. Align frontend deletion controls with backend archive behaviour.
9. Expand parent and student self-service capabilities.
10. Strengthen privacy controls for student records.
11. Establish comprehensive student history and change tracking.

**Evidence position:** Core student record foundations exist. Full admissions, guardian administration and lifecycle workflows are not evidenced as complete.

## MODULE 04 — STAFF MANAGEMENT

**Purpose:** Manage employees and their institutional employment lifecycle.

**Known gaps and outstanding work:**

1. Recruitment and applicant management.
2. Staff onboarding and employment documentation.
3. Qualification, certification and professional profile management.
4. Employment contracts and appointment history.
5. Role and responsibility assignment.
6. Campus-specific staff assignment and transfers.
7. Leave and absence management.
8. Performance appraisal and development.
9. Staff separation and exit workflows.
10. Clear staff access permissions and role governance.
11. Verification of campus-scoped staff access.
12. Improved staff search, filtering and pagination.
13. Complete staff audit and employment history.

**Evidence position:** Basic staff backend and frontend foundations exist. A complete human-resource management lifecycle is not evidenced.

## MODULE 05 — ACADEMIC MANAGEMENT

**Purpose:** Organise classes, subjects, teachers, learning activities and academic delivery.

**Existing evidence:** ClassRoom, Subject, ClassSubject, Attendance and Assignment foundations exist. The recorded baseline includes four classrooms, three subjects and nine ClassSubject records.

**Known gaps and outstanding work:**

1. Complete class-subject allocation workflows.
2. Complete teacher-to-class and teacher-to-subject assignment.
3. Timetable creation and management.
4. Timetable conflict detection.
5. Timetable approval and publication.
6. Improved class and subject management interfaces.
7. Complete academic-year integration.
8. Better linkage between academic structures and curriculum configuration.
9. Historical class and subject allocation tracking.
10. Broader teaching, learning and academic reporting workflows.

**Evidence position:** Core academic database and application foundations exist. Complete academic delivery workflows are not verified.

## MODULE 06 — ATTENDANCE MANAGEMENT

**Purpose:** Record, monitor and report student and staff attendance.

**Known gaps and outstanding work:**

1. Complete attendance capture workflows.
2. Attendance correction and amendment controls.
3. Review, approval and locking procedures.
4. Prevention of duplicate or conflicting attendance records.
5. Comprehensive daily, weekly and term attendance reports.
6. Absence and lateness monitoring.
7. Integration with parent notifications.
8. Integration with student welfare and discipline workflows.
9. Attendance analytics and trends.
10. Verification of institution and campus isolation.
11. Verification of write-route role and membership authorisation.
12. Consistent audit logging for attendance amendments.

**Security note:** Previously reviewed GET attendance access controls must not be treated as proof that all attendance write routes have been secured.

**Evidence position:** Attendance foundations exist. Complete operational workflows and write-path security require further evidence.

## MODULE 07 — ASSESSMENT AND EXAMINATIONS

**Purpose:** Manage examinations, assessments, marks, grading and results.

**Existing evidence:** Examination, grading scale, grading category, assessment scheme, assessment schedule and marks-related foundations exist.

**Known gaps and outstanding work:**

1. Complete assessment creation and configuration interfaces.
2. Complete marks-entry workflows.
3. Marks validation and moderation.
4. Controlled review and approval processes.
5. Result calculation and aggregation.
6. Management of missing marks and exceptional results.
7. Resits and supplementary assessment handling.
8. Report-card generation.
9. Result publication and controlled release.
10. Assessment schedule management interfaces.
11. Separation of marks entry, approval and publication responsibilities.
12. Historical assessment and result records.
13. Complete academic-year and class-subject validation.

**Evidence position:** Database and backend foundations exist, but the complete examination-to-publication lifecycle is not established.

## MODULE 08 — FINANCE AND ACCOUNTS

**Purpose:** Manage school charges, invoices, payments, balances and financial accountability.

**Existing evidence:** Invoice creation and payment-processing foundations exist. Previous inspection identified payment recording, payment-reference uniqueness and transactional payment handling.

**Known gaps and outstanding work:**

1. Complete fee structure configuration.
2. Fee categories and charge rules.
3. Student-specific charges and adjustments.
4. Discounts, scholarships, bursaries and exemptions.
5. Complete frontend payment integration.
6. Receipt generation and delivery.
7. Refunds and payment reversals.
8. Financial reconciliation.
9. Outstanding balance reporting.
10. Financial period and academic-year reporting.
11. Financial audit and transaction history.
12. Verification of institution ownership and campus scope on write routes.
13. Verification of write-route membership-role authorisation.
14. Correct handling of restricted financial dashboard information.

**Evidence position:** Core invoice and payment foundations exist. A complete school finance management system is not yet evidenced.

## MODULE 09 — GLOBAL CURRICULUM MANAGEMENT

**Purpose:** Support multiple national and international curricula through governed curriculum definitions, versions and adoption.

**Existing architectural evidence:** ENX-TECH-CURRICULUM-001, -002, -003 and -004 have been approved. The implementation and migration execution plan is approved, but implementation is not authorised.

**Known gaps and outstanding work:**

1. Complete curriculum authority management.
2. Curriculum catalogue and version governance.
3. Curriculum review, approval and publication workflows.
4. Complete curriculum education-level and grade configuration.
5. Subject catalogue and curriculum-specific subject definitions.
6. Subject requirements, electives and compatibility rules.
7. Curriculum adoption workflows for institutions.
8. Campus-level curriculum configuration.
9. Operational interfaces for curriculum governance.
10. Reconciliation of the proposed 16 model gaps.
11. Reconciliation of the 11 proposed enum types.
12. Review of the proposed 766-line Prisma semantic diff.
13. Resolve outstanding curriculum implementation dependencies.
14. Complete backup, isolated restore and rollback readiness evidence.
15. Preserve existing student, subject, class and academic-year records.
16. Prevent unintended automatic student transfers.

**Important baseline:** The existing NCDC curriculum record is `UGANDA_NATIONAL_CURRICULUM`, with internal EduNexa version `2026.1` in DRAFT status. The existing baseline includes four curriculum education levels and sixteen grade levels. Subject and requirements configuration remains incomplete.

**Governance position:** CUR-IMP-00 identifies the curriculum implementation baseline as NOT READY. Approved architecture and plans do not authorise schema changes, migrations or database writes.

## MODULE 10 — LIBRARY MANAGEMENT

**Purpose:** Manage library resources, borrowing, returns and circulation.

**Existing evidence:** Book-related application foundations and a LibraryLoan database foundation exist.

**Known gaps and outstanding work:**

1. Complete book catalogue management.
2. Manage multiple physical copies and inventory.
3. Book issue and return workflows.
4. Renewals and reservations.
5. Overdue tracking and notifications.
6. Lost and damaged book management.
7. Borrower eligibility and borrowing limits.
8. Library search and filtering.
9. Library circulation reports.
10. Librarian permissions and controlled administrative functions.
11. Verification of the complete library loan lifecycle.

**Evidence position:** Basic book and library-loan foundations exist. Full library circulation operations are not verified.

## MODULE 11 — BOARDING MANAGEMENT

**Purpose:** Manage boarding houses, student accommodation and residential administration.

**Existing evidence:** Substantial boarding workflow foundations exist, including house management, assignments, eligibility, transfers, discharges and history.

**Known gaps and outstanding work:**

1. Verify complete house capacity management.
2. Verify duplicate assignment prevention.
3. Verify student eligibility and accommodation validation.
4. Verify assignment history and transfer integrity.
5. Verify campus and academic-year relationships.
6. Strengthen links to student welfare and guardian communication.
7. Verify boarding reports and occupancy information.
8. Confirm appropriate role restrictions and audit history.

**Baseline:** Two boarding houses and zero assignments were recorded in the inspected database snapshot.

**Evidence position:** E1 — substantial workflow evidence exists. Remaining work is primarily verification and operational completeness assessment.

## MODULE 12 — TRANSPORT MANAGEMENT

**Purpose:** Manage school vehicles, routes, stops, schedules and student transport allocation.

**Existing evidence:** Vehicle database and application foundations exist.

**Known gaps and outstanding work:**

1. Route creation and management.
2. Stop and pickup-point management.
3. Transport schedules.
4. Student transport allocation.
5. Student allocation changes and history.
6. Vehicle capacity and availability controls.
7. Driver and transport personnel management.
8. Vehicle inspection and maintenance records.
9. Safety and incident reporting.
10. Transport fee integration where applicable.
11. Parent communication and transport notifications.
12. Transport utilisation and operational reporting.

**Evidence position:** Vehicle foundations exist. Complete transport operations are not verified.

## MODULE 13 — COMMUNICATION MANAGEMENT

**Purpose:** Coordinate institutional communication with staff, students, parents and other authorised stakeholders.

**Existing evidence:** Announcement backend and frontend foundations exist.

**Known gaps and outstanding work:**

1. Complete audience and campus targeting.
2. Verify announcement filtering for each intended audience.
3. Direct messaging between authorised users.
4. Notification preferences and user controls.
5. Read, delivery and acknowledgement tracking.
6. Email, SMS and push notification integration.
7. Communication templates.
8. Event and calendar communication.
9. Communication history and reporting.
10. Consent and privacy controls.
11. Failure handling and delivery monitoring.
12. Parent and guardian communication workflows.

**Evidence position:** Announcement functionality exists. A comprehensive multi-channel communication platform is not evidenced.

## MODULE 14 — WELFARE AND DISCIPLINE

**Purpose:** Support student wellbeing, safeguarding, counselling, discipline and appropriate intervention.

**Existing evidence:** DisciplineCase database foundation exists.

**Known gaps and outstanding work:**

1. Case intake and registration.
2. Case classification and prioritisation.
3. Investigation and evidence documentation.
4. Controlled decisions and disciplinary actions.
5. Review, appeal and closure workflows.
6. Safeguarding escalation procedures.
7. Counselling and student support records.
8. Health and wellbeing support coordination.
9. Special support and inclusion plans.
10. Confidentiality and restricted case access.
11. Appropriate parent or guardian disclosure.
12. Audit history and accountability.
13. Safe integration with attendance and student records.

**Evidence position:** Database foundation exists. A complete welfare, safeguarding and discipline management workflow is not verified.

## MODULE 15 — INSTITUTION SETTINGS AND ADMINISTRATION

**Purpose:** Configure institutional identity, campuses, academic periods, memberships and operational settings.

**Existing evidence:** Institution, Campus and AcademicYear database foundations exist. Membership and campus access foundations are present, with frontend institution and campus switchers.

**Known gaps and outstanding work:**

1. Complete institution administration workflows.
2. Campus creation, configuration and lifecycle management.
3. Academic-year creation, activation, closure and archival workflows.
4. Academic-year scope and campus relationship management.
5. Membership administration.
6. Role assignment and access-scope management.
7. Clear separation of platform roles and institution membership roles.
8. Campus-specific access administration.
9. Locale, timezone, currency and language configuration.
10. Institutional configuration audit history.
11. Complete verification of institution and campus switching.
12. End-to-end tenant isolation testing.
13. Consistent administrative permission enforcement.

**Evidence position:** Database, authentication and context foundations exist. Complete institution administration and academic-year management workflows remain unverified.

---

# 4. Cross-module gaps

The following concerns affect several modules and should be addressed as shared platform capabilities rather than repeatedly solved in isolation.

| Cross-module area | Consolidated gap |
|---|---|
| Tenant isolation | Consistent institution-level data ownership and isolation |
| Campus isolation | Consistent campus-level access and data filtering |
| Authorisation | Unified membership-role and permission enforcement |
| Frontend integration | Complete mapping of screens, actions and backend routes |
| Academic-year context | Consistent academic-year ownership and validation |
| Curriculum integration | Consistent curriculum, grade and subject relationships |
| Workflow governance | Defined states, approvals and separation of duties |
| Data integrity | Validation, duplicate prevention and referential integrity |
| Auditability | Consistent recording of sensitive operations |
| Privacy | Protection of student, parent, staff and financial information |
| Safeguarding | Appropriate confidentiality and escalation controls |
| Reporting | Consistent cross-module reporting and metric definitions |
| Performance | Pagination, filtering and scalable data access |
| Testing | Evidence-based functional, security and integration testing |
| Observability | Logging, monitoring and operational exception handling |
| User experience | Consistent navigation, responsive design and accessible workflows |

# 5. Priority classification

The following is a proposed prioritisation framework, not an approval to implement the listed work.

## P0 — Security, governance and data preservation

- Tenant and campus isolation.
- Membership-role authorisation.
- Sensitive data access controls.
- Financial and attendance write-path security.
- Auditability.
- Database backup and restore readiness.
- Migration safety and preservation of existing records.

## P1 — Core institutional and academic operations

- Student admissions and enrolment.
- Staff lifecycle management.
- Academic structures and timetable management.
- Attendance workflows.
- Assessment, results and report cards.
- Finance lifecycle.
- Curriculum governance and implementation readiness.
- Student welfare and safeguarding.

## P2 — Operational completeness and integration

- Library circulation.
- Transport operations.
- Communication and notifications.
- Boarding verification and reporting.
- Cross-module integration.
- Advanced institutional reporting.

## P3 — Product maturity and intelligence

- Advanced Command Centre analytics.
- Navigation refinement.
- Responsive and accessible experience.
- Advanced dashboards and trend analysis.
- Expanded user experience improvements.

Priorities should be revisited when dependencies and risk evidence are consolidated.

# 6. Recommended consolidation and delivery sequence

The recommended sequence is:

1. Preserve this consolidated register as the working reference for all 15 functional modules.
2. Maintain the distinction between the 15-module assessment lens and the approved 12-area Master Product Architecture.
3. Map each functional module and its gaps to the appropriate Master Product Architecture area.
4. Build a cross-module dependency and integration map.
5. Resolve security, tenant isolation and data-preservation readiness concerns.
6. Continue controlled architecture work for the dashboard, navigation and visual experience.
7. Conduct an implementation-readiness review for each proposed work package.
8. Require separate, explicit implementation authority before any controlled implementation begins.

## 6.1 Relationship to the approved eight-stage roadmap

| Stage | Workstream | Position |
|---|---|---|
| 1 | Complete database inventory | Complete |
| 2 | Model-to-product mapping and verification | Substantially complete; verification ongoing |
| 3 | Product areas and workflow organisation | Specified in Master Product Architecture V0.1 |
| 4 | Dashboard redesign architecture | Not started |
| 5 | Navigation redesign architecture | Not started |
| 6 | Visual redesign architecture | Not started |
| 7 | Implementation preparation and readiness audit | Not started |
| 8 | Controlled implementation | Not authorised |

This register supports the roadmap but does not independently authorise any stage or implementation activity.

# 7. Governance restrictions and limitations

This document is a consolidated working assessment.

It must be interpreted alongside:

- ENX-ARCH-CONST-001.
- ENX-TECH-CURRICULUM-001.
- ENX-TECH-CURRICULUM-002.
- ENX-TECH-CURRICULUM-003.
- ENX-TECH-CURRICULUM-004.
- ENX-TECH-CURRICULUM-005 draft, where applicable.
- ENX-IMP-CURRICULUM-001.
- CUR-IMP-00.
- ENX-SEC-GET-001.
- ENX-SEC-GET-09.
- ENX-TECH-TRACE-001.
- 01-EDUNEXA MASTER PRODUCT ARCHITECTURE V0.1.

The existence of an approved architecture, gap register or implementation plan does not constitute permission to modify the source code, Prisma schema, database, migrations or deployed environment.

No implementation, migration, SQL execution, database write, Prisma client generation or deployment is authorised by this document.

## 7.1 Limitations

- The register consolidates available assessment findings and evidence; it is not a fresh code audit.
- Some capabilities are marked for verification because available evidence does not establish their complete operation.
- The 15 functional modules are not identical to the 12 top-level areas in the approved Master Product Architecture.
- Priority classifications are proposed for planning and require governance review.
- No claim of operational readiness is made.

# 8. Conclusion

EduNexa has established meaningful foundations across its institutional, academic, financial, operational, curriculum and governance capabilities.

However, the existence of database models, backend routes or frontend screens does not by itself establish a complete operational school management system.

The next phase should focus on consolidating dependencies, closing security and data-readiness concerns, completing controlled architecture preparation and establishing verifiable acceptance criteria before implementation.

**Guiding principle:**

*Empowering Schools. Transforming Education. Connecting the World.*

**END OF DOCUMENT — VERSION 0.1 DRAFT**
# 9. Functional Module to Master Product Architecture Mapping

## 9.1 Purpose

EduNexa uses two complementary organisational structures:

- **15 functional modules:** The functional assessment and gap-tracking structure used in this document.
- **12 Master Product Architecture areas:** The approved top-level product organisation defined in 01-EDUNEXA MASTER PRODUCT ARCHITECTURE V0.1.

The two structures are related but are not interchangeable. A functional module may support multiple product areas, and a product area may incorporate capabilities from several functional modules.

This mapping preserves the original functional assessments while aligning future product planning with the approved architecture.

## 9.2 Mapping register

| No. | Functional module | Primary product area | Related product area(s) |
|---|---|---|---|
| 01 | Global Application Shell | Cross-cutting platform foundation | All 12 areas; Governance and Security |
| 02 | Command Centre | 01 — Command Centre | Governance and Security |
| 03 | Student Information System | 03 — People and Community | 07 — Curriculum Implementation and Student Pathways |
| 04 | Staff Management | 03 — People and Community | 12 — Governance and Security |
| 05 | Academic Management | 05 — Academic Excellence | 07 — Curriculum Implementation and Student Pathways |
| 06 | Attendance Management | 05 — Academic Excellence | 10 — Student Welfare |
| 07 | Assessment and Examinations | 06 — Assessment and Results | 05 — Academic Excellence |
| 08 | Finance and Accounts | 08 — Finance Centre | 01 — Command Centre; 12 — Governance and Security |
| 09 | Global Curriculum Management | 04 — Global Curriculum Centre | 07 — Curriculum Implementation and Student Pathways |
| 10 | Library Management | 09 — School Operations | 05 — Academic Excellence |
| 11 | Boarding Management | 09 — School Operations | 10 — Student Welfare |
| 12 | Transport Management | 09 — School Operations | 10 — Student Welfare |
| 13 | Communication Management | 11 — Communication | All areas where communication is required |
| 14 | Welfare and Discipline | 10 — Student Welfare | 03 — People and Community |
| 15 | Institution Settings and Administration | 02 — Institution Management | 12 — Governance and Security |

## 9.3 The 12 approved product areas

1. Command Centre
2. Institution Management
3. People and Community
4. Global Curriculum Centre
5. Academic Excellence
6. Assessment and Results
7. Curriculum Implementation and Student Pathways
8. Finance Centre
9. School Operations
10. Student Welfare
11. Communication
12. Governance and Security

## 9.4 Cross-cutting architecture considerations

### Global Application Shell

The Global Application Shell is treated as a shared platform foundation rather than a separate thirteenth product area. It provides common navigation, context awareness, authentication integration and consistent application behaviour across the 12 approved areas.

### Curriculum Implementation and Student Pathways

This product area is a cross-functional capability cluster. It depends on student records, academic structures, curriculum definitions, grade configuration, subject offerings, student subject selection and progression workflows.

It must not be treated as a duplicate of Global Curriculum Centre.

### Governance and Security

Governance and Security provides shared controls across the product. Its responsibilities include identity, institutional memberships, permissions, campus access, auditability, privacy and security governance.

It is not limited to the Institution Settings module.

## 9.5 Mapping governance

This mapping is a working alignment of the existing 15-module assessment structure to the approved 12-area architecture.

It does not create new product areas, change approved model ownership, authorise schema changes or approve implementation.

Any future changes to primary product ownership must be reconciled with the approved Master Product Architecture and its model ownership register.

**Mapping status:** Draft alignment for review.

---
**END OF DOCUMENT — VERSION 0.1 DRAFT**
