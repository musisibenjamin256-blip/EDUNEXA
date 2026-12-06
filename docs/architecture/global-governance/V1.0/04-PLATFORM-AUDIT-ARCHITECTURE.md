# EDUNEXA PLATFORM AUDIT ARCHITECTURE
## SEPARATE PLATFORM AUDIT STREAM + SHARED AUDIT SERVICE

## DOCUMENT CONTROL

| Attribute | Value |
|---|---|
| Document ID | ENX-PLATFORM-AUDIT-001 |
| Version | 1.0 |
| Status | Approved Architecture Baseline |
| Architecture Programme | EduNexa Global Governance Architecture |
| Approval Date | 2026-12-04 |
| Implementation Status | Not authorised |

---

# 1. PURPOSE

This document defines the architecture of the EduNexa Platform Audit capability.

The architecture establishes a separate central Platform Audit Stream supported by a reusable Shared Audit Service.

Its purpose is to ensure that central platform administration, global governance, protected permission management, catalogue publication and other platform-level operations are attributable, traceable, historically preserved and independently auditable.

The design preserves the existing institution-scoped audit architecture.

# 2. APPROVED FOUNDATIONAL DECISION

<badge>APPROVED</badge>

**Separate Platform Audit Stream + Shared Audit Service.**

The architecture shall follow four binding principles:

1. Platform audit records remain separate from institution audit records.
2. The existing institution-scoped `AuditLog` remains unchanged by this architecture.
3. A shared audit service provides reusable audit capabilities without weakening platform and institution security boundaries.
4. Global governance actions remain attributable and historically traceable.

This capability shall serve all central governance domains, not only the Geographic Catalogue.

# 3. SCOPE

The Platform Audit Architecture covers:

- Platform administration.
- Governance domain registration and lifecycle.
- Global catalogue proposals and changes.
- Review and recommendation decisions.
- Approval and publication decisions.
- Central policy configuration.
- Protected permission catalogue management.
- Source registry and verification.
- Version coordination.
- Cross-domain governance transactions.
- Security-sensitive platform actions.
- Integrity and recovery operations.

Institutional operational activities remain within their existing institution audit boundary.

# 4. PLATFORM AND INSTITUTION AUDIT SEPARATION

## 4.1 Separate Audit Domains

EduNexa shall maintain two distinct audit scopes.

**Platform Audit Stream**

Records central platform-level activity and global governance decisions.

**Institution Audit Stream**

Records institution-scoped operational activity under the existing institution audit architecture.

## 4.2 Separation Requirements

The two streams shall not be merged into one undifferentiated audit record collection.

Platform events shall not be misclassified as institution events.

Institution users shall not automatically gain access to platform audit evidence.

Platform administrators shall not automatically gain unrestricted access to institution audit content.

Cross-scope access, where legitimately required, shall be separately authorised, justified and audited.

## 4.3 Existing AuditLog Protection

The existing institution-scoped `AuditLog` is an established architectural asset.

Its required institution relationship shall be preserved.

The Platform Audit architecture does not authorise:

- Making the existing `institutionId` optional.
- Converting institution audit records into platform audit records.
- Replacing the existing institution audit system.
- Weakening tenant isolation.
- Removing historical institution audit evidence.

Any future compatibility work shall be separately assessed and explicitly authorised.

# 5. SHARED AUDIT SERVICE

## 5.1 Purpose

The Shared Audit Service provides reusable audit capabilities for authorised platform services.

It does not mean that platform and institution records must be stored in the same audit stream.

The service shall enforce scope-aware audit operations and preserve the identity of the originating authority.

## 5.2 Logical Capabilities

The service shall support:

1. Audit event creation.
2. Actor identification.
3. Action classification.
4. Target identification.
5. Change-context capture.
6. Platform and institution scope classification.
7. Timestamp and correlation.
8. Provenance linkage.
9. Tamper-evident preservation.
10. Authorised audit querying.
11. Retention and archival.
12. Integrity verification.
13. Reliable delivery and reconciliation.
14. Audit export under controlled authority.

## 5.3 Logical Architecture

