# EDUNEXA GOVERNED RECORD LINKAGE
## ARCHITECTURE SPECIFICATION V1.0

## DOCUMENT CONTROL

| Attribute | Value |
|---|---|
| Document ID | ENX-GOV-RECORD-LINKAGE-001 |
| Version | 1.0 |
| Status | Approved Architecture Baseline |
| Architecture Programme | EduNexa Global Governance Architecture |
| Approval Date | 2026-12-04 |
| Implementation Status | Not authorised |

---

# 1. PURPOSE

This document defines how the EduNexa Shared Central Governance Engine identifies, references, resolves and governs records owned by independently structured specialised catalogue domains.

It establishes a universal linkage mechanism that allows the platform to coordinate governance without merging catalogue storage or duplicating specialised business data.

The architecture must support current and future global governance domains while preserving permanent identity, exact version traceability, domain ownership and historical accountability.

# 2. APPROVED ARCHITECTURAL DECISION

<badge>APPROVED — OPTION C</badge>

**Stable Governed Record References + Controlled Domain Adapters.**

The following principles are binding:

1. Every governed record has a stable reference recognised by the Governance Engine.
2. The reference identifies a record owned by a registered specialised domain.
3. The specialised domain remains the authoritative owner of its record.
4. The Governance Engine does not duplicate or own specialised catalogue content.
5. Controlled Domain Adapters resolve, validate and coordinate domain operations.
6. Governance decisions identify exact records and relevant versions.
7. Historical references remain traceable after changes, supersession or retirement.

# 3. ARCHITECTURAL OBJECTIVES

The linkage architecture shall:

- Provide stable cross-domain record identity.
- Preserve specialised catalogue ownership.
- Support different catalogue data models.
- Avoid dependence on database-specific identifiers alone.
- Support exact version resolution.
- Link proposals, reviews, approvals and publications to the correct record.
- Preserve historical references.
- Support cross-domain dependencies.
- Prevent unauthorised record substitution.
- Provide auditable resolution and validation.
- Allow domain adapters to evolve independently under controlled compatibility rules.

# 4. CORE OWNERSHIP AND LINKAGE MODEL

## 4.1 Three Distinct Responsibilities

**Governed Record Reference Service**

Maintains the central reference used by governance services.

**Specialised Catalogue Domain**

Owns the authoritative record, its content and its version history.

**Controlled Domain Adapter**

Resolves the reference and coordinates authorised interaction with the owning domain.

The Governance Engine coordinates governance decisions around these components.

## 4.2 Logical Architecture

```mermaid id="grl2p8"
flowchart TB
    ENGINE[Shared Central Governance Engine]

    REF[Governed Record Reference Service]
    ADAPTER[Controlled Domain Adapter Framework]

    GEO[Geographic Catalogue]
    CURR[Curriculum Catalogue]
    FUTURE[Other Registered Domains]

    PROPOSAL[Governance Proposal]
    REVIEW[Review and Recommendation]
    APPROVAL[Approval]
    PUBLICATION[Publication Enforcement]
    AUDIT[Platform Audit]

    ENGINE --> REF
    REF --> ADAPTER

    ADAPTER <--> GEO
    ADAPTER <--> CURR
    ADAPTER <--> FUTURE

    REF --> PROPOSAL
    REF --> REVIEW
    REF --> APPROVAL
    REF --> PUBLICATION

    PROPOSAL --> AUDIT
    REVIEW --> AUDIT
    APPROVAL --> AUDIT
    PUBLICATION --> AUDIT
```

# 5. STABLE GOVERNED RECORD REFERENCES

## 5.1 Permanent Reference Identity

Every record admitted into central governance shall have a permanent governed record reference.

The reference shall remain stable even when:

- The display name changes.
- The record's content changes.
- The owning catalogue changes internal storage.
- A record receives a new version.
- An adapter is replaced.
- A published record is superseded.
- A record is retired.

The reference shall never be reassigned to an unrelated record.

## 5.2 Logical Reference Attributes

A governed record reference shall logically identify:

| Attribute | Purpose |
|---|---|
| Reference identity | Permanent central reference |
| Domain identity | Registered owning governance domain |
| Domain record identity | Stable identity assigned by the specialised domain |
| Record classification | Domain-specific record type |
| Reference status | Current linkage state |
| Registration date | Date central linkage was established |
| Adapter identity | Approved adapter responsible for resolution |
| Historical relationship | Link to predecessor or successor references where applicable |
| Integrity metadata | Evidence that the reference resolves correctly |

These are logical architectural attributes, not approved database fields.

## 5.3 Reference Independence

A central reference shall not depend solely on:

- Record name.
- Display label.
- Database row number.
- Mutable URL.
- Current version number.
- Institution-specific identifier.
- A temporary external code.

The owning domain's permanent identity shall be used as the underlying domain record reference.

# 6. DOMAIN RECORD IDENTITY

## 6.1 Domain Ownership

The specialised catalogue remains responsible for assigning and preserving its own record identity.

