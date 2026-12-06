# ENX-SEC-WRITE-DEC-006 V1.0

## Durable Transaction-Level Uniqueness Safeguards

| Field | Value |
|---|---|
| Decision status | **APPROVED** |
| Approval date | 2026-12-06 |
| Decision topic | D-06: durable uniqueness and concurrency safeguards for payment recording |
| Related approved decision | ENX-SEC-WRITE-DEC-005 V1.0 (D-05), APPROVED 2026-12-06 |
| Related approved decision | D-04: global and institution role checks are independent cumulative gates; APPROVED |
| Prepared from | Read-only inspection of the current Prisma schema, migration source, server route and repository payment workflows |
| Implementation authority | **NONE** — this draft does not authorize source, schema, SQL, migration, database, configuration, integration or production work |

## 1. Decision and approval

The project owner explicitly approved the recommended D-06 architecture on 2026-12-06. This decision concerns durable uniqueness policy and the architecture needed to enforce it. It does not authorize implementation or a database migration; those require separate, explicit scope and authorization.

### Approved decision

Approve the following safeguards:

1. Give every payment a stable EduNexa payment identity and an institution-scoped idempotency key. Enforce uniqueness in the database on `(institutionId, idempotencyKey)` and persist a canonical request fingerprint (invoice, amount, currency if introduced, method/source and relevant allocation intent). A replay with the same key and same fingerprint returns the original payment result; reuse with a different fingerprint is rejected as a conflict.
2. Store external transaction identifiers separately from internal payment identity and idempotency keys. Identify the source/provider explicitly. Enforce uniqueness on `(institutionId, provider, providerAccount/merchant namespace, externalTransactionId)` for provider-confirmed transactions. Define null/empty behavior explicitly and normalize identifiers before comparison.
3. Make one provider transaction payable against one invoice by default. Do not permit the same external transaction identifier to fund multiple invoices. Any split allocation must be a separately approved workflow represented by one unique transaction record and multiple allocation rows whose total cannot exceed the transaction amount.
4. Keep independent, legitimate payments distinct. Do not infer duplicates from similar amount, method, invoice or timestamps. Different real payment events use distinct idempotency keys and, when available, distinct external transaction identifiers.
5. Treat serializable transactions and retries as complementary safeguards, not as uniqueness guarantees. Database uniqueness is the final cross-request and cross-process arbiter; on a unique conflict, load and return the already committed matching result only after validating its request fingerprint.
6. Keep institution ownership enforced by request authorization and tenant-scoped queries plus composite foreign keys. Never let a key or provider reference bypass verified membership, campus authorization or invoice ownership checks.

## 2. Verified technical facts

These are facts observed in repository files. They do not establish live database state or production behavior.

### 2.1 Prisma models and declared constraints

`server/prisma/schema.prisma:611-626` declares `FeeInvoice` with a primary key `id`, required `institutionId`, `studentId`, amount, status, and payments relation. It declares `@@unique([id, institutionId])` and `@@index([institutionId])`. The invoice-to-student relation uses `(studentId, institutionId)` to reference the student's `(id, institutionId)`.

`server/prisma/schema.prisma:627-637` declares `FeePayment` with primary key `id`, required `institutionId`, `invoiceId`, amount and method, nullable `reference`, `paidAt`, an institution foreign key, and invoice relation `(invoiceId, institutionId)` to `(id, institutionId)`. The model declares no idempotency key, provider identifier, separate external transaction ID, unique constraint or secondary index.

### 2.2 Migration-source evidence

`server/prisma/migrations/20261201234700_edunexa_institution_foundation/migration.sql:734-736` creates the institution index and composite unique index for `FeeInvoice(id, institutionId)`. Lines 881-892 add the `FeePayment` institution foreign key and composite invoice/institution foreign key. This source migration does not declare a payment idempotency or reference uniqueness index. This is repository migration-source evidence only; whether it has run, and the live database's constraints, are **UNVERIFIED**. No database was queried.

### 2.3 Existing payment route and transaction behavior

The current handler is `server/src/index.js:1702-1831`. It scopes invoice lookup by `req.institutionContext.institutionId` and, for campus-limited members, by the invoice student's campus (`1735-1747`). The route loads the invoice's payments and checks exact reference equality only inside that invoice (`1744-1751`). It rejects a duplicate on that invoice, but the schema does not make this check unique and the route does not check other invoices or provider namespaces.

The payment, invoice status update and audit rows are created inside one serializable transaction (`1762-1805`). Prisma `P2034` conflicts are retried up to three attempts (`1733-1809`). There is no durable idempotency key or unique payment-reference constraint. The retry loop cannot make the invoice-local read-before-insert reference check a durable, global uniqueness rule by itself. A retry after a committed payment but lost HTTP response is not identified as a replay by an idempotency key.

