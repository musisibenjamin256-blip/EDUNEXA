# EDUNEXA VERSIONING INTEGRATION ARCHITECTURE
## ARCHITECTURE SPECIFICATION V1.0

## DOCUMENT CONTROL

| Attribute | Value |
|---|---|
| Document ID | ENX-GOV-VERSIONING-001 |
| Version | 1.0 |
| Status | Approved Architecture Baseline |
| Architecture Programme | EduNexa Global Governance Architecture |
| Approval Date | 2026-12-04 |
| Implementation Status | Not authorised |

---

# 1. PURPOSE

This document defines how version management integrates with the EduNexa Shared Central Governance Engine and specialised catalogue domains.

It establishes a consistent architecture for permanent record identity, domain-owned version histories, central governance coordination, exact-version approval, controlled publication, historical preservation and cross-domain version relationships.

The architecture ensures that the Governance Engine coordinates governance decisions without taking ownership of specialised catalogue version content.

# 2. APPROVED FOUNDATIONAL DECISION

**Stable Identity + Domain-Owned Versioning + Central Governance Coordination.**

This is the approved architecture approach.

The following nine decisions are binding:

| ID | Approved Decision |
|---|---|
| VI-001 | Governed records retain permanent stable identities |
| VI-002 | Specialised catalogue domains own their version histories |
| VI-003 | Governance references identify exact versions |
| VI-004 | Proposals, reviews and approvals bind to exact versions |
| VI-005 | Publication and supersession are centrally coordinated |
| VI-006 | Published versions are immutable and historical lineage preserved |
| VI-007 | Cross-domain version relationships are supported |
| VI-008 | Existing curriculum governance structures are preserved and evaluated for reuse |
| VI-009 | Version lifecycle actions integrate with Platform Audit |

# 3. SCOPE

This architecture applies to:

- Geographic Catalogue versions.
- Geographic boundary versions.
- Curriculum versions.
- Future central catalogue versions.
- Record corrections and amendments.
- Supersession and retirement.
- Effective-dated records.
- Cross-domain dependencies.
- Version approval and publication.
- Historical record resolution.

It does not replace domain-specific content models or institution adoption workflows.

# 4. CORE ARCHITECTURAL PRINCIPLES

## 4.1 Permanent Record Identity

A governed record shall have a stable identity independent of its versions.

The identity shall not change merely because:

- Its name changes.
- Its classification changes.
- Its content is corrected.
- Its status changes.
- A new version is published.
- It is superseded.
- It becomes historical.

A new version shall not automatically create a new permanent record identity.

A genuinely distinct record shall receive its own identity.

## 4.2 Domain-Owned Versioning

Each specialised catalogue remains responsible for its own version content and domain-specific version rules.

Examples:

- Geographic Catalogue owns geographic record and boundary versions.
- Curriculum Catalogue owns curriculum versions.
- Other registered domains own their specialised version structures.

The Governance Engine shall not duplicate specialised catalogue version content.

## 4.3 Central Governance Coordination

The Governance Engine coordinates:

- Version-related proposals.
- Reviews.
- Recommendations.
- Approvals.
- Publication eligibility.
- Publication authorisation.
- Supersession decisions.
- Historical governance references.
- Audit and provenance integration.

It shall coordinate without replacing domain ownership.

# 5. LOGICAL VERSIONING ARCHITECTURE

```mermaid id="v8n2q6"
flowchart TD
    A[Permanent Governed Record Identity]
    B[Specialised Domain Catalogue]
    C[Domain-Owned Version History]
    D[Governance Domain Adapter]
    E[Governed Record Reference]
    F[Proposal and Change Management]
    G[Review and Recommendation]
    H[Exact-Version Approval]
    I[Central Policy Evaluation]
    J[Publication Enforcement]
    K[Domain-Owned Publication Operation]
    L[Published Version]
    M[Supersession and Historical Lineage]
    N[Platform Audit and Provenance]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> J
    J --> K
    K --> L
    L --> M
    F --> N
    G --> N
    H --> N
    K --> N
    L --> N
    M --> N
```

