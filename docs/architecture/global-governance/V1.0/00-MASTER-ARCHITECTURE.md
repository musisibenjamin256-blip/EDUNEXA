# EDUNEXA GLOBAL GOVERNANCE ARCHITECTURE
## MASTER ARCHITECTURE — VERSION 1.0

| Document property | Value |
|---|---|
| Product | EduNexa Global Education Ecosystem |
| Document | Global Governance Master Architecture |
| Version | 1.0 |
| Status | Approved architecture baseline |
| Date | 4 December 2026 |
| Initial governed catalogue | Global Geographic Catalogue |
| Architecture scope | Global governance, authoritative catalogues and shared platform controls |
| Implementation status | Not authorised |

---

## 1. PURPOSE AND ARCHITECTURAL MANDATE

### 1.1 Purpose

This document establishes the integrated technical architecture for the EduNexa Global Governance Platform.

The platform provides centrally governed, reusable capabilities for registering governance domains, managing authoritative global catalogues, coordinating controlled changes, evaluating policy, enforcing platform authority, publishing approved versions, preserving provenance and maintaining an independently accountable platform audit history.

The Global Geographic Catalogue is the initial specialised catalogue governed by this architecture. The architecture is intentionally designed to support additional global reference catalogues and governance domains without requiring them to surrender their specialised data structures or domain-specific business rules.

### 1.2 Architectural mandate

The architecture establishes a clear separation between:

1. **Specialised catalogue ownership:** each domain owns its records, specialised structures, validation rules and domain-specific version content.
2. **Central governance coordination:** the Shared Governance Engine coordinates proposals, reviews, recommendations, approvals, publication and retirement.
3. **Platform control:** central identity, authority, permissions, policies and Platform Audit enforce global governance boundaries.
4. **Evidence and provenance:** the Source Registry maintains authoritative source identities while domains maintain their specialised evidence relationships.
5. **Institutional adoption:** institutions consume and adopt published global versions through separate institution-level processes.

### 1.3 Governing architectural rule

The Shared Governance Engine is a governance control plane. It is not a universal replacement for specialised catalogue storage.

A governance decision must be linked to the exact specialised record and version to which it applies. The domain remains responsible for the correctness and integrity of its own catalogue data, while the central platform controls whether a proposed change may pass through the authorised governance lifecycle and become an official publication.

### 1.4 Scope

This V1.0 architecture covers:

- Global Geographic Catalogue architecture.
- Geographic reference policy.
- Shared Central Governance Engine.
- Governance Domain Registry.
- Stable governed-record references and controlled domain adapters.
- Review, approval and publication enforcement.
- Domain-owned versioning and central governance coordination.
- Central Source Registry and domain-specific provenance.
- Central policy framework and domain-specific policy configuration.
- Protected Central Permission Catalogue.
- Separate Platform Audit Stream and Shared Audit Service.
- Data integrity, operational resilience and recovery.
- Institutional adoption boundaries.
- Compatibility and conformance with existing EduNexa foundations.

### 1.5 Explicit exclusions

This document does not authorise:

- Prisma schema modification.
- Database migrations.
- SQL execution.
- Database writes.
- Backend implementation.
- Frontend implementation.
- Destructive data operations.
- Production deployment.

Architecture approval and implementation approval remain separate decisions.

---

## 2. ARCHITECTURAL OBJECTIVES

The platform must satisfy the following objectives.

| ID | Objective | Required architectural outcome |
|---|---|---|
| GO-01 | Permanent identity | Governance domains and governed records have stable identities independent of mutable names and codes. |
| GO-02 | Central domain registration | Every centrally governed domain is registered, owned and subject to platform governance controls. |
| GO-03 | Specialised data ownership | Domain catalogues retain their own storage structures and domain-specific rules. |
| GO-04 | Reusable governance | Multiple registered domains can use the shared governance lifecycle. |
| GO-05 | Separation of duties | Proposal, review, approval and publication are independently authorised. |
| GO-06 | Exact-version decisions | Reviews and approvals identify the exact governed record version. |
| GO-07 | Historical preservation | Published versions, decisions, evidence and audit history remain traceable. |
| GO-08 | Provenance | Source identities, versions and domain-specific evidence relationships are preserved. |
| GO-09 | Policy enforcement | Mandatory central safeguards apply across all registered domains. |
| GO-10 | Permission integrity | Platform authority cannot be granted through institution-level role administration. |
| GO-11 | Audit accountability | Global governance actions are recorded in a separate Platform Audit Stream. |
| GO-12 | Operational resilience | Integrity, concurrency, reliable processing and recovery are architectural requirements. |
| GO-13 | Adoption separation | Global publication does not automatically alter institutional adoption. |
| GO-14 | Extensibility | New domains can be registered without redesigning the entire governance platform. |

---

## 3. FOUNDATIONAL ARCHITECTURAL INVARIANTS

The following invariants are mandatory across the platform.

### 3.1 Identity invariant

A permanent domain identity or record identity must never depend solely on a display name, label, country name, mutable code or current version number.

### 3.2 Ownership invariant

A domain's specialised catalogue remains the authoritative owner of its domain-specific record content.

### 3.3 Governance invariant

A registered domain cannot bypass mandatory central governance controls when publishing centrally governed records.

### 3.4 Reference invariant

Governance operations must resolve to an identifiable domain record and, wherever a decision is version-dependent, an exact version.

### 3.5 Approval invariant

An approval is valid only for its intended record, version, governance context and policy conditions.

### 3.6 Publication invariant

No record becomes an official central publication merely because it has been saved, reviewed or recommended.

### 3.7 Historical invariant

Published history and completed governance decisions must not be silently overwritten or deleted.

### 3.8 Authority invariant

Institutional authority is not platform authority. A user must not gain global governance powers merely by holding an institution-level administrative role.

### 3.9 Audit invariant

Global governance activity must remain attributable and independently traceable through the Platform Audit architecture.

### 3.10 Adoption invariant

Publication of a global catalogue version does not, by itself, constitute institutional adoption or transition.

---

**END OF SECTION 1**
## 4. GLOBAL GOVERNANCE PLATFORM — LOGICAL COMPONENT ARCHITECTURE

### 4.1 Architecture overview

The Global Governance Platform consists of cooperating components with explicitly separated responsibilities.

The architecture has three major responsibility zones:

- **Domain zone:** specialised catalogues, domain records, domain-specific validation and domain-owned version histories.
- **Central governance zone:** domain registration, governed-record references, proposals, reviews, approvals, publication coordination, source registry and policy evaluation.
- **Platform control zone:** identity, authority, protected permissions, audit, integrity and operational recovery.

These zones are logical responsibility boundaries. They do not prescribe a particular physical deployment topology.

### 4.2 Component catalogue

| Component ID | Component | Primary responsibility | Authority boundary |
|---|---|---|---|
| GC-01 | Specialised Catalogue | Owns domain records and specialised data structures. | Domain-owned |
| GC-02 | Governance Domain Registry | Registers domains, ownership, lifecycle and adapter configuration. | Central platform |
| GC-03 | Governed Record Reference Service | Maintains stable references to specialised records and versions. | Shared governance |
| GC-04 | Domain Adapter Framework | Resolves references and invokes domain-specific validation and operations. | Controlled domain boundary |
| GC-05 | Governance Proposal Service | Manages proposed changes and submission context. | Shared governance |
| GC-06 | Review and Recommendation Service | Manages review assignments, findings and recommendations. | Shared governance |
| GC-07 | Approval Service | Records authorised decisions against exact record versions. | Central governance authority |
| GC-08 | Publication Enforcement Service | Evaluates and executes authorised publication operations. | Central platform control |
| GC-09 | Catalogue Version Coordination | Coordinates references to domain-owned versions and their governance history. | Shared coordination |
| GC-10 | Source Registry | Maintains central source identities, versions and source lifecycle. | Central platform |
| GC-11 | Provenance Integration | Connects specialised domain evidence relationships to registered sources. | Domain-owned relationships |
| GC-12 | Policy Evaluation Service | Evaluates central safeguards and domain-specific policy requirements. | Central platform |
| GC-13 | Protected Permission Catalogue | Defines controlled permission identities and meanings. | Central platform |
| GC-14 | Platform Audit Service | Records global governance and platform-authority events. | Platform audit boundary |
| GC-15 | Integrity and Recovery Services | Supports consistency, reliable processing, backup and recovery. | Cross-platform |

### 4.3 Governance Domain Registry

The Governance Domain Registry is the authoritative control-plane directory of centrally governed domains.

It must maintain or resolve:

- Permanent domain identity.
- Unique domain code.
- Domain name and description.
- Domain owner and accountable authority.
- Registration and lifecycle status.
- Registered domain adapter identity.
- Supported governance operations.
- Applicable governance policy configuration.
- Versioning integration capabilities.
- Provenance integration capabilities.
- Publication capabilities.
- Audit requirements.
- Domain activation, suspension and retirement history.

The registry does not store the specialised catalogue records themselves.

A domain must be registered and active before it can participate in centrally governed publication.

### 4.4 Governed Record Reference Service

The Governed Record Reference Service provides a stable identity bridge between the central governance lifecycle and specialised catalogue storage.

A logical governed-record reference contains:

- Governance domain identity.
- Permanent specialised record identity.
- Domain-specific record type.
- Exact version reference where applicable.
- Reference validation status.
- Reference creation context.
- Historical reference information.

The reference is not a duplicate of the specialised record.

The specialised catalogue remains authoritative for record content.

A reference must not be silently redirected to a different record because a name, code or label changes.

### 4.5 Controlled Domain Adapter Framework

Each registered domain exposes an authorised adapter contract.

The adapter is responsible for domain-specific operations such as:

1. Resolve a permanent record reference.
2. Confirm the record belongs to the registered domain.
3. Validate that the requested version exists.
4. Retrieve the required version metadata.
5. Validate domain-specific change constraints.
6. Check domain-specific publication eligibility.
7. Coordinate the authorised publication operation.
8. Return the resulting record and version references.
9. Report failures and validation findings.
10. Preserve domain-specific historical integrity.

The adapter must not independently grant platform authority or bypass central policy, permission, approval or audit enforcement.

Adapter registration, activation and replacement are centrally controlled and audited.

### 4.6 Shared Governance Engine

The Shared Governance Engine coordinates the common lifecycle independently of the specialised catalogue implementation.

Its logical capabilities include:

- Proposal registration.
- Proposal-to-record linkage.
- Submission validation.
- Review workflow.
- Review findings.
- Recommendation decisions.
- Approval decisions.
- Publication eligibility evaluation.
- Publication coordination.
- Supersession coordination.
- Withdrawal and rejection.
- Retirement coordination.
- Governance history and traceability.

The engine uses domain adapters for specialised operations and the Policy Evaluation Service for applicable policy decisions.

### 4.7 Review, approval and publication separation

These capabilities must remain separate even if a future implementation shares technical infrastructure.

**Review** evaluates evidence, quality, completeness and domain correctness.

**Recommendation** communicates a review outcome. It does not grant publication authority.

**Approval** records a formal decision by an authorised approver against the exact governed record and version.

**Publication** is an independently authorised operation that makes an eligible version official.

A user who performs one stage must not automatically acquire authority to perform the others.

### 4.8 Platform control components

The platform control zone provides common safeguards.

- Identity and authority resolution establishes who is acting and under which authority.
- The Protected Permission Catalogue provides centrally defined permission meanings.
- Policy Evaluation determines whether the requested action satisfies mandatory and domain-specific requirements.
- Platform Audit records the action and outcome.
- Integrity services protect consistency and reliable processing.

No specialised domain may disable mandatory platform controls through adapter configuration or domain policy.

### 4.9 Source and provenance components

The Source Registry maintains permanent source identities and traceable source versions.

The specialised domain owns its provenance relationships and identifies which source version supports which catalogue record version.

The central governance process validates that required evidence exists and that the relevant source references satisfy applicable verification and policy requirements.

Source verification is not equivalent to catalogue approval.

### 4.10 Platform Audit component

The Platform Audit Service records global governance events and platform-level authority actions.

It is separate from the existing institution-scoped AuditLog.

A reusable audit service may support both contexts only where the separate authority, storage, access and retention boundaries remain intact.

### 4.11 Component dependency rules

The following dependency rules are mandatory:

1. Governance workflows resolve domains through the Governance Domain Registry.
2. Governance workflows resolve specialised records through stable governed-record references.
3. Specialised record operations pass through the registered domain adapter.
4. Governance actions are evaluated against applicable platform and domain policies.
5. Sensitive actions require centrally defined permissions and contextual authority checks.
6. Approval and publication operate on exact record versions.
7. Publication is coordinated through the Publication Enforcement Service and domain adapter.
8. Source evidence is resolved through the Source Registry and domain provenance integration.
9. Global governance actions produce attributable Platform Audit events.
10. Domain retirement must not erase governance history or specialised catalogue history.

### 4.12 Logical component relationship

```mermaid
flowchart TB
    subgraph PLATFORM["Platform Control Zone"]
        ID["Identity and Authority"]
        PERM["Protected Permission Catalogue"]
        POLICY["Policy Evaluation Service"]
        AUDIT["Platform Audit Service"]
        INTEGRITY["Integrity and Recovery"]
    end

    subgraph GOVERNANCE["Central Governance Zone"]
        REG["Governance Domain Registry"]
        REF["Governed Record Reference Service"]
        ENGINE["Shared Governance Engine"]
        REVIEW["Review and Recommendation"]
        APPROVE["Approval Service"]
        PUBLISH["Publication Enforcement"]
        SOURCE["Source Registry"]
        PROV["Provenance Integration"]
    end

    subgraph DOMAIN["Domain Zone"]
        ADAPTER["Controlled Domain Adapter"]
        CATALOGUE["Specialised Catalogue"]
        VERSION["Domain-Owned Version History"]
    end

    ID --> PERM
    ID --> POLICY
    PERM --> POLICY
    REG --> ENGINE
    REG --> ADAPTER
    ENGINE --> REF
    REF --> ADAPTER
    ENGINE --> REVIEW
    REVIEW --> APPROVE
    APPROVE --> PUBLISH
    PUBLISH --> ADAPTER
    ADAPTER --> CATALOGUE
    CATALOGUE --> VERSION
    SOURCE --> PROV
    PROV --> CATALOGUE
    ENGINE --> POLICY
    PUBLISH --> POLICY
    ENGINE --> AUDIT
    POLICY --> AUDIT
    REG --> AUDIT
    ADAPTER --> INTEGRITY
    PUBLISH --> INTEGRITY
    CATALOGUE --> INTEGRITY
```

**Architecture interpretation:** the Governance Engine coordinates decisions; domain adapters enforce the boundary to specialised catalogues; central platform services enforce authority, policy, audit and integrity.

---

**END OF SECTION 2**

## 5. END-TO-END GOVERNANCE OPERATING ARCHITECTURE

### 5.1 Architectural Operating Principle

EduNexa shall operate global catalogue governance as a coordinated platform capability rather than as independent approval workflows implemented separately by each catalogue.

The Governance Engine coordinates the governance lifecycle while specialised catalogue domains retain ownership of their records, structures, validation rules and domain-specific version content.

The architecture shall enforce the following separation:

- Domain ownership determines where authoritative catalogue data is stored and maintained.
- The Governance Domain Registry determines which domains are recognised and governed by the platform.
- The Governed Record Reference Service identifies the exact specialised record involved in a governance operation.
- The Domain Adapter Framework provides controlled access to domain-specific operations.
- The Governance Engine coordinates proposals, reviews, approvals and publication.
- The Policy Evaluation Service determines which governance rules apply.
- The Protected Permission Catalogue defines the permissions required for each action.
- The Source Registry and provenance relationships preserve the evidence supporting catalogue records and changes.
- The Version Coordination capability preserves exact version references and historical lineage.
- The Platform Audit Service records accountable platform-level governance activity.

No component may bypass the authority boundaries of another component.

### 5.2 Canonical Governance Transaction

Every governed catalogue change shall follow a coordinated transaction model.

**Stage 1 — Domain registration and eligibility**

Before a record participates in central governance:

1. Its catalogue domain must exist in the Governance Domain Registry.
2. The domain must be active and authorised for the requested governance operation.
3. Its registered adapter must be recognised by the platform.
4. The adapter must establish that the target record exists in the specialised catalogue.
5. The record must have a permanent governed identity.
6. The requested operation must be supported by the domain's registered governance capabilities.

A domain that is inactive, suspended or retired cannot initiate new operations contrary to its registered lifecycle policy.

**Stage 2 — Proposal creation**

A proposer initiates a change through the relevant domain interface.

The Governance Engine receives:

- Domain identity.
- Permanent governed record reference.
- Operation type.
- Target record version.
- Proposed change description.
- Proposed effective date, where applicable.
- Source evidence references.
- Supporting rationale.
- Actor identity and request context.
- Idempotency reference for safe request processing.

The Domain Adapter validates the target reference and confirms that the specialised catalogue can support the requested operation.

The Governance Engine creates a proposal linked to the exact target record and version.

A proposal does not itself change an authoritative published catalogue record.

**Stage 3 — Policy and permission evaluation**

Before accepting or advancing the proposal, the platform evaluates two separate questions:

1. Is the actor authorised to perform this action in this context?
2. Is the proposed operation permitted by the applicable governance policies?

Permission evaluation and policy evaluation are independent controls.

The platform shall not treat possession of a permission as proof that an operation satisfies governance policy.

The evaluation context shall include the domain, operation, actor, target record, target version, applicable policy version and relevant organisational or platform scope.

Possible policy outcomes include:

- ALLOWED
- ALLOWED_WITH_ADDITIONAL_REQUIREMENTS
- BLOCKED
- REQUIRES_REVIEW
- REQUIRES_HIGHER_APPROVAL
- POLICY_CONFLICT
- INSUFFICIENT_CONTEXT

A blocked or unresolved policy decision prevents progression where the applicable policy requires it.

**Stage 4 — Review and evidence verification**

The Review Service coordinates independent examination of the proposal.

Reviewers assess:

- Domain-specific correctness.
- Structural and reference integrity.
- Source authority and reliability.
- Provenance completeness.
- Compatibility with existing catalogue records.
- Geographic or cross-domain implications, where applicable.
- Version conflicts.
- Policy compliance.
- Potential impact on institutions and dependent records.

A review recommendation is not an approval.

Review outcomes shall be recorded with reviewer identity, timestamp, decision, rationale and the exact proposal and version examined.

**Stage 5 — Approval**

The Approval Service evaluates whether the proposal satisfies the required approval conditions.

Approval shall be bound to:

- Proposal identity.
- Domain identity.
- Permanent governed record identity.
- Exact target version.
- Proposed change identity.
- Applicable policy version.
- Required approval authority.

Any material change to the proposal or target version shall trigger the applicable reassessment rules.

Approval shall not be interpreted as publication.

**Stage 6 — Publication eligibility and enforcement**

The Publication Enforcement Service performs a final eligibility evaluation.

Publication shall be blocked unless all mandatory conditions are satisfied:

1. Domain is authorised and active.
2. Target record reference resolves successfully.
3. Target version remains valid.
4. Required reviews are complete.
5. Required approvals are valid.
6. Approval applies to the exact change and version.
7. Required provenance evidence exists.
8. Domain-specific validation succeeds.
9. Applicable policies permit publication.
10. Publisher possesses the required platform authority.
11. No unresolved blocking conflict exists.
12. Publication has not already been completed for the same operation.

The Domain Adapter executes the domain-owned publication operation.

The Governance Engine coordinates and records the operation but does not directly take ownership of the specialised catalogue's data.

**Stage 7 — Version coordination and historical preservation**

Following successful publication:

- The domain retains ownership of its authoritative record version.
- The published version receives a stable historical reference.
- The governance decision remains linked to the exact published version.
- The previous published version remains historically traceable.
- Supersession relationships are recorded.
- Effective dates are preserved where applicable.
- Dependent records are evaluated under the relevant domain policies.

Publication of a global catalogue version does not automatically establish adoption by an institution.

**Stage 8 — Audit completion**

The Platform Audit Service records the governance transaction and its significant events.

The audit trail shall make it possible to reconstruct:

- Who initiated the change.
- Which record and domain were involved.
- Which version was targeted.
- Which evidence was considered.
- Which policies and permissions were evaluated.
- Who reviewed the proposal.
- Who approved it.
- Who published it.
- Whether publication succeeded or failed.
- Which version became authoritative.
- Which prior version was superseded.

Audit completion shall be coordinated reliably with the underlying transaction. Where asynchronous delivery is required, a durable outbox or equivalent mechanism shall prevent successful governance operations from silently losing their audit events.

### 5.3 Canonical Component Interaction

The following logical sequence defines the primary governance interaction.

