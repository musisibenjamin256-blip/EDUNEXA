# EDUNEXA SHARED CENTRAL GOVERNANCE ENGINE
## ARCHITECTURE SPECIFICATION V1.0

## DOCUMENT CONTROL

| Attribute | Value |
|---|---|
| Document ID | ENX-GOV-ENGINE-001 |
| Version | 1.0 |
| Status | Approved Architecture Baseline |
| Architecture Programme | EduNexa Global Governance Architecture |
| Scope | All registered central governance domains |
| Approval Date | 2026-12-04 |
| Implementation Status | Not authorised |

---

# 1. ARCHITECTURAL PURPOSE

The EduNexa Shared Central Governance Engine is the reusable platform capability responsible for coordinating the governance of official global catalogue records across independently owned specialised domains.

It provides a common governance framework without merging specialised catalogue storage structures.

The engine shall govern the lifecycle of official records through controlled registration, proposals, review, recommendation, approval, publication, version coordination, audit and retirement.

The engine shall support the Geographic Catalogue, Curriculum Catalogue and future registered governance domains.

Its architecture shall make governance consistent while allowing specialised domains to retain their own technical models, validation rules and operational responsibilities.

# 2. FOUNDATIONAL ARCHITECTURE DECISIONS

The following decisions are approved and binding.

| ID | Decision |
|---|---|
| GE-001 | Central Governance Engine is a shared reusable platform capability |
| GE-002 | Specialised catalogues retain ownership of their records and data structures |
| GE-003 | Every registered governance domain has a permanent identity |
| GE-004 | Governed records are referenced through stable references |
| GE-005 | Controlled Domain Adapters connect specialised catalogues |
| GE-006 | Proposal, review, approval and publication are separate stages |
| GE-007 | Published versions are immutable |
| GE-008 | Domain-owned versioning is coordinated centrally |
| GE-009 | Central platform policies and protected permissions apply |
| GE-010 | Platform Audit is separate from institution audit |
| GE-011 | Source and provenance requirements are mandatory where applicable |
| GE-012 | Institutional adoption remains separate from global publication |

# 3. GOVERNANCE ENGINE ARCHITECTURE

## 3.1 Logical Components

The engine shall comprise the following logical components.

| Component ID | Component | Responsibility |
|---|---|---|
| GCE-01 | Governance Domain Registry | Registers and controls governance domains |
| GCE-02 | Governed Record Reference Service | Resolves stable domain-owned record identities |
| GCE-03 | Governance Proposal Service | Creates and manages proposed changes |
| GCE-04 | Governance Change Service | Tracks proposed record modifications |
| GCE-05 | Review and Recommendation Service | Coordinates independent technical and domain review |
| GCE-06 | Approval Service | Records authorised approval decisions |
| GCE-07 | Publication Enforcement Service | Enforces publication eligibility |
| GCE-08 | Version Coordination Service | Coordinates domain-owned versions and lineage |
| GCE-09 | Source Registry Integration | Resolves central source identities |
| GCE-10 | Provenance Integration | Links exact evidence to governed records and versions |
| GCE-11 | Policy Evaluation Service | Evaluates mandatory and domain-specific policies |
| GCE-12 | Protected Permission Catalogue | Supplies centrally controlled permission definitions |
| GCE-13 | Platform Audit Service | Preserves central governance accountability |
| GCE-14 | Governance Transaction Coordinator | Coordinates multi-stage and cross-domain operations |
| GCE-15 | Governance Event Service | Publishes and processes governance lifecycle events |
| GCE-16 | Integrity and Recovery Service | Detects and coordinates recovery of inconsistent states |
| GCE-17 | Domain Adapter Framework | Controls interaction with specialised catalogue domains |
| GCE-18 | Governance Query and Reporting Service | Provides authorised governance discovery and reporting |

## 3.2 Component Relationship Diagram

