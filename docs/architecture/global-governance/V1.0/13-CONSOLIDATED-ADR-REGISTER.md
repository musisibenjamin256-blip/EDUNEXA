# EDUNEXA GLOBAL GOVERNANCE ARCHITECTURE
# CONSOLIDATED ARCHITECTURE DECISION REGISTER
## VERSION 1.0

## DOCUMENT CONTROL

| Attribute | Value |
|---|---|
| Document ID | ENX-GOV-ADR-REGISTER-001 |
| Version | 1.0 |
| Status | Approved Architecture Baseline |
| Programme | EduNexa Global Governance Architecture Programme |
| Approval Date | 2026-12-04 |
| Register Authority | EduNexa Platform Architecture Governance |
| Implementation Status | Not authorised |

---

# 1. PURPOSE

This document establishes the consolidated Architecture Decision Register (ADR) for EduNexa's Global Governance Architecture Programme.

It records the approved foundational decisions, their architectural consequences, their relationships and the constraints they impose on future design.

The register serves as the authoritative reference for:

- Preserving approved architecture decisions.
- Preventing contradictory specifications.
- Controlling future architecture changes.
- Maintaining compatibility across governance domains.
- Protecting the approved scope of V1.0.
- Supporting future implementation planning.
- Maintaining architectural accountability.
- Recording proposed changes and their approval status.

No future document or implementation proposal shall silently weaken, replace or contradict a decision recorded as approved in this register.

# 2. AUTHORITY AND STATUS

## 2.1 Programme Approval

The Master EduNexa Global Governance Architecture Programme was approved on 2026-12-04.

The approval authorises completion of the remaining architecture design milestones and documentation without requesting separate approval for every document.

It does not authorise implementation.

## 2.2 Decision Status Categories

| Status | Meaning |
|---|---|
| APPROVED | Formally accepted architecture decision |
| PROPOSED | Recommended but not formally accepted |
| UNDER REVIEW | Being evaluated |
| DEFERRED | Intentionally postponed |
| SUPERSEDED | Replaced by a formally approved decision |
| REJECTED | Explicitly not accepted |

Only decisions marked APPROVED form part of the binding architecture baseline.

## 2.3 Interpretation

This register consolidates decisions previously approved by the programme owner.

Its purpose is not to create new approvals by repetition.

Where a detailed specification elaborates an approved decision, the detailed specification and its decision record shall be read together.

# 3. MASTER ARCHITECTURE DECISION SUMMARY

The following decisions constitute the approved foundational architecture baseline.

| ADR | Decision | Status |
|---|---|---|
| ADR-001 | Shared Central Governance Engine | APPROVED |
| ADR-002 | Universal GeographicEntity Identity | APPROVED |
| ADR-003 | Separate Geographic Boundary and Geometry Architecture | APPROVED |
| ADR-004 | Boundary History Included in V1.0 | APPROVED |
| ADR-005 | Geographic Reference Policy | APPROVED |
| ADR-006 | Geographic Identity and Education Jurisdiction Separation | APPROVED |
| ADR-007 | ISO 3166 and UN M49 as Complementary Standards | APPROVED |
| ADR-008 | Central Protection of Official Geographic Records | APPROVED |
| ADR-009 | Central Protected Permission Catalogue | APPROVED |
| ADR-010 | Preserve Specialised Catalogue Domains | APPROVED |
| ADR-011 | Institution Adoption Boundary | APPROVED |
| ADR-012 | Preserve Existing Curriculum Governance Foundations | APPROVED |
| ADR-013 | Separate Platform Audit Stream and Shared Audit Service | APPROVED |
| ADR-014 | Central Governance Domain Registry | APPROVED |
| ADR-015 | Stable Governed Record References and Controlled Domain Adapters | APPROVED |
| ADR-016 | Separate Proposal, Review, Approval and Publication | APPROVED |
| ADR-017 | Stable Identity, Domain-Owned Versioning and Central Coordination | APPROVED |
| ADR-018 | Central Source Registry and Domain-Specific Provenance Links | APPROVED |
| ADR-019 | Central Policy Framework and Domain-Specific Configuration | APPROVED |
| ADR-020 | Central Permission Catalogue and Context-Aware Enforcement | APPROVED |
| ADR-021 | Defence-in-Depth Integrity and Verified Recovery | APPROVED |