```mermaid
sequenceDiagram
    actor P as Proposer
    participant D as Domain Interface
    participant A as Domain Adapter
    participant R as Domain Registry
    participant G as Governance Engine
    participant X as Permission and Policy Services
    participant S as Source Registry
    participant V as Domain Version Service
    participant W as Review and Approval
    participant U as Publication Enforcement
    participant C as Specialised Catalogue
    participant L as Platform Audit

    P->>D: Submit proposed change
    D->>A: Resolve target record
    A->>R: Validate registered domain
    R-->>A: Domain status and capabilities
    A->>C: Validate record and version
    C-->>A: Record reference and version
    A-->>G: Validated governed reference
    G->>X: Evaluate permissions and policies
    X-->>G: Decision and requirements
    G->>S: Validate evidence references
    S-->>G: Source and provenance status
    G->>W: Submit proposal for review
    W-->>G: Review recommendation
    G->>W: Obtain required approval
    W-->>G: Approval decision
    G->>U: Request publication eligibility
    U->>X: Re-evaluate publication controls
    X-->>U: Publication decision
    U->>A: Authorised publication request
    A->>C: Execute domain-owned publication
    C->>V: Record published version
    V-->>G: Published version reference
    G->>L: Record governance events
    L-->>G: Audit acknowledgement
    G-->>P: Return final transaction status
```

The diagram represents logical responsibilities and message flow. It does not prescribe a specific transport protocol, deployment topology or database implementation.

### 5.4 Transaction Boundaries and Failure Behaviour

The architecture shall distinguish between:

- A governance proposal being created.
- A proposal being approved.
- A catalogue version being published.
- An audit event being durably recorded.

These are related but distinct outcomes.

A failure at any stage shall not be represented as successful completion of the entire governance transaction.

The following controls are mandatory:

**A. Duplicate request protection**

Repeated submission of the same request shall not create unintended duplicate proposals or duplicate publications.

Idempotency shall be applied to operations where retrying could otherwise produce duplicate effects.

**B. Concurrent change protection**

A proposal based on an outdated version shall not silently overwrite a newer version.

The Domain Adapter and version coordination mechanism shall detect stale-version conflicts and require reassessment where necessary.

**C. Publication failure**

If domain publication fails, the proposal shall not be reported as successfully published.

The system shall retain the approval and publication attempt history and support controlled retry or reconciliation.

**D. Audit delivery failure**

Audit delivery failures shall be detected and recoverable.

The platform shall not silently discard required audit events.

**E. Partial completion**

Where multiple domain operations are involved, the platform shall explicitly record partial completion and reconciliation requirements rather than falsely reporting atomic success.

**F. Recovery**

Recovery procedures shall preserve published history, governance decisions, provenance and audit integrity.

### 5.5 Cross-Domain Governance Transactions

Some catalogue changes may affect more than one domain.

Examples include:

- A geographic boundary change affecting education jurisdiction coverage.
- A country or territory status change affecting institutional classification.
- A curriculum change affecting assessment structures.
- A source correction affecting multiple published catalogue records.

Cross-domain operations shall not assume that multiple specialised catalogues share one database transaction.

Instead, the platform shall coordinate dependent operations through explicit references, dependency validation, policy evaluation and controlled publication.

Each participating domain retains ownership of its records.

The Governance Engine shall maintain the relationship between the coordinated proposals, approvals, publication outcomes and resulting versions.

Where a dependency cannot be completed, the platform shall apply the relevant blocking, deferral or reconciliation policy.

### 5.6 Institution Adoption Boundary

Central publication and institutional adoption are separate lifecycle events.

The Global Governance Platform is responsible for authoritative catalogue governance and publication.

Institutional processes are responsible for evaluating, adopting and applying published catalogue versions under applicable institutional rules.

The platform shall preserve:

- The globally published version.
- The institution's adopted version.
- The adoption decision and authority.
- Adoption effective dates.
- Transition requirements.
- Institution-specific implementation history.

An institution shall not be able to alter the centrally published authoritative record by changing its local adoption data.

### 5.7 Architectural Acceptance Conditions

The operating architecture is considered conformant only when the following conditions can be demonstrated in detailed design and subsequent verification:

1. Every governed record has a stable identity and an authorised domain owner.
2. Every governance operation resolves through a registered domain and controlled adapter.
3. Permission and policy evaluation are independently enforced.
4. Review, approval and publication remain separate decisions.
5. Approval is bound to the exact proposed change and target version.
6. Publication is performed through the authorised domain boundary.
7. Published history remains immutable and traceable.
8. Source provenance can be reconstructed.
9. Platform audit can reconstruct the governance lifecycle.
10. Cross-domain dependencies are explicitly coordinated.
11. Institutional adoption remains separate from global publication.
12. Failure, retry, concurrency and recovery behaviour are explicitly controlled.

### 5.8 Implementation Boundary

This section defines the approved logical operating architecture.

It does not authorise:

- Prisma model changes.
- Database migrations.
- SQL execution.
- Database writes.
- Backend route or service implementation.
- Frontend implementation.
- Production deployment.
- Modification or deletion of existing institutional data.

All such work requires a separate implementation authorisation.

**END OF SECTION 3**

## 6. GLOBAL GOVERNANCE DATA ARCHITECTURE AND LOGICAL RELATIONSHIPS

### 6.1 Data Architecture Principles

The Global Governance Platform shall use a distributed domain-ownership model coordinated by a shared governance control plane.

The Governance Engine shall not become a universal storage table for every catalogue record.

Each specialised domain shall retain its own authoritative data structures, while shared governance capabilities maintain the identities, references, lifecycle decisions, policies, provenance links and audit history required to govern those records.

The logical data architecture shall enforce the following principles:

1. Permanent identities shall be independent of mutable names, codes and display labels.
2. Domain-owned catalogue content shall remain in its specialised domain.
3. Governance records shall reference specialised records rather than duplicate their authoritative content.
4. Version references shall identify exact domain-owned versions.
5. Governance decisions shall preserve the policy and permission context under which they were made.
6. Published history shall remain traceable and protected from silent alteration.
7. Provenance relationships shall identify the exact evidence supporting a record or version.
8. Platform audit records shall remain separate from institution-scoped operational audit records.
9. Institution adoption records shall remain separate from central publication records.
10. Cross-domain relationships shall be explicit, validated and historically traceable.

### 6.2 Logical Data Ownership Zones

The platform shall distinguish five logical data ownership zones.

**Zone A — Specialised Domain Catalogue Data**

Owned by individual catalogue domains.

Examples include:

- Geographic entities.
- Geographic names and aliases.
- Geographic codes.
- Geographic subdivisions.
- Geographic relationships.
- Geographic boundary versions.
- Geographic boundary geometry.
- Education jurisdictions and geographic coverage.
- Curriculum frameworks and curriculum versions.
- Assessment and qualification catalogues.
- Other future centrally governed catalogues.

Each domain defines its own specialised record structures and validation rules.

**Zone B — Central Governance Control Data**

Owned by the shared Governance Platform.

This zone contains:

- Governance domain registrations.
- Governed record references.
- Governance proposals.
- Governance change coordination.
- Review decisions.
- Approval decisions.
- Publication decisions.
- Governance lifecycle state.
- Governance policy definitions and versions.
- Governance transaction relationships.

These records coordinate governance without replacing domain-owned catalogue content.

**Zone C — Evidence and Provenance Data**

Owned by the Source Registry and provenance capabilities.

This zone contains:

- Source identities.
- Source versions.
- Issuer and authority metadata.
- Verification history.
- Source relationships.
- Record-to-source evidence links.
- Version-specific provenance relationships.
- Conflicting and superseded source references.

**Zone D — Platform Security and Accountability Data**

Owned by central platform control services.

This zone contains:

- Protected permission definitions.
- Platform authority assignments.
- Policy evaluation records.
- Security-sensitive governance decisions.
- Platform audit events.
- Integrity and recovery metadata.

Institutional authority and audit data remain separately scoped.

**Zone E — Institutional Adoption and Local Operational Data**

Owned by institutional operations.

This zone contains:

- Institutional adoption decisions.
- Adopted catalogue version references.
- Local implementation settings.
- Institution-specific transition records.
- Local operational history.

This zone shall not alter the authoritative central catalogue.

### 6.3 Core Logical Entity Catalogue

The following entities define the logical architecture. They are conceptual specifications, not approved Prisma models or database migration instructions.

#### A. Governance Domain Registry

**GovernanceDomain**

Purpose: permanent registration of a governed catalogue domain.

Logical attributes:

- domainId — permanent identifier.
- domainCode — globally unique stable code.
- domainName — recognised domain name.
- domainDescription — purpose and scope.
- domainOwner — accountable platform authority.
- domainStatus — lifecycle state.
- domainPolicyReference — applicable policy configuration.
- adapterIdentifier — registered domain adapter.
- supportedGovernanceCapabilities — declared supported operations.
- registrationDate — original registration date.
- effectiveFrom — date domain registration takes effect.
- retiredAt — optional retirement date.
- createdAt and updatedAt — lifecycle timestamps.

Constraints:

- Domain identity shall never depend on its display name.
- Domain codes shall not be casually reused.
- Domain retirement shall not delete its governance history.
- Only authorised platform authorities may register or change a domain.
- Every active governed domain shall have a recognised ownership and adapter configuration.

#### B. Governed Record Identity and Reference

**GovernedRecordReference**

Purpose: provide a stable central reference to a specialised catalogue record.

Logical attributes:

- governedRecordId — permanent governance reference.
- domainId — registered owning domain.
- domainRecordId — permanent identity in the specialised catalogue.
- recordType — domain-defined record type.
- recordStatus — governance reference lifecycle state.
- createdAt — reference registration time.
- retiredAt — optional retirement time.

Identity rule:

The combination of owning domain and permanent domain record identity shall resolve to one stable governed reference.

The governed reference shall not contain a duplicate authoritative copy of the specialised record.

A domain record's name, code, classification or descriptive content may change without changing its permanent identity.

#### C. Governance Proposal

**GovernanceProposal**

Purpose: represent a formally submitted request to create, amend, correct, supersede or retire a governed catalogue record.

Logical attributes:

- proposalId — permanent proposal identity.
- governedRecordId — target governed record.
- domainId — owning domain.
- operationType — proposed operation.
- targetVersionReference — exact version being changed.
- proposalStatus — current lifecycle state.
- proposerIdentity — originating actor.
- submittedAt — submission timestamp.
- rationale — reason for the proposed change.
- proposedEffectiveDate — optional effective date.
- idempotencyReference — duplicate-request protection.
- policyEvaluationReference — applicable evaluation.
- createdAt and updatedAt — record timestamps.

A proposal shall remain identifiable after rejection, withdrawal, supersession or publication.

#### D. Governance Change

**GovernanceChange**

Purpose: describe the specific change being evaluated and coordinated.

Logical attributes:

- changeId — permanent change identity.
- proposalId — originating proposal.
- changeType — domain-specific change classification.
- targetRecordReference — exact target.
- targetVersionReference — exact base version.
- proposedVersionReference — resulting version reference, when established.
- changeSummary — human-readable summary.
- changeStatus — lifecycle state.
- effectiveDate — intended effective date.
- createdAt — creation timestamp.

The proposal represents the request and its governance lifecycle.

The change represents the specific catalogue modification associated with that request.

A proposal may contain multiple coordinated change items where domain policy permits.

#### E. Governance Review

**GovernanceReview**

Purpose: preserve independent examination and recommendation.

Logical attributes:

- reviewId — permanent review identity.
- proposalId — reviewed proposal.
- changeId — reviewed change.
- reviewerIdentity — responsible reviewer.
- reviewType — required review category.
- reviewOutcome — recommendation or request for further work.
- reviewRationale — explanation.
- reviewedVersionReference — exact version examined.
- reviewedAt — review timestamp.

Reviews shall not be silently overwritten.

A new review or review revision shall preserve the prior decision history.

#### F. Governance Approval

**GovernanceApproval**

Purpose: preserve formal authorisation for a specific governed change.

Logical attributes:

- approvalId — permanent approval identity.
- proposalId — approved proposal.
- changeId — approved change.
- approverIdentity — authorised decision-maker.
- approvalAuthorityReference — authority used.
- approvedVersionReference — exact target version.
- approvedPolicyReference — applicable policy version.
- approvalOutcome — approved, rejected or other permitted outcome.
- approvalRationale — decision explanation.
- approvedAt — decision timestamp.
- validityStatus — whether approval remains valid.

Approval shall be invalidated or reassessed when its binding conditions change under applicable policy.

#### G. Governance Publication

**GovernancePublication**

Purpose: record the centrally authorised publication event.

Logical attributes:

- publicationId — permanent publication identity.
- proposalId — originating proposal.
- changeId — published change.
- governedRecordId — affected record.
- domainId — owning domain.
- publishedVersionReference — exact resulting domain version.
- approvalReference — required approval.
- publicationPolicyReference — applicable publication rules.
- publisherIdentity — authorised publishing actor.
- publicationStatus — outcome.
- publishedAt — publication timestamp.
- effectiveFrom — effective date, where applicable.
- supersededPublicationReference — prior publication, where applicable.

Publication history shall remain immutable after successful publication.

#### H. Catalogue Version Reference

**CatalogueVersionReference**

Purpose: identify and coordinate domain-owned catalogue versions without taking ownership of their content.

Logical attributes:

- versionReferenceId — permanent central version reference.
- domainId — owning domain.
- governedRecordId — governed record.
- domainVersionId — exact domain-owned version identity.
- versionLabel — domain-provided version label.
- versionStatus — domain-reported lifecycle status.
- effectiveFrom — effective date.
- effectiveTo — optional end date.
- contentFingerprint — integrity verification value, where supported.
- recordedAt — central reference registration time.

The specialised domain remains authoritative for the version's content.

#### I. Source Registry

**GovernanceSource**

Purpose: centrally identify authoritative, supporting and historical sources.

Logical attributes:

- sourceId — permanent source identity.
- sourceTitle — source title.
- issuingAuthority — issuing body.
- publisher — publisher.
- sourceCategory — source classification.
- jurisdictionReference — optional geographic or institutional jurisdiction.
- publicationDate — publication date.
- editionReference — edition or source version.
- sourceLocation — URL or physical reference.
- languageCode — source language.
- sourceStatus — lifecycle status.
- verificationStatus — verification state.
- retrievedAt — retrieval timestamp.
- createdAt and updatedAt — lifecycle timestamps.

#### J. Provenance Relationship

**GovernanceProvenance**

Purpose: connect exact source evidence to exact governed records or versions.

Logical attributes:

- provenanceId — permanent relationship identity.
- sourceId — source identity.
- sourceVersionReference — exact source edition or version.
- governedRecordId — affected governed record.
- domainVersionReference — exact catalogue version supported.
- evidenceRole — primary, supporting, legal, historical, verification, correction or contradictory.
- evidenceLocation — page, section or other precise reference.
- rationale — explanation of relevance.
- verificationStatus — verification state.
- verifiedBy — responsible verifier.
- verifiedAt — verification timestamp.

A provenance relationship attached to one version shall not automatically be treated as evidence for every later version.

#### K. Governance Policy and Policy Version

**GovernancePolicy**

Purpose: define centrally controlled governance policy identity and ownership.

Logical attributes:

- policyId — permanent policy identity.
- policyCode — stable policy code.
- policyName — policy name.
- policyOwner — responsible authority.
- policyScope — applicable platform or domain scope.
- policyStatus — lifecycle state.
- createdAt — registration timestamp.

**GovernancePolicyVersion**

Purpose: preserve the exact policy rules applied to a governance decision.

Logical attributes:

- policyVersionId — permanent policy-version identity.
- policyId — parent policy identity.
- versionNumber — policy version label.
- policyContentReference — controlled rule-set reference.
- effectiveFrom — effective date.
- effectiveTo — optional end date.
- approvalReference — policy approval.
- policyStatus — version lifecycle state.

A historical governance decision shall retain the exact policy version used at the time.

#### L. Permission Catalogue

**PlatformPermission**

Purpose: centrally define protected platform permission identities.

Logical attributes:

- permissionId — permanent permission identity.
- permissionKey — stable permission key.
- permissionName — recognised name.
- permissionDescription — meaning and limits.
- authorityScope — permitted authority scope.
- riskClassification — risk level.
- permissionStatus — lifecycle state.
- createdAt and updatedAt — timestamps.

Institutional roles may use only centrally defined permissions expressly permitted for institutional assignment.

Platform permissions shall not be created or redefined by institution administrators.

#### M. Policy Evaluation Record

**PolicyEvaluation**

Purpose: preserve the result and context of policy evaluation.

Logical attributes:

- evaluationId — permanent evaluation identity.
- proposalId — evaluated proposal, where applicable.
- changeId — evaluated change, where applicable.
- domainId — relevant domain.
- operationType — evaluated action.
- policyVersionReferences — exact policy versions evaluated.
- evaluationOutcome — decision result.
- evaluationContextReference — controlled context reference.
- evaluatedAt — evaluation timestamp.
- evaluatorVersion — evaluation service version.

Sensitive context shall be minimised and protected.

#### N. Platform Audit Event

**PlatformAuditEvent**

Purpose: preserve platform-level governance accountability independently from institution-scoped operational audit.

Logical attributes:

- auditEventId — permanent event identity.
- eventType — event classification.
- actorIdentity — responsible actor or system.
- action — action performed.
- targetReference — affected platform or governed record.
- domainReference — affected domain, where applicable.
- transactionReference — governance transaction.
- eventTimestamp — occurrence time.
- outcome — success, failure or partial outcome.
- correlationReference — related operation.
- integrityMetadata — tamper-evidence metadata, where supported.

Platform audit shall remain a separate stream from the existing institution-scoped AuditLog.

#### O. Institutional Adoption Reference

**InstitutionCatalogueAdoption**

Purpose: record an institution's adoption of a centrally published catalogue version.

Logical attributes:

- adoptionId — permanent adoption identity.
- institutionReference — institution identity.
- domainId — catalogue domain.
- governedRecordId — governed record.
- publishedVersionReference — exact centrally published version.
- adoptionStatus — adoption lifecycle state.
- adoptionDecisionAuthority — responsible institutional authority.
- adoptedAt — adoption decision timestamp.
- effectiveFrom — adoption effective date.
- transitionReference — applicable transition record.

Institutional adoption shall never mutate the central publication.

### 6.4 Logical Relationship Model

The central relationships shall follow this conceptual structure:

```mermaid id="r9g5p2"
erDiagram
    GOVERNANCE_DOMAIN ||--o{ GOVERNED_RECORD_REFERENCE : owns
    GOVERNED_RECORD_REFERENCE ||--o{ GOVERNANCE_PROPOSAL : receives
    GOVERNANCE_PROPOSAL ||--o{ GOVERNANCE_CHANGE : contains
    GOVERNANCE_PROPOSAL ||--o{ GOVERNANCE_REVIEW : reviewed_by
    GOVERNANCE_PROPOSAL ||--o{ GOVERNANCE_APPROVAL : approved_by
    GOVERNANCE_PROPOSAL ||--o{ GOVERNANCE_PUBLICATION : results_in
    GOVERNED_RECORD_REFERENCE ||--o{ CATALOGUE_VERSION_REFERENCE : identifies
    GOVERNANCE_DOMAIN ||--o{ CATALOGUE_VERSION_REFERENCE : coordinates
    GOVERNANCE_SOURCE ||--o{ GOVERNANCE_PROVENANCE : supports
    GOVERNED_RECORD_REFERENCE ||--o{ GOVERNANCE_PROVENANCE : evidenced_by
    GOVERNANCE_POLICY ||--o{ GOVERNANCE_POLICY_VERSION : versions
    GOVERNANCE_POLICY_VERSION ||--o{ POLICY_EVALUATION : evaluated_by
    GOVERNANCE_PROPOSAL ||--o{ POLICY_EVALUATION : evaluated_for
    GOVERNANCE_PROPOSAL ||--o{ PLATFORM_AUDIT_EVENT : generates
    GOVERNANCE_PUBLICATION ||--o{ PLATFORM_AUDIT_EVENT : recorded_by
    GOVERNED_RECORD_REFERENCE ||--o{ INSTITUTION_CATALOGUE_ADOPTION : adopted_as
    CATALOGUE_VERSION_REFERENCE ||--o{ INSTITUTION_CATALOGUE_ADOPTION : adopted_version
```

The diagram expresses logical associations. It does not require all relationships to be implemented as direct relational foreign keys. Some references may be resolved through controlled domain adapters or service contracts.

### 6.5 Identity and Referential Integrity Rules

The following rules are mandatory:

1. Every domain, governed record, proposal, change, review, approval, publication, source, policy, permission and audit event shall have a permanent identity.
2. Human-readable codes and names shall not serve as primary identity.
3. Domain-owned records shall retain their domain-native identities.
4. A governed record reference shall resolve to one registered domain and one permanent domain record.
5. Exact version references shall be retained for reviews, approvals and publications.
6. A reference to a retired record shall remain historically resolvable.
7. A deleted or unavailable domain record shall not cause historical governance decisions to lose their identity.
8. Invalid cross-domain references shall be rejected.
9. Relationship changes shall preserve applicable history.
10. Published records and their historical provenance shall not be silently rewritten.

### 6.6 Ownership and Write Authority Matrix

