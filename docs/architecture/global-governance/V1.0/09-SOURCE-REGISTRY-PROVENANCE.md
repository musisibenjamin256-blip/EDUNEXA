# EDUNEXA SOURCE REGISTRY AND PROVENANCE
## ARCHITECTURE SPECIFICATION V1.0

## DOCUMENT CONTROL

| Attribute | Value |
|---|---|
| Document ID | ENX-GOV-SOURCE-001 |
| Version | 1.0 |
| Status | Approved Architecture Baseline |
| Architecture Programme | EduNexa Global Governance Architecture |
| Approval Date | 2026-12-04 |
| Implementation Status | Not authorised |

---

# 1. PURPOSE

This document defines the architecture for registering authoritative sources and preserving the evidence and provenance relationships supporting centrally governed EduNexa catalogue records.

It establishes how the platform identifies sources, tracks source versions, evaluates source reliability, verifies evidence and links exact source versions to exact catalogue record versions.

The architecture is intended to ensure that official catalogue information is traceable, explainable, historically defensible and subject to controlled governance.

# 2. APPROVED ARCHITECTURAL APPROACH

**Central Source Registry + Domain-Specific Provenance Links.**

The following nine decisions are approved and binding:

| ID | Approved Decision |
|---|---|
| SRP-001 | A central Source Registry provides permanent source identities |
| SRP-002 | Source versions remain individually traceable |
| SRP-003 | Sources are classified by authority and source type |
| SRP-004 | Source verification is distinct from catalogue approval |
| SRP-005 | Domain-specific provenance relationships remain specialised |
| SRP-006 | Evidence links identify exact source and catalogue versions |
| SRP-007 | Conflicting and superseded sources are preserved |
| SRP-008 | Source lifecycle integrates with the Governance Engine and Platform Audit |
| SRP-009 | Historical provenance is preserved subject to legal restrictions |

# 3. SCOPE

The architecture applies to:

- Government publications.
- Official geographic references.
- International standards.
- Legal and regulatory instruments.
- Education policies.
- Curriculum frameworks.
- Official administrative records.
- Research publications.
- Historical documents.
- Verified institutional references.
- Other evidence supporting centrally governed catalogue records.

It covers source registration, source versioning, verification, provenance relationships, conflicts, historical preservation and audit.

# 4. CORE ARCHITECTURAL PRINCIPLES

## 4.1 Central Source Identity

Every registered source shall have a permanent source identity.

The identity shall remain stable when:

- The source title changes.
- A new edition is released.
- A document is corrected.
- A publisher changes its presentation.
- A URL changes.
- The source is superseded or withdrawn.

A new edition or materially different publication shall be represented as a distinct source version or source identity according to the source classification rules.

## 4.2 Domain-Specific Provenance

The central registry shall manage source identity and common source metadata.

Specialised catalogue domains shall own their domain-specific evidence relationships.

For example:

- Geographic Catalogue maintains geographic evidence relationships.
- Curriculum Catalogue maintains curriculum evidence relationships.
- Other domains maintain provenance appropriate to their subject matter.

The Source Registry shall not replace specialised domain records or catalogue structures.

## 4.3 Exact-Version Evidence

Evidence shall identify the exact source version and the exact catalogue record version it supports.

A source relationship supporting one catalogue version shall not automatically be assumed to support a later version.

## 4.4 Verification Is Not Approval

Source verification determines whether a source is authentic, accessible, reliable and appropriately classified.

Catalogue approval determines whether a proposed catalogue record or change is authorised.

A verified source does not automatically approve a catalogue change.

A catalogue approval does not automatically establish that every linked source is authentic.

# 5. LOGICAL ARCHITECTURE

```mermaid id="s9p4x7"
flowchart TD
    A[Official and Supporting Sources]
    B[Central Source Registry]
    C[Permanent Source Identity]
    D[Source Version Registry]
    E[Source Classification]
    F[Verification and Reliability Assessment]
    G[Domain-Specific Provenance Adapter]
    H[Catalogue Record and Exact Version]
    I[Evidence Relationship]
    J[Governance Proposal and Review]
    K[Approval and Publication]
    L[Platform Audit]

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
    B --> L
    D --> L
    F --> L
    I --> L
    J --> L
    K --> L
```