# 4. DETAILED ARCHITECTURE DECISIONS

## ADR-001 — SHARED CENTRAL GOVERNANCE ENGINE

**Status:** APPROVED

**Decision**

EduNexa shall establish a reusable Shared Central Governance Engine serving multiple specialised global catalogue domains.

**Rationale**

Independent governance implementations would create inconsistent approval rules, duplicated infrastructure and fragmented accountability.

A shared engine provides common governance capabilities while allowing each specialised domain to retain its own data structures and business rules.

**Consequences**

- Shared governance lifecycle.
- Central policy evaluation.
- Controlled proposals and changes.
- Review and recommendation.
- Approval enforcement.
- Publication coordination.
- Version coordination.
- Source and provenance integration.
- Platform Audit integration.
- Domain-specific adapters.
- Reusable security and integrity controls.

**Constraints**

The Governance Engine shall not become a generic replacement for specialised catalogue storage.

**Reference:** `03-SHARED-GOVERNANCE-ENGINE.md`

---

## ADR-002 — UNIVERSAL GEOGRAPHICENTITY IDENTITY

**Status:** APPROVED

**Decision**

Every geographic entity shall have a permanent universal identity represented by the GeographicEntity foundation.

**Rationale**

Geographic names, administrative codes, political status and boundaries can change over time.

A permanent identity prevents those changes from creating duplicate or disconnected historical records.

**Consequences**

- Stable geographic identity.
- Separate names and aliases.
- Separate geographic codes.
- Historical status preservation.
- Explicit geographic relationships.
- Historical record resolution.
- Controlled geographic subdivision information.

**Constraints**

Names and codes shall not be treated as the permanent identity of a geographic entity.

**Reference:** `02-GEOGRAPHIC-CATALOGUE-SPECIFICATION.md`

---

## ADR-003 — SEPARATE GEOGRAPHIC BOUNDARY AND GEOMETRY ARCHITECTURE

**Status:** APPROVED

**Decision**

Geographic boundary-version metadata and geographic geometry storage shall be separate architectural components.

**Rationale**

Boundary history, metadata and spatial representation have different lifecycle, storage and performance requirements.

**Consequences**

- Boundary versions remain independently identifiable.
- Geometry may use appropriate spatial storage.
- Historical boundary metadata is preserved.
- Future PostGIS integration remains possible.
- Large geometry datasets may use external storage or references.
- Geometry formats and coordinate reference systems are explicitly represented.

**Constraints**

The architecture shall not require immediate PostGIS deployment.

**Reference:** `02-GEOGRAPHIC-CATALOGUE-SPECIFICATION.md`

---

## ADR-004 — BOUNDARY HISTORY INCLUDED IN V1.0

**Status:** APPROVED

**Decision**

Geographic boundary history is included in V1.0.

**Rationale**

Deferring boundary history would weaken historical geographic integrity and make it difficult to represent changes accurately.

**Consequences**

- Multiple boundary versions may exist for one geographic entity.
- Effective periods are preserved.
- Previous boundary versions remain historically traceable.
- Published boundary versions are immutable.
- Corrections create controlled new versions.
- Sources and change reasons remain associated with boundary history.

**Constraints**

Historical boundary information shall not be silently overwritten.

**Reference:** `02-GEOGRAPHIC-CATALOGUE-SPECIFICATION.md`

---

## ADR-005 — GEOGRAPHIC REFERENCE POLICY

**Status:** APPROVED

**Decision**

EduNexa shall adopt a neutral, inclusive and historically aware Geographic Reference Policy.

**Approved coverage**

1. Sovereign countries.
2. Territories and dependencies.
3. Special-status areas.
4. Disputed geographic areas.
5. Historical countries and geographic identities.
6. Multiple languages, names and aliases.
7. International geographic coding standards.
8. Central protection of official geographic records.

**Consequences**

Geographic representation shall preserve historical and administrative complexity without automatically asserting sovereignty or political recognition.

**Reference:** `01-GEOGRAPHIC-REFERENCE-POLICY.md`

---

## ADR-006 — GEOGRAPHIC IDENTITY AND EDUCATION JURISDICTION SEPARATION

**Status:** APPROVED

**Decision**

