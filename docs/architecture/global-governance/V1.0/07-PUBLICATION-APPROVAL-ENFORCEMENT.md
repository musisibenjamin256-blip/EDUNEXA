# EDUNEXA PUBLICATION AND APPROVAL ENFORCEMENT
## ARCHITECTURE SPECIFICATION V1.0

## DOCUMENT CONTROL

| Attribute | Value |
|---|---|
| Document ID | ENX-GOV-PUBLICATION-001 |
| Version | 1.0 |
| Status | Approved Architecture Baseline |
| Architecture Programme | EduNexa Global Governance Architecture |
| Approval Date | 2026-12-04 |
| Implementation Status | Not authorised |

---

# 1. PURPOSE

This document defines how EduNexa controls the formal approval and publication of records managed by registered central governance domains.

It establishes mandatory safeguards to ensure that only valid, reviewed, approved and policy-compliant changes become official published catalogue versions.

The architecture separates proposal, review, recommendation, approval and publication so that no single uncontrolled operation can silently alter authoritative global catalogue data.

It applies to the Geographic Catalogue, Curriculum Catalogue and all future registered central governance domains.

# 2. APPROVED FOUNDATIONAL DECISIONS

The following eight decisions are approved and binding.

| ID | Approved Decision |
|---|---|
| PAE-001 | Proposal, review, approval and publication are separate stages |
| PAE-002 | Strict separation of duties is enforced |
| PAE-003 | Domain-specific policies operate under mandatory central security controls |
| PAE-004 | Approval is bound to the exact record and version |
| PAE-005 | Publication eligibility checks are mandatory |
| PAE-006 | Publication is executed through a controlled Domain Adapter |
| PAE-007 | Published versions are immutable and historical records preserved |
| PAE-008 | Emergency publication is restricted, independently auditable and subject to retrospective review |

# 3. SCOPE

This architecture governs:

- New central catalogue record publication.
- Modification of published records.
- Corrections.
- Replacement and succession.
- Retirement.
- Geographic boundary changes.
- Curriculum version publication.
- Cross-domain changes.
- Publication of dependent records.
- Emergency publication exceptions.

It does not govern ordinary institution-level adoption decisions, which remain institution-scoped.

# 4. APPROVAL AND PUBLICATION PRINCIPLES

## 4.1 Separate Decisions

The following actions shall remain distinct:

**Proposal:** Requests a change.

**Review:** Evaluates correctness and compliance.

**Recommendation:** Records an expert or authorised recommendation.

**Approval:** Grants formal authority for a specific change.

**Publication:** Makes the approved version officially available.

A review shall not automatically constitute approval.

An approval shall not automatically constitute publication.

## 4.2 Exact-Version Control

Every approval shall identify the exact record and version or proposed change to which it applies.

If the proposed change materially changes after approval, the system shall invalidate or reassess the approval according to policy.

An approval shall not be transferable to a different record or version.

## 4.3 Mandatory Platform Controls

Domain-specific governance rules may impose stricter requirements.

They shall not weaken mandatory platform safeguards, protected permissions, separation of duties or audit requirements.

# 5. END-TO-END GOVERNANCE LIFECYCLE

```mermaid id="p8k3w2"
flowchart TD
    A[Draft Proposal]
    B[Submit Proposal]
    C[Policy Evaluation]
    D[Review]
    E{Review Outcome}
    F[Changes Requested]
    G[Recommendation]
    H[Approval Evaluation]
    I{Approval Decision}
    J[Rejected]
    K[Approved]
    L[Publication Eligibility Checks]
    M{Eligible?}
    N[Blocked or Returned]
    O[Controlled Domain Adapter]
    P[Publish Exact Version]
    Q[Platform Audit and Event Recording]
    R[Published Immutable Version]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> A
    E --> G
    G --> H
    H --> I
    I --> J
    I --> K
    K --> L
    L --> M
    M --> N
    M --> O
    O --> P
    P --> Q
    Q --> R
```

The diagram represents the logical decision sequence. Actual service execution shall preserve the same authority and integrity requirements.

# 6. PROPOSAL REQUIREMENTS

Every publication proposal shall identify:

- Permanent proposal identity.
- Governance domain.
- Governed record reference.
- Exact target record or version.
- Proposed operation.
- Proposed change identity.
- Proposer identity.
- Submission timestamp.
- Supporting sources.
- Provenance relationships.
- Domain validation results.
- Applicable policy version.
- Required reviewers.
- Approval requirements.
- Relevant dependencies.

An incomplete proposal shall not proceed into an approval-ready state.

# 7. REVIEW AND RECOMMENDATION ENFORCEMENT

## 7.1 Review Requirements

Review shall assess the proposed change against applicable requirements.

Review may include:

- Domain correctness.
- Record identity.
- Source evidence.
- Historical impact.
- Version compatibility.
- Data integrity.
- Cross-domain dependencies.
- Policy compliance.
- Legal or regulatory implications where relevant.

## 7.2 Review Outcomes

Possible outcomes include:

- RECOMMENDED.
- CHANGES_REQUESTED.
- NOT_RECOMMENDED.
- REJECTED.
- ESCALATED_FOR_SPECIALIST_REVIEW.

The applicable domain policy shall determine which outcomes are permitted.

## 7.3 Review Independence

Reviewers shall have appropriate permissions and qualifications.

Where separation of duties applies, the proposer shall not independently perform the required review of their own proposal.

Review decisions shall be recorded with findings and evidence references.

# 8. SEPARATION OF DUTIES

## 8.1 Roles

The architecture distinguishes:

| Responsibility | Description |
|---|---|
| Proposer | Initiates the proposed change |
| Reviewer | Evaluates technical and domain correctness |
| Recommender | Records an authorised recommendation |
| Approver | Makes the formal approval decision |
| Publisher | Executes the authorised publication |
| Auditor | Examines governance evidence independently |

These responsibilities shall be enforced through protected permissions and policy evaluation.

## 8.2 Independence Rules

The platform shall prevent prohibited combinations of responsibilities.

At minimum:

- A proposer shall not self-approve a proposal where independent approval is required.
- A proposer shall not self-publish a proposal where independent publication is required.
- A reviewer shall not automatically receive approval authority.
- An approver shall not automatically receive publication authority.
- A publisher shall not bypass the approval record.
- Privileged role holders shall remain subject to the same mandatory controls.

## 8.3 Multiple Review and Approval Levels

Domains may require multiple reviewers or approval levels.

The policy framework shall support:

- Sequential review.
- Parallel review.
- Specialist review.
- Higher-level approval.
- Multi-party approval.
- Conditional approval where expressly permitted.

# 9. APPROVAL ENFORCEMENT

## 9.1 Approval Record

An approval decision shall identify:

- Approval identity.
- Proposal identity.
- Governed record reference.
- Exact target version or change identity.
- Approver identity.
- Permission and authority context.
- Applicable policy version.
- Decision.
- Conditions.
- Timestamp.
- Supporting evidence.
- Related transaction.

## 9.2 Approval Validity

An approval shall remain valid only for the exact change it authorised and subject to its conditions.

Approval shall be reassessed where:

- The proposal changes materially.
- The target version changes.
- A mandatory source is invalidated.
- A blocking policy changes.
- The approver's authority is found invalid.
- A relevant integrity issue is discovered.

## 9.3 Approval Outcomes

- APPROVED.
- REJECTED.
- CONDITIONAL_APPROVAL.
- REQUIRES_HIGHER_APPROVAL.
- WITHDRAWN.
- INVALIDATED.
- EXPIRED, where policy establishes an expiry.

A rejected proposal shall not proceed to normal publication.

# 10. MANDATORY PUBLICATION ELIGIBILITY

Publication shall be permitted only after all required checks pass.

## 10.1 Domain Eligibility

Verify:

- Domain is registered.
- Domain is active.
- Domain adapter is approved and compatible.
- Domain supports the proposed operation.
- Domain policy configuration is valid.

## 10.2 Record Eligibility

Verify:

- Governed record reference exists.
- Domain-owned record identity resolves.
- Exact target version exists.
- Record classification is valid.
- Record is eligible for the proposed operation.
- No prohibited duplicate publication exists.

## 10.3 Review Eligibility

Verify:

- All mandatory reviews are complete.
- Required recommendations exist.
- Required specialist findings are addressed.
- No blocking review condition remains.

## 10.4 Approval Eligibility

Verify:

- Formal approval exists.
- Approver authority is valid.
- Approval applies to the exact proposal.
- Approval applies to the exact target version.
- All approval conditions are satisfied.
- No invalidation or expiry applies.

## 10.5 Provenance Eligibility

Verify:

- Mandatory sources exist.
- Required source versions resolve.
- Verification requirements are satisfied.
- Provenance relationships identify the relevant record and version.
- No unresolved blocking source conflict exists.

## 10.6 Policy and Permission Eligibility

Verify:

- Central mandatory safeguards pass.
- Domain-specific policies pass.
- Publisher has the required permission.
- Separation-of-duties rules pass.
- No policy conflict remains.
- No blocking security restriction exists.

## 10.7 Integrity and Transaction Eligibility

Verify:

- No unresolved record integrity issue exists.
- No conflicting newer version invalidates the target.
- Required audit evidence can be preserved.
- Transaction identity is valid.
- Required publication operation can be reconciled.

# 11. PUBLICATION ENFORCEMENT DECISION

The Publication Enforcement Service shall return a controlled outcome.

| Outcome | Meaning |
|---|---|
| ELIGIBLE | All mandatory checks passed |
| BLOCKED | A mandatory condition failed |
| REQUIRES_REVIEW | Additional review is required |
| REQUIRES_APPROVAL | An approval is missing |
| REQUIRES_HIGHER_APPROVAL | Higher authority is required |
| POLICY_CONFLICT | Applicable policies conflict |
| INSUFFICIENT_CONTEXT | Required information is missing |
| REQUIRES_REASSESSMENT | Earlier decisions are no longer valid |

A blocked publication shall not be executed.

The reason and relevant failed conditions shall be preserved.

# 12. CONTROLLED PUBLICATION EXECUTION

## 12.1 Domain Adapter Responsibility

The authorised Domain Adapter shall execute the domain-owned publication operation after central eligibility has been established.

The adapter shall verify that the exact approved record and version are being published.

## 12.2 Publication Binding

The publication operation shall bind to:

- Proposal identity.
- Governed record reference.
- Exact domain record identity.
- Exact target version.
- Approval identity.
- Policy evaluation context.
- Publisher identity.
- Transaction identity.

## 12.3 Result Verification

The Governance Engine shall verify the publication outcome returned by the adapter.

A request acknowledgement alone shall not be treated as proof of successful publication.

The engine shall reconcile the published state with the expected record and version.

## 12.4 Failure

If publication fails or the result is uncertain:

- The transaction shall be marked appropriately.
- The failure shall be auditable.
- Duplicate execution shall be prevented.
- Reconciliation shall be initiated.
- The engine shall not falsely report successful publication.

# 13. IMMUTABLE PUBLICATION AND HISTORICAL PRESERVATION

## 13.1 Immutable Published Versions

Once published, an official catalogue version shall not be silently modified.

A correction or update shall produce a new version.

## 13.2 Supersession

A new published version may supersede an earlier version.

The earlier version shall remain historically resolvable.

The relationship shall preserve:

- Previous version identity.
- Successor version identity.
- Effective dates where applicable.
- Change reason.
- Approval reference.
- Publication reference.
- Source and provenance.
- Audit history.

## 13.3 Retirement

Retirement shall preserve historical records and governance evidence.

It shall not erase published history or make prior approval decisions untraceable.

# 14. VERSION AND POLICY CHANGE INVALIDATION

A material change to the target version or applicable policy may require reassessment.

The engine shall determine whether:

- Review remains valid.
- Recommendation remains valid.
- Approval remains valid.
- Publication eligibility remains valid.

No approval shall be assumed valid merely because it was once granted.

Historical decisions shall remain preserved even when their operational validity ends.

# 15. EMERGENCY PUBLICATION PATHWAY

## 15.1 Purpose

A restricted emergency pathway may be required when urgent publication is necessary to protect public safety, correct a critical official error or address a serious operational risk.

It shall not become a routine shortcut.

## 15.2 Emergency Conditions

The pathway shall require:

- Defined emergency justification.
- Authorised emergency authority.
- Narrowly scoped affected record.
- Explicit permitted operation.
- Documented reason.
- Risk assessment.
- Required minimum safeguards.
- Immediate Platform Audit evidence.
- Retrospective independent review.