The Governance Engine shall not independently invent a replacement identity for an existing domain record.

## 6.2 Identity Contract

The domain adapter shall be able to establish that a domain record identity:

1. Exists.
2. Belongs to the registered domain.
3. Has the expected record classification.
4. Is not an unrelated or substituted record.
5. Has a resolvable lifecycle state.
6. Can be resolved to the requested version where applicable.

## 6.3 Identity Migration

If a specialised catalogue changes its internal storage implementation, the permanent domain record identity shall remain resolvable.

A storage migration shall not silently invalidate central governance references.

Where identity transformation is unavoidable, a controlled, audited identity migration shall preserve the old and new identities and their historical relationship.

# 7. CONTROLLED DOMAIN ADAPTER ARCHITECTURE

## 7.1 Purpose

The Domain Adapter is the authorised integration boundary between the Governance Engine and a specialised catalogue.

It translates central governance operations into domain-specific operations.

## 7.2 Adapter Responsibilities

Each adapter shall support the applicable capabilities:

- Resolve domain record identity.
- Resolve central governed reference.
- Verify domain ownership.
- Validate record existence.
- Validate record classification.
- Resolve exact domain-owned version.
- Validate proposed changes.
- Retrieve relevant domain context.
- Assess domain-specific dependencies.
- Execute authorised publication.
- Retrieve historical published state.
- Report retirement and supersession.
- Return structured errors.
- Supply relevant audit context.

## 7.3 Adapter Trust Boundary

The adapter shall not be permitted to:

- Grant itself platform authority.
- Bypass central permission enforcement.
- Bypass mandatory policy evaluation.
- Approve its own governance proposal.
- Publish without central authorisation.
- Change central audit evidence.
- Substitute a different record without validation.

## 7.4 Adapter Contract

Every adapter shall have:

- Permanent adapter identity.
- Associated domain identity.
- Contract version.
- Supported capabilities.
- Authentication and trust requirements.
- Validation rules.
- Error definitions.
- Compatibility declaration.
- Lifecycle status.
- Audit integration requirements.

# 8. RECORD REGISTRATION AND LINKAGE

## 8.1 Registration Process

A specialised record becomes governed through a controlled registration process.

Logical sequence:

1. An authorised domain identifies a candidate record.
2. The domain adapter resolves the domain record identity.
3. The adapter verifies ownership and record classification.
4. The Governance Engine confirms that the domain is registered and active.
5. The reference service checks for an existing linkage.
6. A permanent governed reference is established.
7. The registration is audited.
8. The reference becomes available for permitted governance operations.

## 8.2 Duplicate Linkage Prevention

The architecture shall prevent the same domain-owned record from being registered repeatedly as unrelated governed identities.

If a matching linkage already exists, the service shall resolve the existing reference or initiate a controlled reconciliation process.

## 8.3 Registration Failure

Invalid domain ownership, unresolved identity, duplicate identity conflicts or adapter failures shall prevent normal registration.

Failures shall be attributable and traceable.

# 9. EXACT VERSION LINKAGE

## 9.1 Version Ownership

The specialised catalogue owns its version history.

The Governance Engine references exact versions but does not replace domain-owned versioning.

## 9.2 Version-Specific Reference

Every version-sensitive governance action shall identify:

- Governed record reference.
- Domain identity.
- Exact domain-owned version identity.
- Proposal or change identity.
- Applicable policy context.

## 9.3 Decision Binding

The following must bind to the exact version or proposed change:

- Review.
- Recommendation.
- Approval.
- Publication eligibility.
- Publication result.
- Supersession.

An approval for one version shall not automatically apply to another.

## 9.4 Version Resolution

The adapter shall confirm that the requested version exists and belongs to the referenced record.

The engine shall reject ambiguous, substituted or unresolved version references.

# 10. LINKAGE LIFECYCLE

A governed record reference shall support controlled lifecycle states.

| State | Meaning |
|---|---|
| PENDING_VALIDATION | Registration is being validated |
| ACTIVE | Reference is valid for authorised governance operations |
| RESTRICTED | Selected operations are blocked |
| SUSPENDED | Governance operations are suspended |
| SUPERSEDED | The record has been replaced by a successor |
| RETIRED | The record is no longer active |
| INVALIDATED | The linkage has been formally invalidated |
| UNDER_RECONCILIATION | A reference integrity issue is being resolved |

A reference lifecycle state shall not silently overwrite the specialised record's own lifecycle status.

The two states represent different responsibilities.

# 11. RECORD REPLACEMENT AND SUCCESSION

Where a record is replaced, the architecture shall preserve:

- Original governed reference.
- Original domain record identity.
- Successor governed reference.
- Replacement reason.
- Effective date.
- Relevant source evidence.
- Approval decision.
- Publication history.
- Audit events.

Replacement shall not erase the original identity.

The relationship between predecessor and successor shall be explicit and resolvable.

A replacement shall not automatically imply that every dependent record is migrated.

Dependent domains shall assess the change through controlled dependency and version coordination.

