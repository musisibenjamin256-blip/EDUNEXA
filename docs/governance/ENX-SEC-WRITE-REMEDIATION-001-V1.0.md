# ENX-SEC-WRITE-REMEDIATION-001 V1.0

## Attendance and Finance Write-Route Security Remediation Specification

| Field | Value |
|---|---|
| Status | **APPROVED** |
| Approval date | 2026-12-06 |
| Routes | `POST /api/attendance`, `POST /api/fees`, `POST /api/fees/:id/payments` |
| Approved governing decisions | D-04 (role gates), ENX-SEC-WRITE-DEC-005 V1.0 (D-05), ENX-SEC-WRITE-DEC-006 V1.0 (D-06) |
| Implementation authority | **NONE** — separate explicit authorization is required |
| Scope | Specification for the three routes only; no source, schema, database, deployment or production changes are authorized |

## 1. Purpose and status boundary

This document consolidates six reported remediation items (R-01 through R-06) and the approved D-06 uniqueness architecture. The project owner approved this consolidated specification as a whole on 2026-12-06. This approval does not authorize implementation. Existing D-04, D-05 and D-06 approvals remain in force and are not changed by this specification.

The current route implementation was reported as implemented and static checks were reported as passed, but the register records the work as **IMPLEMENTED — AWAITING VERIFICATION**, not accepted. An independent read-only review recorded six findings. This specification does not claim those findings are resolved or independently re-tested.

## 2. Decision-source verification

The verification below compares each requested item with the accessible decision and governance records. `UNVERIFIED` means the detailed approved source text was not available in the inspected project documentation; it does not negate a status supplied by the project owner.

| Requirement | Accessible controlling source | Alignment result |
|---|---|---|
| R-01 Institution-level role authorization | D-04 is recorded as **APPROVED** in `EDUNEXA_PROJECT_CONTROL_REGISTER.md`; route-specific roles are enumerated there per owner-approved decision. | **VERIFIED against the recorded D-04 decision.** Preserve both independent cumulative gates and the exact route allowlists in §3.1. The original standalone D-04 decision document was not found; approval date remains `UNVERIFIED` in the register. |
| R-02 Attendance date normalization | Owner revalidation recorded in §2.3; original ENX-SEC-WRITE-001 V1.0 remains unavailable. | **APPROVED — 2026-12-06.** The proposal was approved as written. Approval settles this policy decision only. |
| R-03 Institution-wide payment-reference safeguards | Approved D-05 §4 principles 7–10 and approved D-06 §§1, 4.2–4.4. | **VERIFIED with namespace qualification.** Uniqueness is institution-wide within the explicitly approved source/provider/account namespace, not a single global string namespace that would conflate unrelated sources. One external provider transaction cannot be applied to multiple invoices by default. |
| R-04 Reject payment on waived invoice | Owner revalidation recorded in §2.3; original ENX-SEC-WRITE-001 V1.0 remains unavailable. | **APPROVED — 2026-12-06.** The proposal was approved as written. Approval settles this policy decision only. |
| R-05 Payment reference and idempotency compatibility | Approved D-05 §§4–8 and §5; approved D-06 §§1 and 4.1–4.4. | **VERIFIED.** Manual/offline payments may omit an external reference but require internal idempotency; stable same-intent retries replay the original result; external references remain separate. Existing client compatibility is unverified and requires a transition plan. |
| R-06 Audit-reference minimization | Approved D-05 principle 12; owner revalidation recorded in §2.3; original ENX-SEC-WRITE-001 V1.0 remains unavailable. | **APPROVED — 2026-12-06** for this route-specific disposition. D-05's broader audit-privacy policy remains approved. Approval settles this policy decision only. |
| D-06 Durable transaction-level uniqueness | Approved `ENX-SEC-WRITE-DEC-006 V1.0`, approval date 2026-12-06. | **VERIFIED.** The architecture in §3.7 preserves the approved namespace, idempotency, no-default-split, concurrency and separate-authorization safeguards. |

### 2.1 Read-only recovery and search record

