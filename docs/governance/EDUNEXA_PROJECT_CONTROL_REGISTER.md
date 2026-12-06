# EDUNEXA PROJECT CONTROL REGISTER

**Project root:** `caring-heart-school-management`  
**Register created:** 2026-12-06  
**Register purpose:** Consolidated project status, approvals, authorisations, decisions, implementation evidence, open reviews and safeguards.  
**Evidence rule:** Record source-backed facts as verified; mark unavailable or unconfirmed details `UNVERIFIED`. User-supplied project-owner decisions in the current project context are recorded as controlling instructions and identified as such.

## Current project status

**IMPLEMENTED — AWAITING VERIFICATION:** The three attendance and finance write-route changes in `server/src/index.js` have been reported as implemented by Codex. Static checks were reported as passed. An independent read-only review identified six findings. The implementation has **NOT been accepted** and is not `VERIFIED`.

The focused security remediation is currently in decision and review status. No further remediation implementation is authorised.

## Current active workstream

Govern the attendance and finance write-route remediation under `ENX-SEC-WRITE-REMEDIATION-001 V1.0`. D-04, D-05, D-06 and separately revalidated R-02, R-04 and R-06 remain approved. The consolidated specification is **APPROVED** as a requirements baseline. `ENX-SEC-WRITE-IMPLEMENTATION-002 V1.0` is prepared as a proposed plan for owner review; its preparation does not authorize implementation. Separate plan approval and a further explicit implementation authorization are required.

## Last completed milestone

**D-05 approved:** the project owner approved `ENX-SEC-WRITE-DEC-005 V1.0` on 2026-12-06. The policy approval does not authorize implementation.

**D-06 approved:** the project owner approved the recommended durable transaction-level uniqueness architecture on 2026-12-06. `ENX-SEC-WRITE-DEC-006 V1.0` records the decision. Approval does not authorize implementation.

**R-02, R-04 and R-06 approved:** the project owner explicitly approved each revalidation proposal exactly as proposed on 2026-12-06. These policy decisions do not approve the consolidated specification as a whole and do not authorize implementation.

**Consolidated specification approved:** the project owner explicitly approved `ENX-SEC-WRITE-REMEDIATION-001 V1.0` as a whole on 2026-12-06. The final approved document is `docs/governance/ENX-SEC-WRITE-REMEDIATION-001-V1.0.md`. Approval is requirements-baseline only; implementation authorization remains separate and absent.

**Implementation plan prepared:** `ENX-SEC-WRITE-IMPLEMENTATION-002 V1.0` is drafted for owner review under documentation-only preparation authority. Plan approval and implementation authorization remain outstanding.

**D-04 approved:** global-role and institution-role checks are independent, cumulative gates, with the route-specific institution-role permissions recorded below. Approval date: `UNVERIFIED`.

The original three-route implementation and reported static checks are recorded separately as `IMPLEMENTED — AWAITING VERIFICATION`; neither constitutes acceptance.

## Outstanding approvals

- Obtain separate owner approval of `ENX-SEC-WRITE-IMPLEMENTATION-002 V1.0` as an implementation plan.
- Obtain separate implementation authorization before any remediation code, schema, database or production work.
- Finalize remaining implementation design details under approved D-05 before any separately authorized implementation plan.
- Review and approve or reject `ENX-SEC-WRITE-REMEDIATION-001 V1.0`.
- Verify the six security findings are resolved before accepting the route implementation.
- Obtain the required Global Subject Registry implementation gates and explicit implementation authorisation when that workstream is next scheduled.

## Next permitted action

Decision and documentation work: obtain owner review/approval of `ENX-SEC-WRITE-IMPLEMENTATION-002 V1.0`, then obtain a separate explicit implementation authorization before any implementation activity. Approval of the consolidated specification or implementation plan does not authorize code, schema, database, SQL, migration, production, configuration or deployment work.

---

## Status vocabulary

