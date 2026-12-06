
# EDUNEXA GOVERNANCE DOMAIN REGISTRY
## ARCHITECTURE SPECIFICATION V1.0

## DOCUMENT CONTROL

| Attribute | Value |
|---|---|
| Document ID | ENX-GOV-DOMAIN-REGISTRY-001 |
| Version | 1.0 |
| Status | Approved Architecture Baseline |
| Architecture Programme | EduNexa Global Governance Architecture |
| Approval Date | 2026-12-04 |
| Implementation Status | Not authorised |

---

# 1. PURPOSE

This document defines the architecture of the EduNexa Governance Domain Registry.

The registry is the central authoritative control layer through which specialised domains are formally identified, registered, assigned ownership, connected to the Shared Central Governance Engine and governed throughout their lifecycle.

It establishes a permanent and controlled foundation for the growth of EduNexa into a global education ecosystem.

The registry shall ensure that every central governance domain has an identifiable owner, defined responsibilities, approved integration capabilities and enforceable governance requirements.

# 2. APPROVED FOUNDATIONAL DECISIONS

The following five decisions are approved and binding.

| ID | Approved Decision |
|---|---|
| GDR-001 | Every governance domain has a permanent identity |
| GDR-002 | Domain registration and ownership are centrally controlled |
| GDR-003 | Domain-specific governance policies are supported |
| GDR-004 | Specialised catalogue storage remains separate |
| GDR-005 | Domain lifecycle integrates with Platform Audit |

These decisions shall be implemented without weakening the previously approved Shared Central Governance Engine architecture.

# 3. ARCHITECTURAL POSITION

## 3.1 Registry as a Central Control Layer

The Governance Domain Registry is a platform control capability.

It is not a generic catalogue data store.

It does not replace specialised catalogues or duplicate their records.

Its responsibility is to identify and control the domains that are authorised to participate in central governance.

## 3.2 Separation of Responsibilities

The architecture distinguishes three responsibilities:

**Governance Domain Registry**

Determines which domains are officially registered and authorised to participate.

**Shared Central Governance Engine**

Coordinates proposals, review, approval, publication, policies, version references and audit integration.

**Specialised Catalogue Domains**

Own and maintain their own domain-specific records, data structures, validation rules and version histories.

## 3.3 Architecture Diagram

```mermaid id="gdr7k2"
flowchart TB
    PLATFORM[EduNexa Platform Authority]

    REGISTRY[Governance Domain Registry]

    ENGINE[Shared Central Governance Engine]

    ADAPTER[Controlled Domain Adapter Framework]

    GEO[Geographic Catalogue]
    CURR[Curriculum Catalogue]
    FUTURE[Future Registered Domains]

    POLICY[Domain Policy Configuration]
    AUDIT[Platform Audit Stream]

    PLATFORM --> REGISTRY
    REGISTRY --> ENGINE
    REGISTRY --> ADAPTER

    ADAPTER <--> GEO
    ADAPTER <--> CURR
    ADAPTER <--> FUTURE

    REGISTRY --> POLICY
    REGISTRY --> AUDIT
    ENGINE --> AUDIT
```

# 4. PERMANENT DOMAIN IDENTITY

## 4.1 Identity Principle

Every registered governance domain shall receive a permanent, unique identity.

The identity shall remain stable throughout the domain's lifecycle.

Changes to the domain name, owner, adapter, policies or operational status shall not create a new domain identity unless an independently justified new domain is formally established.

## 4.2 Domain Identity Requirements

A domain identity shall be:

- Globally unique within EduNexa.
- Permanent.
- Non-reusable.
- Independent of display name.
- Independent of database position.
- Independent of adapter implementation.
- Historically resolvable.
- Referenced by governance records and audit evidence.

## 4.3 Domain Code

Each domain shall have a controlled unique domain code.

Examples:

- `GEOGRAPHIC`
- `CURRICULUM`

Domain codes shall not be reassigned to unrelated domains after retirement.

A display name may change while the permanent domain identity remains unchanged.

## 4.4 Identity Preservation

