# EDUNEXA GLOBAL GEOGRAPHIC CATALOGUE
## TECHNICAL ARCHITECTURE SPECIFICATION

## Document Control

| Attribute | Value |
|---|---|
| Document ID | ENX-GEO-TECH-001 |
| Version | 1.0 |
| Status | Approved Architecture Baseline |
| Domain | Global Geographic Catalogue |
| Governance Authority | EduNexa Central Governance Engine |
| Approval Date | 2026-12-04 |
| Implementation Status | Not authorised |

---

# 1. TECHNICAL PURPOSE

This document defines the logical data architecture, entity relationships, identity rules, versioning model, boundary architecture, source integration and governance interfaces of the EduNexa Global Geographic Catalogue.

The Geographic Catalogue shall provide a globally reusable, centrally governed geographic reference system for EduNexa.

It shall support geographic records consumed by:

- Institution registration.
- Campus and school location management.
- Education jurisdiction management.
- Curriculum governance.
- Examination and qualification systems.
- Education reporting.
- Institutional analytics.
- Global catalogue discovery.
- Future EduNexa domains.

The catalogue shall preserve the distinction between geographic identity, administrative classification, geographic boundaries, education authority and governance history.

# 2. APPROVED FOUNDATIONAL ARCHITECTURE DECISIONS

The following decisions are binding architectural requirements for V1.0.

| Decision | Approved architecture |
|---|---|
| Geographic identity | Permanent universal GeographicEntity identity |
| Specialised geographic information | Separate domain-specific structures |
| Boundary architecture | Separate boundary-version metadata and geometry storage |
| Boundary history | Included in V1.0 |
| Spatial technology | Future PostGIS compatibility; not required immediately |
| Governance | Reuse the Shared Central Governance Engine |
| Publication | Controlled, governed and version-aware |
| Historical preservation | Preserve historical identities and versions |
| Education jurisdictions | Separate from geographic entities |

These decisions shall not be weakened by implementation convenience.

# 3. ARCHITECTURAL DESIGN

## 3.1 Logical Architecture

The Geographic Catalogue shall comprise the following logical subsystems:

1. Geographic Identity Registry.
2. Geographic Classification Service.
3. Geographic Naming Service.
4. Geographic Code Registry.
5. Geographic Relationship Service.
6. Administrative Subdivision Service.
7. Geographic Status History.
8. Boundary Version Registry.
9. Geometry Storage and Resolution Service.
10. Geographic Source Registry Integration.
11. Education Jurisdiction Registry.
12. Jurisdiction Coverage Service.
13. Geographic Catalogue Adapter.
14. Governance Lifecycle Integration.
15. Geographic Discovery and Query Service.

Each subsystem shall have a defined responsibility and shall operate within the ownership boundary of the Geographic Catalogue.

## 3.2 Logical Architecture Diagram

```mermaid
flowchart TB
    GOV[Central Governance Engine]
    ADAPTER[Geographic Domain Adapter]
    ID[Geographic Identity Registry]
    NAME[Geographic Naming Service]
    CODE[Geographic Code Registry]
    REL[Geographic Relationship Service]
    STATUS[Geographic Status History]
    SUB[Subdivision Service]
    BOUND[Boundary Version Registry]
    GEO[Geometry Storage]
    SOURCE[Source Registry]
    JUR[Education Jurisdiction Registry]
    COVER[Jurisdiction Coverage]
    SEARCH[Geographic Discovery Service]
    CONSUMERS[EduNexa Consumer Domains]

    GOV <--> ADAPTER
    ADAPTER <--> ID
    ADAPTER <--> BOUND
    ADAPTER <--> STATUS
    ID --> NAME
    ID --> CODE
    ID --> REL
    ID --> SUB
    ID --> STATUS
    ID --> BOUND
    BOUND --> GEO
    SOURCE --> NAME
    SOURCE --> CODE
    SOURCE --> REL
    SOURCE --> BOUND
    JUR --> COVER
    COVER --> ID
    ID --> SEARCH
    NAME --> SEARCH
    CODE --> SEARCH
    REL --> SEARCH
    SEARCH --> CONSUMERS
```