The project workspace was searched by filename and text for the exact identifier, punctuation/spacing variants, and the document title. The search included hidden and ignored files, governance and project documentation, the `EDUNEXA_RECOVERY_20261204` archive folder, source and schema backups, ZIP archive entry names and text entries, and available Word/PDF-style document paths. No `ENX-SEC-WRITE-001 V1.0` source document, filename variant, or archived copy was found. At the time of that search, the only exact-ID mentions were in the submitted consolidated draft and `EDUNEXA_PROJECT_CONTROL_REGISTER.md`; those references record the owner-supplied approved status and title but are not the source document or its complete original requirements. The scanned ZIP archives contained no matching document entry or matching text. No repository `.git` directory was present in the workspace listing, so no repository history could be searched. No candidate identity, version, original approval record, or additional original requirement can therefore be verified.

### 2.2 Traceability status

The source document was not recovered. The project owner explicitly revalidated and approved R-02, R-04 and R-06 exactly as written in §2.3 on 2026-12-06. Those item approvals did not by themselves approve this consolidated specification as a whole; the owner separately approved the complete specification on 2026-12-06 as recorded in §8. Neither action reconstructs the missing ENX-SEC-WRITE-001 V1.0 text. The source artifact identity and its original approval record remain unverified.

The missing ENX-SEC-WRITE-001 text has not been reconstructed or inferred. The R-02/R-04/R-06 revalidation decisions apply only to the owner-supplied policy text below. The later whole-specification approval is recorded in §8 and does not grant implementation authorization.

### 2.3 Formal owner revalidation decisions

#### R-02 — Attendance calendar-day normalization

**Status: APPROVED — 2026-12-06.** The project owner explicitly approved R-02 exactly as proposed below.

**Approved policy:** Attendance represents one calendar-day record per student. Different timestamps belonging to the same attendance calendar day must not create multiple attendance records. Define an unambiguous accepted date format and canonical storage semantics, accounting for institution timezone configuration. Do not assume existing client compatibility without inspection.

**Verified existing behavior:** `server/src/index.js:1464-1481` accepts a non-empty date string, constructs a JavaScript `Date`, and rejects only an invalid timestamp. The handler does not canonicalize to an institution-local calendar day before using the value. `server/prisma/schema.prisma:556-566` stores `date` as `DateTime` and declares uniqueness on `(studentId, date)`, which distinguishes different timestamp values. The current client UI declares a date field (`client/src/App.jsx:579-582`), but this inspection did not verify the submitted serialization or compatibility with a stricter accepted format.

**Compatibility, data-preservation and audit implications:** Inspect actual first-party request serialization and any external clients before selecting the accepted format. Resolve institution timezone configuration and behavior for date-only input, offsets, daylight-saving transitions, and legacy timestamps before implementation. Equivalent day values must converge on one canonical persisted key. Existing attendance rows must not be deleted or silently rewritten; possible same-day collisions in historical timestamps require a separate read-only assessment and explicit resolution/authorization. Audit dates must represent the same canonical attendance day as the stored record.

**Acceptance criteria:**

- A documented accepted input format and institution-timezone rule are approved before implementation.
- Multiple timestamps resolving to the same institution attendance day for one student produce/update one canonical attendance record.
- Invalid, ambiguous, or unsupported date values are rejected without writes.
- Existing client behavior is inspected and a compatibility plan is recorded; no compatibility is assumed.
- Existing attendance rows are preserved unless any remediation is separately reviewed and authorized; collision handling is explicit and non-destructive.
- Tests cover timezone boundaries and equivalent same-day timestamps using isolated non-production data.

**Approval record:** Explicit owner approval, 2026-12-06. Approved exactly as proposed; no additional condition or amendment supplied.

#### R-04 — Reject payment attempts on waived invoices

**Status: APPROVED — 2026-12-06.** The project owner explicitly approved R-04 exactly as proposed below.

**Approved policy:** Reject payment attempts against `WAIVED` invoices. A rejected attempt must not create a `FeePayment` record, alter invoice status or balance, or create payment-success audit records. Preserve existing records.

**Verified existing behavior:** `InvoiceStatus` includes `WAIVED` (`server/prisma/schema.prisma:62-67`). In `server/src/index.js:1735-1777`, payment handling loads an invoice and calculates balance but does not reject `WAIVED`; it may create a `FeePayment` and set the invoice to `PART_PAID` or `PAID`. Payment and invoice audit rows are created later in the same transaction (`1779-1802`).