A domain's retirement, suspension, ownership transfer or adapter replacement shall not erase its historical identity.

Existing governance proposals, approvals, publications and audit events shall continue to reference the original domain identity.

# 5. DOMAIN REGISTRATION AND OWNERSHIP

## 5.1 Central Registration Authority

Only authorised EduNexa platform authority may approve registration of a central governance domain.

A specialised domain cannot independently declare itself a registered global governance domain.

Institution administrators cannot register a domain into the central platform authority structure.

## 5.2 Registration Requirements

A domain registration request shall identify:

1. Proposed domain name.
2. Proposed permanent domain code.
3. Domain purpose.
4. Domain classification.
5. Scope and boundaries.
6. Responsible domain owner.
7. Owning platform authority.
8. Specialised catalogue architecture.
9. Proposed adapter.
10. Governance capabilities.
11. Policy requirements.
12. Versioning approach.
13. Source and provenance requirements.
14. Security requirements.
15. Audit requirements.
16. Cross-domain dependencies.
17. Operational readiness evidence.

## 5.3 Domain Ownership

Every active domain shall have a clearly assigned responsible owner.

Ownership means responsibility for domain integrity, maintenance, policy compliance and operational stewardship.

Ownership does not grant unrestricted authority to bypass platform security or governance requirements.

## 5.4 Ownership Transfer

Ownership transfer shall require:

- Authorised initiation.
- Verification of the proposed owner.
- Impact assessment.
- Approval by the appropriate platform authority.
- Effective date.
- Audit record.
- Preservation of historical ownership.

A transfer shall not alter the permanent domain identity.

# 6. DOMAIN CLASSIFICATION

The registry shall support controlled domain classifications.

Initial logical classifications may include:

- Global reference catalogue.
- Education governance domain.
- Classification and taxonomy domain.
- Standards and qualifications domain.
- Regulatory reference domain.
- Shared platform reference domain.

Classification describes the domain's role; it does not independently grant permissions.

New classifications shall be controlled through platform governance.

# 7. DOMAIN CAPABILITIES AND CONTRACTS

## 7.1 Capability Declaration

Each domain shall declare the capabilities it supports.

Examples include:

- Record identity resolution.
- Record validation.
- Proposal creation.
- Domain-specific review.
- Version resolution.
- Source and provenance linkage.
- Publication execution.
- Historical retrieval.
- Dependency assessment.
- Retirement handling.

A declared capability shall not be treated as available until the relevant adapter and domain have passed conformance assessment.

## 7.2 Domain Integration Contract

A registered domain shall integrate with the Shared Central Governance Engine through its approved Domain Adapter.

The adapter shall define:

- Supported operations.
- Input and output contracts.
- Identity resolution rules.
- Version resolution rules.
- Validation requirements.
- Publication responsibilities.
- Error handling.
- Security context.
- Audit context.
- Compatibility version.

## 7.3 Adapter Independence

The permanent domain identity shall not depend on a particular adapter implementation.

An adapter may be replaced or upgraded through controlled registration and compatibility assessment.

Adapter replacement shall preserve existing domain references and historical governance decisions.

# 8. SPECIALISED CATALOGUE STORAGE SEPARATION

## 8.1 Ownership Principle

The registry shall not become a universal storage location for all catalogue records.

Each domain shall retain its specialised data architecture.

For example:

**Geographic Catalogue**

Retains GeographicEntity, GeographicName, GeographicCode, GeographicRelationship, boundary versions, geometry and education jurisdiction structures.

**Curriculum Catalogue**

Retains its specialised curriculum structures, version histories, reviews, approvals, institutional adoption and transition records.

Future domains shall retain their own specialised models.

## 8.2 Prohibited Architectural Patterns

The registry shall not:

- Merge every domain into one generic catalogue table.
- Duplicate specialised record content.
- Replace domain-owned version histories.
- Make the registry the owner of domain business rules.
- Allow domain storage to bypass central governance.
- Treat a registry entry as the catalogue record itself.

## 8.3 Stable Integration

The registry identifies the domain.