Geographic entities and education jurisdictions shall have separate identities and governance responsibilities.

**Rationale**

Education authorities do not necessarily correspond directly to geographic administrative boundaries.

**Consequences**

- GeographicEntity represents geographic identity.
- EducationJurisdiction represents education governance authority.
- A jurisdiction may cover multiple geographic entities.
- A geographic entity may be covered by multiple jurisdictions.
- Coverage is represented through explicit relationships.
- Jurisdiction lifecycle remains distinct from geographic lifecycle.

**Reference:** `02-GEOGRAPHIC-CATALOGUE-SPECIFICATION.md`

---

## ADR-007 — ISO 3166 AND UN M49 AS COMPLEMENTARY STANDARDS

**Status:** APPROVED

**Decision**

EduNexa shall use ISO 3166 and UN M49 as complementary geographic reference standards.

**Rationale**

The standards serve different classification and statistical purposes and shall not be treated as interchangeable.

**Consequences**

- Multiple codes may refer to one geographic entity.
- Codes retain their issuing standard.
- Historical and current codes remain traceable.
- Code validity periods are preserved.
- External standard changes do not destroy permanent internal identity.

**Reference:** `01-GEOGRAPHIC-REFERENCE-POLICY.md`

---

## ADR-008 — CENTRAL PROTECTION OF OFFICIAL GEOGRAPHIC RECORDS

**Status:** APPROVED

**Decision**

Official global geographic records shall be centrally governed and protected.

**Rationale**

Institutions consume geographic reference information but shall not independently redefine official global geographic identities.

**Consequences**

- Central ownership of official geographic records.
- Controlled change proposals.
- Review and approval.
- Governed publication.
- Historical preservation.
- Institution access through controlled consumption.
- Audit of material changes.

**Reference:** `01-GEOGRAPHIC-REFERENCE-POLICY.md`

---

## ADR-009 — CENTRAL PROTECTED PERMISSION CATALOGUE

**Status:** APPROVED

**Decision**

EduNexa shall maintain a central protected Permission Catalogue defining stable permission identities and their authorised meaning.

**Rationale**

Allowing institutions to invent arbitrary permission keys or redefine central permission meanings would weaken global security consistency.

**Consequences**

- Permanent permission keys.
- Central permission definitions.
- Controlled permission lifecycle.
- Institution role configuration from eligible central permissions.
- Protected platform permissions.
- Explicit permission dependencies and incompatibilities.

**Constraints**

Institutions cannot create platform authority or redefine centrally protected permissions.

**Reference:** `11-PERMISSION-CATALOGUE-ENFORCEMENT.md`

---

## ADR-010 — PRESERVE SPECIALISED CATALOGUE DOMAINS

**Status:** APPROVED

**Decision**

Specialised catalogue domains shall retain their own data structures, specialised records and domain-specific business rules.

**Rationale**

A generic central governance data model must not erase important domain-specific information.

**Consequences**

- Geographic Catalogue remains specialised.
- Curriculum Catalogue remains specialised.
- Domain-specific structures remain independently managed.
- Shared governance services coordinate decisions.
- Controlled adapters connect domains to the Governance Engine.

**Constraints**

The Governance Engine shall not become the owner of all specialised catalogue content.

**Reference:** `03-SHARED-GOVERNANCE-ENGINE.md`

---

## ADR-011 — INSTITUTION ADOPTION BOUNDARY

**Status:** APPROVED

**Decision**

Global catalogue publication and institution adoption shall remain separate processes.

**Rationale**

A globally published reference does not automatically mean that every institution has adopted or transitioned to it.

**Consequences**

- Global publication remains centrally governed.
- Institution adoption remains institution-scoped.
- Institution transitions may require local review.
- Institution-specific effective dates and transition states remain possible.
- Central governance does not silently overwrite local operational decisions.

**Reference:** `03-SHARED-GOVERNANCE-ENGINE.md`

---

## ADR-012 — PRESERVE EXISTING CURRICULUM GOVERNANCE FOUNDATIONS

**Status:** APPROVED

**Decision**

Existing curriculum governance structures shall be preserved and evaluated for compatibility with the shared governance architecture.

**Rationale**

Existing curriculum lifecycle and transition structures provide valuable capabilities and must not be discarded without a justified architecture decision.