# 12. CROSS-DOMAIN REFERENCES

## 12.1 Purpose

The architecture shall support relationships between records owned by different registered domains.

For example:

- Curriculum records may reference geographic entities.
- Qualifications may reference curriculum standards.
- Regulatory records may reference official jurisdictions.
- Education classification records may reference geographic identities.

## 12.2 Dependency Identity

A cross-domain reference shall identify:

- Source domain.
- Source governed record reference.
- Source version where relevant.
- Target domain.
- Target governed record reference.
- Target version where relevant.
- Relationship type.
- Effective context.
- Provenance where required.

## 12.3 Dependency Validation

The engine shall verify that:

1. Both domains are recognised.
2. Both references resolve.
3. Referenced versions exist.
4. The relationship is permitted.
5. Applicable policies are satisfied.
6. The relationship does not create an invalid dependency.
7. Relevant audit evidence is preserved.

# 13. RECORD RESOLUTION AND DISCOVERY

The reference service shall support authorised resolution by:

- Governed record reference.
- Domain identity and domain record identity.
- Record classification.
- Exact version identity.
- Historical reference.
- Approved predecessor or successor relationship.

Search results shall distinguish current, historical, superseded, suspended and retired references.

Discovery shall not expose restricted catalogue data merely because a governed reference is visible.

# 14. REFERENCE INTEGRITY AND VALIDATION

The architecture shall maintain consistency between central references and specialised domain records.

Validation shall cover:

- Domain existence.
- Domain lifecycle status.
- Adapter compatibility.
- Record identity.
- Record classification.
- Version identity.
- Historical lineage.
- Duplicate registration.
- Reference status.
- Cross-domain dependency.
- Publication consistency.

Integrity checks shall be repeatable and auditable.

A broken reference shall not be silently redirected to a different record.

# 15. CONCURRENCY AND CHANGE CONTROL

Concurrent changes may affect the same record.

The architecture shall support:

- Exact version comparison.
- Stale reference detection.
- Optimistic concurrency or an equivalent control.
- Duplicate proposal detection.
- Conflict reporting.
- Reassessment after material change.
- Controlled retry and recovery.

A proposal shall not overwrite a newer authoritative version without reassessment.

# 16. SECURITY AND AUTHORISATION

The linkage architecture shall enforce:

- Authenticated actors.
- Registered domain ownership.
- Adapter trust validation.
- Protected reference registration.
- Context-aware permissions.
- Least privilege.
- Default deny.
- Separation of duties.
- Restricted historical access.
- Audit of sensitive resolution and modification operations.

Institutions may consume permitted catalogue references but shall not gain authority to modify central governed record identities.

# 17. PLATFORM AUDIT INTEGRATION

The following operations shall be auditable:

- Reference registration.
- Reference resolution failure.
- Duplicate linkage detection.
- Identity validation.
- Adapter registration or replacement.
- Version resolution.
- Reference restriction or suspension.
- Reference invalidation.
- Record replacement.
- Cross-domain linkage creation.
- Dependency validation.
- Integrity failure.
- Reconciliation and recovery.

Audit evidence shall preserve the relevant domain, record reference, actor, operation, outcome and transaction context.

# 18. FAILURE HANDLING AND RECOVERY

The architecture shall support controlled handling of:

- Missing domain records.
- Missing versions.
- Adapter unavailability.
- Identity conflicts.
- Duplicate registration.
- Stale versions.
- Invalid cross-domain references.
- Reference corruption.
- Inconsistent publication outcomes.

Recovery shall preserve historical references and audit evidence.

No failure shall justify silently substituting another record or deleting historical linkage.

# 19. ACCEPTANCE AND CONFORMANCE CRITERIA

The Governed Record Linkage Architecture is conformant when:

1. Every governed record has a permanent central reference.
2. Specialised domains retain ownership of their records.
3. Domain-owned identities remain stable.
4. References are independent of mutable display data.
5. Controlled adapters mediate domain interaction.
6. Exact versions are resolvable.
7. Reviews and approvals bind to exact versions.
8. Duplicate linkage is prevented.
9. Replacement preserves predecessor history.
10. Cross-domain references are explicit and validated.
11. Historical references remain resolvable.
12. Adapter changes preserve compatibility.
13. Broken references cannot be silently substituted.
14. Concurrency conflicts are detected.
15. Sensitive operations are authorised and audited.
16. Institutions cannot modify central governed identities.
17. Recovery preserves reference integrity and historical evidence.

# 20. IMPLEMENTATION BOUNDARY

This document establishes the approved Governed Record Linkage Architecture V1.0.

It does not authorise:

- Prisma schema changes.
- Database migrations.
- SQL execution.
- Database writes.
- Backend reference service implementation.
- Domain adapter implementation.
- Changes to specialised catalogue data.
- Bulk record registration.
- Production integration.
- Destructive operations.

Implementation requires separate explicit authorisation.

---

**END OF GOVERNED RECORD LINKAGE ARCHITECTURE V1.0**