- **APPROVED** — Explicitly approved decision, product requirement or architecture baseline. Approval does not itself authorise implementation.
- **PROPOSED** — Submitted for review; not approved and not binding as an implementation authority.
- **AUTHORISED FOR IMPLEMENTATION** — Explicit authority exists for the stated scope only. It does not extend to excluded files, systems or operations.
- **IMPLEMENTED — AWAITING VERIFICATION** — Work is reported as implemented, but required evidence/review and acceptance remain outstanding.
- **VERIFIED** — Verification evidence is recorded and satisfies the applicable acceptance criteria.
- **ACCEPTED** — The authorised owner has accepted the verified result.
- **BLOCKED** — Progress cannot continue until a stated decision, dependency or other condition is resolved.
- **UNVERIFIED** — Not confirmed by inspected project files or available evidence. Where used for approvals, the status may be supplied by the project owner while the local source artifact/date remains unavailable.

These labels are not interchangeable. In particular, `APPROVED` architecture or product requirements do not imply `AUTHORISED FOR IMPLEMENTATION`, and implementation does not imply verification or acceptance.

## Project vision and architecture baseline

### Project vision

The ratified architecture constitution describes EduNexa as a complete, intelligent school operating system intended to support institutions across jurisdictions and develop into a wider education ecosystem. It calls for a coherent shared platform that supports institutional diversity while preserving secure operations, reliable data, extensibility, integration and maintainability.

### Ratified and approved architecture

| Record | Status | Control and implementation boundary |
|---|---|---|
| `ENX-ARCH-CONST-001 V1.0` — Architecture Blueprint and Development Constitution | **APPROVED**; formally ratified 2026-12-05 in the local document | Platform-wide architecture and engineering standard. The ratification is for architecture/documentation governance; implementation, database change, SQL, migration and deployment require separate authority. |
| `ENX-GOV-ADR-REGISTER-001 V1.0` — Consolidated Architecture Decision Register | **APPROVED** architecture baseline; local register states approval date 2026-12-04 | Records 21 approved Global Governance Architecture decisions. Its local status says implementation is not authorised. |
| `ENX-GOV-CONFORMANCE-001 V1.0` — Final Architecture Compatibility and Conformance Review | **APPROVED** at documented design level; local report says implementation readiness is not established or authorised | Architecture conformance is not source-code, database, production or implementation verification. |
| `ENX-GOV-READINESS-001 V1.0` — Integrity and Operational Readiness Assessment Framework | **APPROVED** 2026-12-05 in the local document | Assessment framework only; implementation status is “Not Authorised.” |
| Global Governance Architecture V1.0 package (`docs/architecture/global-governance/V1.0/00` through `14`, plus `ENX-GOV-READINESS-001.md`) | **APPROVED** architecture baseline per the Master Architecture, ADR Register and Conformance Review | The Global Geographic Catalogue is the initial specialised catalogue in this architecture. The Shared Governance Engine coordinates governance; specialised domains retain ownership of their records and rules. The documents explicitly do not authorise implementation. |

The ADR baseline includes, among others, preservation of specialised catalogue domains, the institution adoption boundary, preservation of existing curriculum governance foundations, separation of platform audit, approval/publication controls, central permission enforcement, and defence-in-depth integrity/recovery. See `docs/architecture/global-governance/V1.0/13-CONSOLIDATED-ADR-REGISTER.md`.

### Permission architecture documents

| Record | Status | Notes |
|---|---|---|
| `EDUNEXA_PERMISSION_ARCHITECTURE.md` | **PROPOSED** for its new permission models and catalogue; exact approval status of the whole document is **UNVERIFIED** | It states that platform and institution permissions are separate and permissions attach to memberships. Its proposed model and permission assignments require review before implementation. |
| `EDUNEXA_CENTRAL_PERMISSION_CATALOGUE_V2.md` | **PROPOSED — AWAITING REVIEW AND APPROVAL** | The document expressly says it does not authorise implementation, database changes, migrations or activation. |
| `EDUNEXA_DEFAULT_ROLE_MATRIX_V2.md` | **PROPOSED / DRAFT — pending review and approval** | Role-to-permission assignments are design only and do not authorise schema, database or application enforcement changes. |
| `EDUNEXA_PERMISSION_DATA_MODEL_SPECIFICATION_V2.md` | **PROPOSED — AWAITING APPROVAL** | Data model specification only; no schema, migration, SQL or activation authority. |
| `EDUNEXA_PERMISSION_SECURITY_RULES.md` | Formal approval status **UNVERIFIED** | Contains security rules and separation-of-duties requirements; do not treat the file alone as implementation authority. |

