# EDUNEXA

# GLOBAL TECHNOLOGY STACK AND TECHNICAL ARCHITECTURE SPECIFICATION

**Document ID:** ENX-TECH-STACK-001\
**Version:** 1.0\
**Document Status:** Draft for Review and Approval\
**Implementation Status:** Not Authorised\
**Document Classification:** Technical Architecture and Technology Governance\
**Platform:** EduNexa — Global School Management\
**Governing Capability Blueprint:** ENX-TECH-CAPABILITY-001 V1.0\
**Governing Traceability Matrix:** ENX-TECH-TRACE-001 V1.0\
**Governing Constitution:** ENX-ARCH-CONST-001 V1.0\
**Document Date:** 5 December 2026

---

# 1. PURPOSE

This document establishes the technology requirements, target technology layers, architectural considerations and technology selection principles for EduNexa.

EduNexa is intended to become a globally adaptable education technology ecosystem supporting institutions from early childhood education through primary, secondary, vocational, technical, tertiary and higher education.

The technology foundation must support a comprehensive platform that integrates institutional administration, academic operations, teaching and learning, finance, human resources, facilities, research, governance, analytics, artificial intelligence and external education services.

The purpose of this specification is to establish a technology architecture capable of supporting that vision sustainably.

It shall guide future technology selection, technical design, architecture evaluation and implementation planning.

It does not establish that the proposed technologies have already been selected, implemented, tested or approved for production use.

# 2. ARCHITECTURAL OBJECTIVES

The EduNexa technology architecture shall aim to achieve:

1. Global scalability.
2. Strong institutional and campus isolation.
3. High data integrity.
4. Secure identity and access management.
5. Modular functional development.
6. Maintainable application architecture.
7. Reliable performance.
8. Interoperability with education and business systems.
9. Multilingual and multicultural support.
10. Responsible AI integration.
11. High availability and recoverability.
12. Accessibility across devices and user environments.
13. Cost-conscious infrastructure management.
14. Long-term technology sustainability.
15. Controlled extensibility.

Technology selection shall be based on documented requirements and evidence rather than preference or popularity.

# 3. TECHNOLOGY SELECTION PRINCIPLES

Every proposed technology shall be evaluated against:

- Functional suitability.
- Security maturity.
- Scalability.
- Performance.
- Reliability.
- Maintainability.
- Developer ecosystem.
- Documentation quality.
- Community and vendor support.
- Integration capabilities.
- Licensing and operational costs.
- Data portability.
- Vendor lock-in risk.
- Compatibility with approved architecture.
- Availability of skilled technical personnel.
- Long-term sustainability.

A technology shall not be selected merely because it is free, popular or easy to install.

Its suitability must be assessed against the actual requirements of EduNexa.

# 4. TARGET ARCHITECTURAL MODEL

EduNexa should adopt a modular, domain-oriented architecture with clearly governed boundaries.

The architecture should support independent evolution of functional domains while maintaining consistent platform-wide security, data integrity and governance.

The initial architectural model shall distinguish the following layers:

1. Presentation and user experience.
2. Application and business logic.
3. Domain services and workflows.
4. Data management.
5. Integration and interoperability.
6. Intelligence and analytics.
7. Infrastructure and deployment.
8. Security and governance.
9. Monitoring and operational management.

The architecture shall not assume that every module must immediately operate as a separate microservice.

A modular monolith or other appropriately governed deployment model may be preferable during early development. Service separation shall be justified by actual scaling, isolation, reliability or organisational requirements.

# 5. PRESENTATION AND USER EXPERIENCE TECHNOLOGY

## 5.1 Web application

The platform shall provide responsive web interfaces for:

- Global administrators.
- Institution administrators.
- Campus administrators.
- Teachers and lecturers.
- Students and learners.
- Parents and guardians.
- Finance personnel.
- Human resources personnel.
- Registrars.
- Librarians.
- Wardens.
- Researchers.
- External partners.

The web architecture should support reusable components, clear navigation, accessible interfaces, internationalisation and consistent visual design.

## 5.2 Frontend technology evaluation

Potential technologies include:

- React.
- TypeScript.
- Vite.
- Next.js where server rendering or other framework capabilities justify its use.
- Accessible component libraries.
- Design systems.
- Internationalisation frameworks.

