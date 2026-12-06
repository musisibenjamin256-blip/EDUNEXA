# EDUNEXA
# ARCHITECTURE BLUEPRINT AND DEVELOPMENT CONSTITUTION

**Document ID:** ENX-ARCH-CONST-001
**Version:** 1.0
**Status:** Formally Ratified
**Classification:** Platform-wide architecture and engineering standard
**Applies to:** All EduNexa platform capabilities, domains, modules, services, applications and integrations
**Document owner:** EduNexa Platform Architecture Authority
**Approval boundary:** Architecture and documentation only; implementation requires separate authorisation.

## Formal ratification record

- **Ratification date:** 5 December 2026
- **Document:** ENX-ARCH-CONST-001, Version 1.0
- **Ratification status:** Formally approved and ratified.
- **Authority:** Governing platform-wide architecture and engineering standard for EduNexa.
- **Approval boundary:** Architecture and documentation governance only. This ratification does not authorise software implementation, database changes, migrations, SQL execution or deployment.

---
# DOCUMENT CONTROL

## Purpose

This Constitution establishes the enduring engineering rules governing the design, evolution and implementation of EduNexa. It defines how architectural decisions are made, how platform capabilities are structured, how technology is selected, how quality and security are assured, and how implementation is authorised.

It is intended to prevent fragmented development, duplicated capabilities, inconsistent data models, insecure integrations, undocumented technical decisions and uncontrolled changes.

## Authority

This document is the platform-wide engineering constitution. All new EduNexa architecture and development work must conform to it.

Domain-specific architecture documents may establish more detailed rules for their domains. Such documents must remain consistent with this Constitution and must not silently weaken its mandatory requirements.

Previously approved architecture decisions remain in force unless formally reviewed and superseded through the change-control process.

## Status and interpretation

The following classifications apply throughout this document:

- **MANDATORY:** A requirement that must be followed. A departure requires an approved exception or constitutional amendment.
- **RECOMMENDED:** The normal preferred approach. A departure requires a documented reason in the relevant design or ADR.
- **PROPOSED:** A standard or capability requiring further assessment and formal approval before it becomes binding.
- **EXISTING BASELINE:** A technology, structure or practice observed in the current project. Its existence does not automatically make it a permanent platform standard.
- **APPROVED DECISION:** A decision already formally accepted through the applicable architecture approval process.

Where a requirement uses the words "must", "must not", "required" or "prohibited", it is mandatory unless explicitly identified otherwise.

## Constitutional precedence

Where documents appear to conflict, apply this order:

1. Applicable legal, regulatory and contractual obligations.
2. This Constitution for platform-wide engineering requirements.
3. Approved platform-wide architecture decisions and standards.
4. Approved domain architecture specifications.
5. Domain technical specifications and service contracts.
6. Implementation plans and code-level conventions.

This order does not authorise silently rewriting an existing approved decision. A conflict must be recorded, assessed and resolved through formal change control. More restrictive domain controls may apply where they do not contradict higher-level authority.

---

# 1. CONSTITUTIONAL MANDATE AND SCOPE

## 1.1 Platform mandate

EduNexa is intended to become a complete, intelligent school operating system capable of supporting institutions across different jurisdictions and growing into a wider global education ecosystem.

The architecture must support institutional diversity without allowing individual school requirements to fragment the shared platform.

The platform must be designed for long-term evolution, secure institutional operation, reliable data management, integration, extensibility and maintainability.

## 1.2 Scope

This Constitution governs:

- Platform architecture and technical direction.
- Domain boundaries, ownership and dependencies.
- Shared platform services and reusable capabilities.
- Technology selection and lifecycle management.
- Database and data architecture.
- API and service contracts.
- Identity, access control, privacy and security.
- Event-driven communication and external integrations.
- Testing, quality assurance and continuous integration.
- Infrastructure, deployment and operational readiness.
- Technical documentation and architecture decision records.
- Change management, compliance and implementation approval.

It applies to web applications, backend services, background workers, APIs, data stores, integrations, automation, infrastructure and future client applications.

## 1.3 Explicit exclusions

This Constitution does not itself:

- Approve a particular module's functional requirements.
- Authorise database migrations or production data changes.
- Authorise deployment or infrastructure expenditure.
- Approve a new external provider or paid service.
- Authorise changes to existing approved architecture.
- Replace domain-specific technical specifications.
- Grant permission to bypass security, testing or approval controls.

Architecture approval and implementation approval are separate decisions.

## 1.4 Foundational outcomes

Every architectural initiative must demonstrate how it contributes to one or more of these outcomes:

1. Institutional reliability and operational continuity.
2. Consistent and trustworthy information.
3. Secure access and accountable actions.
4. Reusable capabilities across institutions and domains.
5. Adaptability to different educational and regulatory environments.
6. Sustainable development and maintenance.
7. Interoperability with approved external systems.
8. A coherent foundation for future intelligent capabilities.

---

# 2. FOUNDATIONAL ENGINEERING PRINCIPLES

The following seven principles are approved mandatory EduNexa engineering principles.

## 2.1 Architecture Decision Records

**MANDATORY**

Material architecture decisions must be documented as Architecture Decision Records (ADRs).

An ADR must identify:

- A unique identifier and title.
- The problem or decision context.
- Relevant constraints and assumptions.
- Options considered.
- The selected decision.
- Reasons for selection.
- Consequences, trade-offs and risks.
- Affected domains, services and documents.
- Decision owner, date and status.
- Supersession information where applicable.

Decisions must not be silently changed in code or documentation. Rejected and superseded decisions must remain traceable.

## 2.2 Reusable Platform Services

**MANDATORY**

Common capabilities must be evaluated for shared implementation rather than independently recreated by each domain.

Potential shared capabilities include identity, authorisation, audit, notifications, file management, configuration, workflow, reporting, search, integration management and observability.

A capability must only become a shared service where common ownership, consistent behaviour and reuse justify centralisation.

Shared services must not absorb specialised domain responsibilities merely to achieve superficial uniformity.

## 2.3 Domain-Driven Design

**MANDATORY**

EduNexa must use explicit domain boundaries and domain ownership.

Each domain must have:

- A defined business purpose and scope.
- A named domain owner or steward.
- Explicit responsibilities and exclusions.
- Owned business rules and authoritative data.
- Defined interfaces and dependencies.
- Documented lifecycle and integration contracts where relevant.

A domain must not directly modify another domain's private data or bypass its business rules.

Cross-domain interaction must occur through approved contracts, shared platform capabilities or explicitly governed integration mechanisms.

## 2.4 API-First Architecture

**MANDATORY**

System capabilities intended for consumption by other components must have defined service contracts before implementation.

API design must establish:

- Resource or operation identity.
- Request and response schemas.
- Authentication and authorisation requirements.
- Validation and error behaviour.
- Versioning and compatibility rules.
- Idempotency and concurrency requirements where relevant.
- Pagination, filtering and rate controls where applicable.
- Audit and observability requirements.

User interfaces must not become the only place where authoritative business rules exist.

## 2.5 Automated Testing and Continuous Integration

**MANDATORY**

Changes must be tested at appropriate levels before integration or release.

The engineering process must progressively establish automated checks for formatting or linting, static analysis where applicable, unit tests, integration tests, API contract tests, security checks, database compatibility and production builds.

Critical business rules, permissions, tenant boundaries, financial operations, approvals and data-integrity controls require explicit automated test coverage.

A successful local development run alone is not sufficient evidence of release readiness.

## 2.6 Infrastructure as Code and Automated Deployment

**MANDATORY architectural direction; implementation maturity may be phased.**

Infrastructure and deployment configuration must become reproducible, reviewable and version-controlled.

Manual production changes must not become undocumented permanent configuration.

Deployment processes must provide appropriate environment separation, secrets management, release traceability, rollback or recovery procedures and controlled approvals.

No infrastructure provider, hosting model or deployment product is permanently selected by this principle alone. Specific choices require technical assessment and ADR approval.

## 2.7 Event-Driven Architecture

**MANDATORY architectural direction where asynchronous communication is appropriate.**

Domains and services must use governed events where asynchronous notification, decoupling, integration or reliable propagation of business facts is appropriate.

Event contracts must define identity, producer, meaning, schema, version, security context and processing expectations.

Event consumers must account for duplicate delivery, retries, idempotency, failure handling and schema evolution.

Events must not be used to conceal unclear ownership or replace a transaction where an immediate authoritative result is required.

## 2.8 Combined application

The seven principles are complementary. No principle may be applied in isolation in a way that undermines another.

For example, a reusable service still requires domain ownership, API contracts, security controls, automated tests, documented decisions and operational accountability.

---

# 3. GLOBAL PLATFORM ARCHITECTURE

## 3.1 Architectural direction

EduNexa must be designed as a coherent platform with clearly separated domain capabilities and reusable platform services.

The architecture must permit capabilities to evolve independently where justified while preserving consistent identity, security, data ownership, integration and governance.

## 3.2 Logical architecture layers

The platform architecture should distinguish these logical concerns:

1. **Experience layer:** Web, mobile and other user-facing experiences.
2. **Application layer:** User journeys, application orchestration and presentation-specific coordination.
3. **API and interface layer:** Versioned contracts through which capabilities are accessed.
4. **Domain layer:** Authoritative business rules, workflows and domain-owned data.
5. **Shared platform services:** Common capabilities with centrally defined contracts and ownership.
6. **Integration layer:** External providers, partner systems, imports, exports and event exchange.
7. **Data and persistence layer:** Authoritative storage, history, search and analytical data.
8. **Infrastructure and operations layer:** Runtime, deployment, monitoring, backup and recovery.

These are logical boundaries. They do not require separate physical servers, repositories or independently deployed services.

## 3.3 Deployment topology

**RECOMMENDED:** Begin with the simplest deployment topology that preserves the required architectural boundaries, security and operational quality.

A modular monolith or separately deployed services may be appropriate depending on actual requirements.

Microservices must not be adopted merely as a sign of architectural maturity. A move to independently deployed services requires evidence of a meaningful need, operational capability, data ownership design, observability, failure management and an ADR.

## 3.4 Platform-wide invariants

The following invariants apply across EduNexa:

- Every authoritative business capability has an identifiable owner.
- Every authoritative record has a defined ownership boundary.
- Institutional data access is restricted to authorised institutional context.
- Platform-level authority and institution-level authority remain distinct.
- Security is enforced by trusted backend boundaries, not presentation controls alone.
- Material changes are traceable.
- Published or historically significant records retain appropriate history.
- Shared services have explicit contracts and accountable ownership.
- Integrations cannot silently bypass domain rules.
- Recovery and integrity are architectural requirements, not optional operational extras.

## 3.5 Multi-institution architecture

The platform must support multiple institutions without treating one institution's configuration, users or records as universally authoritative.

Institution, campus, membership and access concepts must be modelled according to approved platform and domain designs.

Every data access path must establish the relevant institution and, where applicable, campus context.

Tenant isolation must be enforced in the backend and data-access layer. A client-supplied institution identifier must never be treated as sufficient proof of authority.

The platform must distinguish global platform configuration from institution-owned configuration and records.

## 3.6 Geographic and jurisdictional adaptability

EduNexa must support jurisdiction-aware configuration where required, including differences in education systems, currencies, time zones, languages, grading practices, privacy requirements and regulatory obligations.

Jurisdictional variation must be modelled explicitly rather than scattered as undocumented conditional logic throughout the application.

Approved global reference data and specialised catalogues must retain their defined ownership boundaries.

## 3.7 Architecture styles and evolution

The platform may evolve from a modular application toward independently deployed services where justified.

Such evolution must preserve domain contracts, stable identity, data ownership, security boundaries, auditability and backwards compatibility.

A change in deployment style does not automatically authorise a change in business ownership or data authority.

---

# 4. DOMAIN-DRIVEN DESIGN AND DOMAIN OWNERSHIP

## 4.1 Domain definition

A domain represents a distinct area of institutional or platform responsibility with its own business language, rules, lifecycle and authoritative information.

Domain boundaries must be based on business meaning and responsibility, not merely on screens, menus, database tables or development convenience.

## 4.2 Domain registration

Every recognised platform domain must be documented in a domain registry or equivalent architecture record.

