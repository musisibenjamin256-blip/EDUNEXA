# ENX-SEC-WRITE-DEC-005 V1.0

## Payment Reference, Idempotency and Duplicate Transaction Policy

| Control | Value |
|---|---|
| Decision ID | ENX-SEC-WRITE-DEC-005 |
| Version | 1.0 |
| Decision status | APPROVED |
| Decision topic | D-05: payment-reference, idempotency and duplicate transaction policy |
| Prepared | 2026-12-06 |
| Approval date | 2026-12-06 |
| Decision owner | EduNexa project owner; individual name UNVERIFIED |
| Related work | ENX-SEC-WRITE-REMEDIATION-001 V1.0; D-04 approved per owner instruction |
| Implementation authority | NONE. This approved policy does not authorize source, schema, SQL, migration, database, configuration, integration or production changes. |

## 1. Decision and scope

The project owner explicitly approved ENX-SEC-WRITE-DEC-005 V1.0 on 2026-12-06 in the project decision process. The policy below is recorded as **APPROVED**. The approval is for payment-reference, idempotency and duplicate-transaction policy only; it does not grant implementation authority.

This policy defines how an EduNexa payment identity, a retry/idempotency key and an external transaction reference should relate. It distinguishes manual payments from future provider-confirmed payments and avoids treating a provider reference as proof that a payment succeeded.

## 2. Verified inspection findings

These findings come from read-only inspection of the current source and Prisma model. No database state, provider account or production configuration was inspected.

### 2.1 Current model

The current `FeePayment` model in `server/prisma/schema.prisma:627-637` has:

```prisma
model FeePayment {
  id            String @id @default(cuid())
  institutionId String
  institution   Institution @relation(fields: [institutionId], references: [id], onDelete: Restrict)
  invoiceId     String
  amount        Decimal @db.Decimal(12,2)
  method        PaymentMethod
  reference     String?
  paidAt        DateTime @default(now())
  invoice       FeeInvoice @relation(fields: [invoiceId, institutionId], references: [id, institutionId], onDelete: Restrict)
}
```

The model keeps a payment in the same institution as its invoice through the composite relation. The current model declares no uniqueness constraint or index for `reference`, no separate provider field, and no idempotency key. `reference` is nullable.

### 2.2 Current payment endpoint

The active `POST /api/fees/:id/payments` handler is in `server/src/index.js:1702-1831`.

- It requires `amount`, `method` and a non-empty `reference` of at most 200 characters (`index.js:1707-1711`). It trims the value and rejects unknown fields.
- Accepted methods are `CASH`, `BANK`, `MOBILE_MONEY` and `OTHER` (`index.js:1708-1710`).
- It does not generate a reference. The reference is supplied by the caller and stored in `FeePayment.reference` (`index.js:1762-1769`).
- It checks for an exact matching reference only among payments attached to the selected invoice (`index.js:1744-1750`). It does not check for that reference elsewhere in the institution or in another institution.
- It uses a serializable transaction, retries Prisma `P2034` conflicts up to three attempts, and creates the payment, changes invoice status and creates audit rows within the transaction (`index.js:1733-1809`). A repeated reference on the same invoice returns `409` (`index.js:1815-1816`).
- The audit details include the full supplied reference (`index.js:1786-1791`).
- The fees GET response returns each payment's `reference` (`index.js:1602-1610`); the payment POST response returns the created payment (`index.js:1821`).

The prior route shape visible in the repository's pre-patch source allowed `reference` to be omitted. The active route now requires it. That historical source is not the active implementation.

### 2.3 Existing clients and manual workflow

The inspected `client/src` source posts attendance and fee invoices, but contains no payment-recording caller, payment-reference input, or payment-reference display workflow. The current repository therefore shows a manual payment API but no current first-party manual-payment UI that generates a stable receipt/reference. Compatibility with clients outside the repository is **UNVERIFIED**.

The active route can accept a user-supplied value for a manual payment. It does not establish that the value came from a receipt system, is stable across retries, or is unique. It also currently requires that value even for `CASH` and `OTHER` payments.

