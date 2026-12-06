# ENX-SEC-WRITE-IMPLEMENTATION-002 V1.0 — DRAFT

## Implementation Plan and Verification Strategy

| Field | Value |
|---|---|
| Status | **PROPOSED — FOR OWNER REVIEW AND APPROVAL** |
| Basis | Approved `ENX-SEC-WRITE-REMEDIATION-001 V1.0` and approved decisions D-04, D-05 and D-06 |
| Preparation authority | Documentation and planning only |
| Implementation authority | **NONE** |
| In-scope routes | `POST /api/attendance`, `POST /api/fees`, `POST /api/fees/:id/payments` |
| Data rule | Preserve existing Caring Heart school records; no test or implementation may target production or the existing school database without separate explicit authorization |

## 1. Purpose and authorization boundary

This plan sequences implementation and verification of R-01 through R-06 and D-04/D-05/D-06. The project owner authorized preparation of this plan only. Approval of this plan, if granted, will still not authorize implementation. Application changes, Prisma schema/client changes, SQL, migrations, database reads/writes, new dependencies, client changes, deployment and production activation require a separate explicit implementation authorization naming the allowed files, operations and test environment.

The approved remediation specification remains the controlling requirements baseline. This plan does not change its policy. The missing original `ENX-SEC-WRITE-001 V1.0` remains unrecovered; R-02, R-04 and R-06 were revalidated by the owner and are recorded in the approved specification. No additional requirement is inferred from the missing document.

## 2. Current technical baseline verified by repository inspection

- The three POST handlers are in `server/src/index.js` (attendance near lines 1459–1545; invoice creation near 1623–1701; payment recording near 1702–1831).
- `server/src/middleware.js` exports `requireInstitutionContext` and `allowInstitutionRoles`. The first verifies an active user, active institution membership, and selected-campus access; the second checks the role from that verified membership. `server/src/index.js` already imports both helpers. The planned route changes should compose these existing checks with the preserved global `allowRoles` allowlists.
- `Institution.timezone` and `Campus.timezone` both exist in `server/prisma/schema.prisma`. `Attendance.date` is `DateTime` with unique `[studentId, date]`. `FeePayment.reference` is nullable; `FeePayment` has no declared internal idempotency key, provider transaction identity, or corresponding uniqueness constraints. Payment-to-invoice composite tenant relations exist.
- The current payment handler requires `reference`, checks duplicates only on the selected invoice, permits no waived-invoice-specific rejection, and includes the full reference in payment audit details. The current invoice-creation route uses an institution/campus-scoped student lookup and creates invoice plus audit in a transaction.
- `server/package.json` has no `test` script or test-runner dependency. A repository-wide filename search found no dedicated attendance/finance route test suite. Existing scripts named `setup-isolation-test` / `cleanup-isolation-test` and other database utilities are not approved for use; inspect their effects before considering them in any later plan.
- `client/src/App.jsx` declares an attendance date form field and invoice fields. The current first-party source does not show a payment-recording UI/caller. `client/src/api.js` provides a generic request helper. Exact attendance serialization and all external clients remain unverified.
- These are repository facts, not claims about deployed schema, database state, production behavior, or successful integration tests.

## 3. Work packages and proposed file/component scope

File labels: **Expected** means the implementation necessarily targets that component if separately authorized. **Conditional** means the file changes only if the named design/compatibility finding requires it and the later authorization includes it. A conditional file is not authorized by this plan.