## Attendance and finance write-route security

### Authorisations and decisions

The following status and decision facts are **APPROVED per project-owner instructions supplied in this project context**. A workspace-wide, read-only recovery search found no source file or filename variant for `ENX-SEC-WRITE-001 V1.0`; no candidate identity, version, approval record or complete approved requirement text could be verified. The approved status and title remain owner-supplied governance facts, while the source artifact and original approval record remain `UNVERIFIED`. The D-05 and D-06 decision documents are recorded in this governance folder.

| Record | Status | Scope / decision |
|---|---|---|
| `ENX-SEC-WRITE-IMPLEMENTATION-001 V1.0` | **APPROVED; AUTHORISED FOR IMPLEMENTATION** | Initial security changes to only the three POST routes listed below in `server/src/index.js`. |
| `ENX-SEC-WRITE-001 V1.0` | **APPROVED** | Attendance and finance write-route institution-isolation and security remediation specification. |
| `ENX-SEC-WRITE-DEC-003 V1.0` | **APPROVED** | SUPER_ADMIN is a distinct global/platform-level role, not an InstitutionRole. Retain SUPER_ADMIN in all three global allowlists; require verified active institution membership; no institution or campus bypass. |
| D-04, under `ENX-SEC-WRITE-REMEDIATION-001 V1.0` | **APPROVED** | Global role and institution role are independent, cumulative security gates. Each route must satisfy both applicable role permissions, in addition to membership, tenant and campus controls. Approval date: `UNVERIFIED`. |
| D-05: payment-reference, idempotency and duplicate transaction policy | **APPROVED** | `ENX-SEC-WRITE-DEC-005 V1.0` approved by the project owner on 2026-12-06. Policy only; no implementation authority is granted. Remaining design details and separate implementation authorization are outstanding. |
| D-06: durable transaction-level uniqueness safeguards | **APPROVED** | `ENX-SEC-WRITE-DEC-006 V1.0` was approved by the project owner on 2026-12-06. It requires durable institution-scoped idempotency and provider-transaction uniqueness; one provider transaction maps to one invoice by default. Policy architecture only; no implementation authority. |
| R-02 attendance date normalization, R-04 waived-invoice payment rejection, and R-06 audit-reference minimization | **APPROVED** | Project owner explicitly approved each proposal exactly as stated in §2.3 of `ENX-SEC-WRITE-REMEDIATION-001-V1.0-CONSOLIDATED-DRAFT.md` on 2026-12-06. Those item approvals did not themselves approve the consolidated specification as a whole; it was separately approved on 2026-12-06 as recorded in the following row. The original ENX-SEC-WRITE-001 V1.0 source remains unavailable. |
| `ENX-SEC-WRITE-REMEDIATION-001 V1.0` | **APPROVED** | `docs/governance/ENX-SEC-WRITE-REMEDIATION-001-V1.0.md` is approved by the project owner on 2026-12-06 as the consolidated requirements baseline. `ENX-SEC-WRITE-REMEDIATION-001-V1.0-CONSOLIDATED-DRAFT.md` is retained as the submitted review snapshot. No implementation authority is granted. |
| `ENX-SEC-WRITE-IMPLEMENTATION-002 V1.0` | **PROPOSED — FOR OWNER REVIEW AND APPROVAL** | `docs/governance/ENX-SEC-WRITE-IMPLEMENTATION-002-V1.0-DRAFT.md` is a controlled implementation plan and verification strategy. The owner authorized its preparation only. Approval of the plan will not itself authorize implementation. |

### Approved route permissions under D-04