```mermaid id="q4h6z2"
flowchart TB
    DOMAIN[Specialised Catalogue Domains]
    ADAPTER[Controlled Domain Adapter Framework]
    REGISTRY[Governance Domain Registry]
    REF[Governed Record Reference Service]
    PROPOSAL[Proposal and Change Services]
    REVIEW[Review and Recommendation]
    APPROVAL[Approval Service]
    POLICY[Policy Evaluation]
    PERMISSION[Protected Permission Catalogue]
    VERSION[Version Coordination]
    PUBLICATION[Publication Enforcement]
    SOURCE[Source Registry]
    PROVENANCE[Provenance Integration]
    AUDIT[Platform Audit]
    EVENTS[Governance Event Service]
    TRANSACTION[Transaction Coordinator]
    INTEGRITY[Integrity and Recovery]
    QUERY[Governance Query and Reporting]

    DOMAIN <--> ADAPTER
    ADAPTER <--> REF
    REGISTRY --> ADAPTER
    REGISTRY --> PROPOSAL
    REF --> PROPOSAL
    PROPOSAL --> REVIEW
    REVIEW --> APPROVAL
    POLICY --> PROPOSAL
    POLICY --> REVIEW
    POLICY --> APPROVAL
    PERMISSION --> POLICY
    APPROVAL --> PUBLICATION
    VERSION --> PUBLICATION
    SOURCE --> PROVENANCE
    PROVENANCE --> PROPOSAL
    PUBLICATION --> ADAPTER
    TRANSACTION --> PROPOSAL
    TRANSACTION --> PUBLICATION
    TRANSACTION --> INTEGRITY
    PROPOSAL --> AUDIT
    REVIEW --> AUDIT
    APPROVAL --> AUDIT
    PUBLICATION --> AUDIT
    EVENTS --> QUERY
    AUDIT --> QUERY
    PROPOSAL --> EVENTS
    REVIEW --> EVENTS
    APPROVAL --> EVENTS
    PUBLICATION --> EVENTS
```

This diagram describes logical service relationships and does not prescribe a physical deployment arrangement.

# 4. GOVERNANCE DOMAIN REGISTRY

## 4.1 Purpose

The Governance Domain Registry is the central authoritative register of all specialised domains permitted to participate in global governance.

A domain shall not independently declare itself an authorised central governance domain.

## 4.2 Logical Domain Identity

Each domain shall have:

- Permanent domain identity.
- Unique domain code.
- Official domain name.
- Domain description.
- Domain category.
- Responsible platform owner.
- Domain lifecycle status.
- Domain adapter identity and version.
- Governance policy configuration.
- Supported capabilities.
- Registration date.
- Effective dates.
- Audit references.

## 4.3 Initial Domains

The initial architecture recognises:

1. Geographic Catalogue.
2. Curriculum Catalogue.

Future domains may include qualifications, examination standards, institutional classification, educational reference taxonomies and other approved global catalogues.

Their inclusion requires controlled registration.

## 4.4 Domain Lifecycle

```mermaid id="a5v6m8"
stateDiagram-v2
    [*] --> PROPOSED
    PROPOSED --> UNDER_ASSESSMENT
    UNDER_ASSESSMENT --> APPROVED
    UNDER_ASSESSMENT --> REJECTED
    APPROVED --> ACTIVE
    ACTIVE --> SUSPENDED
    SUSPENDED --> ACTIVE
    ACTIVE --> RETIRING
    RETIRING --> RETIRED
```

A suspended domain shall not perform prohibited governance operations.

Suspension shall not erase its records or historical decisions.

Retirement shall preserve all historical references and published versions.

# 5. GOVERNED RECORD IDENTITY AND LINKAGE

## 5.1 Ownership Principle

The Governance Engine shall not own specialised catalogue record content.

Each specialised catalogue remains the authoritative owner of its records.

The engine maintains stable references and governance metadata associated with those records.

## 5.2 Governed Record Reference

A logical governed record reference shall identify:

- Permanent governed reference identity.
- Domain identity.
- Domain-owned record identity.
- Record classification.
- Reference status.
- Registration timestamp.
- Relevant domain adapter.
- Historical identity relationship where applicable.

A reference shall not be dependent on a mutable record name, URL, display label or database row position.

## 5.3 Version-Specific References

Governance decisions shall identify the exact record and version to which they apply.

A proposal, review, approval or publication shall not rely on an ambiguous reference to the latest version.

The domain adapter shall resolve and validate the domain-owned version identity.

## 5.4 Controlled Domain Adapter

Each registered domain shall integrate through a controlled adapter.

The adapter shall expose the capabilities required by the engine without transferring ownership of specialised domain data.

Required adapter capabilities include:

1. Resolve record identity.
2. Validate record.
3. Resolve exact version.
4. Validate proposed changes.
5. Resolve dependencies.
6. Execute authorised publication.
7. Retrieve historical state.
8. Verify integrity.
9. Provide lifecycle context.
10. Provide audit context.

# 6. GOVERNANCE PROPOSAL AND CHANGE MANAGEMENT

## 6.1 Proposal Purpose

A governance proposal is the controlled request to create, modify, replace or retire a governed catalogue record.

A proposal shall have a permanent proposal identity.

## 6.2 Proposal Logical Attributes