| Logical data area | Authoritative owner | Permitted control |
|---|---|---|
| Geographic catalogue | Geographic Catalogue domain | Domain-controlled changes |
| Curriculum catalogue | Curriculum domain | Domain-controlled changes |
| Domain registration | Platform governance authority | Central registration |
| Governed record references | Governance Platform | Controlled reference management |
| Proposals and changes | Governance Engine | Lifecycle coordination |
| Reviews | Review Service | Independent review recording |
| Approvals | Approval Service | Authorised decision recording |
| Publication events | Publication Service | Controlled publication recording |
| Catalogue version content | Specialised domain | Domain-owned versioning |
| Source identities | Source Registry | Central source management |
| Provenance links | Provenance capability | Controlled evidence relationships |
| Governance policies | Platform policy authority | Central policy governance |
| Permission definitions | Platform security authority | Protected central management |
| Platform audit events | Platform Audit Service | Append-only accountability |
| Institution adoption | Institution authority | Local adoption decisions |

No service shall gain unrestricted write authority merely because it participates in the governance workflow.

### 6.7 Relationship Integrity and Deletion Policy

The architecture shall favour lifecycle status, retirement and supersession over physical deletion for authoritative governance records.

Physical deletion may be permitted only where legally required or explicitly authorised by applicable data governance rules.

Where deletion is required:

- Applicable retention and legal restrictions shall be evaluated.
- Required historical accountability shall be preserved lawfully.
- Referential integrity shall be maintained through appropriate tombstone or archival mechanisms.
- Published historical records shall not be silently replaced.
- The deletion action shall be independently auditable.

### 6.8 Implementation Boundary

The entities and relationships in this section are logical architecture specifications only.

They do not constitute approval to create Prisma models, modify the existing schema, introduce foreign keys, execute migrations or write database records.

Existing EduNexa structures shall be inspected and mapped against these logical responsibilities during a separately authorised implementation-readiness exercise.

**END OF SECTION 4**

## 7. GOVERNANCE LIFECYCLE STATE MACHINE AND TRANSITION RULES

### 7.1 Lifecycle Control Model

The Governance Engine shall implement a controlled lifecycle state machine.

A governance proposal shall not move between lifecycle states through arbitrary status updates.

Every transition shall be executed through an authorised governance operation that evaluates:

- Current lifecycle state.
- Requested transition.
- Actor identity and authority.
- Applicable permission.
- Applicable governance policy.
- Required evidence.
- Review and approval prerequisites.
- Exact record and version references.
- Outstanding conflicts or blocking conditions.

A transition shall produce a recorded decision and an accountable event.

The state machine shall distinguish proposal lifecycle, review lifecycle, approval lifecycle, publication lifecycle and domain-owned catalogue lifecycle. These lifecycles interact but shall not be collapsed into one status field.

### 7.2 Canonical Proposal States

The canonical proposal lifecycle shall include:

| State | Meaning |
|---|---|
| DRAFT | Proposal is being prepared and has not been formally submitted |
| SUBMITTED | Proposal has passed initial submission checks |
| UNDER_REVIEW | Proposal is undergoing required examination |
| CHANGES_REQUESTED | Review requires modifications before progression |
| RECOMMENDED | Required review has produced a positive recommendation |
| PENDING_APPROVAL | Proposal is awaiting the required approval decision |
| APPROVED | Required approval conditions have been satisfied |
| PENDING_PUBLICATION | Proposal is awaiting final publication enforcement |
| PUBLISHED | Approved change has been successfully published |
| REJECTED | Proposal has been formally rejected |
| WITHDRAWN | Proposal has been withdrawn through an authorised operation |
| SUPERSEDED | Proposal has been replaced by a later proposal or governance transaction |
| CANCELLED | Proposal has been cancelled under an authorised lifecycle rule |

A proposal's state shall describe its governance lifecycle, not the full lifecycle of the underlying catalogue record.

### 7.3 Canonical State Transition Model

The normal lifecycle shall follow this route:

```mermaid id="m3k8v1"
stateDiagram-v2
    [*] --> DRAFT
    DRAFT --> SUBMITTED: Submit
    SUBMITTED --> UNDER_REVIEW: Accept for review
    UNDER_REVIEW --> CHANGES_REQUESTED: Request changes
    CHANGES_REQUESTED --> DRAFT: Revise
    UNDER_REVIEW --> RECOMMENDED: Recommend
    RECOMMENDED --> PENDING_APPROVAL: Start approval
    PENDING_APPROVAL --> APPROVED: Approve
    PENDING_APPROVAL --> REJECTED: Reject
    APPROVED --> PENDING_PUBLICATION: Request publication
    PENDING_PUBLICATION --> PUBLISHED: Publish successfully
    DRAFT --> WITHDRAWN: Withdraw
    SUBMITTED --> WITHDRAWN: Withdraw if permitted
    UNDER_REVIEW --> WITHDRAWN: Withdraw if permitted
    RECOMMENDED --> WITHDRAWN: Withdraw if permitted
    PENDING_APPROVAL --> WITHDRAWN: Withdraw if permitted
    APPROVED --> SUPERSEDED: Replaced before publication
    PENDING_PUBLICATION --> SUPERSEDED: Replaced before publication
    SUBMITTED --> CANCELLED: Authorised cancellation
    UNDER_REVIEW --> CANCELLED: Authorised cancellation
    PUBLISHED --> [*]
    REJECTED --> [*]
    WITHDRAWN --> [*]
    SUPERSEDED --> [*]
    CANCELLED --> [*]
```

The state diagram represents the normal lifecycle. Additional transition restrictions and domain-specific requirements shall be enforced through policy evaluation.

### 7.4 Transition Definitions and Preconditions

#### Transition T01 — Create Draft

**From:** No proposal  
**To:** DRAFT

Required conditions:

- Actor is authenticated.
- Actor has permission to initiate the relevant proposal type.
- Domain is registered and eligible.
- Target record can be resolved or a permitted new-record operation is declared.
- Required initial context is available.

The system creates a permanent proposal identity.

A draft shall not be treated as an official catalogue change.

#### Transition T02 — Submit Proposal

**From:** DRAFT  
**To:** SUBMITTED

Required conditions:

- Mandatory proposal fields are complete.
- Target record identity is valid.
- Target version is valid where applicable.
- Domain adapter validation succeeds.
- Required source references are supplied.
- Submission permission is granted.
- Applicable submission policies permit progression.
- Idempotency checks pass.

The system records the submitting actor and submission timestamp.

#### Transition T03 — Accept for Review

**From:** SUBMITTED  
**To:** UNDER_REVIEW

Required conditions:

- Domain remains active.
- Proposal remains eligible.
- Required submission validation is complete.
- Review authority and assignment rules are satisfied.
- No blocking policy conflict exists.

The system records review initiation and reviewer assignment.

#### Transition T04 — Request Changes

**From:** UNDER_REVIEW  
**To:** CHANGES_REQUESTED

Required conditions:

- Reviewer has the required authority.
- Review identifies specific deficiencies.
- The requested changes are documented.
- The proposal and target version are identified.

The reviewer shall provide a reason and actionable requirements.

The proposal cannot progress to approval until the required changes have been addressed and resubmitted.

#### Transition T05 — Resubmit Revised Proposal

**From:** CHANGES_REQUESTED  
**To:** DRAFT

Required conditions:

- An authorised proposer or permitted editor revises the proposal.
- Required deficiencies are addressed.
- Material changes are identified.
- Previous review history is retained.

The revised proposal shall undergo the applicable submission and review checks again.

Previous positive recommendations shall not automatically carry forward when material changes invalidate their basis.

#### Transition T06 — Recommend Proposal

**From:** UNDER_REVIEW  
**To:** RECOMMENDED

Required conditions:

- All mandatory reviews are complete.
- Required evidence is verified to the applicable standard.
- Domain validation succeeds.
- Reviewers have the required authority.
- No unresolved blocking issue remains.

The recommendation shall preserve its rationale and exact version context.

A recommendation is not an approval.

#### Transition T07 — Begin Approval

**From:** RECOMMENDED  
**To:** PENDING_APPROVAL

Required conditions:

- Review recommendation is valid.
- Required review categories are satisfied.
- Applicable approval policy is resolved.
- Approval authority is identified.
- Separation-of-duties checks pass.

The system creates or activates the required approval tasks.

#### Transition T08 — Approve Proposal

**From:** PENDING_APPROVAL  
**To:** APPROVED

Required conditions:

- Approver possesses the required permission and authority.
- Approval policy permits the decision.
- Approver satisfies separation-of-duties rules.
- Exact proposal, change and target version are identified.
- Required evidence and reviews remain valid.
- No blocking conflict exists.

The approval decision shall be immutable as a historical decision.

A later change requiring reassessment shall create a new decision or controlled invalidation record rather than silently rewriting the original approval.

#### Transition T09 — Reject Proposal

**From:** PENDING_APPROVAL  
**To:** REJECTED

Required conditions:

- Actor possesses the required approval authority.
- Rejection reason is recorded.
- Relevant evidence and policy context are preserved.

A rejected proposal shall remain historically accessible.

Any later attempt to pursue the same change shall follow the applicable new-proposal or formally permitted reopening policy.

#### Transition T10 — Request Publication

**From:** APPROVED  
**To:** PENDING_PUBLICATION

Required conditions:

- Approval is valid.
- Approval matches the exact proposed change and target version.
- Domain remains eligible for publication.
- Publication authority is established.
- Required publication checks can be performed.

The proposal enters controlled publication processing.

#### Transition T11 — Publish

**From:** PENDING_PUBLICATION  
**To:** PUBLISHED

Required conditions:

- Final publication eligibility succeeds.
- The domain adapter validates the publication request.
- The specialised catalogue accepts the domain-owned publication operation.
- The resulting version reference is confirmed.
- Publication is not a duplicate operation.

The system records the resulting published version and completes the governance publication event.

A failed publication attempt shall not transition the proposal to PUBLISHED.

#### Transition T12 — Withdraw

**From:** Eligible non-terminal states  
**To:** WITHDRAWN

Required conditions:

- Actor has withdrawal authority.
- The current lifecycle state permits withdrawal.
- No mandatory legal or operational restriction prevents withdrawal.
- Withdrawal rationale is recorded.

Withdrawal shall not erase prior reviews, approvals or audit events.

After publication, withdrawal of the proposal shall not be used as a substitute for a governed correction, supersession or retirement operation.

#### Transition T13 — Supersede

**From:** Eligible non-terminal states  
**To:** SUPERSEDED

Required conditions:

- A replacement proposal or transaction exists.
- Replacement relationship is recorded.
- The applicable policy permits supersession.
- The previous proposal's history is preserved.

Supersession shall not delete the original proposal or its evidence.

#### Transition T14 — Cancel

**From:** Eligible non-terminal states  
**To:** CANCELLED

Required conditions:

- Cancellation is permitted by lifecycle policy.
- The authorised actor or system process is identified.
- Cancellation rationale is recorded.
- Any related reservations, assignments or pending operations are reconciled.

Cancellation shall not be used to conceal a rejection or failed publication.

### 7.5 Separate Review, Approval and Publication State Machines

The proposal lifecycle shall not be used as a substitute for the state of individual reviews, approvals or publications.

**Review lifecycle**

Permitted logical states:

- NOT_STARTED
- ASSIGNED
- IN_PROGRESS
- RECOMMENDED
- CHANGES_REQUESTED
- COMPLETED
- WITHDRAWN
- INVALIDATED

A completed review remains historically preserved.

**Approval lifecycle**

Permitted logical states:

- NOT_REQUIRED
- PENDING
- APPROVED
- REJECTED
- EXPIRED
- INVALIDATED
- SUPERSEDED

An approval must remain bound to its exact change and version.

**Publication lifecycle**

Permitted logical states:

- NOT_REQUESTED
- PENDING_ELIGIBILITY
- ELIGIBLE
- PUBLICATION_IN_PROGRESS
- PUBLISHED
- FAILED
- RECONCILIATION_REQUIRED
- SUPERSEDED
- RETIRED

A publication failure is not equivalent to proposal rejection.

A published version remains part of the historical catalogue record even after it is superseded.

### 7.6 Separation-of-Duties Enforcement

The platform shall enforce role separation according to the relevant domain and operation risk.

The default control shall be:

- Proposer: initiates the change.
- Reviewer: examines and recommends.
- Approver: authorises the change.
- Publisher: executes the authorised publication.

The same actor shall not perform incompatible stages of a high-risk governance transaction.

Where an exception is legally or operationally necessary, it must be explicitly authorised by a protected policy, narrowly scoped, justified and independently auditable.

A role name alone shall not establish authority. The platform must evaluate the actor's effective permissions and contextual authority.

### 7.7 State Transition Concurrency and Version Guards

Every transition shall evaluate the proposal's current state and relevant version references.

The platform shall prevent:

- Two conflicting transitions from succeeding against the same outdated state.
- Approval against a changed proposal without reassessment.
- Publication against an outdated target version.
- Duplicate publication through repeated requests.
- Review completion against a different version from the one reviewed.
- Stale background tasks from overwriting newer lifecycle decisions.

The transition operation shall use a controlled concurrency mechanism, such as optimistic version checking or an equivalent transaction-safe approach.

### 7.8 Retry, Timeout and Recovery Rules

Retryable operations shall be distinguished from terminal decisions.

Examples:

| Situation | Required handling |
|---|---|
| Temporary adapter unavailability | Retry under controlled policy |
| Temporary audit delivery failure | Durable retry and monitoring |
| Duplicate submission | Return existing operation result where idempotency applies |
| Stale target version | Block and request reassessment |
| Missing required evidence | Keep progression blocked |
| Approval authority unavailable | Remain pending or escalate |
| Publication service failure | Record failure and reconcile |
| Conflicting domain publication | Block until resolved |
| Permanently rejected proposal | Preserve rejection; do not retry as a technical failure |

Retries shall not create duplicate approvals, reviews or publications.

### 7.9 Emergency Governance Pathway

An emergency governance pathway may exist only under a narrowly controlled platform policy.

It shall require:

1. Explicit emergency authority.
2. A clearly defined eligible operation.
3. Recorded emergency justification.
4. Identified actor and target record.
5. Minimum mandatory integrity and security checks.
6. Independent retrospective review.
7. Mandatory Platform Audit records.
8. Defined expiry or closure of the emergency condition.

Emergency handling shall not silently remove the separation-of-duties principle or permit uncontrolled changes to authoritative catalogue history.

### 7.10 Lifecycle Event and Audit Contract

Every accepted lifecycle transition shall produce a structured event containing, at minimum:

- Event identity.
- Proposal identity.
- Previous state.
- New state.
- Transition type.
- Actor identity or authorised system identity.
- Event timestamp.
- Domain identity.
- Governed record reference.
- Target version reference, where applicable.
- Policy evaluation reference.
- Permission decision reference, where applicable.
- Decision rationale or controlled reason code.
- Correlation and transaction references.

The event shall be durably recorded through the Platform Audit architecture.

Rejected transition attempts and security-sensitive failures shall also be recorded according to audit policy.

### 7.11 Lifecycle Acceptance Tests

The architecture shall be considered conformant only when detailed design and implementation verification can demonstrate:

1. Illegal state transitions are rejected.
2. Every accepted transition has an authorised actor or system identity.
3. Every transition evaluates applicable permissions and policies.
4. Review and approval remain independent.
5. Approval binds to the exact change and version.
6. Publication cannot occur before eligibility checks pass.
7. Failed publication is never represented as successful publication.
8. Repeated requests cannot create unintended duplicate effects.
9. Concurrent state changes cannot silently overwrite one another.
10. Withdrawal, rejection, cancellation and supersession preserve history.
11. Emergency operations are restricted and auditable.
12. Historical state reconstruction is possible.

### 7.12 Implementation Boundary

This lifecycle specification is an architecture design artefact.

It does not authorise implementation of workflow services, Prisma models, migrations, database writes, backend routes or frontend interfaces.

Implementation requires a separate explicit authorisation.

**END OF SECTION 5**

## 8. DOMAIN ADAPTER ARCHITECTURE AND INTEGRATION CONTRACTS

### 8.1 Architectural Purpose

The Domain Adapter Framework is the controlled integration boundary between the central Governance Platform and specialised catalogue domains.

Its purpose is to allow the Governance Engine to coordinate governance operations without directly owning, duplicating or arbitrarily modifying domain-specific catalogue data.

Every participating domain shall expose its supported governance capabilities through a registered and controlled adapter.

The adapter shall translate central governance operations into domain-specific operations while preserving the specialised domain's ownership, validation rules, identity model and versioning authority.

The adapter is a security and integrity boundary, not merely a convenience wrapper around domain database operations.

### 8.2 Adapter Design Principles

The framework shall enforce:

1. **Domain ownership:** the specialised catalogue remains authoritative for its own records.
2. **Controlled access:** the Governance Engine interacts with catalogue records through authorised adapter operations.
3. **Stable identity:** adapters resolve permanent domain record identities, not mutable names or display codes.
4. **Version precision:** every version-sensitive operation identifies the exact domain-owned version.
5. **Capability declaration:** each domain explicitly declares which governance operations it supports.
6. **Validation authority:** domain-specific validation remains within the specialised domain.
7. **Policy enforcement:** adapters cannot bypass central security and governance controls.
8. **Historical preservation:** retired records and prior versions remain resolvable where retention rules require.
9. **Failure transparency:** adapters return explicit success, failure, conflict and retry information.
10. **Audit integration:** adapter operations preserve correlation with the central governance transaction.

### 8.3 Adapter Logical Components

Each registered adapter shall provide the following logical capabilities.

| Capability | Responsibility |
|---|---|
| Identity Resolver | Resolve permanent domain record identities |
| Record Validator | Confirm record existence, type and integrity |
| Version Resolver | Identify exact domain-owned versions |
| Capability Provider | Declare supported governance operations |
| Change Validator | Validate proposed domain-specific changes |
| Dependency Resolver | Identify relevant cross-domain dependencies |
| Publication Executor | Execute authorised domain-owned publication |
| History Provider | Retrieve historical record and version references |
| Lifecycle Provider | Report domain record lifecycle status |
| Integrity Provider | Verify record and version consistency |
| Audit Context Provider | Supply correlation and operation context |

A domain may implement these capabilities through internal services, modules or other approved mechanisms.

The central architecture does not require every domain to use the same internal database schema.

### 8.4 Adapter Registration Contract

Every adapter shall be registered against an active Governance Domain Registry entry.

The registration definition shall logically identify:

- Adapter identity.
- Owning domain identity.
- Adapter contract version.
- Supported capabilities.
- Supported operation types.
- Supported record types.
- Versioning strategy.
- Validation capabilities.
- Dependency resolution capabilities.
- Publication capabilities.
- Security requirements.
- Operational status.
- Compatibility status.

An adapter shall not become operational merely because a service endpoint or code module exists.

It must be recognised by the platform and associated with an authorised domain registration.

Adapter registration changes shall be controlled and audited.

### 8.5 Canonical Adapter Request Envelope

Every governance-related adapter request shall use a consistent logical request envelope.

```json
{
  "requestId": "permanent-request-reference",
  "correlationId": "governance-transaction-reference",
  "domainId": "registered-domain-identity",
  "adapterId": "registered-adapter-identity",
  "operation": "RESOLVE_RECORD",
  "actorContext": {
    "actorId": "authenticated-actor-reference",
    "authorityScope": "PLATFORM"
  },
  "target": {
    "domainRecordId": "permanent-domain-record-identity",
    "recordType": "DOMAIN_DEFINED_TYPE",
    "versionReference": "exact-domain-version-reference"
  },
  "expectedState": "EXPECTED_DOMAIN_STATE",
  "idempotencyKey": "unique-operation-reference",
  "requestedAt": "ISO-8601-timestamp"
}
```

This is a conceptual integration envelope, not a prescribed API implementation or database structure.

Security-sensitive actor context shall be established or verified by trusted platform services. An adapter shall not trust an arbitrary actor identity supplied by an untrusted client.

### 8.6 Canonical Adapter Response Envelope

Every adapter response shall communicate the outcome explicitly.

```json
{
  "requestId": "permanent-request-reference",
  "correlationId": "governance-transaction-reference",
  "domainId": "registered-domain-identity",
  "adapterId": "registered-adapter-identity",
  "outcome": "SUCCESS",
  "result": {
    "domainRecordId": "permanent-domain-record-identity",
    "recordType": "DOMAIN_DEFINED_TYPE",
    "versionReference": "exact-domain-version-reference",
    "recordStatus": "ACTIVE",
    "integrityStatus": "VALID"
  },
  "error": null,
  "retryable": false,
  "completedAt": "ISO-8601-timestamp"
}
```

The following response outcomes shall be supported conceptually:

- SUCCESS
- NOT_FOUND
- INVALID_REFERENCE
- INVALID_OPERATION
- VERSION_CONFLICT
- STATE_CONFLICT
- VALIDATION_FAILED
- POLICY_BLOCKED
- PERMISSION_DENIED
- DOMAIN_UNAVAILABLE
- ADAPTER_UNAVAILABLE
- PUBLICATION_FAILED
- INTEGRITY_FAILURE
- RECONCILIATION_REQUIRED