**Relevant existing foundations**

- CurriculumVersion.
- CurriculumVersionChange.
- Review structures.
- Approval structures.
- InstitutionCurriculum.
- Transition structures.

**Consequences**

- Existing curriculum governance remains a specialised domain.
- Shared governance capabilities shall be reused where appropriate.
- Compatibility shall be evaluated before future implementation.
- Existing institution adoption and transition semantics shall be preserved.

**Reference:** `14-FINAL-CONFORMANCE-REVIEW.md`

---

## ADR-013 — SEPARATE PLATFORM AUDIT STREAM AND SHARED AUDIT SERVICE

**Status:** APPROVED

**Decision**

EduNexa shall maintain a separate Platform Audit Stream supported by a reusable Shared Audit Service.

**Rationale**

Global platform governance actions require a distinct audit boundary from institution operational activity.

**Consequences**

- Platform audit records remain separate.
- Institution AuditLog remains institution-scoped.
- Existing institution AuditLog shall remain unchanged.
- Shared audit capabilities support both appropriate contexts without merging authority boundaries.
- Global governance actions remain attributable and traceable.
- Audit history shall be protected and preserved.

**Critical constraint**

The existing institution-scoped AuditLog and its required institutionId shall not be weakened or casually modified to accommodate platform audit.

**Reference:** `04-PLATFORM-AUDIT-ARCHITECTURE.md`

---

## ADR-014 — CENTRAL GOVERNANCE DOMAIN REGISTRY

**Status:** APPROVED

**Decision**

EduNexa shall establish a central Governance Domain Registry with permanent domain identities, central registration and ownership, domain-specific governance policies and registry lifecycle integration.

**Five approved foundations**

1. Permanent domain identity.
2. Central registration and ownership.
3. Domain-specific governance policies.
4. Specialised catalogue storage remains separate.
5. Registry lifecycle and Platform Audit integration.

**Consequences**

- Every governed domain has a stable identity.
- Domain registration is centrally controlled.
- Domain ownership and authority are explicit.
- Domain activation requires defined readiness.
- Domain retirement preserves history.
- Domains cannot bypass the Governance Engine.

**Reference:** `05-GOVERNANCE-DOMAIN-REGISTRY.md`

---

## ADR-015 — STABLE GOVERNED RECORD REFERENCES AND CONTROLLED DOMAIN ADAPTERS

**Status:** APPROVED

**Decision**

EduNexa shall adopt Option C: Stable Governed Record References + Controlled Domain Adapters.

**Rationale**

The Governance Engine needs reliable access to specialised records without owning or duplicating their content.

**Consequences**

- Permanent governed record references.
- Exact record and version identification.
- Domain-specific record ownership.
- Controlled identity resolution.
- Domain adapter validation.
- Historical reference preservation.
- Governed coordination of specialised record changes.

**Constraints**

Domain adapters shall not become uncontrolled alternative governance pathways.

**Reference:** `06-GOVERNED-RECORD-LINKAGE.md`

---

## ADR-016 — SEPARATE PROPOSAL, REVIEW, APPROVAL AND PUBLICATION

**Status:** APPROVED

**Decision**

Proposal, review, recommendation, approval and publication shall be separate controlled governance stages.

**Eight approved principles**

1. Separate proposal, review, approval and publication.
2. Strict separation of duties.
3. Domain-specific policies under mandatory central safeguards.
4. Approval bound to the exact record and version.
5. Mandatory publication eligibility checks.
6. Controlled Domain Adapter publication.
7. Immutable published versions and historical preservation.
8. Restricted and independently auditable emergency pathway.

**Consequences**

- No automatic publication from submission.
- No approval without required review.
- No publication without valid approval.
- Exact-version validation.
- Publisher authority verification.
- Mandatory provenance and integrity checks.
- Controlled emergency exceptions.

**Reference:** `07-PUBLICATION-APPROVAL-ENFORCEMENT.md`

---

## ADR-017 — STABLE IDENTITY, DOMAIN-OWNED VERSIONING AND CENTRAL COORDINATION

**Status:** APPROVED

**Decision**

EduNexa shall adopt Stable Identity + Domain-Owned Versioning + Central Governance Coordination.

**Rationale**

Specialised domains have different version structures and lifecycle requirements.