**Compatibility, data-preservation and audit implications:** Legitimate payment flows against waived invoices, if any, must be reviewed before activation; no exception is currently asserted. A rejected attempt must not alter existing payment, invoice or balance data and must not emit a payment-success or invoice-success audit record. This proposal does not prohibit a separately defined security log for a rejected attempt; such a log must not claim a payment occurred and requires a defined audit policy. Existing waived invoices and their histories remain unchanged.

**Acceptance criteria:**

- A payment attempt for a `WAIVED` invoice is rejected before any financial write.
- No `FeePayment` is created, invoice status/balance remains unchanged, and no payment-success or invoice-success audit row is created.
- Existing payments and invoice history remain preserved.
- Tests verify the rejection and absence of side effects in isolated non-production data, including concurrent attempts.
- Any exception for legitimate business workflows is explicitly decided before implementation; none is inferred here.

**Approval record:** Explicit owner approval, 2026-12-06. Approved exactly as proposed; no additional condition or amendment supplied.

#### R-06 — Minimize external references in audit details

**Status: APPROVED — 2026-12-06.** The project owner explicitly approved R-06 exactly as proposed below.

**Approved policy:** Do not store full external payment references in audit details. Retain the internal payment identity and only the minimum masked or non-sensitive reference metadata necessary for traceability. Preserve the full reference in the authorized payment record, subject to appropriate access controls.

**Verified existing behavior:** `server/src/index.js:1762-1791` stores the submitted reference in `FeePayment.reference` and also copies the full value into the payment-create audit `details`. The audit row separately records actor, institution, action, entity and payment ID (`1779-1791`). D-05 principle 12 independently approves omitting or masking full external references in general audit details unless an approved audit need requires them. The route-specific R-06 disposition was explicitly revalidated and approved on 2026-12-06.

**Compatibility, data-preservation and audit implications:** Keep the full reference in the authorized payment record for reconciliation; control access there under existing financial-record authorization. Retain payment ID, invoice ID, institution, actor, action and timestamp needed to correlate the audit event. Choose a masking rule that does not make the audit stream a second store of the full reference. Do not rewrite or delete historical audit details as part of this proposal; any historical redaction requires separate review and authorization. Reconciliation workflows must continue to use the authorized payment record.

**Acceptance criteria:**

- New general audit details never contain the full external payment reference.
- Audit records preserve internal payment identity and required actor, institution, resource and action context.
- Any reference metadata in audit details is demonstrably masked or non-sensitive under an approved rule.
- Full reference remains available only from the authorized payment record under appropriate access controls.
- Existing audit and payment records are preserved; no historical redaction is performed without separate authorization.
- Tests inspect audit payloads for leakage and verify reconciliation data remains available through authorized payment access.

**Approval record:** Explicit owner approval, 2026-12-06. Approved exactly as proposed; no additional condition or amendment supplied.

## 3. Consolidated requirements

### 3.1 R-01 — Institution-level role authorization (D-04)

The global-role allowlist and the verified active institution-membership role are independent, cumulative authorization gates. A request must pass both. Resolve institution context from verified authenticated membership; enforce tenant isolation and applicable campus restrictions. `SUPER_ADMIN` remains a distinct global role, not an `InstitutionRole`, and never bypasses membership, institution isolation or campus restrictions.

Preserve the approved institution-role permissions:

| Route | Institution roles permitted under D-04 |
|---|---|
| `POST /api/attendance` | `INSTITUTION_ADMIN`, `DIRECTOR`, `HEADTEACHER`, `DOS`, `TEACHER`, `SECRETARY` |
| `POST /api/fees` | `INSTITUTION_ADMIN`, `DIRECTOR`, `HEADTEACHER`, `BURSAR` |
| `POST /api/fees/:id/payments` | `INSTITUTION_ADMIN`, `DIRECTOR`, `BURSAR` |

Keep the existing global allowlists unchanged:

| Route | Existing global `Role` allowlist |
|---|---|
| `POST /api/attendance` | `SUPER_ADMIN`, `DIRECTOR`, `HEADTEACHER`, `DOS`, `TEACHER`, `SECRETARY` |
| `POST /api/fees` | `SUPER_ADMIN`, `DIRECTOR`, `HEADTEACHER`, `BURSAR` |
| `POST /api/fees/:id/payments` | `SUPER_ADMIN`, `DIRECTOR`, `BURSAR` |