The Governed Record Reference Service identifies domain-owned records.

The Domain Adapter validates and resolves those records.

The Shared Governance Engine coordinates governance.

This separation is mandatory.

# 9. DOMAIN POLICY ASSOCIATION

## 9.1 Domain Policy Binding

Every active domain shall be associated with an approved governance policy configuration.

The policy configuration shall define domain-specific requirements without weakening mandatory platform safeguards.

## 9.2 Policy Coverage

Domain policy configuration may specify:

- Eligible proposal operations.
- Required source evidence.
- Review requirements.
- Reviewer qualifications.
- Approval levels.
- Separation-of-duties rules.
- Publication conditions.
- Versioning requirements.
- Cross-domain dependencies.
- Emergency exception restrictions.
- Retirement requirements.

## 9.3 Policy Version Binding

Governance decisions shall preserve the applicable policy version and evaluation context.

A material policy change shall be subject to impact assessment.

The registry shall identify the currently applicable domain policy configuration while preserving historical policy references.

# 10. DOMAIN LIFECYCLE

## 10.1 Lifecycle States

The canonical domain lifecycle shall include:

| State | Meaning |
|---|---|
| PROPOSED | Domain registration has been initiated |
| UNDER_ASSESSMENT | Architecture, ownership and readiness are being assessed |
| APPROVED | Registration has received formal approval |
| ACTIVE | Domain is authorised for approved governance operations |
| SUSPENDED | Selected or all domain operations are restricted |
| RETIRING | Controlled retirement is in progress |
| RETIRED | Domain is no longer active but historical identity is preserved |
| REJECTED | Registration request was rejected |

## 10.2 Lifecycle Diagram

```mermaid id="d8q4w5"
stateDiagram-v2
    [*] --> PROPOSED
    PROPOSED --> UNDER_ASSESSMENT
    UNDER_ASSESSMENT --> APPROVED
    UNDER_ASSESSMENT --> REJECTED
    APPROVED --> ACTIVE
    ACTIVE --> SUSPENDED
    SUSPENDED --> ACTIVE
    ACTIVE --> RETIRING
    SUSPENDED --> RETIRING
    RETIRING --> RETIRED
```

## 10.3 Suspension

Suspension may be necessary when:

- A serious integrity issue is detected.
- The domain adapter becomes unsafe.
- Ownership is disputed.
- Security requirements are not satisfied.
- A governance policy is breached.
- A critical operational failure occurs.

Suspension shall be scoped according to the risk.

Where necessary, the platform may block new proposals, approvals or publication while retaining read-only historical access.

Suspension shall be attributable and auditable.

## 10.4 Retirement

Retirement shall not mean deletion.

The process shall preserve:

- Domain identity.
- Historical records.
- Published versions.
- Governance proposals.
- Reviews.
- Approvals.
- Audit events.
- Provenance relationships.
- Cross-domain references.

A retired domain shall not be silently reactivated without an authorised lifecycle decision.

# 11. DOMAIN ACTIVATION READINESS

Before activation, the platform shall verify:

1. Permanent domain identity assigned.
2. Domain owner approved.
3. Specialised catalogue architecture assessed.
4. Adapter registered.
5. Adapter conformance established.
6. Governance policies configured.
7. Permission requirements approved.
8. Source and provenance requirements defined.
9. Versioning integration assessed.
10. Platform Audit integration verified.
11. Security boundaries validated.
12. Data integrity controls assessed.
13. Recovery responsibilities established.
14. Dependencies documented.
15. Operational ownership confirmed.

An incomplete domain shall not be activated for unrestricted central governance operations.

# 12. DOMAIN DEPENDENCIES

The registry shall support declared dependencies between governance domains.

A dependency shall identify:

- Originating domain.
- Dependent domain.
- Dependency type.
- Relevant record or version references where applicable.
- Effective relationship.
- Validation requirements.
- Dependency lifecycle.

Examples include:

- Curriculum structures depending on geographic jurisdiction references.
- Qualifications depending on curriculum or standards references.
- Regulatory catalogues depending on official geographic entities.