### 2.4 Provider integrations

No active-source mobile-money, card, bank-transfer or online-payment provider integration, SDK dependency, webhook or provider-verification flow was found in the inspected server/client source and package manifests. `MOBILE_MONEY` is only a supported method enum value. A stable external provider transaction reference is therefore **not verified to exist** in the current application.

### 2.5 Current uniqueness and retry behavior

- The database model does not enforce reference uniqueness.
- The route's duplicate check is invoice-specific, exact-string matching, and application-level.
- Reusing a reference on the same invoice is rejected; the same reference can be recorded against a different invoice.
- The serializable transaction and `P2034` retry path are intended to protect concurrent writes to the same invoice. This was not verified against a running database.
- A repeated request using the same reference on the same invoice receives a conflict, not the original successful response. A retry that supplies a different reference can create another payment if the balance permits.
- There is no persisted request idempotency key, request fingerprint or unique database constraint that reliably identifies a repeated submission.

## 3. Current capability versus proposed requirement

| Topic | Current implementation capability | Approved future policy requirement |
|---|---|---|
| Payment identity | Prisma generates a unique payment row `id` when a payment is created. That ID is not a pre-submission retry key. | Every payment has a stable EduNexa identity and a stable idempotency key known for the complete submission/retry lifecycle. Whether those are one value or separate values requires an owner decision. |
| Manual cash/offline payment | Route requires a caller-supplied `reference`, despite the nullable model field. No reference generator or first-party payment form was found. | Manual/offline payments remain recordable without an external transaction reference, but must still carry a stable internal idempotency key. |
| Bank transfer | `BANK` is an accepted method. No bank integration or reference-preservation workflow was found. | Preserve the available bank transaction reference separately from the internal identity/key. |
| Mobile money/card/provider | `MOBILE_MONEY` is an accepted method; no provider integration was found. | Future integrations identify the provider and preserve its provider transaction ID. |
| Confirmation | The current manual endpoint records a payment from the submitted payload; no provider confirmation protocol was found. | Provider payment success must be based on verified server-to-server notification or provider verification, not a browser-submitted success claim. |
| Duplicate prevention | Exact reference check within one invoice; no model uniqueness constraint; bounded serializable retries. | Enforce idempotency and external-reference uniqueness in an explicit namespace, with same-key replay returning the original payment result. |
| Audit | Payment creation and invoice update are audited in the transaction; full reference is included in audit details. | Audit one actual financial transaction, record its actor/institution/resource/action, and avoid unnecessarily exposing full external references. |

## 4. Approved policy

The project owner approved the following policy on 2026-12-06:

1. **Stable internal identity and idempotency.** Every payment has a stable EduNexa payment identity. Every submission attempt also has a stable idempotency key that is reused for retries. A server-generated payment row ID alone is not sufficient if the client cannot reuse it after a lost response.
2. **Idempotent retry result.** Replaying the same key in the same institution with the same payment intent returns the original payment/result and must not create a second payment, invoice transition or duplicate creation audit. Reusing the key with a materially different invoice, amount, method or source is rejected as a key conflict.
3. **Separate identifiers.** The EduNexa identity/idempotency key and external transaction reference are separate concepts and fields. An external reference is not the idempotency key and is not proof of settlement.
4. **Manual/offline payments.** Manual cash and offline payments are supported with no external reference. They still require an internal stable idempotency key. Where a school receipt number exists, preserve it as an external/manual reference. EduNexa must not invent that an external reference exists when none was supplied.
5. **Bank transfers.** Preserve a bank transaction reference when supplied. Identify the source/bank namespace sufficiently to distinguish references issued by different banks or accounts; the exact fields require architecture approval.
6. **Provider payments.** Future mobile-money and card flows identify the provider and preserve its provider transaction identifier. The server confirms status using a verified provider notification or a server-side verification call. Browser-submitted claims do not establish provider success.
7. **Explicit uniqueness namespace.** Internal idempotency keys are unique within an institution. External provider references are unique within an explicitly defined institution/provider namespace, and, if necessary, provider merchant/account namespace. The exact namespace must be approved before schema design.
8. **One external transaction, one invoice by default.** A single external transaction reference cannot be recorded against multiple invoices. Split allocation requires a separate approved allocation workflow with its own audit and consistency rules.
9. **Legitimate distinct payments remain distinct.** Separate real payments remain separate even when amount and method match. They must use distinct internal idempotency keys and, where available, distinct external references. Do not use amount/method/time similarity as a duplicate detector.
10. **Unknown/manual duplicates.** Without an external reference, a stable idempotency key prevents transport retries of the same submission. It cannot prove that two separately keyed manual submissions represent the same physical cash event. Such cases require receipt/reconciliation controls rather than heuristic rejection.
11. **Atomic financial effects.** Payment creation, invoice balance/status changes, idempotency record/result and audit event are committed atomically. A failed/retried transaction must not leave a partial payment or duplicate financial audit event.
12. **Audit privacy.** Audit records identify institution, actor, payment/invoice resource and action. Full external references should be stored in the payment record for reconciliation and omitted or masked in general audit details unless an approved audit need requires the full value.