# 6. VERSION IDENTITY AND RECORD REFERENCES

## 6.1 Stable Governed Record Reference

The Governance Engine shall maintain a stable reference to the specialised domain record.

The reference shall identify:

- Governance domain.
- Permanent governed record identity.
- Domain-owned record identity.
- Record classification.
- Registration context.
- Lifecycle state.
- Domain adapter.
- Reference validity.

The reference shall remain stable across versions unless the underlying record identity is formally determined to be invalid.

## 6.2 Exact-Version Reference

Where a governance action concerns a specific version, the reference shall identify:

- Permanent record identity.
- Domain version identity.
- Version number or equivalent domain identifier.
- Version status.
- Relevant effective dates.
- Domain identity.
- Integrity verification information where supported.

The Governance Engine shall not rely on a mutable "current version" pointer as sufficient evidence for historical decisions.

## 6.3 Historical Resolution

The system shall support resolution of:

- Current published version.
- Previous published versions.
- Superseded versions.
- Draft versions where authorised.
- Retired versions.
- Effective-dated versions.

Access to non-public versions shall remain restricted by permission and policy.

# 7. DOMAIN-OWNED VERSION HISTORY

Each domain shall define its own version content and lifecycle semantics.

The domain shall remain responsible for:

- Creating domain versions.
- Validating version content.
- Maintaining version identifiers.
- Maintaining version lineage.
- Defining domain-specific compatibility.
- Identifying effective dates.
- Preserving historical versions.
- Executing domain-specific publication.
- Resolving version references.

The Governance Engine shall coordinate governance state and decisions.

It shall not independently rewrite or fabricate domain-owned version histories.

# 8. VERSION LIFECYCLE

The architecture supports the following logical lifecycle:

```mermaid id="c5r8t1"
stateDiagram-v2
    [*] --> Draft
    Draft --> Submitted
    Submitted --> UnderReview
    UnderReview --> Recommended
    UnderReview --> ChangesRequested
    ChangesRequested --> Draft
    Recommended --> Approved
    Recommended --> Rejected
    Approved --> PublicationEligible
    PublicationEligible --> Published
    Published --> Superseded
    Published --> Retired
    Superseded --> Historical
    Retired --> Historical
```

This is a logical lifecycle. A domain may implement additional specialised states where they do not violate mandatory central governance controls.

# 9. EXACT-VERSION GOVERNANCE BINDING

## 9.1 Proposal Binding

Every version-related proposal shall identify the exact target record and the relevant current or proposed version.

## 9.2 Review Binding

Reviews shall identify the version actually examined.

A review of one version shall not automatically apply to a materially different version.

## 9.3 Approval Binding

Approvals shall identify the exact version or change they authorise.

An approval shall not be reused for an unrelated or modified version.

## 9.4 Publication Binding

Publication shall verify that the approved version remains the exact version being published.

If the version changes between approval and publication, the system shall reassess eligibility.

# 10. VERSION CREATION AND CHANGE MANAGEMENT

A new version may arise from:

- New information.
- Correction.
- Legal or regulatory change.
- Administrative change.
- Boundary change.
- Curriculum revision.
- Source verification.
- Domain policy requirement.
- Approved amendment.

Every new version shall preserve its relationship to the permanent record identity.

The domain shall validate the version's content and structural integrity before submission for governance.

The Governance Engine shall coordinate the required governance process.

# 11. IMMUTABILITY AND HISTORICAL PRESERVATION

## 11.1 Published Version Immutability

Published versions shall be treated as immutable historical states.

A correction shall create a new version rather than silently rewriting a published version.

## 11.2 Historical Preservation

The architecture shall preserve:

- Version identity.
- Version content or authoritative domain reference.
- Publication status.
- Effective dates.
- Source evidence.
- Governance decisions.
- Approval history.
- Publication history.
- Supersession relationships.
- Relevant audit evidence.

## 11.3 Historical Resolution

Authorised consumers shall be able to resolve the correct historical version for a given date or governance context.

Historical preservation shall not imply that every historical version remains selectable for current operations.