The final combination shall be selected through a documented technical evaluation.

## 5.3 Frontend requirements

The presentation architecture shall support:

- Responsive layouts.
- Role-aware interfaces.
- Institution-specific branding.
- Accessible navigation.
- Keyboard interaction.
- Screen reader compatibility.
- Multilingual content.
- Form validation.
- Secure session handling.
- Error handling.
- Appropriate loading states.
- Reusable design components.
- Consistent application navigation.
- Secure API communication.

## 5.4 Mobile applications

EduNexa should eventually support dedicated mobile experiences for relevant users.

Potential technologies include:

- React Native.
- Flutter.
- Progressive Web Applications.

The selection shall consider:

- Offline capabilities.
- Device compatibility.
- Push notifications.
- Secure local storage.
- Accessibility.
- Mobile performance.
- Maintenance requirements.
- Reuse of existing platform services.

Mobile functionality shall not weaken platform access-control or data protection requirements.

# 6. BACKEND AND APPLICATION TECHNOLOGY

## 6.1 Backend architecture

The backend shall provide secure business services for all EduNexa capability domains.

It should support:

- Authentication.
- Authorisation.
- Institutional context resolution.
- Business rules.
- Validation.
- Transaction management.
- Workflow execution.
- Audit events.
- Notifications.
- Data access.
- External integrations.
- Reporting services.

## 6.2 Backend technology candidates

Potential technologies include:

- Node.js with TypeScript.
- NestJS.
- Express where its suitability and architectural controls are demonstrated.
- Other established backend frameworks where justified by specific platform requirements.

The choice must consider maintainability, type safety, security, testing, scalability and long-term support.

## 6.3 Application architecture requirements

The backend should use clear domain boundaries for capabilities such as:

- Institutional management.
- Identity and access.
- Student lifecycle.
- Academics.
- Assessment and examinations.
- Finance.
- Human resources.
- Learning management.
- Facilities and logistics.
- Research.
- Governance.
- Analytics.
- Integrations.

Domain boundaries shall define responsibilities, data ownership, interfaces and dependencies.

Cross-domain operations shall use controlled interfaces and transaction strategies.

# 7. DATABASE AND DATA STORAGE TECHNOLOGY

## 7.1 Primary relational database

EduNexa requires a robust relational database for authoritative institutional and operational records.

PostgreSQL is a strong candidate for the primary relational database because of its transactional capabilities, relational integrity, indexing, extensibility and support for complex data relationships.

Its suitability and operational configuration shall be formally evaluated.

## 7.2 Database requirements

The selected database architecture shall support:

- Referential integrity.
- Transaction consistency.
- Tenant-aware data ownership.
- Campus-aware relationships.
- Composite constraints where required.
- Appropriate indexing.
- Controlled migrations.
- Concurrency management.
- Data backup.
- Recovery.
- Auditability.
- Historical records.
- Data retention.
- Secure access.

## 7.3 Data access and ORM

Potential technologies include:

- Prisma.
- Other established database access frameworks.
- Controlled SQL for operations requiring specific database capabilities.

An ORM shall not replace the need to understand and verify actual database constraints, migrations and query behaviour.

## 7.4 Additional data technologies

Additional storage technologies may be considered when justified.

Examples include:

- Redis for caching and suitable ephemeral data.
- Object storage for documents, images and learning resources.
- Search infrastructure for advanced search.
- Analytical data stores for large-scale reporting.
- Event storage where justified by audit or integration requirements.

Each additional storage technology shall have a clearly defined purpose, data ownership model, retention policy and recovery strategy.

No technology shall be introduced merely to increase architectural complexity.

# 8. IDENTITY AND ACCESS MANAGEMENT

EduNexa shall establish a strong platform-wide identity architecture.

Required capabilities include:

- Secure authentication.
- Multi-factor authentication.
- Single sign-on.
- Role-based access control.
- Attribute-based access control.
- Institutional membership.
- Campus access.
- Delegated administration.
- Session management.
- Account recovery.
- Privileged access controls.
- Identity lifecycle management.

Potential identity technologies may include established standards and providers supporting OAuth 2.0, OpenID Connect and SAML where appropriate.

Identity architecture shall integrate with the approved governance requirements.

No external identity provider shall independently override EduNexa's institutional authorisation rules.

# 9. API AND INTEGRATION ARCHITECTURE