The route prevents an overpayment based on currently loaded payments and updates invoice status to `PAID` or `PART_PAID` in the same transaction (`1753-1777`). These checks protect the ordinary path but do not constitute a unique identity for a submission or external transaction.

### 2.4 Ownership, institution isolation and clients

`FeePayment` carries `institutionId`, and its composite invoice relation prevents a payment row from referencing an invoice in a different institution when the declared foreign key is present. The route also scopes invoice retrieval by the verified institution context. The invoice relation to student uses the invoice's institution, and the fee-creation path scopes student lookup by institution. A database constraint complements rather than replaces membership and campus authorization.

The current `client/src` source inspected for D-05 contains no first-party payment-recording workflow. The current method enum includes `CASH`, `BANK`, `MOBILE_MONEY` and `OTHER`, but no active provider confirmation integration was found in the inspected server/client source and manifests. External callers are **UNVERIFIED**. No provider, merchant-account namespace or provider callback contract can be inferred from the repository.

## 3. Architecture options considered

| Option | Strength | Limit / trade-off |
|---|---|---|
| Application-level lookup plus serializable transaction only | No schema change; useful validation and race reduction | Not a durable uniqueness guarantee across concurrent processes, transaction anomalies, future code paths or a changed isolation configuration. A pre-insert check can race. |
| Unique columns on `FeePayment` | Smallest model; a composite unique index can arbitrate duplicate keys/references | One table must represent optional manual references, provider identity, idempotency, settlement and possibly allocations. Nullable columns and provider namespace rules need careful design. It may not support multiple allocation rows for one provider transaction. |
| Separate idempotency/request ledger plus payment row | Supports replay result, request fingerprint, lifecycle and retention independently; unique institution/key is explicit | Adds schema and transaction design. Ledger and payment result must be committed atomically; retention/expiry and response serialization must be decided. |
| Separate provider transaction and allocation records | Models one external transaction once and supports approved split allocation with auditable amounts | More schema and service complexity. Requires aggregate allocation controls and a policy for partial, pending, reversed and refunded transactions. |

## 4. Recommended architecture for owner approval

### 4.1 Internal identity and retry idempotency