The existing global allowlist and the approved institution-role permission are separate checks. The approved membership roles below are supplied by the project owner; they are not inferred from matching enum names.

| POST route | Existing global `Role` allowlist — preserve unchanged | Approved `InstitutionRole` permission |
|---|---|---|
| `/api/attendance` | `SUPER_ADMIN`, `DIRECTOR`, `HEADTEACHER`, `DOS`, `TEACHER`, `SECRETARY` | `INSTITUTION_ADMIN`, `DIRECTOR`, `HEADTEACHER`, `DOS`, `TEACHER`, `SECRETARY` |
| `/api/fees` (invoice creation) | `SUPER_ADMIN`, `DIRECTOR`, `HEADTEACHER`, `BURSAR` | `INSTITUTION_ADMIN`, `DIRECTOR`, `HEADTEACHER`, `BURSAR` |
| `/api/fees/:id/payments` | `SUPER_ADMIN`, `DIRECTOR`, `BURSAR` | `INSTITUTION_ADMIN`, `DIRECTOR`, `BURSAR` |

`SUPER_ADMIN` remains in each global allowlist, is not an `InstitutionRole`, and gains no membership, institution or campus bypass. Its global-role check and the route's approved institution-role check are not interchangeable; the owner-approved D-04 defines them as cumulative gates.

### Implementation and review state

**Routes in scope:**

1. `POST /api/attendance`
2. `POST /api/fees`
3. `POST /api/fees/:id/payments`

**Implementation status: IMPLEMENTED — AWAITING VERIFICATION.** Codex reported changes in `server/src/index.js` and reported that static checks passed. Those checks have not been independently reproduced in this register. No database integration test is claimed. The implementation has **NOT been accepted**.

An independent read-only review identified six findings:

1. The current route guards check the global token role plus membership existence, but do not enforce the D-04 institution-role permission list.
2. Attendance accepts arbitrary parseable timestamps and does not canonicalise a calendar date before using the unique `(studentId, date)` key.
3. Duplicate payment-reference detection is limited to payments on the same invoice; the current model has no unique payment-reference constraint.
4. Payment recording does not reject a `WAIVED` invoice before changing its status to `PART_PAID` or `PAID`.
5. Payment reference is now required at the route boundary although the existing `FeePayment.reference` field is nullable. Current visible `client/src` code has attendance and invoice-creation callers but no payment-recording caller; compatibility with external or untracked payment clients is `UNVERIFIED`.
6. The full payment reference is copied into audit details; its sensitivity and audit-reader exposure are `UNVERIFIED`.

These are recorded findings, not accepted remediation designs. Their final dispositions belong in the approved remediation record. No code changes to resolve them are authorised yet.

### Final controlled review of the consolidated remediation specification

**Review outcome: READY FOR SEPARATE EXPLICIT OWNER APPROVAL.** Final controlled review completed on 2026-12-06 against `ENX-SEC-WRITE-REMEDIATION-001-V1.0-CONSOLIDATED-DRAFT.md`, this register, the recorded ENX-SEC-WRITE-DEC-003/D-04 decisions, `ENX-SEC-WRITE-DEC-005 V1.0` and `ENX-SEC-WRITE-DEC-006 V1.0`.

**Decision alignment:** R-01 matches the recorded D-04 cumulative global-role and institution-role gates, route-specific role lists, and the separate SUPER_ADMIN/no-bypass decision recorded under DEC-003. R-02, R-04 and R-06 match the owner-revalidated policies approved on 2026-12-06. R-03 and R-05 preserve D-05/D-06 reference namespace, idempotency, external-reference separation, no-default-split, replay and audit-privacy policies. D-04, D-05 and D-06 remain recorded as approved. The missing original `ENX-SEC-WRITE-001 V1.0` remains unavailable; owner revalidation settles R-02/R-04/R-06 policy wording, but does not establish the missing document's identity, version or other text.