EduNexa shall expose controlled interfaces for internal modules and authorised external systems.

The integration architecture should support:

- REST APIs.
- OpenAPI documentation.
- Webhooks.
- Event-driven integration where appropriate.
- Secure API authentication.
- API versioning.
- Rate limiting.
- Integration monitoring.
- Error handling.
- Data validation.
- Controlled retries.
- Integration audit trails.

Potential future integrations include:

- Payment providers.
- Government education systems.
- National examination bodies.
- Learning platforms.
- Accounting systems.
- Identity providers.
- Messaging services.
- Digital credential services.
- Education interoperability networks.

External integrations shall not bypass institutional permissions or data ownership requirements.

# 10. CLOUD AND INFRASTRUCTURE ARCHITECTURE

## 10.1 Infrastructure requirements

The platform shall be designed for deployment on reliable infrastructure capable of supporting multiple institutions and geographical regions.

Potential infrastructure providers may include established cloud platforms such as:

- Amazon Web Services.
- Microsoft Azure.
- Google Cloud.
- Other suitable regional or global infrastructure providers.

The final provider shall be selected through a documented assessment of cost, security, availability, jurisdiction, data residency, operational capabilities and portability.

## 10.2 Infrastructure capabilities

The infrastructure architecture should support:

- Development environments.
- Testing environments.
- Staging environments.
- Production environments.
- Network security.
- Secure secrets management.
- Application hosting.
- Database hosting.
- Object storage.
- Backup infrastructure.
- Monitoring.
- Automated scaling.
- Recovery.
- Deployment automation.

## 10.3 Environment separation

Development, testing, staging and production environments shall be appropriately separated.

Sensitive production records shall not be casually copied into development environments.

Test data shall be appropriately controlled and protected.

## 10.4 Containerisation and orchestration

Potential technologies include:

- Docker.
- Kubernetes where scale and operational requirements justify it.
- Managed container services.
- Infrastructure-as-code tools.

The platform shall avoid unnecessary operational complexity.

Technology adoption shall be driven by demonstrable requirements.

# 11. SECURITY TECHNOLOGY ARCHITECTURE

Security shall be a foundational requirement across every technology layer.

Required capabilities include:

- Encryption in transit.
- Encryption at rest.
- Secure authentication.
- Multi-factor authentication.
- Secrets management.
- Secure configuration.
- Dependency vulnerability scanning.
- Application security testing.
- Network protection.
- API protection.
- Security monitoring.
- Audit logging.
- Incident detection.
- Incident response.
- Backup security.
- Access reviews.

Security design shall consider recognised secure development practices, threat modelling and applicable security standards.

Potential reference frameworks include OWASP guidance and relevant ISO/IEC security standards.

No technology choice alone shall be treated as proof of security compliance.

# 12. ARTIFICIAL INTELLIGENCE AND MACHINE LEARNING

EduNexa should support a governed intelligence architecture.

Potential AI capabilities include:

- Natural-language reporting.
- Administrative assistance.
- Document processing.
- Academic analytics.
- Attendance analysis.
- Timetable optimisation.
- Resource planning.
- Learning support recommendations.
- Institutional knowledge retrieval.
- Predictive analytics.

## 12.1 AI infrastructure requirements

Potential technologies may include:

- Approved external AI services.
- Governed model APIs.
- Private model deployment where justified.
- Data processing pipelines.
- Retrieval-augmented generation.
- Model evaluation infrastructure.
- AI audit and monitoring services.

## 12.2 AI security and governance

AI services shall operate under:

- Explicit data access restrictions.
- Human oversight.
- Privacy controls.
- Output validation.
- Model evaluation.
- Bias assessment.
- Appropriate explainability.
- Activity logging.
- Defined retention requirements.
- Human approval for consequential decisions.

Student admission, grading, discipline, progression, safeguarding and employment decisions shall not be delegated to uncontrolled automated decision-making.

# 13. ANALYTICS AND REPORTING TECHNOLOGY

EduNexa shall support both operational reporting and advanced institutional intelligence.

Potential technologies may include:

- PostgreSQL reporting capabilities.
- Materialised views where appropriate.
- Dedicated analytical databases.
- Data warehouses.
- Business intelligence tools.
- Controlled data pipelines.

The analytics architecture should support:

- Academic performance analysis.
- Institutional comparisons.
- Financial reporting.
- Attendance analysis.
- Student progression.
- Staff workload.
- Resource utilisation.
- Regulatory reporting.

Analytical systems shall preserve data lineage and respect institutional isolation.

# 14. COMMUNICATION AND NOTIFICATION TECHNOLOGY

The platform shall support reliable communications through:

- Email services.
- SMS providers.
- Push notifications.
- In-application notifications.
- Messaging integrations.
- Event-driven notifications.

Communications shall be subject to user preferences, permissions, consent requirements and applicable laws.

Delivery failures, retries and communication records shall be managed appropriately.

# 15. FILES, DOCUMENTS AND DIGITAL CONTENT

EduNexa shall support controlled storage and delivery of:

- Student documents.
- Staff records.
- Academic materials.
- Assignments.
- Certificates.
- Report cards.
- Transcripts.
- Institutional policies.
- Research documents.
- Learning resources.

The architecture shall address:

- Secure file upload.
- File type validation.
- Malware scanning where appropriate.
- Access-controlled downloads.
- Encryption.
- Versioning.
- Metadata.
- Retention.
- Archival.
- Backup.
- Secure disposal.

Object storage may be considered for large files and digital learning content.

# 16. DEVOPS, DELIVERY AND SOFTWARE QUALITY

The platform shall establish controlled software delivery practices.

Potential technologies include:

- Git-based version control.
- Automated build pipelines.
- Continuous integration.
- Controlled deployment pipelines.
- Automated testing.
- Dependency scanning.
- Infrastructure-as-code.
- Environment configuration management.

The delivery process shall support:

- Code review.
- Branch protection.
- Automated testing.
- Release versioning.
- Change approval.
- Rollback planning.
- Deployment verification.
- Release documentation.

No automated deployment process shall bypass required governance approvals.

# 17. TESTING AND QUALITY ASSURANCE

EduNexa shall establish a comprehensive testing strategy.

Testing categories shall include:

- Unit testing.
- Integration testing.
- API testing.
- Database testing.
- User interface testing.
- End-to-end testing.
- Security testing.
- Tenant isolation testing.
- Permission testing.
- Performance testing.
- Load testing.
- Accessibility testing.
- Backup restoration testing.
- Disaster recovery testing.
- Interoperability testing.

Test evidence shall be retained and traceable to requirements and releases.

A passing test suite alone shall not establish full operational readiness.

# 18. MONITORING AND OBSERVABILITY

The platform shall provide appropriate operational visibility.

Required capabilities include:

- Centralised logging.
- Application monitoring.
- Infrastructure monitoring.
- Error tracking.
- Performance monitoring.
- Database monitoring.
- Security event monitoring.
- Availability monitoring.
- Alerting.
- Incident tracking.

Potential technologies may include established observability platforms, metrics systems and structured logging frameworks.

Monitoring shall be designed to avoid unnecessary exposure of sensitive personal data.

# 19. GLOBAL PERFORMANCE AND RELIABILITY

The architecture shall be evaluated for:

- Application response time.
- Database performance.
- Concurrent user capacity.
- Network latency.
- Availability.
- Recovery time.
- Recovery point.
- Scalability.
- Fault tolerance.
- Regional service delivery.

Specific service-level targets shall be defined in a separate non-functional requirements specification.

Targets shall be measurable, justified and approved.

# 20. TECHNOLOGY DECISION REGISTER

Every significant technology selection shall be documented in a controlled decision record.

The decision record should contain:

1. Technology decision identifier.
2. Problem or requirement.
3. Candidate technologies.
4. Evaluation criteria.
5. Security assessment.
6. Performance assessment.
7. Cost assessment.
8. Compatibility assessment.
9. Vendor lock-in assessment.
10. Selected technology, if approved.
11. Alternatives considered.
12. Consequences.
13. Dependencies.
14. Approval authority.
15. Review date.

Technology selection shall not silently amend existing architecture decisions.

Any conflict with the approved architecture baseline shall be referred through formal change control.

# 21. RELATIONSHIP TO THE EXISTING EDUNEXA PROJECT

The current project has previously used or evaluated technologies including:

- React and Vite for the client application.
- Node.js and Express for backend services.
- PostgreSQL for relational data.
- Prisma for database access and schema management.