| Package | Requirements / decision | Expected files and exact components | Main verification evidence |
|---|---|---|---|
| WP-0: Design lock and safety preflight | All | No application file change. Review final API contracts, timezone/namespace choices, safe test target, migration/backfill analysis and approval scope. | Approved design record; file/scope matrix; isolated test database identity checks; data-preservation baseline and rollback readiness evidence. |
| WP-1: Cumulative route authorization | R-01, D-04; DEC-003 | **Expected:** `server/src/index.js`, middleware chains for the three handlers. Preserve each existing global allowlist and add the exact D-04 institution-role gate. **Conditional:** `server/src/middleware.js` only if independent verification finds existing membership/campus context insufficient; any such change needs explicit file authorization. | Full global-role × institution-role matrix; active/inactive membership; SUPER_ADMIN remains global-only and cannot bypass membership, tenant or actual-campus checks. |
| WP-2: Attendance calendar-day handling | R-02 | **Expected:** `server/src/index.js`, attendance POST validation, canonical date conversion, upsert key and audit date. **Conditional:** `client/src/App.jsx` and/or `client/src/api.js` only if inspected serialization requires a compatibility change and the separate authorization includes those files. | Date-only and timestamp cases on both sides of timezone boundaries; same institution-local day maps to one record; invalid/ambiguous formats rejected; audit date matches canonical record date. |
| WP-3: Invoice ownership, waived-state and transaction behavior | R-01, R-04; approved specification §3.4 and acceptance criteria | **Expected:** `server/src/index.js`, `POST /api/fees` and `POST /api/fees/:id/payments`. Verify student ownership by institution/campus; reject `WAIVED` before financial writes; keep invoice/payment/audit effects atomic. | Out-of-institution/campus student cannot create an invoice; invoice and audit commit or roll back together; WAIVED payment creates no payment, balance/status change or success audit; existing history remains. |
| WP-4: Institution/source-scoped reference and idempotent payment handling | R-03, R-05, D-05, D-06 | **Expected:** `server/src/index.js`, payment request parsing, replay/conflict and uniqueness-conflict handling. **Expected if D-06 is enforced as approved:** `server/prisma/schema.prisma` and a new migration at `server/prisma/migrations/<new-timestamp>_payment_idempotency_uniqueness/migration.sql` (exact timestamp/name to be assigned only in an authorized migration plan). | Same-key/same-intent replay returns original result; same-key/different-intent conflicts; duplicate provider transaction across invoices blocked; distinct valid payments remain distinct; concurrent submissions do not duplicate payments/audit or overpay. |
| WP-5: Audit-reference minimization | R-06, D-05 | **Expected:** `server/src/index.js`, payment-create audit details. Preserve payment identity, invoice/resource, actor, institution and action; omit/mask external reference metadata. | Audit payload inspection confirms no full external reference; authorized payment-record access still supports reconciliation; no historical audit rows changed. |
| WP-6: Independent test and security review | R-01–R-06, D-04–D-06 | **Proposed new file:** `server/test/attendance-finance-write-routes.test.js` (new; confirm test layout/runtime before implementation). No production code/package change is presumed for tests. If the supported Node runtime or desired test harness requires package/config changes, obtain separate scope approval first. | Reproducible test report, isolated database evidence where needed, static checks, independent review findings and owner acceptance record. |

The initial implementation target is `server/src/index.js`. D-06's required database-level uniqueness safeguards are expected to require a Prisma schema and migration change, but the exact model design is not settled by this plan. Do not assume that schema, migration, middleware, client or package files are authorized until named in separate implementation authorization.

## 4. Dependencies and implementation sequence

1. **Approve this plan as a plan only.** Then prepare a separate implementation authorization with exact files/routes, permitted schema/migration work, test environment, prohibited operations, and approval limits. No work package starts before that authorization.
2. **Resolve design details before coding:** institution-versus-campus timezone precedence; accepted attendance formats and canonical storage; payment idempotency-key origin/transport/retention; canonical request fingerprint; provider/account namespace and normalization; replay response; masking metadata allowlist; audit treatment of rejected attempts; external-client compatibility; and forward/rollback migration approach.
3. **Approve test design and isolate test data.** Create/identify a dedicated disposable database that cannot resolve to the existing Caring Heart school database or production. Verify host, database name, credentials source and environment before any test connection. Use synthetic fixtures only.
4. **Perform data-preservation preflight on a separately authorized non-production copy.** Assess attendance same-day collisions, nullable/duplicate payment references and candidate uniqueness conflicts. Do not clean, rewrite or delete historical records. Any required remediation is a new explicit owner decision and scope.
5. **Build authorization and route-level tests first** for membership, role gates, tenant isolation, campus restrictions, student/invoice ownership and no-side-effect denials.
6. **Implement attendance date normalization and waived-invoice rejection** with focused transaction/side-effect tests. Do not change historical attendance or waived invoice records.
7. **Design and apply additive schema changes only in a disposable test database** if required for D-06. Validate uniqueness constraints against synthetic legacy rows with nulls and collisions. Do not run the migration against an existing school database.
8. **Implement payment identity/idempotency and namespaced external-reference handling**, then test sequential, concurrent and retry behavior, audit atomicity, and partial/full/overpayment/status consistency.
9. **Run the complete isolated test suite and independent security review.** Resolve findings and reproduce all evidence. Separate production change planning/authorization remains a later workstream.