The domain definition must identify:

- Permanent domain identity.
- Name and purpose.
- Scope and exclusions.
- Business owner and technical steward.
- Authoritative data responsibilities.
- Exposed interfaces.
- Dependencies and consumers.
- Security classification.
- Relevant lifecycle and governance requirements.

The approved Global Governance Domain Registry architecture remains authoritative for the governance-domain registration model.

## 4.3 Domain ownership

A domain owns its business rules and authoritative records.

Other domains may consume approved information but must not become alternative authorities for the same business facts without an explicit architecture decision.

Shared data access must not erase the source domain's responsibility for validation, lifecycle and change.

## 4.4 Domain boundaries

**MANDATORY**

- Domains must not write directly into another domain's private persistence structures.
- Cross-domain behaviour must use approved interfaces or governed coordination.
- Shared identifiers must have defined semantics and ownership.
- Domain-specific rules must remain with the domain that owns them.
- Cross-domain workflows must document consistency, failure and recovery behaviour.
- Circular dependencies must be avoided or explicitly resolved through architecture review.

## 4.5 Bounded contexts and shared language

Where a business term has different meanings in different domains, the architecture must document the distinction.

A shared term must not be forced into a universal model when the underlying business concepts differ.

Domain specifications must define important terms, states, actors and lifecycle transitions.

## 4.6 Domain change

A change affecting domain ownership, boundaries, authoritative data or cross-domain dependencies requires impact assessment and an ADR where material.

---

# 5. SHARED PLATFORM SERVICES

## 5.1 Purpose

Shared platform services provide common capabilities that multiple domains need to consume consistently.

Their purpose is to reduce duplication, strengthen control and improve maintainability without centralising unrelated business logic.

## 5.2 Candidate shared services

The platform may establish shared services for:

- Identity and authentication.
- Authorisation and permission evaluation.
- Institution and campus context.
- Platform audit and security event recording.
- Notifications and communication delivery.
- File and document management.
- Workflow orchestration.
- Configuration and feature management.
- Search and discovery.
- Reporting and analytics infrastructure.
- Integration and connector management.
- Event publication and consumption.
- Observability and operational monitoring.
- Reference data and governed catalogues.

This list identifies architectural capability areas. It does not assert that every capability is already implemented or that each must become a separate deployable service.

## 5.3 Shared service acceptance

Before creating a shared service, the design must establish:

1. The common problem being solved.
2. The domains that require the capability.
3. The shared responsibility and ownership model.
4. The service contract.
5. Security and tenant-context requirements.
6. Data ownership and persistence boundaries.
7. Availability and failure expectations.
8. Versioning and compatibility.
9. Operational and maintenance responsibility.
10. Why shared implementation is better than domain-local implementation.

## 5.4 Service responsibilities

A shared service must have one accountable owner.

Its contract must define supported operations, consumers, authority, failure behaviour and lifecycle.

A shared service must not become a general-purpose storage area for unrelated domain records.

## 5.5 Failure isolation

Shared-service failure must be assessed for its effect on dependent domains.

Where appropriate, the design must include timeouts, controlled retries, circuit-breaking or equivalent resilience, safe degradation, recovery and operational alerting.

Security-critical decisions must fail safely. A dependency failure must not silently grant access.

---

# 6. TECHNOLOGY STANDARDS AND LIFECYCLE

## 6.1 Technology selection principles

Technology must be selected according to business and engineering requirements, security, compatibility, support lifecycle, maintainability, skills, operational cost and integration needs.

Popularity or novelty alone is not sufficient justification.

## 6.2 Current project technology baseline

The following is the observed project baseline at the time this document was prepared. It is not, by itself, a declaration that each item is a permanently approved EduNexa standard.

| Area | Observed technology or version |
|---|---|
| Runtime | Node.js 26.13.1 |
| Package manager | npm 11.20.0 |
| Frontend | React 18.3.1 |
| Frontend build tool | Vite, lockfile resolution 6.4.6 |
| React Vite plugin | Lockfile resolution 4.7.0 |
| Backend framework | Express, lockfile resolution 4.22.3 |
| ORM and schema tooling | Prisma, server manifest range ^6.2.1; lockfile resolution 6.19.3 |
| Database | PostgreSQL |
| Validation | Zod, lockfile resolution 3.25.76 |
| Security middleware | Helmet, lockfile resolution 8.3.0 |
| Authentication library | jsonwebtoken, lockfile resolution 9.0.3 |
| UI charts | Recharts, declared range ^2.15.0 |
| Icons | lucide-react, declared range ^0.468.0 |
| Repository structure | npm workspaces with client and server |

The package manifests contain declared version ranges, while the package lockfile records resolved dependency versions. Both must be considered when assessing the actual baseline.

The lockfile must be treated as part of the reproducible dependency record. This Constitution does not approve arbitrary dependency updates.

## 6.3 Technology classification

Every technology decision must be classified as one of:

- Existing baseline.
- Approved platform standard.
- Approved domain-specific technology.
- Proposed technology under evaluation.
- Deprecated or prohibited technology.

The technology register must record the version or supported range, purpose, owner, approval status, security considerations and replacement or review conditions.

## 6.4 Technology approval

A material technology selection or change must assess:

- Functional suitability.
- Security and vulnerability exposure.
- Maintenance and support lifecycle.
- Compatibility with the current platform.
- Data migration and interoperability implications.
- Performance and scalability.
- Operational complexity.
- Licensing and total cost.
- Team capability and maintainability.
- Exit strategy and vendor dependence.

Material changes require an ADR.

## 6.5 Dependency management

**MANDATORY**

- Dependencies must be declared and managed through approved package manifests.
- The lockfile must be maintained and reviewed with dependency changes.
- Unnecessary, abandoned or duplicated dependencies must be avoided.
- Security advisories must be assessed and remediated according to risk.
- Major upgrades require compatibility assessment and appropriate regression testing.
- Secrets, credentials and private tokens must never be committed to source control.
- Unreviewed production dependency changes are prohibited.

## 6.6 Version policy

No framework, runtime, database, library or infrastructure version is permanent merely because it is currently used.

Version support must be reviewed periodically and when security, compatibility or vendor lifecycle conditions change.