Persist a stable payment identity (the payment row's immutable ID may serve this role once created) and a separate client/request idempotency key. Require the key to be stable across network retries. Scope it to the institution and enforce a database unique constraint on `(institutionId, idempotencyKey)`. Persist a canonical request fingerprint. A matching replay returns the original payment and result without creating a second payment, invoice transition or creation audit event. A key reused for a materially different intent returns a conflict.

The exact key origin (client-generated UUID versus server-issued token), permitted format, key lifetime/retention and whether uniqueness is permanent or time-bounded require owner/architecture confirmation. The recommended default is a client-generated high-entropy opaque key retained for the lifetime of the payment record, with no expiry that would permit a later duplicate.

### 4.2 External transaction identity

Represent external payment source/provider, provider transaction ID, and provider account/merchant namespace separately from the internal idempotency key. Enforce unique `(institutionId, provider, providerAccountNamespace, externalTransactionId)` for provider transactions. Preserve bank references with an explicitly selected bank/source namespace when available. Manual cash/offline payments can have no external transaction ID and still use internal idempotency.

Do not silently equate a manually entered receipt reference with a verified provider transaction ID. Decide normalization and case sensitivity per source; store the original reference for reconciliation while using a documented canonical value for uniqueness. Empty strings should be rejected or normalized to null, never treated as distinct usable identities.

### 4.3 One provider transaction and invoice allocation

Default: one external transaction funds one invoice. A provider transaction identifier must be unique in the approved institution/provider/account namespace, so it cannot be attached to another invoice. If the product later requires split payments across invoices, approve a separate allocation design: one provider transaction row owns the unique provider identity, and child allocation rows assign bounded portions to invoices. The transaction amount must equal the sum of valid allocations (or retain an explicit unallocated balance); constraints/service logic must prevent concurrent over-allocation. Do not weaken provider-transaction uniqueness to permit duplicates across invoices.

The current `FeePayment` shape binds each payment directly to one invoice and has no transaction/allocation abstraction. Split allocation is therefore a future architecture choice, not a capability verified in the current system.

### 4.4 Concurrency and retries

Use a database unique constraint as the final arbiter for each idempotency and provider-reference namespace. Keep invoice balance/status calculations, payment or allocation writes, idempotency result, and corresponding audit event atomic. Serializable isolation and bounded retries remain useful for balance invariants and concurrent updates. On a serialization failure, retry the complete transaction; on a uniqueness conflict, fetch the committed row by the exact institution-scoped key, compare the canonical fingerprint and return the original result or a conflict. Do not respond to a uniqueness conflict by blindly retrying creation.

Concurrent attempts with different keys but the same provider transaction must converge on the one unique provider transaction. Concurrent independent manual cash events with different keys remain distinct; preventing duplicate physical cash entries requires receipt/reconciliation controls and cannot be guaranteed by request-key uniqueness alone.

## 5. Schema changes that may be needed (not authorized)

Implementation may require some or all of the following, subject to a separate approved design and migration plan:

- Add a non-null internal idempotency key or a dedicated idempotency/request record, with a unique institution-scoped key.
- Persist a canonical request fingerprint and the original response/result needed for safe replay; define whether this belongs on the payment or a separate ledger.
- Add provider/source and provider account/merchant namespace fields plus a separately stored external transaction identifier and appropriate composite unique constraint.
- Decide how optional manual/bank references are represented, normalized and indexed; nullable unique semantics vary by database and do not alone define policy for absent references.
- Add a provider transaction/allocation model if split allocation is approved, with tenant-safe foreign keys and controls over total allocation.
- Review audit event identity and uniqueness/atomicity design so an idempotent replay does not create a second payment-creation event.

No schema or migration is proposed as ready to apply. The live database engine/version, deployed migration state, historical reference distribution, duplicate data, and backup/recovery readiness are **UNVERIFIED**. Schema/index choices must account for that evidence before migration authorization.

## 6. Historical compatibility and migration risks

- Existing `FeePayment.reference` is nullable; historical rows may have null, repeated or ambiguously scoped values. Their distribution has not been queried.
- A new non-null idempotency key cannot be safely populated with semantic retry keys for old records after the fact. A migration would need a documented backfill strategy (for example, a generated legacy-only identity) that does not imply old requests are replayable.
- A unique provider-reference constraint can fail if historical values collide, have inconsistent case/spacing, or lack provider/account namespaces. Do not infer provider identity from `method` alone.
- Making old `reference` non-null or unique would conflict with D-05 support for manual cash/offline payments without external references and would conflate identifiers. Do not do this without revising the approved policy explicitly.
- Adding unique indexes can lock or fail on large tables; online index support and operational procedure depend on the unverified database engine/version and deployment setup.
- Existing API clients outside the repository are unverified. A future endpoint change requiring idempotency keys needs a compatibility plan, versioning/transition policy, and client communication before activation.
- Reconciliation is required before enforcing new uniqueness against existing records. No cleanup or database write is authorized by this decision draft.

## 7. Implementation design details still requiring resolution

The policy decisions below are approved. These remaining technical details must be resolved in a separately reviewed implementation design before implementation authorization:

1. Idempotency-key generation and client transport, plus retention/expiry behavior. The approved policy requires institution-scoped uniqueness and same-key replay semantics; it does not prescribe the key generator or retention implementation.
2. Canonical request-fingerprint fields and exact treatment of optional currency/source/allocation fields.
3. Provider/account namespace representation and source-specific normalization/case-sensitivity rules.
4. Provider transaction lifecycle states (pending, settled, failed, reversed/refunded) and verified notification/verification behavior.
5. Split-allocation model and aggregate allocation controls, if such a workflow is proposed later; split allocation is not approved by D-06 and remains excluded unless separately approved.
6. Canonical replay response and audit behavior for retry/rejected key reuse, while ensuring no duplicate payment-creation audit event.
7. Historical data assessment, backfill, index deployment, rollback and recovery plan before any schema/migration authorization.
8. API compatibility/versioning plan for existing or external callers.

These design details do not reopen or suspend the approved safeguards in section 1.

## 8. Acceptance criteria for a future implementation

- A unique institution-scoped internal idempotency key is enforced by the database.
- A same-key/same-intent replay returns the original payment result and does not create a second payment, balance effect or creation audit event.
- A same-key/different-intent request is rejected without financial side effects.
- A provider transaction is unique in its approved institution/provider/account namespace and cannot be applied to another invoice.
- Distinct legitimate payment events remain separately recordable, including multiple partial payments.
- Concurrent submissions and serialization retries cannot create duplicate payment or audit effects or exceed the invoice balance.
- Tenant foreign keys and route authorization continue to enforce institution membership, institution isolation and applicable campus limits.
- Historical data and deployed schema are assessed before any unique constraint migration; no unverified duplicate is silently deleted or rewritten.
- Tests use isolated fixtures/test database and do not alter existing school data or production.

## 9. Approval record

**Decision: APPROVED.** The project owner explicitly approved the recommended D-06 architecture on 2026-12-06. This approves the policy architecture only. It does not authorize application implementation, Prisma schema changes, SQL, migrations, database operations, configuration changes or production activation.

| Field | Recorded value |
|---|---|
| Owner decision | APPROVED |
| Approval date | 2026-12-06 |
| Approval basis | Explicit project-owner approval in the project decision process |
| Implementation authorization issued by this decision | NO |