```mermaid id="z7x3b1"
flowchart TB
    PLATFORM[Platform Services]
    GOVERNANCE[Central Governance Engine]
    INSTITUTION[Institution Services]

    SERVICE[Shared Audit Service]

    PLATFORMSTREAM[Platform Audit Stream]
    INSTITUTIONSTREAM[Institution Audit Stream]

    STORAGE1[Platform Audit Storage]
    STORAGE2[Institution Audit Storage]

    QUERY[Scope-Aware Audit Query Service]
    SECURITY[Audit Access Enforcement]
    INTEGRITY[Audit Integrity Verification]

    PLATFORM --> SERVICE
    GOVERNANCE --> SERVICE
    INSTITUTION --> SERVICE

    SERVICE --> PLATFORMSTREAM
    SERVICE --> INSTITUTIONSTREAM

    PLATFORMSTREAM --> STORAGE1
    INSTITUTIONSTREAM --> STORAGE2

    STORAGE1 --> QUERY
    STORAGE2 --> QUERY

    SECURITY --> QUERY
    INTEGRITY --> STORAGE1
    INTEGRITY --> STORAGE2
```

The diagram describes logical capabilities, not a mandatory physical database arrangement.

# 6. PLATFORM AUDIT EVENT MODEL

## 6.1 Logical Event Structure

A Platform Audit Event shall logically capture:

| Attribute | Purpose |
|---|---|
| Audit event identity | Permanent unique event reference |
| Event type | Classification of the audited action |
| Actor identity | User or authorised service responsible |
| Actor type | Human, service or system process |
| Actor authority | Relevant platform authority context |
| Action | Operation performed or attempted |
| Target type | Type of affected resource |
| Target identity | Stable reference to affected resource |
| Governance domain | Relevant domain where applicable |
| Timestamp | Time the event occurred |
| Outcome | Success, failure, rejection or other result |
| Correlation identity | Connects related operations |
| Transaction identity | Connects multi-stage operations |
| Before context | Permitted representation of prior state |
| After context | Permitted representation of resulting state |
| Reason | Explanation or justification |
| Source reference | Related evidence or provenance |
| Integrity metadata | Verification and tamper-evidence information |
| Scope | Platform or institution audit boundary |

These are logical attributes, not approved Prisma fields or a database schema.

## 6.2 Actor Attribution

Every significant platform governance action shall identify the responsible actor.

Where an operation is performed by an automated service, the event shall identify the service identity and, where applicable, the initiating human or originating process.

Shared or anonymous accounts shall not be accepted as sufficient accountability for sensitive governance decisions.

## 6.3 Action Classification

The platform shall maintain controlled audit action classifications.

Examples include:

- CREATE.
- UPDATE.
- SUBMIT.
- REVIEW.
- RECOMMEND.
- APPROVE.
- REJECT.
- PUBLISH.
- SUPERSEDE.
- RETIRE.
- SUSPEND.
- RESTORE.
- GRANT_PERMISSION.
- REVOKE_PERMISSION.
- VERIFY_SOURCE.
- EXPORT.
- ACCESS_DENIED.
- RECOVERY_ACTION.

Domain-specific action classifications may extend the central taxonomy without weakening its controls.

# 7. PLATFORM AUDIT COVERAGE

## 7.1 Governance Domain Registry

Audit:

- Domain registration.
- Domain ownership changes.
- Domain activation.
- Domain suspension.
- Domain reactivation.
- Domain retirement.
- Adapter registration and changes.

## 7.2 Governed Record Management

Audit:

- Governed record registration.
- Record reference resolution failures.
- Proposal creation and submission.
- Proposal withdrawal.
- Proposed changes.
- Record validation.
- Historical record resolution.

## 7.3 Review and Approval

Audit:

- Review assignment.
- Review completion.
- Review findings.
- Recommendation decisions.
- Approval requests.
- Approval decisions.
- Rejection decisions.
- Approval invalidation or reassessment.

## 7.4 Publication

Audit:

- Publication eligibility evaluations.
- Publication attempts.
- Successful publication.
- Failed publication.
- Publication rejection.
- Version supersession.
- Retirement.
- Emergency publication exceptions.