These are existing project technology observations, not a declaration that every element has been approved as the final global target stack.

The current project shall be assessed against this specification before any technology replacement, migration or expansion is proposed.

Existing working capabilities and data shall be protected during future evaluation.

# 22. TECHNOLOGY MATURITY AND ADOPTION

Each technology shall be classified according to its decision and adoption status:

**Proposed:** Identified as a candidate.

**Under Evaluation:** Being assessed against requirements.

**Selected:** Formally chosen through an approved technology decision.

**Designed:** Its architecture and integration responsibilities have been defined.

**Implemented:** It exists in the software or infrastructure.

**Verified:** Relevant acceptance criteria have been demonstrated.

**Operationally Established:** It is supported by approved operational procedures and monitoring.

These classifications shall not be treated as interchangeable.

# 23. FUTURE TECHNICAL SPECIFICATIONS

This document shall provide the basis for subsequent detailed specifications, including:

1. Frontend Architecture Specification.
2. Backend and Domain Services Architecture.
3. Global Database and Data Architecture.
4. Identity and Access Management Architecture.
5. Cloud and Infrastructure Architecture.
6. API and Integration Architecture.
7. Security and Privacy Architecture.
8. AI and Intelligence Architecture.
9. Mobile Application Architecture.
10. DevOps and Software Delivery Architecture.
11. Monitoring and Operational Support Architecture.
12. Performance, Scalability and Reliability Requirements.

These documents shall be created through controlled governance and approval procedures.

# 24. GOVERNANCE AND APPROVED BASELINE PRESERVATION

This specification is supplementary to the approved EduNexa governance architecture.

It shall not replace, amend, weaken or supersede:

- EduNexa Architecture Blueprint.
- EduNexa Development Constitution ENX-ARCH-CONST-001 V1.0.
- Consolidated Architecture Decision Register.
- Approved governance policies.
- Data Integrity and Operational Resilience Architecture.
- Versioning Integration Architecture.
- Governed Record Linkage Architecture.
- Publication and Approval Enforcement Architecture.
- Other documents in the approved 15-document governance baseline.

Approved architecture decisions and invariants take precedence.

Any required architectural change shall follow formal change control.

# 25. IMPLEMENTATION AUTHORITY BOUNDARIES

**IMPLEMENTATION STATUS: NOT AUTHORISED**

Approval of this specification shall establish technology requirements and architecture guidance only.

It shall not authorise:

- Source-code modifications.
- Frontend or backend development.
- Technology replacement.
- Prisma schema changes.
- Database migrations.
- SQL write operations.
- Database writes or destructive actions.
- Cloud infrastructure changes.
- Production deployment.
- Activation of unfinished capabilities.
- Changes to approved architectural invariants.
- Unapproved modifications to existing governance documents.

All future implementation requires separate planning, technical review and explicit authorisation under ENX-ARCH-CONST-001 V1.0.

# 26. ACCEPTANCE CRITERIA

This specification may be approved when reviewers establish that:

1. The technology scope covers all major EduNexa capability domains.
2. The architecture layers are clearly identified.
3. Technology selection principles are established.
4. Frontend and mobile requirements are covered.
5. Backend and data architecture requirements are covered.
6. Identity and security requirements are addressed.
7. Cloud and infrastructure requirements are included.
8. AI and analytics requirements are governed.
9. Integration and interoperability requirements are addressed.
10. DevOps, testing and observability are covered.
11. Existing project technologies are distinguished from proposed target technologies.
12. Technology adoption requires formal decision records.
13. The approved governance baseline is preserved.
14. Implementation authority remains explicitly withheld.

# 27. DOCUMENT STATUS AND CONTROL

**Document ID:** ENX-TECH-STACK-001\
**Version:** 1.0\
**Status:** Draft for Review and Approval\
**Implementation Status:** Not Authorised\
**Classification:** Technical Architecture and Technology Governance

This document establishes the proposed global technology stack requirements and technical architecture guidance for EduNexa.

Its approval shall establish a controlled technology reference only. It shall not certify technology selections, implementation, security compliance, production readiness or operational capability.

All implementation remains subject to separate formal planning, review and explicit authorisation.

---

**END OF DOCUMENT**

**EduNexa — Global School Management**

*Governed architecture. Trusted records. Intelligent education infrastructure.*