## 5. Independent verification and test strategy

### Authorization and isolation

- Test each route against the preserved global allowlist and the approved institution-role allowlist as cumulative gates. Test a globally allowed role paired with a disallowed institution role and vice versa.
- Verify SUPER_ADMIN stays distinct from `InstitutionRole`; no active membership means denial, and no platform role bypasses campus restrictions.
- Test cross-institution student, invoice and payment identifiers; selected campus allowed/denied; actual student's/invoice's campus; forged body institution/campus fields; and missing/expired membership.
- Confirm invoice creation and payment use institution/campus context from verified middleware membership, not request-body tenant identifiers.

### Attendance and invoice creation

- Test the owner-approved accepted date format, Institution/Campus timezone boundaries, invalid/ambiguous inputs, same local day with different instants, and concurrent duplicate day submissions.
- Test student ownership for `POST /api/fees`, including wrong institution and campus, plus invoice-and-audit atomic commit/rollback using injected failure in isolated tests.
- Confirm a rejected student produces neither invoice nor success audit; an existing attendance/invoice/history row is never altered by test setup or cleanup against real data.

### Payment correctness and audit

- Test `WAIVED` rejection before any financial write and confirm no success audit; test unpaid, partial, paid and overpayment paths.
- Test same idempotency key/same fingerprint replay, same key/different payload conflict, separate legitimate payments, provider-reference collisions across invoices and namespaces, and nullable external references for manual/offline payment.
- Exercise concurrent duplicate keys, concurrent duplicate provider IDs, and concurrent partial payments with serializable retries. Assert at most one payment per idempotency/provider identity, correct invoice state/balance, and exactly one payment-create audit per committed payment.
- Inspect audit payloads for full-reference leakage; verify actor, institution, action and resource IDs remain present and that the authorized payment record retains the reference.

### Migration verification

- Use a newly created disposable database, not a copy connected to the live school database. Apply migration only after separate authorization.
- Include synthetic representative rows: null references, duplicate/ambiguous references, multiple institutions/providers, and existing invoice/payment relationships. Confirm the migration fails safely or preserves all rows until an approved conflict-resolution plan exists.
- Verify schema constraints and rollback/forward-repair procedure on the disposable database. No database integration result may be claimed from static checks alone.

No tests, migrations or database commands are authorized by this plan. Existing setup/cleanup scripts must not be run unless later inspected and explicitly approved for the isolated test environment.

## 6. Database safety and existing-data preservation

- Do not point a test, migration, seed, reset, cleanup or restore command at the existing Caring Heart school database or production. No shared `.env` or current database URL may be reused as a test target.
- Use a fresh disposable database with unmistakable test naming and separate credentials. Require a preflight guard that refuses connections unless the configured host/database match the approved test target.
- Preserve all existing student, attendance, invoice, payment and audit records. Never delete or silently normalize collisions to satisfy a new unique constraint.
- Before any authorized migration, profile conflict data on a protected non-production copy, prepare a row-count/checksum or equivalent baseline, rehearse migration and recovery, and obtain owner approval for the exact migration.
- D-06 uniqueness/schema changes and migrations are not authorized by the current plan-preparation instruction. They require separate implementation authorization and explicit test-environment controls.

## 7. Rollback and recovery safeguards