## 7.5 Policy and Permissions

Audit:

- Policy creation and revision.
- Policy activation and retirement.
- Policy evaluation outcomes.
- Permission definition changes.
- Permission assignment and revocation.
- Privileged role changes.
- Authorisation failures.
- Emergency access.

## 7.6 Source and Provenance

Audit:

- Source registration.
- Source metadata changes.
- Verification decisions.
- Disputed source status.
- Source supersession.
- Provenance relationship creation and correction.

## 7.7 Integrity and Recovery

Audit:

- Integrity failures.
- Duplicate event detection.
- Recovery operations.
- Reconciliation decisions.
- Backup restoration activities.
- Audit verification failures.
- Retention and archival operations.

# 8. APPEND-ONLY AND TAMPER-EVIDENT CONTROLS

## 8.1 Historical Preservation

Platform audit events shall be append-only from the perspective of ordinary application operations.

A user shall not be able to silently rewrite or delete a completed audit event.

Corrections shall be represented through additional attributable events.

## 8.2 Tamper Evidence

The architecture shall support appropriate controls for detecting unauthorised modification.

Possible controls include:

- Cryptographic hashes.
- Hash chaining.
- Signed checkpoints.
- Restricted write privileges.
- Independent integrity verification.
- Protected archival copies.

The final implementation mechanism shall be selected through detailed technical design.

## 8.3 Administrative Separation

No ordinary platform administrator shall have unrestricted authority to alter historical audit evidence.

Audit infrastructure administration and audit evidence access shall be controlled separately where appropriate.

## 8.4 Integrity Failure

If integrity verification identifies a discrepancy, the system shall:

1. Preserve the affected evidence.
2. Record the detection event.
3. Restrict unsafe operations where necessary.
4. Trigger controlled investigation.
5. Preserve investigation findings.
6. Record recovery actions.
7. Verify the resulting state.

# 9. RELIABLE AUDIT DELIVERY

## 9.1 Audit Recording Requirement

Critical governance actions shall not be considered successfully completed unless their required audit evidence is durably preserved or a formally approved reliability mechanism guarantees eventual preservation.

## 9.2 Transactional Reliability

Where an operation changes domain-owned data and must produce a platform audit event, the architecture shall use a reliable coordination pattern.

A transactional outbox or equivalent mechanism may be used where appropriate.

The chosen mechanism shall prevent silent loss of required audit events.

## 9.3 Idempotency

Repeated delivery of the same event shall not create misleading duplicate audit outcomes.

Events shall carry stable identities or idempotency references.

## 9.4 Failure Handling

The system shall support:

- Retry.
- Reconciliation.
- Duplicate detection.
- Quarantine of invalid events.
- Delivery failure monitoring.
- Recovery without deleting historical evidence.

# 10. AUDIT ACCESS CONTROL

## 10.1 Default Deny

Access to Platform Audit shall be denied unless explicitly authorised.

Institutional permissions shall not imply platform audit permissions.

## 10.2 Access Categories

The architecture shall distinguish:

- Audit event creation.
- Audit event search.
- Audit event detail access.
- Sensitive audit detail access.
- Audit export.
- Integrity verification.
- Retention administration.
- Audit infrastructure administration.

These capabilities shall use centrally controlled permissions.

## 10.3 Query Controls

Audit queries shall be constrained by:

- Actor authority.
- Audit scope.
- Governance domain.
- Resource sensitivity.
- Purpose of access.
- Applicable retention rules.

Sensitive details shall be exposed only when necessary and authorised.

## 10.4 Audit Access Is Itself Audited

Sensitive audit searches, exports and privileged evidence access shall generate attributable audit events.

# 11. PRIVACY AND DATA MINIMISATION

Audit records shall preserve accountability without unnecessarily copying sensitive business data.

The architecture shall favour:

- Stable references.
- Relevant change summaries.
- Redacted values where appropriate.
- Restricted sensitive payloads.
- Data classification.
- Purpose-limited access.

Passwords, authentication secrets, private keys and similar credentials shall never be recorded as audit payloads.