A version change must have a documented impact assessment and an appropriate validation plan.

## 6.7 Technology neutrality

The Constitution defines engineering requirements, not an obligation to use a particular vendor or deployment provider.

Specific technology choices remain subject to ADRs and approval.

---

# 7. DATABASE AND DATA ARCHITECTURE STANDARDS

## 7.1 Data ownership

Every authoritative data set must have an identifiable owning domain or platform service.

The owning capability is responsible for the meaning, validation, lifecycle, access rules, retention and integrity of its data.

## 7.2 Data modelling

**MANDATORY**

Data models must reflect explicit business concepts and relationships.

Designs must define:

- Entity identity and key strategy.
- Ownership and institutional scope.
- Required and optional attributes.
- Referential integrity.
- Uniqueness and validation rules.
- Lifecycle and status transitions.
- Audit and historical requirements.
- Retention and deletion behaviour.
- Concurrency and transaction expectations.
- Sensitive-data classification.

## 7.3 Database integrity

Business-critical integrity must be enforced at appropriate trusted layers, including database constraints where suitable.

Application validation must not be treated as a substitute for database integrity.

Designs must consider unique constraints, foreign keys, transaction boundaries, concurrency, duplicate requests and partial failure.

## 7.4 Tenant isolation

Institutional records must have an explicit and consistently enforced tenant scope where applicable.

Queries, writes, background jobs, reports, exports and integrations must enforce authorised institutional context.

Tenant identifiers must be validated against authenticated authority and membership. They must not be trusted merely because they appear in a request.

Cross-tenant access must be denied by default and tested explicitly.

## 7.5 Data lifecycle and history

The design must distinguish between:

- Current authoritative state.
- Historical state.
- Published or approved records.
- Draft or provisional information.
- Audit evidence.
- Derived or analytical data.

Deletion, archival, correction and supersession must follow domain-specific rules.

Records with legal, financial, academic or governance significance may require retained history and controlled correction rather than destructive replacement.

## 7.6 Schema and migration governance

Database schema changes must be version-controlled, reviewed, tested and documented.

A migration must have:

- A clear purpose and owner.
- Impact assessment.
- Backup and recovery considerations.
- Compatibility analysis.
- Validation and test evidence.
- Deployment sequence.
- Failure and rollback or forward-recovery plan.
- Explicit implementation approval.

Destructive changes require elevated review and explicit authorisation.

No architecture or documentation approval alone authorises schema changes, migrations, SQL execution or database writes.

## 7.7 Data quality

Domains must define validation rules and data-quality expectations for their authoritative records.

Imports and integrations must validate data before acceptance and provide traceable rejection or correction behaviour.

## 7.8 Privacy and retention

Personal and sensitive information must be collected only for legitimate purposes and protected according to applicable legal and institutional obligations.

Retention, access, export, correction and deletion requirements must be defined by data category and jurisdiction.

---

# 8. API-FIRST DESIGN AND SERVICE CONTRACTS

## 8.1 Contract-first requirement

A service interface must be designed and reviewed before dependent implementation begins.

Contracts must be explicit, documented, testable and version-controlled.

## 8.2 API requirements

API specifications must define:

- Stable endpoint or operation identity.
- HTTP method or message semantics.
- Request and response schemas.
- Authentication and authorisation.
- Tenant and campus context.
- Validation and business-rule outcomes.
- Error codes and status semantics.
- Pagination and filtering where relevant.
- Idempotency for retry-sensitive operations.
- Rate limiting and abuse protection.
- Audit and observability.
- Version and compatibility policy.

## 8.3 API security

Every protected operation must enforce server-side authentication and authorisation.

The backend must validate object-level access, institution scope and permitted action. Hiding a user-interface control is not authorisation.

Sensitive operations require appropriate privilege, separation of duties and audit evidence.

## 8.4 Compatibility

Existing consumers must not be silently broken by contract changes.

Breaking changes require a new version or an explicitly approved migration strategy.

Deprecation must include notice, migration guidance, a defined support period where appropriate and a retirement decision.

## 8.5 Error behaviour

Errors must be consistent and safe.

Responses must not disclose credentials, internal secrets, stack traces or sensitive implementation details.

Clients must be able to distinguish validation failures, authentication failures, authorisation failures, missing resources, conflicts, rate limits and server failures.

## 8.6 Documentation and testing

API contracts must be maintained alongside their implementation and validated through appropriate automated contract and integration tests.

---

# 9. SECURITY, IDENTITY, PERMISSIONS AND PRIVACY

## 9.1 Security mandate

Security is a platform-wide architectural responsibility and must be incorporated from design through deployment and operation.

Security controls must not depend solely on user-interface behaviour or user honesty.

## 9.2 Identity and authentication

Identity must be managed through approved authentication mechanisms.

Authentication must establish a trustworthy principal and relevant session or token context.

Credential storage, password handling, token issuance, expiry, revocation and recovery must follow secure practices.

## 9.3 Authorisation

Authorisation must be evaluated on every protected operation.

The decision must consider the authenticated principal, assigned permissions, role or delegated authority, institution context, resource ownership and relevant policy conditions.

Roles alone must not become a substitute for resource-level and context-aware checks.

## 9.4 Authority separation

Platform authority and institution authority must remain distinct.

A platform administrator must not automatically be treated as an institution actor, and an institution administrator must not receive platform-wide authority by implication.

Privileged actions require explicit permission and appropriate audit.

## 9.5 Least privilege

Users, services, integrations and background workers must receive only the permissions needed for their responsibilities.

Default access must be restrictive. Privilege elevation must be controlled and traceable.

## 9.6 Separation of duties

High-impact operations may require distinct actors for initiation, review, approval and publication.

The design must identify where self-approval or conflicting responsibilities are prohibited.

## 9.7 Security controls

Designs must consider:

- Input validation and output encoding.
- Injection and request-forgery risks.
- Cross-site scripting and cross-origin controls.
- Secure session and token handling.
- Rate limiting and abuse protection.
- Secrets and key management.
- Encryption in transit and appropriate protection at rest.
- Secure file upload and download.
- Dependency and supply-chain security.
- Logging without exposing secrets or unnecessary personal data.
- Backup protection and recovery security.