# 6. CENTRAL SOURCE REGISTRY

## 6.1 Responsibilities

The Central Source Registry shall provide:

- Permanent source identities.
- Common source metadata.
- Source classification.
- Source version references.
- Source lifecycle status.
- Publisher and issuing-authority information.
- Source relationship resolution.
- Verification status.
- Source replacement and succession relationships.
- Search and discovery.
- Audit integration.

## 6.2 Logical Source Record

A source record may contain:

| Attribute | Purpose |
|---|---|
| Source ID | Permanent source identity |
| Title | Official or recognised source title |
| Issuer | Organisation or authority responsible for issuing it |
| Publisher | Publishing organisation |
| Source category | Classification of the source |
| Country or jurisdiction | Relevant geographic or legal jurisdiction |
| Publication date | Date issued or published |
| Edition or version | Source edition identifier |
| URL or physical reference | Location or reference for the source |
| Retrieval date | Date obtained or accessed |
| Language | Source language |
| Lifecycle status | Current source status |
| Reliability classification | Assessed reliability category |
| Verification status | Verification state |
| Replacement relationship | Relationship to a successor source |
| Notes | Additional controlled metadata |

The logical structure does not prescribe a physical database schema.

# 7. SOURCE CLASSIFICATION

Sources shall be classified to support appropriate evaluation.

Possible categories include:

- International standard.
- National legislation.
- Government regulation.
- Government publication.
- Official administrative register.
- International organisation publication.
- Education policy.
- Curriculum framework.
- Academic research.
- Historical archive.
- Institutional publication.
- Technical documentation.
- Supporting evidence.
- Other approved category.

Classification shall distinguish the type of source from its reliability or authority.

A source category alone shall not determine whether a source is acceptable for a particular governance decision.

# 8. AUTHORITY AND RELIABILITY

## 8.1 Authority Classification

The platform shall support assessment of the issuing authority and the source's authority for the subject concerned.

Examples include:

- Legally authoritative instrument.
- Official government publication.
- International standards publication.
- Recognised specialist authority.
- Academic or research source.
- Supporting secondary reference.

## 8.2 Contextual Reliability

Reliability shall be evaluated in context.

A source may be authoritative for one subject and unsuitable for another.

The applicable domain policy shall define the source requirements for its records and changes.

## 8.3 Conflicting Sources

Where sources conflict:

- The conflict shall be recorded.
- Relevant source versions shall remain identifiable.
- The conflict shall be assessed by authorised reviewers.
- Applicable authority and jurisdiction shall be considered.
- A resolution rationale shall be documented.
- Unresolved blocking conflicts shall prevent publication where policy requires.

The platform shall not silently discard conflicting evidence.

# 9. SOURCE VERSIONING

## 9.1 Source Version Identity

Where a source has multiple editions, amendments or revisions, each materially distinct version shall be individually identifiable.

The source version reference shall support:

- Source identity.
- Version or edition identifier.
- Publication date.
- Effective date where applicable.
- Retrieval date.
- Publisher.
- Status.
- Integrity information where supported.

## 9.2 Source Version Lifecycle

Possible lifecycle states include:

- UNVERIFIED.
- UNDER_VERIFICATION.
- VERIFIED.
- DISPUTED.
- SUPERSEDED.
- WITHDRAWN.
- ARCHIVED.

These states may be combined with additional domain-specific classification where appropriate.

## 9.3 Source Replacement

A newer source version shall not silently overwrite an older version.

Replacement relationships shall preserve:

- Previous source version.
- Successor source version.
- Replacement reason.
- Effective dates where known.
- Verification history.
- Related catalogue impact.

## 9.4 Historical Source Resolution

Authorised users shall be able to identify the source version that supported a historical catalogue decision.

A current source version shall not automatically replace the historical evidence used for an earlier publication.

# 10. SOURCE VERIFICATION

## 10.1 Verification Objectives

Verification shall assess:

- Source authenticity.
- Issuing authority.
- Publisher identity.
- Document integrity.
- Publication or edition identity.
- Accessibility or physical availability.
- Relevance to the subject.
- Applicable jurisdiction.
- Publication and effective dates.
- Potential amendments or withdrawal.

## 10.2 Verification States

| State | Meaning |
|---|---|
| UNVERIFIED | Source has been registered but not verified |
| UNDER_VERIFICATION | Verification is in progress |
| VERIFIED | Required verification checks have passed |
| DISPUTED | Authenticity, authority or reliability is contested |

A verified source may later become disputed, withdrawn or superseded.

Verification history shall be preserved.

## 10.3 Verification Record

A verification decision shall identify:

- Source identity.
- Exact source version.
- Verifier identity.
- Verification date.
- Verification method.
- Evidence examined.
- Findings.
- Outcome.
- Applicable verification policy.
- Required follow-up.

# 11. DOMAIN-SPECIFIC PROVENANCE RELATIONSHIPS

The central registry shall provide source references.

Each specialised catalogue domain shall maintain its own provenance relationships.

## 11.1 Evidence Relationship

A domain-specific evidence relationship shall identify:

- Source identity.
- Exact source version.
- Governed record identity.
- Exact catalogue version.
- Evidence relationship type.
- Evidence purpose.
- Relevant page, section or location.
- Supporting explanation.
- Verification state.
- Reviewer or verifier.
- Relationship validity.

## 11.2 Relationship Types

The architecture shall support controlled relationship types such as:

- PRIMARY_EVIDENCE.
- SUPPORTING_EVIDENCE.
- LEGAL_AUTHORITY.
- HISTORICAL_EVIDENCE.
- VERIFICATION_EVIDENCE.
- CORRECTION_EVIDENCE.
- CONTRADICTORY_EVIDENCE.

Domains may define additional specialised relationship types under their registered policy.

## 11.3 Evidence Specificity

Where possible, evidence references should identify a precise page, article, section, table, map or other relevant location.

The system shall preserve the context explaining why the source supports the catalogue record.

# 12. VERSION-SPECIFIC PROVENANCE

Every provenance relationship shall be evaluated against the relevant catalogue version.

For example:

- Source Version A supports Catalogue Version 1.
- Source Version B supports Catalogue Version 2.
- Catalogue Version 2 shall not automatically inherit all evidence relationships from Catalogue Version 1.

A domain may explicitly carry forward a provenance relationship after reassessment.

The carry-forward decision shall be recorded.

# 13. SOURCE CONFLICT AND SUPERSESSION MANAGEMENT

## 13.1 Conflict Handling

Conflicting sources shall be preserved and assessed.

The system shall support:

- Identification of conflicting claims.
- Source authority comparison.
- Jurisdictional assessment.
- Date and validity comparison.
- Specialist review.
- Resolution rationale.
- Unresolved conflict status.

## 13.2 Superseded Sources

Superseded sources shall remain historically traceable.

Their status shall indicate that a newer source exists where known.

Supersession shall not erase the historical fact that an earlier catalogue version relied on the source.

## 13.3 Withdrawn Sources

Withdrawn sources shall remain identifiable where retention is legally permitted.

Their withdrawal shall trigger reassessment of affected catalogue records where required by policy.

# 14. GOVERNANCE ENGINE INTEGRATION

The Source Registry shall integrate with:

- Governance Domain Registry.
- Governed Record Reference Service.
- Proposal and Change Services.
- Review and Recommendation Services.
- Approval Enforcement.
- Publication Enforcement.
- Version Coordination.
- Policy Evaluation.
- Protected Permission Catalogue.
- Platform Audit.

Source requirements shall be evaluated during proposal review and publication eligibility.

The Governance Engine shall not treat a source as acceptable solely because it exists in the registry.

# 15. POLICY AND PERMISSION CONTROLS

Source registration, verification and use shall be governed by central safeguards and domain-specific policies.

Controls shall include:

- Authorised source registration.
- Controlled source classification.
- Restricted verification decisions.
- Separation of duties.
- Permission-controlled source modification.
- Evidence integrity.
- Conflict escalation.
- Publication eligibility.
- Audit of privileged actions.