## 5. Compatibility assessment

### Verified compatibility facts

- The existing schema allows a payment row with `reference = null` (`FeePayment.reference String?`). Requiring an external reference at the API boundary is not required by the model.
- The active API currently requires a reference. The prior handler in the pre-patch source accepted it as optional.
- No payment-recording workflow was found in the current `client/src`; there is no current first-party payment client to confirm against the new requirement.
- A caller that omits `reference` will fail current validation. A caller that supplies a reference can continue to submit the existing shape, subject to the route's other validation and authorization.

### Risks and trade-offs

- Requiring an external reference for every manual payment can block valid cash/offline recording. The approved policy instead requires an internal idempotency key while allowing an absent external reference.
- Making a key required changes the API contract. Any external/untracked caller that omits it needs a migration/compatibility plan.
- The current `FeePayment.id` can identify an already-created row, but does not let a caller identify a submission before the first response. Retrying safely requires a key created before or during a separately designed reservation step.
- A reference may be unique only within a provider, merchant account, institution or invoice. Choosing the wrong namespace can either allow duplicates or reject legitimate payments.
- A missing external reference means the system cannot automatically identify the same physical manual payment if an operator submits it twice under different keys.
- Retrying the same key should return a stable outcome, but owner approval is needed on whether this means the exact original HTTP payload/status or a canonical current payment resource.
- Legacy rows may have null, duplicated, whitespace or differently cased references. They cannot be assumed clean or safely backfilled without a separate read-only data assessment and explicit migration authorization.
- Current audit details contain the full reference. Masking reduces exposure but may reduce direct reconciliation utility in the audit stream.

## 6. Architecture and schema decisions required before implementation

Although this policy is approved, separate architecture decisions and implementation authorization are still required. The following areas likely require schema and API design; **the current schema must not be assumed capable of enforcing the policy**:

1. Decide whether `FeePayment.id` remains the internal payment identity and add a separate persisted idempotency key, or whether another payment-attempt identity is needed.
2. Define idempotency-key generation, reuse, institution scope, expiry/retention and request-fingerprint behavior. Consider whether a pre-submission attempt reservation API is required.
3. Define fields for payment source/provider, provider account or merchant namespace, and external transaction reference. Decide whether current `reference` remains a legacy alias or is migrated to a new field.
4. Define database uniqueness constraints for `(institutionId, idempotencyKey)` and the approved external-reference namespace. Decide treatment of null references and provider accounts.
5. Define duplicate handling across invoices and a separately authorized split-allocation model, if split payments are required.
6. Define payment lifecycle and authoritative confirmation rules for future providers, including pending, confirmed, failed, reversed/refunded and duplicate webhook events, if those states are in scope.
7. Define atomic transaction/locking requirements, conflict responses, stable replay responses, and audit behavior for retries and rejected key reuse.
8. Assess existing rows and references before migration; define a non-destructive backfill and rollback/recovery plan. No database inspection, SQL, migration or write is authorized by this decision.
9. Define compatibility/versioning for existing clients and manual receipt workflows. No current payment-recording client was found in the inspected source, but external callers remain unknown.