## 9.8 Privacy

Personal data must be handled according to purpose limitation, minimisation, appropriate access, retention and applicable jurisdictional requirements.

Sensitive information must not be exposed through ordinary logs, analytics or error responses.

## 9.9 Threat assessment

Material architecture changes must consider relevant threats, trust boundaries, abuse cases and security mitigations.

Security-critical functionality requires explicit tests for unauthorised access, privilege escalation, tenant leakage and invalid state transitions.

## 9.10 Incident readiness

The platform must establish procedures for security incident reporting, containment, investigation, evidence preservation, recovery and required notifications.

---

# 10. EVENT-DRIVEN ARCHITECTURE AND INTEGRATION

## 10.1 Integration principles

All integrations must have explicit ownership, purpose, contract, security boundary and failure behaviour.

No external system may become an ungoverned authority over EduNexa records.

## 10.2 Integration categories

The architecture must distinguish:

- Synchronous API calls.
- Asynchronous domain events.
- Scheduled data exchange.
- Imports and exports.
- Webhooks and external callbacks.
- Human-operated administrative exchange.

The interaction pattern must be selected according to consistency, latency, reliability and operational requirements.

## 10.3 Event contracts

Every governed event must define:

- Stable event identity.
- Event name and meaning.
- Producer and owning domain.
- Schema and version.
- Occurrence time.
- Relevant correlation and causation identifiers.
- Tenant or institutional context where applicable.
- Security and sensitivity classification.
- Consumer expectations.

An event communicates a business fact or approved notification. It must not grant authority merely because a consumer receives it.

## 10.4 Reliability

Event processing must consider:

- Duplicate delivery.
- Idempotent consumers.
- Retry limits and backoff.
- Failed-message handling and quarantine.
- Replay and recovery.
- Ordering where required.
- Schema compatibility.
- Monitoring and alerting.

## 10.5 Transactional consistency

Where a business transaction changes authoritative state and must publish an event, the design must address the possibility that the state change succeeds while event publication fails.

Appropriate reliability patterns, such as a transactional outbox, may be selected through an ADR where needed.

Distributed workflows must define compensation, retry, timeout and reconciliation behaviour.

## 10.6 External integration governance

Each external integration must define:

- Business and technical owner.
- Data exchanged and purpose.
- Authentication and trust model.
- Data validation and mapping.
- Error and retry behaviour.
- Rate and usage limits.
- Privacy and jurisdictional considerations.
- Versioning and provider-change strategy.
- Monitoring and incident responsibility.
- Termination and data-return arrangements.

## 10.7 No uncontrolled coupling

A domain must not depend on another domain's private database structure, internal code or undocumented implementation detail.

---

# 11. TESTING, QUALITY ASSURANCE AND CONTINUOUS INTEGRATION

## 11.1 Quality mandate

Quality must be demonstrated through repeatable evidence, not assumed from successful manual interaction.

Every change must have a test strategy proportionate to its risk and impact.

## 11.2 Required testing levels

The engineering process must support:

1. Unit testing of business rules and isolated logic.
2. Integration testing of persistence and service interactions.
3. API and contract testing.
4. End-to-end testing of critical user journeys.
5. Security and authorisation testing.
6. Regression testing.
7. Performance and load testing where warranted.
8. Backup and recovery testing for critical systems.

## 11.3 Critical test areas

Tests must explicitly cover, where relevant:

- Institution and campus isolation.
- Authentication and permission enforcement.
- Platform versus institution authority.
- Data validation and integrity.
- Financial calculations and transactions.
- Academic records and result publication.
- Approval and publication lifecycle.
- Audit evidence.
- Duplicate requests and concurrency.
- Event delivery and failure recovery.
- External integration failures.
- Data export and retention controls.

## 11.4 Continuous integration

**MANDATORY architectural standard**

Changes should pass automated quality gates before being merged into protected branches or promoted to release environments.

The pipeline must progressively include dependency checks, static checks, automated tests, build validation and security checks appropriate to the project.

A failed mandatory gate must block normal promotion until corrected or handled through a formally approved exception.

## 11.5 Test data

Test data must be controlled and appropriately anonymised or synthetic where personal information is involved.

Production data must not be copied into development or testing environments without explicit approval and adequate safeguards.

## 11.6 Release evidence

A release must have traceable evidence of the tested version, relevant test results, known limitations, approvals and deployment outcome.

## 11.7 Defect handling

Critical security, data-integrity and tenant-isolation defects must be treated as release-blocking unless an authorised emergency process explicitly accepts a documented and time-bounded risk.

---

# 12. INFRASTRUCTURE, DEPLOYMENT, RELIABILITY AND OPERATIONS

## 12.1 Operational design

Architecture must account for the system's operation after deployment.

Every production capability must have an identified operational owner and appropriate support expectations.

## 12.2 Environment separation

Development, testing, staging and production environments must have clear boundaries.

Credentials, data and configuration must not be casually shared across environments.

Production access must be restricted and traceable.

## 12.3 Infrastructure as Code

Infrastructure definitions and deployment configuration should be version-controlled and reviewed.

Changes must be repeatable and traceable. Secrets must be supplied through approved secret-management mechanisms rather than embedded in code or configuration committed to source control.

## 12.4 Deployment controls

Deployment processes must define:

- Release identity and version.
- Approved change scope.
- Environment and configuration.
- Required pre-deployment checks.
- Database compatibility.
- Backup and recovery readiness.
- Rollback or forward-recovery strategy.
- Post-deployment validation.
- Responsible approver and operator.

## 12.5 Observability

Production services must provide appropriate:

- Structured logs.
- Metrics.
- Error reporting.
- Health checks.
- Distributed tracing or correlation where appropriate.
- Operational dashboards.
- Alerts and escalation procedures.

Logs and telemetry must be protected against unauthorised access and excessive personal-data collection.

## 12.6 Reliability and resilience

Designs must consider availability, capacity, timeout behaviour, dependency failure, recovery and graceful degradation.

Critical operations must not silently report success when the authoritative operation failed.

## 12.7 Backup and disaster recovery

Critical data and configuration must have documented backup and restoration procedures.