## 15.3 Restrictions

Emergency handling shall not grant unrestricted publication authority.

It shall not permit arbitrary deletion of historical records.

It shall not bypass identity integrity or create an untraceable publication.

Any permitted exception shall be narrowly defined by platform policy.

## 15.4 Retrospective Review

Every emergency action shall undergo independent retrospective review.

The review shall examine:

- Justification.
- Authority.
- Scope.
- Evidence.
- Result.
- Policy exception.
- Impact.
- Required corrective action.

The outcome shall be recorded in Platform Audit.

# 16. CROSS-DOMAIN PUBLICATION DEPENDENCIES

Where a publication depends on another domain:

- Required domain references shall resolve.
- Exact dependency versions shall be identified.
- Dependency compatibility shall be assessed.
- Applicable domain policies shall be evaluated.
- Cross-domain impact shall be recorded.

Publication in one domain shall not silently modify another domain.

A dependency change may require separate review and approval.

# 17. PLATFORM AUDIT INTEGRATION

The following actions shall be audited:

- Proposal submission.
- Review assignment and completion.
- Recommendation.
- Approval request.
- Approval decision.
- Approval invalidation.
- Publication eligibility evaluation.
- Publication rejection.
- Publication attempt.
- Successful publication.
- Publication failure.
- Supersession.
- Retirement.
- Emergency exception.
- Retrospective review.
- Recovery and reconciliation.

Audit evidence shall identify the actor, action, target record, exact version, outcome, reason, transaction and applicable policy context.

# 18. CONCURRENCY AND IDEMPOTENCY

The architecture shall prevent:

- Duplicate publication.
- Publication against stale versions.
- Repeated execution of the same approval.
- Conflicting concurrent publication.
- Approval substitution.
- Silent record replacement.

Stable transaction identities and idempotency controls shall be used where appropriate.

Concurrency conflicts shall trigger controlled reassessment rather than automatic overwriting.

# 19. SECURITY AND ACCESS CONTROL

Publication and approval shall use:

- Protected central permissions.
- Context-aware backend authorisation.
- Least privilege.
- Default deny.
- Separation of duties.
- Strong actor attribution.
- Controlled service identities.
- Restricted emergency authority.
- Independent audit access.

Frontend visibility shall not be treated as authorisation.

No user-supplied role claim shall be accepted as sufficient proof of authority.

# 20. OPERATIONAL MONITORING

The platform shall monitor:

- Pending review queues.
- Approval delays.
- Failed policy evaluations.
- Blocked publication attempts.
- Adapter failures.
- Publication reconciliation.
- Version conflicts.
- Emergency actions.
- Repeated authorisation failures.
- Integrity exceptions.

Critical failures shall trigger controlled investigation and incident handling.

# 21. ACCEPTANCE AND CONFORMANCE CRITERIA

The Publication and Approval Enforcement Architecture is conformant when:

1. Proposal, review, approval and publication are distinct.
2. Separation of duties is enforced.
3. Domain policies cannot weaken mandatory platform safeguards.
4. Approval binds to an exact record and version.
5. Material changes trigger reassessment.
6. Publication eligibility checks are mandatory.
7. Publication executes through an approved Domain Adapter.
8. Publication results are verified and reconciled.
9. Published versions are immutable.
10. Superseded versions remain historically resolvable.
11. Source and provenance requirements are enforced.
12. Cross-domain dependencies are assessed.
13. Duplicate publication is prevented.
14. Emergency publication is narrowly restricted.
15. Every emergency action receives retrospective review.
16. All significant actions are recorded in Platform Audit.
17. Failures cannot be silently treated as success.
18. Recovery preserves historical governance evidence.

# 22. IMPLEMENTATION BOUNDARY

This document establishes the approved Publication and Approval Enforcement Architecture V1.0.

It does not authorise:

- Prisma schema changes.
- Database migrations.
- SQL execution.
- Database writes.
- Backend approval service implementation.
- Publication service implementation.
- Frontend approval workflows.
- Live catalogue publication.
- Emergency privilege activation.
- Destructive operations.

Implementation requires separate explicit authorisation.

---

**END OF PUBLICATION AND APPROVAL ENFORCEMENT ARCHITECTURE V1.0**