# EDUNEXA GLOBAL GEOGRAPHIC REFERENCE POLICY

## Document Control

| Attribute | Value |
|---|---|
| Document ID | ENX-GOV-GEO-POL-001 |
| Document Title | EduNexa Global Geographic Reference Policy |
| Version | 1.0 |
| Status | Approved Architecture Baseline |
| Architecture Programme | EduNexa Global Governance Architecture |
| Scope | Global Geographic Catalogue and dependent platform domains |
| Approval Date | 2026-12-04 |
| Implementation Status | Not authorised |

---

## 1. PURPOSE

This policy establishes the authoritative rules governing how EduNexa represents, identifies, classifies, relates, names, references and preserves geographic entities.

It provides a consistent geographic reference foundation for the Geographic Catalogue and all EduNexa domains that depend on geographic information.

The policy is intended to prevent inconsistent geographic identities, duplicate records, unstable references, politically biased classification, loss of historical geography and uncontrolled creation of geographic records.

The Geographic Catalogue shall serve as the centrally governed geographic reference authority for EduNexa.

## 2. POLICY SCOPE

This policy applies to:

1. Sovereign countries.
2. Territories and dependencies.
3. Special-status geographic areas.
4. Disputed and contested geographic areas.
5. Historical countries and former geographic entities.
6. Administrative subdivisions.
7. Geographic names and alternative names.
8. International geographic codes.
9. Geographic relationships and hierarchy.
10. Geographic boundary versions.
11. Geographic sources and provenance.
12. Education jurisdictions and their geographic coverage.
13. All platform domains consuming geographic references.

The policy governs geographic reference identity and authority. It does not make EduNexa the legal authority for determining sovereignty, territorial disputes or international recognition.

## 3. FOUNDATIONAL POLICY PRINCIPLES

### 3.1 Permanent Geographic Identity

Every registered GeographicEntity shall receive a permanent, globally unique internal identifier.

The identifier shall:

- Remain stable throughout the entity's lifecycle.
- Not depend on its current name.
- Not depend exclusively on an external standard code.
- Remain available after renaming or reclassification.
- Remain traceable after boundary changes.
- Not be reassigned to an unrelated entity.
- Support references from other EduNexa domains.

A geographic entity shall not be treated as a new entity merely because its name, administrative status, recognised designation or boundary changes.

Where a genuinely new entity is created, its identity relationship to any predecessor shall be explicitly recorded.

### 3.2 Geographic Identity and Classification

Geographic identity shall be distinct from classification.

An entity's permanent identity shall not be replaced when its classification changes.

Classification attributes shall describe the entity's applicable geographic or administrative characteristics, including:

- Entity type.
- Administrative level.
- Parent relationship.
- Current status.
- Historical status.
- Selectability.
- Validity period.

Classification changes shall preserve the historical record of earlier classifications.

### 3.3 Neutral Representation

EduNexa shall represent disputed geographic situations neutrally.

The existence of a geographic record shall not, by itself, imply:

- Recognition of sovereignty.
- Recognition of independence.
- Acceptance of territorial claims.
- Endorsement of an administering authority.
- Legal determination of international status.

Where a geographic situation is disputed, the catalogue shall preserve relevant factual status information, competing source positions and applicable administrative relationships without presenting an unsupported political conclusion.

### 3.4 Historical Preservation

Historical geographic entities shall remain part of the catalogue's historical record.

The platform shall not erase an entity merely because it:

- Ceases to exist as a current political unit.
- Merges into another entity.
- Splits into successor entities.
- Changes administrative status.
- Is renamed.
- Is no longer selectable for current operations.

Historical identities and relationships shall remain resolvable for historical records, institutional archives, curriculum references and reporting.

## 4. GEOGRAPHIC COVERAGE POLICY

### 4.1 Sovereign Countries

The catalogue shall support sovereign country records using recognised international reference standards and authoritative sources.

Country identity shall be independent of the current country name and external country code.

Country classification and status shall be source-backed and historically traceable.

### 4.2 Territories and Dependencies

Territories, dependencies and other non-sovereign geographic areas shall be represented where they are relevant to the global geographic reference system.

They shall not be forced into an inaccurate sovereign-country classification merely to simplify hierarchy.

Their relationships to administering states or other entities shall be represented through explicit relationship records.

### 4.3 Special-Status Areas

The catalogue shall support special-status geographic areas where evidence and reference requirements justify their inclusion.

Their status shall be described through controlled classifications, relationships and source evidence.

### 4.4 Disputed Geographic Areas

Disputed areas shall be represented using a neutral, evidence-based approach.

The catalogue shall:

1. Preserve a stable identity where a distinct geographic reference is justified.
2. Record relevant administrative and territorial relationships.
3. Preserve competing or conflicting source positions.
4. Distinguish factual administration from sovereignty claims.
5. Record the applicable status and its effective period.
6. Avoid presenting disputed status as universally settled.
7. Preserve historical changes and corrections.

### 4.5 Historical Countries and Entities

Historical countries and geographic entities shall be preserved.

The catalogue shall support:

- Former countries.
- Dissolved states.
- Historical administrative divisions.
- Renamed entities.
- Merged entities.
- Divided entities.
- Predecessor and successor relationships.

A historical entity shall remain available for historical reference even when it is not selectable for current institutional operations.

## 5. INTERNATIONAL REFERENCE STANDARDS

### 5.1 ISO 3166

EduNexa shall use ISO 3166 as an important international geographic coding reference.

The architecture shall support relevant parts of the standard:

- ISO 3166-1 for country and territory codes.
- ISO 3166-2 for principal subdivisions.
- ISO 3166-3 for codes associated with formerly used country names and codes.

ISO codes shall be stored as external identifiers associated with permanent EduNexa GeographicEntity identities.

An ISO code shall not become the permanent internal identity of an entity.

### 5.2 UN M49

EduNexa shall use the United Nations M49 standard as a complementary statistical geographic reference.

The catalogue shall preserve the distinction between:

- ISO country and subdivision coding.
- UN statistical geographic classification.
- EduNexa's internal geographic identity.
- Domain-specific administrative relationships.

The standards shall not be treated as interchangeable.

### 5.3 Additional Standards

The architecture may support additional recognised geographic standards where justified.

Each external standard reference shall identify:

- Standard authority.
- Standard identifier.
- Code system.
- Code value.
- Applicable entity.
- Validity period.
- Current or historical status.
- Source and verification information.

New standards shall be introduced through controlled catalogue configuration and governance.

## 6. GEOGRAPHIC ENTITY MODEL POLICY

### 6.1 Universal GeographicEntity Foundation

All geographic records shall be grounded in a universal GeographicEntity identity.

The identity shall support:

- Permanent internal identifier.
- Entity type.
- Parent entity relationship where applicable.
- Current status.
- Historical classification.
- Selectability.
- Effective dates.
- Creation and modification history.

Specialised geographic characteristics shall be represented through appropriate domain-specific structures rather than uncontrolled duplication of the universal identity.

### 6.2 Names and Languages

A geographic entity may have multiple names.

The catalogue shall support:

- Official names.
- Preferred display names.
- Alternative names.
- Historical names.
- Local names.
- Transliterated names.
- Exonyms and endonyms where appropriate.
- Multiple language representations.

Language identifiers shall use BCP 47-compatible language tags.

Each name record shall retain its language, name type, preferred status, validity period and source where applicable.

A name change shall not create a new geographic identity.

### 6.3 Codes and External Identifiers

External codes shall be represented separately from internal entity identity.

A geographic entity may have multiple codes from different standards.

Code records shall preserve:

- Issuing standard.
- Code type.
- Code value.
- Validity period.
- Current or historical status.
- Source evidence.

A withdrawn or superseded code shall remain historically traceable.

### 6.4 Geographic Relationships

Geographic relationships shall be explicit and time-aware.

Supported relationship types shall include:

- PART_OF.
- ADMINISTERED_BY.
- PREDECESSOR_OF.
- SUCCESSOR_OF.
- REPLACED_BY.
- ASSOCIATED_WITH.

Additional controlled relationship types may be introduced through architecture governance.

Relationships shall identify their source and validity period where applicable.

A geographic hierarchy shall not be assumed to represent sovereignty.

## 7. EDUCATION JURISDICTION SEPARATION POLICY

Education jurisdictions shall be represented separately from GeographicEntity records.

An EducationJurisdiction shall represent an education governance or administrative authority, not necessarily a geographic entity.

Examples may include:

- National education authorities.
- State or provincial education authorities.
- District education authorities.
- Regional education authorities.
- Examination jurisdictions.
- Other legally or administratively recognised education authorities.

An EducationJurisdiction shall have its own permanent identity, code, type, lifecycle and authority relationships.

### 7.1 Jurisdiction Coverage

The relationship between an education jurisdiction and geographic entities shall be maintained through explicit coverage records.

This allows:

- One jurisdiction to cover multiple geographic entities.
- Multiple jurisdictions to cover the same geographic entity.
- Education boundaries to differ from political or administrative boundaries.
- Jurisdiction coverage to change over time.
- Historical institutional and curriculum references to remain valid.

### 7.2 Authority Separation

Geographic identity ownership shall remain with the Geographic Catalogue.

Education jurisdiction identity and authority shall remain with the relevant education governance domain.

Neither shall silently redefine the identity or ownership of the other.

## 8. CENTRAL GOVERNANCE AND PROTECTION

Official geographic records shall be centrally governed.

The Geographic Catalogue shall integrate with the approved Shared Central Governance Engine.

All governed geographic changes shall follow the applicable:

- Domain registration and authority rules.
- Proposal lifecycle.
- Review requirements.
- Approval requirements.
- Publication enforcement.
- Version coordination.
- Source and provenance requirements.
- Platform Audit requirements.

### 8.1 Institutional Restrictions

Institutions shall not directly alter official global geographic records.

Institutions may consume approved geographic references and configure permitted local operational mappings.

Institutional custom labels or local administrative references shall not silently replace official global geographic identities.