The adapter shall distinguish technical failures from business-rule rejection.

### 8.7 Required Adapter Operations

#### A. Resolve Record

Purpose: establish that a governed record reference resolves to a permanent record in the owning domain.

Inputs:

- Domain identity.
- Permanent domain record identity.
- Expected record type.
- Optional version reference.

Outputs:

- Resolved record identity.
- Record type.
- Lifecycle status.
- Current version reference, where applicable.
- Resolution outcome.

#### B. Validate Record

Purpose: confirm that the target record satisfies domain-specific structural and business integrity requirements.

Validation may include:

- Required domain fields.
- Parent-child consistency.
- Uniqueness constraints.
- Permitted relationships.
- Domain-specific classification rules.
- Historical status consistency.

A successful identity resolution does not automatically mean the record is valid for publication.

#### C. Resolve Version

Purpose: retrieve an exact domain-owned version reference.

The adapter shall distinguish:

- Current version.
- Draft version.
- Published version.
- Superseded version.
- Retired version.
- Invalid or unavailable version.

The adapter shall not substitute a different version when the requested version cannot be resolved.

#### D. Validate Proposed Change

Purpose: validate a proposed domain-specific modification before approval or publication.

The operation shall identify:

- Target record.
- Exact base version.
- Proposed change reference.
- Proposed resulting version, where available.
- Domain-specific validation rules.
- Relevant dependency results.

Validation shall not itself publish the change.

#### E. Resolve Dependencies

Purpose: identify relevant relationships with other governed records or domains.

The response shall identify:

- Dependency identity.
- Related domain.
- Related governed record.
- Relationship type.
- Exact version reference where applicable.
- Dependency status.
- Whether the dependency is blocking, advisory or conditional.

#### F. Execute Publication

Purpose: perform the domain-owned publication operation following central publication authorisation.

The request shall include:

- Governance transaction reference.
- Proposal and change references.
- Exact target version.
- Required approval references.
- Publication authorisation reference.
- Effective date where applicable.
- Idempotency reference.

The adapter shall independently validate that the publication request matches the authorised target.

The adapter shall return the exact resulting published version reference.

#### G. Retrieve Historical State

Purpose: resolve previous domain record and version references for audit, investigation and historical reconstruction.

Historical retrieval shall not silently return the current version in place of the requested historical version.

#### H. Verify Integrity

Purpose: verify that a domain record or version remains consistent with its authoritative identity and integrity metadata.

Where content fingerprints are supported, the adapter may return the verified fingerprint and its verification outcome.

### 8.8 Publication Security Boundary

Publication is the highest-risk adapter operation in the normal governance lifecycle.

The adapter shall not accept a publication request based solely on a proposal status or user interface action.

A valid publication request shall be supported by trusted platform evidence that:

1. The domain is active and eligible.
2. The target record and version resolve.
3. Required reviews are complete.
4. Required approvals are valid.
5. The approval matches the exact proposed change.
6. The publication policy permits the operation.
7. The actor or publishing service has the required authority.
8. No blocking conflict exists.
9. The operation has a valid transaction and idempotency reference.

The adapter shall verify the integrity of the request and reject mismatched or incomplete authorisation evidence.

No direct client request shall be allowed to bypass the central publication enforcement boundary.

### 8.9 Adapter Failure and Resilience Contract

The adapter framework shall classify failures.

**Transient failures**

Examples:

- Temporary service unavailability.
- Network interruption.
- Temporary dependency timeout.
- Temporary resource contention.

These may permit controlled retry.

**Permanent validation failures**

Examples:

- Invalid record reference.
- Unsupported operation.
- Invalid version.
- Domain rule violation.
- Missing mandatory evidence.

These require correction rather than automatic retry.

**Security failures**

Examples:

- Unauthorised publication request.
- Invalid authority context.
- Attempted cross-domain access outside permitted scope.
- Tampered operation reference.

These shall be rejected and handled under security monitoring and audit policy.

**Integrity failures**

Examples:

- Inconsistent domain identity.
- Missing required historical version.
- Version fingerprint mismatch.
- Broken authoritative relationship.

These shall block the affected operation and trigger investigation or reconciliation.

### 8.10 Adapter Versioning and Compatibility

The adapter contract shall have an independently identifiable version.

A domain's internal software release shall not automatically imply a compatible governance adapter release.

The platform shall maintain:

- Adapter contract version.
- Domain registration version.
- Supported operation set.
- Compatibility status.
- Required migration or transition information.
- Deprecation status.
- Retirement status.

Breaking adapter contract changes shall require explicit compatibility assessment.

The platform shall not silently execute a governance operation against an incompatible adapter.

### 8.11 Geographic Catalogue Adapter Profile

The Geographic Catalogue shall implement its specialised capabilities without transferring ownership of geographic data to the Governance Engine.

The Geographic Catalogue adapter shall support the relevant operations for:

- GeographicEntity identity resolution.
- GeographicName validation.
- GeographicCode validation.
- GeographicSubdivision relationships.
- GeographicStatusHistory.
- GeographicRelationship integrity.
- GeographicSource and provenance references.
- GeographicBoundaryVersion.
- GeographicBoundaryGeometry integrity references.
- EducationJurisdiction.
- EducationJurisdictionCoverage.
- Historical geographic record retrieval.
- Controlled publication and supersession.

The adapter shall preserve the approved Geographic Catalogue principles:

1. Permanent universal GeographicEntity identity.
2. Separate specialised subdivision data.
3. Separate boundary-version and geometry storage.
4. Boundary history included in V1.
5. Optional geometry storage and future PostGIS compatibility.
6. Neutral treatment of disputed geographic areas.
7. Preservation of historical geographic identities.
8. Separation of geographic entities from education jurisdictions.
9. ISO 3166 and UN M49 as complementary reference standards.
10. Centrally governed official geographic records.

Geographic domain validation remains within the Geographic Catalogue.

The Governance Engine coordinates proposals, decisions and publication authority.

### 8.12 Curriculum Domain Compatibility Profile

The curriculum domain shall retain its specialised curriculum models, version history and institutional adoption structures.

The adapter shall be designed to integrate with existing curriculum governance foundations, including the already identified curriculum version, review, approval, institution adoption and transition concepts.

The integration shall preserve existing domain capabilities rather than replace them with generic governance records.

The precise mapping of existing curriculum structures to the central adapter contract shall be confirmed during a separately authorised implementation-readiness exercise.

### 8.13 Adapter Conformance Requirements

An adapter shall be considered eligible for central governance only when it can demonstrate:

1. Stable domain record resolution.
2. Exact version resolution.
3. Domain-specific validation.
4. Explicit capability declaration.
5. Controlled publication execution.
6. Idempotent handling of retryable operations.
7. Clear technical and business failure classification.
8. Historical retrieval.
9. Integrity verification.
10. Platform audit correlation.
11. Security boundary enforcement.
12. Compatibility with the registered adapter contract.

### 8.14 Implementation Boundary

This section defines logical adapter architecture and integration contracts.

The JSON examples are conceptual request and response shapes, not approved production API specifications.

No API routes, services, Prisma models, migrations, database writes or application code are authorised by this document.

**END OF SECTION 6**


## 9. CENTRAL GOVERNANCE SECURITY ARCHITECTURE AND TRUST BOUNDARIES

### 9.1 Security Architecture Mandate

The Global Governance Platform shall operate under a centrally controlled security architecture that protects authoritative catalogue data, governance decisions, platform permissions, publication authority and institutional boundaries.

Security shall be enforced by trusted backend services and domain-controlled operations.

The platform shall not rely on frontend visibility, user-interface restrictions, client-supplied role names or institutional configuration as proof of platform authority.

The security architecture shall preserve the distinction between:

- Platform authority.
- Governance domain authority.
- Institutional authority.
- Campus authority.
- Resource-specific authority.
- System-service authority.

No institutional role, campus membership or locally assigned permission shall independently confer global platform governance authority.

### 9.2 Security Trust Zones

The architecture shall recognise six logical trust zones.

**Zone 1 — External and Client Access**

Includes:

- Browser clients.
- Mobile clients.
- External integrations.
- API consumers.
- Administrative interfaces.

This zone is untrusted.

All incoming requests shall be authenticated and validated. Client-provided identities, roles, permissions, domain references and operation claims shall not be trusted without server-side verification.

**Zone 2 — Identity and Authentication Services**

Responsible for:

- Authentication.
- Session or token validation.
- Actor identity resolution.
- Account lifecycle.
- Authentication assurance.
- Security-sensitive session controls.

Successful authentication establishes an identity, not automatic permission to perform a governance action.

**Zone 3 — Central Platform Security**

Responsible for:

- Platform authority.
- Protected Permission Catalogue.
- Platform role and permission assignments.
- Context-aware authorisation.
- Privileged access controls.
- Separation-of-duties enforcement.
- Security policy enforcement.

This zone controls access to central governance capabilities.

**Zone 4 — Central Governance Services**

Includes:

- Governance Domain Registry.
- Governance Engine.
- Proposal and change services.
- Review and approval services.
- Publication Enforcement.
- Policy Evaluation.
- Version Coordination.
- Source Registry.
- Provenance services.

These services shall enforce their registered responsibilities and use trusted security decisions.

**Zone 5 — Specialised Catalogue Domains**

Includes Geographic Catalogue, Curriculum Catalogue and other governed domains.

Each domain protects its authoritative records and exposes only permitted operations through controlled adapters.

**Zone 6 — Audit and Accountability**

Contains the separate Platform Audit Stream and its supporting integrity, investigation and retention controls.

Access to this zone shall be restricted independently from ordinary catalogue administration.

### 9.3 Platform Authority and Institutional Authority Separation

EduNexa shall maintain two distinct authority systems.

**Platform authority** governs:

- Global catalogue domain registration.
- Central governance policy.
- Platform permission definitions.
- Global catalogue proposals and approvals.
- Official catalogue publication.
- Central security administration.
- Platform audit administration.
- Protected governance configuration.

**Institutional authority** governs:

- Local school administration.
- Staff and student management.
- Institutional roles.
- Local campus access.
- Institutional adoption of published catalogues.
- Local operational processes.
- Institution-scoped audit and accountability.

The two authority systems may interact through explicitly authorised integration contracts.

Institutional authority shall not be treated as a substitute for platform authority.

An institution administrator shall not be able to:

- Register a global governance domain.
- Redefine protected platform permissions.
- Approve global catalogue publication without platform authority.
- Change centrally published geographic records.
- Modify global governance policies.
- Alter Platform Audit history.
- Grant platform administrator authority through a local role.

### 9.4 Protected Permission Catalogue

The platform shall maintain a centrally protected Permission Catalogue.

Every permission shall have a permanent identity and a stable permission key.

Permission definitions shall include:

- Permission identity.
- Permission key.
- Name and description.
- Authority scope.
- Applicable domain or resource scope.
- Risk classification.
- Eligibility rules.
- Lifecycle status.
- Dependencies and incompatibilities.
- Creation and modification history.

Permission keys shall not be casually renamed or reused.

The catalogue shall distinguish at least:

1. Platform permissions.
2. Governance-domain permissions.
3. Institutional permissions.
4. Campus permissions.
5. Resource-specific permissions.
6. System-service permissions.

Only permissions explicitly designated as eligible for institutional assignment may be included in institution-defined roles.

Institutions may combine eligible permissions into local roles but may not invent arbitrary permission identities or redefine the authority represented by a protected permission.

### 9.5 Logical Permission Families

The central permission catalogue shall support the following logical families.

| Permission family | Controlled capability |
|---|---|
| PLATFORM.IDENTITY | Manage authorised platform identities |
| PLATFORM.SECURITY | Administer central security controls |
| PLATFORM.PERMISSION | Govern protected permission definitions |
| PLATFORM.DOMAIN | Register and manage governance domains |
| GOVERNANCE.PROPOSAL | Create and manage proposals |
| GOVERNANCE.REVIEW | Conduct authorised reviews |
| GOVERNANCE.APPROVAL | Record formal approvals |
| GOVERNANCE.PUBLICATION | Execute authorised publication |
| GOVERNANCE.POLICY | Manage governance policy |
| GOVERNANCE.VERSION | Coordinate governed version references |
| GOVERNANCE.SOURCE | Manage source registry records |
| GOVERNANCE.PROVENANCE | Manage evidence relationships |
| GOVERNANCE.INTEGRITY | Perform authorised integrity operations |
| PLATFORM.AUDIT | Access protected platform audit capabilities |
| INSTITUTION.ADOPTION | Manage local catalogue adoption |

These are logical permission families. The final permission keys and their exact eligibility rules shall be maintained in the protected Permission Catalogue.

A family name alone does not grant authority.

### 9.6 Context-Aware Authorisation

Permission evaluation shall consider more than whether an actor possesses a permission.

The authorisation decision shall evaluate:

- Authenticated actor identity.
- Effective permission.
- Authority scope.
- Platform or institution context.
- Governance domain.
- Target record.
- Requested operation.
- Resource classification.
- Actor's active status.
- Relevant membership or assignment status.
- Separation-of-duties restrictions.
- Applicable security policy.
- Additional approval requirements.

The platform shall apply default-deny behaviour.

If required context is missing, invalid or contradictory, the operation shall be denied or held for authorised resolution.

The backend shall remain the authoritative enforcement point.

### 9.7 Logical Authorisation Decision Contract

Every sensitive governance operation shall obtain a trusted authorisation decision.

The logical decision context shall include:

- Actor reference.
- Requested permission.
- Requested operation.
- Authority scope.
- Domain reference.
- Resource reference.
- Institutional context, if relevant.
- Risk classification.
- Separation-of-duties context.
- Policy context.
- Request correlation reference.

The decision shall produce:

- ALLOW.
- DENY.
- REQUIRE_ADDITIONAL_AUTHORITY.
- REQUIRE_HIGHER_APPROVAL.
- INSUFFICIENT_CONTEXT.

Where appropriate, the platform shall record the decision reference, reason code, evaluator version and timestamp.

An earlier authorisation decision shall not be reused blindly after the actor's authority, resource state or security context changes.

### 9.8 Separation of Duties and Privileged Operations

The platform shall enforce incompatible-duty controls for sensitive operations.

At minimum, the following combinations shall be evaluated:

- Proposer and approver.
- Reviewer and approver.
- Approver and publisher.
- Domain administrator and independent reviewer.
- Permission administrator and recipient of the permission being granted.
- Audit administrator and investigator of their own privileged activity.

The exact restrictions shall be determined by risk-sensitive platform policy.

High-risk operations shall require stronger authorisation than ordinary read operations.

Privileged access shall be:

- Explicitly assigned.
- Limited to necessary responsibilities.
- Independently auditable.
- Revocable.
- Subject to lifecycle and eligibility checks.

Emergency access shall use the approved restricted emergency pathway, not an unrestricted administrator bypass.

### 9.9 Service-to-Service Trust

Internal services shall authenticate and authorise service-to-service operations.

A trusted internal network location shall not by itself establish permission.

Service requests shall identify:

- Calling service.
- Target service.
- Requested operation.
- Approved service authority.
- Domain and resource scope.
- Correlation reference.
- Request integrity context.

A Domain Adapter shall accept publication instructions only from the authorised publication boundary or another explicitly trusted service contract.

A service shall not impersonate an ordinary user or acquire broader authority by forwarding unverified client claims.

Service credentials and signing material shall be protected using an approved secrets-management approach.

### 9.10 Geographic Catalogue Protection

Official Geographic Catalogue records shall be protected as centrally governed authoritative records.

The security architecture shall prevent:

- Unauthorised creation of official geographic identities.
- Unauthorised modification of official geographic codes.
- Unauthorised changes to geographic hierarchy.
- Unauthorised alteration of historical boundaries.
- Unauthorised publication of geographic changes.
- Unauthorised deletion of historical geographic identities.
- Institutional administrators changing official global records.

Disputed geographic records shall receive the same integrity and access protections as other official records, while preserving neutral representation.

### 9.11 Security of Governance Policy Changes

Governance policies determine how the platform operates and therefore require protected change controls.

Policy changes shall require:

1. Authorised policy-management permission.
2. A permanent policy identity.
3. A new policy version.
4. Impact assessment.
5. Applicable review and approval.
6. Defined effective dates.
7. Controlled activation.
8. Platform Audit records.

A policy update shall not silently rewrite the policy context of historical decisions.

Emergency policy changes shall follow the restricted emergency governance pathway.

### 9.12 Audit and Security Investigation Boundaries

Platform Audit access shall be independently permission-controlled.

The platform shall distinguish:

- Viewing ordinary governance history.
- Viewing sensitive security events.
- Conducting formal investigations.
- Exporting audit evidence.
- Managing retention and integrity controls.
- Administering audit infrastructure.

No actor shall be able to silently erase or rewrite records of their own privileged activity.

Security investigation access shall be logged and restricted to authorised responsibilities.

Institution-scoped audit access shall not automatically grant access to Platform Audit records.

### 9.13 Threat and Control Matrix

| Threat | Required architectural control |
|---|---|
| Client forges a platform role | Server-side identity and permission resolution |
| Institution administrator escalates privileges | Separate platform and institution authority |
| Unauthorised catalogue publication | Central publication enforcement and adapter validation |
| Reviewer approves own proposal | Separation-of-duties policy |
| Stolen or stale permission assignment | Context-aware authorisation and revocation |
| Direct domain-service bypass | Controlled adapter and service authentication |
| Historical record manipulation | Immutable publication history and protected audit |
| Cross-domain reference abuse | Domain ownership and reference validation |
| Policy tampering | Protected policy lifecycle and audit |
| Repeated publication request | Idempotency and transaction integrity |
| Audit event deletion | Restricted append-only accountability controls |
| Privileged insider misuse | Least privilege, independent review and investigation |

### 9.14 Security Acceptance Requirements

The architecture shall be considered security-conformant only when detailed design and subsequent verification can demonstrate:

1. Platform and institutional authority are independently enforced.
2. Client-supplied roles and permissions are never trusted as authority.
3. Every sensitive operation is checked by backend authorisation.
4. Permission definitions are centrally protected.
5. Institutional roles cannot grant platform authority.
6. Context-aware policy and permission evaluation are enforced.
7. Separation-of-duties rules cover high-risk operations.
8. Service-to-service requests are authenticated and authorised.
9. Domain adapters enforce publication security.
10. Historical governance and audit records are protected.
11. Privileged operations are independently traceable.
12. Emergency authority is restricted and auditable.

### 9.15 Implementation Boundary

This security architecture defines logical trust boundaries, permission responsibilities and enforcement requirements.

It does not authorise changes to existing authentication middleware, user roles, platform roles, institution memberships, campus access, database structures, API routes or frontend interfaces.

Existing EduNexa security structures shall be evaluated against these requirements during a separately authorised implementation-readiness exercise.

**END OF SECTION 7**


## 10. GOVERNANCE POLICY EVALUATION AND ENFORCEMENT ARCHITECTURE

### 10.1 Purpose and Architectural Position

The Governance Policy Evaluation Service is the central decision capability responsible for determining whether a proposed governance operation satisfies the policies applicable to its domain, operation, actor, target record and lifecycle stage.

It shall provide consistent policy evaluation across all registered governance domains while preserving domain-specific governance requirements.

The service shall not replace the Protected Permission Catalogue or the authorisation service.

Three independent questions shall be evaluated:

1. **Authority:** Is the actor or service authorised to request the operation?
2. **Policy:** Is the operation permitted under the applicable governance policies?
3. **Domain validity:** Does the specialised catalogue accept the proposed operation under its own validation rules?

All three must be satisfied where required.

A successful answer to one shall not be treated as proof that the others are satisfied.

### 10.2 Policy Architecture Layers

The platform shall organise governance policies into controlled layers.

**Layer 1 — Mandatory Platform Safeguards**

These are non-negotiable platform-wide controls.

They include:

- Platform and institutional authority separation.
- Default-deny security.
- Protected permission enforcement.
- Separation of duties.
- Stable identity requirements.
- Historical preservation.
- Audit accountability.
- Publication integrity.
- Source and provenance requirements.
- Restricted emergency authority.

No domain policy may weaken these controls.

**Layer 2 — Global Governance Policies**

These govern common platform-wide governance operations.

Examples:

- Proposal submission requirements.
- Review independence.
- Approval requirements.
- Publication eligibility.
- Version binding.
- Source verification.
- Cross-domain dependency handling.
- Supersession and retirement.
- Policy conflict resolution.

**Layer 3 — Domain-Specific Policies**

Each registered domain shall have a controlled policy configuration.

Examples for the Geographic Catalogue:

- Geographic identity creation.
- Geographic hierarchy validation.
- Disputed-area representation.
- Country and territory status changes.
- ISO 3166 and UN M49 code handling.
- Boundary version creation.
- Historical geographic preservation.
- Education jurisdiction relationships.

Examples for the Curriculum Catalogue:

- Curriculum framework changes.
- Curriculum version approval.
- Assessment structure validation.
- Qualification relationships.
- Institutional transition requirements.

**Layer 4 — Permitted Stricter Extensions**

A domain may impose additional controls where its subject matter requires them.

These extensions may strengthen safeguards but shall not weaken mandatory platform controls.

### 10.3 Policy Identity and Version Architecture

Every governance policy shall have a permanent identity.

A policy shall be represented by:

- Policy identity.
- Stable policy code.
- Policy owner.
- Policy scope.
- Policy category.
- Policy lifecycle status.
- Policy versions.
- Effective dates.
- Approval authority.
- Audit history.

Every policy version shall be immutable after activation.

A policy change shall create a new policy version rather than silently altering the historical rule set.

A historical governance decision shall retain references to the exact policy versions evaluated when that decision was made.

Policy versions shall support:

- Draft.
- Under Review.
- Approved.
- Scheduled.
- Active.
- Superseded.
- Retired.

The platform shall prevent ambiguous overlapping policy activation where the applicable precedence cannot be resolved.

### 10.4 Policy Evaluation Context

Every evaluation shall use a structured context.

The context shall identify:

| Context element | Purpose |
|---|---|
| Actor identity | Identifies the requesting user or service |
| Authority scope | Establishes platform, domain or institutional context |
| Domain identity | Selects relevant domain policy |
| Operation type | Identifies the requested action |
| Lifecycle stage | Determines applicable transition controls |
| Target record | Identifies the affected governed record |
| Target version | Establishes exact version context |
| Proposal reference | Identifies the governance transaction |
| Evidence references | Supplies required provenance context |
| Permission decision | Establishes independent authorisation outcome |
| Dependency context | Identifies related governed records |
| Effective date | Supports time-sensitive policy evaluation |
| Correlation reference | Links evaluation to the originating transaction |

Missing mandatory context shall not be replaced with assumptions.

The service shall return an explicit insufficient-context outcome where required information is unavailable.

### 10.5 Policy Evaluation Pipeline

The Policy Evaluation Service shall execute a controlled evaluation pipeline.

**Stage 1 — Context validation**

- Confirm required evaluation fields.
- Validate actor and operation references.
- Resolve the domain registration.
- Confirm target identity and version references.

**Stage 2 — Policy selection**

- Retrieve mandatory platform safeguards.
- Select applicable global governance policies.
- Select the active domain policy versions.
- Select permitted stricter domain extensions.
- Resolve effective-date applicability.

**Stage 3 — Authority verification**

- Obtain the independent permission decision.
- Confirm authority scope.
- Confirm required actor or service eligibility.
- Apply separation-of-duties restrictions.

The policy service shall consume trusted authorisation results; it shall not manufacture permission authority.

**Stage 4 — Rule evaluation**

Evaluate:

- Mandatory controls.
- Operation-specific rules.
- Lifecycle transition rules.
- Domain-specific rules.
- Evidence and provenance requirements.
- Version consistency.
- Dependency conditions.
- Additional approval requirements.

**Stage 5 — Conflict resolution**

Identify:

- Conflicting policy instructions.
- Missing policy definitions.
- Invalid policy inheritance.
- Expired or overlapping policy versions.
- Attempts to weaken mandatory safeguards.

Unresolved material conflicts shall block the operation.

**Stage 6 — Decision construction**

Return the applicable outcome, reasons, unmet requirements and policy references.

**Stage 7 — Decision preservation**

Record the evaluation identity, policy versions, evaluation timestamp, evaluator version and relevant transaction reference.

### 10.6 Canonical Policy Outcomes

The service shall support the following decision outcomes.

| Outcome | Meaning |
|---|---|
| ALLOWED | Operation satisfies applicable policy requirements |
| ALLOWED_WITH_ADDITIONAL_REQUIREMENTS | Operation may proceed after specified conditions are fulfilled |
| BLOCKED | Operation is prohibited |
| REQUIRES_REVIEW | Additional independent review is mandatory |
| REQUIRES_HIGHER_APPROVAL | Approval from a higher authority is required |
| POLICY_CONFLICT | Applicable policies cannot be reconciled safely |
| INSUFFICIENT_CONTEXT | Evaluation cannot be completed from available information |

A policy decision shall include a machine-readable reason code and a human-readable explanation suitable for the authorised consuming service.

The decision shall also identify any outstanding conditions.

### 10.7 Policy Precedence and Conflict Resolution

The platform shall enforce this precedence:

1. Mandatory platform security and integrity safeguards.
2. Approved global governance policies.
3. Active domain-specific policies.
4. Permitted stricter domain extensions.

A lower policy layer shall not override or weaken a higher mandatory control.

Where two policies at the same applicable level conflict, the service shall not arbitrarily select one.

The conflict shall be identified, recorded and routed to the authorised policy owner for resolution.

The platform shall not resolve conflicts merely by selecting the newest policy version unless an approved precedence rule explicitly requires that result.

### 10.8 Policy Evaluation by Lifecycle Operation

The same domain policy may impose different requirements at different lifecycle stages.

The service shall support separate evaluations for:

- Domain registration.
- Record identity registration.
- Proposal creation.
- Proposal submission.
- Review assignment.
- Review completion.
- Approval.
- Publication eligibility.
- Publication execution.
- Version supersession.
- Record retirement.
- Emergency governance.
- Policy activation.

An approval-stage decision shall not automatically establish publication-stage eligibility.

Publication shall require its own final policy evaluation.

### 10.9 Policy Rule Categories

The policy framework shall support the following logical rule categories:

**A. Eligibility Rules**

Determine whether a domain, actor, record or operation is eligible.

**B. Integrity Rules**

Validate identity, references, relationships and version consistency.

**C. Evidence Rules**

Determine whether the required source and provenance evidence exists and satisfies the applicable verification standard.

**D. Authority Rules**

Determine required authority, approval level and separation-of-duties conditions.

**E. Lifecycle Rules**

Control permitted state transitions and exceptional outcomes.

**F. Dependency Rules**

Evaluate relationships with other records, domains and versions.

**G. Temporal Rules**

Evaluate effective dates, expiry, policy activation and historical applicability.

**H. Publication Rules**

Determine whether a specific version can become an authoritative published version.

**I. Retention Rules**

Protect required historical records and evidence under applicable retention policy.

### 10.10 Policy Evaluation Decision Record

Every material policy evaluation shall produce a preserved decision record.

The logical decision record shall contain:

- Evaluation identity.
- Governance transaction reference.
- Proposal and change references.
- Domain identity.
- Target record and version.
- Operation and lifecycle stage.
- Actor or service identity.
- Applicable policy-version references.
- Authorisation decision reference.
- Outcome.
- Reason codes.
- Unmet conditions.
- Evaluator version.
- Evaluation timestamp.
- Correlation reference.

The decision record shall support later investigation and reconstruction.

Where sensitive context is involved, the platform shall retain only the minimum necessary information and apply appropriate access controls.

### 10.11 Policy Change Impact Assessment

A proposed policy change shall undergo impact assessment before activation.

The assessment shall identify:

- Affected governance domains.
- Affected operations.
- Existing proposals under review.
- Pending approvals.
- Pending publications.
- Existing published versions.
- Cross-domain dependencies.
- Institutional adoption implications.
- Potential incompatibility with existing policies.
- Required transition or grandfathering rules.

The platform shall distinguish the rules applicable to new operations from the rules governing historical decisions.

A policy update shall not silently invalidate a completed historical decision.

Where a new policy must affect an existing pending transaction, the applicable transition rule shall be explicit and auditable.

### 10.12 Geographic Catalogue Policy Profile

The Geographic Catalogue shall use domain-specific policy configuration for:

- Geographic entity creation.
- Geographic identity preservation.
- Geographic status changes.
- Historical entity treatment.
- Disputed-area neutrality.
- Geographic code validation.
- Administrative hierarchy changes.
- Boundary version creation.
- Boundary publication.
- Geometry integrity.
- Education jurisdiction coverage.
- Source authority and evidence standards.
- Supersession and retirement.

The policy framework shall preserve the approved complementary use of ISO 3166 and UN M49.

No policy shall assume that a disputed geographic record establishes sovereignty.

Boundary and geometry changes shall be evaluated against the exact boundary version and supporting source evidence.

### 10.13 Policy Engine Failure Behaviour

The policy service shall fail safely.

Examples:

| Failure | Required behaviour |
|---|---|
| Policy service unavailable | Block sensitive progression or hold for safe retry |
| No applicable policy found | Return insufficient context or policy conflict |
| Conflicting active policies | Block and escalate |
| Expired policy version | Reject its use unless a defined historical evaluation permits it |
| Missing permission decision | Do not assume permission |
| Invalid policy reference | Reject evaluation |
| Incomplete evaluation context | Require additional information |
| Policy result cannot be preserved | Apply controlled failure and reconciliation handling |

The service shall not return ALLOWED merely because an evaluation could not be completed.

### 10.14 Policy Testing and Acceptance Requirements

The architecture shall be considered conformant when detailed design and verification demonstrate:

1. Mandatory platform safeguards cannot be weakened by domain policies.
2. Domain-specific policies can add valid stricter requirements.
3. Policy versions are immutable after activation.
4. Historical decisions retain exact policy references.
5. Permission and policy evaluation remain separate.
6. Every sensitive lifecycle operation receives the applicable evaluation.
7. Publication receives a distinct final evaluation.
8. Policy conflicts fail safely.
9. Effective dates are evaluated consistently.
10. Policy changes undergo impact assessment.
11. Policy decisions are traceable through Platform Audit.
12. Evaluation failures cannot silently produce an ALLOWED result.

### 10.15 Implementation Boundary

This specification defines the policy architecture and its logical decision responsibilities.

It does not authorise implementation of policy tables, rule engines, permission services, Prisma models, migrations, SQL, backend routes or frontend interfaces.

Implementation remains subject to separate authorisation.

**END OF SECTION 8**

## 11. GOVERNANCE TRANSACTIONS, CONCURRENCY AND CROSS-DOMAIN COORDINATION

### 11.1 Architectural Purpose

This section defines how the Central Governance Engine coordinates governance transactions involving one or more governed records, specialised catalogue domains, policy evaluations, approvals, publication operations and audit events.

The architecture must preserve consistency when:

- Multiple proposals target the same governed record.
- Two users submit competing changes.
- A record changes after a proposal has been reviewed.
- An approval is issued against an outdated version.
- A publication operation is retried.
- A change in one domain affects records in another domain.
- A dependent catalogue becomes unavailable during a coordinated operation.
- A transaction partially completes because of infrastructure failure.

The platform shall not assume that a multi-domain governance operation can be implemented as one ordinary database transaction.

### 11.2 Governance Transaction Identity

Every material governance operation shall have a unique transaction identity.

A governance transaction shall maintain references to:

- Transaction identity.
- Initiating actor or service.
- Primary governance domain.
- Related domain identities.
- Proposal identity.
- Governed record references.
- Expected record versions.
- Policy evaluation references.
- Review and approval references.
- Dependency references.
- Publication outcome.
- Audit correlation identity.
- Transaction lifecycle status.

Transaction identity shall remain stable across retries and recovery attempts.

A retry shall not create a second independent governance operation merely because the original request was repeated.

### 11.3 Transaction Boundaries

The architecture shall distinguish three transaction boundaries.

**A. Local Domain Transaction**

A transaction executed within a specialised catalogue's own consistency boundary.

Examples:

- Creating a geographic entity.
- Creating a geographic boundary version.
- Updating a curriculum-specific version.
- Validating a domain-owned relationship.

The specialised domain remains responsible for its own data integrity.

**B. Central Governance Transaction**

A transaction coordinating central governance records and decisions.

Examples:

- Registering a proposal.
- Recording a review.
- Recording an approval.
- Evaluating publication eligibility.
- Recording a publication decision.
- Coordinating version references.

The Governance Engine remains responsible for central lifecycle consistency.

**C. Cross-Domain Governance Transaction**

A coordinated operation involving two or more specialised domains.

Examples:

- A geographic boundary change affecting an education jurisdiction.
- A geographic identity change affecting curriculum delivery coverage.
- A curriculum change dependent on a geographic jurisdiction update.
- A change requiring coordinated updates to multiple official catalogues.

Cross-domain coordination shall preserve the ownership boundaries of every participating domain.

### 11.4 Concurrency Control Strategy

The platform shall use optimistic concurrency control as the default governance coordination strategy.

A proposal shall identify the exact governed record version against which it was prepared.

Before approval and publication, the platform shall verify that the expected version remains current and valid for the intended operation.

The logical concurrency context shall include:

- Governed record identity.
- Expected version reference.
- Current version reference.
- Version or revision token.
- Proposal identity.
- Relevant dependency version references.
- Evaluation timestamp.

A stale version shall not be silently accepted.

Where the target version has changed, the transaction shall be placed into a controlled conflict state.

The platform shall then determine whether the proposal can be revalidated, requires a new review, requires renewed approval or must be withdrawn.

### 11.5 Competing Proposal Management

Multiple proposals may target the same governed record.

The platform shall not automatically assume that all proposals are compatible.

The proposal coordination service shall identify:

- Same-record proposals.
- Overlapping field or relationship changes.
- Conflicting status changes.
- Competing publication requests.
- Dependency conflicts.
- Proposals based on different expected versions.

The platform shall support explicit conflict classification.

| Conflict type | Required treatment |
|---|---|
| Identical proposed change | Identify possible duplicate and apply idempotency controls |
| Non-overlapping compatible changes | Permit controlled coexistence where domain rules allow |
| Overlapping incompatible changes | Require conflict resolution |
| Different expected versions | Require version reconciliation |
| Competing publication requests | Enforce publication exclusivity or explicit domain policy |
| Dependency conflict | Hold until dependency resolution |

The platform shall preserve rejected, withdrawn and superseded proposals for historical accountability according to retention policy.

### 11.6 Transaction Idempotency

Sensitive governance operations shall support idempotent processing.

The platform shall distinguish:

- Repeated delivery of the same request.
- A deliberate new governance request.
- A retry following a timeout.
- A retry following an uncertain publication outcome.

An idempotency reference shall be associated with the intended operation and its originating transaction context.

Where the same operation is received again, the service shall return or reconcile the existing outcome rather than duplicate the operation.

Idempotency controls shall apply to:

- Proposal submission.
- Review completion.
- Approval recording.
- Publication requests.
- Version supersession.
- Retirement requests.
- Cross-domain coordination commands.
- Audit event delivery.

### 11.7 Cross-Domain Dependency Model

Cross-domain relationships shall be represented as explicit governed dependencies.

A dependency shall identify:

- Source domain.
- Target domain.
- Source governed record.
- Target governed record.
- Relationship type.
- Required target version or compatibility condition.
- Dependency owner.
- Dependency status.
- Effective period where applicable.
- Supporting provenance.
- Validation result.

Dependency types shall distinguish:

- REQUIRED.
- OPTIONAL.
- COMPATIBILITY_CONSTRAINT.
- SUCCESSION_DEPENDENCY.
- COVERAGE_DEPENDENCY.
- PUBLICATION_PREREQUISITE.
- HISTORICAL_REFERENCE.

The platform shall not infer a dependency solely from similar names or matching codes.

### 11.8 Cross-Domain Coordination Workflow

A cross-domain transaction shall follow a controlled workflow.

1. **Initiation:** Identify the primary proposal and all affected domains.
2. **Dependency discovery:** Resolve relevant governed references and dependencies.
3. **Impact analysis:** Determine affected records, versions, institutions and downstream relationships.
4. **Domain validation:** Ask each participating domain adapter to validate its own affected records and proposed changes.
5. **Policy evaluation:** Evaluate applicable central and domain-specific policies.
6. **Review coordination:** Obtain the reviews required by each affected domain.
7. **Approval coordination:** Obtain all required independent approvals.
8. **Version preparation:** Prepare domain-owned versions without prematurely publishing them.
9. **Readiness verification:** Confirm all participants remain eligible and all expected versions remain valid.
10. **Coordinated publication:** Execute the approved publication plan using controlled domain adapters.
11. **Reconciliation:** Confirm every participating domain reached the intended publication outcome.
12. **Audit completion:** Preserve the complete cross-domain transaction history.

No participant may independently publish a dependent change outside the approved coordination controls where that would violate the transaction's required consistency.

### 11.9 Cross-Domain Publication Consistency

The architecture shall distinguish atomic publication from coordinated publication.

**Atomic publication** may be used only where all required changes share a genuinely supported transaction boundary.

**Coordinated publication** shall be used where specialised domains have separate storage or operational boundaries.

For coordinated publication, the platform shall:

- Prepare all required changes.
- Verify publication readiness.
- Establish a controlled publication order.
- Record each participant's result.
- Detect partial completion.
- Prevent dependent consumers from treating an incomplete coordination as fully completed.
- Trigger reconciliation or an approved recovery procedure.

The platform shall not claim that distributed publication is atomic when the underlying domain systems cannot guarantee atomicity.

Where a domain cannot safely support coordinated publication, the transaction shall remain blocked until a valid coordination method is defined.

### 11.10 Transaction States

The logical cross-domain transaction lifecycle shall support:

- CREATED.
- ANALYSIS_PENDING.
- VALIDATION_PENDING.
- REVIEW_PENDING.
- APPROVAL_PENDING.
- PREPARATION_PENDING.
- READY_TO_PUBLISH.
- PUBLICATION_IN_PROGRESS.
- PARTIALLY_PUBLISHED.
- PUBLISHED.
- CONFLICTED.
- BLOCKED.
- FAILED.
- RECONCILIATION_REQUIRED.
- RECOVERED.
- CANCELLED.

State transitions shall be controlled and auditable.

A transaction shall not enter PUBLISHED until all mandatory publication participants have confirmed the required outcome.

PARTIALLY_PUBLISHED shall be an explicit state, not a hidden implementation condition.

### 11.11 Failure and Recovery Coordination

A cross-domain operation may fail after one or more domains have completed their local work.

The platform shall distinguish:

- Failure before any publication.
- Failure during preparation.
- Failure after partial publication.
- Uncertain publication outcome.
- Failure during audit delivery.
- Failure during reconciliation.
- Permanent domain unavailability.

Recovery shall be based on the recorded transaction state and verified participant outcomes.

The platform shall not blindly repeat an operation whose completion status is uncertain.

Where compensation is required, it shall be an explicitly designed domain operation with its own validation, authority, audit and historical consequences.

Published historical versions shall not be erased to simulate rollback.

### 11.12 Geographic Catalogue Coordination Profile

The Geographic Catalogue provides an important cross-domain coordination case.

Example:

A geographic boundary version changes and affects the coverage of an education jurisdiction.

The transaction shall identify:

- The geographic entity.
- The previous boundary version.
- The proposed boundary version.
- The relevant source evidence.
- The affected education jurisdiction.
- The jurisdiction coverage relationship.
- Any affected institutional adoption or operational references.
- Required domain approvals.
- The publication dependencies.

The Geographic Catalogue shall retain ownership of geographic identities and boundary history.

The Education Jurisdiction domain shall retain ownership of education jurisdiction identities and coverage rules.

The Governance Engine shall coordinate the relationship without merging these specialised data structures.

### 11.13 Curriculum Compatibility Profile

The architecture shall preserve existing curriculum governance structures and evaluate their integration with the shared transaction model.

Curriculum version changes, reviews, approvals and institutional transition processes shall retain their domain-specific meaning.

Where curriculum changes depend on a geographic jurisdiction or other official catalogue record, the dependency shall be represented explicitly.

A global catalogue publication shall not automatically complete an institution's curriculum adoption or transition.

### 11.14 Transaction Observability

The platform shall provide authorised operational visibility into:

- Transaction identity and current state.
- Participating domains.
- Affected governed records.
- Expected and confirmed versions.
- Pending validations.
- Pending reviews and approvals.
- Publication progress.
- Partial completion.
- Conflicts and blockers.
- Reconciliation status.
- Audit correlation references.

Operational visibility shall not grant authority to alter governance outcomes.

### 11.15 Acceptance and Conformance Requirements

The architecture shall be considered conformant when:

1. Every material governance operation has a stable transaction identity.
2. Repeated requests cannot silently create duplicate governance outcomes.
3. Stale-version changes are detected.
4. Competing proposals are explicitly classified.
5. Domain-owned records remain under domain control.
6. Cross-domain dependencies are explicitly represented.
7. Domain adapters validate their own records.
8. Publication readiness is verified before execution.
9. Partial publication is explicitly detectable.
10. Uncertain outcomes are reconciled before retry.
11. Published historical versions are preserved.
12. Cross-domain audit traceability is maintained.
13. Institutional adoption remains distinct from central publication.
14. Unsupported distributed atomicity is never assumed.

### 11.16 Implementation Boundary

This section defines the logical transaction, concurrency and cross-domain coordination architecture.

It does not authorise creation or modification of database tables, Prisma models, migrations, SQL transactions, backend services, queues, frontend workflows or production infrastructure.

Implementation remains subject to separate authorisation.

