# COMPREHENSIVE ACADEMIC & TECHNICAL PROJECT REPORT

## Smart Grievance Redressal & Fake Complaint Detection System (**JanSetu**)

---

### Document Control & Submission Metadata

| Attribute | Specification |
| :--- | :--- |
| **Project Title** | Smart Grievance Redressal & Fake Complaint Detection System |
| **Platform Name** | **JanSetu** — Municipal Grievance Registry & Redressal Portal |
| **Package Identifier** | `smart-grievance-redressal-system` (`v1.0.0`) |
| **Academic Session** | 2025 – 2026 / 2026 – 2027 |
| **Primary Stack** | React 18.3.1, Next.js 14.2.15 (App Router), TypeScript 5.6.3, PostgreSQL, Prisma ORM 5.21.1, Tailwind CSS 3.4.14 |
| **AI & Geospatial Stack** | Dual Provider AI (Deterministic Academic Rule Engine + Google Gemini Multimodal Vision), Leaflet 1.9.4, OpenStreetMap Nominatim |
| **Validation & Security** | Zod 3.23.8, `bcryptjs` 2.4.3, `jsonwebtoken` 9.0.2 (`HS256` HTTP-only cookies), SHA-256 Image Fingerprinting |
| **Testing Framework** | Vitest 2.1.3 |
| **Contributors** | Devansh Sharma (`devanshpaulistya@gmail.com`), Ankit Singh (`ankitsingh28052005@gmail.com`), Abhinav Singla (`abhikathsingla135@gmail.com`) |
| **Project Supervisor** | [Faculty Name / Department] |
| **Source Repository** | `https://github.com/Ankit28max/next-project.git` |

---

### Student Declaration

We hereby declare that the project work entitled **"Smart Grievance Redressal & Fake Complaint Detection System (JanSetu)"** documented in this report represents an authentic full-stack software engineering implementation built using React 18, Next.js 14 App Router, TypeScript, Prisma ORM, PostgreSQL, Tailwind CSS, and Leaflet. All architectural descriptions, database models, API endpoints, algorithmic weights, UI component contracts, and test cases presented in this document are verified directly against the implemented codebase and have been engineered for academic evaluation, civic governance research, and full-stack web development assessment.

**Submitted by:**
- Devansh Sharma — [Roll Number / Registration ID]
- Ankit Singh — [Roll Number / Registration ID]
- Abhinav Singla — [Roll Number / Registration ID]

---

### Certificate of Completion

This is to certify that the project report entitled **"Smart Grievance Redressal & Fake Complaint Detection System (JanSetu)"** is a bona fide record of project work carried out during the academic term in partial fulfillment of the requirements for undergraduate/postgraduate web application engineering coursework. The implementation demonstrates modern frontend component architecture, server-side rendering, role-based access control, relational database design, automated spatial-textual duplicate clustering, and explainable advisory risk assessment.

**Faculty Guide:** ___________________________  
**Head of Department:** _____________________  
**Date:** __________________________________

---

### Acknowledgement

We express our sincere gratitude to our faculty mentors and laboratory instructors for their guidance in structuring this project around clean architectural boundaries, accessible interface design, and verifiable algorithmic transparency. We also acknowledge the open-source communities behind React, Next.js, TypeScript, Prisma, Tailwind CSS, Leaflet, OpenStreetMap, Zod, and Vitest, whose ecosystems enabled the rapid and reliable engineering of the JanSetu platform.

---

### Executive Abstract

Urban municipal governance depends on reliable citizen-to-administration communication channels to identify and repair deteriorating public infrastructure—such as damaged roadways, ruptured water distribution mains, overflowing stormwater drains, non-functional streetlights, and uncollected solid waste. Conventional grievance redressal portals suffer from three structural operational bottlenecks: (1) **misrouting delays** caused when citizens select an incorrect municipal department; (2) **duplicate dispatch fatigue** resulting from dozens of unlinked citizen reports describing the exact same localized incident; and (3) **spam, keyboard-smash test entries, and reused stock photo abuse** that distort municipal analytics and waste scarce field staff capacity.

**JanSetu** resolves these bottlenecks through an end-to-end, full-stack TypeScript web platform built on **Next.js 14 App Router** and **React 18**, backed by **PostgreSQL** and **Prisma ORM**. The frontend enforces strict separation between server-rendered data fetching (`src/app/`), pure presentational view modules (`src/components/views/`), reusable design primitives (`src/components/ui/`), and interactive client islands (`'use client'`) such as the four-step grievance submission wizard, dynamic Leaflet OpenStreetMap pin-drop selector, and officer status action console.

On the server side, every incoming grievance automatically traverses a modular four-stage pipeline (`runFullAIProcessingPipeline`):
1. **Dual-Provider Classification:** Runs either a zero-cost deterministic keyword-weighted classifier (`MockAIProvider`, active by default) or live multimodal **Google Gemini Vision** inference (`GeminiAIProvider`) with automatic deterministic fallback to assign civic category, priority, and target department.
2. **Multi-Signal Duplicate Clustering:** Prunes candidates via a 60-day temporal window and spatial bounding box, then fuses cosine token text similarity ($0.35$), Haversine great-circle geographic proximity within $2.0\text{ km}$ ($0.35$), civic category agreement ($0.15$), and SHA-256 photo hash equality ($0.15$) scaled by temporal decay.
3. **Advisory Fraud Risk Assessment:** Evaluates five verifiable anomaly vectors on a $0$–$100$ advisory scale—reused photo hashes across accounts, gibberish/keyboard-smash patterns, brief descriptions, submission velocity bursts, and semantic/visual mismatches—strictly as an aid for human officer verification without automated rejections or biometric profiling.
4. **Workload-Balanced Officer Assignment:** Resolves the authoritative department via preference, category defaults, custom `RoutingRule` keyword matching, or classifier output, and dispatches the docket to the active department officer carrying the fewest open cases.

Security and accountability are enforced across all layers using `bcryptjs` password hashing, `HS256` JWT sessions stored in `httpOnly` cookies, nested Server Layout RBAC guards, image magic-byte header validation, transactional status history logging (`prisma.$transaction`), and an immutable `AuditLog` ledger.

---

### Table of Contents

- **Chapter 1:** Introduction & Problem Formulation
- **Chapter 2:** Literature Review & Comparative Gap Analysis
- **Chapter 3:** System Requirements Specification (SRS)
- **Chapter 4:** System Architecture & Full-Stack Design
- **Chapter 5:** Frontend Engineering (React 18, Next.js App Router & Tailwind CSS)
- **Chapter 6:** Relational Database Design & Prisma ORM Implementation
- **Chapter 7:** REST API Specification & Security Engineering
- **Chapter 8:** Algorithmic & Multimodal AI Processing Pipeline
- **Chapter 9:** Module-by-Module User Workflows & Seeded Evaluation Scenarios
- **Chapter 10:** Testing, Verification & Quality Assurance
- **Chapter 11:** Deployment, Environment Configuration & Operations
- **Chapter 12:** Ethical Safeguards, Limitations, Conclusion & Future Scope
- **Appendices:** Demo Credentials Matrix & Technical Glossary

---

### List of Figures & Tables

| Reference | Title | Section |
| :--- | :--- | :--- |
| Figure 4.1 | Three-Tier Full-Stack Architecture of JanSetu | Section 4.1 |
| Figure 4.2 | End-to-End Request & AI Triage Lifecycle Sequence | Section 4.5 |
| Figure 6.1 | Relational Entity-Relationship Diagram (12 Models) | Section 6.2 |
| Table 2.1 | Comparative Analysis of Legacy Portals vs. JanSetu | Section 2.5 |
| Table 3.1 | Technology Stack & Package Versions (`package.json`) | Section 3.4 |
| Table 5.1 | Complete Next.js App Router Page & Layout Inventory | Section 5.9 |
| Table 6.1 | Enumerations & Domain State Transitions | Section 6.3 |
| Table 7.1 | REST Mutation Route Handler Contracts | Section 7.2 |
| Table 8.1 | Deterministic Taxonomy Rules & Department Mapping | Section 8.3 |
| Table 8.2 | Fraud Risk Scoring Signal Weights | Section 8.8 |
| Table 10.1 | Automated Vitest Unit Test Coverage Matrix | Section 10.2 |
| Table 11.1 | Environment Configuration Variable Reference | Section 11.1 |

---

## Chapter 1: Introduction & Problem Formulation

### 1.1 Civic Governance Background

Municipal corporations and urban local bodies operate critical public infrastructure spanning arterial roads, potable water supply networks, underground sewerage systems, street lighting grids, and solid waste sanitation. Timely maintenance depends heavily on citizen-reported field intelligence because municipal engineering teams cannot continuously inspect every lane, junction, and neighborhood utility node manually.

Over the past decade, digital e-governance portals have largely replaced paper complaint registers. Citizens can now submit web forms or upload photographs from mobile devices. However, digitizing a form without automating classification, spatial clustering, evidence verification, and workload routing merely moves manual bottlenecks from physical desks into relational databases. As urban density increases, municipal back-offices face mounting ticket queues where legitimate emergencies are delayed by misrouted dockets, duplicated reports, and noisy spam entries.

### 1.2 Core Bottlenecks in Legacy Grievance Portals

Empirical analysis of conventional municipal grievance platforms reveals four recurring operational failures:

1. **Departmental Misrouting & Jurisdiction Confusion:**
   Citizens rarely understand internal municipal boundaries—for example, distinguishing between stormwater drains managed by a Water Supply & Sewerage Board (`WATER`) versus road surface cave-ins managed by a Public Works Department (`PWD`), or streetlamp wiring faults owned by an Electricity Authority (`ELEC`). When forced to pick a department manually from a generic dropdown, misclassified complaints sit idle until clerical staff manually reassign them.

2. **Duplicate Incident Inundation:**
   High-visibility public failures—such as a burst water trunk line flooding a busy market or a cluster of dark streetlights on a flyover—routinely prompt 10 to 50 independent residents to submit separate complaints within hours. Legacy portals treat each submission as an isolated row, inflating backlog statistics and dispatching redundant inspection crews to the same GPS coordinates.

3. **Unverified Evidence & Spam Pollution:**
   Publicly accessible web forms attract keyboard-smash test submissions (`asdfghjk`, `12345`), vague one-line complaints lacking actionable detail, rapid automated burst submissions, and recycled or off-topic stock images. Without automated anomaly indicators, field inspectors waste hours traveling to non-existent incidents.

4. **Opaque Status Tracking & Unbalanced Officer Queues:**
   Citizens often receive a ticket number with minimal visibility into why a case was reassigned or what field action occurred. Simultaneously, naive round-robin or static zone assignments overload certain field engineers while leaving other active department officers under-utilized.

### 1.3 Problem Statement

> *Design and implement a full-stack, role-isolated municipal grievance redressal web portal (**JanSetu**) that enables citizens to submit geo-tagged photographic complaints, while automatically classifying civic categories, clustering spatially and textually overlapping duplicates, computing explainable advisory fraud risk scores, and balancing officer workloads—without relying on opaque automated rejections or biometric tracking.*

### 1.4 System Objectives

To address the problem statement systematically, the JanSetu system establishes seven measurable engineering objectives:

1. **Streamlined Multi-Step Evidence Capture:** Provide an accessible, mobile-responsive 4-step submission wizard enabling citizens to describe an incident, upload validated photographic evidence, drop an interactive map pin (or capture browser GPS with reverse geocoding), and review their submission before logging.
2. **Automated Explainable Classification:** Classify incoming complaints into standardized civic categories (`ROADS`, `WATER_SUPPLY`, `SANITATION`, `LIGHTING`, `DRAINAGE`, `PUBLIC_DAMAGE`, `OTHER`), determine initial priority levels (`LOW`, `MEDIUM`, `HIGH`, `URGENT`), and generate human-readable classification explanations.
3. **Zero-Cost Fallback Dual AI Architecture:** Support both a deterministic rule-based academic classifier (`MockAIProvider`) for offline/zero-cost demonstrations and a live multimodal **Google Gemini Vision** provider (`GeminiAIProvider`) with automatic fault-tolerant fallback.
4. **Multi-Signal Duplicate Detection:** Identify and link related active complaints within a $2.0\text{ km}$ Haversine radius by combining weighted text similarity, geographic proximity, category matching, SHA-256 photo hash comparison, and 60-day temporal decay—preserving all citizen reports rather than deleting duplicates.
5. **Advisory Fraud Risk Assessment:** Score incoming complaints on a $0$–$100$ scale across five transparent anomaly signals (`LOW`, `MEDIUM`, `HIGH`) strictly for internal officer scrutiny, while masking internal risk telemetry from citizens to prevent threshold gaming.
6. **Dynamic Workload-Balanced Routing:** Route tickets via preferred department, category defaults, custom keyword `RoutingRule` records, or AI classification, then assign the ticket to the active department officer with the fewest open complaints.
7. **Strict Role-Based Access Control & Auditability:** Enforce separate authenticated portals for Citizens, Department Officers, and System Administrators, backed by atomic status transactions and an immutable `AuditLog`.

### 1.5 Scope & System Boundaries

**In-Scope Capabilities:**
- Public landing page with live PostgreSQL registry KPIs and public reference number tracking (`/track?ref=...`).
- Citizen registration, multi-role login/logout, session persistence via HTTP-only JWT cookies.
- Citizen grievance filing wizard with local disk (`public/uploads`) or Vercel Blob image storage, Leaflet interactive mapping, personal grievance filtering/pagination, detailed timeline inspection, reopen capability for resolved grievances, and in-app notifications.
- Department Officer workspace scoped strictly to the officer's assigned department, featuring high-priority and high-risk triage panels, duplicate match inspection cards, fraud risk meters, internal staff notes vs. public resolution updates, and department workload distribution views.
- System Administrator console providing cross-department KPIs, average resolution time metrics, system-wide complaint filtering, department/officer/user directories, keyword routing rule inspection, and security audit log inspection.

**Explicit Out-of-Scope Boundaries:**
- Facial recognition, identity-document OCR, or citizen biometric profiling (intentionally excluded by ethical design).
- Automated deletion or silent rejection of high-risk citizen submissions without human officer verification.
- External SMS/WhatsApp telecom gateway dispatch or municipal GIS shapefile ingestion (documented under Future Scope).

### 1.6 Key Engineering Contributions

- **Clean Three-Layer Next.js App Router Separation:** Server routes (`src/app/`) are kept lean (typically 12–103 lines) by isolating all presentation markup in `src/components/` and all algorithms/security helpers in `src/lib/`.
- **StrictMode-Safe Interactive Mapping:** Dynamic client-side Leaflet integration (`next/dynamic` with `ssr: false`) featuring race-condition cancellation flags, `_leaflet_id` cleanup, `useCallback` + `useRef` stabilization, and Stored XSS protection via DOM `textContent` popup construction.
- **Magic-Byte Upload Hardening:** Server-side binary signature verification (`JPEG`, `PNG`, `WebP`) coupled with full-buffer SHA-256 content hashing inside `POST /api/upload` and server-side re-hashing inside `POST /api/complaints`.
- **Transparent Telemetry Masking:** Strict field-level data projection ensuring citizens and public docket trackers never receive `fraudRiskScore`, `fraudRiskLevel`, `duplicateScore`, `aiExplanation`, or `isInternal: true` staff remarks.

### 1.7 Stakeholder Analysis

| Stakeholder | Primary Goals | Key Interactions in JanSetu | Access Constraints |
| :--- | :--- | :--- | :--- |
| **Public Visitor** | Check transparency metrics and track known reference dockets | Views `/`, `/about`, `/how-it-works`, `/track?ref=...` | Sees public status timeline only; no internal notes or fraud scores |
| **Citizen** | File civic faults effortlessly and track verified resolution | Registers/logs in, uses `/citizen/submit`, views `/citizen/complaints/[id]`, reopens resolved dockets, reads notifications | Restricted to own `citizenId` complaints; cannot view fraud/duplicate internals |
| **Department Officer** | Triage valid faults, consolidate duplicate dispatches, verify flagged spam | Views `/officer`, `/officer/complaints/[id]`, inspects `FraudRiskMeter` & `DuplicateMatchCard`, posts internal notes or resolutions | Scoped strictly to own `officerProfile.departmentId`; must be `active: true` |
| **System Administrator** | Monitor city-wide SLA performance, department capacity, and audit security | Views `/admin`, `/admin/complaints`, `/admin/departments`, `/admin/officers`, `/admin/users`, `/admin/routing`, `/admin/audit` | Full read visibility across departments and `AuditLog` trail |

---

## Chapter 2: Literature Review & Comparative Gap Analysis

### 2.1 Evolution of Municipal E-Governance Portals

First-generation civic grievance systems digitized paper complaint forms into relational CRUD applications using server-rendered templates or simple REST frontends. While these systems successfully established unique tracking numbers (such as municipal docket IDs), their reliance on manual user-selected categories created severe classification noise. Citizens encountering an overflowing street drain surrounded by cracked asphalt frequently guessed arbitrarily between road maintenance and water supply, leading to inter-departmental ticket bouncing that extended mean time to resolution (MTTR).

### 2.2 Automated Text Classification in Civic Issue Triage

Natural Language Processing (NLP) research in public administration has explored two primary classification paradigms:
- **Deterministic Weighted Keyword Taxonomies:** Fast, zero-latency rule engines matching domain lexicons with word-boundary regular expressions. Their main strength is explainability—administrators can immediately inspect which linguistic markers triggered a routing decision—alongside deterministic reproducibility during offline evaluations.
- **Large Language & Multimodal Vision Models:** Modern transformer-based multimodal models (such as Google Gemini) analyze unstructured citizen narratives jointly with attached scene photographs. This addresses scenarios where text is brief or ambiguous while the photograph clearly reveals whether an issue involves a pothole, broken streetlight pole, or garbage dump.

JanSetu synthesizes both paradigms via a **Strategy / Provider Pattern** (`IAIProvider`), defaulting to a deterministic weighted rule classifier (`MockAIProvider`) while supporting live multimodal inference (`GeminiAIProvider`) with automatic fallback on timeout, API error, or invalid JSON output.

### 2.3 Spatial-Temporal Duplicate Incident Detection

Near-duplicate issue detection in urban crowdsourcing platforms (analogous to *311* municipal systems) cannot rely solely on exact string matching because two neighbors reporting the same water main rupture use different phrasing (`"Main water pipe burst near Sector 4"` vs. `"Underground municipal pipe ruptured in commercial market"`). Conversely, relying purely on geographic radius merges unrelated complaints on the same street (e.g., a streetlight outage 20 meters away from a garbage pileup).

Effective civic deduplication therefore requires **multi-signal fusion** combining:
1. Spatial distance over WGS84 coordinates using the **Haversine great-circle formula**.
2. Tokenized cosine overlap similarity after stop-word removal and light morphological stemming.
3. Categorical congruence and cryptographic media digest comparison (`SHA-256`).
4. Temporal decay so resolved or months-old issues do not falsely cluster with newly emerging incidents.

### 2.4 Anomaly & Fake Submission Detection in Crowdsourced Systems

Unlike financial fraud systems that auto-block transactions, civic portals operate as public utility services where false-positive automated rejections carry high civic cost—potentially silencing legitimate residents with poor literacy or low-end cameras. Consequently, academic civic-tech guidelines advocate **advisory human-in-the-loop risk scoring**: surfacing transparent anomaly flags (gibberish patterns, cross-account photo reuse, submission bursts, visual/textual mismatch) to human inspectors while guaranteeing that every citizen submission remains preserved for accountable verification.

### 2.5 Comparative Gap Analysis Matrix

| Feature / Capability | Traditional 311 / Web Forms | Basic ML-Only Academic Prototypes | **JanSetu Platform (Implemented)** |
| :--- | :--- | :--- | :--- |
| **Department Routing** | Manual citizen dropdown selection | Single text classifier without rules | 5-tier cascade: Preferred -> Category -> Custom `RoutingRule` -> AI Code -> Fallback |
| **Officer Assignment** | Manual clerk dispatch or random | Static round-robin | Dynamic least-open-ticket workload balancing per department |
| **Duplicate Handling** | None (creates isolated tickets) | Text-only similarity | Multi-signal: Haversine Geo ($35\%$) + Cosine Text ($35\%$) + Category ($15\%$) + SHA-256 Image ($15\%$) $\times$ Temporal Decay |
| **Photo Verification** | Extension check only (`.jpg`) | No content hash or vision check | Binary magic-byte header validation + SHA-256 cross-user reuse check + optional Gemini Vision match |
| **Spam / Fake Mitigation** | Manual deletion or basic CAPTCHA | Binary black-box auto-reject | Transparent 5-signal $0$–$100$ advisory score (`LOW`/`MEDIUM`/`HIGH`) + telemetry hidden from citizens |
| **Frontend Architecture** | Full-page reload MPA or heavy SPA | Unstructured client `useEffect` fetches | Hybrid React Server Components + isolated `'use client'` islands + `router.refresh()` |
| **Audit & Traceability** | Mutable status column only | Minimal logging | Transactional `ComplaintStatusHistory` (public vs. internal notes) + `AuditLog` |

### 2.6 Architectural Rationale for JanSetu

Based on the gap analysis above, JanSetu was engineered around four deliberate design principles:
1. **Zero-Config Evaluation Readiness:** Works end-to-end offline using `MockAIProvider` and local `public/uploads/` storage, while scaling cleanly to live Gemini Vision and Vercel Blob storage via environment variables.
2. **Explainability Over Black-Box Automation:** Every AI prediction, duplicate link, and fraud flag stores human-readable rationales (`aiExplanation`, `matchReason`, `flagReasons`) displayed in the officer UI.
3. **Defense-in-Depth Validation:** Client validation improves UX responsiveness, while server-side Zod schemas, magic-byte file parsing, RBAC server layouts, and API route guards enforce security boundaries independently.
4. **Strict Separation of Concerns:** Next.js routing/DB queries (`src/app/`), React UI components (`src/components/`), and domain/AI services (`src/lib/`) remain cleanly decoupled for maintainability and unit testing.

---

## Chapter 3: System Requirements Specification (SRS)

### 3.1 Functional Requirements

#### A. Public Portal & Authentication Module
- **FR-01 (Public Landing Analytics):** The system shall query live PostgreSQL counts (total registered dockets, resolved cases, active departments, duplicate-flagged reports) and display a recent non-high-risk featured docket on `/`.
- **FR-02 (Public Reference Tracker):** Any visitor shall be able to query a docket by case reference number (`?ref=GRV-...`, case-insensitive) on `/track` and inspect its public status timeline without exposing citizen PII, internal officer remarks, or fraud telemetry.
- **FR-03 (Citizen Self-Registration):** New citizens shall register at `/register` by providing full name (2–120 chars), unique email, optional phone, and password ($\ge 6$ chars), receiving an HTTP-only signed JWT cookie upon account creation.
- **FR-04 (Multi-Role Authentication):** Citizens, Officers, and Administrators shall authenticate at `/login`, with automatic server-side role redirection (`/citizen`, `/officer`, or `/admin`) and rejection of deactivated officer accounts (`active: false`).
- **FR-05 (Session Termination):** Authenticated users shall log out via `POST /api/auth/logout`, clearing the `grievance_session_token` cookie and redirecting to `/login`.

#### B. Citizen Grievance Module
- **FR-06 (4-Step Grievance Submission Wizard):** Authenticated citizens shall file complaints on `/citizen/submit` across four steps: (1) Details & optional category/urgency, (2) Photo evidence upload, (3) Interactive map pin / GPS & address entry, and (4) Review & accuracy consent confirmation.
- **FR-07 (Binary Image Upload & Hashing):** `POST /api/upload` shall validate binary magic bytes (`JPEG`, `PNG`, `WebP`), enforce configurable size limits (`MAX_UPLOAD_SIZE_MB`, default 5 MB), compute a SHA-256 content hash, and store files locally (`public/uploads/`) or in Vercel Blob.
- **FR-08 (Reverse Geocoding & Coordinate Lifting):** Moving or clicking the Leaflet pin or activating browser geolocation shall reverse-geocode coordinates via OpenStreetMap Nominatim and synchronize `(latitude, longitude, address)` with the wizard form state unless manually overridden.
- **FR-09 (Unique Docket Generation):** Upon submission (`POST /api/complaints`), the server shall generate a collision-resistant `GRV-YYYY-XXXXXX` reference number with retry logic (`P2002` unique constraint handling, up to 3 attempts).
- **FR-10 (Citizen Dashboard & Filtered Directory):** Citizens shall view summary KPIs on `/citizen`, search/filter/paginate their own filings on `/citizen/complaints`, and inspect full public timelines on `/citizen/complaints/[id]`.
- **FR-11 (Grievance Reopening):** Citizens shall reopen their own `RESOLVED` complaints via `PATCH /api/complaints/[id]/status`, triggering officer notifications and audit logs.
- **FR-12 (In-App Notifications):** Citizens shall view workflow notifications on `/citizen/notifications` and mark individual or all unread alerts as read (`PATCH /api/notifications`).

#### C. Automated AI & Triage Pipeline Module
- **FR-13 (Dual-Provider Civic Classification):** Every submitted complaint shall be classified into a civic category, confidence score ($0.05$–$0.99$), priority level, and recommended department code via `MockAIProvider` or `GeminiAIProvider`.
- **FR-14 (Multi-Signal Duplicate Detection):** The pipeline shall compare incoming complaints against up to 150 recent active complaints (last 60 days, non-rejected, bounding-box/hash/category pruned) and persist top matches ($\le 5$) meeting `DUPLICATE_THRESHOLD` into `ComplaintMatch`.
- **FR-15 (Advisory Fraud Risk Scoring):** The pipeline shall compute a clamped risk score ($5$–$98$), risk level (`LOW`, `MEDIUM`, `HIGH`), boolean indicators, flag reasons, and recommended officer actions, persisting both cached `Complaint` fields and full `ComplaintAnalysis` records.
- **FR-16 (Workload-Balanced Dispatch):** The routing engine shall select the target department and assign the docket to the active `OfficerProfile` in that department with the smallest count of open complaints (`OPEN_COMPLAINT_STATUSES`).