**Acceptance-criteria review:** Criteria exist for R-01 through R-06 and D-06 and are testable using isolated non-production data. The initial coverage gap for `POST /api/fees` was resolved by adding an explicit §6 criterion: the student must belong to the authenticated institution and authorized campus; out-of-scope students create no invoice or success-audit record; invoice and audit creation are atomic; and transaction failure leaves neither partial effect. No policy conflict remains in the reviewed requirements.

**Specification resolution:** The identified acceptance-criteria gap has been resolved in §6 of the consolidated draft and rechecked against the three-route scope. No further documentary resolution is required before separate owner approval of the consolidated specification.

**Technical dependencies and implementation risks (not implementation authority):**

- R-02 needs an accepted input format and canonical storage rule. The Prisma schema declares `Institution.timezone` (default `Africa/Kampala`) and also `Campus.timezone`; choose and document which governs attendance day resolution and inspect actual client serialization before implementation. Existing historical timestamps may collide when normalized; preserve all records and require a separately authorized assessment/resolution.
- R-03/R-05/D-06 require implementation design for idempotency-key generation/transport, request fingerprint fields, replay response, provider/account namespace normalization, and nullable manual/bank references. Durable uniqueness likely requires separately authorized schema/index work and a historical-data assessment; live database state is unverified.
- R-06 requires a concrete allowlist/masking rule for audit reference metadata and approved access paths to the full payment reference. Existing audit rows must not be rewritten without separate authorization.
- R-04's approved policy prohibits financial side effects on waived invoices. Any logging of rejected attempts must remain distinct from payment-success audit and be designed explicitly.
- The current route implementation remains `IMPLEMENTED — AWAITING VERIFICATION`, not accepted. This document review is not evidence that implementation safeguards have been implemented or tested.

**Approval boundary:** The consolidated specification remains proposed until the owner explicitly approves it as a whole. D-04/D-05/D-06 and R-02/R-04/R-06 are approved policy decisions. Approval of the consolidated specification would still not authorize code, schema, migration, database, configuration or production work; separate implementation authorization remains required. The technical dependencies listed above must be resolved in a separately reviewed implementation design before authorization.

## Global curriculum architecture and Global Subject Registry

### Programme status and evidence boundary

**APPROVED per project-owner context:** the global curriculum architecture and Global Subject Registry programme are approved architectural/product direction. The priority is to return to the Global Subject Registry after the focused attendance/finance security remediation is verified and accepted.

The local `EDUNEXA_CURRICULUM_MASTER_PLAN.md` describes a multi-institution school operating system supporting different curriculum authorities, curricula and versions across institutions and campuses. It covers official curriculum catalogues, immutable versions, institutional adoption, campus and grade-scoped subject offerings, student subject enrolment, controlled subject-change workflows, curriculum transitions, permissions, audit and data integrity. The file has no explicit approval metadata. The standalone Global Subject Registry programme charter, its document ID/version, and its specific approval record were not found during this inspection; these details are **UNVERIFIED**. The approval status above comes from supplied project-owner context.

The curriculum implementation tracker currently displays unchecked items across its listed capabilities. That tracker is project evidence, but it does not account for later unrecorded work; current implementation of the Global Subject Registry is therefore **UNVERIFIED**, not assumed complete or absent.

### Curriculum programme stages

The local curriculum master plan lists these implementation stages:

1. Security and configurable permissions.
2. Curriculum catalogue and version governance.
3. Review, approval and publication.
4. Institutional adoption.
5. Subject-selection rules and offerings.
6. Student subject enrolment.
7. Subject-change workflows.
8. Curriculum version transitions.
9. Audit, database integrity and API hardening.
10. User interfaces and comprehensive testing.

The project-owner priority is to return to the Global Subject Registry after the focused security remediation. No Global Subject Registry implementation scope is authorised by this register.

### Mandatory project approval gates

`ENX-ARCH-CONST-001 V1.0`, section 14, defines risk-appropriate gates. Architecture approval alone does not authorise implementation:

| Gate | Required control |
|---|---|
| 0 — Discovery and preservation | Inspect existing architecture, code, configuration and documentation; preserve approved decisions; identify dependencies, constraints, risks and unknowns. No destructive operation during discovery. |
| 1 — Domain and requirements approval | Define purpose, scope, functional/non-functional requirements, domain ownership, actors, permissions, context, exclusions and acceptance criteria. |
| 2 — Architecture approval | Approve boundaries, dependencies, data ownership, APIs, security/privacy, failure/recovery and required ADRs. |
| 3 — Technical and implementation plan approval | Define work breakdown, affected files, database/migration impact, dependencies, test gates, recovery, release/rollback and owners. |
| 4 — Explicit implementation authorisation | Explicitly state which source, package, schema, SQL, database, infrastructure, integration and deployment categories are authorised. Approval of one category does not grant another. |
| 5 — Verification and acceptance | Demonstrate required automated tests, security, tenant isolation, data integrity, contract checks, documentation and acceptance criteria; record known risks. |
| 6 — Release and operational readiness | Obtain release approval and verify configuration, backup/recovery, monitoring, ownership and recovery procedures. |
| 7 — Post-release review | Review outcomes, defects, incidents, security/integrity findings, operations and required architecture/documentation updates. |

The master curriculum plan also requires separate restored-database migration testing, migration review, verified backups and explicit approval before database changes. These controls apply if relevant to a future authorised work item; they do not authorise database activity.

### Caring Heart data-preservation requirements

The curriculum master plan records these preservation requirements. They are not evidence that any current database values were inspected in this documentation task:

- Preserve operational subjects History and Political Education (`HIS`), ICT, and Mathematics (`MTC`).
- Preserve all nine existing `ClassSubject` assignments across Senior 1, Senior 3 and Senior 4.
- Preserve four curriculum education-level records and sixteen grade-level records.
- Preserve the 2027 academic year and its stated 1 February 2027 start date.
- Do not duplicate operational subjects or automatically assign existing classes/students to curriculum grades.
- Preserve historical results, source references and adoption history through any separately approved work.

The master plan describes the NCDC catalogue as a working draft, not an officially verified published catalogue.

## Product requirement: platform payments

`ENX-PROD-PAYMENTS-001 V1.0` is **APPROVED as a product requirement only** per project-owner context. It is **not** implementation authorisation and grants no authority to change application code, schema, database, payment providers, configuration, infrastructure or production.

The source document and detailed requirement text were not found in the inspected project files. Its approval date, exact requirements, scope and acceptance criteria are **UNVERIFIED**. Record those details from the authoritative product document before planning implementation.

## Other project records and work status

| Record | Current control status / evidence |
|---|---|
| `EDUNEXA_IMPLEMENTATION_TRACKER.md` | Existing checklist. It says never to mark a requirement `VERIFIED` without evidence; its listed curriculum/security items are unchecked. Treat as tracker evidence, not a complete current code audit. |
| `EDUNEXA_CURRICULUM_MASTER_PLAN.md` | Curriculum and subject-selection plan; approval metadata is absent locally (`UNVERIFIED`); the owner has separately supplied that the global curriculum architecture/programme is approved. |
| `EDUNEXA-SECURITY-FINAL-INSPECTION.txt` | Existing inspection record was found. Its age, completeness and relationship to the current six route findings are `UNVERIFIED`; it is not evidence of current route acceptance. |
| `docs/architecture/global-governance/V1.0/13-CONSOLIDATED-ADR-REGISTER.md` | Approved architecture decision register; explicitly says its programme approval does not authorise implementation. |
| `docs/architecture/global-governance/V1.0/14-FINAL-CONFORMANCE-REVIEW.md` | Architecture-level conformance only; not a source audit, database audit, penetration test, migration rehearsal or implementation review. |

No project-wide list of accepted application features or current production-release status was established during this documentation inspection. Those details are **UNVERIFIED**.

## Scope restrictions and data-preservation safeguards

These restrictions apply unless a later, explicit authorisation names a narrower or expanded scope and allowed operation categories:

- Never infer implementation authority from product requirement or architecture approval.
- Change only files and routes explicitly authorised for a work item. Do not modify unrelated APIs or files.
- For the current write-route remediation, the initial authorisation was limited to the three POST routes in `server/src/index.js`; no further remediation changes are authorised yet.
- Do not modify Prisma schema, generate Prisma clients, run SQL, perform migrations, seed, reset, restore, or write to existing school databases without a separate explicit authorisation.
- Do not modify frontend, environment/configuration, dependencies, infrastructure or production as part of the current security remediation.
- Tests must not write to existing school data or production. Static checks are not database integration evidence.
- Preserve existing school records and approved architecture; avoid destructive operations. Do not overwrite or delete governance documents when updating this register or future records.
- Keep `APPROVED`, `PROPOSED`, `AUTHORISED FOR IMPLEMENTATION`, `IMPLEMENTED — AWAITING VERIFICATION`, `VERIFIED`, `ACCEPTED` and `BLOCKED` states distinct and evidence-backed.

## Source and uncertainty register

The following source files were inspected for this register:

- `docs/architecture/00-EDUNEXA-ARCHITECTURE-BLUEPRINT-AND-DEVELOPMENT-CONSTITUTION-V1.0.md`
- `docs/architecture/global-governance/V1.0/00-MASTER-ARCHITECTURE.md`
- `docs/architecture/global-governance/V1.0/13-CONSOLIDATED-ADR-REGISTER.md`
- `docs/architecture/global-governance/V1.0/14-FINAL-CONFORMANCE-REVIEW.md`
- `docs/architecture/global-governance/V1.0/ENX-GOV-READINESS-001.md`
- `EDUNEXA_IMPLEMENTATION_TRACKER.md`
- `EDUNEXA_CURRICULUM_MASTER_PLAN.md`
- `EDUNEXA_PERMISSION_ARCHITECTURE.md`
- `EDUNEXA_PERMISSION_SECURITY_RULES.md`
- `EDUNEXA_CENTRAL_PERMISSION_CATALOGUE_V2.md`
- `EDUNEXA_DEFAULT_ROLE_MATRIX_V2.md`
- `EDUNEXA_PERMISSION_DATA_MODEL_SPECIFICATION_V2.md`
- `EDUNEXA-SECURITY-FINAL-INSPECTION.txt`

The workspace-wide read-only search used filename and text variants, included hidden and ignored files, project and recovery documentation, backups and ZIP archive entries/text. No `ENX-SEC-WRITE-001 V1.0` source or archived copy was found; available Word/PDF-style document paths were also checked and none were present. The only exact-ID mentions were governance-register/draft references. The owner subsequently revalidated and approved R-02, R-04 and the route-specific disposition of R-06 as separate policy decisions on 2026-12-06; the missing source text remains unreconstructed and its artifact details remain `UNVERIFIED`. No `.git` directory was present to search repository history. The original standalone files for `ENX-SEC-WRITE-IMPLEMENTATION-001 V1.0` and `ENX-SEC-WRITE-DEC-003 V1.0`, the Global Subject Registry programme charter, and `ENX-PROD-PAYMENTS-001 V1.0` were also not located. `ENX-SEC-WRITE-DEC-005 V1.0` and `ENX-SEC-WRITE-DEC-006 V1.0` are recorded in this folder.

## Progress log