### 8.2 Controlled Change

Changes to official geographic records shall preserve:

- Permanent identity.
- Historical names.
- Historical codes.
- Previous status.
- Previous relationships.
- Boundary history.
- Source evidence.
- Governance decisions.
- Publication history.

Corrections shall be made through controlled governance rather than destructive replacement.

## 9. GEOGRAPHIC BOUNDARY POLICY

Geographic identity and geographic boundaries shall be treated as distinct concepts.

A GeographicEntity shall retain its permanent identity even when its geographic boundary changes.

Boundary versions shall preserve:

- Entity identity.
- Version identity.
- Effective period.
- Boundary status.
- Change reason.
- Source.
- Publication or governance reference.

Geometry shall be stored separately from boundary-version metadata.

Published boundary versions shall remain immutable.

A correction or new boundary shall create an additional governed version rather than silently rewriting historical geometry.

The architecture shall support future spatial database capabilities, including PostGIS, without requiring them as a prerequisite for V1.0.

## 10. SELECTABILITY AND LIFECYCLE POLICY

A geographic entity's existence shall be distinct from its availability for current selection.

The catalogue shall support independent lifecycle and selection attributes.

Examples:

- A historical country remains resolvable but is not selectable for a current institution.
- A current territory may be selectable for institutional address or jurisdiction mapping.
- A disputed entity may be available for reference while requiring careful presentation.
- A retired subdivision remains available for historical records.

Selection rules shall be context-aware and shall not determine whether the entity exists.

## 11. SOURCE AND PROVENANCE REQUIREMENTS

Geographic information shall be supported by traceable sources.

Source evidence may include:

- International standards bodies.
- United Nations publications.
- National government publications.
- Official statistical authorities.
- Recognised geographic authorities.
- Historical archives.
- Other assessed authoritative sources.

Source records shall identify the publisher, source type, publication or edition, retrieval date and verification status where available.

Conflicting evidence shall be preserved and assessed.

Source verification shall remain distinct from governance approval and publication.

## 12. CONSUMER DOMAIN REQUIREMENTS

Every EduNexa domain consuming geographic information shall:

1. Use stable GeographicEntity references where applicable.
2. Avoid creating duplicate authoritative country or subdivision identities.
3. Preserve the distinction between geographic and education jurisdiction identities.
4. Resolve historical references when required.
5. Respect publication and lifecycle status.
6. Avoid assuming that an external code is a permanent identity.
7. Respect source and provenance constraints.
8. Use controlled domain integration contracts.
9. Avoid directly modifying official geographic catalogue records.

Institutional, curriculum, examination, reporting and other domains shall follow these requirements when using geographic references.

## 13. POLICY ENFORCEMENT

This policy shall be enforced through the approved Central Governance Engine, Geographic Catalogue domain rules and controlled domain adapters.

Policy evaluation shall consider:

- Actor authority.
- Domain status.
- Record identity.
- Proposed change.
- Applicable geographic classification.
- Source evidence.
- Historical impact.
- Boundary impact.
- Jurisdiction impact.
- Applicable standards.
- Conflicting claims or evidence.
- Approval and publication requirements.

An operation lacking sufficient authority, evidence or required context shall not bypass mandatory governance checks.

## 14. POLICY CHANGE CONTROL

Changes to this policy shall follow the approved Architecture Governance and Decision Control framework.

A proposed policy change shall identify its impact on:

- Geographic identities.
- External standards.
- Geographic hierarchy.
- Disputed and special-status areas.
- Historical preservation.
- Education jurisdictions.
- Boundary history.
- Domain consumers.
- Governance controls.
- Existing approved architecture decisions.

Material changes shall be reflected in the Consolidated Architecture Decision Record where they affect an approved architectural decision.

## 15. ACCEPTANCE CRITERIA

This policy is conformant when:

1. Every geographic entity has a permanent internal identity.
2. Geographic identity is independent of names and external codes.
3. Sovereign countries, territories and dependencies are supported.
4. Special-status and disputed areas can be represented neutrally.
5. Historical geographic identities are preserved.
6. ISO 3166 and UN M49 are supported as complementary references.
7. Multiple names and languages are supported.
8. Geographic relationships are explicit and time-aware.
9. Education jurisdictions remain separate from geographic entities.
10. Boundary history is preserved independently of permanent identity.
11. Official geographic records are centrally governed.
12. Institutions cannot directly modify official global geographic records.
13. Source provenance is traceable.
14. Domain consumers use controlled geographic references.
15. Policy changes remain subject to formal architecture governance.

## 16. IMPLEMENTATION BOUNDARY

This document establishes the approved geographic reference policy for EduNexa V1.0.

It does not authorise:

- Prisma schema modifications.
- Database migrations.
- SQL execution.
- Database writes.
- Geographic data imports.
- External data synchronisation.
- Backend implementation.
- Frontend implementation.
- PostGIS installation.
- Production deployment.

Implementation requires separate explicit authorisation.

---

**END OF GEOGRAPHIC REFERENCE POLICY V1.0**