Where personal information is involved, applicable privacy, legal and retention requirements shall govern its handling.

# 12. RETENTION AND ARCHIVAL

Platform Audit shall support controlled retention and archival policies.

The architecture shall distinguish:

- Active audit evidence.
- Archived audit evidence.
- Legally restricted evidence.
- Evidence subject to investigation holds.
- Approved disposal where legally permitted.

Retention periods shall be established through legal, regulatory, operational and institutional requirements.

No arbitrary retention duration is established by this architecture document.

Historical governance accountability shall not be casually destroyed because a domain or record has been retired.

# 13. AUDIT SEARCH AND INVESTIGATION

The platform shall support authorised investigation using:

- Audit event identity.
- Actor identity.
- Action type.
- Target identity.
- Domain identity.
- Time range.
- Transaction identity.
- Correlation identity.
- Outcome.
- Policy or permission reference.

Investigation views shall reconstruct the sequence of relevant decisions without presenting inferred information as recorded fact.

Where multiple events belong to one governance transaction, their relationships shall remain discoverable.

# 14. CROSS-DOMAIN AUDIT TRACEABILITY

Global governance operations may involve multiple domains.

The architecture shall preserve links between:

- Originating proposal.
- Domain adapter operation.
- Review.
- Approval.
- Publication.
- Source evidence.
- Version transition.
- Related domain dependency.
- Platform audit events.

A common transaction or correlation identity shall connect the related events where applicable.

The audit stream shall preserve each domain's responsibility and shall not imply that one domain owns another domain's records.

# 15. INSTITUTION AUDIT COMPATIBILITY

The Platform Audit architecture shall coexist with the existing institution audit design.

The existing institution-scoped `AuditLog` remains an independent institutional audit mechanism.

The Shared Audit Service may provide reusable capabilities, but any integration shall preserve:

- Required institution scope.
- Institution data isolation.
- Existing historical records.
- Existing audit responsibilities.
- Institution-specific access rules.

No migration or consolidation of the two audit streams is authorised by this document.

# 16. OPERATIONAL MONITORING

The architecture shall support monitoring of:

- Audit event ingestion.
- Event processing delays.
- Failed event delivery.
- Duplicate event detection.
- Storage availability.
- Integrity verification.
- Query performance.
- Archival operations.
- Retention enforcement.
- Recovery activity.

Critical failures shall trigger controlled alerts and incident handling.

# 17. BACKUP AND RECOVERY

Platform Audit shall be included in the platform's protected backup and recovery strategy.

Recovery shall preserve:

- Event identity.
- Event ordering where required.
- Transaction relationships.
- Integrity metadata.
- Historical evidence.
- Scope separation.

Restoration shall be followed by integrity verification and reconciliation.

Audit recovery objectives shall be established through operational capacity and resilience planning rather than invented in this specification.

# 18. ACCEPTANCE CRITERIA

The Platform Audit Architecture is conformant when:

1. Platform and institution audit streams are separate.
2. Existing institution-scoped `AuditLog` remains protected.
3. A reusable Shared Audit Service is defined.
4. Platform governance events are attributable.
5. Critical governance actions have reliable audit evidence.
6. Audit events are append-only under ordinary operations.
7. Tamper-evidence controls are supported.
8. Audit access is scope-aware and permission-controlled.
9. Sensitive audit access is itself audited.
10. Audit payloads follow data-minimisation requirements.
11. Retention and archival are policy-controlled.
12. Cross-domain operations are traceable.
13. Failed delivery and recovery are detectable.
14. Historical evidence survives domain retirement.
15. The architecture supports all approved central governance domains.

# 19. IMPLEMENTATION BOUNDARY

This document establishes the approved Platform Audit Architecture V1.0.

It does not authorise:

- Prisma schema changes.
- Database migrations.
- SQL execution.
- Database writes.
- Modification of the existing institution `AuditLog`.
- Backend audit service implementation.
- Frontend audit dashboards.
- Production infrastructure changes.
- Destructive audit cleanup.

Implementation requires separate explicit authorisation.

---

**END OF PLATFORM AUDIT ARCHITECTURE V1.0**