| Date | Update | Status / evidence |
|---|---|---|
| 2026-12-06 | Created this project control register after inspecting existing project governance, architecture, security, curriculum, permission and implementation-tracker records. At initial creation D-05/D-06 were unresolved; the later D-05 approval is recorded below. | Documentation record only. No source, schema, configuration, database or production changes were made. Approval dates not supplied for other route decisions remain `UNVERIFIED`. |
| 2026-12-06 | Re-inspected the register before the D-05 proposal was prepared. D-05 and D-06 were unresolved at that point; D-05 was subsequently proposed and then approved as recorded below. | Read-only governance review. No implementation or database activity. |
| 2026-12-06 | Prepared `ENX-SEC-WRITE-DEC-005 V1.0` for D-05 from read-only payment inspection findings. It was PROPOSED at preparation; owner approval is recorded in the following entry. | Documentation only. The proposal granted no implementation authority. |
| 2026-12-06 | Recorded the project owner's approval of `ENX-SEC-WRITE-DEC-005 V1.0` dated 2026-12-06. D-05 is APPROVED; D-06 remains unresolved. | Policy decision only. No implementation authority; existing scope and data-preservation restrictions remain in force. |
| 2026-12-06 | Prepared `ENX-SEC-WRITE-DEC-006 V1.0-DRAFT` after read-only assessment of payment schema, migration source and route. D-06 is UNDER REVIEW; owner decision requested. | Documentation only. D-04 and D-05 remain approved. No source, schema, SQL, migration, database or production work authorized. |
| 2026-12-06 | Recorded the project owner's approval of the recommended D-06 architecture and finalized `ENX-SEC-WRITE-DEC-006 V1.0`. | Policy architecture only. D-04 and D-05 remain approved. No implementation authority; the consolidated remediation specification is for owner review and separate authorization. |
| 2026-12-06 | Completed a workspace-wide read-only recovery search for `ENX-SEC-WRITE-001 V1.0`, including filename/text variants, hidden/ignored project files, recovery documents, backups and archive entries/text. No source or archived copy was found. | Traceability only. R-02, R-04 and the route-specific R-06 disposition require owner revalidation or source recovery; no requirements were reconstructed and no implementation authority was issued. |
| 2026-12-06 | Added separate owner revalidation proposals for R-02, R-04 and R-06 to the consolidated remediation draft, with verified current behavior, implications and acceptance criteria. | Each proposal was initially PROPOSED — AWAITING OWNER APPROVAL. No implementation authority issued. |
| 2026-12-06 | Recorded the project owner's explicit approval, dated 2026-12-06, of R-02, R-04 and R-06 exactly as proposed in §2.3 of the consolidated draft. | Each policy decision is APPROVED. These approvals do not approve the consolidated specification as a whole and do not grant implementation authority. |
| 2026-12-06 | Cross-checked the R-02, R-04 and R-06 approval dates and statuses between the consolidated draft and this register. | Both documents agree: all three individual policy decisions are APPROVED on 2026-12-06; the consolidated specification remains PROPOSED — FOR OWNER REVIEW; no implementation authority is granted. |
| 2026-12-06 | Completed final controlled read-only review of R-01 through R-06, D-04/D-05/D-06, acceptance criteria and related governance records. | ACTION REQUIRED: add explicit `POST /api/fees` acceptance criteria for student institution/campus ownership, invoice/audit atomicity and no partial effects on failure. Technical dependencies and the missing-original-specification limitation are documented above. Not ready for separate final approval; no implementation authorization. |
| 2026-12-06 | Added `POST /api/fees` acceptance criteria to §6 of the consolidated draft and repeated the final controlled review. | Gap resolved; specification is READY FOR SEPARATE EXPLICIT OWNER APPROVAL as a whole. Technical dependencies remain prerequisites to implementation. No implementation authorization issued. |
| 2026-12-06 | Recorded the project owner's explicit approval of `ENX-SEC-WRITE-REMEDIATION-001 V1.0` as a whole and created the final approved governance copy. | Requirements baseline approved only. The submitted draft is retained as the review snapshot. No implementation authorization issued. |
| 2026-12-06 | Prepared `ENX-SEC-WRITE-IMPLEMENTATION-002 V1.0` as a controlled implementation plan and verification strategy based on the approved consolidated remediation specification. | PROPOSED — FOR OWNER REVIEW AND APPROVAL. Preparation only; no implementation authorization, code/schema/database/SQL/migration/configuration change or production operation. |

### Future update entry template

`YYYY-MM-DD — [decision, implementation, verification, acceptance or blocker]. Status: [APPROVED / PROPOSED / AUTHORISED FOR IMPLEMENTATION / IMPLEMENTED — AWAITING VERIFICATION / VERIFIED / ACCEPTED / BLOCKED]. Evidence: [document, review, test result or approval]. Scope/data impact: [explicit summary].`