This diagram represents logical ownership and interaction, not a requirement for independently deployed services.

# 4. CORE DATA MODEL

## 4.1 GeographicEntity

**Purpose:** Permanent identity of every geographic entity.

Logical attributes:

| Attribute | Description |
|---|---|
| id | Permanent unique internal identity |
| entityType | Geographic classification |
| parentEntityId | Optional parent identity |
| currentStatus | Current lifecycle/status classification |
| isHistorical | Historical classification indicator |
| isSelectable | Current selection eligibility |
| validFrom | Beginning of applicable validity |
| validTo | End of applicable validity, where applicable |
| createdAt | Creation timestamp |
| updatedAt | Last metadata update timestamp |

Identity rules:

- `id` shall never be derived solely from a name or external code.
- Parent relationships shall reference another GeographicEntity.
- Historical records shall retain their identity.
- Renaming shall not create a replacement identity.
- Status changes shall preserve previous status history.
- A parent relationship change shall preserve the earlier relationship history.
- Permanent deletion of a published identity shall be prohibited.

## 4.2 GeographicName

**Purpose:** Store multiple names and language representations for one geographic identity.

Logical attributes:

| Attribute | Description |
|---|---|
| id | Name record identity |
| entityId | GeographicEntity reference |
| name | Name value |
| languageCode | BCP 47 language identifier |
| nameType | OFFICIAL, PREFERRED, ALTERNATIVE, HISTORICAL, LOCAL or other approved type |
| isPreferred | Preferred display name indicator |
| validFrom | Name validity start |
| validTo | Name validity end |
| sourceId | Supporting source reference |

Relationship:

`GeographicEntity 1 : N GeographicName`

A name shall not independently establish a new geographic identity.

## 4.3 GeographicCode

**Purpose:** Preserve standardised and externally assigned geographic identifiers.

Logical attributes:

| Attribute | Description |
|---|---|
| id | Code record identity |
| entityId | GeographicEntity reference |
| standard | ISO_3166_1, ISO_3166_2, ISO_3166_3, UN_M49 or another registered standard |
| codeType | Code classification |
| codeValue | External code |
| validFrom | Code validity start |
| validTo | Code validity end |
| isCurrent | Current code indicator |
| sourceId | Supporting source reference |

Relationship:

`GeographicEntity 1 : N GeographicCode`

A code may be superseded or withdrawn without deleting the historical code record.

## 4.4 GeographicStatusHistory

**Purpose:** Preserve changes in the status of geographic entities.

Logical attributes:

| Attribute | Description |
|---|---|
| id | Status history identity |
| entityId | GeographicEntity reference |
| status | Status value |
| validFrom | Status effective start |
| validTo | Status effective end |
| explanation | Reason or contextual explanation |
| sourceId | Supporting source |
| governanceReference | Relevant governance decision reference |

Relationship:

`GeographicEntity 1 : N GeographicStatusHistory`

The current status on GeographicEntity shall be consistent with the applicable published status history.

## 4.5 GeographicRelationship

**Purpose:** Represent geographic relationships independently of the entity's permanent identity.

Logical attributes:

| Attribute | Description |
|---|---|
| id | Relationship identity |
| sourceEntityId | Origin entity |
| targetEntityId | Related entity |
| relationshipType | Controlled relationship type |
| validFrom | Relationship start |
| validTo | Relationship end |
| sourceId | Supporting evidence |
| explanation | Relationship context |

Initial relationship types:

- PART_OF.
- ADMINISTERED_BY.
- PREDECESSOR_OF.
- SUCCESSOR_OF.
- REPLACED_BY.
- ASSOCIATED_WITH.

Relationship rules:

- Both endpoints must resolve to valid GeographicEntity identities.
- Relationships shall be historically traceable.
- Cycles in hierarchical PART_OF relationships shall be rejected.
- Administrative relationships shall not automatically imply sovereignty.
- Relationship changes shall preserve previous published relationships.

## 4.6 GeographicSubdivision

**Purpose:** Store specialised administrative subdivision information.

Logical attributes:

| Attribute | Description |
|---|---|
| id | Subdivision identity |
| entityId | One-to-one GeographicEntity reference |
| subdivisionType | Subdivision classification |
| parentEntityId | Administrative parent |
| administrativeCode | Domain-specific administrative code |
| administrativeLevel | Administrative hierarchy level |

Relationship:

`GeographicEntity 1 : 0..1 GeographicSubdivision`

The GeographicEntity remains the permanent identity. GeographicSubdivision supplies specialised subdivision information.

## 4.7 GeographicSource

**Purpose:** Identify evidence supporting geographic information.

Logical attributes:

| Attribute | Description |
|---|---|
| id | Permanent source identity |
| name | Source title |
| publisher | Issuing organisation |
| sourceType | Standard, government record, publication, archive or other controlled type |
| reference | URL or physical reference |
| publicationDate | Source publication date |
| retrievalDate | Date retrieved |
| verificationDate | Last verification date |
| reliability | Assessed reliability classification |
| notes | Supporting context |

The Source Registry architecture defines central source identity and lifecycle rules.

Domain-specific provenance relationships shall remain owned by the Geographic Catalogue.

## 4.8 GeographicBoundaryVersion

**Purpose:** Preserve historical and current boundary versions independently of permanent geographic identity.

Logical attributes:

| Attribute | Description |
|---|---|
| id | Boundary version identity |
| entityId | GeographicEntity reference |
| versionNumber | Version sequence or identifier |
| boundaryName | Optional descriptive label |
| validFrom | Boundary effective start |
| validTo | Boundary effective end |
| boundaryStatus | Draft, published, superseded or other approved status |
| changeReason | Explanation of boundary change |
| sourceId | Supporting source |
| governanceReference | Governance publication reference |
| createdAt | Creation timestamp |

Relationship:

`GeographicEntity 1 : N GeographicBoundaryVersion`

A boundary version shall be immutable after publication.

A correction shall create a new governed boundary version.

## 4.9 GeographicBoundaryGeometry

**Purpose:** Store or reference the geometry associated with a specific boundary version.

Logical attributes:

| Attribute | Description |
|---|---|
| id | Geometry identity |
| boundaryVersionId | Boundary version reference |
| geometryType | Point, MultiPoint, LineString, Polygon, MultiPolygon or other supported type |
| geometryFormat | GeoJSON, WKT, spatial database representation or approved format |
| geometryData | Optional geometry payload |
| storageReference | Optional external storage reference |
| coordinateReferenceSystem | CRS identifier |
| checksum | Integrity verification value |
| sourceId | Supporting source |
| createdAt | Creation timestamp |

Relationship:

`GeographicBoundaryVersion 1 : 0..N GeographicBoundaryGeometry`

The architecture shall permit multiple geometry representations where justified.

Large geometry payloads may be stored separately and referenced through controlled storage identifiers.

Geometry storage shall not determine the permanent identity of a geographic entity.

## 4.10 EducationJurisdiction

**Purpose:** Represent education governance authorities independently from geographic identities.

Logical attributes:

| Attribute | Description |
|---|---|
| id | Permanent jurisdiction identity |
| code | Jurisdiction code |
| name | Jurisdiction name |
| jurisdictionType | National, regional, district, examination or other approved type |
| parentJurisdictionId | Optional parent jurisdiction |
| responsibleAuthorityId | Responsible authority reference |
| validFrom | Jurisdiction effective start |
| validTo | Jurisdiction effective end |
| lifecycleStatus | Jurisdiction lifecycle status |

An EducationJurisdiction shall not be treated as a GeographicEntity.

## 4.11 EducationJurisdictionCoverage

**Purpose:** Connect education jurisdictions to geographic areas they cover.

Logical attributes:

| Attribute | Description |
|---|---|
| id | Coverage identity |
| educationJurisdictionId | EducationJurisdiction reference |
| geographicEntityId | GeographicEntity reference |
| coverageType | Full, partial, administrative or other approved coverage type |
| validFrom | Coverage start |
| validTo | Coverage end |
| sourceId | Supporting evidence |