**Consequences**

- Stable record identity.
- Domain-owned version history.
- Exact-version governance references.
- Approval-to-version binding.
- Controlled publication and supersession.
- Historical lineage.
- Cross-domain version relationships.
- Platform Audit integration.

**Constraints**

The Governance Engine coordinates version governance but does not replace specialised domain version ownership.

**Reference:** `08-VERSIONING-INTEGRATION.md`

---

## ADR-018 — CENTRAL SOURCE REGISTRY AND DOMAIN-SPECIFIC PROVENANCE LINKS

**Status:** APPROVED

**Decision**

EduNexa shall establish a Central Source Registry with Domain-Specific Provenance Links.

**Nine approved foundations**

1. Central Source Registry with permanent source identities.
2. Source versions remain traceable.
3. Sources are classified by authority and type.
4. Verification is distinct from catalogue approval.
5. Domain-specific provenance relationships remain specialised.
6. Evidence links identify exact source and catalogue versions.
7. Conflicting and superseded sources are preserved.
8. Source lifecycle integrates with Governance Engine and Platform Audit.
9. Historical provenance is preserved subject to legal restrictions.

**Consequences**

- Stable source identities.
- Explicit source classification.
- Verification lifecycle.
- Exact source-version relationships.
- Evidence purpose and rationale.
- Conflict and supersession tracking.
- Domain-specific provenance.

**Reference:** `09-SOURCE-REGISTRY-PROVENANCE.md`

---

## ADR-019 — CENTRAL POLICY FRAMEWORK AND DOMAIN-SPECIFIC CONFIGURATION

**Status:** APPROVED

**Decision**

EduNexa shall adopt a Central Policy Framework + Domain-Specific Policy Configuration architecture.

**Consequences**

- Mandatory central safeguards.
- Domain-specific policies.
- Permanent policy identity.
- Policy versioning.
- Controlled inheritance and precedence.
- Central Policy Evaluation Service.
- Action-specific governance rules.
- Effective dates.
- Policy impact analysis.
- Emergency exceptions.
- Cross-domain policy dependencies.
- Platform Audit integration.

**Approved policy precedence**

Mandatory platform safeguards take precedence over global governance policies, which take precedence over domain policies. Permitted stricter extensions may be applied where authorised.

**Approved evaluation outcomes**

- ALLOWED.
- ALLOWED_WITH_ADDITIONAL_REQUIREMENTS.
- BLOCKED.
- REQUIRES_REVIEW.
- REQUIRES_HIGHER_APPROVAL.
- POLICY_CONFLICT.
- INSUFFICIENT_CONTEXT.

**Reference:** `10-GOVERNANCE-POLICY-CONFIGURATION.md`

---

## ADR-020 — CENTRAL PERMISSION CATALOGUE AND CONTEXT-AWARE ENFORCEMENT

**Status:** APPROVED

**Decision**

EduNexa shall adopt Central Protected Permission Catalogue + Separate Platform and Institution Authority + Context-Aware Permission Enforcement.

**Consequences**

- Stable central permission keys.
- Separate platform and institution authority.
- Institution roles use eligible central permissions.
- No institution-created platform permissions.
- Roles remain permission collections.
- Backend context-aware enforcement.
- Scope verification.
- Separation of duties.
- Permission dependencies and incompatibilities.
- Default-deny security.
- Platform Audit integration.

**Reference:** `11-PERMISSION-CATALOGUE-ENFORCEMENT.md`

---

## ADR-021 — DEFENCE-IN-DEPTH INTEGRITY AND VERIFIED RECOVERY

**Status:** APPROVED

**Decision**

EduNexa shall adopt Defence-in-Depth Integrity Controls + Controlled Transaction Processing + Immutable Historical Records + Verified Recovery.

**Consequences**

- Stable identities and referential integrity.
- Validated lifecycle transitions.
- Immutable published history.
- Controlled transaction processing.
- Reliable audit delivery.
- Concurrency control.
- Idempotent operations.
- Cross-domain integrity.
- Failure isolation.
- Protected backups.
- Verified recovery.
- Reconciliation and monitoring.

**Constraints**

Recovery shall not silently erase valid historical governance decisions or audit evidence.

**Reference:** `12-DATA-INTEGRITY-AND-RECOVERY.md`