**END OF SECTION 9**
## 12. GOVERNANCE EVENT ARCHITECTURE AND INTER-SERVICE COMMUNICATION

### 12.1 Purpose

This section defines the event and communication architecture through which the Central Governance Engine coordinates specialised catalogue domains, platform security, policy evaluation, publication, versioning and Platform Audit.

The architecture shall support reliable communication without allowing asynchronous messages to bypass governance authority, lifecycle controls or domain ownership.

It shall distinguish between:

- Synchronous service requests.
- Asynchronous governance events.
- Durable transaction records.
- Audit events.
- Notifications and operational signals.

These mechanisms serve different purposes and shall not be treated as interchangeable.

### 12.2 Architectural Principles

1. Every authoritative governance decision must have a durable record.
2. An event announces a fact or requested action; it does not independently grant authority.
3. Consumers must validate the event's identity, origin, scope and relevant version references.
4. Events must be traceable to their originating governance transaction.
5. Delivery must support retries without duplicating business outcomes.
6. Domain ownership must remain intact.
7. Sensitive events must not expose unnecessary institutional or personal information.
8. Audit records must not depend solely on transient message delivery.
9. Event schemas must be versioned and compatibility controlled.
10. Failed or unprocessed events must be detectable and recoverable.

### 12.3 Communication Patterns

The platform shall support the following communication patterns.

**A. Synchronous Request–Response**

Used when the caller requires an immediate decision or validation result.

Examples:

- Resolve a governed record reference.
- Validate a proposed domain change.
- Evaluate a permission.
- Evaluate governance policy.
- Check publication eligibility.
- Retrieve a specific catalogue version.

A synchronous response shall identify success, rejection, validation failure or service unavailability explicitly.

**B. Asynchronous Event Publication**

Used to announce a completed or recorded state change to authorised consumers.

Examples:

- GovernanceProposalSubmitted.
- GovernanceReviewCompleted.
- GovernanceApprovalRecorded.
- CatalogueVersionPrepared.
- CatalogueRecordPublished.
- CatalogueRecordSuperseded.
- GovernanceTransactionBlocked.

An event shall not be interpreted as proof of a later lifecycle stage unless the event explicitly identifies that stage.

**C. Asynchronous Command Delivery**

Used to request an authorised service to perform a defined operation.

Examples:

- ValidateDomainChange.
- PrepareCataloguePublication.
- ExecuteApprovedPublication.
- ReconcilePublicationOutcome.

Commands shall be distinguished from events. A command requests work; an event reports a fact.

A command must not bypass the receiving service's authorisation and validation requirements.

### 12.4 Logical Event Architecture

The logical event architecture shall contain:

- Event producer.
- Event contract registry.
- Event validation layer.
- Durable event publication mechanism.
- Message transport.
- Consumer subscription.
- Consumer processing control.
- Idempotency mechanism.
- Retry and failure handling.
- Dead-letter or quarantine handling.
- Correlation and tracing.
- Platform Audit integration.

These are logical responsibilities. They do not mandate a particular message broker or infrastructure product.

### 12.5 Event Identity and Envelope

Every governance event shall use a standard logical envelope.

The envelope shall include:

| Field | Purpose |
|---|---|
| eventId | Permanent unique identity of the event |
| eventType | Identifies the event contract |
| eventSchemaVersion | Identifies the contract version |
| occurredAt | Records when the event occurred |
| producerId | Identifies the originating service |
| producerDomainId | Identifies the domain where applicable |
| transactionId | Links the event to the governance transaction |
| correlationId | Links related operations |
| causationId | Identifies the command or event that caused it |
| aggregateReference | Identifies the affected governed record or aggregate |
| aggregateVersion | Identifies the relevant domain-owned version |
| sequenceReference | Supports ordering within the defined scope |
| securityClassification | Establishes handling restrictions |
| payload | Contains the event-specific information |

The envelope shall not contain credentials, access tokens or unnecessary sensitive personal information.

### 12.6 Event Contract Catalogue

Governance event contracts shall be centrally documented and versioned.

Initial logical event families include:

**Domain Registry Events**

- GovernanceDomainRegistered.
- GovernanceDomainActivated.
- GovernanceDomainSuspended.
- GovernanceDomainRetired.
- GovernanceDomainConfigurationChanged.

**Proposal Events**

- GovernanceProposalCreated.
- GovernanceProposalSubmitted.
- GovernanceProposalWithdrawn.
- GovernanceProposalChangesRequested.
- GovernanceProposalRecommended.
- GovernanceProposalRejected.

**Review and Approval Events**

- GovernanceReviewAssigned.
- GovernanceReviewCompleted.
- GovernanceApprovalRequested.
- GovernanceApprovalRecorded.
- GovernanceApprovalRevokedWherePermitted.

**Publication Events**

- CataloguePublicationRequested.
- CataloguePublicationPrepared.
- CatalogueRecordPublished.
- CataloguePublicationFailed.
- CatalogueRecordSuperseded.
- CatalogueRecordRetired.

**Version and Dependency Events**

- CatalogueVersionCreated.
- CatalogueVersionValidated.
- CatalogueVersionConflictDetected.
- CatalogueDependencyChanged.
- CrossDomainTransactionStarted.
- CrossDomainTransactionPartiallyPublished.
- CrossDomainTransactionCompleted.
- CrossDomainTransactionReconciliationRequired.

**Policy and Security Events**

- GovernancePolicyActivated.
- GovernancePolicySuperseded.
- PolicyConflictDetected.
- PermissionDefinitionChanged.
- PrivilegedGovernanceActionDetected.

Event contracts shall distinguish actual completed actions from requests, intentions and failures.

### 12.7 Event Delivery Reliability

The platform shall use durable delivery mechanisms for material governance events.

The preferred logical approach is a transactional outbox or an equivalent reliable publication mechanism.

Where a domain records an authoritative state change, the corresponding event-publication intent shall be preserved consistently with that state change.

The event dispatcher shall:

- Identify pending events.
- Deliver events to authorised transport destinations.
- Record delivery attempts.
- Retry transient failures.
- Detect repeated delivery.
- Preserve event identity.
- Expose unresolved failures.
- Support controlled replay where permitted.

The architecture shall not assume exactly-once message delivery.

It shall achieve effectively-once business processing through stable event identities, idempotent consumers and durable processing records.

### 12.8 Consumer Processing Contract

Every event consumer shall:

1. Validate the event envelope.
2. Confirm producer trust.
3. Confirm the event contract and schema version.
4. Validate the event's domain and authority context.
5. Check whether the event has already been processed.
6. Verify relevant record and version references.
7. Process the event within its own authorised boundary.
8. Preserve its processing outcome.
9. Emit resulting events where appropriate.
10. Maintain transaction and correlation references.

A consumer shall not rely solely on an event payload to establish current authoritative state.

Where necessary, it shall resolve the relevant record through the controlled domain adapter.

### 12.9 Ordering and Out-of-Order Delivery

The architecture shall not assume global event ordering across all domains.

Ordering guarantees shall be defined within an explicitly identified scope, such as a governed record or transaction.

Consumers shall detect:

- Duplicate events.
- Older events received after newer events.
- Missing expected sequence references.
- Events referring to superseded versions.
- Events arriving after a transaction has been cancelled or completed.

Where event order is material, the consumer shall reconcile authoritative state before applying the event.

Out-of-order delivery shall not reverse a completed governance decision.

### 12.10 Retry, Quarantine and Replay

Transient failures may be retried according to controlled retry policies.

Permanent or repeatedly failing events shall be moved into a detectable quarantine or dead-letter process.

Each failed event shall preserve:

- Event identity.
- Original transaction identity.
- Consumer identity.
- Failure category.
- Attempt history.
- Last processing outcome.
- Recovery status.

Replay shall be restricted to authorised operational services or personnel.

A replay shall preserve the original event identity and shall not duplicate an already completed business action.

Where an event is no longer valid because the underlying record or transaction has changed, the consumer shall reject or reconcile it rather than blindly apply it.

### 12.11 Platform Audit Integration

Material governance events shall be traceable to Platform Audit records.

The architecture shall distinguish:

- Business lifecycle events.
- Security and authorisation events.
- Audit evidence.
- Operational telemetry.

An event message shall not itself be considered the complete audit record.

Platform Audit shall preserve the required accountability information independently of transient transport retention.

Where audit delivery fails, the originating operation shall follow the approved durable audit and reconciliation rules.

### 12.12 Event Security and Trust Boundaries

Event producers and consumers shall use authenticated service identities.

The platform shall enforce:

- Producer authentication.
- Consumer authorisation.
- Domain-level event access.
- Event classification.
- Payload minimisation.
- Integrity verification.
- Protection against message forgery.
- Protection against replay abuse.
- Restricted administrative replay.

A service authorised to consume an event shall not automatically gain permission to alter the underlying governed record.

### 12.13 Event Schema Evolution

Event contracts shall use explicit schema versions.

Schema evolution shall support:

- Backward-compatible additions where possible.
- Controlled breaking changes.
- Consumer compatibility assessment.
- Deprecation periods.
- Versioned contract documentation.
- Historical event interpretation.

An event producer shall not silently change the meaning of an existing event type.

A breaking contract change shall be introduced through a new compatible versioning path and coordinated consumer readiness.

### 12.14 Geographic Catalogue Event Profile

The Geographic Catalogue shall publish events for relevant authoritative changes, including:

- GeographicEntityRegistered.
- GeographicEntityStatusChanged.
- GeographicNameChanged.
- GeographicCodeAssigned.
- GeographicRelationshipChanged.
- GeographicBoundaryVersionCreated.
- GeographicBoundaryPublished.
- GeographicBoundarySuperseded.
- EducationJurisdictionCoverageChanged.

Events shall reference stable geographic identities and exact relevant versions.

They shall not duplicate the entire specialised geographic catalogue record where a stable reference and controlled resolution are sufficient.

### 12.15 Curriculum Event Profile

Curriculum domain events shall preserve the specialised curriculum lifecycle and versioning structures.

Events may communicate:

- CurriculumVersionCreated.
- CurriculumVersionReviewed.
- CurriculumVersionApproved.
- CurriculumVersionPublished.
- CurriculumTransitionStarted.
- CurriculumInstitutionAdoptionChanged.

A central governance event shall not automatically imply that an institution has adopted a curriculum version.

### 12.16 Observability and Operational Monitoring

The event architecture shall expose authorised operational measures, including:

- Events produced.
- Events pending delivery.
- Delivery latency.
- Consumer processing latency.
- Retry counts.
- Quarantined events.
- Duplicate detections.
- Out-of-order events.
- Reconciliation backlog.
- Failed audit delivery.
- Schema compatibility failures.

Operational telemetry shall be separated from authoritative governance and audit records.

### 12.17 Acceptance and Conformance Requirements

The architecture shall be considered conformant when:

1. Events have stable unique identities.
2. Every material event is linked to its originating transaction.
3. Commands and events are clearly distinguished.
4. Event contracts are centrally versioned.
5. Delivery failures are detectable.
6. Consumers process repeated delivery idempotently.
7. Out-of-order delivery cannot silently reverse authoritative state.
8. Event producers and consumers are authenticated and authorised.
9. Sensitive payload information is minimised.
10. Audit evidence does not depend solely on message transport.
11. Replay is controlled and traceable.
12. Domain ownership remains intact.
13. Schema changes undergo compatibility assessment.
14. Partial cross-domain outcomes remain visible and reconcilable.

### 12.18 Implementation Boundary

This section defines the logical communication and event architecture.

It does not authorise selection or deployment of a message broker, creation of queues, event tables, outbox tables, Prisma changes, backend event handlers, infrastructure configuration or production integrations.

Implementation remains subject to separate authorisation.

**END OF SECTION 10**
## 13. GOVERNANCE API ARCHITECTURE AND SERVICE CONTRACTS

### 13.1 Purpose

This section defines the controlled service interfaces through which EduNexa users, platform services and specialised catalogue domains interact with the Central Governance Engine.

The API architecture shall expose governed operations without exposing unrestricted access to internal catalogue storage, governance decisions or protected platform controls.

Every API operation shall enforce authentication, authorisation, policy evaluation, domain ownership and audit requirements appropriate to its function.

### 13.2 API Architectural Layers

The logical API architecture shall contain:

1. **Client Access Layer:** Provides authenticated interfaces for authorised platform users and administrative applications.
2. **API Gateway or Entry Layer:** Applies request validation, authentication integration, rate controls and routing.
3. **Governance Application Services:** Execute proposal, review, approval, publication and lifecycle operations.
4. **Central Governance Services:** Provide registry, policy evaluation, permission enforcement, version coordination and audit integration.
5. **Domain Adapter Layer:** Provides controlled access to specialised catalogue capabilities.
6. **Specialised Domain Services:** Retain ownership of catalogue records, validation and domain-specific version histories.
7. **Event Integration Layer:** Publishes and consumes governed events under the approved event architecture.

These layers define logical responsibilities and do not require separate physical servers or deployments.

### 13.3 API Authority Boundaries

The API architecture shall distinguish the following caller categories:

| Caller | Permitted interaction |
|---|---|
| Public or unauthenticated client | Only explicitly approved public read operations |
| Authenticated platform user | Operations allowed by platform permissions and governance policy |
| Institutional user | Institution-scoped operations within granted institutional authority |
| Domain service | Approved domain operations within its registered domain capability |
| Central governance service | Central lifecycle coordination within its assigned authority |
| Operational administrator | Restricted operational functions under privileged-access controls |

Institutional credentials shall never be treated as platform governance authority.

A client request containing a claimed role or permission shall not establish authority.

### 13.4 API Design Principles

All governance APIs shall follow these principles:

- Explicit operation semantics.
- Stable resource identities.
- Version-aware requests.
- Structured validation errors.
- Consistent response envelopes.
- Idempotency for sensitive commands.
- Correlation and transaction references.
- Explicit authority and policy outcomes.
- Controlled pagination and filtering.
- Schema and contract versioning.
- No direct client access to protected database structures.
- No bypass of domain adapters for governed catalogue changes.

Read operations and state-changing commands shall have distinct permission requirements.

### 13.5 Logical API Resource Groups

The platform shall define the following logical API resource groups.

**A. Governance Domain Registry**

Responsible for:

- Listing authorised domain metadata.
- Retrieving domain details.
- Registering domains through controlled administrative workflows.
- Activating, suspending and retiring domains.
- Retrieving domain capability and policy references.

**B. Governed Record References**

Responsible for:

- Resolving stable governed record references.
- Validating record identity.
- Retrieving exact version references.
- Checking domain ownership.
- Resolving historical references where permitted.

**C. Governance Proposals**

Responsible for:

- Creating proposals.
- Retrieving proposal details.
- Submitting proposals.
- Withdrawing proposals where permitted.
- Retrieving proposal history.
- Identifying competing proposals.

**D. Governance Reviews**

Responsible for:

- Assigning authorised reviewers.
- Retrieving review assignments.
- Recording review findings.
- Requesting changes.
- Recording recommendations.
- Completing review stages.

**E. Governance Approvals**

Responsible for:

- Requesting approval.
- Retrieving approval requirements.
- Recording approval or rejection.
- Verifying approver eligibility.
- Recording approval conditions.
- Handling permitted revocation.

**F. Catalogue Publication**

Responsible for:

- Checking publication eligibility.
- Preparing publication.
- Executing controlled publication.
- Recording publication outcomes.
- Retrieving publication history.
- Superseding or retiring published records.

**G. Governance Policies**

Responsible for:

- Retrieving applicable policy metadata.
- Evaluating operations.
- Retrieving evaluation outcomes.
- Managing policy versions through protected workflows.
- Recording policy impact assessments.

**H. Platform Audit**

Responsible for:

- Recording audit evidence through approved services.
- Retrieving authorised audit records.
- Investigating governance transactions.
- Resolving transaction-to-audit references.

**I. Source Registry and Provenance**

Responsible for:

- Registering source identities.
- Retrieving source metadata.
- Managing source verification workflows.
- Associating evidence with exact governed record versions.
- Retrieving provenance history.

**J. Transaction and Coordination Services**

Responsible for:

- Retrieving transaction state.
- Resolving conflicts.
- Coordinating dependencies.
- Monitoring cross-domain publication.
- Initiating authorised reconciliation workflows.

### 13.6 Canonical Request Contract

Every material governance command shall carry sufficient context to identify the intended operation.

The logical request envelope shall support:

| Field | Purpose |
|---|---|
| requestId | Identifies the individual request |
| transactionId | Links the request to its governance transaction |
| correlationId | Links related service operations |
| idempotencyKey | Prevents duplicate business execution |
| actorContext | Identifies the authenticated actor or service |
| domainId | Identifies the governance domain |
| operation | Identifies the requested operation |
| targetReference | Identifies the governed record |
| expectedVersion | Establishes the version against which the request is made |
| payload | Contains operation-specific data |
| evidenceReferences | Identifies supporting evidence where required |

Authentication credentials shall be carried through approved security mechanisms, not copied into the business payload.

The server shall derive trusted actor identity and permissions from authenticated context.

### 13.7 Canonical Response Contract

Responses shall communicate the result explicitly.

The logical response envelope shall support:

- request identity.
- transaction identity.
- correlation identity.
- operation status.
- result reference.
- authoritative record reference where applicable.
- relevant version reference.
- policy evaluation reference.
- required next action.
- structured validation errors.
- timestamp.

A successful HTTP response shall not automatically mean that a governance proposal has been approved or published.

The business outcome must be represented explicitly.

### 13.8 API Operation Semantics

The API shall distinguish between:

**Query Operations**

Retrieve authorised information without changing governance state.

**Command Operations**

Request a controlled state transition or domain operation.

**Evaluation Operations**

Request a permission, policy, validation or publication eligibility decision.

**Coordination Operations**

Request work involving multiple domains or services.

A command shall not be disguised as a read operation.

A query shall not create a material governance state change.

### 13.9 API Security Enforcement

Every protected API operation shall pass through the required security controls.

The enforcement sequence shall include:

1. Request authentication.
2. Authenticated actor or service resolution.
3. Authority-scope resolution.
4. Permission evaluation.
5. Domain access verification.
6. Context and target validation.
7. Governance policy evaluation where required.
8. Domain adapter validation where required.
9. Controlled operation execution.
10. Platform Audit integration.

The exact sequence may vary by operation, but no mandatory security or integrity control may be omitted.

The frontend shall not be treated as an enforcement boundary.

### 13.10 Version-Aware API Operations

Governed change commands shall identify the expected record version.

The API shall reject or hold requests where:

- The target record cannot be resolved.
- The expected version is invalid.
- The record has changed incompatibly.
- The proposal refers to an unavailable version.
- A required dependency has changed.
- The requested operation is not valid for the current lifecycle state.

Historical read operations may resolve previous versions where the caller is authorised.

The API shall not silently substitute a newer version for the version explicitly requested.

### 13.11 Error and Status Model

The API shall use consistent error categories.

| Error category | Meaning |
|---|---|
| AUTHENTICATION_REQUIRED | Caller identity is not established |
| AUTHORIZATION_DENIED | Caller lacks required authority |
| DOMAIN_ACCESS_DENIED | Caller cannot access the requested domain |
| RECORD_NOT_FOUND | Governed record cannot be resolved |
| VERSION_CONFLICT | Expected version does not match valid current context |
| VALIDATION_FAILED | Request or domain data fails validation |
| POLICY_BLOCKED | Governance policy prohibits the operation |
| POLICY_CONFLICT | Applicable policies cannot be reconciled |
| INSUFFICIENT_CONTEXT | Required decision context is missing |
| LIFECYCLE_CONFLICT | Requested transition is not permitted |
| DEPENDENCY_BLOCKED | Required cross-domain dependency is unresolved |
| DUPLICATE_REQUEST | Request identity or idempotency context already exists |
| SERVICE_UNAVAILABLE | Required service cannot safely complete the operation |
| RECONCILIATION_REQUIRED | Outcome requires controlled investigation or recovery |

Errors shall avoid exposing internal security information, credentials, private data or sensitive implementation details.

### 13.12 API Contract and Schema Versioning

API contracts shall be explicitly versioned.

The platform shall define:

- Supported API contract versions.
- Request and response schema versions.
- Deprecation rules.
- Compatibility requirements.
- Consumer migration expectations.
- Breaking-change approval.
- Historical contract references where needed.

A change in response meaning shall be treated as a contract change even where field names remain unchanged.

Domain adapters and central services shall maintain compatible contracts during approved migration periods.

### 13.13 Rate Limiting and Abuse Protection

The API layer shall apply controls appropriate to operation sensitivity.

Controls shall include:

- Authentication-based limits.
- Service identity limits.
- Request size limits.
- Sensitive operation throttling.
- Abuse detection.
- Repeated failed-request monitoring.
- Restricted administrative endpoints.
- Protection against unauthorised enumeration.

Rate limits shall not prevent legitimate recovery or controlled governance operations without an approved exception mechanism.

### 13.14 API Observability

Material API operations shall preserve:

- Request identity.
- Actor or service identity.
- Operation.
- Domain.
- Target reference.
- Transaction and correlation references.
- Outcome.
- Failure category.
- Duration.
- Audit reference.