### 3.2 R-02 — Attendance date normalization

Treat attendance as a calendar-day record. Validate the submitted value and canonicalize it to the agreed attendance date before querying/upserting, comparing duplicates or writing audit details. Equivalent representations of the same attendance day must resolve to the same persisted date and unique key; invalid dates must be rejected. Do not accept an arbitrary timestamp whose time or offset changes the day key unpredictably.

The school/institution timezone and accepted input formats are not established by the accessible approved decision text. Resolve and document those rules before implementation. Do not silently assume the server timezone.

### 3.3 R-03 — Institution-wide payment-reference safeguards

Enforce duplicate detection across all invoices in the authenticated institution within an explicit reference namespace. Do not limit duplicate checks to payments already attached to the requested invoice.

Apply D-05/D-06 identifier separation:

- Internal idempotency key: institution-scoped and unique for payment submissions; used to replay the original result on a same-key/same-intent retry.
- External provider transaction ID: separate field/identity, unique within institution + provider + provider-account/merchant namespace.
- Bank/manual receipt references: preserve when present and compare only within a documented source namespace; do not conflate them with internal idempotency keys or claim provider verification.
- A provider transaction is associated with one invoice by default. Split allocation is excluded unless separately approved.
- Legitimate separate events remain separate. Do not infer duplication from amount/method/time similarity.

### 3.4 R-04 — Reject payments on waived invoices

Before accepting or recording a payment, reject an invoice whose status is `WAIVED`. The rejection must create no payment, invoice status change, balance effect or payment-creation audit event. Do not expand this rule to other invoice states without a separately approved requirement. The precise approved-source text is unavailable as noted in §2.

### 3.5 R-05 — Payment-reference and idempotency compatibility (D-05)

Preserve the approved D-05 policy:

- Every payment has a stable EduNexa identity and a stable internal idempotency key reused across retries.
- Same key plus same intent returns the original payment result without a second payment, invoice transition or duplicate creation audit. Same key plus materially different intent is rejected.
- External references are separate from internal keys. Manual cash/offline payments are supported without an external reference; bank references are preserved when available; future providers retain provider identity and transaction ID.
- Provider success is established by verified server-to-server notification or server-side provider verification, not a browser claim.
- Financial writes, invoice status/balance, idempotency result and audit event are atomic.
- General audit details omit or mask full external references unless an approved audit need requires them.

Compatibility requirements: the current `FeePayment.reference` is nullable, while the current payment route requires a non-empty reference. The repository inspection found no first-party payment-recording caller; external/untracked clients are **UNVERIFIED**. Do not make an external reference mandatory for manual payment. Before activation, define a compatible request transition that introduces an internal idempotency key while allowing the external reference to be absent where appropriate; document validation, rollout/versioning and client communication. No compatibility behavior is implemented by this specification.

### 3.6 R-06 — Audit-reference minimization

Audit entries must retain institution, actor, action and payment/invoice resource identifiers needed for accountability. Do not put a full bank, receipt or provider transaction reference in general audit `details`; omit it or mask it. Keep the full reference in the payment record for authorized reconciliation. Any exception must have a specific approved audit need and least-privilege access. Do not include payment credentials, tokens or other secrets in audit data.

### 3.7 D-06 — Durable transaction-level uniqueness architecture

Implementations designed under separate authority must satisfy the approved D-06 architecture:

1. Enforce database uniqueness for `(institutionId, idempotencyKey)` and persist a canonical request fingerprint. A same-key/same-fingerprint replay resolves to the original result; a mismatched fingerprint conflicts.
2. Store external provider/source, provider transaction ID and provider account/merchant namespace separately from internal identity and key. Enforce uniqueness on `(institutionId, provider, providerAccountNamespace, externalTransactionId)` for provider-confirmed transactions. Define null/empty handling and source-specific normalization before schema design.
3. One provider transaction maps to one invoice by default. Split allocation requires a separate approval and a one-transaction/multiple-allocation design with auditable amount controls.
4. Database uniqueness is the final cross-request/cross-process arbiter. Serializable transactions and bounded retries complement it for balance and state consistency; they do not replace it. On unique conflict, resolve the existing scoped record, compare its fingerprint, and replay or reject; never blindly retry a new insert.
5. Keep payment, invoice balance/status, idempotency result and audit changes atomic. An idempotent replay must not create a second payment or duplicate creation audit.
6. Preserve tenant-scoped authorization, verified membership, campus restrictions and composite tenant relationships. Identifiers cannot bypass invoice ownership checks.
7. Historical data distribution, deployed schema/migration state and database engine/version are **UNVERIFIED**. Assess compatibility before any separately authorized migration; do not rewrite or delete historical data without explicit authority.