Relationships:

`EducationJurisdiction 1 : N EducationJurisdictionCoverage`

`GeographicEntity 1 : N EducationJurisdictionCoverage`

This many-to-many structure supports overlapping jurisdictions and changing coverage.

# 5. LOGICAL ENTITY RELATIONSHIP MODEL

```mermaid
erDiagram
    GeographicEntity ||--o{ GeographicName : has
    GeographicEntity ||--o{ GeographicCode : identified_by
    GeographicEntity ||--o{ GeographicStatusHistory : records
    GeographicEntity ||--o{ GeographicRelationship : source
    GeographicEntity ||--o{ GeographicRelationship : target
    GeographicEntity ||--o| GeographicSubdivision : classified_as
    GeographicEntity ||--o{ GeographicBoundaryVersion : owns
    GeographicBoundaryVersion ||--o{ GeographicBoundaryGeometry : contains
    GeographicEntity ||--o{ EducationJurisdictionCoverage : covered_area
    EducationJurisdiction ||--o{ EducationJurisdictionCoverage : covers
    GeographicSource ||--o{ GeographicName : supports
    GeographicSource ||--o{ GeographicCode : supports
    GeographicSource ||--o{ GeographicStatusHistory : supports
    GeographicSource ||--o{ GeographicRelationship : supports
    GeographicSource ||--o{ GeographicBoundaryVersion : supports
```

This is a logical relationship model. It does not prescribe a final physical database schema.

# 6. IDENTITY AND UNIQUENESS RULES

The following identity constraints shall apply.

1. GeographicEntity identity shall be globally unique.
2. GeographicName shall reference an existing GeographicEntity.
3. GeographicCode shall reference an existing GeographicEntity.
4. GeographicRelationship endpoints shall reference existing GeographicEntity records.
5. GeographicSubdivision shall reference one GeographicEntity.
6. GeographicBoundaryVersion shall reference one GeographicEntity.
7. GeographicBoundaryGeometry shall reference a specific boundary version.
8. EducationJurisdictionCoverage shall reference an existing EducationJurisdiction and GeographicEntity.
9. External codes shall be scoped to their issuing standard.
10. Historical codes shall remain available for historical resolution.
11. A geographic identity shall not be reused after retirement.
12. Published record references shall resolve to their original historical identity.

Uniqueness rules for names, codes and version numbers shall account for their scope and validity periods. They shall not create false uniqueness constraints across unrelated standards or historical periods.

# 7. BOUNDARY VERSIONING ARCHITECTURE

## 7.1 Identity Versus Boundary

The permanent geographic identity shall remain independent of boundary history.

Example:

A district changes its boundary after an administrative reorganisation.

The existing geographic identity remains traceable. The catalogue records a new boundary version, its effective period, source evidence and governance publication reference.

## 7.2 Boundary Lifecycle

```mermaid
stateDiagram-v2
    [*] --> DRAFT
    DRAFT --> UNDER_REVIEW
    UNDER_REVIEW --> CHANGES_REQUESTED
    CHANGES_REQUESTED --> DRAFT
    UNDER_REVIEW --> APPROVED
    APPROVED --> PENDING_PUBLICATION
    PENDING_PUBLICATION --> PUBLISHED
    PUBLISHED --> SUPERSEDED
    PUBLISHED --> RETIRED
    SUPERSEDED --> [*]
    RETIRED --> [*]
```

The diagram represents the boundary version lifecycle at a logical level. Actual transitions shall be enforced through the Shared Central Governance Engine.

## 7.3 Historical Boundary Resolution

The catalogue shall support resolving the boundary applicable to an entity at a specified historical date.

Resolution shall consider:

- Entity identity.
- Boundary version.
- Effective date.
- Publication status.
- Historical validity.
- Supersession relationship.

An unresolved or ambiguous historical boundary request shall return a controlled result rather than silently selecting an arbitrary version.

# 8. GEOMETRY STORAGE ARCHITECTURE

## 8.1 Separation of Metadata and Geometry

Boundary-version metadata and geometry shall remain separate.

This permits:

- Independent boundary metadata validation.
- Multiple geometry formats.
- External geometry storage.
- Large geometry payload handling.
- Future spatial database adoption.
- Geometry integrity verification.
- Historical geometry preservation.

## 8.2 V1.0 Geometry Storage

V1.0 shall define the geometry interface and storage-reference model.

It does not require immediate PostGIS installation.

The architecture may use approved structured geometry formats or external object/file storage where appropriate.

## 8.3 Future PostGIS Compatibility

The design shall preserve future compatibility with spatial database capabilities.

Future spatial operations may include:

- Point-in-polygon resolution.
- Spatial intersection.
- Geographic containment.
- Boundary comparison.
- Spatial proximity.
- Geometry validation.
- Spatial indexing.

Such capabilities shall be introduced through a controlled technical implementation decision.

## 8.4 Geometry Integrity

Geometry records shall support:

- Coordinate reference system identification.
- Geometry type validation.
- Payload integrity checks.
- Storage reference verification.
- Source attribution.
- Version association.
- Historical preservation.

A checksum shall identify the stored geometry payload or its canonical representation according to a defined integrity procedure.

# 9. SOURCE AND PROVENANCE INTEGRATION

The Geographic Catalogue shall integrate with the central Source Registry.

The domain shall preserve its own evidence relationships.

A provenance relationship shall identify:

- Source identity.
- Source version where applicable.
- Geographic entity or boundary version.
- Evidence purpose.
- Relevant page, section or reference.
- Verification status.
- Rationale.
- Verifying actor.
- Verification date.

Evidence purposes shall support:

- PRIMARY.
- SUPPORTING.
- LEGAL.
- HISTORICAL.
- VERIFICATION.
- CORRECTION.
- CONTRADICTORY.

A source associated with one geographic version shall not automatically be assumed to support every later version.

Conflicting evidence shall remain traceable.

# 10. CENTRAL GOVERNANCE INTEGRATION

The Geographic Catalogue shall operate as a registered specialised domain under the Shared Central Governance Engine.

The integration shall use the approved:

- Governance Domain Registry.
- Stable Governed Record References.
- Controlled Domain Adapter.
- Proposal and change workflow.
- Review and recommendation workflow.
- Approval enforcement.
- Publication enforcement.
- Version coordination.
- Source Registry.
- Central Policy Evaluation.
- Protected Permission Catalogue.
- Platform Audit.

The Governance Engine shall not become the physical owner of specialised geographic catalogue records.

## 10.1 Geographic Adapter Responsibilities

The Geographic Domain Adapter shall provide controlled capabilities for:

1. Resolving GeographicEntity identity.
2. Validating geographic records.
3. Resolving geographic versions.
4. Validating proposed geographic changes.
5. Resolving parent and related entities.
6. Resolving applicable boundary versions.
7. Verifying geometry references.
8. Validating source and provenance requirements.
9. Executing authorised publication.
10. Retrieving historical geographic state.
11. Verifying geographic record integrity.
12. Supplying governance audit context.

## 10.2 Publication Preconditions

A geographic record or boundary version shall not be published unless:

- The domain is active.
- The record identity resolves.
- The exact target version is valid.
- Required source evidence exists.
- Required validation succeeds.
- Required review is complete.
- Required approval is complete.
- The approval refers to the exact version.
- Publication authority is valid.
- No blocking policy condition exists.
- Required audit evidence can be preserved.

## 10.3 Publication Immutability

Published geographic versions shall be immutable.

A correction or replacement shall produce a new governed version.

Historical versions shall remain resolvable.

# 11. GEOGRAPHIC DOMAIN API CONTRACTS

The following are logical service contracts, not implemented endpoints.