# 5. CONSOLIDATED ARCHITECTURE INVARIANTS

The following principles apply across all approved governance domains and specifications.

## 5.1 Identity Invariants

1. Permanent identities shall be stable.
2. Names and codes are not substitutes for permanent identities.
3. Historical records remain traceable.
4. Identity replacement requires controlled lineage.
5. Domain ownership remains explicit.

## 5.2 Governance Invariants

1. Governed changes follow controlled lifecycle transitions.
2. Review, approval and publication are distinct.
3. Separation of duties is enforced.
4. Approval is bound to the exact version.
5. Publication requires validated eligibility.
6. Emergency pathways remain restricted and auditable.

## 5.3 Versioning Invariants

1. Specialised domains own their version histories.
2. The Governance Engine coordinates governance.
3. Published versions remain immutable.
4. Corrections create traceable successor versions.
5. Historical lineage is preserved.
6. Cross-domain version dependencies are explicit.

## 5.4 Security Invariants

1. Platform authority is separate from institution authority.
2. Central permission definitions are protected.
3. Institution roles use only eligible permission keys.
4. Backend authorisation is mandatory.
5. Resource scope is independently verified.
6. Default deny applies.
7. Policy and permission evaluation remain distinct.

## 5.5 Audit Invariants

1. Platform and institution audit streams remain separate.
2. Platform governance actions are attributable.
3. Audit history is protected.
4. Audit delivery is reliable.
5. Historical evidence is preserved.
6. Recovery must account for audit consistency.

## 5.6 Provenance Invariants

1. Sources have stable identities.
2. Source versions remain traceable.
3. Evidence links identify exact versions.
4. Verification is distinct from approval.
5. Conflicting sources are preserved.
6. Legal and licensing restrictions are respected.

## 5.7 Data Integrity Invariants

1. Referential integrity is maintained.
2. Lifecycle transitions are validated.
3. Critical operations are controlled transactionally.
4. Concurrency conflicts are detected.
5. Retries are safe.
6. Failures are recoverable.
7. Recovery is verified.

# 6. ARCHITECTURE DEPENDENCY REGISTER

The following relationships define the major architectural dependencies.

| Component | Depends on | Enables |
|---|---|---|
| Geographic Catalogue | Geographic Reference Policy, Governance Engine | Geographic reference services |
| Governance Engine | Domain Registry, Security, Policy, Audit | Reusable governance |
| Domain Registry | Central governance and audit | Controlled domain registration |
| Governed Record Linkage | Domain adapters and stable identities | Safe specialised record governance |
| Publication Enforcement | Review, approval, versioning, policy, permissions | Controlled publication |
| Version Coordination | Domain-owned version histories | Historical and exact-version governance |
| Source Registry | Governance and audit | Provenance and evidence |
| Policy Configuration | Central security and permission controls | Consistent policy evaluation |
| Permission Catalogue | Platform security authority | Controlled authorisation |
| Platform Audit | Identity, governance and reliable event delivery | Accountability |
| Integrity and Recovery | All critical services | Operational resilience |

# 7. DOCUMENT BASELINE REGISTER

The following documents form the V1.0 documentation package.

| No. | Document | File |
|---|---|---|
| 00 | Master Architecture | `00-MASTER-ARCHITECTURE.md` |
| 01 | Geographic Reference Policy | `01-GEOGRAPHIC-REFERENCE-POLICY.md` |
| 02 | Geographic Catalogue Specification | `02-GEOGRAPHIC-CATALOGUE-SPECIFICATION.md` |
| 03 | Shared Governance Engine | `03-SHARED-GOVERNANCE-ENGINE.md` |
| 04 | Platform Audit Architecture | `04-PLATFORM-AUDIT-ARCHITECTURE.md` |
| 05 | Governance Domain Registry | `05-GOVERNANCE-DOMAIN-REGISTRY.md` |
| 06 | Governed Record Linkage | `06-GOVERNED-RECORD-LINKAGE.md` |
| 07 | Publication and Approval Enforcement | `07-PUBLICATION-APPROVAL-ENFORCEMENT.md` |
| 08 | Versioning Integration | `08-VERSIONING-INTEGRATION.md` |
| 09 | Source Registry and Provenance | `09-SOURCE-REGISTRY-PROVENANCE.md` |
| 10 | Governance Policy Configuration | `10-GOVERNANCE-POLICY-CONFIGURATION.md` |
| 11 | Permission Catalogue and Enforcement | `11-PERMISSION-CATALOGUE-ENFORCEMENT.md` |
| 12 | Data Integrity and Recovery | `12-DATA-INTEGRITY-AND-RECOVERY.md` |
| 13 | Consolidated ADR Register | `13-CONSOLIDATED-ADR-REGISTER.md` |
| 14 | Final Conformance Review | `14-FINAL-CONFORMANCE-REVIEW.md` |