Sensitive request payloads shall not be copied indiscriminately into operational logs.

API telemetry and authoritative Platform Audit records shall remain distinct.

### 13.15 Geographic Catalogue API Profile

Geographic Catalogue APIs shall provide controlled operations for:

- Geographic entity resolution.
- Geographic name and alias retrieval.
- Geographic code lookup.
- Geographic hierarchy queries.
- Geographic relationship retrieval.
- Historical status retrieval.
- Boundary version retrieval.
- Boundary geometry reference resolution.
- Education jurisdiction coverage resolution.
- Governed geographic change proposals.
- Controlled publication and supersession.

The Geographic Catalogue shall retain ownership of its specialised records and validation rules.

The Governance Engine shall coordinate governed changes through the approved domain adapter contract.

### 13.16 Curriculum API Compatibility

Existing curriculum governance capabilities shall be evaluated for compatibility with the shared API contracts.

The architecture shall preserve curriculum-specific:

- Version identity.
- Version changes.
- Review and approval history.
- Institution curriculum relationships.
- Transition processes.
- Adoption status.

Shared governance APIs shall not erase or reinterpret curriculum-specific lifecycle meaning.

### 13.17 API Acceptance Requirements

The architecture shall be considered conformant when:

1. All material governance operations use controlled service interfaces.
2. Authentication and authority are derived from trusted server-side context.
3. Platform and institutional authority remain separate.
4. Sensitive commands support idempotency.
5. Governed changes identify exact record versions.
6. Domain adapters control specialised catalogue operations.
7. Policy and permission decisions remain distinct.
8. API errors communicate safe, structured outcomes.
9. API contracts are versioned.
10. Material operations are traceable through transaction and audit references.
11. Client-side controls cannot bypass backend enforcement.
12. Historical catalogue information remains accessible under authorised rules.

### 13.18 Implementation Boundary

This section defines the logical API architecture and service contracts.

It does not authorise creation or modification of backend routes, controllers, middleware, API gateways, database models, Prisma schema, migrations, frontend components or deployment configuration.

Implementation remains subject to separate authorisation.

**END OF SECTION 11**
## 14. GOVERNANCE REPORTING, SEARCH, DISCOVERY AND PUBLIC CATALOGUE ACCESS

### 14.1 Purpose

This section defines how EduNexa exposes authoritative catalogue information, supports discovery across registered governance domains and provides controlled reporting on governance operations.

The architecture shall distinguish public catalogue information from internal governance information.

The ability to search for a record shall not automatically grant permission to inspect its restricted evidence, proposals, reviews, approvals or audit history.

### 14.2 Discovery Architecture

The platform shall provide a shared discovery capability across registered catalogue domains.

The logical discovery architecture shall include:

- Domain discovery registry.
- Catalogue metadata index.
- Domain-specific search adapters.
- Search query validation.
- Access-aware result filtering.
- Version-aware result resolution.
- Historical search capability.
- Search result ranking.
- Pagination and filtering.
- Search telemetry.

The discovery service shall index references and authorised descriptive metadata rather than taking ownership of specialised catalogue records.

Each domain shall remain responsible for the authoritative meaning and content of its own records.

### 14.3 Searchable Catalogue Information

Depending on domain policy and publication status, searchable information may include:

- Stable record identity.
- Official name.
- Alternative names and aliases.
- Domain classification.
- Parent and child relationships.
- Approved codes.
- Current publication status.
- Effective dates.
- Version references.
- Public source references.
- Public descriptive metadata.
- Historical names and relationships where authorised.

Search results shall distinguish authoritative published information from non-authoritative suggestions or incomplete records.

### 14.4 Public and Restricted Access Classes

The platform shall support distinct access classes.

**A. Public Catalogue Access**

Provides information explicitly approved for public access.

Examples:

- Published geographic entities.
- Public geographic names and codes.
- Published administrative relationships.
- Approved boundary metadata.
- Public curriculum catalogue references where applicable.

**B. Authenticated Catalogue Access**

Provides additional information to authenticated users according to their permissions.

Examples:

- Restricted metadata.
- Domain-specific operational information.
- Authorised historical records.
- Institutional catalogue reference information.

**C. Governance Workspace Access**

Provides restricted access to governance operations.

Examples:

- Draft proposals.
- Review comments.
- Pending approvals.
- Unpublished changes.
- Policy evaluations.
- Restricted source evidence.

**D. Privileged Investigation Access**

Provides specially authorised access to sensitive governance and audit information.

Access shall be limited, justified and auditable.

### 14.5 Publication Visibility Rules

Only information authorised for publication shall appear in public catalogue search.

A record shall not become publicly visible merely because:

- A proposal exists.
- A review has been completed.
- An approval has been recorded.
- A publication command has been requested.
- A domain adapter has prepared a version.

Public visibility shall depend on confirmed publication status and the applicable domain visibility policy.

Unpublished proposals and restricted governance information shall not leak through search suggestions, filters, autocomplete, result counts or error messages.

### 14.6 Geographic Catalogue Discovery Profile

Geographic Catalogue discovery shall support:

- Search by official name.
- Search by alternative and historical names.
- Search by ISO 3166 codes.
- Search by UN M49 codes.
- Search by geographic entity type.
- Search by parent geographic entity.
- Search by administrative level.
- Search by current or historical status.
- Search by relevant language.
- Search by authorised geographic relationships.
- Search by boundary version.
- Search by education jurisdiction coverage.

The search model shall preserve the distinction between geographic entities and education jurisdictions.

Disputed geographic records shall be discoverable through neutral classification and approved descriptions without implying sovereignty.

### 14.7 Multilingual Search

The platform shall support multilingual catalogue discovery.

Search shall account for:

- Preferred names.
- Alternative names.
- Historical names.
- Language-specific names.
- Transliteration where supported.
- Unicode normalisation.
- Diacritic handling.
- Approved aliases.
- Language preference.

The platform shall not silently replace official names with translated labels.

Search results shall identify the name and language being displayed where relevant.

### 14.8 Historical Search and Version Resolution

The discovery service shall support authorised historical lookup.

Users may need to establish:

- A former geographic name.
- A previous administrative relationship.
- A historical boundary version.
- A superseded code.
- A prior published catalogue version.
- A historical curriculum reference.

Historical results shall be clearly distinguished from current authoritative records.

The search service shall not silently present an obsolete version as current.

Historical record resolution shall preserve permanent identity and exact version references.

### 14.9 Search Index Integrity

Search indexes shall be treated as derived discovery infrastructure.

They shall not replace authoritative domain records.

The architecture shall support:

- Index creation from approved domain sources.
- Controlled index updates.
- Version-aware indexing.
- Deletion and correction handling.
- Reconciliation against authoritative records.
- Rebuilding after failure.
- Detection of stale entries.
- Protection against unpublished-data leakage.

A search index failure shall not corrupt the authoritative catalogue.

Where index data conflicts with the authoritative domain, the domain record shall prevail.

### 14.10 Reporting Architecture

The platform shall provide reporting capabilities for authorised governance and operational stakeholders.

Reports shall distinguish:

**Governance Performance**

- Proposals submitted.
- Proposals awaiting review.
- Reviews completed.
- Approvals pending.
- Publications completed.
- Records superseded.
- Records retired.
- Governance transaction duration.

**Governance Quality**

- Validation failures.
- Policy conflicts.
- Version conflicts.
- Provenance completeness.
- Repeated correction patterns.
- Cross-domain dependency failures.
- Publication reconciliation outcomes.

**Operational Reliability**

- Service availability.
- Event delivery failures.
- Reconciliation backlog.
- Audit delivery failures.
- Recovery incidents.
- Search index freshness.

**Catalogue Coverage**

- Registered domains.
- Active domains.
- Published record counts.
- Historical record coverage.
- Language coverage.
- Source verification status.
- Boundary version coverage.

### 14.11 Reporting Data Boundaries

Reporting shall respect the ownership and authority boundaries of source systems.

The reporting layer may aggregate authorised information but shall not become an alternative authority for governance decisions.

Reports shall identify their data scope, reporting period, generation time and relevant source references.

Aggregated statistics shall not expose restricted personal information or confidential governance evidence.

### 14.12 Institutional Reporting Boundary

Institutional users may receive authorised reports about catalogue usage and adoption.

Examples:

- Institution catalogue adoption status.
- Applicable geographic jurisdiction references.
- Curriculum version adoption.
- Pending local transition activities.
- Authorised catalogue update notifications.

Institutional reports shall not expose internal platform governance deliberations unless specifically authorised.

Central catalogue publication and institutional adoption shall remain separate reporting dimensions.

### 14.13 Governance Dashboards

Authorised platform operators shall have access to governance dashboards showing:

- Domain lifecycle status.
- Governance transaction workload.
- Pending reviews and approvals.
- Publication readiness.
- Blocked transactions.
- Cross-domain coordination status.
- Source verification workload.
- Policy conflict status.
- Audit and recovery alerts.

Dashboards shall display authoritative lifecycle states rather than inferred completion.

A dashboard shall not provide an unauthorised mechanism for approving or publishing records.

### 14.14 Data Freshness and Reporting Consistency

The architecture shall identify whether a report is based on:

- Live authoritative service queries.
- A controlled reporting projection.
- A search index.
- A scheduled analytical snapshot.

Where information is derived or delayed, its freshness shall be visible.

The platform shall not present eventually consistent analytical data as a guaranteed real-time governance state.

### 14.15 Reporting and Search Security

Search and reporting controls shall include:

- Access-aware filtering.
- Domain-level permissions.
- Platform and institution scope separation.
- Sensitive-field protection.
- Restricted audit visibility.
- Query abuse protection.
- Export permissions.
- Controlled bulk retrieval.
- Search and report access audit where required.

The system shall prevent information disclosure through search counts, autocomplete, error messages and indirect query behaviour.

### 14.16 Export and Data Distribution

Authorised users may export approved catalogue or reporting information under controlled rules.

Exports shall preserve:

- Source identity.
- Record identity.
- Version references.
- Publication status.
- Effective dates.
- Export timestamp.
- Data classification.
- Applicable licensing and usage restrictions.

Exports shall not bypass source licensing, privacy, copyright or geographic data restrictions.

Sensitive governance information shall require explicit export authority.

### 14.17 Acceptance and Conformance Requirements

The architecture shall be considered conformant when:

1. Public catalogue search exposes only approved published information.
2. Search does not become an alternative authoritative data store.
3. Domain ownership remains intact.
4. Search results preserve stable identities and version references.
5. Historical results are distinguishable from current records.
6. Multilingual names and aliases are supported.
7. Geographic discovery preserves disputed-area neutrality.
8. Search indexes can be reconciled and rebuilt.
9. Reporting identifies data scope and freshness.
10. Platform and institutional reporting boundaries are enforced.
11. Sensitive governance information is protected.
12. Exports preserve provenance and version context.

### 14.18 Implementation Boundary

This section defines the logical discovery, reporting and public-access architecture.

It does not authorise implementation of search indexes, reporting databases, analytics pipelines, public endpoints, dashboards, export services, frontend interfaces, Prisma models or infrastructure.

Implementation remains subject to separate authorisation.

**END OF SECTION 12**
## 15. GOVERNANCE ADMINISTRATION, DOMAIN OPERATIONS AND PLATFORM STEWARDSHIP

### 15.1 Purpose

This section defines the administrative and operational architecture required to manage EduNexa's central governance platform throughout its lifecycle.

It establishes how the platform registers and manages governance domains, assigns stewardship responsibilities, controls configuration, maintains operational integrity and oversees the central governance services.

Administrative authority shall not automatically confer authority to approve or publish specialised catalogue records.

### 15.2 Platform Stewardship Model

EduNexa shall maintain a central platform stewardship function responsible for the integrity and continuity of the shared governance environment.

Its responsibilities shall include:

- Maintaining the Governance Domain Registry.
- Maintaining mandatory platform governance controls.
- Overseeing the Protected Permission Catalogue.
- Managing central policy framework governance.
- Coordinating platform-level security.
- Maintaining Platform Audit integrity.
- Monitoring governance service availability.
- Coordinating cross-domain operational incidents.
- Maintaining architecture and contract compatibility.
- Overseeing controlled platform maintenance.
- Reviewing domain registration and retirement requests.

Platform stewardship shall not assume ownership of specialised domain records.

### 15.3 Governance Domain Ownership

Every registered governance domain shall have an identified accountable owner.

The domain ownership profile shall identify:

- Permanent domain identity.
- Domain code.
- Domain name.
- Domain description.
- Domain owner.
- Responsible stewardship authority.
- Domain operational contact.
- Specialised catalogue service.
- Domain adapter identity.
- Supported capabilities.
- Applicable policy configuration.
- Security classification.
- Lifecycle status.
- Registration and activation references.

The domain owner shall remain accountable for the meaning, quality and integrity of the specialised catalogue.

Central platform stewardship shall supervise compliance with shared governance requirements.

### 15.4 Domain Stewardship Responsibilities

Each domain shall define appropriate stewardship responsibilities.

These may include:

**A. Domain Data Steward**

Responsible for catalogue quality, record integrity, naming standards, classification and correction proposals.

**B. Domain Governance Steward**

Responsible for domain-specific governance workflows, policy interpretation and coordination of authorised reviews.

**C. Domain Technical Steward**

Responsible for adapter compatibility, technical validation, service health and domain integration contracts.

**D. Domain Source Steward**

Responsible for source quality, provenance relationships and evidence verification processes.

One person may hold more than one stewardship function where permitted, but separation-of-duties controls shall remain enforceable for sensitive governance decisions.

### 15.5 Domain Registration Administration

A new domain shall not become operational merely because a service or database structure exists.

Registration shall require a controlled administrative workflow.

The workflow shall establish:

1. Proposed domain identity.
2. Domain purpose and scope.
3. Accountable domain owner.
4. Specialised catalogue ownership.
5. Domain adapter capability.
6. Governance policy profile.
7. Permission requirements.
8. Versioning strategy.
9. Source and provenance requirements.
10. Audit integration.
11. Security and data classification.
12. Conformance assessment.
13. Registration decision.
14. Activation eligibility.

Domain identity shall be permanent and shall not be casually reassigned to another subject area.

### 15.6 Domain Lifecycle Administration

The Governance Domain Registry shall support controlled domain lifecycle management.

Logical domain states shall include:

- PROPOSED.
- UNDER_ASSESSMENT.
- REGISTERED.
- ACTIVE.
- SUSPENDED.
- RETIRING.
- RETIRED.

A domain shall be activated only after mandatory registration and conformance requirements are satisfied.

Suspension shall restrict the relevant operations according to its approved suspension policy.

Retirement shall preserve domain identity, historical records, governance decisions and audit references.

A retired domain shall not be silently deleted or replaced by an unrelated domain.

### 15.7 Domain Capability Administration

The platform shall maintain a controlled declaration of each domain's supported capabilities.

Capabilities may include:

- Stable record resolution.
- Record validation.
- Domain version retrieval.
- Change validation.
- Dependency resolution.
- Publication execution.
- Historical state retrieval.
- Integrity verification.
- Provenance resolution.
- Lifecycle reporting.

The registry shall distinguish:

- Required capabilities.
- Optional capabilities.
- Unsupported capabilities.
- Temporarily unavailable capabilities.

The platform shall not route a sensitive operation to a domain adapter that has not declared and passed conformance for the required capability.

### 15.8 Configuration Ownership

Configuration shall be separated by authority and responsibility.

| Configuration category | Accountable authority |
|---|---|
| Mandatory platform safeguards | Central platform stewardship |
| Governance domain registration | Central registry authority |
| Global governance policy | Authorised platform policy authority |
| Domain-specific policy | Approved domain policy owner |
| Protected permission definitions | Central permission authority |
| Domain adapter configuration | Domain technical steward under platform controls |
| Institution adoption configuration | Institution authority within permitted rules |
| Platform audit controls | Central audit stewardship |
| Domain-specific catalogue rules | Specialised domain owner |

No configuration owner may weaken controls outside their authority.

### 15.9 Administrative Change Management

Material administrative changes shall follow controlled change management.

A change shall identify:

- Change request.
- Requesting actor.
- Responsible owner.
- Affected configuration.
- Reason for change.
- Impact assessment.
- Applicable policy evaluation.
- Required review.
- Approval authority.
- Implementation or activation plan.
- Verification requirements.
- Audit references.

Changes to mandatory platform safeguards, permission definitions or central governance policies shall receive heightened protection.

### 15.10 Domain Suspension and Emergency Controls

The platform shall support controlled suspension where a domain presents a security, integrity, operational or governance risk.

Suspension triggers may include:

- Compromised domain service identity.
- Invalid adapter behaviour.
- Material catalogue integrity failure.
- Unresolved publication inconsistency.
- Serious policy non-compliance.
- Unreliable provenance.
- Repeated unauthorised operations.
- Critical service compromise.

Suspension shall identify:

- Reason.
- Scope.
- Authorising authority.
- Effective time.
- Affected operations.
- Recovery requirements.
- Review owner.
- Audit reference.

Suspension shall not automatically erase previously published information or historical records.

Emergency suspension shall be independently reviewable and traceable.

### 15.11 Domain Recovery and Reactivation

A suspended domain shall require a controlled recovery assessment.

The assessment shall establish:

1. Cause of suspension.
2. Security or integrity issue resolution.
3. Record consistency verification.
4. Adapter conformance.
5. Policy compliance.
6. Version and publication reconciliation.
7. Outstanding transaction status.
8. Audit completeness.
9. Recovery approval.
10. Reactivation decision.

Reactivation shall not automatically resume every previously pending transaction.

Pending transactions shall be revalidated according to their current versions, policies and dependencies.

### 15.12 Platform Configuration Governance

Central configuration shall be protected from unauthorised modification.

The platform shall support:

- Controlled configuration identities.
- Versioned configuration.
- Effective dates.
- Approval requirements.
- Change history.
- Validation before activation.
- Roll-forward and recovery procedures.
- Configuration integrity checks.

Configuration changes shall be evaluated for their effect on active governance transactions and registered domains.

Where a change could affect historical decisions, its impact and transition rules shall be documented.

### 15.13 Operational Stewardship and Monitoring

Central platform stewardship shall monitor:

- Governance service health.
- Domain adapter availability.
- Registry consistency.
- Policy evaluation availability.
- Permission enforcement.
- Publication processing.
- Cross-domain transaction status.
- Event delivery.
- Platform Audit completeness.
- Search and reporting freshness.
- Recovery and reconciliation backlogs.

Monitoring shall distinguish operational warnings from authoritative governance decisions.

An operational alert shall not independently change a governed record's lifecycle state.

### 15.14 Incident and Escalation Management

The platform shall define an incident classification model.

Incidents may include:

- Security incidents.
- Permission enforcement failures.
- Catalogue integrity incidents.
- Publication incidents.
- Provenance incidents.
- Policy conflicts.
- Domain service outages.
- Cross-domain coordination failures.
- Audit integrity incidents.
- Data recovery incidents.

Each incident shall have:

- Incident identity.
- Classification.
- Severity.
- Affected domain or service.
- Responsible incident owner.
- Detection source.
- Investigation record.
- Containment action.
- Recovery action.
- Verification outcome.
- Closure decision.
- Audit references.

Incident response shall preserve the distinction between technical remediation and authorised governance decisions.

### 15.15 Operational Change and Maintenance Windows

Planned maintenance shall be coordinated to minimise disruption to active governance transactions.

The platform shall support:

- Maintenance planning.
- Affected-service identification.
- Domain notification.
- Transaction impact assessment.
- Controlled service suspension where necessary.
- Recovery verification.
- Post-maintenance integrity checks.

Maintenance shall not silently cancel, publish or modify governance transactions.

### 15.16 Stewardship Performance and Accountability

The platform shall support authorised assessment of stewardship effectiveness.

Relevant measures may include:

- Proposal processing performance.
- Review completion time.
- Provenance verification quality.
- Record correction rates.
- Policy compliance.
- Publication integrity.
- Adapter conformance.
- Incident resolution.
- Recovery effectiveness.
- Historical catalogue completeness.

Performance indicators shall not encourage bypassing mandatory governance controls to improve processing speed.

### 15.17 Acceptance and Conformance Requirements

The architecture shall be considered conformant when:

1. Every domain has accountable ownership.
2. Domain identity is permanent.
3. Domain lifecycle transitions are controlled.
4. Domain capabilities are explicitly registered.
5. Domain-specific configuration remains under domain ownership.
6. Mandatory platform safeguards remain centrally protected.
7. Administrative changes are versioned and auditable.
8. Domain suspension preserves historical records.
9. Reactivation requires verification.
10. Operational monitoring does not substitute for governance authority.
11. Incidents have traceable ownership and resolution.
12. Cross-domain service continuity is managed under approved controls.

### 15.18 Implementation Boundary

This section defines the logical administration and stewardship architecture.

It does not authorise creation of administrative dashboards, registry management screens, service accounts, permission records, database models, Prisma changes, migrations, backend routes, deployment configuration or operational changes.