A proposal shall identify:

- Proposal identity.
- Governance domain.
- Governed record reference.
- Proposed operation.
- Target record version.
- Proposed change reference.
- Proposer identity.
- Submission time.
- Proposal status.
- Supporting sources.
- Provenance relationships.
- Policy evaluation results.
- Review requirements.
- Relevant transaction identity.

## 6.3 Supported Operations

Initial logical operations:

- CREATE.
- UPDATE.
- CORRECT.
- REPLACE.
- RETIRE.
- RELATIONSHIP_CHANGE.
- BOUNDARY_CHANGE.
- CLASSIFICATION_CHANGE.

Domains may expose additional approved operation types.

## 6.4 Change Separation

A proposal shall not directly overwrite an official published record.

The domain shall preserve the current authoritative published state while the proposed change is reviewed.

Proposed changes shall be validated through the relevant domain adapter.

# 7. GOVERNANCE LIFECYCLE

## 7.1 Canonical Lifecycle

The shared lifecycle shall be:

```mermaid id="m3p9k7"
stateDiagram-v2
    [*] --> DRAFT
    DRAFT --> SUBMITTED
    SUBMITTED --> UNDER_REVIEW
    UNDER_REVIEW --> CHANGES_REQUESTED
    CHANGES_REQUESTED --> DRAFT
    UNDER_REVIEW --> RECOMMENDED
    RECOMMENDED --> PENDING_APPROVAL
    PENDING_APPROVAL --> APPROVED
    PENDING_APPROVAL --> REJECTED
    APPROVED --> PENDING_PUBLICATION
    PENDING_PUBLICATION --> PUBLISHED
    PUBLISHED --> SUPERSEDED
    DRAFT --> WITHDRAWN
    SUBMITTED --> WITHDRAWN
    UNDER_REVIEW --> WITHDRAWN
```

Additional controlled outcomes may include CANCELLED and exceptional recovery states.

## 7.2 Lifecycle Rules

- DRAFT proposals may be edited by authorised proposers.
- SUBMITTED proposals become subject to controlled review.
- UNDER_REVIEW proposals may be assigned to authorised reviewers.
- CHANGES_REQUESTED proposals return for amendment.
- RECOMMENDED proposals proceed to approval.
- APPROVED proposals become eligible for publication evaluation.
- PUBLISHED records become official catalogue versions.
- SUPERSEDED versions remain historically resolvable.
- REJECTED and WITHDRAWN proposals remain auditable.

## 7.3 Separation of Responsibilities

The architecture shall distinguish:

**Proposer:** Initiates the change.

**Reviewer:** Assesses technical and domain correctness.

**Recommender:** Records a recommendation.

**Approver:** Makes the formal approval decision.

**Publisher:** Executes authorised publication.

These responsibilities shall be enforced through the Protected Permission Catalogue and applicable governance policies.

A person shall not automatically gain every responsibility merely because they hold a general administrative role.

# 8. REVIEW AND RECOMMENDATION

Review shall establish whether a proposed change satisfies the applicable technical, domain and evidence requirements.

Review may include:

- Identity validation.
- Domain-specific validation.
- Source verification.
- Historical impact.
- Boundary impact.
- Dependency assessment.
- Data integrity assessment.
- Policy compliance.
- Cross-domain compatibility.

A review result shall identify:

- Reviewer.
- Review type.
- Review decision.
- Findings.
- Required corrections.
- Evidence examined.
- Timestamp.
- Target record and version.

Review shall not itself constitute formal approval or publication.

# 9. APPROVAL ARCHITECTURE

Approval shall be a distinct, attributable decision.

An approval shall be bound to:

- Exact governed record identity.
- Exact target version or change identity.
- Proposal identity.
- Required policy version.
- Approver identity.
- Approval authority.
- Approval timestamp.
- Conditions or restrictions.
- Decision outcome.

If the proposal changes materially after approval, the approval shall be invalidated or reassessed according to policy.

An approval for one version shall not automatically approve a different version.

# 10. PUBLICATION ENFORCEMENT

## 10.1 Publication Preconditions

The Publication Enforcement Service shall verify:

1. Domain is active.
2. Governed record reference is valid.
3. Exact target version resolves.
4. Proposal is in an eligible state.
5. Required reviews are complete.
6. Required approval is valid.
7. Approval matches the exact target version.
8. Required source evidence exists.
9. Domain validation succeeds.
10. Policy evaluation permits publication.
11. Publisher authority is valid.
12. No blocking condition exists.
13. Duplicate publication is prevented.
14. Required Platform Audit evidence can be preserved.