## 4. Shared security and consistency controls

- Derive institution and campus context from verified active membership, never from unverified body identifiers.
- Resolve students and invoices under the authenticated institution; resolve campus access against the actual student/invoice campus.
- Use database transactions for payment creation, invoice status/balance effects, idempotency result and audit events.
- Prevent overpayment and preserve consistent partial/paid/waived states under concurrency. Do not turn a waived invoice into `PART_PAID` or `PAID`.
- Use audit actions/resources that identify actor, institution and affected record, without retaining full external references in general audit details.
- Preserve all existing global role allowlists and D-04 institution-role permissions.

## 5. Schema and operational boundary

The current Prisma model does not declare an internal idempotency key, provider-specific transaction ID or corresponding uniqueness constraints. The existing nullable `FeePayment.reference` field cannot by itself enforce D-05/D-06 semantics. Schema changes may be required, but this specification does not propose an applicable migration or assert that the live database is in the state described by repository files.

Any source changes, Prisma schema/client generation, SQL, migration, database read/write, provider integration, environment/configuration, infrastructure, deployment or production activation require separate explicit authorization. No implementation authority is issued here. Testing, when separately authorized, must use isolated fixtures/non-production systems and must not modify existing school data or production.

## 6. Verification and acceptance criteria for future authorized work

- Authorization tests prove both global and institution-role gates, verified membership, institution isolation and actual-campus restrictions for each route; preserve the exact allowlists in §3.1.
- `POST /api/fees` tests prove the student belongs to the authenticated institution and authorized campus; out-of-scope students produce no invoice or success-audit record. Invoice creation and its audit record commit atomically, and a failed transaction leaves neither partial effect.
- Attendance tests prove canonical same-day handling across accepted input representations and rejection of invalid/ambiguous values under the approved timezone rule.
- Payment-reference tests cover duplicates across invoices within and outside the correct institution/provider/account namespace, nullable manual references and distinct legitimate payments.
- Waived-invoice requests produce no payment, balance/status change or payment-creation audit.
- Idempotency tests cover lost-response replay, same key/same intent, same key/different intent, provider duplicates, concurrent submissions and serialization retries.
- Payment and invoice statuses remain consistent for partial payment, full payment, overpayment attempts and waived invoices.
- Audit evidence identifies institution, actor, resource and action while omitting/masking full references.
- Historical data and deployed schema are assessed before any constraint migration; all tests run in isolated non-production data.
- Independent security review and owner acceptance are recorded before marking implementation `VERIFIED` or `ACCEPTED`.

## 7. Approval status and separate implementation authorization

This consolidated specification is **APPROVED** as a requirements and remediation baseline. R-02, R-04 and R-06 were individually approved as policy decisions on 2026-12-06. This specification approval does not authorize source changes, schema changes, SQL, migrations, database operations, configuration changes, deployment or production activation. D-04, D-05 and D-06 remain approved.

Implementation remains subject to a separately reviewed implementation plan and explicit implementation authorization. Any later authorization must separately specify the files/routes, schema/migration authority if any, permitted test environment and data-preservation safeguards. No implementation authorization is issued by this decision.

## 8. Approval record

**Decision: APPROVED.** The project owner explicitly approved `ENX-SEC-WRITE-REMEDIATION-001 V1.0` as a whole on 2026-12-06.

| Field | Recorded value |
|---|---|
| Decision | APPROVED |
| Approval date | 2026-12-06 |
| Scope of approval | Consolidated remediation specification and requirements baseline only |
| Implementation authorization | NO — separate explicit authorization is required |