Recovery requirements must define appropriate recovery point and recovery time objectives according to business impact.

Backups must be protected, monitored and periodically tested through restoration exercises.

A backup that has never been verified through restoration must not be treated as proven recovery capability.

## 12.8 Performance and scalability

Performance requirements must be based on expected workloads and measured behaviour.

The architecture must avoid premature complexity while preserving a path to scale.

Capacity planning must consider institutions, users, records, files, integrations, background jobs and reporting workloads.

## 12.9 Operational change

Production changes, emergency fixes and configuration changes must be recorded and reviewed.

Emergency action must be followed by retrospective review, evidence preservation and any required corrective work.

---

# 13. DOCUMENTATION, ADRs AND CHANGE MANAGEMENT

## 13.1 Documentation mandate

Documentation is part of the platform's engineering record.

Material architecture, interfaces, data structures, operational procedures and implementation decisions must be documented in version control or an approved documentation repository.

Documentation must be maintained when the underlying approved design changes.

## 13.2 Required documentation set

Each material domain or capability must maintain, as appropriate:

- Domain charter and boundaries.
- Architecture overview and dependencies.
- Data ownership and logical data model.
- API and event contracts.
- Security and access-control model.
- Lifecycle and workflow definitions.
- Testing and acceptance requirements.
- Operational and recovery procedures.
- ADRs and decision history.
- Implementation and release records.

## 13.3 Architecture Decision Records

ADRs are mandatory for material decisions affecting platform direction, domain boundaries, shared services, data ownership, security, integration, deployment topology or technology selection.

ADRs must be immutable in decision history: later decisions supersede earlier ones rather than silently erasing them.

### 13.3.1 ADR identity, register continuity and supersession

All existing approved Architecture Decision Records must retain their original identifiers, titles, decision status, approval history and associated evidence.

The existing Global Governance Architecture ADR register, including ADR-001 through ADR-021, must be preserved without renumbering, duplication, deletion or silent alteration.

New ADRs must receive unique identifiers through the applicable controlled architecture decision register. An identifier must never be reused, even when a decision is rejected, superseded or withdrawn.

Where platform-wide and domain-specific ADR registers coexist, their ownership, identifier allocation and cross-referencing rules must be documented to prevent collisions and preserve traceability.

A later ADR may supersede an earlier decision only through an explicit reference to the decision being superseded, with the reason, approving authority and effective date recorded. The original ADR must remain part of the permanent decision history.

## 13.4 Change classification

Changes must be classified before approval:

- **Class A — Editorial:** Clarification or correction with no change to meaning or requirements.
- **Class B — Local technical:** Change contained within an approved domain that does not alter shared contracts or platform invariants.
- **Class C — Cross-domain:** Change affecting more than one domain, shared services, interfaces or data exchange.
- **Class D — Platform-critical:** Change affecting identity, security, tenant isolation, authoritative data, governance, deployment architecture or constitutional principles.

Higher-impact classes require broader review and stronger evidence.

## 13.5 Change proposal

A material change proposal must state:

- The current approved baseline.
- The problem or opportunity.
- Proposed change and alternatives.
- Affected documents, domains and services.
- Security, privacy and data impacts.
- Compatibility and migration impacts.
- Risks and mitigations.
- Testing and recovery approach.
- Required decisions and approvals.

## 13.6 No silent changes

No person or automated process may silently alter an approved architectural decision, contract or invariant.

Code changes must not be used to bypass architecture governance.

Documentation must reflect the actual approved design, not retrospectively legitimise an unauthorised implementation.

## 13.7 Exceptions

An exception must identify:

- The exact requirement being excepted.
- The reason compliance is not currently feasible.
- Scope and affected components.
- Risk assessment and compensating controls.
- Accountable owner.
- Expiry or review date.
- Remediation plan.
- Explicit approving authority.

Exceptions must be limited, recorded and periodically reviewed. Permanent exceptions require formal constitutional or architectural amendment where applicable.

## 13.8 Conflict resolution

Conflicts between domain documents, platform standards or existing approved ADRs must be recorded and resolved before affected implementation proceeds.

A newer document does not automatically supersede an older approved decision merely because it was written later.

## 13.9 Version control

Architecture documents must have a stable identity, version, status, owner and change history.

Material revisions require review and approval.

Superseded documents must remain discoverable and must be clearly marked as superseded rather than silently deleted.

---

# 14. IMPLEMENTATION APPROVAL GATES AND COMPLIANCE

## 14.1 Governing rule

No implementation begins merely because an idea, discussion, architecture outline or document exists.

Each initiative must pass the approval gates appropriate to its risk and scope.

Architecture approval does not grant permission to change code, data, infrastructure or production systems.

## 14.2 Gate 0 — Discovery and preservation

Before design begins:

- Identify the existing application and architecture baseline.
- Inspect relevant code, configuration and documentation.
- Identify existing data and integration dependencies.
- Preserve existing approved decisions.
- Identify constraints, risks and unknowns.
- Confirm the boundaries of the requested work.

No destructive operation is permitted during discovery.

## 14.3 Gate 1 — Domain and requirements approval

The initiative must have:

- A defined purpose and scope.
- Functional and non-functional requirements.
- Domain ownership.
- Actors and permission requirements.
- Institutional and jurisdictional context.
- Explicit exclusions and acceptance criteria.

## 14.4 Gate 2 — Architecture approval

The design must include the relevant:

- Domain boundaries and dependencies.
- Shared-service decisions.
- Logical architecture.
- Data ownership and model.
- API and event contracts.
- Security and privacy controls.
- Failure and recovery behaviour.
- ADRs and compatibility assessment.

Material architectural decisions must be approved before implementation planning is finalised.

## 14.5 Gate 3 — Technical and implementation plan approval

The implementation plan must define:

- Work breakdown and sequence.
- Files, components and services expected to change.
- Database and migration impact.
- Dependencies and package changes.
- Testing and quality gates.
- Backup and recovery needs.
- Deployment and release approach.
- Rollback or forward-recovery plan.
- Risks and responsible implementers.

## 14.6 Gate 4 — Explicit implementation authorisation

Implementation requires a separate, explicit authorisation identifying the approved scope.

The authorisation must make clear whether it permits:

- Source-code changes.
- Package or dependency changes.
- Database schema changes.
- Migrations or SQL execution.
- Database data changes.
- Infrastructure or deployment changes.
- External integrations or provider configuration.

An approval for one category must not be interpreted as approval for all other categories.

Destructive or production-impacting operations require specific authorisation and appropriate safeguards.

## 14.7 Gate 5 — Verification and acceptance

Before acceptance:

- Required automated tests must pass.
- Security and permission controls must be verified.
- Tenant isolation must be tested where applicable.
- Data integrity and migration results must be validated.
- API and event contracts must be checked.
- Documentation must be updated.
- Known defects and risks must be recorded.
- Acceptance criteria must be demonstrated.

## 14.8 Gate 6 — Release and operational readiness

Before production release:

- Release approval must be recorded.
- Deployment and configuration must be reviewed.
- Backup and recovery readiness must be verified.
- Monitoring and alerting must be operational.
- Operational ownership must be assigned.
- Release validation and recovery procedures must be available.

## 14.9 Gate 7 — Post-release review

After release, material initiatives must be reviewed for:

- Actual outcome against requirements.
- Defects and incidents.
- Performance and reliability.
- Security and data-integrity findings.
- Operational burden.
- Required architectural corrections.
- Documentation and ADR updates.

## 14.10 Compliance responsibility

Every initiative must identify the person or role responsible for demonstrating architectural compliance.

Reviewers must assess the relevant requirements and record findings.

A material non-conformance must be resolved or covered by an approved exception before the affected work proceeds.

## 14.11 Prohibited shortcuts

The following are prohibited:

- Treating a UI restriction as sufficient authorisation.
- Bypassing domain ownership through direct database writes.
- Deploying unreviewed schema changes.
- Committing secrets to source control.
- Silently breaking service contracts.
- Treating untested backups as verified recovery.
- Replacing approved architecture without change control.
- Treating architecture approval as implementation permission.
- Promoting a release with unresolved critical security or data-integrity failures without an explicitly authorised emergency decision.

---

# 15. ARCHITECTURE RESPONSIBILITIES AND DECISION AUTHORITY

## 15.1 Platform Architecture Authority

The Platform Architecture Authority is responsible for maintaining the platform-wide architecture baseline, reviewing material architectural changes, maintaining constitutional consistency and coordinating cross-domain decisions.

The authority must ensure that decisions are documented, conflicts are surfaced and exceptions are controlled.

## 15.2 Domain owners

Domain owners are responsible for:

- Domain scope and business rules.
- Authoritative data and lifecycle.
- Domain architecture and contracts.
- Domain-level security and quality requirements.
- Compatibility with shared platform standards.
- Documentation and operational readiness.

## 15.3 Technical stewards

Technical stewards support implementation quality, maintainability, security, testing and alignment with approved architecture.

They must raise material deviations rather than silently implementing them.

## 15.4 Security responsibility

Security responsibilities must be assigned for identity, permissions, sensitive data, infrastructure, integrations and incident response.

Security review must be independent enough to challenge unsafe assumptions for high-risk changes.

## 15.5 Approval records

Architecture, implementation, exception and release approvals must identify the approving authority, approved scope, date, conditions and associated evidence.

No approval may be inferred from silence.

---

# 16. ARCHITECTURAL RISK AND QUALITY PRINCIPLES

## 16.1 Platform-wide quality priorities

All EduNexa architecture, domain designs, shared services, integrations and operational decisions must explicitly consider and prioritise the following platform-wide quality attributes:

1. **Security:** Protect identities, institutional boundaries, data, services and platform authority against unauthorised access, misuse, compromise and disclosure.
2. **Consistency:** Preserve authoritative data integrity, coherent business rules, reliable state transitions and well-defined consistency guarantees across domains and services.
3. **Availability:** Design services and dependencies to meet their required availability levels, tolerate appropriate failures and minimise disruption to critical operations.
4. **Recoverability:** Ensure that data, services and critical operations can be restored following failures, corruption, security incidents or infrastructure disruption through documented and tested recovery arrangements.
5. **Sustainable operational cost:** Make technology and architecture decisions that remain economically and operationally sustainable as EduNexa grows, without undermining security, data integrity, availability or recoverability.

These priorities apply across the platform. Their relative requirements must be assessed according to business criticality, risk, regulatory obligations and operational context. Material trade-offs must be documented and approved through the applicable architecture decision and change-control processes.

Cost optimisation must not justify unacceptable security weaknesses, loss of authoritative data, or inadequate recovery capability.


All material initiatives must assess relevant risks, including:

- Unclear or overlapping domain ownership.
- Tenant data leakage.
- Privilege escalation.
- Uncontrolled dependency growth.
- Unnecessary service fragmentation.
- Hidden coupling.
- Data inconsistency and loss.
- Unreliable event processing.
- Breaking API changes.
- Inadequate test coverage.
- Unrecoverable deployment or migration.
- Provider lock-in.
- Regulatory or privacy non-compliance.
- Unmaintainable documentation or undocumented decisions.

Risk must be evaluated according to likelihood, impact, exposure and available controls.

Critical risks must be resolved or explicitly accepted by the appropriate authority before implementation or release.

The platform must favour clarity, traceability, maintainability, secure defaults and evidence-based engineering over unnecessary complexity.

---

# 17. CONSTITUTIONAL REVIEW AND AMENDMENT

## 17.1 Review cycle

This Constitution must be reviewed periodically and whenever a material change in platform direction, technology, regulation, security posture or operating model makes review necessary.

## 17.2 Amendment requirements

An amendment must include:

- Reason and intended outcome.
- Exact clauses affected.
- Compatibility with existing approved architecture.
- Impact on domains, services and implementation.
- Security, data and operational consequences.
- ADR references where required.
- Approval authority and effective version.

## 17.3 Versioning

- **Major version:** Changes to constitutional authority, mandatory principles, precedence or fundamental platform architecture.
- **Minor version:** New or materially revised requirements that preserve the Constitution's fundamental authority.
- **Patch version:** Editorial corrections and clarifications that do not change requirements.

Every approved amendment must preserve a traceable history.

## 17.4 Supersession