## 10.2 Publication Execution

Publication shall be executed through the authorised domain adapter.

The Governance Engine coordinates eligibility and authority; the specialised catalogue performs its domain-owned publication operation.

The result shall be reconciled with the central governance transaction.

## 10.3 Publication Immutability

Published versions shall not be silently edited.

Corrections shall create new versions with traceable lineage.

Publication shall not delete earlier versions.

# 11. VERSIONING COORDINATION

## 11.1 Domain-Owned Versioning

Each specialised catalogue shall retain ownership of its version history.

The Governance Engine shall coordinate:

- Stable record identity.
- Exact version references.
- Proposal-to-version binding.
- Review-to-version binding.
- Approval-to-version binding.
- Publication coordination.
- Supersession relationships.
- Historical lineage.

## 11.2 Version Conflict Control

Before approval and publication, the engine shall verify that the target version remains valid.

If a competing change modifies the authoritative record, the proposal shall be reassessed.

The engine shall not silently publish against a stale version.

## 11.3 Cross-Domain Version Relationships

Where one domain record depends on another, the engine shall preserve the exact dependency references.

A new version of one domain shall not automatically rewrite the historical dependency references of another.

Cross-domain impact shall be assessed through controlled coordination.

# 12. SOURCE REGISTRY AND PROVENANCE

The Central Source Registry shall provide permanent source identities.

The Governance Engine shall use source and provenance capabilities to ensure that relevant governance decisions can be traced to their evidence.

The architecture shall distinguish:

- Source identity.
- Source version.
- Evidence relationship.
- Verification status.
- Governance approval.
- Publication decision.

A verified source does not automatically approve a catalogue change.

Domain-specific provenance relationships shall remain specialised.

# 13. CENTRAL POLICY EVALUATION

The Policy Evaluation Service shall evaluate governance operations before sensitive actions proceed.

The policy hierarchy shall be:

1. Mandatory platform security safeguards.
2. Global governance policies.
3. Domain-specific governance policies.
4. Permitted stricter domain requirements.

A lower-level policy shall not weaken a mandatory platform safeguard.

## 13.1 Decision Outcomes

- ALLOWED.
- ALLOWED_WITH_ADDITIONAL_REQUIREMENTS.
- BLOCKED.
- REQUIRES_REVIEW.
- REQUIRES_HIGHER_APPROVAL.
- POLICY_CONFLICT.
- INSUFFICIENT_CONTEXT.

Policy decisions shall preserve the applicable policy version and evaluation context.

# 14. PROTECTED PERMISSION CATALOGUE

The engine shall rely on a central protected permission catalogue.

Permissions shall have permanent controlled identities.

The platform shall distinguish:

- Platform authority.
- Governance domain authority.
- Institution authority.
- Campus authority.
- Resource-level authority.

Institution-defined roles may use eligible centrally defined permissions.

Institutions shall not create arbitrary platform permissions or grant themselves central governance authority.

Authorisation shall be enforced by trusted backend services, not by client-side interface visibility alone.

# 15. PLATFORM AUDIT INTEGRATION

All significant central governance actions shall integrate with the separate Platform Audit Stream.

Audit coverage shall include:

- Domain registration.
- Domain activation and suspension.
- Governed record registration.
- Proposal creation and submission.
- Review decisions.
- Approval decisions.
- Publication attempts and results.
- Policy changes and evaluations.
- Permission changes.
- Source verification.
- Version coordination.
- Emergency exceptions.
- Retirement and supersession.
- Integrity and recovery actions.

Platform Audit shall remain separate from the institution-scoped AuditLog.

# 16. GOVERNANCE EVENT ARCHITECTURE

The engine shall emit controlled lifecycle events.

Initial event categories include:

- GovernanceDomainRegistered.
- GovernanceDomainActivated.
- GovernedRecordRegistered.
- GovernanceProposalSubmitted.
- GovernanceReviewCompleted.
- GovernanceApprovalGranted.
- GovernanceApprovalRejected.
- GovernancePublicationCompleted.
- CatalogueVersionSuperseded.
- GovernancePolicyChanged.
- GovernancePermissionChanged.
- SourceVerificationChanged.
- GovernanceIntegrityFailureDetected.

Events shall identify their originating domain and relevant transaction.

Reliable event delivery, idempotency and reconciliation shall be required.

# 17. GOVERNANCE TRANSACTION COORDINATION

A governance transaction may span several logical services.

The transaction coordinator shall preserve the relationship between:

- Proposal.
- Policy evaluation.
- Review.
- Approval.
- Publication.
- Domain adapter operation.
- Platform Audit.
- Event delivery.

Cross-domain operations shall use controlled coordination rather than assume that independent domain databases support one global atomic transaction.

Partial failure shall be visible and recoverable.

A publication operation shall not be treated as complete merely because a request was accepted.

# 18. FAILURE AND RECOVERY

The engine shall support:

- Duplicate request detection.
- Idempotent processing.
- Stale version detection.
- Domain adapter timeout handling.
- Publication failure reconciliation.
- Event retry and quarantine.
- Audit delivery recovery.
- Cross-domain transaction recovery.
- Integrity verification.
- Controlled compensation.

A failure in a mandatory security or policy dependency shall prevent unsafe governance operations.

Historical evidence shall not be removed as a shortcut for recovery.

# 19. INSTITUTION ADOPTION BOUNDARY

Global catalogue publication and institutional adoption shall remain distinct.

The Governance Engine is responsible for official global governance and publication.

Institutional services are responsible for:

- Selecting applicable published versions.
- Adoption decisions where required.
- Local transition planning.
- Local curriculum or geographic configuration.
- Institutional implementation dates.
- Local operational records.

Global publication shall not automatically modify institution-specific data.

# 20. GOVERNANCE API ARCHITECTURE

The engine shall expose controlled logical service interfaces for:

| Resource | Responsibility |
|---|---|
| Domains | Register and resolve governance domains |
| Governed records | Resolve stable domain record references |
| Proposals | Create, submit and manage proposed changes |
| Reviews | Assign and record reviews |
| Approvals | Record authorised approval decisions |
| Publications | Evaluate and execute authorised publication |
| Versions | Resolve version references and lineage |
| Policies | Resolve and evaluate governance policies |
| Permissions | Resolve protected permission definitions |
| Sources | Resolve central source identities |
| Provenance | Resolve evidence relationships |
| Transactions | Coordinate multi-stage operations |
| Audit | Query authorised platform governance evidence |

These are logical resource groups and do not authorise implementation of specific endpoints.

# 21. SECURITY AND TRUST BOUNDARIES

The Governance Engine shall enforce:

- Authenticated actor identity.
- Context-aware authorisation.
- Domain ownership.
- Least privilege.
- Default deny.
- Separation of duties.
- Protected privileged operations.
- Controlled service-to-service access.
- Immutable historical evidence.
- Audit traceability.

A domain adapter shall not be permitted to grant itself authority by supplying untrusted role or permission claims.

# 22. REPORTING AND GOVERNANCE DISCOVERY

The engine shall support authorised reporting on:

- Registered domains.
- Domain lifecycle.
- Governance proposal volumes.
- Review queues.
- Approval status.
- Publication history.
- Policy compliance.
- Source verification.
- Version lineage.
- Integrity exceptions.
- Cross-domain dependencies.

Reporting projections shall not become authoritative governance records.

Access shall be restricted according to platform authority and information classification.

# 23. ACCEPTANCE AND CONFORMANCE CRITERIA

The Shared Central Governance Engine shall be conformant when:

1. Governance domains have permanent centrally controlled identities.
2. Specialised catalogues retain ownership of their records.
3. Stable governed references resolve exact domain-owned records.
4. Controlled adapters mediate domain integration.
5. Proposals, reviews, approvals and publications are separate.
6. Separation of duties is enforced.
7. Approval binds to the exact version.
8. Publication preconditions are mandatory.
9. Published versions remain immutable.
10. Domain-owned version histories are preserved.
11. Source and provenance requirements are enforced.
12. Central policy safeguards cannot be weakened by domain configuration.
13. Permissions are centrally controlled.
14. Platform Audit remains separate from institution audit.
15. Governance events are reliable and traceable.
16. Cross-domain transactions support recovery.
17. Institutional adoption remains separate from global publication.
18. Historical records and decisions remain resolvable.
19. Integrity failures are detectable and auditable.
20. Future domains can integrate without redesigning the entire engine.

# 24. IMPLEMENTATION BOUNDARY

This document defines the approved logical and technical architecture of the EduNexa Shared Central Governance Engine V1.0.

It does not authorise:

- Prisma schema changes.
- Database migrations.
- SQL execution.
- Database writes.
- Backend service implementation.
- Frontend implementation.
- Permission catalogue implementation.
- Production infrastructure changes.
- Data imports or destructive operations.

Implementation requires separate explicit authorisation.

---

**END OF SHARED CENTRAL GOVERNANCE ENGINE ARCHITECTURE V1.0**