| Operation | Responsibility |
|---|---|
| ResolveEntity | Resolve permanent geographic identity |
| ValidateEntity | Validate entity structure and classification |
| ResolveNames | Retrieve applicable geographic names |
| ResolveCodes | Retrieve external code references |
| ResolveRelationships | Retrieve time-aware relationships |
| ResolveSubdivision | Retrieve administrative subdivision data |
| ResolveStatusHistory | Retrieve historical status |
| ResolveBoundaryVersion | Resolve boundary version |
| ResolveGeometry | Retrieve or resolve geometry reference |
| ResolveJurisdictionCoverage | Resolve education coverage |
| ValidateChange | Validate a proposed geographic change |
| ValidatePublication | Check domain publication eligibility |
| PublishVersion | Execute authorised publication |
| RetrieveHistoricalState | Retrieve historical catalogue state |
| VerifyIntegrity | Verify identity, version and geometry integrity |

All governance-sensitive operations shall use authenticated and authorised service-to-service contracts.

# 12. SEARCH AND RESOLUTION REQUIREMENTS

The Geographic Catalogue shall support:

- Lookup by permanent internal identity.
- Lookup by recognised external code.
- Search by official name.
- Search by alternative and historical names.
- Language-aware search.
- Parent and child hierarchy navigation.
- Historical entity resolution.
- Effective-date-aware resolution.
- Boundary version resolution.
- Jurisdiction coverage resolution.

Search results shall distinguish published official records from unpublished or restricted information.

Search indexes shall not become authoritative data stores.

# 13. DATA INTEGRITY REQUIREMENTS

The catalogue shall enforce:

1. Permanent identity preservation.
2. Referential integrity.
3. Controlled relationship types.
4. Historical status consistency.
5. Code-system scoping.
6. Boundary-version integrity.
7. Geometry-to-boundary association.
8. Source provenance traceability.
9. Jurisdiction separation.
10. Publication immutability.
11. Historical resolution.
12. Cross-domain reference integrity.

Published data corrections shall follow controlled governance workflows.

# 14. PERFORMANCE AND SCALE REQUIREMENTS

The catalogue shall support future growth in:

- Geographic entity count.
- Name and language records.
- External code references.
- Historical relationships.
- Boundary versions.
- Geometry volume.
- Source references.
- Jurisdiction coverage records.
- Consumer domain queries.

Search, geometry and analytical workloads shall be capable of independent optimisation.

Large geometry payloads shall not unnecessarily burden ordinary entity lookup operations.

Caching shall respect publication status, version identity and effective dates.

# 15. SECURITY REQUIREMENTS

Geographic Catalogue access shall respect:

- Central platform authority.
- Domain ownership.
- Controlled adapter access.
- Context-aware permissions.
- Governance policy enforcement.
- Separation of duties.
- Audit requirements.
- Restricted unpublished information.
- Institutional consumption boundaries.

Institutions shall not directly modify official geographic catalogue records.

# 16. ACCEPTANCE AND CONFORMANCE CRITERIA

The Geographic Catalogue architecture shall be conformant when:

1. A permanent GeographicEntity identity exists conceptually for every registered geographic record.
2. Names and codes are separated from permanent identity.
3. Historical identities and status changes are preserved.
4. Geographic relationships are explicit and time-aware.
5. Education jurisdictions are separate identities.
6. Jurisdiction coverage supports many-to-many relationships.
7. Boundary history is included in V1.0.
8. Boundary metadata and geometry storage are separate.
9. Geometry can be stored or referenced independently.
10. Future PostGIS adoption remains possible.
11. Published boundary versions are immutable.
12. Source provenance is traceable to exact versions.
13. Governance operations use the Shared Central Governance Engine.
14. Domain adapters retain specialised catalogue ownership.
15. Publication requires exact-version validation and approval.
16. Historical geographic records remain resolvable.
17. Consumer domains use controlled references.
18. Platform Audit integration is preserved.

# 17. IMPLEMENTATION BOUNDARY

This document establishes the approved logical and technical architecture for the Geographic Catalogue V1.0.

It does not authorise:

- Prisma schema changes.
- Database model creation.
- Database migrations.
- SQL execution.
- Database writes.
- Geographic data imports.
- External API integrations.
- Backend or frontend implementation.
- PostGIS installation.
- Geometry data migration.
- Production infrastructure changes.

Physical schema design and implementation shall require a separate explicit authorisation.

---

**END OF GEOGRAPHIC CATALOGUE TECHNICAL SPECIFICATION V1.0**