#### D. Department Officer Workspace Module
- **FR-17 (Department-Scoped Queue):** Officers shall view pending review counts, in-progress counts, duplicate flags, high-risk alerts, and filterable complaint queues scoped strictly to their `departmentId`.
- **FR-18 (Full Diagnostic Review Screen):** On `/officer/complaints/[id]`, officers shall inspect citizen contact details, classification confidence & rationale, `FraudRiskMeter`, `DuplicateMatchCard` links, interactive `LeafletComplaintMap`, photo evidence, and complete history (including internal remarks).
- **FR-19 (Transactional Status Transitions & Internal Notes):** Officers shall advance workflow states (`UNDER_REVIEW`, `ASSIGNED`, `IN_PROGRESS`, `AWAITING_CITIZEN_RESPONSE`, `RESOLVED`, `REJECTED`), attach mandatory resolution summaries when resolving, or record internal staff notes hidden from citizens, executed atomically inside `prisma.$transaction`.
- **FR-20 (Department Workload Visualization):** Officers shall monitor active vs. resolved ticket distribution across colleagues on `/officer/workload`.

#### E. System Administrator Console Module
- **FR-21 (City-Wide KPI & Resolution Analytics):** Administrators shall view system-wide ticket counts, average resolution time in hours (computed across up to 200 latest resolved dockets), department load breakdown bars, and category distributions on `/admin`.
- **FR-22 (Global Grievance Search & Multi-Facet Filtering):** Admins shall filter all system complaints by search string, department, status, and fraud risk level with pagination (`20` per page) on `/admin/complaints`.
- **FR-23 (Department, Officer, User & Routing Rule Directories):** Admins shall inspect municipal departments (`/admin/departments`), officer profiles and workloads (`/admin/officers`), user accounts (`/admin/users`), and active keyword routing rules & categories (`/admin/routing`).
- **FR-24 (Immutable Security & Action Audit Trail):** Admins shall inspect the latest 100 `AuditLog` entries—capturing logins, registrations, complaint submissions, and status updates with JSON metadata and IP addresses—on `/admin/audit`.

### 3.2 Non-Functional Requirements