An institution shall not alter an official central source identity or its authoritative verification status merely because it consumes the source.

# 16. SOURCE ACCESS AND STORAGE

The architecture shall distinguish source metadata from source content.

A registered source may be represented by:

- Public URL.
- Official online publication.
- Physical archive reference.
- Licensed document repository.
- Secure file storage reference.
- External authoritative register.

The Source Registry shall not assume that every source can legally or technically be copied into EduNexa.

Where source copies are retained, access shall respect:

- Copyright.
- Licensing.
- Privacy.
- Confidentiality.
- Data protection.
- Jurisdictional restrictions.
- Retention requirements.

Metadata and provenance may be preserved where retaining the complete source content is not permitted.

# 17. SOURCE DISCOVERY AND RESOLUTION

The architecture shall support authorised discovery by:

- Source title.
- Issuer.
- Publisher.
- Source category.
- Jurisdiction.
- Publication date.
- Edition or version.
- Verification status.
- Lifecycle status.
- Related catalogue domain.
- Related record identity.

Resolution shall identify the exact source version required by a governance decision.

Ambiguous source references shall not be silently resolved to an arbitrary version.

# 18. PLATFORM AUDIT INTEGRATION

Platform Audit shall record significant source lifecycle and provenance actions, including:

- Source registration.
- Source version registration.
- Source metadata correction.
- Classification change.
- Verification assignment.
- Verification decision.
- Dispute declaration.
- Supersession.
- Withdrawal.
- Provenance creation.
- Provenance reassessment.
- Evidence relationship correction.
- Source conflict resolution.
- Source-related publication decisions.

Audit records shall identify the actor, action, source identity, exact source version, affected catalogue reference, outcome and relevant evidence.

# 19. DATA INTEGRITY AND RECOVERY

The architecture shall support:

- Permanent source identities.
- Version-specific references.
- Referential integrity.
- Historical provenance preservation.
- Controlled source replacement.
- Duplicate registration detection.
- Integrity verification.
- Reliable audit recording.
- Recovery of source metadata and relationships.
- Reconciliation of interrupted operations.

A recovery operation shall not silently substitute a different source version into historical provenance.

# 20. SECURITY AND PRIVACY

Source and provenance services shall apply:

- Least privilege.
- Default deny.
- Context-aware authorisation.
- Protected platform permissions.
- Domain-specific access restrictions.
- Secure source references.
- Privacy and licensing controls.
- Controlled historical access.
- Audit of privileged activity.

Sensitive source material shall not become publicly accessible merely because its metadata is registered.

# 21. ACCEPTANCE AND CONFORMANCE CRITERIA

The Source Registry and Provenance Architecture is conformant when:

1. Every registered source has a permanent identity.
2. Materially distinct source versions are traceable.
3. Source authority and category are distinguishable.
4. Verification is separate from catalogue approval.
5. Domains retain ownership of specialised provenance relationships.
6. Evidence links identify exact source and catalogue versions.
7. Historical source versions remain traceable.
8. Conflicting sources are preserved and assessed.
9. Superseded and withdrawn sources remain historically identifiable where legally permitted.
10. Source replacement does not silently rewrite historical evidence.
11. Source lifecycle integrates with the Governance Engine.
12. Significant source actions integrate with Platform Audit.
13. Copyright, licensing, privacy and retention restrictions are respected.
14. Source integrity and recovery are supported.
15. Publication requirements can evaluate source and provenance eligibility.

# 22. IMPLEMENTATION BOUNDARY

This document establishes the approved Source Registry and Provenance Architecture V1.0.

It does not authorise:

- Prisma schema changes.
- Database migrations.
- SQL execution.
- Database writes.
- Source ingestion implementation.
- External source scraping.
- Automated verification implementation.
- File repository implementation.
- Backend or frontend changes.
- Bulk catalogue imports.
- Destructive operations.

Implementation requires separate explicit authorisation.

---

**END OF SOURCE REGISTRY AND PROVENANCE ARCHITECTURE V1.0**