# EDUNEXA
## Integrity and Operational Readiness Assessment Framework

**Document ID:** ENX-GOV-READINESS-001  
**Version:** 1.0  
**Document Status:** Approved  
**Approval Date:** 5 December 2026  
**Implementation Status:** Not Authorised  
**Document Classification:** Platform Governance and Technical Assessment  
**Platform:** EduNexa — Global School Management  
**Assessment Milestone:** Milestone 5  
**Governing Standard:** ENX-ARCH-CONST-001 V1.0

---

## 1. Purpose

This framework establishes a controlled, evidence-based method for assessing EduNexa's integrity, security, operational resilience and readiness for future implementation.

Its purpose is to determine whether the existing architecture, governance arrangements, database structures, application foundations and operational safeguards provide a sufficiently reliable basis for controlled development.

The assessment is intended to identify strengths, deficiencies, unresolved risks, dependencies and outstanding decisions.

It does not presume that architectural approval automatically establishes technical readiness.

## 2. Assessment Objectives

The assessment shall:

1. Evaluate compatibility with the ratified EduNexa Architecture Blueprint and Development Constitution.
2. Examine the integrity of institutional, campus, academic and operational records.
3. Evaluate tenant isolation and institutional access boundaries.
4. Examine identity, authentication, authorisation and accountability arrangements.
5. Assess the integrity of versioning, provenance, review, approval and publication controls.
6. Evaluate auditability, operational resilience, backup and recovery preparedness.
7. Identify gaps between approved architecture, implemented structures and actual operational behaviour.
8. Establish evidence-based readiness criteria.
9. Produce a prioritised register of risks, dependencies and required decisions.
10. Establish the conditions that must be satisfied before implementation planning can be authorised.

## 3. Scope

The assessment covers the following domains.

### 3.1 Architecture and Governance Integrity

Examine:

- Compliance with the ratified Constitution.
- Compatibility with approved Architecture Decision Records.
- Preservation of approved architectural invariants.
- Consistency across governance documents.
- Document identification, versioning and change control.
- Separation of governance approval from implementation authorisation.

### 3.2 Database and Data Integrity

Examine:

- Database inventory and model coverage.
- Referential integrity and relationship constraints.
- Tenant-aware and campus-aware relationships.
- Unique constraints and index coverage.
- Required and optional data relationships.
- Migration history and schema alignment.
- Data-preservation risks.
- Existing records and their consistency.

### 3.3 Institutional Isolation and Security

Examine:

- Institution and campus boundaries.
- User membership and access scope.
- Campus-specific access arrangements.
- Authentication mechanisms.
- Role and permission enforcement.
- Tenant-aware API operations.
- Cross-institution data exposure risks.
- Platform-level versus institution-level privileges.

### 3.4 Academic and Institutional Readiness

Examine:

- Academic years and institutional calendars.
- Education levels and grade structures.
- Curriculum authorities and curriculum versions.
- Subject catalogues and requirements.
- Class and subject assignments.
- Assessment and grading structures.
- Student academic records.
- Curriculum adoption and activation dependencies.

### 3.5 Versioning, Provenance and Publication

Examine:

- Record identity and provenance.
- Version creation and transition rules.
- Review and approval workflows.
- Publication eligibility.
- Controlled supersession.
- Historical record preservation.
- Evidence linkage.
- Prevention of unauthorised publication or modification.

### 3.6 Auditability and Accountability

Examine:

- Audit event coverage.
- Actor identification.
- Institutional and campus context.
- Record history and traceability.
- Administrative accountability.
- Sensitive-operation monitoring.
- Evidence retention and retrieval.

### 3.7 Operational Resilience and Recovery

Examine:

- Backup arrangements.
- Backup verification.
- Recovery procedures.
- Database restoration preparedness.
- Service continuity.
- Failure handling.
- Data integrity after recovery.
- Operational monitoring and incident response.

## 4. Assessment Methodology

The assessment shall use a controlled evidence-based approach.

Each assessment finding must be assigned an evidence classification:

- **Verified:** Directly demonstrated by reliable evidence.
- **Partially Verified:** Some supporting evidence exists, but the full requirement has not been demonstrated.
- **Unverified:** Evidence is insufficient or unavailable.
- **Non-conformant:** Evidence demonstrates a failure to satisfy an applicable requirement.
- **Not Applicable:** The requirement does not apply to the assessed scope, with justification recorded.

The assessment must distinguish between:

1. Approved architectural requirements.
2. Existing implementation.
3. Observed database state.
4. Application runtime behaviour.
5. Operational procedures.
6. Proposed future capabilities.

An architectural document alone cannot establish that a software control is functioning. Likewise, the presence of a database constraint cannot independently establish that an API enforces tenant isolation.

## 5. Assessment Workstreams and Acceptance Criteria

### Workstream A — Governance and Architecture

Acceptance criteria:

- Governing documents are identifiable and version-controlled.
- Approved architectural decisions are traceable.
- No unresolved contradiction undermines a foundational invariant.
- Implementation authority remains separate from architectural approval.
- Proposed changes follow the established governance and supersession rules.

### Workstream B — Data and Database Integrity

Acceptance criteria:

- The live database inventory is documented.
- Schema-to-database differences are identified.
- Referential integrity findings are recorded.
- Tenant-aware constraints and indexes are assessed.
- Migration risks are documented with supporting evidence.
- Data-preservation concerns are classified and prioritised.

### Workstream C — Tenant Isolation and Security