- Prefer additive, backward-compatible schema evolution and expand/contract sequencing. Do not make external `reference` non-null; D-05 permits manual/offline payments without an external reference.
- Keep application rollback compatible with additive schema until new behavior is verified. Do not drop/rename legacy fields during initial rollout. Prefer a forward repair over destructive migration rollback if new rows have been written.
- Rehearse restore from a verified backup in an isolated environment before any separately authorized production plan. Record backup age, restore point, responsible owner and recovery time objective; these values are currently **UNVERIFIED** and must be approved before production work.
- On unique conflicts or migration validation failures, stop and preserve all rows; do not auto-delete duplicates. Quarantine/conflict resolution needs an explicit owner decision and audit trail.
- A rollback of code does not authorize reversal of payment/audit records. No payment, invoice, attendance or audit deletion is part of this plan.

## 8. Acceptance criteria and required completion evidence

The future implementation is complete only when all of the following are documented and independently verified:

1. Exact global role allowlists remain unchanged and both D-04 gates pass the complete authorization matrix; verified institution membership, tenant isolation and actual-campus checks are enforced.
2. Attendance input format/timezone/canonical semantics are documented; equivalent instants for one institution attendance day converge on one row; invalid values are rejected; concurrent requests do not duplicate rows.
3. Invoice creation validates student institution/campus ownership; invoice plus audit are atomic; rejected/failed requests leave no partial financial/audit success effects.
4. `WAIVED` payment attempts create no `FeePayment`, invoice status/balance change or payment-success audit; historical records remain untouched.
5. Manual/offline payments can omit external references while requiring an internal idempotency key; existing/ external client compatibility has been inspected and a transition plan accepted.
6. Same-key/same-intent replays return the committed payment result; same-key/different-intent conflicts; provider transaction identifiers are unique in the approved institution/provider/account namespace and cannot be applied to multiple invoices by default.
7. Legitimate separate partial payments remain distinct; overpayments are prevented; invoice status, payment rows, idempotency result and audit records are consistent under concurrency and retries.
8. General audit details omit/mask full external references while preserving actor, institution, action, payment identity and invoice/resource linkage; full references remain available in the authorized payment record.
9. Any approved schema migration passes isolated compatibility, uniqueness, rollback/recovery and data-preservation checks. No claim of live-database or production testing is made unless separately authorized and performed.
10. Evidence bundle includes code diff, schema/migration review where authorized, test commands/results, isolated DB identity proof, migration rehearsal and rollback evidence, independent security review, unresolved-risk register and explicit owner acceptance.

## 9. Explicit exclusions and unresolved risks

### Exclusions

- No implementation work under this plan; no source, schema, client, SQL, migration, test, database or configuration changes are authorized by its preparation or approval.
- No Prisma client generation, dependency installation, SQL execution, migration, seed, reset, restore, database write, production operation, deployment or activation.
- No changes to routes outside the three named POST routes; no permission expansion; no SUPER_ADMIN mapping or bypass; no split-payment allocation unless separately approved.
- No historical data cleanup, audit redaction, payment reversal/deletion, or backfill without explicit separate authorization.

### Unresolved risks and assumptions

- Whether institution timezone or campus timezone governs attendance dates is unresolved; both fields exist in the current schema. The approved R-02 names institution timezone configuration, but implementation must document precedence and inspect client serialization.
- Exact D-05/D-06 schema design, idempotency-key generation/retention, fingerprint fields, provider/account namespace and normalization, migration strategy, and conflict response remain open technical design work.
- Existing historical duplicate references, attendance day collisions, database engine/version, applied migration state, backup readiness and real client inventory have not been read from a live database and remain **UNVERIFIED**.
- The repository currently has no server test script or dedicated route-test suite. Test harness and Node runtime compatibility must be confirmed without introducing a dependency or package change unless separately authorized.
- Existing route changes are reported as implemented but remain **IMPLEMENTED — AWAITING VERIFICATION** and not accepted. This plan is not evidence of implementation correctness.

## 10. Approval requested

**Requested decision:** approve, reject or return this implementation plan for revision. Approval would approve planning sequence and verification criteria only. It would not authorize any application, Prisma, SQL, migration, database, client, dependency, deployment or production work. A separate explicit implementation authorization with exact file, operation and environment scope is required before any work begins.

| Owner response | Mark one |
|---|---|
| APPROVE this implementation plan only | [ ] |
| REJECT | [ ] |
| RETURN FOR REVISION | [ ] |

Decision date: ____________________  Owner: ____________________  Conditions/comments: ____________________