An amendment must explicitly identify any superseded clause, decision or document.

No amendment may silently invalidate a previously approved domain architecture.

## 17.5 Constitutional supremacy within engineering governance

All new EduNexa architecture and development work must be assessed against this Constitution.

A domain specification may add stricter controls but must not silently remove platform-wide protections.

Where a genuine conflict exists, affected implementation must pause until the conflict is formally resolved.

---

# 18. INITIAL PLATFORM BASELINE AND OPEN APPROVAL ITEMS

## 18.1 Existing baseline

The observed project contains a React/Vite client, an Express backend, Prisma data-access tooling, PostgreSQL, npm workspaces and an existing architecture documentation collection.

These facts describe the current project. They do not independently establish a permanent target topology or approve future upgrades.

## 18.2 Existing architecture preservation

The existing Global Governance Architecture document collection remains a specialised, approved architecture baseline.

This Constitution governs its engineering context but does not replace its domain-specific decisions.

Where detailed specifications exist, they remain the source of truth for their respective subject matter unless formally superseded.

## 18.3 Future standards requiring formal assessment

The following matters may require further ADRs or technical specifications as the platform evolves:

- Long-term runtime and framework support policy.
- API specification format and publication workflow.
- Automated test framework and coverage thresholds.
- CI provider and pipeline implementation.
- Infrastructure-as-Code tooling.
- Hosting and deployment topology.
- Secrets and key-management provider.
- Event transport and messaging technology.
- Observability and monitoring stack.
- File and object-storage technology.
- Search and analytics architecture.
- Data residency and jurisdiction-specific controls.
- Service extraction and independent deployment criteria.

Listing an item here does not approve a product, provider or implementation.

## 18.4 No premature implementation mandate

This Constitution establishes standards and approval controls. It does not require every proposed platform service, domain or infrastructure capability to be implemented immediately.

Implementation sequencing must be based on approved requirements, dependencies, risk and available operational capacity.

---

# 19. CONSTITUTIONAL CONFORMANCE CHECKLIST

Every material architecture or development initiative must be assessed against the following checklist.

| Control | Required evidence |
|---|---|
| Purpose and scope | Approved initiative definition |
| Domain ownership | Domain charter or ownership record |
| Seven principles | Demonstrated application or documented justification |
| Architecture boundaries | Architecture diagram or written design |
| Shared capabilities | Reuse assessment |
| Technology | Technology assessment and ADR where material |
| Data | Ownership, integrity and tenant-scope design |
| APIs | Reviewed contracts |
| Security | Threat and access-control assessment |
| Events and integrations | Governed contracts and failure behaviour |
| Quality | Test strategy and automated evidence |
| Operations | Monitoring, backup and recovery plan |
| Documentation | Updated architecture and technical records |
| Change control | Impact assessment and decision record |
| Implementation authority | Explicit scope-specific authorisation |
| Release readiness | Test, security and operational acceptance evidence |

A checklist must record **Pass**, **Fail**, **Not Applicable** or **Approved Exception**, with an explanation and supporting evidence for each material item.

A blank checklist is not evidence of compliance.

---

# 20. FINAL CONSTITUTIONAL DECLARATION

EduNexa will be built as one coherent platform governed by explicit architecture, accountable domain ownership, reusable shared capabilities, secure data boundaries, documented decisions and controlled implementation.

The seven approved engineering principles are mandatory foundations of its development approach:

1. Architecture Decision Records.
2. Reusable Platform Services.
3. Domain-Driven Design.
4. API-First Architecture.
5. Automated Testing and Continuous Integration.
6. Infrastructure as Code and Automated Deployment.
7. Event-Driven Architecture.

Every future initiative must respect the platform's approved architecture, document material decisions, prove quality and security, and obtain the required implementation authority.

The Constitution exists to make EduNexa consistent as it grows: not by forcing every domain to be identical, but by ensuring that every domain follows the same trustworthy engineering foundation.

**This document becomes the governing platform-wide engineering standard upon formal final ratification.**

---

# APPENDIX A — MINIMUM ADR TEMPLATE

Every material architecture decision should use this structure:

1. ADR identifier and title.
2. Status: Proposed, Accepted, Rejected, Superseded or Deprecated.
3. Date and decision owner.
4. Context and problem.
5. Constraints and assumptions.
6. Options considered.
7. Decision and rationale.
8. Consequences and trade-offs.
9. Security, privacy and data impact.
10. Affected domains, services and documents.
11. Implementation and migration implications.
12. Testing and operational requirements.
13. Related decisions and supersession references.

# APPENDIX B — MINIMUM DOMAIN CHARTER

Every domain charter should define:

1. Domain identity and name.
2. Purpose and business scope.
3. Explicit exclusions.
4. Business owner and technical steward.
5. Authoritative records and data ownership.
6. Core business rules and lifecycle.
7. Actors and permission requirements.
8. APIs and events exposed.
9. Dependencies and consuming domains.
10. Security and privacy classification.
11. Audit, history and retention requirements.
12. Testing and acceptance requirements.
13. Operational responsibilities.
14. Related architecture decisions.

# APPENDIX C — MINIMUM IMPLEMENTATION AUTHORISATION

An implementation authorisation must specify:

- Initiative and approved architecture reference.
- Approved scope and exclusions.
- Source-code changes permitted.
- Dependency changes permitted.
- Database and migration permissions.
- Data-change permissions.
- Infrastructure and deployment permissions.
- Testing and acceptance conditions.
- Backup and recovery requirements.
- Responsible implementer.
- Approving authority.
- Approval date and any expiry or conditions.

Permissions must be explicit. Unlisted high-impact operations are not authorised by implication.

# APPENDIX D — MINIMUM ARCHITECTURE REVIEW RECORD

An architecture review must record:

- Documents and versions reviewed.
- Existing decisions preserved.
- Applicable constitutional clauses.
- Compatibility findings.
- Gaps and contradictions.
- Security and data-integrity risks.
- Required corrections.
- Approved exceptions.
- Final review outcome.
- Reviewer and date.

---

**END OF DOCUMENT**

**Document:** EduNexa Architecture Blueprint and Development Constitution\
**Version:** 1.0\
**Status:** Formally Ratified