Acceptance criteria:

- Institution and campus access boundaries are documented.

Authentication and authorisation responsibilities are distinguishable.

Critical API operations have demonstrable tenant-scoping requirements.

Privilege boundaries are documented.

Potential cross-tenant access paths are identified.

Security conclusions distinguish structural evidence from runtime verification.

Workstream D — Academic and Institutional Readiness

Acceptance criteria:

Institutional academic structures are identifiable.

Curriculum and grade-level dependencies are documented.

Academic record relationships are assessed.

Draft, approved and active academic configurations are distinguishable.

Missing data and incomplete operational structures are recorded.

Workstream E — Versioning and Publication Integrity

Acceptance criteria:

Version identity and provenance requirements are documented.

Review and approval transitions are traceable.

Publication controls are distinguishable from ordinary record updates.

Historical versions and supersession requirements are addressed.

Unauthorised transitions are included in the risk assessment.

Workstream F — Auditability and Accountability

Acceptance criteria:

Critical operations have defined audit requirements.

Actor and institutional context are identifiable.

Record traceability requirements are documented.

Audit coverage gaps are identified.

Retention and retrieval expectations are established.

Workstream G — Resilience and Recovery

Acceptance criteria:

Backup responsibilities are documented.

Backup existence is distinguished from verified recoverability.

Recovery objectives and procedures are defined or explicitly marked unverified.

Restoration integrity requirements are established.

Operational continuity risks are documented.

6. Evidence Register

Every material finding shall be recorded with:

Field

Requirement

Finding ID

Unique reference

Workstream

Relevant assessment domain

Requirement

Applicable governance or technical requirement

Evidence

Document, database result, code inspection or test evidence

Evidence date

Date collected

Classification

Verified, partially verified, unverified, non-conformant or not applicable

Risk

Associated operational or architectural risk

Dependency

Related requirement or unresolved decision

Recommendation

Proposed response

Approval status

Pending, approved or rejected

Evidence must be traceable to its source. Assumptions must never be presented as verified facts.

7. Risk Classification

Findings shall be classified according to severity.

Critical: A condition that could undermine foundational platform integrity, expose institutional data, or cause unacceptable loss of control.

High: A significant security, data integrity, governance or operational weakness requiring resolution before dependent implementation.

Medium: A material weakness that requires planned remediation or additional controls.

Low: A limited issue with manageable consequences.

Informational: An observation, dependency or improvement opportunity without an established material risk.

Each risk must also record likelihood, impact, affected components, evidence confidence and proposed treatment.

8. Assessment Deliverables

The completed milestone shall produce:

Consolidated Assessment Report.

Governance and Architecture Conformance Matrix.

Database and Data Integrity Findings Register.

Tenant Isolation and Security Findings Register.

Academic and Institutional Readiness Report.

Versioning and Publication Integrity Review.

Auditability and Accountability Findings.

Operational Resilience and Recovery Assessment.

Prioritised Risk Register.

Dependency and Decision Register.

Readiness Classification Report.

Recommendations for the next authorised project phase.

9. Overall Readiness Classification

The assessment shall assign one of the following outcomes:

Ready for Implementation Planning

The evidence demonstrates that foundational governance and technical dependencies are sufficiently understood and that no unresolved critical blocker prevents preparation of controlled implementation specifications.

This does not authorise implementation.

Conditionally Ready for Implementation Planning

The foundation is sufficiently understood to proceed with limited planning, subject to clearly documented conditions, dependencies and approval gates.

Not Ready for Implementation Planning

Critical gaps, unresolved architectural conflicts, significant security concerns or insufficient evidence prevent responsible planning.

Assessment Incomplete

The available evidence is insufficient to establish a defensible readiness classification.

No readiness outcome shall be assigned merely because an assessment document has been completed.

10. Change Control and Preservation

This framework must remain compatible with:

ENX-ARCH-CONST-001 V1.0.

The approved EduNexa Architecture Blueprint.

The Consolidated Architecture Decision Register V1.0.

The established governance document baseline.

Applicable approved architecture and development controls.

This document does not supersede or amend existing approved decisions.

Any proposed change to an approved architectural requirement must follow the applicable change-control and supersession procedures.

11. Authority and Implementation Boundaries

Approval of this framework, or completion of the assessment, shall not independently authorise:

Source-code modifications.

Prisma schema modifications.

Database migrations.

SQL execution that changes data or database structures.

Database writes or destructive operations.

Deployment or production configuration changes.

Activation of unfinished platform capabilities.

Changes to approved architectural invariants.

Any such activity requires separate, explicit authorisation under the governing EduNexa controls.

Read-only inspection may be conducted within the approved assessment scope.

12. Completion Conditions

Milestone 5 may be declared complete only when:

All defined workstreams have been assessed or explicitly marked incomplete.

Material findings have supporting evidence.

Unverified requirements are clearly identified.

Risks have been classified and prioritised.

Dependencies and unresolved decisions have been recorded.

Acceptance criteria have been evaluated.

The overall readiness classification is justified.

A final assessment report has been reviewed.

Required governance approval has been obtained.

13. Document Status

Version: 1.0
Status: Approved
Approval Date: 5 December 2026
Implementation Status: Not Authorised

This framework establishes the approved assessment method for EduNexa Milestone 5. It does not constitute evidence that the assessment has been executed or that the platform has achieved operational readiness.

END OF DOCUMENT

EduNexa — Global School Management
Governed architecture. Trusted records. Intelligent education infrastructure.