# 12. EFFECTIVE-DATED VERSIONING

Versioning shall distinguish publication time from the period during which a version is valid or applicable.

Where supported by a domain, the architecture shall distinguish:

- Creation timestamp.
- Submission timestamp.
- Approval timestamp.
- Publication timestamp.
- Effective-from date.
- Effective-to date.
- Supersession date.
- Retirement date.

The domain shall define the meaning and validation of its effective dates.

Overlapping or contradictory effective periods shall be detected according to domain policy.

# 13. SUPERSESSION AND SUCCESSION

A new version may supersede an earlier version of the same record.

The system shall preserve:

- Previous version.
- Successor version.
- Reason for supersession.
- Approval reference.
- Publication reference.
- Effective dates.
- Source evidence.
- Domain validation.
- Audit history.

Supersession shall not delete the previous version.

Where a record is replaced by a genuinely different record, the domain shall use an appropriate record relationship rather than pretending that the two records share one identity.

# 14. CROSS-DOMAIN VERSION RELATIONSHIPS

The architecture shall support dependencies between versions owned by different domains.

Examples include:

- Geographic versions referenced by education jurisdictions.
- Curriculum versions associated with education jurisdictions.
- Curriculum versions dependent on qualification frameworks.
- Official classification versions referenced by other catalogues.
- Domain records whose validity depends on another domain's published state.

## 14.1 Dependency Reference

A cross-domain dependency shall identify:

- Source domain.
- Source record identity.
- Source version identity.
- Target domain.
- Target record identity.
- Target version identity.
- Relationship type.
- Validity period.
- Dependency purpose.
- Validation status.

## 14.2 Dependency Change

When a dependent version changes, the affected domain shall evaluate the impact.

The Governance Engine shall coordinate required reviews and approvals.

A change in one domain shall not silently rewrite another domain's record.

## 14.3 Dependency Integrity

The system shall detect:

- Missing referenced versions.
- Invalid domain references.
- Retired dependencies.
- Incompatible versions.
- Circular dependencies where prohibited.
- Broken historical relationships.

# 15. CONCURRENT VERSION CHANGES

The architecture shall support controlled handling of concurrent changes.

It shall prevent:

- Lost updates.
- Silent replacement.
- Approval of stale versions.
- Duplicate version publication.
- Conflicting supersession.
- Inconsistent current-version resolution.

Where concurrent changes affect the same record, the domain shall apply controlled conflict resolution.

The Governance Engine shall require reassessment where the exact approved version is no longer current or valid for publication.

# 16. DOMAIN ADAPTER RESPONSIBILITIES

Each registered domain adapter shall provide controlled capabilities for:

- Resolving permanent record identity.
- Resolving exact version identity.
- Validating version existence.
- Validating domain-specific version rules.
- Returning relevant lifecycle information.
- Validating version compatibility.
- Coordinating authorised publication.
- Executing supersession.
- Resolving historical versions.
- Reporting operation outcomes.

Adapters shall not expose unrestricted mutation capabilities to the Governance Engine.

All operations shall respect domain ownership and permission boundaries.

# 17. GEOGRAPHIC CATALOGUE INTEGRATION

The Geographic Catalogue shall own:

- Geographic record identity.
- Geographic names and codes.
- Geographic status history.
- Geographic relationships.
- Boundary-version metadata.
- Boundary geometry references and storage.
- Geographic version lineage.

The Governance Engine shall coordinate proposals, review, approval, publication, supersession and audit.

Geographic boundary history is included in V1.0.

Geometry storage shall remain separate from boundary-version metadata, with future PostGIS compatibility.

Historical boundary versions shall remain resolvable.

# 18. CURRICULUM GOVERNANCE INTEGRATION

Existing curriculum governance structures shall be preserved and evaluated for reuse.

Relevant existing structures include:

- CurriculumVersion.
- CurriculumVersionChange.
- Review.
- Approval.
- InstitutionCurriculum.
- Transition structures.

The architecture shall avoid unnecessary duplication of existing curriculum version history.