A dependency shall not transfer ownership of one domain's records to another.

# 13. DOMAIN COMPATIBILITY AND VERSIONING

The registry shall preserve compatibility information for:

- Domain contract versions.
- Adapter versions.
- Supported governance capabilities.
- Policy versions.
- Version-resolution capabilities.
- Event contracts.
- Dependency requirements.

An adapter update shall be assessed before it becomes active.

An incompatible adapter shall not silently alter the meaning of existing governed references.

Historical compatibility information shall remain available for audit and recovery.

# 14. DOMAIN REGISTRY SECURITY

The registry shall operate under protected platform authority.

Security requirements include:

- Default deny.
- Least privilege.
- Controlled registration.
- Restricted ownership transfer.
- Protected activation and suspension.
- Separate domain stewardship and platform authority.
- Context-aware backend authorisation.
- Audited privileged operations.
- Protection against unauthorised domain impersonation.

A domain shall not grant itself platform permissions.

An institution shall not obtain central domain ownership through its local administrative role.

# 15. PLATFORM AUDIT INTEGRATION

The following registry actions shall generate Platform Audit evidence:

- Registration request.
- Registration approval or rejection.
- Domain activation.
- Domain suspension.
- Domain reactivation.
- Ownership assignment.
- Ownership transfer.
- Adapter registration.
- Adapter replacement.
- Policy association.
- Capability declaration.
- Dependency changes.
- Retirement initiation.
- Final retirement.
- Emergency restrictions.
- Recovery and reinstatement.

Audit evidence shall preserve actor, action, domain identity, outcome, timestamp, reason and related transaction references.

# 16. REGISTRY DISCOVERY AND QUERY

The registry shall support authorised discovery of domains using:

- Permanent domain identity.
- Domain code.
- Official name.
- Classification.
- Owner.
- Lifecycle status.
- Supported capabilities.
- Policy association.
- Adapter compatibility.
- Declared dependencies.

Discovery shall not expose restricted domain configuration or privileged operational details to unauthorised actors.

# 17. INTEGRATION WITH THE SHARED GOVERNANCE ENGINE

The registry shall provide the authoritative domain context required by:

- Governed Record Reference Service.
- Governance Proposal Service.
- Review and Recommendation Service.
- Approval Service.
- Publication Enforcement Service.
- Version Coordination Service.
- Policy Evaluation Service.
- Protected Permission Catalogue.
- Source and Provenance Integration.
- Platform Audit.
- Governance Event Service.

Every governance operation shall be associated with a valid registered domain.

A domain's lifecycle status shall be evaluated before sensitive operations proceed.

# 18. ACCEPTANCE AND CONFORMANCE CRITERIA

The Governance Domain Registry is conformant when:

1. Every registered domain has a permanent identity.
2. Domain codes are unique and non-reusable.
3. Registration is centrally controlled.
4. Every active domain has an accountable owner.
5. Ownership transfers preserve historical accountability.
6. Domain policies are explicitly associated.
7. Specialised catalogue storage remains separate.
8. Domains integrate through controlled adapters.
9. Adapter changes undergo compatibility assessment.
10. Domain lifecycle transitions are controlled.
11. Suspension restricts unsafe operations.
12. Retirement preserves historical records.
13. Cross-domain dependencies are traceable.
14. Platform permissions cannot be granted by a domain itself.
15. Significant registry actions are recorded in Platform Audit.
16. Domain activation requires conformance evidence.
17. Historical governance decisions remain resolvable.

# 19. IMPLEMENTATION BOUNDARY

This document establishes the approved Governance Domain Registry Architecture V1.0.

It does not authorise:

- Prisma schema changes.
- Database migrations.
- SQL execution.
- Database writes.
- Backend registry implementation.
- Frontend domain administration screens.
- Adapter implementation.
- Domain registration in the live database.
- Changes to existing catalogue data.
- Destructive operations.

Implementation requires separate explicit authorisation.

---

**END OF GOVERNANCE DOMAIN REGISTRY ARCHITECTURE V1.0**