# 8. UNRESOLVED IMPLEMENTATION AND DETAILED DESIGN MATTERS

The approved architecture baseline does not imply that every implementation detail has been selected.

The following matters require appropriate future technical design and validation:

1. Platform Audit implementation and storage architecture.
2. Governance Domain Registry implementation.
3. Governed Record Adapter contracts and integration.
4. Transactional publication coordination.
5. Versioning integration with each specialised domain.
6. Source Registry implementation and evidence storage.
7. Policy evaluation implementation.
8. Permission catalogue implementation.
9. Fine-grained backend authorisation integration.
10. Reliable event delivery and reconciliation.
11. Operational backup and recovery procedures.
12. Capacity, performance and availability objectives.
13. Migration and compatibility planning.
14. Implementation sequencing and release strategy.
15. Automated conformance and security testing.

These are implementation planning matters, not permission to modify the existing application or database.

# 9. CHANGE CONTROL

## 9.1 No Silent Architecture Changes

An approved architecture decision shall not be removed, weakened or replaced without a controlled decision process.

## 9.2 Change Proposal

A proposed change shall identify:

- Existing decision.
- Reason for change.
- Proposed alternative.
- Affected documents.
- Affected domains.
- Security implications.
- Data integrity implications.
- Compatibility implications.
- Migration or transition implications.
- Risks and mitigations.
- Required approvals.

## 9.3 Impact Assessment

Every material change shall be assessed against:

- Master Architecture.
- Geographic Catalogue.
- Governance Engine.
- Platform Audit.
- Domain Registry.
- Record Linkage.
- Publication Enforcement.
- Versioning.
- Source Registry.
- Policy Configuration.
- Permission Enforcement.
- Integrity and Recovery.
- Institution adoption boundaries.
- Existing curriculum governance.

## 9.4 Decision Outcomes

A proposed change may be:

- Approved.
- Approved with conditions.
- Rejected.
- Deferred.
- Returned for further design.

## 9.5 Supersession

A superseded decision shall remain in the historical register with its replacement decision clearly identified.

The register shall not erase prior decision history.

# 10. IMPLEMENTATION AUTHORISATION BOUNDARY

The Master Programme approval and the decisions recorded here authorise architecture design and documentation only.

They do not authorise:

- Prisma schema changes.
- Database migrations.
- SQL execution.
- Database writes.
- Backend implementation.
- Frontend implementation.
- Permission or role restructuring.
- Audit implementation.
- Governance service implementation.
- Data transformation.
- Production deployment.
- Destructive operations.

Any implementation phase requires separate explicit authorisation.

# 11. ARCHITECTURE BASELINE PROTECTION

This register shall be maintained as part of the EduNexa architecture baseline.

Future architecture work shall:

1. Consult this register.
2. Preserve approved decisions.
3. Identify conflicts explicitly.
4. Assess cross-document compatibility.
5. Record new decisions formally.
6. Maintain historical decision traceability.
7. Distinguish design approval from implementation authorisation.

The register shall be updated when a decision is formally changed, superseded or newly approved.

# 12. FINAL BASELINE STATEMENT

The EduNexa Global Governance Architecture V1.0 establishes a unified, reusable and centrally governed architecture for global reference catalogues and specialised governance domains.

It preserves specialised catalogue ownership while providing shared governance, security, policy, versioning, provenance, audit and integrity capabilities.

The approved architecture is designed to support future global expansion without sacrificing historical accuracy, institutional boundaries, security, accountability or data integrity.

The architecture baseline is approved for documentation and further controlled design.

Implementation remains unauthorised.

---

**END OF CONSOLIDATED ARCHITECTURE DECISION REGISTER V1.0**