Each schema, SQL, migration, database-write, provider-integration, environment/configuration or production change requires its own explicit implementation authorization. Approval of this decision approves policy only and does not authorize implementation.

## 7. Outstanding implementation design decisions

The following design choices remain open for any separately authorized implementation. They do not reopen or suspend the approved policy:

1. Should EduNexa identity and submission idempotency key be separate identifiers? If separate, who creates the key and how is it safely reused after a lost client response?
2. Is the idempotency key unique per institution, and how should same-key/different-payload requests be handled?
3. Which external-reference namespace is authoritative: institution + provider, institution + provider account, or another explicit namespace?
4. Must an external transaction be unique across all invoices in one institution by default? Are split allocations required, and if so, who authorizes them?
5. For manual cash/offline payments without an external reference, is a stable internal key sufficient, with reconciliation controls for separately submitted physical duplicates?
6. What canonical response should a successful retry receive, and should a retry produce a separate security/audit event without another payment-create event?
7. How should API clients transition from the current required external `reference` field to internal idempotency key plus optional external reference?
8. Which provider statuses, webhook verification requirements, reversals and refunds belong in the first online-payment implementation, if/when separately authorized?
9. Is full external reference permitted in audit details, or should it be masked/omitted?

These implementation design choices do not change the approved policy principles above.

## 8. Acceptance criteria for a future implementation

These criteria apply only after the remaining architecture/schema decisions and separate implementation authorization:

- Every payment attempt has a stable institution-scoped internal idempotency key, and the server persists the key/result atomically with the payment.
- Same-key/same-intent retries return the original canonical result without additional payment rows, invoice balance/status changes or duplicate creation audit events.
- Same-key/different-intent retries are rejected without financial writes.
- Manual cash/offline payments succeed without an external reference when an internal idempotency key is present.
- Bank references are preserved when available; future provider records preserve provider identity and provider transaction ID separately from the internal key.
- No provider payment is marked confirmed solely from browser-submitted data; verified server-to-server/provider verification is required.
- External transaction uniqueness is enforced in the approved institution/provider namespace and cannot be attached to multiple invoices without an approved split allocation.
- Two legitimate separate transactions with matching amount/method remain separately recordable using distinct internal keys.
- Payment, invoice status/balance, idempotency result and audit writes are atomic under concurrency; retries cannot partially commit or duplicate records.
- Legacy nullable references remain accounted for by a reviewed compatibility/backfill plan; no legacy data is silently overwritten or discarded.
- Audit entries identify the correct institution, actor and resource/action while masking external-reference data unless specifically approved.
- Contract, duplicate, concurrency, manual/no-reference, provider replay, namespace, split-allocation and tenant-isolation tests pass using isolated non-production test data.
- Verification evidence and owner acceptance are recorded before marking the implementation `VERIFIED` or `ACCEPTED`.

## 9. Approval record

**Decision status: APPROVED.** The project owner explicitly approved ENX-SEC-WRITE-DEC-005 V1.0 on 2026-12-06 in the project decision process. No implementation authority is granted.

Recorded decision:

- [x] APPROVE ENX-SEC-WRITE-DEC-005 V1.0 as written.
- [ ] REJECT ENX-SEC-WRITE-DEC-005 V1.0.
- [ ] RETURN FOR REVISION with requested changes.

Decision owner: Project owner; individual name not recorded in this copy.  
Decision date: 2026-12-06  
Conditions / amendments: No amendments supplied with the approval correction.  
Implementation authorization issued separately: NO. This decision approves policy only.

---

**Governance boundary:** This is an approved policy decision only. It does not approve application implementation, Prisma schema changes, client changes, dependencies, SQL, migrations, database operations, provider integrations, configuration or deployment.