The integration shall evaluate:

- Existing version identities.
- Existing change history.
- Review and approval relationships.
- Institution adoption.
- Transition lifecycle.
- Historical preservation.
- Compatibility with central governance references.

Existing curriculum governance foundations shall not be discarded merely to make the new Governance Engine appear uniform.

# 19. INSTITUTION ADOPTION BOUNDARY

Central publication and institution adoption are separate lifecycle concerns.

A centrally published version does not automatically mean every institution has adopted it.

Institutional adoption may involve:

- Institution eligibility.
- Applicable jurisdiction.
- Effective dates.
- Institution-specific transition.
- Local implementation readiness.
- Required approvals.
- Historical adoption records.

These activities shall remain institution-scoped and shall not alter the authoritative central catalogue version.

# 20. PLATFORM AUDIT INTEGRATION

Platform Audit shall record:

- Version creation registration.
- Version submission.
- Review decisions.
- Recommendations.
- Approval decisions.
- Approval invalidation.
- Publication attempts.
- Successful publication.
- Supersession.
- Retirement.
- Cross-domain dependency changes.
- Concurrency conflicts.
- Recovery and reconciliation.

Audit events shall identify the permanent record identity and exact version concerned.

Historical governance decisions shall remain traceable.

# 21. SOURCE AND PROVENANCE INTEGRATION

Version-specific provenance shall identify the sources supporting the exact version.

A source relationship attached to one version shall not automatically be assumed to support a later version.

The architecture shall preserve:

- Source identity.
- Source version.
- Governed record identity.
- Governed version identity.
- Evidence purpose.
- Verification state.
- Relevant location or reference.
- Verification decision.
- Historical relationship.

# 22. VERSION INTEGRITY AND RECOVERY

The architecture shall support:

- Referential integrity.
- Version uniqueness within applicable domain rules.
- Historical lineage verification.
- Immutable publication controls.
- Transaction consistency.
- Idempotent publication operations.
- Concurrency protection.
- Cross-domain dependency checks.
- Integrity monitoring.
- Backup and recovery.
- Reconciliation after interrupted operations.

Recovery shall not erase or silently rewrite historical governance decisions.

# 23. SECURITY AND ACCESS CONTROL

Version operations shall be protected by:

- Central protected permission definitions.
- Domain-specific authority.
- Context-aware backend authorisation.
- Least privilege.
- Separation of duties.
- Controlled adapter access.
- Restricted historical and draft access.
- Platform Audit.

An institution shall not gain authority to alter centrally governed versions merely because it consumes or adopts them.

# 24. ACCEPTANCE AND CONFORMANCE CRITERIA

The Versioning Integration Architecture is conformant when:

1. Every governed record has a stable permanent identity.
2. Specialised domains own their version histories.
3. The Governance Engine coordinates without duplicating domain-owned content.
4. Governance references resolve exact versions.
5. Reviews and approvals bind to exact versions.
6. Publication verifies the exact approved version.
7. Published versions are immutable.
8. Historical versions remain resolvable.
9. Supersession preserves lineage.
10. Effective dates are represented where applicable.
11. Cross-domain dependencies are traceable.
12. Concurrent changes are controlled.
13. Domain adapters enforce domain ownership.
14. Geographic boundary history is preserved.
15. Existing curriculum governance structures are preserved and evaluated.
16. Central publication remains separate from institution adoption.
17. Version-specific provenance is preserved.
18. Platform Audit records significant lifecycle actions.
19. Recovery preserves version and governance integrity.

# 25. IMPLEMENTATION BOUNDARY

This document establishes the approved Versioning Integration Architecture V1.0.

It does not authorise:

- Prisma schema changes.
- Database migrations.
- SQL execution.
- Database writes.
- Versioning service implementation.
- Domain adapter implementation.
- Curriculum migration or restructuring.
- Geographic catalogue implementation.
- Backend or frontend changes.
- Live publication.
- Destructive operations.

Any implementation requires separate explicit authorisation.

---

**END OF VERSIONING INTEGRATION ARCHITECTURE V1.0**