Implementation remains subject to separate authorisation.

**END OF SECTION 13**
## 16. DEPLOYMENT ARCHITECTURE, SCALABILITY, PERFORMANCE AND GLOBAL AVAILABILITY

### 16.1 Purpose

This section defines the deployment and operational architecture required to support EduNexa's Central Governance Engine and specialised global catalogue domains at increasing scale.

The platform shall support growth across:

- Multiple countries and geographic jurisdictions.
- Multiple registered governance domains.
- Large and evolving catalogue datasets.
- Multiple institutional consumers.
- Concurrent governance operations.
- Multilingual catalogue access.
- Historical catalogue preservation.
- Distributed service deployments.
- Increasing search and reporting workloads.

The architecture shall prioritise security, consistency, availability, recoverability and sustainable operational cost.

### 16.2 Deployment Architecture Principles

The deployment architecture shall follow these principles:

1. Logical service boundaries shall be established before physical infrastructure separation.
2. Domain ownership shall remain independent of deployment topology.
3. Central governance services shall expose controlled interfaces.
4. Specialised catalogues shall retain their own data ownership.
5. Platform and institution data boundaries shall remain enforceable.
6. Published historical records shall remain durable.
7. Critical governance operations shall fail safely.
8. Stateless application services shall support horizontal scaling where appropriate.
9. Search and reporting workloads shall not compromise authoritative catalogue operations.
10. Infrastructure choices shall support future geographic expansion.
11. No distributed deployment shall imply unsupported distributed transaction guarantees.
12. Deployment configuration shall be versioned, secured and auditable.

### 16.3 Logical Deployment Zones

The platform shall define the following logical deployment zones.

**Zone A — User Access and Presentation**

Responsibilities:

- Public catalogue access.
- Authenticated platform interfaces.
- Institutional applications.
- Governance workspace interfaces.
- Administrative interfaces.

This zone shall not contain authoritative governance enforcement.

**Zone B — API and Application Services**

Responsibilities:

- API entry and routing.
- Authentication integration.
- Request validation.
- Governance application workflows.
- Service coordination.
- Response construction.

**Zone C — Central Governance Services**

Responsibilities:

- Governance Domain Registry.
- Governance Proposal Service.
- Review and Approval Services.
- Publication Enforcement.
- Policy Evaluation.
- Protected Permission Catalogue.
- Version Coordination.
- Source Registry.
- Platform Audit.

**Zone D — Specialised Catalogue Domains**

Responsibilities:

- Geographic Catalogue.
- Curriculum Catalogue.
- Other registered catalogue domains.
- Domain-specific record validation.
- Domain-owned version histories.
- Domain-specific publication operations.

**Zone E — Integration and Messaging**

Responsibilities:

- Event transport.
- Transaction coordination.
- Reliable event delivery.
- Retry and reconciliation.
- Domain adapter communication.

**Zone F — Data, Evidence and Recovery**

Responsibilities:

- Authoritative domain storage.
- Central governance storage.
- Platform Audit storage.
- Source and provenance references.
- Boundary and geometry storage.
- Backup and recovery.
- Integrity verification.

**Zone G — Observability and Operations**

Responsibilities:

- Metrics.
- Logs.
- Tracing.
- Service monitoring.
- Security alerts.
- Incident management.
- Operational reporting.

### 16.4 Deployment Topology

The architecture shall permit several deployment arrangements.

**A. Consolidated Deployment**

Multiple logical services may initially operate within a smaller deployment footprint while retaining distinct responsibilities and access boundaries.

This may be appropriate during early controlled platform development.

**B. Modular Distributed Deployment**

Services may be deployed independently as operational demand increases.

Examples include:

- Independent Geographic Catalogue service.
- Independent Governance Engine service.
- Independent Platform Audit service.
- Independent Search service.
- Independent event processing service.

**C. Regional Deployment**

Where scale, data residency, legal requirements or latency justify it, selected services and data capabilities may be deployed in regional environments.

Regional deployment shall not create conflicting authoritative ownership of central governance identities or publication decisions.

### 16.5 Authoritative Data Placement

Each data category shall have a defined authoritative owner.

| Data category | Authoritative owner |
|---|---|
| Governance domain identities | Central Governance Domain Registry |
| Governance proposals and decisions | Central Governance Engine |
| Governance policies | Central Policy Governance |
| Protected permission definitions | Central Permission Authority |
| Geographic identities | Geographic Catalogue |
| Geographic boundary versions | Geographic Catalogue |
| Geographic geometry | Geographic Catalogue geometry storage |
| Curriculum records and versions | Curriculum Catalogue |
| Source identities | Central Source Registry |
| Domain-specific provenance relationships | Owning catalogue domain |
| Platform audit evidence | Platform Audit Service |
| Institution adoption | Institution-scoped domain services |

Replicated data shall be clearly classified as a read model, cache, search index or analytical projection.

Replicas shall not silently become competing authoritative sources.

### 16.6 Scalability Strategy

The platform shall scale according to workload characteristics.

**Application Scalability**

Stateless application services may scale horizontally where session and transaction responsibilities are externalised safely.

**Catalogue Scalability**

Specialised domains shall scale according to their own record volume, query patterns, validation needs and version history.

**Search Scalability**

Search infrastructure shall scale independently from authoritative catalogue storage.

**Event Processing Scalability**

Event consumers shall support controlled parallel processing while preserving required ordering and idempotency boundaries.

**Audit Scalability**

Platform Audit shall support sustained append workloads, authorised investigation queries and long-term historical retention.

**Geometry Scalability**

Large boundary geometry datasets shall support storage and retrieval patterns appropriate to their size and spatial query requirements.

Future PostGIS support shall remain compatible with the approved separation between boundary-version metadata and geometry storage.

### 16.7 Performance Architecture

Performance shall be evaluated according to operation type and risk.

The platform shall distinguish:

- Public catalogue lookup.
- Authenticated catalogue lookup.
- Historical record resolution.
- Governance proposal submission.
- Policy evaluation.
- Review and approval processing.
- Publication coordination.
- Cross-domain transaction execution.
- Audit recording.
- Search indexing.
- Reporting and analytical queries.

Critical governance operations shall prioritise correctness over unsafe shortcuts.

A fast response shall not be achieved by skipping permission checks, policy evaluation, domain validation or required audit controls.

### 16.8 Caching Strategy

Caching may be used for suitable read operations.

Potential cache candidates include:

- Published catalogue metadata.
- Public geographic names and codes.
- Stable domain metadata.
- Public hierarchy relationships.
- Non-sensitive policy metadata.
- Public search results.

Caching rules shall account for:

- Record version.
- Publication status.
- Effective dates.
- Cache invalidation.
- Supersession.
- Retirement.
- Security classification.
- Authorisation scope.

Unpublished proposals, sensitive audit records and pending approval information shall not enter shared public caches.

A cache shall never become the authority for publication eligibility.

### 16.9 Availability and Failure Isolation

The platform shall identify critical service dependencies and failure boundaries.

Examples include:

- Identity and authentication service.
- Permission enforcement.
- Policy evaluation.
- Domain adapters.
- Specialised catalogue storage.
- Publication coordination.
- Platform Audit.
- Event transport.

Failure of one non-critical capability should not unnecessarily disable unrelated catalogue reads.

However, a sensitive governance operation shall not proceed when a mandatory security, policy, validation or integrity dependency cannot be established.

The architecture shall support controlled degraded modes where safe.

### 16.10 Global Geographic Expansion

The platform shall support future geographic expansion without requiring a separate governance identity system for every country.

The Geographic Catalogue shall preserve universal stable identities and standardised geographic references.

Regional deployments shall resolve the same authoritative identities and version references through controlled mechanisms.

Regional naming, languages, jurisdictional requirements and legal restrictions shall be handled through approved domain and policy configurations.

No regional deployment shall independently redefine an existing central geographic identity.

### 16.11 Data Residency and Regulatory Controls

The deployment architecture shall support assessment of applicable data residency, privacy, security and regulatory requirements.

The platform shall distinguish:

- Public global catalogue data.
- Restricted governance information.
- Platform security information.
- Institutional data.
- Personal information.
- Source evidence subject to licensing or legal restrictions.
- Geographic data subject to usage restrictions.

Data placement and replication shall be determined by the relevant legal, security and operational requirements.

This architecture does not assume that all data must be stored in one global location.

### 16.12 Backup and Disaster Recovery Integration

Deployment architecture shall integrate with the approved Data Integrity, Operational Resilience and Recovery Architecture.

Backup and recovery shall preserve:

- Authoritative catalogue records.
- Published version history.
- Central governance decisions.
- Domain registry identities.
- Source and provenance references.
- Platform Audit evidence.
- Configuration and policy history.
- Cross-domain transaction state.
- Required event-processing records.

Recovery procedures shall verify consistency between central governance references and specialised domain records.

Recovery Point Objectives and Recovery Time Objectives shall be established through operational capacity and risk assessment rather than invented in this architectural baseline.

### 16.13 Deployment Security

Deployment shall enforce:

- Secure service identities.
- Network segmentation where appropriate.
- Protected secrets management.
- Encrypted communication.
- Restricted administrative access.
- Environment separation.
- Secure configuration.
- Controlled deployment identities.
- Dependency and vulnerability management.
- Deployment audit records.
- Backup protection.

Development, testing, staging and production environments shall be separated according to risk.

Production governance authority shall not be inherited automatically by development or testing services.

### 16.14 Deployment and Release Management

Governance platform releases shall follow controlled release management.

Each release shall identify:

- Release identity.
- Included service versions.
- API contract versions.
- Event schema versions.
- Domain adapter compatibility.
- Policy changes.
- Permission changes.
- Database compatibility requirements.
- Security assessment.
- Deployment plan.
- Verification plan.
- Rollback or recovery strategy.

A release shall not be considered successful solely because deployment completed.

Critical governance workflows and historical data integrity shall be verified after release.

### 16.15 Capacity Planning

Capacity planning shall consider:

- Registered domain count.
- Catalogue record volume.
- Historical version growth.
- Geographic boundary geometry volume.
- Concurrent users.
- Governance transaction throughput.
- Event volume.
- Audit retention.
- Search indexing workload.
- Reporting workload.
- Regional access patterns.
- Backup and recovery requirements.

Capacity assumptions shall be reviewed as actual usage becomes measurable.

No fixed infrastructure size or performance target shall be treated as permanent without evidence.

### 16.16 Global Availability and Regional Continuity

The platform shall plan for regional service interruption and global continuity.

Where regional deployments exist, the architecture shall define:

- Authoritative service location.
- Regional read capability.
- Regional service dependencies.
- Failover authority.
- Replication consistency.
- Recovery ownership.
- Cross-region audit preservation.
- Reconciliation after restoration.

Failover shall not create two competing authorities for the same governance decision.

Any change in authoritative service ownership shall follow controlled operational procedures.

### 16.17 Acceptance and Conformance Requirements

The architecture shall be considered conformant when:

1. Logical service boundaries are preserved across deployment models.
2. Specialised domain ownership remains intact.
3. Replicated data is clearly distinguished from authoritative data.
4. Search and reporting can scale independently.
5. Sensitive governance operations fail safely.
6. Caching cannot bypass publication or authorisation controls.
7. Regional deployments preserve stable global identities.
8. Data residency requirements can be accommodated.
9. Backup and recovery preserve cross-domain consistency.
10. Deployment identities and secrets are protected.
11. Releases undergo compatibility and integrity verification.
12. Capacity planning is evidence-based.
13. Failover cannot create conflicting governance authorities.

### 16.18 Implementation Boundary

This section defines the logical deployment, scalability, performance and global availability architecture.

It does not authorise infrastructure provisioning, cloud account changes, server deployment, containerisation, Kubernetes configuration, database replication, PostGIS installation, network changes, production releases or modifications to existing project code.

Implementation remains subject to separate authorisation.

**END OF SECTION 14**

## 17. ARCHITECTURE GOVERNANCE, DECISION CONTROL AND CHANGE MANAGEMENT

### 17.1 Purpose

This section establishes how the EduNexa Global Governance Architecture is controlled, maintained, reviewed and evolved.

The purpose is to ensure that architectural decisions remain traceable, approved changes do not silently weaken existing controls, and new capabilities remain compatible with the approved global architecture.

Architecture governance shall apply across:

- The Central Governance Engine.
- The Governance Domain Registry.
- The Geographic Catalogue.
- The Curriculum Catalogue.
- Platform Audit.
- The Protected Permission Catalogue.
- The Central Policy Framework.
- Source Registry and Provenance.
- Governed Record Linkage.
- Publication and Version Coordination.
- Future registered governance domains.
- Institutional integration boundaries.

### 17.2 Architecture Authority

The EduNexa platform architecture shall have a defined authority structure.

**A. Platform Architecture Authority**

Responsible for maintaining the integrity of the global architecture, its foundational decisions, security boundaries and shared governance contracts.

**B. Domain Architecture Ownership**

Each specialised catalogue domain shall retain responsibility for its domain-specific data structures, validation rules, lifecycle requirements and domain adapter contracts.

**C. Security and Governance Authority**

Responsible for reviewing changes affecting central permissions, policy enforcement, separation of duties, publication authority and audit requirements.

**D. Institutional Configuration Authority**

Institutions may configure permitted institutional settings and adopt official catalogue versions within their authorised scope.

Institutional configuration shall not redefine central governance authority or alter official global catalogue records.

### 17.3 Architecture Baseline

The approved EduNexa Global Governance Architecture V1.0 shall serve as the controlled architecture baseline.

The baseline shall consist of:

1. Master Architecture.
2. Geographic Reference Policy.
3. Geographic Catalogue Technical Specification.
4. Shared Central Governance Engine Specification.
5. Platform Audit Architecture.
6. Governance Domain Registry Architecture.
7. Governed Record Linkage Architecture.
8. Publication and Approval Enforcement Architecture.
9. Versioning Integration Architecture.
10. Source Registry and Provenance Architecture.
11. Governance Policy Configuration Architecture.
12. Central Permission Catalogue and Enforcement Architecture.
13. Data Integrity, Operational Resilience and Recovery Architecture.
14. Consolidated Architecture Decision Record.
15. Final Conformance Review.

Each document shall have a controlled identity, version, status and change history.

### 17.4 Architecture Decision Records

Architecture decisions shall be preserved in the Consolidated Architecture Decision Record.

Each decision shall contain:

- Decision identifier.
- Decision title.
- Context and problem.
- Considered alternatives.
- Selected decision.
- Reasons for selection.
- Architectural consequences.
- Dependencies.
- Related decisions.
- Approval status.
- Decision date.
- Supersession status, where applicable.

Decisions shall not be silently rewritten when requirements change.

A superseded decision shall remain available for historical traceability.

### 17.5 Change Classification

Proposed architecture changes shall be classified according to their impact.

**Class A — Editorial Change**

Corrects wording, formatting, references or explanatory clarity without changing architectural meaning.

**Class B — Clarification Change**

Clarifies an existing decision without altering its approved scope, authority or constraints.

**Class C — Compatible Extension**

Adds a capability that remains compatible with all approved architecture decisions.

**Class D — Material Architecture Change**

Changes a component boundary, data ownership rule, service responsibility, integration contract or lifecycle requirement.

**Class E — Foundational Change**

Changes a core architectural invariant, security boundary, governance authority, identity model, audit separation or approved global catalogue principle.

Class D and Class E changes require explicit impact assessment and formal decision control before becoming part of the approved baseline.

### 17.6 Change Impact Assessment

Every material change shall be assessed against:

- Stable identity and reference integrity.
- Specialised domain ownership.
- Governance lifecycle.
- Approval and publication separation.
- Versioning and historical preservation.
- Source provenance.
- Platform Audit.
- Permission enforcement.
- Policy precedence.
- Institution adoption boundaries.
- Cross-domain dependencies.
- Security and privacy.
- Data integrity and recovery.
- Deployment and operational resilience.
- Existing EduNexa architecture compatibility.

The assessment shall identify affected documents, decisions, contracts, data relationships, services and operational processes.

### 17.7 Architecture Compatibility Rules

A proposed extension shall not:

1. Replace specialised catalogue storage with an uncontrolled generic record store.
2. Allow a governance domain to bypass central governance controls.
3. Weaken platform and institution authority separation.
4. Permit institutions to modify official global catalogue records.
5. Convert published historical versions into mutable records.
6. Remove required source and provenance traceability.
7. Merge Platform Audit with institution-scoped audit records.
8. Permit approval or publication without required authority.
9. Allow a cache or search index to become an authoritative catalogue source.
10. Break stable governed record references.
11. Create conflicting global governance authorities.
12. Weaken recovery or historical integrity guarantees.

Any proposal that conflicts with an approved invariant shall be treated as a material architecture change.

### 17.8 Document Version Control

Architecture documents shall use controlled version identifiers.

The versioning convention shall distinguish:

- Major versions: material changes to approved architecture.
- Minor versions: compatible architectural extensions.
- Editorial revisions: non-material corrections and clarifications.

Each document shall maintain:

- Document identifier.
- Document title.
- Version.
- Status.
- Owner.
- Creation date.
- Last reviewed date.
- Change summary.
- Related ADR references.
- Superseded version references.

A new document version shall not automatically authorise implementation.

### 17.9 Architecture Review Gates

Architecture changes shall pass the appropriate review gates.

**Gate 1 — Proposal Completeness**

Confirm the problem, objectives, scope and affected architecture areas.

**Gate 2 — Technical Assessment**

Evaluate component responsibilities, data ownership, contracts and dependencies.

**Gate 3 — Security and Governance Assessment**

Evaluate authority, permissions, policies, audit and separation of duties.

**Gate 4 — Compatibility Assessment**

Verify consistency with approved decisions and existing domain architecture.

**Gate 5 — Decision and Baseline Control**

Record the decision, approval status and document version.

**Gate 6 — Implementation Authorisation**

Where implementation is proposed, obtain separate explicit authorisation covering the relevant technical work.

Passing architecture review does not automatically pass the implementation authorisation gate.

### 17.10 Conflict Management

Where two architecture documents appear inconsistent, the conflict shall be recorded and assessed rather than resolved through silent modification.

Conflict assessment shall identify:

- Conflicting statements.
- Affected decisions.
- Component ownership.
- Security implications.
- Data integrity implications.
- Operational consequences.
- Required clarification or replacement decision.

The Consolidated Architecture Decision Record shall preserve the resolution and its rationale.

### 17.11 Architecture Compliance Monitoring

Future implementation shall be evaluated against the approved architecture baseline.

Compliance reviews shall examine:

- Domain registration and ownership.
- Stable record references.
- Domain adapter enforcement.
- Policy evaluation.
- Permission enforcement.
- Separation of duties.
- Publication eligibility.
- Version immutability.
- Provenance completeness.
- Platform Audit coverage.
- Institutional boundary enforcement.
- Transaction integrity.
- Recovery readiness.

Any deviation shall be documented with its risk, owner, corrective action and approval status.

### 17.12 Architecture Exceptions

Exceptions shall be limited, justified and controlled.

Every exception shall identify:

- The requirement being excepted.
- The reason for the exception.
- The affected component or domain.
- Security and integrity implications.
- Compensating controls.
- Responsible authority.
- Expiry or review date.
- Audit requirements.

An exception shall not permanently weaken a foundational invariant through informal practice.

Emergency operational exceptions shall remain subject to the approved emergency governance and retrospective review requirements.

### 17.13 Architecture Knowledge Preservation

The architecture repository shall preserve:

- Approved documents.
- Historical document versions.
- Consolidated ADRs.
- Compatibility assessments.
- Review findings.
- Approved exceptions.
- Supersession records.
- Implementation authorisation records, when separately granted.

The repository shall provide a traceable history of how the platform architecture evolved.

### 17.14 Final Architecture Baseline Control

The EduNexa Global Governance Architecture V1.0 shall be treated as a coordinated architecture package.

Before declaring the package complete, the following shall be verified:

1. All required documents exist.
2. All approved decisions are represented.
3. All major components have defined responsibilities.
4. Domain ownership boundaries are consistent.
5. Governance lifecycle rules are consistent.
6. Permission and policy controls are aligned.
7. Audit and provenance requirements are represented.
8. Versioning and publication rules are compatible.
9. Institutional adoption remains separate from global publication.
10. Data integrity and recovery requirements are covered.
11. Deployment architecture preserves authoritative ownership.
12. The ADR register reflects the approved decisions.
13. Material gaps and unresolved questions are visible.
14. The final conformance review identifies compatibility and remaining risks.
15. No implementation authorisation is implied by architecture approval.

### 17.15 Implementation Authorisation Boundary

Approval of this architecture baseline authorises the architecture and documentation work described in the approved Master Architecture Programme.

It does not independently authorise:

- Prisma schema changes.
- Database migrations.
- SQL execution.
- Database writes.
- Backend implementation.
- Frontend implementation.
- Production infrastructure changes.
- Deployment or release operations.
- Destructive data operations.

Those activities require separate explicit authorisation.

**END OF SECTION 15**