- **NFR-01 (Security & Session Isolation):** Passwords must be salted and hashed via `bcryptjs` (`SALT_ROUNDS = 10`). Session tokens must use `HS256` JWTs stored in `httpOnly`, `SameSite=Lax` cookies (`secure: true` in production) to block client-side JavaScript XSS access.
- **NFR-02 (Fail-Closed Authorization):** Every role layout (`citizen`, `officer`, `admin`) and every API mutation handler must verify session validity and role/ownership permissions before executing database reads or mutations.
- **NFR-03 (Data Integrity & Atomicity):** Status updates and corresponding `ComplaintStatusHistory` insertions must execute inside an atomic PostgreSQL transaction (`prisma.$transaction`) so partial state corruption cannot occur.
- **NFR-04 (Fault-Tolerant AI Execution):** External AI timeouts (`20s` per Gemini request), transient `429`/`503` errors, or missing API keys must gracefully degrade to `MockAIProvider` or safe manual triage fallback without failing citizen complaint persistence.
- **NFR-05 (Performance & SSR Safety):** Heavy browser-only mapping libraries (`leaflet`) must be dynamically code-split with `{ ssr: false }`. Read-heavy dashboards must leverage React Server Components to eliminate unnecessary client-side API waterfalls.
- **NFR-06 (Accessibility & Responsiveness):** UI controls must associate labels with unique `React.useId()` identifiers, expose semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`, `<dl>`, `role="alert"`), support keyboard focus rings, and adapt across mobile, tablet, and desktop viewports.
- **NFR-07 (Ethical & Privacy Compliance):** No biometric or facial recognition inference may be run on uploaded images, and no citizen submission may be automatically rejected by risk heuristics.

### 3.3 Software & Hardware Requirements

**Software Environment:**
- **Runtime:** Node.js `18.x` or `20.x` (with `npm`)
- **Database:** PostgreSQL `14+` / `16` (local instance or managed cloud PostgreSQL such as Neon / Supabase)
- **Framework & Compiler:** Next.js `14.2.15`, React `18.3.1`, TypeScript `5.6.3`
- **ORM & Schema Tooling:** Prisma `5.21.1` (`prisma generate`, `prisma db push`, `prisma migrate dev`, `ts-node` seeding)
- **Browser Compatibility:** Modern Chromium, Firefox, Safari, or Edge with JavaScript enabled (for client interactions and Leaflet OpenStreetMap rendering)

**Hardware Requirements (Development / Evaluation Node):**
- Processor: Dual-core x64/ARM64 CPU (Quad-core recommended for local Next.js compilation + PostgreSQL)
- Memory: Minimum 4 GB RAM (8 GB recommended)
- Disk Space: 500 MB free space (dependencies, Next.js build cache, and local `public/uploads` test photos)
- Network: Optional internet access (needed only for OpenStreetMap map tiles, Nominatim reverse geocoding, Google Fonts, or live Gemini/Vercel Blob integration)

### 3.4 Complete Technology Stack & Package Justification

Verified directly against `package.json`:

| Layer | Package / Tool | Version (`package.json`) | Architectural Role in JanSetu |
| :--- | :--- | :--- | :--- |
| **UI Library** | `react`, `react-dom` | `^18.3.1` | Declarative component model, hooks (`useState`, `useEffect`, `useRef`, `useCallback`, `useId`), StrictMode, React 18 automatic batching |
| **Full-Stack Framework** | `next` | `^14.2.15` | App Router, React Server Components, Nested Layouts, REST Route Handlers, `next/dynamic`, `next/navigation` |
| **Language** | `typescript` | `^5.6.3` | Strict static typing (`strict: true`), interface contracts across `src/types/index.ts`, Prisma generated types |
| **Database & ORM** | `prisma`, `@prisma/client` | `^5.21.1` | Declarative schema modeling (`schema.prisma`), type-safe PostgreSQL queries, `$transaction` ACID writes |
| **Schema Validation** | `zod` | `^3.23.8` | Runtime request body validation across all API handlers and strict JSON validation for Gemini AI responses |
| **Styling & Icons** | `tailwindcss`, `clsx`, `tailwind-merge`, `lucide-react` | `^3.4.14` / `^2.1.1` / `^2.5.4` / `^0.453.0` | Utility-first design system, conflict-free class composition (`cn()`), sharp civic vector icons |
| **Geospatial Maps** | `leaflet`, `@types/leaflet` | `^1.9.4` / `^1.9.14` | Interactive pin-drop location picker, draggable markers, OpenStreetMap tile rendering |
| **Authentication & Security** | `bcryptjs`, `jsonwebtoken` | `^2.4.3` / `^9.0.2` | Salted password hashing (`SALT_ROUNDS = 10`) and HS256 JWT session signing/verification |
| **Cloud Media Storage** | `@vercel/blob` | `^2.9.0` | Production-ready object storage for uploaded evidence images when `BLOB_READ_WRITE_TOKEN` is configured |
| **Date Formatting** | `date-fns` | `^3.6.0` | Date utility dependency alongside `Intl`/`toLocaleDateString('en-IN')` formatters |
| **Testing** | `vitest` | `^2.1.3` | Fast TypeScript unit testing with `vi.mock` for classification, duplicate math, fraud heuristics, and auth security |
| **Form Package Note** | `react-hook-form` | `^7.53.0` | Declared in `package.json`, though active UI forms use native React controlled `useState` handlers and `<form method="GET">` URL filters |

---

## Chapter 4: System Architecture & Full-Stack Design

### 4.1 Three-Tier Layered Architecture

JanSetu employs a strictly partitioned **three-tier full-stack architecture** hosted inside a unified Next.js 14 App Router TypeScript workspace (`tsconfig.json` with `"strict": true` and `@/* -> ./src/*` module resolution). Unlike fragmented architectures that separate a React client SPA from a standalone Express/Flask backend—introducing cross-origin (CORS) configuration, duplicated DTO types, and redundant GET endpoints—JanSetu co-locates Server Components, REST mutation Route Handlers, UI view components, and backend AI/database services inside a single typed repository while keeping their module boundaries completely clean.

**Figure 4.1: Three-Tier Full-Stack Architecture of JanSetu**

```
+------------------------------------------------------------------------------------+
|                           TIER 1: CLIENT PRESENTATION LAYER                        |
|   ('use client' Interactive Islands + Hydrated Views + Browser-Only Map Widgets)   |
|                                                                                    |
|  - Public Navigation: Navbar (mobile drawer, logout), PortalNav (role sub-bar)     |
|  - Auth Forms: LoginForm (quick-fill demo credentials), RegisterForm               |
|  - Citizen Wizard: SubmitGrievanceWizard (4 steps, File Upload, Consent)           |
|  - Geospatial UI: LeafletLocationPicker (GPS + Nominatim), LeafletComplaintMap     |
|  - Workflow Islands: OfficerActionConsole, ReopenComplaintButton,                  |
|                      MarkNotificationsReadButton, GlobalError boundary             |
+------------------------------------------------------------------------------------+
                                         │
               HTTPS / JSON / FormData / httpOnly JWT Cookie / router.refresh()
                                         ▼
+------------------------------------------------------------------------------------+
|                       TIER 2: NEXT.JS 14 APP ROUTER & RBAC LAYER                   |
|              (React Server Components, Nested Layouts & Route Handlers)            |
|                                                                                    |
|  - RootLayout: Loads Google Fonts, calls getSessionUser(), wraps Navbar & Footer   |
|  - Nested Role Layouts:                                                            |
|      * /citizen/layout.tsx  -> Requires authenticated session                      |
|      * /officer/layout.tsx  -> Requires OFFICER or ADMIN role                      |
|      * /admin/layout.tsx    -> Requires ADMIN role                                 |
|  - Server Pages (force-dynamic): Direct Prisma reads -> pass props to *Views.tsx   |
|  - Mutation Route Handlers (src/app/api/**):                                       |
|      * POST /api/auth/login, /register, /logout                                    |
|      * POST /api/upload (Magic bytes + SHA-256 + Blob / public/uploads)            |
|      * POST /api/complaints (Zod + server re-hash + AI Pipeline + Notification)    |
|      * PATCH /api/complaints/[id]/status (RBAC + prisma.$transaction)              |
|      * PATCH /api/notifications                                                    |
+------------------------------------------------------------------------------------+
                                         │
                  ┌──────────────────────┴──────────────────────┐
                  ▼                                             ▼
+---------------------------------------+     +--------------------------------------+
|    TIER 3A: AI & DOMAIN SERVICE LAYER |     |    TIER 3B: RELATIONAL DATA TIER     |
|           (src/lib/ai/* & lib/*)      |     |       (PostgreSQL + Prisma ORM)      |
|                                       |     |                                      |
| - Provider: MockAIProvider / Gemini   |     | - 12 Relational Tables & 4 Enums     |
| - Classifier: CATEGORY_RULES + RegEx  |     | - Composite & Geo Spatial Indexes    |
| - Deduplication: Haversine + Cosine   |     | - Cascade Deletion & ACID Writes     |
|   Token Overlap + Hash + 60-day Decay |     | - AuditLog & ComplaintStatusHistory  |
| - Fraud Scoring: 5 Advisory Vectors   |     | - Singleton PrismaClient (db/prisma) |
| - Routing: 5-Tier Dept + Min-Open     |     | - Seeded Evaluation Dataset          |
+---------------------------------------+     +--------------------------------------+
```

```mermaid
flowchart TB
    Browser["Browser Client (React 18 Hydration)"]
    RSCLayout["RootLayout & Role Layouts (Server Auth Guard)"]
    RSCPage["Server Component Page (Prisma Direct Read)"]
    PureViews["Stateless View Components (CitizenViews / OfficerViews / AdminViews)"]
    ClientIsland["Interactive Client Islands ('use client')"]
    Leaflet["next/dynamic (ssr: false) Leaflet Maps"]
    API["Next.js API Route Handlers (Zod Validation)"]
    Pipeline["AI Pipeline (Classify -> Deduplicate -> Fraud -> Route)"]
    DB[("PostgreSQL 16 via Prisma ORM")]

    Browser -->|"HTTP GET /route"| RSCLayout
    RSCLayout -->|"getSessionUser() OK"| RSCPage
    RSCPage -->|"Read Queries"| DB
    RSCPage -->|"Typed Props"| PureViews
    PureViews -->|"Composes"| ClientIsland
    ClientIsland -->|"Browser-only Mount"| Leaflet
    ClientIsland -->|"POST / PATCH JSON or FormData"| API
    API -->|"Validates & Persists"| DB
    API -->|"On Complaint Create"| Pipeline
    Pipeline -->|"Updates AI Metrics & Matches"| DB
    API -->|"JSON Response + router.refresh()"| Browser
```

### 4.2 Complete Repository Directory & File Inventory

Every source file in the repository belongs to an explicit architectural layer:

| Directory / File | Architectural Responsibility |
| :--- | :--- |
| `prisma/schema.prisma` | PostgreSQL schema definition: 4 enums (`Role`, `ComplaintStatus`, `Priority`, `FraudRiskLevel`) and 12 relational models |
| `prisma/seed.ts` | Idempotent seed script creating 4 departments, 7 users (1 admin, 3 officers, 3 citizens), 6 categories, 5 routing rules, 6 realistic grievances, duplicate links, analysis logs, notifications, and audit logs |
| `src/app/layout.tsx` | Root Server Layout injecting `IBM Plex Sans`, `Newsreader`, and `IBM Plex Mono`, reading `getSessionUser()`, and wrapping `<Navbar>` + `<main>{children}</main>` + `<Footer>` |
| `src/app/globals.css` | Tailwind directives, CSS custom properties (`--ease-civic`, font variables), custom scrollbar rules, and `.leaflet-container` z-index stabilization |
| `src/app/error.tsx` | Client-side React Error Boundary fallback (`'use client'`) logging runtime errors and rendering a `reset()` recovery button |
| `src/app/not-found.tsx` | Custom 404 fallback page with navigation links back to `/` and `/track` |
| `src/app/page.tsx` | Public landing page Server Component executing parallel `Promise.all` counts and selecting the latest non-high-risk featured docket |
| `src/app/track/page.tsx` | Public reference tracker Server Component parsing `?ref=` or `?search=` query params and filtering `statusHistory` with `isInternal: false` |
| `src/app/about/page.tsx`, `how-it-works/page.tsx` | Public architecture & 6-stage pipeline documentation pages delegating rendering to `AboutView` and `HowItWorksView` |
| `src/app/login/page.tsx`, `register/page.tsx` | Public authentication routes rendering `LoginForm` and `RegisterForm` |
| `src/app/citizen/*` | Protected Citizen Portal (`layout.tsx`, `page.tsx`, `submit/page.tsx`, `complaints/page.tsx`, `complaints/[id]/page.tsx`, `notifications/page.tsx`, `profile/page.tsx`) |
| `src/app/officer/*` | Protected Officer Workspace (`layout.tsx`, `page.tsx`, `complaints/page.tsx`, `complaints/[id]/page.tsx`, `workload/page.tsx`) |
| `src/app/admin/*` | Protected Admin Console (`layout.tsx`, `page.tsx`, `complaints/page.tsx`, `departments/page.tsx`, `officers/page.tsx`, `routing/page.tsx`, `users/page.tsx`, `audit/page.tsx`) |
| `src/app/api/*` | Seven REST mutation endpoints (`auth/login`, `auth/register`, `auth/logout`, `upload`, `complaints`, `complaints/[id]/status`, `notifications`) |
| `src/components/ui/*` | Reusable primitive components: `alert.tsx`, `badge.tsx`, `button.tsx`, `card.tsx`, `input.tsx`, `select.tsx`, `textarea.tsx` |
| `src/components/layout/*` | Global shell components: `Navbar.tsx`, `Footer.tsx`, `PortalNav.tsx` |
| `src/components/complaints/*` | Domain-specific components: `DuplicateMatchCard.tsx`, `FraudRiskMeter.tsx`, `MarkNotificationsReadButton.tsx`, `OfficerActionConsole.tsx`, `ReopenComplaintButton.tsx`, `StatusTimeline.tsx` |
| `src/components/maps/*` | Browser-only Leaflet wrappers: `LeafletLocationPicker.tsx`, `LeafletComplaintMap.tsx` |
| `src/components/views/*` | Composed page-level views: `PublicViews.tsx`, `AuthForms.tsx`, `CitizenViews.tsx`, `SubmitGrievanceWizard.tsx`, `OfficerViews.tsx`, `AdminViews.tsx`, `SharedUI.tsx` |
| `src/lib/ai/*` | AI service modules: `types.ts`, `provider.ts`, `classification.ts`, `duplicate-detection.ts`, `fraud-risk.ts`, `routing.ts`, `pipeline.ts` |
| `src/lib/auth/*` | Security helpers: `password.ts` (`bcryptjs`), `session.ts` (`jsonwebtoken` HS256 & HTTP-only cookie management) |
| `src/lib/db/prisma.ts` | Singleton `PrismaClient` wrapper preventing connection pool exhaustion across Next.js hot reloads |
| `src/lib/audit/index.ts` | Non-blocking `logAuditEvent()` helper persisting immutable audit rows |
| `src/lib/notifications/index.ts` | Non-blocking `createNotification()` helper writing user alert records |
| `src/lib/utils/index.ts` | Tailwind `cn()`, `formatDate()`, `calculateHaversineDistance()`, `calculateTextSimilarity()`, `generateReferenceNumber()` |
| `src/types/index.ts` | Shared TypeScript interfaces, unions, and status arrays (`OPEN_COMPLAINT_STATUSES`, `AuthUser`, `FullAIAnalysisReport`, etc.) |
| `tests/*` | Automated Vitest test files (`ai-classification.test.ts`, `auth-roles.test.ts`, `duplicate-detection.test.ts`, `fraud-risk.test.ts`) |

### 4.3 Hybrid Server/Client Component Boundary Model

A central architectural pattern in JanSetu is **minimizing client-side JavaScript bundles** while maximizing server-side security and query speed:

1. **Server Components by Default:** Every file inside `src/app/` (except `error.tsx`) and the high-level view modules (`PublicViews.tsx`, `CitizenViews.tsx`, `OfficerViews.tsx`, `AdminViews.tsx`, `SharedUI.tsx`, `StatusTimeline.tsx`, `FraudRiskMeter.tsx`, `DuplicateMatchCard.tsx`) run as **React Server Components (RSC)**—they execute only on Node.js, serialize pure HTML/RSC payloads to the browser, and ship zero component JavaScript for static display markup.
2. **Isolated `'use client'` Islands:** Only components requiring React browser state (`useState`), side effects (`useEffect`), refs (`useRef`), browser geolocation, Leaflet DOM manipulation, or `fetch()` mutation calls declare `'use client'` at line 1:
   - `src/components/layout/Navbar.tsx`
   - `src/components/layout/PortalNav.tsx`
   - `src/components/views/AuthForms.tsx`
   - `src/components/views/SubmitGrievanceWizard.tsx`
   - `src/components/complaints/OfficerActionConsole.tsx`
   - `src/components/complaints/ReopenComplaintButton.tsx`
   - `src/components/complaints/MarkNotificationsReadButton.tsx`
   - `src/components/maps/LeafletLocationPicker.tsx`
   - `src/components/maps/LeafletComplaintMap.tsx`
   - `src/app/error.tsx`
3. **Seamless Server Revalidation (`router.refresh()`):** Instead of keeping a client-side global store synchronized manually with mutations, client islands send `POST`/`PATCH` requests to `/api/*` and immediately invoke `router.refresh()`. Next.js re-executes the surrounding Server Component on the server and merges updated server props into the existing client tree without losing scroll position or triggering a hard browser reload.

### 4.4 Dual-Layer Role-Based Access Control (RBAC)

JanSetu enforces **defense-in-depth RBAC** at two distinct boundaries so that neither UI route traversal nor direct HTTP API invocation can bypass role scoping:

1. **Layer 1 — Nested Server Layouts & Ownership Checks (`src/app/`):**
   - `src/app/citizen/layout.tsx`: Calls `await getSessionUser()`. If `null`, immediately executes `redirect('/login')` before rendering any `/citizen/*` child page.
   - `src/app/officer/layout.tsx`: Verifies authenticated session AND enforces `user.role === 'OFFICER' || user.role === 'ADMIN'`, redirecting unauthorized roles to `/citizen`.
   - `src/app/admin/layout.tsx`: Enforces `user.role === 'ADMIN'`, redirecting non-admins to `/citizen`.
   - **Record-Level Ownership & Department Scoping:**
     - `src/app/citizen/complaints/[id]/page.tsx` verifies `complaint.citizenId === user.id` for citizens.
     - `src/app/officer/complaints/[id]/page.tsx` verifies `user.officerProfile?.departmentId && complaint.departmentId === user.officerProfile.departmentId` for officers.
   - **Deactivated Officer Rejection:** Inside `getSessionUser()` (`src/lib/auth/session.ts:84-86`), if `user.role === 'OFFICER'` and `(!user.officerProfile || !user.officerProfile.active)`, authentication returns `null` immediately—revoking access across every page and API route instantaneously.

2. **Layer 2 — API Route Handler Authorization:**
   Every mutation handler (`POST /api/upload`, `POST /api/complaints`, `PATCH /api/complaints/[id]/status`, `PATCH /api/notifications`) independently calls `await getSessionUser()`, checks exact role constraints (e.g., only `CITIZEN` may submit new complaints; citizens may only transition `RESOLVED -> REOPENED` on their own complaints; officers may only transition complaints within their own department), and fails closed with `401 Unauthorized` or `403 Forbidden`.

### 4.5 End-to-End Request Lifecycle Sequence

**Figure 4.2: Citizen Filing, AI Triage, and Officer Resolution Lifecycle**

```mermaid
sequenceDiagram
    actor Citizen
    participant Wizard as SubmitGrievanceWizard (Client)
    participant UploadAPI as POST /api/upload
    participant ComplaintAPI as POST /api/complaints
    participant Pipeline as runFullAIProcessingPipeline
    participant DB as PostgreSQL (Prisma)
    actor Officer
    participant Console as OfficerActionConsole (Client)
    participant StatusAPI as PATCH /api/complaints/[id]/status

    Citizen->>Wizard: Fills Step 1 Details & uploads photo (Step 2)
    Wizard->>UploadAPI: POST FormData (file)
    UploadAPI->>UploadAPI: Verify magic bytes (JPEG/PNG/WebP) + SHA-256 hash
    UploadAPI-->>Wizard: 201 { storageUrl, imageHash, fileSize, mimeType }
    Citizen->>Wizard: Drops map pin / GPS (Step 3) -> Nominatim reverse geocode
    Citizen->>Wizard: Confirms consent & clicks Submit (Step 4)
    Wizard->>ComplaintAPI: POST JSON payload (title, description, coords, images, consent)
    ComplaintAPI->>ComplaintAPI: Zod safeParse + server-side image hash recomputation
    ComplaintAPI->>DB: Create Complaint (SUBMITTED) + ComplaintImage + StatusHistory
    ComplaintAPI->>Pipeline: Trigger AI Pipeline
    Pipeline->>Pipeline: 1. Classify (Mock or Gemini Vision)
    Pipeline->>DB: 2. Query 60-day candidates -> Duplicate Detection
    Pipeline->>DB: 3. Check 10m velocity & image hash reuse -> Fraud Score
    Pipeline->>DB: 4. Route Dept & pick min-workload active Officer
    Pipeline->>DB: Persist ComplaintMatch, ComplaintAnalysis, Update Complaint, Notify Officer
    ComplaintAPI-->>Wizard: 201 { referenceNumber, aiSummary } (Fraud telemetry masked!)
    Officer->>Console: Opens /officer/complaints/[id] -> views FraudRiskMeter & Duplicates
    Officer->>Console: Selects RESOLVED + enters resolutionSummary & remarks
    Console->>StatusAPI: PATCH { status: RESOLVED, resolutionSummary, remarks }
    StatusAPI->>DB: prisma.$transaction (Update Complaint + Create StatusHistory)
    StatusAPI->>DB: Notify Citizen + Write AuditLog
    StatusAPI-->>Console: 200 OK -> router.refresh() updates Server Component UI
```

---

## Chapter 5: Frontend Engineering (React 18, Next.js App Router & Tailwind CSS)

### 5.1 React 18 Declarative Architecture & ES6+ Immutability Patterns

Every visual module in JanSetu is built with **React 18 (`^18.3.1`) functional components** written in strict TypeScript (`.tsx`). Rather than mutating DOM nodes imperatively, components return declarative JSX structures computed purely from props and state.

Key ES6+ and immutability practices enforced across the UI layer include:
1. **Immutable Array State Updates:** Because React detects state changes using **referential equality (`Object.is`)**, calling `.push()` or `.splice()` directly on a state array would fail to trigger reconciliation. In `SubmitGrievanceWizard.tsx`:
   - Uploading an image appends via spread: `setImages((prev) => [...prev, data.data])` (line 90).
   - Removing an attached photo filters into a new array: `setImages((prev) => prev.filter((_, idx) => idx !== index))` (line 100).
2. **Non-Mutating Prop Sorting:** In `DuplicateMatchCard.tsx:39`, `Array.prototype.sort()` (which mutates arrays in place) is prevented from mutating incoming props by creating a shallow copy first:
   ```tsx
   const sortedMatches = [...matches].sort((a, b) => b.combinedScore - a.combinedScore);
   ```
3. **Destructuring, Rest Parameters & JSX Spreading:** Reusable UI wrappers unpack custom props and forward arbitrary native HTML attributes via `{...props}` (e.g., `Button`, `Input`, `Select`, `Textarea`, `Card`, `Alert`, `Badge`).
4. **Fragments & Keyed List Reconciliation:** React Fragments (`<>...</>`) avoid superfluous wrapper DOM nodes (e.g., `StatusSelectOptions()` in `SharedUI.tsx:126` and conditional auth clusters in `Navbar.tsx:95,112`). Stable database identifiers (`key={c.id}`, `key={dept.id}`, `key={item.href}`) ensure React's Fiber reconciler updates list elements efficiently.

### 5.2 Design System Primitives (`src/components/ui/`)

The UI toolkit consists of seven atomic, composable design primitives:

1. **`Button` & `buttonVariants()` (`src/components/ui/button.tsx`):**
   - Exposes six visual variants (`primary`, `secondary`, `outline`, `ghost`, `danger`, `success`) and three sizes (`sm`, `md`, `lg`).
   - Uses `React.forwardRef<HTMLButtonElement, ButtonProps>` to pass parent DOM refs cleanly.
   - Supports `isLoading`—automatically disabling interaction (`disabled={disabled || isLoading}`) and prepending an animated inline SVG spinner.
   - Extracts styling into `buttonVariants({ variant, size, className })` so `<Link>` components across the app render visually identical to buttons while preserving native anchor semantics.

2. **`Input`, `Select`, and `Textarea` (`input.tsx`, `select.tsx`, `textarea.tsx`):**
   - Each uses `React.forwardRef` to wrap native HTML form elements.
   - Each calls **`React.useId()`** (`const generatedId = React.useId(); const inputId = id || generatedId;`) to guarantee globally unique, hydration-safe `<label htmlFor={inputId}>` bindings for accessibility.
   - Uniformly renders optional `label`, validation `error` text (switching borders and focus rings to red), and `helperText` when no error is active.

3. **`Card` Compound Family (`src/components/ui/card.tsx`):**
   - Exports `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, and `CardFooter` for flexible slot-based composition via `children`.

4. **`Alert` (`src/components/ui/alert.tsx`):**
   - Supports `info`, `success`, `warning`, and `danger` variants mapped via dictionary lookup objects for background/border styling and Lucide status icons, always declaring `role="alert"` for screen readers.

5. **`Badge`, `DocketStamp`, `StatusBadge`, `PriorityBadge`, `FraudRiskBadge` (`src/components/ui/badge.tsx`):**
   - Provides domain-specialized semantic pills with `tabular-nums` alignment and color-coded status indicator dots (`statusDotColor` mapping all 8 `ComplaintStatus` values).

### 5.3 Component Composition & Responsibility Boundaries

JanSetu illustrates clean **component composition** and **separation of concerns**:
- **Compound Shell Composition:** `RootLayout` (`src/app/layout.tsx`) composes `<Navbar user={user} />`, `<main>{children}</main>`, and `<Footer />`. Role layouts (`citizen/layout.tsx`, `officer/layout.tsx`, `admin/layout.tsx`) compose `<PortalNav role="..." />` around `{children}`.
- **Component-as-Prop Pattern:** `EmptyState` (`src/components/views/SharedUI.tsx:90-122`) accepts Lucide icon components directly via props (`icon: Icon`, `actionIcon: ActionIcon`) and instantiates them dynamically as JSX elements.
- **Complex Page Composition:** `OfficerReviewView` (`src/components/views/OfficerViews.tsx:436-655`) assembles seven distinct domain widgets—`DocketStamp`, `StatusBadge`/`PriorityBadge`/`FraudRiskBadge`, `FraudRiskMeter`, `DuplicateMatchCard`, `LeafletComplaintMap`, `StatusTimeline`, and `OfficerActionConsole`—without containing any database queries or network fetch code itself.
- **Conditional Rendering Strategies:** All four idiomatic React strategies appear in production code: short-circuit `&&` (`error && <Alert>`), ternary `?:` (`user ? ... : ...`), early return guards (`if (submissionResult) return ...`), and `switch` dispatchers (`StatusBadge`).

### 5.4 Hooks, Side Effects & React 18 StrictMode Cleanup

With `reactStrictMode: true` enabled in `next.config.js`, React 18 intentionally performs a `mount -> unmount -> remount` cycle in development to surface leaked subscriptions or non-idempotent DOM side effects. JanSetu's Leaflet components handle this rigorously:

1. **`useEffect` with Async Cancellation & Teardown (`LeafletComplaintMap.tsx` & `LeafletLocationPicker.tsx`):**
   - Imports `leaflet` dynamically inside `useEffect` (`const L = (await import('leaflet')).default;`) so server environments never evaluate browser `window` references.
   - Uses a `let cancelled = false;` flag to abort initialization if the component unmounts before the dynamic import resolves.
   - Clears any residual Leaflet container token (`delete (container as any)._leaflet_id;`) left by interrupted mounts.
   - Returns an explicit cleanup callback (`mapInstanceRef.current.remove(); mapInstanceRef.current = null; markerRef.current = null;`) preventing duplicate map containers and memory leaks.

2. **Stabilizing Callbacks with `useCallback` & the Latest-Ref Pattern (`LeafletLocationPicker.tsx:22-58`):**
   - `handleReverseGeocode` is memoized with `useCallback(async (lat, lng) => { ... }, [])`, keeping its reference stable across `coords`, `isLocating`, and `geoError` state transitions so the map `useEffect` does not tear down on every drag event.
   - The parent callback prop `onLocationSelect` is stored inside `const onSelectRef = useRef(onLocationSelect); onSelectRef.current = onLocationSelect;`. This **Latest-Ref Pattern** allows `handleReverseGeocode` to invoke the freshest parent callback without requiring `onLocationSelect` in `useEffect`'s dependency array (which would otherwise recreate the Leaflet map whenever the parent passes a new inline arrow function).

3. **Programmatic DOM Ref (`SubmitGrievanceWizard.tsx:47,349,355`):**
   - `fileInputRef = useRef<HTMLInputElement>(null)` enables a custom accessible `<Button>` to open the browser file chooser (`fileInputRef.current?.click()`) while hiding the unstyled native `<input type="file">`.

4. **React 18 Automatic Batching & Derived State:**
   - Inside async submission handlers (`OfficerActionConsole.tsx:71-80`), consecutive state updates (`setFeedback`, `setRemarks`, `setResolutionSummary`, `setIsLoading`) after `await fetch(...)` are automatically batched by React 18 into a single render pass.
   - Computed flags such as `const isTerminalPublicStatus = status === 'RESOLVED' || status === 'REJECTED';` (`OfficerActionConsole.tsx:40`) and `const isPublicWarm = ...` (`Navbar.tsx:41`) are derived inline during render rather than stored in redundant `useState` hooks.

### 5.5 Lifting State Up in `SubmitGrievanceWizard` + `LeafletLocationPicker`

The most notable state-sharing pattern in the application occurs between `SubmitGrievanceWizard` (parent) and `LeafletLocationPicker` (child):
- `LeafletLocationPicker` manages local map interaction state (`coords`, `isLocating`, `addressLoading`, `geoError`), Leaflet marker dragging, map clicks, browser `navigator.geolocation.getCurrentPosition()`, and Nominatim reverse geocoding.
- Shared form data (`latitude`, `longitude`, `address`, `addressManuallyEdited`) is **lifted up** to `SubmitGrievanceWizard`.
- Whenever the user drags the pin, clicks the map, or triggers GPS, the child notifies the parent via `onLocationSelect(lat, lng, resolvedAddress)`.
- The parent updates `latitude` and `longitude`, and conditionally auto-populates `address` unless the user has manually edited the street landmark field (`if (resolvedAddr && (!addressManuallyEdited || !address.trim()))`).
- Consequently, Step 3's map, Step 3's `<Input>` address field, Step 4's Review summary card, and the final `POST /api/complaints` JSON body stay continuously synchronized.

### 5.6 Controlled vs. Uncontrolled Forms & Validation Strategy

JanSetu deliberately pairs two form paradigms depending on interaction complexity:

- **Controlled Forms (`value` + `onChange`):**
  - `LoginForm`: Controlled `email` and `password` state enables one-click demo autofill buttons (`handleFillDemo`) to update field values programmatically.
  - `RegisterForm`: Controlled `name`, `email`, `phone`, `password`, and `confirmPassword` fields with client-side password length ($\ge 6$) and equality verification before submission.
  - `SubmitGrievanceWizard`: Controlled step state (`currentStep` `1`–`4`), `title`, `description`, `categoryId`, `urgencyDeclared`, `address`, and `consentGiven`, with step-gated validation inside `handleNext()`.
  - `OfficerActionConsole`: Controlled workflow `status`, `remarks`, `resolutionSummary`, and `isInternal`. Selecting `RESOLVED` conditionally renders the required `resolutionSummary` textarea and automatically disables `isInternal`.

- **Uncontrolled Forms (`defaultValue` & `useRef`):**
  - **Search & Filter Bars:** `CitizenComplaintsView`, `OfficerQueueView`, `AdminComplaintsView`, `HomeView`, and `PublicTrackView` use standard `<form method="GET">` elements with `defaultValue={search || ''}` and `name` attributes. Submitting updates browser URL query parameters directly and triggers the Server Component to re-query PostgreSQL—requiring zero client JavaScript state!
  - **File Input:** `<input type="file" ref={fileInputRef} accept="image/jpeg,image/png,image/webp" />` remains uncontrolled (per HTML/React security rules for file inputs) and resets via `e.target.value = ''` after each upload.

### 5.7 Client-Side Navigation, Dynamic Routes, Query Params & Code Splitting

- **Soft SPA Transitions & Navigation Hooks:** `<Link href="...">` provides prefetched client transitions without full browser reloads. Interactive components use `useRouter()` (`router.push(...)`, `router.refresh()`) and `usePathname()` (`Navbar.tsx`, `PortalNav.tsx`) to highlight active navigation items.
- **Dynamic `[id]` Routes & `notFound()`:** `/citizen/complaints/[id]` and `/officer/complaints/[id]` read `params.id` and invoke `notFound()` (rendering `src/app/not-found.tsx`) when records do not exist.
- **URL `searchParams` & Pagination:** `src/app/track/page.tsx`, `src/app/citizen/complaints/page.tsx`, `src/app/officer/complaints/page.tsx`, and `src/app/admin/complaints/page.tsx` parse URL query parameters on the server, while `PaginationControls` (`SharedUI.tsx:37-88`) constructs clean query links via `new URLSearchParams()`.
- **Dynamic Code Splitting (`next/dynamic`):** Leaflet is never bundled into the initial page payload or evaluated during Node.js SSR. Instead, `SubmitGrievanceWizard.tsx`, `CitizenViews.tsx`, and `OfficerViews.tsx` import `LeafletLocationPicker` and `LeafletComplaintMap` using `next/dynamic(..., { ssr: false, loading: ... })`—analogous to `React.lazy()` with a loading fallback.

### 5.8 Tailwind CSS Design Tokens, `cn()` Utility & Accessibility Compliance

- **Custom Theme Configuration (`tailwind.config.ts`):** Defines warm civic-paper surfaces (`paper: #f6f4ef`, `paper-card: #fdfcf9`, `paper-raised: #edeae2`), ink typography hierarchy (`ink`, `ink-secondary`, `ink-muted`), a full `gov` slate-blue palette (`50`–`950`), semantic `civic` status colors, subtle elevation (`shadow-xs`, `shadow-float`), and cubic-bezier easing (`ease-civic`).
- **Conflict-Free Class Merging (`cn()`):** Implemented in `src/lib/utils/index.ts:4-6` by combining `clsx` and `tailwind-merge` so caller overrides passed via `className` cleanly supersede default utility classes.
- **Accessibility (WCAG-Aligned Practices):**
  - Semantic landmarks: `<header>`, `<nav aria-label="...">`, `<main>`, `<footer>`, `<dl>/<dt>/<dd>`, `<time>`.
  - Unique `React.useId()` label bindings in `Input`, `Select`, `Textarea`.
  - Accessible status disclosures: `role="alert"` on error banners (`Alert.tsx`, `LeafletLocationPicker.tsx`), `aria-expanded={mobileOpen}` on mobile navigation toggle (`Navbar.tsx:130`), and `focus-visible:ring-2` outlines across all interactive controls.

### 5.9 Complete App Router Page & View Inventory

**Table 5.1: Complete Next.js App Router Page & Layout Inventory**

| Route Path | File (`src/app/...`) | Access Role | Primary View / Component Rendered | Key Query / Data Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `/` (Root Shell) | `layout.tsx` | All | `<Navbar>`, `{children}`, `<Footer>` | Reads `getSessionUser()`, loads Google Fonts |
| `/` | `page.tsx` | Public | `HomeView` | `Promise.all` live counts + latest non-high-risk docket |
| `/track` | `track/page.tsx` | Public | `PublicTrackView` | Reads `?ref=`, case-insensitive match, hides `isInternal` |
| `/about` | `about/page.tsx` | Public | `AboutView` | Static architecture & ethical safeguard overview |
| `/how-it-works` | `how-it-works/page.tsx` | Public | `HowItWorksView` | 6-stage verification pipeline & duplicate formula |
| `/login` | `login/page.tsx` | Public | `LoginForm` (`'use client'`) | Controlled login form + quick-fill evaluation accounts |
| `/register` | `register/page.tsx` | Public | `RegisterForm` (`'use client'`) | Controlled citizen signup form |
| `/citizen/*` (Layout) | `citizen/layout.tsx` | Authenticated | `<PortalNav role="CITIZEN" />` | Redirects to `/login` if unauthenticated |
| `/citizen` | `citizen/page.tsx` | Citizen | `CitizenOverview` | Total, open, resolved KPIs + 5 latest filings |
| `/citizen/submit` | `citizen/submit/page.tsx` | Citizen | `SubmitGrievanceWizard` (`'use client'`) | Loads active categories for 4-step filing wizard |
| `/citizen/complaints` | `citizen/complaints/page.tsx` | Citizen | `CitizenComplaintsView` | Filterable (`status`, `search`), paginated (`10`/page) |
| `/citizen/complaints/[id]` | `citizen/complaints/[id]/page.tsx` | Owner Citizen | `CitizenComplaintDetailView` | Enforces `citizenId === user.id`, hides internal notes |
| `/citizen/notifications` | `citizen/notifications/page.tsx` | Citizen | `NotificationsView` | Latest 50 notifications + `MarkNotificationsReadButton` |
| `/citizen/profile` | `citizen/profile/page.tsx` | Citizen | `ProfileView` | Displays session account details |
| `/officer/*` (Layout) | `officer/layout.tsx` | Officer / Admin | `<PortalNav role="OFFICER" />` | Redirects non-staff to `/citizen` |
| `/officer` | `officer/page.tsx` | Officer / Admin | `OfficerOverview` | Dept-scoped pending, active, duplicate, high-risk KPIs |
| `/officer/complaints` | `officer/complaints/page.tsx` | Officer / Admin | `OfficerQueueView` | Dept-scoped filterable (`status`, `priority`, `riskLevel`, `search`), `15`/page |
| `/officer/complaints/[id]` | `officer/complaints/[id]/page.tsx` | Dept Officer / Admin | `OfficerReviewView` | Full telemetry, `FraudRiskMeter`, `DuplicateMatchCard`, `OfficerActionConsole` |
| `/officer/workload` | `officer/workload/page.tsx` | Officer / Admin | `OfficerWorkloadView` | Active vs. resolved workload bars per officer |
| `/admin/*` (Layout) | `admin/layout.tsx` | Admin Only | `<PortalNav role="ADMIN" />` | Redirects non-admins to `/citizen` |
| `/admin` | `admin/page.tsx` | Admin | `AdminOverview` | System KPIs, avg resolution hours, dept/cat bars, recent logs |
| `/admin/complaints` | `admin/complaints/page.tsx` | Admin | `AdminComplaintsView` | Global directory (`20`/page) with department/status/risk/search filters |
| `/admin/departments` | `admin/departments/page.tsx` | Admin | `AdminDepartmentsView` | Municipal departments, jurisdictions, officer/case counts |
| `/admin/officers` | `admin/officers/page.tsx` | Admin | `AdminOfficersView` | Officer directory with active queue & resolved counts |
| `/admin/routing` | `admin/routing/page.tsx` | Admin | `AdminRoutingView` | Active keyword `RoutingRule` table + `ComplaintCategory` cards |
| `/admin/users` | `admin/users/page.tsx` | Admin | `AdminUsersView` | Latest 50 users across roles with submission counts |
| `/admin/audit` | `admin/audit/page.tsx` | Admin | `AdminAuditView` | Latest 100 `AuditLog` rows with JSON metadata & IP addresses |
| Error / 404 | `error.tsx`, `not-found.tsx` | All | `GlobalError`, `NotFound` | Error recovery boundary & 404 fallback |

---

## Chapter 6: Relational Database Design & Prisma ORM Implementation

### 6.1 Database Paradigm & PostgreSQL Selection

JanSetu stores all domain entities in **PostgreSQL**, accessed exclusively through **Prisma ORM (`@prisma/client` `^5.21.1`)** via a hot-reload-safe singleton instance (`src/lib/db/prisma.ts`). PostgreSQL was selected over schemaless document databases due to three strict architectural requirements:
1. **Referential Integrity Across 12 Interrelated Entities:** Complaints link simultaneously to a submitting Citizen (`User`), an optional `ComplaintCategory`, a target `Department`, an assigned `OfficerProfile`, zero or more `ComplaintImage` records, immutable `ComplaintStatusHistory` transitions, `ComplaintAnalysis` JSON snapshots, directional `ComplaintMatch` duplicate edges, `Notification` alerts, and `AuditLog` entries.
2. **ACID Transactional Atomicity:** Status changes in `PATCH /api/complaints/[id]/status` must update `Complaint` fields (`status`, `resolutionSummary`, `resolvedAt`, `reopenedAt`) and append a `ComplaintStatusHistory` row together inside `prisma.$transaction`.
3. **Composite & Spatial Range Indexing:** High-frequency queries—such as citizen filing histories (`[citizenId, createdAt]`), department officer queues (`[departmentId, status]`), spatial duplicate bounding boxes (`[latitude, longitude]`), and photo hash deduplication (`[imageHash]`)—are backed by explicit B-tree indexes.

### 6.2 Entity-Relationship Diagram

**Figure 6.1: Relational Entity-Relationship Diagram (12 Models)**

```mermaid
erDiagram
    User ||--o| OfficerProfile : "has optional"
    User ||--o{ Complaint : "submits"
    User ||--o{ ComplaintStatusHistory : "acts in"
    User ||--o{ Notification : "receives"
    User ||--o{ AuditLog : "triggers"

    Department ||--o{ OfficerProfile : "employs"
    Department ||--o{ Complaint : "owns"
    Department ||--o{ ComplaintCategory : "default for"
    Department ||--o{ RoutingRule : "target of"

    OfficerProfile ||--o{ Complaint : "assigned to"

    ComplaintCategory ||--o{ Complaint : "categorizes"
    ComplaintCategory ||--o{ RoutingRule : "scoped to"

    Complaint ||--o{ ComplaintImage : "attaches"
    Complaint ||--o{ ComplaintStatusHistory : "logs"
    Complaint ||--o{ ComplaintAnalysis : "stores"
    Complaint ||--o{ ComplaintMatch : "source matches"
    Complaint ||--o{ ComplaintMatch : "target matches"
    Complaint ||--o{ Notification : "references"
```

### 6.3 Enumeration Definitions & State Transitions

Verified directly from `prisma/schema.prisma` (lines 10–38) and `src/app/api/complaints/[id]/status/route.ts` (lines 28–37):

**Table 6.1: Enumerations & Domain State Transitions**

| Enum | Allowed Values | Purpose & Behavioral Semantics |
| :--- | :--- | :--- |
| **`Role`** | `CITIZEN`, `OFFICER`, `ADMIN` | Enforces portal separation, layout guards, and API RBAC authorization (`default: CITIZEN`). |
| **`ComplaintStatus`** | `SUBMITTED`, `UNDER_REVIEW`, `ASSIGNED`, `IN_PROGRESS`, `AWAITING_CITIZEN_RESPONSE`, `RESOLVED`, `REJECTED`, `REOPENED` | Tracks docket lifecycle. `OPEN_COMPLAINT_STATUSES` includes all statuses except `RESOLVED` and `REJECTED` (`src/types/index.ts:28-35`). |
| **`Priority`** | `LOW`, `MEDIUM`, `HIGH`, `URGENT` | Represents triage urgency (`default: MEDIUM`). Elevated via urgency markers, citizen `urgencyDeclared`, or `RoutingRule.priority`. |
| **`FraudRiskLevel`** | `LOW`, `MEDIUM`, `HIGH` | Advisory classification derived from `fraudRiskScore` ($<35 \rightarrow$ `LOW`, $35\text{–}64 \rightarrow$ `MEDIUM`, $\ge 65 \rightarrow$ `HIGH` by default). |

**Staff Workflow Transition Rules (`ALLOWED_STAFF_TRANSITIONS`):**
- Any active/open state (`SUBMITTED`, `UNDER_REVIEW`, `ASSIGNED`, `IN_PROGRESS`, `AWAITING_CITIZEN_RESPONSE`, `REOPENED`) may transition to `UNDER_REVIEW`, `ASSIGNED`, `IN_PROGRESS`, `AWAITING_CITIZEN_RESPONSE`, `RESOLVED`, or `REJECTED`.
- `RESOLVED` may only remain `RESOLVED` (for additional remarks) or transition to `REOPENED`.
- `REJECTED` may transition to `REOPENED`, `UNDER_REVIEW`, or `REJECTED`.
- **Citizen Transition Rule:** Citizens may ONLY transition their own complaints from `RESOLVED` to `REOPENED` (`isInternal` forced `false`).

### 6.4 Comprehensive Data Dictionary (All 12 Prisma Models)

#### Model 1: `User` (`prisma/schema.prisma:40-57`)
Stores authentication identities and links across all roles.

| Field | Prisma Type | Attributes / Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `String` | `@id @default(cuid())` | Primary key |
| `name` | `String` | Required | Full display name |
| `email` | `String` | `@unique` | Normalized lowercase login identifier |
| `passwordHash` | `String` | Required | `bcryptjs` hash (`SALT_ROUNDS = 10`) |
| `phone` | `String?` | Optional | Contact mobile number |
| `role` | `Role` | `@default(CITIZEN)` | Role enumeration (`CITIZEN`, `OFFICER`, `ADMIN`) |
| `createdAt` | `DateTime` | `@default(now())` | Account creation timestamp |
| `updatedAt` | `DateTime` | `@updatedAt` | Auto-updated modification timestamp |

- **Relations:** `officerProfile` (`OfficerProfile?`), `complaintsSubmitted` (`Complaint[]` `"CitizenComplaints"`), `statusHistoryEntries` (`ComplaintStatusHistory[]`), `notifications` (`Notification[]`), `auditLogs` (`AuditLog[]`).
- **Indexes:** `@@index([role])`, unique index on `email`.

#### Model 2: `Department` (`prisma/schema.prisma:59-72`)
Represents municipal administrative departments (`PWD`, `WATER`, `ELEC`, `HEALTH`).

| Field | Prisma Type | Attributes / Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `String` | `@id @default(cuid())` | Primary key |
| `code` | `String` | `@unique` | Short department code (e.g., `PWD`, `WATER`, `ELEC`, `HEALTH`) |
| `name` | `String` | Required | Official department title |
| `description` | `String` | Required | Functional scope summary |
| `jurisdiction` | `String?` | Optional | Geographic service coverage zone |
| `createdAt` | `DateTime` | `@default(now())` | Creation timestamp |
| `updatedAt` | `DateTime` | `@updatedAt` | Last update timestamp |

- **Relations:** `officers` (`OfficerProfile[]`), `complaints` (`Complaint[]`), `categories` (`ComplaintCategory[]`), `routingRules` (`RoutingRule[]`).

#### Model 3: `OfficerProfile` (`prisma/schema.prisma:74-90`)
Extends a `User` account with municipal officer credentials, department link, and active flag.

| Field | Prisma Type | Attributes / Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `String` | `@id @default(cuid())` | Primary key |
| `userId` | `String` | `@unique` | FK to `User.id` (`onDelete: Cascade`) |
| `departmentId` | `String` | Required | FK to `Department.id` |
| `employeeId` | `String` | `@unique` | Municipal staff ID (e.g., `EMP-PWD-101`) |
| `badgeNumber` | `String?` | Optional | Field verification badge code |
| `designation` | `String?` | Optional | Official rank/title |
| `active` | `Boolean` | `@default(true)` | Enables instant access revocation and routing exclusion |
| `createdAt` | `DateTime` | `@default(now())` | Creation timestamp |
| `updatedAt` | `DateTime` | `@updatedAt` | Update timestamp |

- **Indexes:** `@@index([departmentId])`, unique indexes on `userId` and `employeeId`.

#### Model 4: `ComplaintCategory` (`prisma/schema.prisma:92-106`)
Defines municipal taxonomy entries mapped to default departments and priorities.

| Field | Prisma Type | Attributes / Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `String` | `@id @default(cuid())` | Primary key |
| `code` | `String` | `@unique` | Taxonomy code (`ROADS`, `WATER_SUPPLY`, `SANITATION`, `LIGHTING`, `DRAINAGE`, `PUBLIC_DAMAGE`) |
| `name` | `String` | Required | Human-readable category name |
| `description` | `String` | Required | Scope description |
| `defaultDepartmentId` | `String?` | Optional | FK to `Department.id` |
| `defaultPriority` | `Priority` | `@default(MEDIUM)` | Baseline priority assigned to category |
| `active` | `Boolean` | `@default(true)` | Controls appearance in citizen submission dropdown |
| `createdAt` | `DateTime` | `@default(now())` | Creation timestamp |
| `updatedAt` | `DateTime` | `@updatedAt` | Update timestamp |

#### Model 5: `Complaint` (`prisma/schema.prisma:108-160`)
Central transactional entity storing citizen details, geolocation, assignment, cached AI outputs, and resolution records.

| Field | Prisma Type | Attributes / Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `String` | `@id @default(cuid())` | Primary key |
| `referenceNumber` | `String` | `@unique` | Public tracking docket (`GRV-YYYY-XXXXXX`) |
| `citizenId` | `String` | Required | FK to `User.id` (`"CitizenComplaints"`) |
| `title` | `String` | Required | Short summary (5–150 chars validated in API) |
| `description` | `String` | `@db.Text` | Detailed narrative (15–3000 chars validated in API) |
| `categoryId` | `String?` | Optional | FK to `ComplaintCategory.id` |
| `departmentId` | `String?` | Optional | FK to `Department.id` |
| `assignedOfficerId` | `String?` | Optional | FK to `OfficerProfile.id` |
| `status` | `ComplaintStatus` | `@default(SUBMITTED)` | Current workflow state |
| `priority` | `Priority` | `@default(MEDIUM)` | Resolved triage priority |
| `address` | `String` | `@db.Text` | Street landmark / reverse-geocoded address |
| `latitude` | `Float?` | Optional | WGS84 latitude ($-90$ to $+90$) |
| `longitude` | `Float?` | Optional | WGS84 longitude ($-180$ to $+180$) |
| `urgencyDeclared` | `Boolean` | `@default(false)` | Citizen self-declared hazard indicator |
| `consentGiven` | `Boolean` | `@default(true)` | Accuracy confirmation flag |
| `aiCategory` | `String?` | Optional | Predicted category label cached from pipeline |
| `aiConfidence` | `Float?` | Optional | Classifier confidence ($0.05$–$0.99$) |
| `aiExplanation` | `String?` | `@db.Text` | Human-readable classification rationale |
| `duplicateScore` | `Float?` | Optional | Highest observed duplicate similarity ($0.0$–$0.99$) |
| `fraudRiskScore` | `Float?` | Optional | Advisory risk score ($5$–$98$) |
| `fraudRiskLevel` | `FraudRiskLevel?` | Optional | `LOW`, `MEDIUM`, or `HIGH` |
| `resolutionSummary` | `String?` | `@db.Text` | Public resolution explanation posted by staff |
| `resolvedAt` | `DateTime?` | Optional | Timestamp when marked `RESOLVED` |
| `reopenedAt` | `DateTime?` | Optional | Timestamp when reopened |
| `createdAt` | `DateTime` | `@default(now())` | Filing timestamp |
| `updatedAt` | `DateTime` | `@updatedAt` | Last update timestamp |

- **Indexes:** `[citizenId, createdAt]`, `[departmentId, status]`, `[assignedOfficerId]`, `[status]`, `[priority]`, `[fraudRiskLevel]`, `[latitude, longitude]`, `[createdAt]`, and unique `referenceNumber`.

#### Model 6: `ComplaintImage` (`prisma/schema.prisma:162-177`)
Stores evidence media references and SHA-256 content fingerprints.

| Field | Prisma Type | Attributes / Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `String` | `@id @default(cuid())` | Primary key |
| `complaintId` | `String` | Required | FK to `Complaint.id` (`onDelete: Cascade`) |
| `storageUrl` | `String` | Required | `/uploads/<uuid>.<ext>` or Vercel Blob HTTPS URL |
| `fileName` | `String` | Required | Sanitized original filename |
| `mimeType` | `String` | Required | Magic-byte verified MIME (`image/jpeg`, `image/png`, `image/webp`) |
| `fileSize` | `Int` | Required | Byte length |
| `imageHash` | `String?` | Optional | `sha256-<first 32 hex chars>` computed server-side |
| `embeddingReference` | `String?` | Optional | Extensible reference field for future perceptual/vector hashes |
| `uploadedAt` | `DateTime` | `@default(now())` | Upload timestamp |

- **Indexes:** `@@index([complaintId])`, `@@index([imageHash])` (enables fast cross-account image reuse lookups).

#### Model 7: `ComplaintStatusHistory` (`prisma/schema.prisma:179-195`)
Immutable timeline log capturing every state transition and internal/public officer remark.

| Field | Prisma Type | Attributes / Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `String` | `@id @default(cuid())` | Primary key |
| `complaintId` | `String` | Required | FK to `Complaint.id` (`onDelete: Cascade`) |
| `actorId` | `String?` | Optional | FK to `User.id` (`null` for automated AI triage transitions) |
| `previousStatus` | `ComplaintStatus` | Required | Status prior to transition |
| `newStatus` | `ComplaintStatus` | Required | Status after transition |
| `remarks` | `String?` | `@db.Text` | Public update or internal inspection remark |
| `isInternal` | `Boolean` | `@default(false)` | `true` hides note from citizens and public tracker |
| `createdAt` | `DateTime` | `@default(now())` | Event timestamp |

- **Indexes:** `[complaintId]`, `[actorId]`, `[createdAt]`.

#### Model 8: `ComplaintAnalysis` (`prisma/schema.prisma:197-215`)
Stores versioned AI inference snapshots and full JSON breakdowns (`rawResult`).

| Field | Prisma Type | Attributes / Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `String` | `@id @default(cuid())` | Primary key |
| `complaintId` | `String` | Required | FK to `Complaint.id` (`onDelete: Cascade`) |
| `modelProvider` | `String` | Required | e.g., `'Mock AI Engine (Academic Deterministic)'` or `'Google Gemini Vision'` |
| `modelVersion` | `String` | Required | e.g., `'v2.4-civic'` or `'gemini-3.5-flash-lite'` |
| `predictedCategory` | `String` | Required | Predicted category string |
| `confidence` | `Float` | Required | Classifier confidence |
| `duplicateScore` | `Float` | Required | Top observed duplicate score |
| `fraudRiskScore` | `Float` | Required | Computed risk score |
| `fraudRiskLevel` | `FraudRiskLevel` | Required | Computed risk level |
| `explanation` | `String` | `@db.Text` | Combined classification and routing rationale |
| `rawResult` | `Json?` | Optional | Serialized `{ classification, fraudAssessment, routing, duplicateMatchesCount }` |
| `createdAt` | `DateTime` | `@default(now())` | Analysis timestamp |

#### Model 9: `ComplaintMatch` (`prisma/schema.prisma:217-234`)
Models directional candidate duplicate edges between complaints.

| Field | Prisma Type | Attributes / Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `String` | `@id @default(cuid())` | Primary key |
| `complaintId` | `String` | Required | Source `Complaint.id` (`"SourceMatches"`, cascade delete) |
| `matchedComplaintId` | `String` | Required | Target `Complaint.id` (`"TargetMatches"`, cascade delete) |
| `textSimilarity` | `Float` | Required | Cosine token overlap ($0.0$–$1.0$) |
| `imageSimilarity` | `Float` | Required | Hash match score ($0.0$ or $0.95$) |
| `geographicDistance` | `Float` | Required | Haversine distance in km |
| `combinedScore` | `Float` | Required | Weighted combined score ($0.0$–$0.99$) |
| `matchReason` | `String` | `@db.Text` | Semicolon-delimited signal rationale |
| `createdAt` | `DateTime` | `@default(now())` | Match creation timestamp |

- **Constraints & Indexes:** `@@unique([complaintId, matchedComplaintId])`, `@@index([complaintId])`, `@@index([matchedComplaintId])`. Note that `OfficerComplaintReviewPage` merges both `matchesAsSource` and `matchesAsTarget` into a deduplicated `Map` so bidirectional links appear cleanly on either case!

#### Model 10: `Notification` (`prisma/schema.prisma:236-251`)
Stores user-targeted status, assignment, resolution, and risk alert messages.

| Field | Prisma Type | Attributes / Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `String` | `@id @default(cuid())` | Primary key |
| `userId` | `String` | Required | Recipient `User.id` (`onDelete: Cascade`) |
| `complaintId` | `String?` | Optional | Linked `Complaint.id` (`onDelete: Cascade`) |
| `title` | `String` | Required | Short alert heading |
| `message` | `String` | `@db.Text` | Descriptive alert text |
| `type` | `String` | `@default("STATUS_CHANGE")` | `STATUS_CHANGE`, `ASSIGNMENT`, `RESOLUTION`, `ALERT`, `FRAUD_ALERT`, `INFO_REQUEST` |
| `readAt` | `DateTime?` | Optional | Timestamp when marked read (`null` if unread) |
| `createdAt` | `DateTime` | `@default(now())` | Notification creation timestamp |

- **Indexes:** Composite index `@@index([userId, readAt, createdAt])` and `@@index([complaintId])`.

#### Model 11: `AuditLog` (`prisma/schema.prisma:253-269`)
Immutable compliance log capturing authentication, complaint submission, and workflow actions.

| Field | Prisma Type | Attributes / Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `String` | `@id @default(cuid())` | Primary key |
| `actorId` | `String?` | Optional | FK to `User.id` |
| `action` | `String` | Required | Event code (`USER_LOGIN`, `USER_REGISTERED`, `COMPLAINT_SUBMITTED`, `STATUS_UPDATED`, `SYSTEM_INITIALIZATION`) |
| `entityType` | `String` | Required | Target entity name (`User`, `Complaint`, `System`) |
| `entityId` | `String?` | Optional | Affected entity ID |
| `metadata` | `Json?` | Optional | Structured audit metadata snapshot |
| `ipAddress` | `String?` | Optional | Client IP from `x-forwarded-for` or `req.ip` |
| `createdAt` | `DateTime` | `@default(now())` | Event timestamp |

#### Model 12: `RoutingRule` (`prisma/schema.prisma:271-285`)
Configurable admin keyword routing overrides.

| Field | Prisma Type | Attributes / Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `String` | `@id @default(cuid())` | Primary key |
| `categoryId` | `String?` | Optional | Optional associated `ComplaintCategory.id` |
| `keywords` | `String` | Required | Comma-separated trigger phrases |
| `departmentId` | `String` | Required | Target `Department.id` |
| `priority` | `Priority` | `@default(MEDIUM)` | Rule priority elevation floor |
| `active` | `Boolean` | `@default(true)` | Enables/disables rule in `routeGrievance()` |
| `createdAt` | `DateTime` | `@default(now())` | Rule creation timestamp |

### 6.5 Transactional Integrity & Seeded Data Architecture

- **Transactional Integrity (`prisma.$transaction`):** In `src/app/api/complaints/[id]/status/route.ts:133-159`, updating `Complaint.status`, conditional `resolutionSummary`/`resolvedAt`/`reopenedAt` timestamps, and creating the `ComplaintStatusHistory` record run inside an interactive database transaction (`tx`). If either query fails, PostgreSQL rolls back both writes atomically.
- **Database Seeding (`prisma/seed.ts`):** Executes deterministic cleanup across all 12 tables in reverse foreign-key order, hashes demo credentials (`Citizen@123`, `Officer@123`, `Admin@123`) with `bcrypt` (`10` salt rounds), and populates 4 departments, 7 users, 6 categories, 5 routing rules, 6 multi-scenario complaints, duplicate links, analysis payloads, notifications, and audit logs.

---

## Chapter 7: REST API Specification & Security Engineering

### 7.1 API Design Philosophy

JanSetu adopts the Next.js App Router **Server-Read / API-Mutation** pattern:
- **Zero Read (`GET`) Boilerplate:** Every dashboard, queue, docket detail page, and directory queries PostgreSQL directly inside async Server Components (`src/app/**/page.tsx`), eliminating extra HTTP roundtrips, client token handling, and redundant `GET /api/*` endpoints.
- **Explicit REST Mutation Handlers (`src/app/api/**/route.ts`):** Seven strictly typed `POST` and `PATCH` Route Handlers process browser mutations (`login`, `register`, `logout`, `upload`, `complaints`, `status`, `notifications`), each exporting `export const dynamic = 'force-dynamic';` to disable response caching.

### 7.2 Complete Endpoint Specifications

**Table 7.1: REST Mutation Route Handler Contracts**

| Endpoint | Method | Auth Requirement | Input Validation | Success Status & Output |
| :--- | :--- | :--- | :--- | :--- |
| `/api/auth/login` | `POST` | Public | Zod `loginSchema` (`email`, `password`) | `200` + user summary + `redirectUrl` + `Set-Cookie` |
| `/api/auth/register` | `POST` | Public | Zod `registerSchema` (`name`, `email`, `password`, optional `phone`) | `201` + citizen user + `/citizen` + `Set-Cookie` |
| `/api/auth/logout` | `POST` | Any | None | `200` + clears session cookie (`maxAge: 0`) |
| `/api/upload` | `POST` | Authenticated (`!null`) | `FormData` file + size $\le$ `MAX_UPLOAD_SIZE_MB` + Magic bytes | `201` + `{ storageUrl, fileName, mimeType, fileSize, imageHash }` |
| `/api/complaints` | `POST` | `CITIZEN` only | Zod `createComplaintSchema` + safe URL regex + server re-hash | `201` + `{ id, referenceNumber, status, aiSummary }` |
| `/api/complaints/[id]/status` | `PATCH` | Owner Citizen / Dept Officer / Admin | Zod `statusUpdateSchema` + `ALLOWED_STAFF_TRANSITIONS` | `200` + updated complaint (masked for citizens) |
| `/api/notifications` | `PATCH` | Authenticated (`!null`) | Zod `markReadSchema` (optional `notificationId`) | `200` + `{ success: true }` |

#### Detailed Contract 1: `POST /api/auth/login` (`src/app/api/auth/login/route.ts`)
- **Validation (`loginSchema`):** `email` (`z.string().email()`), `password` (`z.string().min(1)`).
- **Security Checks:** Normalizes `email.toLowerCase().trim()`, verifies password via `verifyPassword()`, checks `user.role === 'OFFICER'` has active `officerProfile` (returns `403` if deactivated).
- **Side Effects:** Signs HS256 JWT (`signSessionToken`), writes `AuditLog` (`action: 'USER_LOGIN'`), attaches `httpOnly` cookie via `setSessionCookie(response, token)`, and returns `redirectUrl` (`/admin`, `/officer`, or `/citizen`).

#### Detailed Contract 2: `POST /api/auth/register` (`src/app/api/auth/register/route.ts`)
- **Validation (`registerSchema`):** `name` (`2–120` chars), `email` (valid email), `password` (`6–100` chars), `phone` (optional, max `30` chars).
- **Conflict Handling:** Checks existing email and handles Prisma unique constraint `P2002`, returning `409 Conflict` on duplicate emails.
- **Role Safety:** Hardcodes `role: 'CITIZEN'` regardless of request body to prevent privilege escalation. Logs `USER_REGISTERED` audit event and signs session cookie.

#### Detailed Contract 3: `POST /api/auth/logout` (`src/app/api/auth/logout/route.ts`)
- **Behavior:** Invokes `clearSessionCookie(response)` setting empty value and `maxAge: 0`.

#### Detailed Contract 4: `POST /api/upload` (`src/app/api/upload/route.ts`)
- **Authentication:** Requires `getSessionUser()` (`401` if missing).
- **File Validation:** Parses `req.formData()`, checks `file.size > 0` and `file.size <= maxMb * 1024 * 1024` (default `5 MB`), reads binary `ArrayBuffer`, and validates file **magic bytes** via `detectImageType(buffer)`.
- **Hashing & Storage Dual-Path:** Computes full-buffer SHA-256 hash (`sha256-${sha256.slice(0, 32)}`) and generates UUID filename (`${crypto.randomUUID()}${detected.extension}`). Writes to `@vercel/blob` if a Blob token exists, errors cleanly with `500` if `process.env.VERCEL` lacks a Blob token, or saves to `public/uploads/` locally.

#### Detailed Contract 5: `POST /api/complaints` (`src/app/api/complaints/route.ts`)
- **Timeout & Role Guard:** Exports `maxDuration = 60` (for optional Gemini calls). Enforces `user.role === 'CITIZEN'` (`403` for officers/admins).
- **Zod Validation (`createComplaintSchema`):** Validates `title` (`5–150`), `description` (`15–3000`), `address` (`5–500`), coordinate bounds (`latitude` `[-90, 90]`, `longitude` `[-180, 180]`), `consentGiven === true`, and up to `5` images whose `storageUrl` matches strict regex allowlists (`SAFE_UPLOAD_URL_REGEX` or `SAFE_BLOB_URL_REGEX`, blocking `..` traversal).
- **Server-Side Hash Verification:** Recomputes `computeServerImageHash(img.storageUrl)` directly on the server so a client cannot spoof `imageHash` to evade duplicate or cross-user photo-reuse detection!
- **Persistence & Pipeline:** Retries up to 3 times on `P2002` reference collisions, handles `P2003` invalid category/department foreign keys (`400`), invokes `runFullAIProcessingPipeline()`, creates citizen registration `Notification`, and records `COMPLAINT_SUBMITTED` in `AuditLog`.

#### Detailed Contract 6: `PATCH /api/complaints/[id]/status` (`src/app/api/complaints/[id]/status/route.ts`)
- **Validation (`statusUpdateSchema`):** Enumerated `status`, optional `remarks` (max `2000`), `resolutionSummary` (max `2000`), `isInternal` boolean.
- **Role & Transition Rules:**
  - `CITIZEN`: Must own complaint; may ONLY transition `RESOLVED -> REOPENED`.
  - `OFFICER`: Must belong to `complaint.departmentId`; must satisfy `ALLOWED_STAFF_TRANSITIONS[previousStatus]`.
  - `ADMIN`: Must satisfy `ALLOWED_STAFF_TRANSITIONS[previousStatus]`.
  - Requires `resolutionSummary` or `remarks` when transitioning to `RESOLVED`.
  - Forces `effectiveIsInternal = false` for citizens and terminal outcomes (`RESOLVED`, `REJECTED`, `REOPENED`).
- **Atomic Execution & Notifications:** Updates complaint + appends `ComplaintStatusHistory` inside `prisma.$transaction`, sends citizen notification on public staff updates or officer notification on citizen reopening, writes `STATUS_UPDATED` `AuditLog`, and strips fraud/duplicate fields when returning to citizens.

#### Detailed Contract 7: `PATCH /api/notifications` (`src/app/api/notifications/route.ts`)
- **Behavior:** Validates optional `notificationId` (`1–64` chars) and runs `prisma.notification.updateMany` scoped strictly to `userId: user.id` setting `readAt: new Date()`.

### 7.3 Password Hashing & Stateless JWT Session Security

1. **Password Hashing (`src/lib/auth/password.ts`):** Uses `bcryptjs` with `SALT_ROUNDS = 10` (`hashPassword` and `verifyPassword`). Plaintext passwords are never logged or stored.
2. **HS256 JWT Session Tokens (`src/lib/auth/session.ts`):**
   - `getJwtSecret()` reads `process.env.JWT_SECRET` ($\ge 16$ chars). In `NODE_ENV === 'production'`, missing `JWT_SECRET` throws an explicit startup/runtime error rather than silently falling back to the development demo key.
   - `signSessionToken()` embeds `{ userId, email, role, name }` with `{ algorithm: 'HS256', expiresIn: process.env.JWT_EXPIRES_IN || '7d' }`.
   - `verifySessionToken()` enforces `{ algorithms: ['HS256'] }` (preventing `alg=none` downgrade attacks) and returns `null` on signature tampering or expiration.
   - **Cookie Hardening:** `setSessionCookie()` sets `httpOnly: true` (blocks `document.cookie` XSS theft), `sameSite: 'lax'` (mitigates CSRF), `secure: process.env.NODE_ENV === 'production'`, `path: '/'`, and `maxAge: 7 days`.

### 7.4 Binary Image Magic-Byte Verification & SHA-256 Fingerprinting

Checking filename extensions (`.jpg`) or client `Content-Type` headers is trivially spoofed by renaming an executable or HTML script to `photo.jpg`. Inside `src/app/api/upload/route.ts:19-50`, `detectImageType(buffer)` inspects the first 12 raw binary bytes of the uploaded buffer:
- **JPEG:** `buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff`
- **PNG:** `89 50 4E 47 0D 0A 1A 0A`
- **WebP:** ASCII `'RIFF'` at bytes `0..3` AND ASCII `'WEBP'` at bytes `8..11`

If the binary signature does not match, the server rejects the upload with HTTP `400`. Otherwise, the server assigns the canonical extension and computes `sha256-${sha256.slice(0, 32)}` over the entire file buffer—plus `POST /api/complaints` re-reads and re-hashes the stored asset server-side before running fraud/duplicate checks.

### 7.5 Stored XSS Prevention & Citizen Telemetry Masking

1. **Stored XSS Prevention in Leaflet Maps (`src/components/maps/LeafletComplaintMap.tsx:54-71`):**
   Leaflet's `.bindPopup(...)` accepts raw HTML strings, which creates a Stored XSS risk if a malicious complaint `title` or `address` contains `<script>` or `<img onerror=...>`. JanSetu explicitly builds popup DOM nodes using `document.createElement('div')`, `document.createElement('strong')`, and `.textContent = title` / `.textContent = address` so browser HTML parsing never executes injected markup.
2. **Citizen & Public Telemetry Masking:**
   - `POST /api/complaints` returns only `{ id, referenceNumber, status, aiSummary: { category, department, priority, confidence } }`—never exposing `fraudRiskScore`, `fraudRiskLevel`, or `duplicateScore`.
   - `PATCH /api/complaints/[id]/status` explicitly overwrites `fraudRiskScore`, `fraudRiskLevel`, `duplicateScore`, and `aiExplanation` to `undefined` when `user.role === 'CITIZEN'`.
   - `/track` (`src/app/track/page.tsx:32-36`) and `/citizen/complaints/[id]` (`page.tsx:20-24`) filter `statusHistory: { where: { isInternal: false } }` at the Prisma query layer so internal officer verification notes never cross into citizen or public payloads.

---

## Chapter 8: Algorithmic & Multimodal AI Processing Pipeline

### 8.1 End-to-End 10-Stage `runFullAIProcessingPipeline` Execution Flow

Every newly submitted grievance enters `runFullAIProcessingPipeline()` in `src/lib/ai/pipeline.ts` immediately after the initial `SUBMITTED` complaint record is persisted by `POST /api/complaints`. Executing the triage pipeline immediately during submission ensures the citizen receives instant confirmation of predicted category, assigned department, and priority, while officers immediately see diagnostic scores without background worker lag.

The orchestrator executes ten sequential stages wrapped inside a resilient `try / catch` fault boundary:

1. **Provider Selection (`getAIProvider()`):** Reads `AI_PROVIDER` and `GEMINI_API_KEY` from environment variables to instantiate either `GeminiAIProvider` or `MockAIProvider`.
2. **Multimodal Classification (`provider.classify(...)`):** Evaluates `title`, `description`, and optional primary photo (`imageUrls[0]`) to return `AIClassificationResult`.
3. **Category Reconciliation:** If the citizen explicitly selected a `categoryId`, its database record and name (`selectedCategoryName`) are loaded and verified. If omitted ("Detect category automatically"), `classification.predictedCategoryCode` is mapped to the matching `ComplaintCategory` row.
4. **Deduplication Hash Consolidation:** Aggregates and deduplicates all server-computed SHA-256 image hashes via `Array.from(new Set([...imageHashes, ...]))`.
5. **Multi-Signal Duplicate Detection (`detectDuplicateComplaints(...)`):** Queries up to 150 recent candidate complaints (last 60 days, non-rejected, spatial/hash/category pruned) and computes weighted multi-signal similarity scores.
6. **Advisory Fraud Risk Scoring (`assessFraudRisk(...)`):** Evaluates five heuristic and multimodal anomaly vectors, returning a clamped `0–100` (`5–98`) advisory risk score, level (`LOW`, `MEDIUM`, `HIGH`), boolean indicators, and recommended officer actions.
7. **Department & Officer Routing (`routeGrievance(...)`):** Determines the target department across a 5-tier precedence chain and assigns the active officer carrying the lowest open ticket count.
8. **Final Priority Resolution (`maxPriority`):** Resolves the highest urgency across `classification.suggestedPriority`, `routing.matchedRulePriority`, and citizen `urgencyDeclared` (which elevates priority to at least `HIGH` via `PRIORITY_RANK`).
9. **Persistence & History Logging:**
   - Replaces `ComplaintMatch` edges for any duplicate matches exceeding `threshold`.
   - Deep-serializes `{ classification, fraudAssessment, routing, duplicateMatchesCount }` via `JSON.parse(JSON.stringify(...))` into a new `ComplaintAnalysis` snapshot row.
   - Updates `Complaint` cached AI metrics, resolved `categoryId`, `priority`, `departmentId`, `assignedOfficerId`, and `status` (`'ASSIGNED'` if an officer was assigned, otherwise `'UNDER_REVIEW'`).
   - Inserts a `ComplaintStatusHistory` entry (`actorId: null`, `isInternal: false`) documenting automated triage.
10. **Staff Alert Dispatch:** If an officer was assigned, calls `createNotification()` with type `'FRAUD_ALERT'` (if `riskLevel === 'HIGH'`) or `'ASSIGNMENT'`.

**Fault-Tolerance Fallback:** If an unexpected exception occurs inside the pipeline, the `catch` block returns a safe fallback structure (`provider: 'System Fallback'`, `resolvedStatus: 'SUBMITTED'`, `resolvedPriority: urgencyDeclared ? 'HIGH' : 'MEDIUM'`, `riskLevel: 'LOW'`) so the citizen's already-created complaint is never lost.

---

### 8.2 Dual AI Provider Architecture (`MockAIProvider` vs. `GeminiAIProvider`)

Defined in `src/lib/ai/types.ts` and `src/lib/ai/provider.ts`, classification uses an interface-driven **Strategy Pattern** (`IAIProvider`):

```ts
export interface IAIProvider {
  name: string;
  version: string;
  classify(title: string, description: string, imageUrl?: string): Promise<AIClassificationResult>;
}
```

#### A. `MockAIProvider` (Default Academic Deterministic Engine)
- **Provider Metadata:** `name = 'Mock AI Engine (Academic Deterministic)'`, `version = 'v2.4-civic'`.
- **Execution:** Delegates synchronously to `classifyComplaintDeterministic(title, description)`.
- **Purpose:** Guarantees zero API cost, zero external latency, full offline reproducibility during university evaluations, and safe degradation if cloud AI keys are absent or exhausted.

#### B. `GeminiAIProvider` (Live Google Gemini Multimodal Vision)
Activated when `AI_PROVIDER="gemini"` and `GEMINI_API_KEY` is non-empty:
1. **Secure Inline Image Loading (`loadImageInlineData`):**
   - Accepts only allowlisted paths matching `SAFE_BLOB_URL_REGEX` (Vercel Blob HTTPS URLs) or `SAFE_LOCAL_UPLOAD_REGEX` (`/uploads/<filename>`), rejecting `..` path traversal.
   - Enforces an `8 MB` maximum payload limit and `8000 ms` fetch timeout (`AbortSignal.timeout(8000)`) before converting image bytes to Base64 `inlineData`.
2. **Structured Multimodal Prompting:**
   - Instructs Gemini to evaluate both text and attached photograph (determining whether the photo genuinely depicts a civic issue matching the complaint text, or is a random photo, meme, selfie, screenshot, or contradiction).
   - Requests strict JSON output (`responseMimeType: 'application/json'`, `temperature: 0.2`, `maxOutputTokens: 1024`).
3. **Model Cascade, Thinking Config & Transient Retry:**
   - Iterates through deduplicated `modelsToTry`: `[this.version, 'gemini-3.5-flash-lite', 'gemini-3.8-flash']` (default `GEMINI_MODEL || 'gemini-3.5-flash-lite'`).
   - Automatically enables `thinkingConfig: { thinkingLevel: 'LOW' }` when invoking `3.8` models to control inference latency.
   - Enforces a `20000 ms` request timeout (`AbortSignal.timeout(20000)`), retries once after a `600 ms` delay on transient HTTP `503` or `429` responses, and advances to the fallback model if still unsuccessful.
4. **Strict Zod Output Validation (`geminiResponseSchema`):**
   - Strips optional Markdown code fences and runs `geminiResponseSchema.safeParse(JSON.parse(cleaned))` ensuring valid `predictedCategory`, `confidence` (`0–1`), `recommendedDepartmentCode` (`PWD | WATER | ELEC | HEALTH`), `suggestedPriority`, and optional `imageMatchesComplaint` / `imageAssessment`.
   - If every Gemini model fails or produces invalid JSON, gracefully falls back to `new MockAIProvider().classify(...)`.

---

### 8.3 Deterministic Category Taxonomy & Whole-Word Boundary Matching

Implemented in `src/lib/ai/classification.ts`, `classifyComplaintDeterministic()` evaluates `content = "${title} ${description}".toLowerCase()` against six weighted civic taxonomy rules (`CATEGORY_RULES`).

**Table 8.1: Deterministic Taxonomy Rules & Department Mapping (`CATEGORY_RULES`)**

| Category Code | Category Name | Target Dept | Base Confidence | Default Priority | Weighted Lexicon Markers (Term : Weight) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `ROADS` | Roads & Potholes | `PWD` | `0.92` | `HIGH` | `pothole:3`, `asphalt:3`, `crater:3`, `street damage:3`, `crack in road:3`, `cave-in:3`, `pavement:2`, `traffic barrier:2`, `tar:2`, `highway:1`, `road:1` |
| `WATER_SUPPLY` | Water Supply & Leakage | `WATER` | `0.94` | `HIGH` | `water leak:3`, `pipe burst:3`, `pipeline:3`, `no water:3`, `contaminated water:3`, `water pressure:3`, `meter leak:3`, `water supply:3`, `supply disruption:2`, `pipe:2`, `tap:2`, `water:1` |
| `SANITATION` | Sanitation & Garbage | `HEALTH` | `0.89` | `MEDIUM` | `garbage:3`, `trash:3`, `dustbin:3`, `dead animal:3`, `sanitation:3`, `waste:2`, `dump:2`, `litter:2`, `filth:2`, `stagnant smell:2`, `cleanliness:2`, `debris:2` |
| `LIGHTING` | Streetlights & Electricity | `ELEC` | `0.91` | `MEDIUM` | `streetlight:3`, `street light:3`, `electric pole:3`, `sparking wire:3`, `power cut:3`, `dark street:3`, `transformer:3`, `hanging cable:3`, `blackout:3`, `light bulb:2`, `electricity:2`, `dark:1` |
| `DRAINAGE` | Drainage & Sewage | `WATER` | `0.93` | `HIGH` | `overflowing drain:3`, `clogged drain:3`, `manhole:3`, `sewage:3`, `sewer:3`, `waterlogging:3`, `drainage:3`, `drain:2`, `gutter:2`, `flooding:2` |
| `PUBLIC_DAMAGE` | Public Property Damage | `PWD` | `0.86` | `MEDIUM` | `broken bench:3`, `vandalism:3`, `damaged park:3`, `fence broken:3`, `footpath damaged:3`, `public toilet damage:3`, `signboard down:3`, `bus stop:2` |

#### Whole-Word Regex Protection (`matchesWholeTerm`)
Naive substring checks (`content.includes('tar')`) produce false positives on ordinary English words like `"starting"` or `"target"`. JanSetu prevents this using `matchesWholeTerm(content, term)`:
```ts
const suffix = term.includes(' ') ? '' : 's?';
const regex = new RegExp(`\\b${escaped}${suffix}\\b`, 'i');
```
- Escapes regex metacharacters via `escapeRegex()`.
- Wraps single words and multi-word phrases in `\b...\b` word boundaries while allowing optional trailing `'s'` plurals on single-word keywords (matching both `"streetlight"` and `"streetlights"`).
- **Weighted Winner Selection:** Sums matching keyword weights (`weightedScore += kw.weight`) per rule rather than counting raw keyword hits. Consequently, a streetlight complaint on *"Outer Ring Road Flyover"* scores `streetlight:3 + dark:1 = 4` for `ELEC` (`LIGHTING`) instead of misrouting on `"road"` (`weight: 1`).
- **Confidence Scaling & Fallback:** Confidence increases by `+0.02` per direct hit capped at `0.98`. If zero markers match, returns `Other Civic Issues` (`OTHER`, confidence `0.72`, department `PWD`).

---

### 8.4 Priority Elevation & Precedence Matrix

Two mechanisms elevate ticket priority automatically:
1. **Urgency Keyword Scanner (`classification.ts:172-187`):** Scans for whole-word markers `urgent`, `emergency`, `danger`, `hazard`, `sparking`, `burst`, `accident`, `overflowing`, `critical`. Any hit upgrades classified categories to `'URGENT'` (and `'OTHER'` fallback to `'HIGH'`).
2. **Pipeline Precedence Rank (`pipeline.ts:32-42, 130-134`):** Defines `PRIORITY_RANK = { LOW: 1, MEDIUM: 2, HIGH: 3, URGENT: 4 }`. Computes `maxPriority(classification.suggestedPriority, routing.matchedRulePriority)` and ensures `urgencyDeclared === true` sets priority to at least `'HIGH'`.

---

### 8.5 Haversine Great-Circle Spatial Distance & Candidate Pruning

#### Mathematical Derivation (`calculateHaversineDistance` in `src/lib/utils/index.ts:24-47`)
Given two WGS84 coordinate pairs $(\phi_1, \lambda_1)$ and $(\phi_2, \lambda_2)$ converted from degrees to radians ($\Delta \phi = \phi_2 - \phi_1$, $\Delta \lambda = \lambda_2 - \lambda_1$), Earth's great-circle surface distance $d$ (with mean spherical radius $R = 6371\text{ km}$) is:

$$a = \sin^2\left(\frac{\Delta \phi}{2}\right) + \cos(\phi_1) \cdot \cos(\phi_2) \cdot \sin^2\left(\frac{\Delta \lambda}{2}\right)$$

$$c = 2 \cdot \operatorname{atan2}\left(\sqrt{a}, \sqrt{1 - a}\right)$$

$$d = \frac{\operatorname{round}(R \cdot c \cdot 100)}{100} \quad [\text{km}]$$

- If any coordinate is `null` or `undefined`, returns sentinel distance `9999.0 km` so missing-GPS filings do not generate false spatial matches.
- **Spatial Similarity Transformation (`duplicate-detection.ts:85-88`):** Within configurable radius `maxRadiusKm` (`DUPLICATE_RADIUS_KM || 2.0`), spatial similarity scales linearly:
  $$S_{\text{geo}} = \begin{cases} \max\left(0, 1 - \frac{d}{\text{maxRadiusKm}}\right) & \text{if } d \le \text{maxRadiusKm} \\ 0 & \text{otherwise} \end{cases}$$

#### Database Candidate Pruning (`duplicate-detection.ts:37-65`)
To prevent $O(N)$ full-table scans as the complaint registry grows, `detectDuplicateComplaints()` applies a multi-criteria pre-filter in PostgreSQL before executing pairwise scoring:
- **Temporal Window:** Restricts candidates to `createdAt >= sixtyDaysAgo` and `status NOT IN ['REJECTED']` (excluding `complaintId` itself).
- **Latitude/Longitude Bounding Box:** Expands a `1.5x` safety margin around `maxRadiusKm`:
  - $\Delta\text{lat} = \frac{1.5 \cdot \text{maxRadiusKm}}{111.0}$
  - $\Delta\text{lng} = \frac{1.5 \cdot \text{maxRadiusKm}}{111.0 \cdot \max(0.2, \cos(\phi_1))}$
- **OR Union Clause:** Includes candidates within the bounding box **OR** sharing an `imageHash` **OR** sharing `categoryId`, taking up to the **150** most recent candidates (`take: 150`).

---

### 8.6 Cosine Token Overlap Text Similarity (`calculateTextSimilarity`)

Implemented in `src/lib/utils/index.ts:49-127`, `calculateTextSimilarity(text1, text2)` measures semantic textual overlap without heavy external NLP binaries:

1. **Normalization & Tokenization:** Lowercases strings, replaces punctuation with whitespace (`[^\w\s]`), splits on whitespace, and keeps alphanumeric tokens of length $> 2$ or numeric street/sector numbers (`/^\d+$/`).
2. **Stop-Word Filtering:** Removes 32 high-frequency non-informative English words (`the`, `and`, `for`, `with`, `near`, `from`, `this`, `that`, `into`, `onto`, `over`, `under`, `have`, `has`, `are`, `was`, `were`, `been`, `being`, `there`, `here`, `very`, `also`, `just`, `not`, `but`, `our`, `their`, `they`, `its`).
3. **Domain Morphological Stemming (`normalizeToken`):** Collapses common municipal synonyms and inflections via a lookup table (`pipeline`/`pipelines`/`pipes` $\rightarrow$ `pipe`; `leaking`/`leakage`/`leaks` $\rightarrow$ `leak`; `flooding`/`flooded` $\rightarrow$ `flood`; `overflowing` $\rightarrow$ `overflow`; `potholes` $\rightarrow$ `pothole`; `streetlights` $\rightarrow$ `streetlight`; `drains`/`draining` $\rightarrow$ `drain`; `wires` $\rightarrow$ `wire`; `cables` $\rightarrow$ `cable`; `roads` $\rightarrow$ `road`; `damaged` $\rightarrow$ `damage`; `broken` $\rightarrow$ `break`), plus trailing `'s'` trimming on words $> 4$ characters not ending in `'ss'`.
4. **Term-Frequency Cosine Similarity:** Builds frequency maps $\vec{f}_1, \vec{f}_2$ over the union vocabulary $V$:
   $$S_{\text{text}} = \operatorname{round}_{2}\left(\frac{\sum_{w \in V} f_1(w) \cdot f_2(w)}{\sqrt{\sum_{w \in V} f_1(w)^2} \cdot \sqrt{\sum_{w \in V} f_2(w)^2}}\right) \in [0.0, 1.0]$$

---

### 8.7 Multi-Signal Weighted Duplicate Scoring & Temporal Decay

For each pruned candidate, `detectDuplicateComplaints()` (`src/lib/ai/duplicate-detection.ts:105-150`) computes five signals:
- $S_{\text{text}}$: Cosine token overlap ($0.0$–$1.0$), weight **`0.35`**.
- $S_{\text{geo}}$: Linear Haversine proximity within $2.0\text{ km}$ ($0.0$–$1.0$), weight **`0.35`**.
- $S_{\text{cat}}$: Binary category agreement ($1.0$ if `categoryId === existing.categoryId`, else $0.0$), weight **`0.15`**.
- $S_{\text{img}}$: Exact SHA-256 photo hash match across any uploaded image ($0.95$ if matched, else $0.0$), weight **`0.15`**.
- $T_{\text{decay}}$: Linear temporal decay clamped at a `0.5` floor over 60 days:
  $$T_{\text{decay}} = \max\left(0.5, 1 - \frac{\text{ageInDays}}{60}\right)$$

**Combined Duplicate Likelihood Formula:**
$$S_{\text{combined}} = \left(0.35 \cdot S_{\text{text}} + 0.35 \cdot S_{\text{geo}} + 0.15 \cdot S_{\text{cat}} + 0.15 \cdot S_{\text{img}}\right) \times T_{\text{decay}}$$

- **Hyper-Local Textual Boost:** When $S_{\text{text}} > 0.65$ AND distance $d < 0.3\text{ km}$, adds `+0.20` (clamped at `0.99`) to reliably catch identically located issues reported with different camera angles.
- **Candidate Selection & Rationale:** Candidates scoring $\ge$ `threshold` (`DUPLICATE_THRESHOLD || 0.6`) generate human-readable reason clauses (`Close proximity`, `High text similarity`, `Identical civic category`, `Matching photo evidence signature`), are sorted descending, and the top 5 matches are stored in `ComplaintMatch`.

---

### 8.8 Five-Vector Advisory Fraud Risk Assessment Engine

Implemented in `assessFraudRisk()` (`src/lib/ai/fraud-risk.ts:21-182`), the fraud scoring engine starts from a benign baseline of **`10`** (`LOW` risk) and evaluates five independent anomaly signals:

**Table 8.2: Fraud Risk Scoring Signal Weights & Trigger Criteria**

| Signal Vector | Detection Condition | Score Delta | Indicator Flag Updated |
| :--- | :--- | :---: | :--- |
| **1a. Extreme Brevity** | `description.trim().length < 25` | **`+25`** | `descriptionSpamPattern = true` |
| **1b. Keyboard-Smash / Spam** | Matches `/(.)\1{4,}\|asdf\|qwerty\|zxcv\|12345/i` across `title + description` | **`+30`** | `descriptionSpamPattern = true` |
| **2. Velocity Burst** | `recentSubmissionsCount >= 3` by same `citizenId` in past 10 minutes (making current the 4th+) | **`+35`** | `velocityAlert = true` |
| **3a. Cross-Account Image Reuse** | `ComplaintImage.imageHash` matches complaint by a **different** `citizenId` | **`+45`** | `reusedImageAcrossComplaints = true` |
| **3b. Same-User Image Repetition** | Same `citizenId` previously attached identical `imageHash` $\ge 2$ times | **`+20`** | `reusedImageAcrossComplaints = true` |
| **4. Multimodal Vision Mismatch** | Gemini Vision sets `imageMatchesComplaint === false` | **`+55`** | `categoryImageMismatch = true` |
| **5. Category–Text Mismatch** | Combined text length $> 30$, yet contains zero keywords from `CATEGORY_RULES` for target category | **`+15`** | `categoryImageMismatch = true` |

- **Score Clamping & Thresholds:** Final `riskScore` is clamped to **`[5, 98]`**. Risk level classification uses `highThreshold = Number(process.env.FRAUD_ALERT_THRESHOLD) || 65`:
  - `riskScore >= highThreshold` $\rightarrow$ **`HIGH`** (*"Hold for manual department officer verification. Request high-resolution geo-tagged photo or on-site field inspection."*)
  - `riskScore >= 35` $\rightarrow$ **`MEDIUM`** (*"Proceed with standard review, but verify image uniqueness and citizen contact details before dispatching field staff."*)
  - `riskScore < 35` $\rightarrow$ **`LOW`** (*"Routine department processing. Evidence appears standard."*)

---

### 8.9 Six-Tier Workload-Balanced Officer Routing Algorithm

Implemented in `routeGrievance()` (`src/lib/ai/routing.ts:16-162`), department resolution and officer assignment follow a deterministic cascade:

1. **Tier 1 (Preferred Department):** Honors `preferredDepartmentId` if valid in `Department`.
2. **Tier 2 (Category Default):** Queries `ComplaintCategory.defaultDepartment` for selected or predicted `categoryId`.
3. **Tier 3 (Custom `RoutingRule` Scoring):** Scans all active `RoutingRule` rows (`orderBy: { createdAt: 'asc' }`), splits comma-separated keywords ($> 2$ chars), counts whole-word matches via `matchesWholeTerm()`, and selects the rule with the highest hit count (`matchedRulePriority` carried forward).
4. **Tier 4 (Classifier Department Code):** Resolves `recommendedDepartmentCode` (`PWD`, `WATER`, `ELEC`, `HEALTH`).
5. **Tier 5 (Administration Fallback):** Falls back to the first department ordered alphabetically by `code`.
6. **Tier 6 (Least-Loaded Officer Assignment):** Queries all `OfficerProfile` records where `departmentId === targetDepartment.id` and `active === true`, counts each officer's currently open tickets (`status IN OPEN_COMPLAINT_STATUSES`), sorts ascending by open ticket count (`a.complaintsAssigned.length - b.complaintsAssigned.length`), and assigns the docket to `officers[0]`—automatically balancing field workloads across staff.

---

## Chapter 9: Module-by-Module User Workflows & Seeded Evaluation Scenarios

### 9.1 Public Discovery & Reference Tracker Workflow

- **Landing Page (`/` — `HomeView`):** Displays real-time PostgreSQL registry statistics (`Total registered dockets`, `Resolved cases`, `Active municipal departments`, `Duplicate-flagged reports`), a featured live docket dossier card, an inline docket lookup form (`<form action="/track" method="GET">`), and a 3-card pipeline summary. When local PostgreSQL is unavailable during development, displays a dev warning banner alongside safe fallback preview data (`FALLBACK_FEATURED_CASE`).
- **Public Docket Tracker (`/track?ref=...` — `PublicTrackView`):** Allows unauthenticated visitors to inspect any docket's reference number, current status badge, priority, department, category, address, resolution summary, and public status timeline (`isInternal: false`). Citizen PII and fraud metrics are strictly excluded.
- **Methodology & Architecture Pages (`/how-it-works`, `/about`):** Explain the 6-stage pipeline, weighted duplicate equation, and ethical safeguards transparently.

### 9.2 Citizen Grievance Lifecycle & 4-Step Wizard

1. **Authentication & Dashboard (`/login`, `/register`, `/citizen`):**
   `LoginForm` offers quick-fill evaluation buttons alongside credential inputs. Upon login, `CitizenOverview` summarizes total, active, and resolved filings with quick navigation to recent dockets.
2. **4-Step Filing Wizard (`/citizen/submit` — `SubmitGrievanceWizard`):**
   - *Step 1 (Details):* Collects title (5–150 chars), optional category (or automatic detection), detailed description (15–3000 chars), and high-urgency checkbox.
   - *Step 2 (Evidence):* Uploads up to 5 JPEG/PNG/WebP images ($\le 5\text{ MB}$) via `POST /api/upload`, displaying instant image previews with immutable remove buttons.
   - *Step 3 (Location):* Renders `LeafletLocationPicker` (`ssr: false`) supporting click-to-place, draggable marker pins, browser GPS acquisition, Nominatim street reverse-geocoding, and editable address input.
   - *Step 4 (Review & Submit):* Summarizes all inputs, requires accuracy consent confirmation, submits `POST /api/complaints`, and renders a confirmation screen with the generated `GRV-YYYY-XXXXXX` code and AI routing summary.
3. **Management & Reopening (`/citizen/complaints`, `/citizen/complaints/[id]`, `/citizen/notifications`, `/citizen/profile`):**
   Citizens filter filings by status or search query, view site photos + map pin + public timeline on `[id]`, click `ReopenComplaintButton` on resolved dockets (`RESOLVED -> REOPENED`), and clear unread alerts via `MarkNotificationsReadButton`.

### 9.3 Officer Verification & Resolution Workflow

- **Department Overview (`/officer`):** Displays employee ID (`EMP-PWD-101`, etc.), department name, 4 KPI cards (`Pending review`, `In progress`, `Duplicate-flagged`, `High risk flags`), a `High priority queue` panel, and an `Advisory risk review` panel linking straight to flagged cases.
- **Filterable Department Queue (`/officer/complaints`):** Filters department complaints by search query, status, priority, and fraud risk level, showing duplicate link badge counts per row.
- **Officer Inspection Console (`/officer/complaints/[id]`):** Presents citizen contact metadata, classification confidence & rationale, `FraudRiskMeter` (`0–100` animated progress bar + flag reasons + recommended verification check), `DuplicateMatchCard` (sorted linked dockets with distance, text %, image %, and `Inspect case` links), `LeafletComplaintMap`, photo evidence, full audit timeline (including internal notes), and `OfficerActionConsole` (allowing status transitions, internal department remarks, or public `RESOLVED` resolution summaries).
- **Department Workload (`/officer/workload`):** Visualizes active queue counts vs. resolved totals across officers in the department.

### 9.4 Administrator Governance & Audit Workflow

- **Governance Overview (`/admin`):** Renders 7 compact KPI cards (Total, Pending, In progress, Resolved, Avg resolution hours across up to 200 resolved cases, Duplicates, High risk), proportional progress bars for Complaints by Department and By Civic Category, and the 6 latest `AuditLog` entries.
- **System Directories (`/admin/complaints`, `/departments`, `/officers`, `/users`, `/routing`, `/audit`):** Gives administrators global cross-department filtering (`20`/page), department staff & complaint counts, officer workload cards, user account summaries (`50` latest), active keyword `RoutingRule` tables, and the latest `100` `AuditLog` records displaying JSON metadata payloads and client IP addresses.

### 9.5 Detailed Trace of Seeded Evaluation Scenarios (`prisma/seed.ts`)

Running `npm run prisma:seed` populates six realistic benchmark complaints illustrating every major workflow path:

1. **Scenario 1 — Verified Resolved Pothole (`GRV-2026-10021`):**
   - *Reporter:* Amit Patel (`citizen@grievance.gov.in`) | *Location:* MG Road Metro Station Gate 3 (`28.4815, 77.0872`).
   - *Pipeline Result:* Classified `Roads & Potholes` (`95%` confidence), routed to `PWD` / `Er. Rajesh Kumar`, `duplicateScore: 0.12`, `fraudRiskScore: 14` (`LOW`), status `RESOLVED` with full 4-step timeline and resolution summary (`hot-mix bituminous macadam`), enabling testing of `ReopenComplaintButton`.
2. **Scenario 2A — Primary Water Main Burst (`GRV-2026-10045`):**
   - *Reporter:* Amit Patel | *Location:* Central Market Fountain, Sector 4, Rohini (`28.7041, 77.1025`).
   - *Pipeline Result:* `Water Supply & Leakage` (`96%` confidence), priority `URGENT`, assigned to `Smt. Sunita Verma` (`WATER`), status `IN_PROGRESS`, `fraudRiskScore: 12` (`LOW`). Featured publicly on `/track?ref=GRV-2026-10045`.
3. **Scenario 2B — Multi-Signal Duplicate Water Report (`GRV-2026-10048`):**
   - *Reporter:* Priya Sharma (`citizen.priya@grievance.gov.in`) | *Location:* Shop 42 near Fountain, Sector 4 Market (`28.7043, 77.1028`, only **~40 meters** from `GRV-2026-10045`).
   - *Pipeline Result:* Linked via `ComplaintMatch` with **`combinedScore: 0.88`** (`geographicDistance: 0.04 km`, `textSimilarity: 0.76`, `imageSimilarity: 0.95` on shared hash `hash-water-leak-sector4`). Demonstrates consolidated field dispatch in `DuplicateMatchCard` for `officer.water@grievance.gov.in`.
4. **Scenario 3 — High Fraud Risk Keyboard-Smash Submission (`GRV-2026-10099`):**
   - *Reporter:* Rahul Verma (`citizen.rahul@grievance.gov.in`) | *Title/Description:* `"road broken asdfghjk test"` / `"asdfghjk road test broken nothing works 12345 pls fix"`.
   - *Pipeline Result:* Flagged with **`fraudRiskScore: 78` (`HIGH`)**, `aiConfidence: 0.65`, held in `UNDER_REVIEW` for `Er. Rajesh Kumar` (`officer.pwd@grievance.gov.in`). `ComplaintAnalysis` explains keyboard-smash artifacts (`asdfghjk`, `12345`), vague address, and stock photo marker—while remaining preserved (not auto-deleted) and hidden from citizen views.
5. **Scenario 4 — High-Priority Streetlight Outage (`GRV-2026-10062`):**
   - *Reporter:* Amit Patel | *Location:* Outer Ring Road Flyover, Munirka (`28.5583, 77.1685`).
   - *Pipeline Result:* `Streetlights & Electricity` (`93%` confidence), priority `HIGH`, status `ASSIGNED` to `Shri Vikram Singh` (`ELEC`), `fraudRiskScore: 15` (`LOW`). Tests `matchesWholeTerm` correctly routing `"Outer Ring Road Flyover"` streetlights to `ELEC` rather than `PWD`.
6. **Scenario 5 — Unassigned Sanitation Backlog (`GRV-2026-10077`):**
   - *Reporter:* Priya Sharma | *Location:* Govt Primary School, Mayur Vihar Phase 1 (`28.6087, 77.2965`).
   - *Pipeline Result:* `Sanitation & Garbage` (`91%` confidence), routed to `HEALTH` (`assignedOfficerId: null` since no seeded officer exists for `HEALTH`), demonstrating Tier-6 graceful fallback to `UNDER_REVIEW` department triage.

---

## Chapter 10: Testing, Verification & Quality Assurance

### 10.1 Automated Testing Architecture (`vitest.config.ts`)

JanSetu implements automated unit and algorithmic verification using **Vitest (`^2.1.3`)** configured in `vitest.config.ts`. The configuration binds the `@` path alias to `./src` so test suites import production modules identically to Next.js application code and execute in a lightweight Node environment (`environment: 'node'`).

Tests invoking database helpers (`fraud-risk.ts` and `session.ts`) isolate database and Next.js request dependencies using **`vi.mock(...)`**—allowing fast, deterministic execution of security and algorithmic logic without requiring a live PostgreSQL instance during unit test runs.

**Test Execution Scripts (`package.json`):**
- `npm test` $\rightarrow$ executes `vitest run` across all test files under `tests/`.
- `npm run lint` $\rightarrow$ executes `next lint` for static ESLint and Next.js rule checks.
- `npm run build` $\rightarrow$ executes `next build` performing full TypeScript `strict: true` compilation, Server/Client boundary validation, and route bundle optimization.

### 10.2 Detailed Unit Test Suite Specification (`tests/`)

The repository contains **four unit test suites** comprising **15 concrete test assertions (`it(...)`)** covering core classification, geospatial/textual deduplication, fraud anomaly detection, and authentication security:

**Table 10.1: Automated Vitest Unit Test Coverage Matrix**

| Suite File | Module Under Test | Test Case (`it(...)` Title) | Key Input & Expected Assertion |
| :--- | :--- | :--- | :--- |
| `tests/ai-classification.test.ts` | `classifyComplaintDeterministic` | 1. Correctly classifies road and pothole grievances | `"Deep pothole outside metro station"` $\rightarrow$ `'Roads & Potholes'`, dept `'PWD'`, confidence $> 0.9$ |
| `tests/ai-classification.test.ts` | `classifyComplaintDeterministic` | 2. Correctly classifies water supply and pipeline leaks | `"Water supply pipe burst"` $\rightarrow$ `'Water Supply & Leakage'`, dept `'WATER'`, confidence $> 0.9$ |
| `tests/ai-classification.test.ts` | `classifyComplaintDeterministic` | 3. Correctly elevates priority to URGENT for hazardous emergencies | `"Urgent sparking wire and electric pole hazard"` $\rightarrow$ `'Streetlights & Electricity'`, `'URGENT'`, dept `'ELEC'` |
| `tests/ai-classification.test.ts` | `classifyComplaintDeterministic` | 4. Does not misclassify streetlight complaints mentioning a road name | `"Eight consecutive streetlights dark on Outer Ring Road Flyover"` $\rightarrow$ `'LIGHTING'` / `'ELEC'` (weighted score beats `"road"`) |
| `tests/ai-classification.test.ts` | `classifyComplaintDeterministic` | 5. Uses whole-word matching and avoids false substring hits like tar in start | `"Garbage pileup near starting point..."` $\rightarrow$ `'Sanitation & Garbage'` / `'HEALTH'` (`\btar\b` does not match `"starting"`) |
| `tests/ai-classification.test.ts` | `classifyComplaintDeterministic` | 6. Provides safe fallback for ambiguous phrasing | `"Miscellaneous issue in my colony"` $\rightarrow$ `'Other Civic Issues'`, confidence $< 0.8$ |
| `tests/duplicate-detection.test.ts` | `calculateHaversineDistance` | 7. Calculates Haversine geographic distance correctly | Identical coords $\rightarrow$ `0`; `~40m` pair `(28.7041,77.1025)` vs `(28.7043,77.1028)` $\rightarrow$ `0.01 < d < 0.1`; `null` coords $\rightarrow$ `>= 9999` |
| `tests/duplicate-detection.test.ts` | `calculateTextSimilarity` | 8. Calculates TF-IDF token text similarity correctly | Identical text $\rightarrow$ `1`; Sector 4 pipe burst paraphrases $\rightarrow$ `> 0.5`; pothole vs streetlight disjoint text $\rightarrow$ `0` |
| `tests/fraud-risk.test.ts` | `assessFraudRisk` | 9. Rates detailed genuine complaints as LOW risk | Detailed Sector 14 pothole text (mocked 0 recent, 0 reused hashes) $\rightarrow$ `riskScore: 10`, `'LOW'`, `descriptionSpamPattern: false` |
| `tests/fraud-risk.test.ts` | `assessFraudRisk` | 10. Flags brief keyboard-smash spam submissions as HIGH risk | `"asdfghjk test"` / `"qwerty 12345 test"` $\rightarrow$ `riskScore >= 65`, `'HIGH'`, `descriptionSpamPattern: true` |
| `tests/fraud-risk.test.ts` | `assessFraudRisk` | 11. Flags velocity bursts on the 4th submission within 10 minutes | Mocked `mockCount = 3` + detailed streetlight complaint $\rightarrow$ `velocityAlert: true`, `riskScore >= 45`, `'MEDIUM'` |
| `tests/fraud-risk.test.ts` | `assessFraudRisk` | 12. Flags reused photo evidence across different citizen accounts | Mocked `complaintImage.findMany` returning `citizen-other` (`GRV-2026-10045`) $\rightarrow$ `reusedImageAcrossComplaints: true`, `riskScore >= 55` |
| `tests/auth-roles.test.ts` | `hashPassword`, `verifyPassword` | 13. Hashes and securely verifies passwords via production helpers | Hashes `'SecurePassword@123'`, verifies raw !== hash, verifies `true` on match & `false` on `'WrongPassword'` |
| `tests/auth-roles.test.ts` | `signSessionToken`, `verifySessionToken` | 14. Signs and verifies JWT session tokens with role claims via session module | Signs `{ userId: 'user_123', role: 'CITIZEN', ... }`, verifies decoded `userId` and `role` match |
| `tests/auth-roles.test.ts` | `verifySessionToken` | 15. Returns null for tampered or forged JWT tokens | Appends `'tampered'` to valid `ADMIN` token $\rightarrow$ `verifySessionToken(forgedToken)` strictly returns `null` |

### 10.3 RBAC, API Security & Edge-Case Verification Matrix

Beyond unit tests, code-level inspection verifies the following security and boundary behaviors across layouts and API endpoints:

**Table 10.2: Role-Based Access Control & Boundary Verification Matrix**

| Scenario / Attack Vector | Guard Layer(s) Invoked | Enforced Outcome | Source Reference |
| :--- | :--- | :--- | :--- |
| Unauthenticated visit to `/citizen`, `/officer`, or `/admin` | Nested Server Layout (`getSessionUser()`) | Immediate server `redirect('/login')` prior to rendering child HTML | `src/app/citizen/layout.tsx`, `officer/layout.tsx`, `admin/layout.tsx` |
| Citizen navigating directly to `/officer` or `/admin` | Officer / Admin Server Layout | Server `redirect('/citizen')` | `src/app/officer/layout.tsx:9`, `admin/layout.tsx:9` |
| Deactivated officer attempting login or authenticated action | `POST /api/auth/login` & `getSessionUser()` | Login returns `403`; existing JWT session resolves `null` | `src/app/api/auth/login/route.ts:40`, `src/lib/auth/session.ts:84` |
| Citizen A requesting `/citizen/complaints/[id]` owned by Citizen B | Citizen Detail Server Page | `complaint.citizenId !== user.id` triggers `redirect('/citizen')` | `src/app/citizen/complaints/[id]/page.tsx:29` |
| PWD Officer opening Water Board `/officer/complaints/[id]` | Officer Review Server Page | Department mismatch triggers `redirect('/officer')` | `src/app/officer/complaints/[id]/page.tsx:48-52` |
| Officer or Admin calling `POST /api/complaints` | Complaint API Route Handler | Rejected with HTTP `403` (`Only citizen accounts may submit...`) | `src/app/api/complaints/route.ts:83-88` |
| Citizen attempting to `PATCH` status to `RESOLVED` or `REJECTED` | Status API Route Handler | Rejected with HTTP `400`; citizens may only transition `RESOLVED -> REOPENED` | `src/app/api/complaints/[id]/status/route.ts:82-91` |
| Citizen inspecting `/track?ref=...` or `/citizen/complaints/[id]` | Prisma query `where: { isInternal: false }` + response masking | Fraud scores, duplicate scores, AI explanations, and internal staff notes omitted | `src/app/track/page.tsx:33`, `api/complaints/[id]/status/route.ts:202-211` |
| Attacker renaming `.exe` or `.html` to `fake.jpg` on `/api/upload` | Binary magic-byte inspection (`detectImageType`) | Rejected with HTTP `400` (`Invalid image file...`) | `src/app/api/upload/route.ts:19-50, 79-85` |
| Path traversal payload in `images[].storageUrl` (`../../etc/passwd`) | `isSafeStorageUrl()` + `path.resolve` prefix check | Rejected by Zod `.refine()` with HTTP `400` | `src/app/api/complaints/route.ts:23-26, 43-45` |
| Malicious `<script>` tag inside complaint title on Leaflet map | DOM construction via `document.createElement` + `textContent` | Script renders harmlessly as literal plain text | `src/components/maps/LeafletComplaintMap.tsx:55-71` |
| Invalid JSON body or malformed schema fields on mutation routes | `req.json().catch(() => null)` + `zod.safeParse()` | Returns HTTP `400` with clean first schema error message | `src/app/api/**/route.ts` |
| Database unavailable during landing page load | `try / catch` around `Promise.all` queries | Renders `HomeView` gracefully with `FALLBACK_FEATURED_CASE` & dev banner | `src/app/page.tsx:29-75` |

### 10.4 Frontend Hydration, StrictMode & Build Verification Checkpoints

1. **React 18 StrictMode Double-Mount Resilience (`next.config.js:3`):**
   With `reactStrictMode: true`, both `LeafletLocationPicker` and `LeafletComplaintMap` cleanly execute mount $\rightarrow$ unmount (`mapInstanceRef.current.remove()`, `_leaflet_id` cleanup, `cancelled = true`) $\rightarrow$ remount in development without throwing Leaflet `"Map container is already initialized"` runtime exceptions.
2. **SSR Window Safety (`next/dynamic`):**
   Both Leaflet wrappers are imported solely through `dynamic(..., { ssr: false })`, preventing Node.js `ReferenceError: window is not defined` failures during `next build` or SSR HTML generation.
3. **TypeScript Strict Compilation:**
   `tsconfig.json` enables `"strict": true`, `"isolatedModules": true`, and `"noEmit": true`, verifying type alignment across Prisma models, `src/types/index.ts`, API payloads, and React component prop interfaces.

### 10.5 Current Workspace Execution & Environment Notes

During preparation of this documentation snapshot on the local evaluation machine:
- All source modules, Prisma schemas, seed definitions, and test suites (`tests/*.test.ts`) were audited directly from the workspace filesystem.
- An execution check of `npm test` confirmed that `node_modules` and `.env` are not yet installed in the local working folder (`Test-Path node_modules` $\rightarrow$ `False`, `Test-Path .env` $\rightarrow$ `False`), meaning dependencies must be installed (`npm install`) and PostgreSQL configured prior to executing `npm test`, `npm run build`, and `npm run dev` on this machine. No unverified test pass counts or synthetic timings are claimed in this report.

---

## Chapter 11: Deployment, Environment Configuration & Operations

### 11.1 Environment Configuration Reference (`.env.example`)

All runtime secrets and tunable pipeline parameters are externalized via environment variables documented in `.env.example`:

**Table 11.1: Complete Environment Variable Catalog**

| Variable | Exposure Scope | Default / Example Value | Purpose & Runtime Behavior |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_APP_URL` | Client + Server | `"http://localhost:3000"` | Public base application URL (prefixed `NEXT_PUBLIC_` for client access) |
| `NODE_ENV` | Server / Build | `"development"` / `"production"` | Controls Prisma query logs, secure HTTPS cookie flag, strict `JWT_SECRET` check, and dev DB banners |
| `DATABASE_URL` | Server Only | `"postgresql://postgres:postgres@localhost:5432/grievance_db?schema=public"` | PostgreSQL connection string used by Prisma CLI and `PrismaClient` |
| `JWT_SECRET` | Server Only | `"academic-demo-jwt-secret-key-super-secure-min-32-chars-2026"` | HS256 signing secret ($\ge 16$ chars; mandatory in `production`) |
| `JWT_EXPIRES_IN` | Server Only | `"7d"` | Session token lifetime read by `signSessionToken()` |
| `AI_PROVIDER` | Server Only | `"mock"` (`"mock"` or `"gemini"`) | Selects deterministic `MockAIProvider` vs. live `GeminiAIProvider` |
| `GEMINI_API_KEY` | Server Only | `""` | Google Gemini API key (triggers `GeminiAIProvider` when `AI_PROVIDER="gemini"`) |
| `GEMINI_MODEL` | Server Only | `"gemini-3.5-flash-lite"` (code default) | Optional override for primary Gemini model before fallback chain |
| `OPENAI_API_KEY` | Server Only | `""` | Reserved template variable in `.env.example` |
| `UPLOAD_DIR` | Server Only | `"public/uploads"` | Local upload directory reference (dev fallback writes to `public/uploads`) |
| `MAX_UPLOAD_SIZE_MB` | Server Only | `"5"` | Maximum upload size in megabytes enforced by `POST /api/upload` |
| `ALLOWED_MIME_TYPES` | Server Only | `"image/jpeg,image/png,image/webp,image/jpg"` | Reference MIME whitelist (actual upload handler enforces binary magic bytes) |
| `DUPLICATE_RADIUS_KM` | Server Only | `"2.0"` | Haversine candidate search & similarity decay radius in km |
| `DUPLICATE_THRESHOLD` | Server Only | `"0.65"` (`.env.example`) / `0.6` (code default) | Minimum combined similarity score required to persist a `ComplaintMatch` edge |
| `FRAUD_ALERT_THRESHOLD` | Server Only | `"60"` (`.env.example`) / `65` (code default) | Minimum `riskScore` required to classify a filing as `HIGH` fraud risk |
| `BLOB_READ_WRITE_TOKEN` | Server Only (Prod) | Auto-injected by Vercel Blob | Enables cloud object storage in `POST /api/upload` (supports `*_READ_WRITE_TOKEN` prefix lookup) |

> **Security Principle:** Only `NEXT_PUBLIC_APP_URL` uses the `NEXT_PUBLIC_` prefix. All sensitive credentials (`DATABASE_URL`, `JWT_SECRET`, `GEMINI_API_KEY`, `BLOB_READ_WRITE_TOKEN`) remain strictly server-side and are never inlined into client-side React bundles.

### 11.2 Local Development & Database Migration Runbook

To deploy and verify JanSetu locally on Windows, macOS, or Linux:

1. **Install Dependencies & Generate Prisma Client:**
   ```bash
   npm install
   ```
   *(Note: `package.json` configures `"postinstall": "prisma generate"`, automatically generating the typed `@prisma/client` artifacts after installation.)*
2. **Provision Environment File:**
   Copy `.env.example` to `.env` and update `DATABASE_URL` to point at a running PostgreSQL 14+ / 16 instance (`grievance_db`).
3. **Push Schema & Seed Demo Scenarios:**
   ```bash
   npx prisma db push
   npm run prisma:seed
   ```
   *(Alternatively, use `npm run prisma:migrate` during iterative schema development or `npm run prisma:studio` to inspect live tables visually.)*
4. **Execute Unit Tests & Static Checks:**
   ```bash
   npm test
   npm run lint
   ```
5. **Start Development Server or Production Build:**
   ```bash
   npm run dev        # Development server with Fast Refresh on http://localhost:3000
   npm run build      # Optimized production bundle check
   npm run start      # Production server
   ```

### 11.3 Cloud Production Deployment Architecture (Vercel + Managed PostgreSQL)

The codebase includes explicit adaptations for serverless cloud deployment on **Vercel** paired with a managed PostgreSQL provider (**Neon** or **Supabase**) and **Vercel Blob**:

1. **Read-Only Filesystem Handling for Uploads (`src/app/api/upload/route.ts:94-130`):**
   Serverless platforms like Vercel mount application filesystems read-only. `POST /api/upload` checks `BLOB_READ_WRITE_TOKEN` (or any env key ending in `_READ_WRITE_TOKEN` to support prefixed Vercel Blob store integrations). When present, buffers upload via `@vercel/blob`'s `put('uploads/...', buffer, { access: 'public' })`. If `process.env.VERCEL` is set without a Blob token, the route logs matching env key diagnostics and returns a descriptive HTTP `500` rather than silently failing on disk writes.
2. **Blob Image Hashing & Multimodal Loading (`api/complaints/route.ts` & `lib/ai/provider.ts`):**
   Both `computeServerImageHash()` and `loadImageInlineData()` validate Vercel Blob HTTPS URLs against `SAFE_BLOB_URL_REGEX` and fetch stored images over HTTPS with `cache: 'no-store'` to compute server hashes or Base64 inline vision payloads.
3. **Google Fonts Loading (`src/app/layout.tsx:24-29`):**
   Loads `IBM Plex Mono`, `IBM Plex Sans`, and `Newsreader` via standard Google Fonts `<link>` stylesheets, avoiding build-time font-fetch failures in restricted CI/Vercel build containers (as noted in commit history `ba5f29d`).
4. **Extended Serverless Execution Window:**
   `src/app/api/complaints/route.ts:16` exports `export const maxDuration = 60;` so live multimodal Gemini Vision analysis and duplicate/routing database operations complete cleanly within serverless function execution budgets.

### 11.4 Dynamic SSR Rendering & Caching Strategy

Every database-backed route page and API route exports:
```ts
export const dynamic = 'force-dynamic';
```
This disables static build-time pre-rendering and Next.js full-route caching on dynamic pages (`/`, `/track`, `/citizen/*`, `/officer/*`, `/admin/*`), ensuring:
- Live database metrics, queue tables, and timelines always reflect the latest PostgreSQL state immediately on navigation or `router.refresh()`.
- Build pipelines (`next build`) succeed cleanly without requiring a live PostgreSQL instance to pre-render authenticated dashboards at compile time.

---

## Chapter 12: Ethical Safeguards, Limitations, Conclusion & Future Scope

### 12.1 Algorithmic Transparency, Privacy & Ethical Safeguards

Civic governance platforms directly impact citizens' access to municipal services. Consequently, JanSetu embeds four non-negotiable ethical and privacy controls directly into its code paths rather than treating ethics as post-hoc documentation:

1. **Zero Biometric or Demographic Profiling:**
   Uploaded photographs are inspected strictly for physical civic infrastructure evidence (damaged roads, water leaks, dark streetlights, sanitation hazards) and binary SHA-256 content digests (`POST /api/upload`). In `GeminiAIProvider` (`src/lib/ai/provider.ts:107-132`), system prompts inspect only whether the uploaded scene depicts the reported municipal problem—no facial recognition, person tracking, demographic inference, or device fingerprinting is performed.
2. **Advisory Human-in-the-Loop Risk Scoring:**
   In `assessFraudRisk()` (`src/lib/ai/fraud-risk.ts`), even the maximum clamped risk score (`98/100`, `HIGH`) never deletes, rejects, or hides a citizen's complaint. Every submission receives a `GRV-YYYY-XXXXXX` docket, enters `UNDER_REVIEW` or `ASSIGNED`, and carries explicit human-readable `flagReasons` plus an explicit UI disclosure in `FraudRiskMeter.tsx:101-103`: *"Advisory indicator for officer verification only. Submissions are never rejected automatically and no biometric data is collected."*
3. **Anti-Gaming Telemetry Masking:**
   Exposing exact fraud penalty thresholds or duplicate weights to public or citizen endpoints would enable malicious actors to probe and evade heuristics. Therefore, `POST /api/complaints`, `PATCH /api/complaints/[id]/status`, `/track`, and `/citizen/complaints/[id]` strictly strip `fraudRiskScore`, `fraudRiskLevel`, `duplicateScore`, `aiExplanation`, and `isInternal: true` staff remarks from citizen-facing responses.
4. **Preventing Stored Cross-Site Scripting (XSS):**
   All user-authored text (`title`, `description`, `address`, `remarks`) is escaped by React JSX rendering and constructed via `.textContent` DOM nodes inside `LeafletComplaintMap.tsx:55-71` rather than unsafe HTML string interpolation.

### 12.2 Honest Architectural Limitations & Trade-Offs

A rigorous engineering evaluation requires acknowledging current system limitations observed in the implemented codebase:

1. **Exact Cryptographic Hashing vs. Perceptual Hashing (pHash):**
   `POST /api/upload` and `POST /api/complaints` compute SHA-256 digests over raw image bytes. While highly effective at catching identical re-uploaded stock files (`GRV-2026-10045` vs. `GRV-2026-10048`), minor client re-compression, cropping, or EXIF stripping alters the SHA-256 hash. Adding perceptual image hashing (pHash / dHash) or vector embeddings (anticipated by `ComplaintImage.embeddingReference` in `schema.prisma:170`) would detect resized/cropped duplicate photos.
2. **Read-Only Administrator Configuration Views:**
   The Admin Console (`/admin/departments`, `/admin/officers`, `/admin/routing`, `/admin/users`) provides rich real-time inspection tables, but currently exposes no `POST`/`PATCH` API routes to create new departments, deactivate officers, or toggle `RoutingRule.active` from the browser UI (those records are currently managed via `prisma/seed.ts` or Prisma Studio).
3. **Synchronous Pipeline Execution Inside Submission Request:**
   `POST /api/complaints` awaits `runFullAIProcessingPipeline()` inline (`maxDuration = 60`). While fast under `MockAIProvider`, slow external Gemini API calls add latency directly to the citizen's HTTP response rather than offloading vision inference to an asynchronous background job queue.
4. **Serverless Ephemeral Storage Dependency:**
   In local development without `BLOB_READ_WRITE_TOKEN`, uploads save to `public/uploads/`. On ephemeral cloud hosts or containers without persistent volumes, Vercel Blob (`@vercel/blob`) is mandatory to preserve evidence images across deployments.
5. **Unused `react-hook-form` Dependency & Unextracted Client Mutation Hook:**
   `react-hook-form` (`^7.53.0`) is declared in `package.json` but unused by active views (`AuthForms.tsx`, `SubmitGrievanceWizard.tsx`, `OfficerActionConsole.tsx` rely on standard React `useState` state handlers). Similarly, `ReopenComplaintButton`, `MarkNotificationsReadButton`, and `OfficerActionConsole` repeat similar `isLoading` + `error` + `fetch` + `router.refresh()` logic that could be consolidated into a custom `useApiMutation()` hook.
6. **External Map & Reverse-Geocoding Dependency:**
   `LeafletLocationPicker` fetches street names from public OpenStreetMap Nominatim (`nominatim.openstreetmap.org`) and map tiles from `tile.openstreetmap.org`. Offline demo networks without internet access continue submitting coordinates cleanly (`catch` falls back to coordinates only), though visual map tiles and reverse-geocoded street strings require network connectivity.

### 12.3 Conclusion

The **JanSetu Smart Grievance Redressal & Fake Complaint Detection System** demonstrates how modern full-stack web architecture (**React 18**, **Next.js 14 App Router**, **TypeScript**, **Tailwind CSS**, **PostgreSQL**, and **Prisma ORM**) can be combined with explainable, fault-tolerant algorithmic triage to modernize municipal civic governance.

By uniting server-side React components for zero-boilerplate relational reads, isolated `'use client'` interactive islands for multi-step evidence capture and Leaflet geospatial pin placement, dual-layer RBAC authorization, binary magic-byte upload hardening, multi-signal spatial-textual duplicate clustering, five-vector advisory risk scoring, and least-loaded officer routing, the platform resolves the core inefficiencies of legacy civic portals while maintaining strict ethical and transparency safeguards.

### 12.4 Future Enhancements Roadmap

1. **Perceptual Hashing & Vector Embedding Deduplication:** Populate `ComplaintImage.embeddingReference` using pHash or multimodal image embeddings to detect visually similar photos across crops, rotations, and JPEG re-encoding.
2. **Full Admin CRUD Mutations:** Add authenticated `/api/admin/*` Route Handlers allowing administrators to create/update `RoutingRule` keywords, toggle `OfficerProfile.active`, and manually reassign dockets directly from the Admin Console.
3. **Interactive Municipal Ward GeoJSON & Heatmaps:** Overlay ward boundary polygons and spatial cluster heatmaps on Leaflet admin dashboards to reveal chronic infrastructure hotspots.
4. **Asynchronous Background Pipeline Queue:** Move `GeminiAIProvider` vision verification to an asynchronous job queue / webhook worker so citizen submissions return immediately while vision telemetry streams in seconds later.
5. **Multilingual Citizen Interface & Voice-to-Text Reporting:** Add localized UI dictionaries (`next-intl`) and speech-to-text grievance transcription to broaden accessibility across regional languages.
6. **Automated SLA Escalation Timers & Notification Gateways:** Dispatch SMS, email, or WhatsApp alerts (`INFO_REQUEST`, `RESOLUTION`) and escalate overdue `OPEN_COMPLAINT_STATUSES` tickets automatically.
7. **End-to-End Playwright & API Integration Test Suite:** Complement the existing 15 Vitest unit tests with full browser E2E tests covering citizen filing, officer status transitions, and role redirect guards.

### 12.5 Technical References

1. React 18 Documentation — Hooks, StrictMode, Server/Client Boundaries & Automatic Batching (`https://react.dev`)
2. Next.js 14 App Router Documentation — Server Components, Route Handlers, Dynamic Rendering & `next/dynamic` (`https://nextjs.org/docs`)
3. Prisma ORM Documentation — PostgreSQL Schema Modeling, Relations, Indexes & `$transaction` (`https://www.prisma.io/docs`)
4. Tailwind CSS Utility-First Framework & Configuration Guide (`https://tailwindcss.com/docs`)
5. Zod TypeScript-First Schema Validation Documentation (`https://zod.dev`)
6. Leaflet Open-Source Interactive Map Library & OpenStreetMap Nominatim Geocoding Policy (`https://leafletjs.com`)
7. Vitest Next-Generation Testing Framework (`https://vitest.dev`)
8. Okonta, A. O., *React.js Design Patterns*, BPB Publications
9. Stefanov, S., *React: Up & Running*, O'Reilly Media

---

## Appendix A: Complete UI Component & Props Reference Catalog (`src/components/`)

This appendix documents every React component across `src/components/`, specifying its rendering mode (`Server` vs. `'use client'`), exact TypeScript prop interface, and behavioral role.

### A.1 Atomic UI Primitives (`src/components/ui/`)

#### 1. `Button` & `buttonVariants` (`src/components/ui/button.tsx`)
- **Mode:** Universal (no `'use client'` directive; callable in Server or Client components).
- **Ref Forwarding:** `React.forwardRef<HTMLButtonElement, ButtonProps>`.
- **Props Interface (`ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>`):**
  - `variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success'` (default `'primary'`)
  - `size?: 'sm' | 'md' | 'lg'` (default `'md'`)
  - `isLoading?: boolean` (default `false`; disables `<button>` and renders animated SVG spinner)
- **Helper Export:** `buttonVariants({ variant, size, className })` computes merged Tailwind classes for styling `<Link>` elements identically to `<Button>`.

#### 2. `Input` (`src/components/ui/input.tsx`)
- **Mode:** Universal.
- **Ref Forwarding:** `React.forwardRef<HTMLInputElement, InputProps>`.
- **Accessibility:** Generates unique ID via `React.useId()` when `id` prop is omitted.
- **Props Interface (`InputProps extends React.InputHTMLAttributes<HTMLInputElement>`):**
  - `label?: string` — renders `<label htmlFor={inputId}>`
  - `error?: string` — renders red border styling and inline `<p>` validation message
  - `helperText?: string` — renders muted guidance text when `!error`

#### 3. `Select` (`src/components/ui/select.tsx`)
- **Mode:** Universal.
- **Ref Forwarding:** `React.forwardRef<HTMLSelectElement, SelectProps>`.
- **Props Interface (`SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement>`):**
  - `label?: string`, `error?: string`, `helperText?: string`, `children` (`<option>` elements). Uses `React.useId()` for `<label htmlFor>`.

#### 4. `Textarea` (`src/components/ui/textarea.tsx`)
- **Mode:** Universal.
- **Ref Forwarding:** `React.forwardRef<HTMLTextAreaElement, TextareaProps>`.
- **Props Interface (`TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement>`):**
  - `label?: string`, `error?: string`, `helperText?: string`. Sets `min-h-[96px]` and uses `React.useId()`.

#### 5. `Card` Family (`src/components/ui/card.tsx`)
- **Mode:** Universal compound components wrapping `<div>`, `<h3>`, `<p>` with `{...props}` spreading:
  - `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.

#### 6. `Alert` (`src/components/ui/alert.tsx`)
- **Mode:** Universal.
- **Props Interface (`AlertProps extends React.HTMLAttributes<HTMLDivElement>`):**
  - `variant?: 'info' | 'success' | 'warning' | 'danger'` (default `'info'`)
  - `title?: string`
- **Behavior:** Renders `role="alert"` container with variant-mapped colors and Lucide icon (`Info`, `CheckCircle`, `AlertTriangle`, `AlertCircle`).

#### 7. `Badge` Family (`src/components/ui/badge.tsx`)
- **Mode:** Universal.
- **Exports:**
  - `Badge({ className, variant = 'default', ...props })`: Supports `'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'danger' | 'info'`.
  - `DocketStamp({ referenceNumber, status?, className? })`: Monospace tabular docket badge with optional `statusDotColor` indicator dot.
  - `StatusBadge({ status })`: Switches over all 8 `ComplaintStatus` values.
  - `PriorityBadge({ priority })`: Switches over `URGENT`, `HIGH`, `MEDIUM`, `LOW`.
  - `FraudRiskBadge({ level?, score? })`: Renders `High/Medium/Low risk (X%)` pill (returns `null` if `!level`).

### A.2 Layout Shell Components (`src/components/layout/`)

#### 8. `Navbar` (`src/components/layout/Navbar.tsx`)
- **Mode:** `'use client'` (uses `useState`, `usePathname`, `useRouter`).
- **Props:** `{ user: AuthUser | null }`.
- **Behavior:** Adapts header background (`bg-paper/95` on public warm pages vs. `bg-white/95` on workspaces), highlights active links, displays role-aware `My portal` link, handles `POST /api/auth/logout` + `router.push('/login')` + `router.refresh()`, and toggles accessible mobile drawer (`aria-expanded={mobileOpen}`).

#### 9. `PortalNav` (`src/components/layout/PortalNav.tsx`)
- **Mode:** `'use client'` (uses `usePathname`).
- **Props:** `{ role: Role }`.
- **Behavior:** Looks up navigation items and theme (`dark: false` for `CITIZEN`, `dark: true` `#181d26` for `OFFICER` and `ADMIN`) from `NAV_BY_ROLE: Record<Role, NavConfig>`, rendering horizontal scrollable tabs with active route highlighting.

#### 10. `Footer` (`src/components/layout/Footer.tsx`)
- **Mode:** Server Component.
- **Behavior:** Renders 3-column dark civic footer (`#181d26`) containing platform ethics note, Portal links (`/track`, `/citizen`, `/officer`, `/admin`), and Methodology links (`/about`, `/how-it-works`, `/login`).

### A.3 Domain Complaint & Map Widgets (`src/components/complaints/` & `src/components/maps/`)

#### 11. `StatusTimeline` (`src/components/complaints/StatusTimeline.tsx`)
- **Mode:** Server Component.
- **Props:** `{ history: StatusHistoryItem[]; currentStatus?: ComplaintStatus }`.
- **Behavior:** Renders vertical connected timeline of status changes, highlighting the latest entry (`CircleDot`) vs. historical milestones (`CheckCircle2`), actor name, formatted date, and remarks.

#### 12. `FraudRiskMeter` (`src/components/complaints/FraudRiskMeter.tsx`)
- **Mode:** Server Component.
- **Props:** `{ score?: number | null; level?: FraudRiskLevel | null; reasons?: string[] | null; recommendedAction?: string | null; showOfficerControls?: boolean }`.
- **Behavior:** Renders animated 0–100 horizontal progress bar colored by risk level, lists evaluation signal bullets, displays recommended field check banner, and prints the civic non-biometric advisory notice.

#### 13. `DuplicateMatchCard` (`src/components/complaints/DuplicateMatchCard.tsx`)
- **Mode:** Server Component.
- **Props:** `{ matches: DuplicateMatchItem[]; basePath?: string }`.
- **Behavior:** Returns reassuring empty card when `matches.length === 0`; otherwise immutably sorts matches descending by `combinedScore`, displays top similarity pill, and renders per-match cards showing distance (meters if $<1\text{ km}$, else km), text %, image %, `matchReason`, and `<Link href="${basePath}/${matchedComplaintId}">`.

#### 14. `OfficerActionConsole` (`src/components/complaints/OfficerActionConsole.tsx`)
- **Mode:** `'use client'` (uses `useState`, `useRouter`).
- **Props:** `{ complaintId: string; currentStatus: ComplaintStatus }`.
- **Behavior:** Controlled form managing `status`, `remarks`, `resolutionSummary`, `isInternal`, `isLoading`, and `feedback`. Conditionally displays required `resolutionSummary` when `status === 'RESOLVED'`, disables `isInternal` on terminal public outcomes, sends `PATCH /api/complaints/${complaintId}/status`, and runs `router.refresh()`.

#### 15. `ReopenComplaintButton` (`src/components/complaints/ReopenComplaintButton.tsx`)
- **Mode:** `'use client'` (uses `useState`, `useRouter`).
- **Props:** `{ complaintId: string }`.
- **Behavior:** Sends `PATCH /api/complaints/${complaintId}/status` with `{ status: 'REOPENED', remarks: 'Reopened by citizen for further review.' }` and invokes `router.refresh()`.

#### 16. `MarkNotificationsReadButton` (`src/components/complaints/MarkNotificationsReadButton.tsx`)
- **Mode:** `'use client'` (uses `useState`, `useRouter`).
- **Props:** `{ notificationId?: string; label?: string }`.
- **Behavior:** Sends `PATCH /api/notifications` (marking single notification if `notificationId` provided, else all unread alerts) and refreshes Server Component view.

#### 17. `LeafletLocationPicker` (`src/components/maps/LeafletLocationPicker.tsx`)
- **Mode:** `'use client'` (uses `useCallback`, `useEffect`, `useRef`, `useState`), always imported via `next/dynamic(..., { ssr: false })`.
- **Props:** `{ initialLat?: number | null; initialLng?: number | null; onLocationSelect: (lat: number, lng: number, address?: string) => void }`.
- **Behavior:** Initializes OpenStreetMap Leaflet map with draggable pin (`L.divIcon`), handles click/drag events, reads `navigator.geolocation.getCurrentPosition()`, calls Nominatim reverse geocoding, stabilizes callback via `onSelectRef`, and cleans up map instance on unmount.

#### 18. `LeafletComplaintMap` (`src/components/maps/LeafletComplaintMap.tsx`)
- **Mode:** `'use client'` (uses `useEffect`, `useRef`), imported via `next/dynamic(..., { ssr: false })`.
- **Props:** `{ latitude: number; longitude: number; title?: string; address?: string }`.
- **Behavior:** Renders read-only Leaflet pin centered at `(latitude, longitude)` with XSS-safe DOM popup constructed using `document.createElement` and `textContent`.

### A.4 Composed Views (`src/components/views/`)

| Component Export | File | Mode | Responsibility |
| :--- | :--- | :--- | :--- |
| `MetricCard` | `SharedUI.tsx` | Server | Reusable KPI stat tile with `compact` and color variants |
| `PaginationControls` | `SharedUI.tsx` | Server | URL-driven Previous/Next pagination using `URLSearchParams` |
| `EmptyState` | `SharedUI.tsx` | Server | Reusable zero-data card accepting Lucide icon component props |
| `StatusSelectOptions` | `SharedUI.tsx` | Server | Fragment-wrapped `<option>` list of all 8 workflow statuses |
| `HomeView`, `PublicTrackView`, `AboutView`, `HowItWorksView` | `PublicViews.tsx` | Server | Public portal marketing, tracker, architecture, and pipeline views |
| `LoginForm`, `RegisterForm` | `AuthForms.tsx` | `'use client'` | Controlled authentication forms + demo credential quick-fill |
| `SubmitGrievanceWizard` | `SubmitGrievanceWizard.tsx` | `'use client'` | 4-step citizen submission wizard with file upload & lifted map state |
| `CitizenOverview`, `CitizenComplaintsView`, `CitizenComplaintDetailView`, `NotificationsView`, `ProfileView` | `CitizenViews.tsx` | Server | Citizen dashboard, search list, docket details, notifications, profile |
| `OfficerNoDepartmentCard`, `OfficerOverview`, `OfficerQueueView`, `OfficerReviewView`, `OfficerWorkloadView` | `OfficerViews.tsx` | Server | Officer triage panels, queue table, full diagnostic review, workload bars |
| `AdminOverview`, `AdminComplaintsView`, `AdminDepartmentsView`, `AdminOfficersView`, `AdminRoutingView`, `AdminUsersView`, `AdminAuditView` | `AdminViews.tsx` | Server | City-wide KPIs, global filters, directories, routing table, audit log viewer |

---

---

## Appendix B: Complete TypeScript Domain Contracts & Utility Reference

### B.1 Core TypeScript Interfaces & Constants (`src/types/index.ts`)

Every Server Component, Client Component, API Route Handler, and AI Service module shares strongly typed domain definitions declared in `src/types/index.ts`. Using strict union types and interfaces guarantees compile-time alignment across database responses, UI props, and JSON API contracts:

```ts
export type Role = 'CITIZEN' | 'OFFICER' | 'ADMIN';

export type ComplaintStatus =
  | 'SUBMITTED'
  | 'UNDER_REVIEW'
  | 'ASSIGNED'
  | 'IN_PROGRESS'
  | 'AWAITING_CITIZEN_RESPONSE'
  | 'RESOLVED'
  | 'REJECTED'
  | 'REOPENED';

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export type FraudRiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export const ALL_COMPLAINT_STATUSES: ComplaintStatus[] = [
  'SUBMITTED',
  'UNDER_REVIEW',
  'ASSIGNED',
  'IN_PROGRESS',
  'AWAITING_CITIZEN_RESPONSE',
  'RESOLVED',
  'REJECTED',
  'REOPENED',
];

export const OPEN_COMPLAINT_STATUSES: ComplaintStatus[] = [
  'SUBMITTED',
  'UNDER_REVIEW',
  'ASSIGNED',
  'IN_PROGRESS',
  'AWAITING_CITIZEN_RESPONSE',
  'REOPENED',
];

export const ALL_PRIORITIES: Priority[] = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];

export const ALL_RISK_LEVELS: FraudRiskLevel[] = ['LOW', 'MEDIUM', 'HIGH'];
```

#### Shared Composite Domain Interfaces

1. **`AuthUser`:** Represents the sanitized session user returned by `getSessionUser()` (omitting `passwordHash` completely):
   ```ts
   export interface AuthUser {
     id: string;
     name: string;
     email: string;
     role: Role;
     phone?: string | null;
     officerProfile?: {
       id: string;
       departmentId: string;
       employeeId: string;
       active: boolean;
       department: {
         id: string;
         code: string;
         name: string;
       };
     } | null;
   }
   ```
2. **`ApiResponse<T>`:** Standardized JSON envelope returned across REST endpoints:
   ```ts
   export interface ApiResponse<T = any> {
     success: boolean;
     data?: T;
     error?: string;
     message?: string;
   }
   ```
3. **`AIClassificationResult`:** Contract fulfilled by both `MockAIProvider` and `GeminiAIProvider`:
   ```ts
   export interface AIClassificationResult {
     predictedCategory: string;
     predictedCategoryCode?: string;
     confidence: number;
     explanation: string;
     recommendedDepartmentId?: string;
     recommendedDepartmentCode?: string;
     suggestedPriority: Priority;
     imageVerified?: boolean;
     imageMatchesComplaint?: boolean;
     imageAssessment?: string;
   }
   ```
4. **`DuplicateDetectionMatch`:** Normalized match candidate returned by `detectDuplicateComplaints()`:
   ```ts
   export interface DuplicateDetectionMatch {
     matchedComplaintId: string;
     referenceNumber: string;
     title: string;
     textSimilarity: number;
     imageSimilarity: number;
     geographicDistanceKm: number;
     combinedScore: number;
     matchReason: string;
     createdAt: string;
   }
   ```
5. **`FraudRiskAssessment`:** Advisory risk report generated by `assessFraudRisk()`:
   ```ts
   export interface FraudRiskAssessment {
     riskScore: number; // 0 - 100 (clamped 5 - 98)
     riskLevel: FraudRiskLevel;
     flagReasons: string[];
     recommendedAction: string;
     indicators: {
       reusedImageAcrossComplaints: boolean;
       descriptionSpamPattern: boolean;
       categoryImageMismatch: boolean;
       velocityAlert: boolean;
       suspiciousMetadata: boolean;
     };
   }
   ```
6. **`FullAIAnalysisReport`:** Aggregate report produced by `runFullAIProcessingPipeline()` and extended by `PipelineExecutionResult` (`resolvedStatus`, `resolvedDepartmentName`, `resolvedPriority`).

### B.2 Utility Module Reference (`src/lib/utils/index.ts`)

| Exported Helper | Signature | Behavior & Implementation Notes |
| :--- | :--- | :--- |
| **`cn`** | `(...inputs: ClassValue[]) => string` | Merges conditional Tailwind class arrays/objects via `clsx` and resolves utility conflicts via `twMerge`. |
| **`formatDate`** | `(date?: string \| Date) => string` | Returns `'-'` if falsy; formats valid timestamps using `'en-IN'` locale (`day: '2-digit'`, `month: 'short'`, `year: 'numeric'`, `hour: '2-digit'`, `minute: '2-digit'`). |
| **`calculateHaversineDistance`** | `(lat1?, lon1?, lat2?, lon2?) => number` | Computes great-circle distance in km ($R = 6371\text{ km}$) rounded to 2 decimal places; returns `9999.0` if any coordinate is null/undefined. |
| **`calculateTextSimilarity`** | `(text1: string, text2: string) => number` | Strips punctuation, filters 32 stop words, applies 18 domain stem mappings + plural stripping, computes cosine similarity over term frequency maps (`0.0–1.0`). |
| **`generateReferenceNumber`** | `() => string` | Generates official docket code formatted as `GRV-${year}-${6-digit random integer}`. |

---

## Appendix C: Complete Prisma Schema Specification (`prisma/schema.prisma`)

For architectural auditability and database reproducibility, the complete PostgreSQL data schema implemented in `prisma/schema.prisma` is documented below:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum Role {
  CITIZEN
  OFFICER
  ADMIN
}

enum ComplaintStatus {
  SUBMITTED
  UNDER_REVIEW
  ASSIGNED
  IN_PROGRESS
  AWAITING_CITIZEN_RESPONSE
  RESOLVED
  REJECTED
  REOPENED
}

enum Priority {
  LOW
  MEDIUM
  HIGH
  URGENT
}

enum FraudRiskLevel {
  LOW
  MEDIUM
  HIGH
}

model User {
  id            String    @id @default(cuid())
  name          String
  email         String    @unique
  passwordHash  String
  phone         String?
  role          Role      @default(CITIZEN)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  officerProfile       OfficerProfile?
  complaintsSubmitted  Complaint[]             @relation("CitizenComplaints")
  statusHistoryEntries ComplaintStatusHistory[]
  notifications        Notification[]
  auditLogs            AuditLog[]

  @@index([role])
}

model Department {
  id           String             @id @default(cuid())
  code         String             @unique
  name         String
  description  String
  jurisdiction String?
  createdAt    DateTime           @default(now())
  updatedAt    DateTime           @updatedAt

  officers     OfficerProfile[]
  complaints   Complaint[]
  categories   ComplaintCategory[]
  routingRules RoutingRule[]
}

model OfficerProfile {
  id           String      @id @default(cuid())
  userId       String      @unique
  departmentId String
  employeeId   String      @unique
  badgeNumber  String?
  designation  String?
  active       Boolean     @default(true)
  createdAt    DateTime    @default(now())
  updatedAt    DateTime    @updatedAt

  user         User        @relation(fields: [userId], references: [id], onDelete: Cascade)
  department   Department  @relation(fields: [departmentId], references: [id])
  complaintsAssigned Complaint[]

  @@index([departmentId])
}

model ComplaintCategory {
  id                  String       @id @default(cuid())
  code                String       @unique
  name                String
  description         String
  defaultDepartmentId String?
  defaultPriority     Priority     @default(MEDIUM)
  active              Boolean      @default(true)
  createdAt           DateTime     @default(now())
  updatedAt           DateTime     @updatedAt

  defaultDepartment   Department?  @relation(fields: [defaultDepartmentId], references: [id])
  complaints          Complaint[]
  routingRules        RoutingRule[]
}

model Complaint {
  id                 String           @id @default(cuid())
  referenceNumber    String           @unique
  citizenId          String
  title              String
  description        String           @db.Text
  categoryId         String?
  departmentId       String?
  assignedOfficerId  String?
  status             ComplaintStatus  @default(SUBMITTED)
  priority           Priority         @default(MEDIUM)
  address            String           @db.Text
  latitude           Float?
  longitude          Float?
  urgencyDeclared    Boolean          @default(false)
  consentGiven       Boolean          @default(true)
  aiCategory         String?
  aiConfidence       Float?
  aiExplanation      String?          @db.Text
  duplicateScore     Float?
  fraudRiskScore     Float?
  fraudRiskLevel     FraudRiskLevel?
  resolutionSummary  String?          @db.Text
  resolvedAt         DateTime?
  reopenedAt         DateTime?
  createdAt          DateTime         @default(now())
  updatedAt          DateTime         @updatedAt

  citizen            User             @relation("CitizenComplaints", fields: [citizenId], references: [id])
  category           ComplaintCategory? @relation(fields: [categoryId], references: [id])
  department         Department?      @relation(fields: [departmentId], references: [id])
  assignedOfficer    OfficerProfile?  @relation(fields: [assignedOfficerId], references: [id])
  images             ComplaintImage[]
  statusHistory      ComplaintStatusHistory[]
  analyses           ComplaintAnalysis[]
  matchesAsSource    ComplaintMatch[] @relation("SourceMatches")
  matchesAsTarget    ComplaintMatch[] @relation("TargetMatches")
  notifications      Notification[]

  @@index([citizenId, createdAt])
  @@index([departmentId, status])
  @@index([assignedOfficerId])
  @@index([status])
  @@index([priority])
  @@index([fraudRiskLevel])
  @@index([latitude, longitude])
  @@index([createdAt])
}

model ComplaintImage {
  id                 String    @id @default(cuid())
  complaintId        String
  storageUrl         String
  fileName           String
  mimeType           String
  fileSize           Int
  imageHash          String?
  embeddingReference String?
  uploadedAt         DateTime  @default(now())

  complaint          Complaint @relation(fields: [complaintId], references: [id], onDelete: Cascade)

  @@index([complaintId])
  @@index([imageHash])
}

model ComplaintStatusHistory {
  id             String          @id @default(cuid())
  complaintId    String
  actorId        String?
  previousStatus ComplaintStatus
  newStatus      ComplaintStatus
  remarks        String?         @db.Text
  isInternal     Boolean         @default(false)
  createdAt      DateTime        @default(now())

  complaint      Complaint       @relation(fields: [complaintId], references: [id], onDelete: Cascade)
  actor          User?           @relation(fields: [actorId], references: [id])

  @@index([complaintId])
  @@index([actorId])
  @@index([createdAt])
}

model ComplaintAnalysis {
  id                String          @id @default(cuid())
  complaintId       String
  modelProvider     String
  modelVersion      String
  predictedCategory String
  confidence        Float
  duplicateScore    Float
  fraudRiskScore    Float
  fraudRiskLevel    FraudRiskLevel
  explanation       String          @db.Text
  rawResult         Json?
  createdAt         DateTime        @default(now())

  complaint         Complaint       @relation(fields: [complaintId], references: [id], onDelete: Cascade)

  @@index([complaintId])
  @@index([createdAt])
}

model ComplaintMatch {
  id                 String    @id @default(cuid())
  complaintId        String
  matchedComplaintId String
  textSimilarity     Float
  imageSimilarity    Float
  geographicDistance Float
  combinedScore      Float
  matchReason        String    @db.Text
  createdAt          DateTime  @default(now())

  complaint          Complaint @relation("SourceMatches", fields: [complaintId], references: [id], onDelete: Cascade)
  matchedComplaint   Complaint @relation("TargetMatches", fields: [matchedComplaintId], references: [id], onDelete: Cascade)

  @@unique([complaintId, matchedComplaintId])
  @@index([complaintId])
  @@index([matchedComplaintId])
}

model Notification {
  id          String     @id @default(cuid())
  userId      String
  complaintId String?
  title       String
  message     String     @db.Text
  type        String     @default("STATUS_CHANGE")
  readAt      DateTime?
  createdAt   DateTime   @default(now())

  user        User       @relation(fields: [userId], references: [id], onDelete: Cascade)
  complaint   Complaint? @relation(fields: [complaintId], references: [id], onDelete: Cascade)

  @@index([userId, readAt, createdAt])
  @@index([complaintId])
}

model AuditLog {
  id         String    @id @default(cuid())
  actorId    String?
  action     String
  entityType String
  entityId   String?
  metadata   Json?
  ipAddress  String?
  createdAt  DateTime  @default(now())

  actor      User?     @relation(fields: [actorId], references: [id])

  @@index([actorId])
  @@index([action])
  @@index([entityType])
  @@index([createdAt])
}

model RoutingRule {
  id           String            @id @default(cuid())
  categoryId   String?
  keywords     String
  departmentId String
  priority     Priority          @default(MEDIUM)
  active       Boolean           @default(true)
  createdAt    DateTime          @default(now())

  category     ComplaintCategory? @relation(fields: [categoryId], references: [id])
  department   Department        @relation(fields: [departmentId], references: [id])

  @@index([departmentId])
  @@index([categoryId])
}
```

---

## Appendix D: INT252 (ReactJS) Course Outcomes, Syllabus Units & Practicals Alignment

This project directly fulfills all six Course Outcomes (`CO1`–`CO6`) and syllabus units of **INT252: Web App Development with ReactJS**:

### D.1 Course Outcome & Unit Coverage Matrix

| Syllabus Unit / Outcome | Core Topics Demonstrated | Exact JanSetu Implementation Evidence |
| :--- | :--- | :--- |
| **CO1 / Unit I** — ES6+ JS & Immutability | Arrow functions, `let`/`const`, `.map()`/`.filter()`/`.sort()`, destructuring, rest/spread, ES modules, referential equality | `[...matches].sort(...)` in `DuplicateMatchCard.tsx`; `[...prev, data.data]` & `prev.filter(...)` in `SubmitGrievanceWizard.tsx`; rest `{...props}` in `Button`/`Input`/`Card`; `calculateTextSimilarity` & `Set` usage in `src/lib/utils/index.ts`. |
| **CO1 / Unit I** — React Fundamentals & Tooling | Declarative UI, JSX expressions, Fragments, `key` reconciliation, Virtual DOM, SPA/MPA/Hybrid SSR | Next.js 14 + React 18 functional components across `src/app/` and `src/components/`; Fragments (`<>...</>`) in `SharedUI.tsx` & `Navbar.tsx`; stable database `key={c.id}` keys. |
| **CO2 / Unit II** — Component Design & Styling | Props-driven reusability, `children` composition, conditional rendering (`&&`, `?:`, `switch`, early return), lifting state up, Tailwind CSS, semantic HTML & a11y | `Card*` compound family; `EmptyState` component-as-prop; lifted `(lat, lng, address)` state from `LeafletLocationPicker` to `SubmitGrievanceWizard`; `React.useId()` in `Input`/`Select`/`Textarea`; `cn()` (`clsx` + `tailwind-merge`); `tailwind.config.ts` design tokens. |
| **CO3 / Unit III** — State, Events & Hooks | Synthetic events, `useState` functional updates & React 18 batching, derived state, `useEffect` dependencies & StrictMode cleanup, `useCallback`, `useRef` | `OfficerActionConsole` derived `isTerminalPublicStatus` & batched state updates; `LeafletLocationPicker` `useCallback`, `onSelectRef`, and `map.remove()` cleanup under `reactStrictMode: true`; `fileInputRef` in `SubmitGrievanceWizard`. |
| **CO4 / Unit IV** — Form Handling & Validation | Controlled vs. uncontrolled inputs, multi-step wizard state, conditional form fields, accessibility, Zod schema validation | Controlled `LoginForm`, `RegisterForm`, `SubmitGrievanceWizard`, `OfficerActionConsole`; uncontrolled `<input type="file">` (`useRef`) & `<form method="GET">` filters; Zod `.safeParse()` schemas across all API endpoints and `GeminiAIProvider`. |
| **CO5 / Unit V** — Client-Server & Routing | REST `fetch()` with loading/error/empty states, Client vs. Server State (RSC + `router.refresh()`), nested layouts, dynamic `[id]` routes, query `searchParams`, protected routes, code splitting | `fetch()` try/catch/finally + `Button` `isLoading` + `EmptyState`; `citizen/officer/admin` nested protected layouts; `[id]` dynamic detail routes; `searchParams` + `URLSearchParams` pagination; `next/dynamic(..., { ssr: false })` lazy loading for Leaflet. |
| **CO6 / Unit VI** — Shared State, Debugging & Deployment | Local vs. URL vs. Global vs. Server state trade-offs, `reactStrictMode: true`, Error Boundary (`error.tsx`), `NEXT_PUBLIC_*` vs. server env vars, `next build` & Vercel deployment | HTTP-only JWT cookie + RSC props + URL query state replacing heavy client stores; `src/app/error.tsx` & `not-found.tsx`; `.env.example` isolation; `@vercel/blob` + PostgreSQL production readiness. |

### D.2 Mapping of List of Practicals

1. **ES6+ Utility Functions & Immutability:** Implemented in `src/lib/utils/index.ts`, `DuplicateMatchCard.tsx`, and `SubmitGrievanceWizard.tsx`.
2. **React Setup, Project Structure, JSX & Functional Components:** Configured via Next.js 14 (`package.json`, `tsconfig.json`, `src/app/layout.tsx`) with layered `app/`, `components/`, `lib/`, and `types/` directories.
3. **Reusable Functional Components, Composition & Conditional Rendering:** Demonstrated in `SharedUI.tsx` (`MetricCard`, `EmptyState`), `card.tsx`, `badge.tsx`, and `OfficerReviewView` (`OfficerViews.tsx`).
4. **Responsive Tailwind CSS UI & Styling Patterns:** Implemented via `tailwind.config.ts`, `globals.css`, `buttonVariants()`, and responsive breakpoints (`sm:`, `md:`, `lg:`) across `Navbar.tsx` and view grids.
5. **Event Handling, `useState` & Re-Render Behavior:** Demonstrated via functional updaters (`prev => ...`), batched async resets, and derived flags in `SubmitGrievanceWizard.tsx` and `OfficerActionConsole.tsx`.
6. **`useEffect` Side Effects & Cleanup:** Demonstrated in `LeafletComplaintMap.tsx`, `LeafletLocationPicker.tsx` (`cancelled` guard + `map.remove()`), and `src/app/error.tsx`.
7. **Performance Optimization (`useCallback` + Ref Stabilization):** Demonstrated in `LeafletLocationPicker.tsx` (`useCallback` for `handleReverseGeocode` and `onSelectRef` preventing unnecessary effect teardown).
8. **Logic Encapsulation & Reusable Helpers:** Shared UI/API patterns in `ReopenComplaintButton.tsx`, `MarkNotificationsReadButton.tsx`, and `src/lib/utils/index.ts`.
9. **Controlled & Uncontrolled Form Components:** Controlled inputs in `AuthForms.tsx` and `SubmitGrievanceWizard.tsx`; uncontrolled file ref & `<form method="GET">` search bars in `CitizenViews.tsx`, `OfficerViews.tsx`, and `AdminViews.tsx`.
10. **Schema-Based Validation with Zod:** Enforced via `z.object(...).safeParse(...)` across all API Route Handlers (`login`, `register`, `complaints`, `status`, `notifications`) and `provider.ts`.
11. **Fetch API with Loading, Error & Empty States:** Implemented across `LoginForm`, `RegisterForm`, `SubmitGrievanceWizard`, `OfficerActionConsole`, `ReopenComplaintButton`, `MarkNotificationsReadButton`, and `EmptyState`.
12. **Server State Synchronization:** Handled via Server Component direct PostgreSQL queries (`export const dynamic = 'force-dynamic'`) paired with `router.refresh()` invalidation after mutations.
13. **Client-Side, Dynamic, Nested & Protected Routing:** Implemented via App Router `Link`, `useRouter()`, `usePathname()`, `[id]` dynamic segments, `searchParams`, nested RBAC layouts, and `next/dynamic` code splitting.
14. **Shared State Architecture & Production Build Readiness:** Documented via server-cookie auth + URL state + `next build` + Vercel Blob/PostgreSQL environment configuration.

---

## Appendix E: Seeded Evaluation Accounts & End-to-End Live Demonstration Script

### E.1 Seeded Demo Accounts (`prisma/seed.ts`)

| Role | Display Name | Email | Password | Department / Profile Notes |
| :--- | :--- | :--- | :--- | :--- |
| **System Administrator** | Dr. Ramesh Sharma | `admin@grievance.gov.in` | `Admin@123` | Root administrator with audit log & cross-department visibility |
| **Officer (PWD)** | Er. Rajesh Kumar | `officer.pwd@grievance.gov.in` | `Officer@123` | `EMP-PWD-101` — Public Works Department (Roads & Public Damage) |
| **Officer (Water)** | Smt. Sunita Verma | `officer.water@grievance.gov.in` | `Officer@123` | `EMP-WTR-202` — Water Supply & Sewerage Board |
| **Officer (Electricity)** | Shri Vikram Singh | `officer.elec@grievance.gov.in` | `Officer@123` | `EMP-ELC-303` — Electricity & Street Lighting Authority |
| **Citizen (Primary)** | Amit Patel | `citizen@grievance.gov.in` | `Citizen@123` | Owns resolved pothole (`GRV-2026-10021`), water burst (`GRV-2026-10045`), streetlight (`GRV-2026-10062`) |
| **Citizen (Duplicate)** | Priya Sharma | `citizen.priya@grievance.gov.in` | `Citizen@123` | Owns duplicate water report (`GRV-2026-10048`) & sanitation case (`GRV-2026-10077`) |
| **Citizen (Spam Test)** | Rahul Verma | `citizen.rahul@grievance.gov.in` | `Citizen@123` | Owns high-risk flagged case (`GRV-2026-10099`) |

### E.2 Step-by-Step 5-Minute Evaluation Script

1. **Public Portal & Tracker (`/`, `/track` — 1 Minute):**
   - Demonstrate live PostgreSQL counts on `/` and the featured docket card.
   - Submit `GRV-2026-10045` in *"Check an existing docket"* to load `/track?ref=GRV-2026-10045`, highlighting that public visitors see only public status updates (`isInternal: false`) while internal officer remarks and fraud scores stay hidden.
2. **Citizen Submission Wizard (`/login` $\rightarrow$ `/citizen/submit` — 1.5 Minutes):**
   - Use the **Citizen (Amit Patel)** quick-fill button on `/login` and sign in.
   - Navigate to **File grievance** (`/citizen/submit`), complete Step 1 (Title + Description), Step 2 (upload valid JPEG/PNG/WebP image showing magic-byte + SHA-256 verification), Step 3 (drop pin on Leaflet map showing automatic Nominatim reverse geocoding), and Step 4 (confirm consent & submit).
   - Highlight the instant `GRV-YYYY-XXXXXX` docket code and AI classification/routing summary.
3. **Officer Inspection & Action Console (`/officer` — 1.5 Minutes):**
   - Log out and sign in as **Officer (Water)** (`officer.water@grievance.gov.in` / `Officer@123`) or **Officer (PWD)** (`officer.pwd@grievance.gov.in` / `Officer@123`).
   - Open `GRV-2026-10048` (Water) to demonstrate the **88% Linked Duplicate Candidate** card (`0.04 km`, `76%` text, `95%` photo hash match with `GRV-2026-10045`), or open `GRV-2026-10099` (PWD) to demonstrate the **78/100 HIGH Advisory Fraud Risk Meter**.
   - Post an internal staff note vs. a public resolution via `OfficerActionConsole` and show `router.refresh()` updating `StatusTimeline` seamlessly.
4. **Administrator Console (`/admin` — 1 Minute):**
   - Sign in as **Admin** (`admin@grievance.gov.in` / `Admin@123`).
   - Display system-wide KPIs, average resolution hours, department capacity bars, `/admin/routing` keyword rules, and `/admin/audit` immutable `AuditLog` entries.

---

## Appendix F: Technical Glossary

- **App Router (`src/app/`):** Next.js 14 directory-based routing architecture supporting React Server Components, nested layouts, error boundaries, and API Route Handlers.
- **Advisory Fraud Score:** Non-punitive `0–100` (`5–98` clamped) risk metric computed across five heuristics to assist human officer verification without auto-rejecting citizen reports.
- **Cosine Token Overlap:** Text similarity metric measuring the cosine of the angle between term-frequency vectors of two normalized, stop-word-filtered, domain-stemmed complaint texts.
- **Haversine Formula:** Spherical trigonometry formula computing shortest great-circle surface distance between two WGS84 latitude/longitude points on Earth ($R = 6371\text{ km}$).
- **`httpOnly` Cookie:** Browser cookie attribute preventing client-side JavaScript (`document.cookie`) from reading JWT session tokens, mitigating XSS token theft.
- **Lifting State Up:** React design pattern moving shared state to the closest common parent (`SubmitGrievanceWizard`) and passing state-update callbacks down to child components (`LeafletLocationPicker`).
- **Magic Bytes:** Leading hexadecimal byte signatures (`FF D8 FF` for JPEG, `89 50 4E 47` for PNG, `RIFF....WEBP` for WebP) identifying authentic binary file formats independent of filename extensions.
- **React Server Component (RSC):** React component executed exclusively on the server, capable of running async Prisma database queries directly without shipping component JavaScript to the browser.
- **Referential Equality:** React's `Object.is` comparison check determining whether state or prop references changed between renders, motivating immutable array/object updates.
- **Role-Based Access Control (RBAC):** Security model restricting routes, views, and API transitions across `CITIZEN`, `OFFICER`, and `ADMIN` roles.
- **Zod Schema Validation:** TypeScript-first runtime validation library verifying external JSON inputs (`POST`/`PATCH` API bodies and AI model responses) via `.safeParse()`.

---

## Appendix G: Detailed REST API Zod Schemas & JSON Payload Reference

Every mutation endpoint in `src/app/api/` parses incoming request bodies safely (`await req.json().catch(() => null)`) and enforces strict runtime schema contracts via **Zod** before touching PostgreSQL. Below are the exact verified schemas, sample payloads, and error status contracts from the codebase.

### G.1 `POST /api/auth/login` (`src/app/api/auth/login/route.ts`)

**Zod Schema (`loginSchema`):**
```ts
const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});
```

**Sample Request JSON:**
```json
{
  "email": "citizen@grievance.gov.in",
  "password": "Citizen@123"
}
```

**Success Response (`200 OK` + `Set-Cookie: grievance_session_token=...; HttpOnly; SameSite=Lax`):**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "clx...",
    "name": "Amit Patel",
    "email": "citizen@grievance.gov.in",
    "role": "CITIZEN",
    "officerProfile": null
  },
  "redirectUrl": "/citizen"
}
```

**Error Contracts:**
- `400 Bad Request`: Zod validation failure (`result.error.errors[0].message`).
- `401 Unauthorized`: Unknown email or `verifyPassword()` returns `false`.
- `403 Forbidden`: User has `role === 'OFFICER'` with missing or inactive `officerProfile`.
- `500 Internal Server Error`: Unexpected authentication or database exception.

### G.2 `POST /api/auth/register` (`src/app/api/auth/register/route.ts`)

**Zod Schema (`registerSchema`):**
```ts
const registerSchema = z.object({
  name: z.string().trim().min(2, 'Full name must be at least 2 characters').max(120),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters').max(100),
  phone: z.string().trim().max(30).optional(),
});
```

**Success Response (`201 Created` + `Set-Cookie`):**
```json
{
  "success": true,
  "message": "Citizen account created successfully",
  "user": {
    "id": "clx...",
    "name": "Ramesh Chandra",
    "email": "citizen@example.com",
    "role": "CITIZEN"
  },
  "redirectUrl": "/citizen"
}
```

**Error Contracts:** `400 Bad Request` (schema failure), `409 Conflict` (duplicate normalized email or Prisma `P2002` violation), `500 Internal Server Error`.

### G.3 `POST /api/upload` (`src/app/api/upload/route.ts`)

**Input Format:** `multipart/form-data` containing field `file` (`File`), size `1 byte` to `MAX_UPLOAD_SIZE_MB * 1024 * 1024` (default `5 MB`), validated against binary JPEG/PNG/WebP magic bytes.

**Success Response (`201 Created`):**
```json
{
  "success": true,
  "data": {
    "storageUrl": "/uploads/550e8400-e29b-41d4-a716-446655440000.jpg",
    "fileName": "road_pothole.jpg",
    "mimeType": "image/jpeg",
    "fileSize": 842110,
    "imageHash": "sha256-9f86d081884c7d659a2feaa0c55ad015"
  }
}
```

**Error Contracts:** `401 Unauthorized` (no session), `400 Bad Request` (missing file, size out of bounds, or invalid binary signature), `500 Internal Server Error` (missing `BLOB_READ_WRITE_TOKEN` on Vercel or I/O error).

### G.4 `POST /api/complaints` (`src/app/api/complaints/route.ts`)

**Zod Schema (`createComplaintSchema`) & Safe URL Guards:**
```ts
const SAFE_UPLOAD_URL_REGEX = /^\/uploads\/[a-zA-Z0-9._-]+\.(jpg|jpeg|png|webp)$/i;
const SAFE_BLOB_URL_REGEX =
  /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/uploads\/[a-zA-Z0-9._-]+\.(jpg|jpeg|png|webp)$/i;

const createComplaintSchema = z.object({
  title: z.string().trim().min(5, 'Title must be at least 5 characters').max(150),
  description: z.string().trim().min(15, 'Description must be at least 15 characters').max(3000),
  categoryId: z.string().min(1).optional(),
  preferredDepartmentId: z.string().min(1).optional(),
  address: z.string().trim().min(5, 'Address must be at least 5 characters').max(500),
  latitude: z.number().min(-90).max(90).optional().nullable(),
  longitude: z.number().min(-180).max(180).optional().nullable(),
  urgencyDeclared: z.boolean().optional(),
  consentGiven: z.boolean().refine((val) => val === true, 'Consent is required'),
  images: z
    .array(
      z.object({
        storageUrl: z.string().refine(isSafeStorageUrl, { message: 'Invalid image storage URL' }),
        fileName: z.string().min(1).max(255),
        mimeType: z.enum(['image/jpeg', 'image/png', 'image/webp']),
        fileSize: z.number().int().positive().max(10 * 1024 * 1024),
        imageHash: z.string().optional(),
      })
    )
    .max(5)
    .optional(),
});
```

**Success Response (`201 Created` — Fraud & Duplicate Scores Intentionally Masked):**
```json
{
  "success": true,
  "message": "Grievance submitted successfully",
  "data": {
    "id": "clx...",
    "referenceNumber": "GRV-2026-834912",
    "status": "ASSIGNED",
    "aiSummary": {
      "category": "Roads & Potholes",
      "department": "Public Works Department",
      "priority": "HIGH",
      "confidence": 0.96
    }
  }
}
```

### G.5 `PATCH /api/complaints/[id]/status` (`src/app/api/complaints/[id]/status/route.ts`)

**Zod Schema (`statusUpdateSchema`) & Transition Table:**
```ts
const statusUpdateSchema = z.object({
  status: z.enum([
    'SUBMITTED',
    'UNDER_REVIEW',
    'ASSIGNED',
    'IN_PROGRESS',
    'AWAITING_CITIZEN_RESPONSE',
    'RESOLVED',
    'REJECTED',
    'REOPENED',
  ]),
  remarks: z.string().trim().max(2000).optional(),
  resolutionSummary: z.string().trim().max(2000).optional(),
  isInternal: z.boolean().optional(),
});
```

**Error Contracts:** `401` (unauthenticated), `400` (invalid JSON, Zod failure, disallowed citizen/staff status transition, or missing resolution summary on `RESOLVED`), `403` (citizen modifying another citizen's docket, or officer outside assigned department), `404` (complaint not found).

### G.6 `PATCH /api/notifications` (`src/app/api/notifications/route.ts`)

**Zod Schema (`markReadSchema`):**
```ts
const markReadSchema = z.object({
  notificationId: z.string().min(1).max(64).optional(),
});
```
Marks either the specified `notificationId` belonging to `user.id` or all unread notifications (`readAt: null`) for `user.id` as read.

---

## Appendix H: Core Configuration & Implementation Walkthroughs

### H.1 Next.js & Tailwind Design System Configuration

#### `next.config.js`
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
};

module.exports = nextConfig;
```

#### `tailwind.config.ts` (Color Palette & Typography Tokens)
- **`fontFamily`:** Maps `sans`, `serif`, and `mono` to `--font-sans` (`IBM Plex Sans`), `--font-serif` (`Newsreader`), and `--font-mono` (`IBM Plex Mono`).
- **`paper` Tokens:** `DEFAULT: '#f6f4ef'`, `card: '#fdfcf9'`, `raised: '#edeae2'`, `border: 'rgba(24, 29, 38, 0.09)'`.
- **`ink` Tokens:** `DEFAULT: '#181d26'`, `secondary: '#4a5363'`, `muted: '#6b7485'`.
- **`gov` Scale (`50–950`):** Civic slate-blue spectrum anchored on `900: '#1b3753'` and `700: '#25537d'`.
- **`civic` Semantic Tokens:** `primary: '#1b3753'`, `accent: '#25537d'`, `gold: '#b45309'`, `emerald: '#15803d'`, `rose: '#b91c1c'`, `surface: '#fafafa'`, `border: '#e5e7eb'`.
- **`boxShadow` & `transitionTimingFunction`:** `xs`, `float`, and `civic: 'cubic-bezier(0.22, 1, 0.36, 1)'`.

### H.2 StrictMode-Safe Leaflet Cleanup & Latest-Ref Pattern (`LeafletLocationPicker.tsx`)

The interactive location picker demonstrates production-grade React 18 hook coordination by combining `useRef`, `useCallback`, `useState`, and `useEffect` teardown:

```tsx
const onSelectRef = useRef(onLocationSelect);
onSelectRef.current = onLocationSelect;

const handleReverseGeocode = useCallback(async (lat: number, lng: number) => {
  setAddressLoading(true);
  let resolvedAddress: string | undefined;
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${encodeURIComponent(
        lat
      )}&lon=${encodeURIComponent(lng)}`
    );
    if (res.ok) {
      const data = await res.json().catch(() => null);
      if (data?.display_name) resolvedAddress = data.display_name;
    }
  } catch {
    // Fallback to coordinates only
  } finally {
    setAddressLoading(false);
    onSelectRef.current(lat, lng, resolvedAddress);
  }
}, []);
```

Inside `useEffect`, the effect sets `let cancelled = false;`, deletes any stale `_leaflet_id`, mounts the OpenStreetMap tile layer and draggable `L.divIcon` marker, attaches `dragend` and `click` handlers, and returns a cleanup callback calling `cancelled = true` and `mapInstanceRef.current.remove()` to guarantee zero duplicate DOM containers under React 18 StrictMode.

### H.3 Binary Magic-Byte Verification (`src/app/api/upload/route.ts`)

```ts
function detectImageType(buffer: Buffer): DetectedImageType | null {
  if (buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { mimeType: 'image/jpeg', extension: '.jpg' };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { mimeType: 'image/png', extension: '.png' };
  }

  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { mimeType: 'image/webp', extension: '.webp' };
  }

  return null;
}
```

### H.4 Server-Side Session Verification & Cookie Hardening (`src/lib/auth/session.ts`)

1. `getSessionUser()` reads `AUTH_COOKIE_NAME` (`'grievance_session_token'`) from Next.js `cookies()`.
2. Verifies HS256 JWT signature (`algorithms: ['HS256']`).
3. Queries PostgreSQL via `prisma.user.findUnique()` including `officerProfile` and `department`.
4. Automatically returns `null` if an `OFFICER` account has been deactivated (`!user.officerProfile || !user.officerProfile.active`), immediately revoking portal and API privileges across active cookies.
5. `setSessionCookie()` sets `{ httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 7 * 24 * 60 * 60 }`.

### H.5 Token Normalization & Cosine Similarity (`src/lib/utils/index.ts`)

```ts
export function calculateTextSimilarity(text1: string, text2: string): number {
  if (!text1 || !text2) return 0;

  const clean = (t: string) =>
    t
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => (w.length > 2 || /^\d+$/.test(w)) && !STOP_WORDS.has(w))
      .map(normalizeToken);

  const tokens1 = clean(text1);
  const tokens2 = clean(text2);

  if (tokens1.length === 0 || tokens2.length === 0) return 0;

  const freq1: Record<string, number> = {};
  const freq2: Record<string, number> = {};

  for (const t of tokens1) freq1[t] = (freq1[t] || 0) + 1;
  for (const t of tokens2) freq2[t] = (freq2[t] || 0) + 1;

  const allWords = new Set([...Object.keys(freq1), ...Object.keys(freq2)]);
  let dotProduct = 0;
  let mag1 = 0;
  let mag2 = 0;

  for (const w of allWords) {
    const v1 = freq1[w] || 0;
    const v2 = freq2[w] || 0;
    dotProduct += v1 * v2;
    mag1 += v1 * v1;
    mag2 += v2 * v2;
  }

  if (mag1 === 0 || mag2 === 0) return 0;
  const similarity = dotProduct / (Math.sqrt(mag1) * Math.sqrt(mag2));
  return Math.round(similarity * 100) / 100;
}
```

---

---

## Appendix I: Audit Events, Notification Types & Error Handling Reference

### I.1 Standardized `AuditLog` Event Actions (`src/lib/audit/index.ts` & Route Handlers)

Every security-critical and workflow-critical operation calls `logAuditEvent()`, wrapping `prisma.auditLog.create()` inside a non-blocking `try / catch` block so transient audit write issues do not crash primary citizen or officer transactions.

| Event Action (`action`) | Triggering Source | `entityType` | Captured `metadata` Fields |
| :--- | :--- | :--- | :--- |
| `SYSTEM_INITIALIZATION` | `prisma/seed.ts` | `System` | `{ version, initializedBy }` |
| `USER_REGISTERED` | `POST /api/auth/register` | `User` | `{ role, email }` |
| `USER_LOGIN` | `POST /api/auth/login` | `User` | `{ role, email }` |
| `COMPLAINT_SUBMITTED` | `POST /api/complaints` | `Complaint` | `{ referenceNumber, category, duplicateScore, fraudScore }` |
| `STATUS_UPDATED` | `PATCH /api/complaints/[id]/status` | `Complaint` | `{ referenceNumber, previousStatus, newStatus, isInternal, remarks }` |

### I.2 In-App `Notification` Types (`src/lib/notifications/index.ts`)

| Notification Type (`type`) | Recipient | Trigger Event | Source File |
| :--- | :--- | :--- | :--- |
| `STATUS_CHANGE` | Citizen / Officer | Initial docket filing, status progression, or citizen reopening resolved case | `api/complaints/route.ts`, `api/complaints/[id]/status/route.ts` |
| `ASSIGNMENT` | Assigned Officer | New complaint routed by `runFullAIProcessingPipeline()` (`riskLevel !== 'HIGH'`) | `src/lib/ai/pipeline.ts:228` |
| `FRAUD_ALERT` | Assigned Officer | New complaint routed with `fraudAssessment.riskLevel === 'HIGH'` | `src/lib/ai/pipeline.ts:228` |
| `RESOLUTION` | Citizen | Officer marks complaint `RESOLVED` (`effectiveIsInternal === false`) | `api/complaints/[id]/status/route.ts:170` |
| `ALERT` | Officer | Seeded high fraud risk / duplicate alerts (`GRV-2026-10099`, `GRV-2026-10048`) | `prisma/seed.ts:727, 734` |
| `INFO_REQUEST` | Citizen / Officer | Supported notification category in `CreateNotificationParams` union | `src/lib/notifications/index.ts:8` |

### I.3 Prisma Error Code Handling & React Error Boundaries

1. **`P2002` (Unique Constraint Violation):**
   - Handled in `POST /api/auth/register` to return HTTP `409 Conflict` (`"An account with this email already exists"`).
   - Handled in `POST /api/complaints` inside a 3-attempt retry loop to recover automatically from rare `referenceNumber` collisions (`GRV-YYYY-XXXXXX`).
2. **`P2003` (Foreign Key Constraint Violation):**
   - Handled in `POST /api/complaints` to return HTTP `400 Bad Request` (`"Invalid category or department reference"`) if a non-existent `categoryId` or `preferredDepartmentId` is submitted.
3. **Client Error Boundary (`src/app/error.tsx`):**
   - Catches unhandled runtime exceptions inside React route segments, logs them via `useEffect(..., [error])`, and provides interactive `reset()` recovery alongside a home link.
4. **404 Boundary (`src/app/not-found.tsx`):**
   - Invoked automatically on unknown paths or explicitly via `notFound()` in `/citizen/complaints/[id]` and `/officer/complaints/[id]` when no matching complaint exists.

---

*End of Project Report — JanSetu Municipal Grievance Registry & Redressal System (`smart-grievance-redressal-system`)*
