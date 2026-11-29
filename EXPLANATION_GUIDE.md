# Teacher Walkthrough & Next.js Explanation Guide — JanSetu

Use this guide during your university evaluation or viva. The codebase is intentionally organized so that **Next.js architecture** lives cleanly in `src/app/`, **separated UI views** live in `src/components/`, and **business/AI logic** lives in `src/lib/`.

---

## 1. How to Start Explaining (60-Second Opening Script)

You can open your presentation with this exact summary:

> *"Good morning Sir/Ma'am. My project is **JanSetu**, a Smart Grievance Redressal and Fake Complaint Detection System built using **Next.js 14 App Router**, **TypeScript**, **PostgreSQL**, and **Prisma ORM**.*
>
> *Traditional municipal grievance portals suffer from three problems: citizens pick the wrong department causing manual delays, multiple people report the exact same pothole or burst pipe creating duplicate work, and spam or reused stock photos waste field staff time.*
>
> *In my architecture, I separated the code into three clear layers:*
> 1. **`src/app/`** *contains only Next.js routing, server-side authentication guards, database queries, and API mutation handlers.*
> 2. **`src/components/`** *contains all separated React UI views, Tailwind styling, forms, and interactive Leaflet maps.*
> 3. **`src/lib/`** *contains the AI classification, duplicate clustering, fraud risk scoring, workload routing, and JWT auth helpers.*
>
> *Let me walk you through the Next.js parts first, then show a live 5-minute demo across Citizen, Officer, and Admin roles."*

---

## 2. High-Level Folder Map (Why UI is Separated from Next.js)

If your teacher opens the project folder, point to these 4 directories:

| Folder | What lives here | How to explain it in one line |
| :--- | :--- | :--- |
| `prisma/` | `schema.prisma`, `seed.ts` | PostgreSQL database schema (12 relational models) and seeded demo data. |
| `src/app/` | Pages, Nested Layouts, API Route Handlers | **Pure Next.js layer** — routing, server-side data fetching, role checks, and `POST`/`PATCH` API endpoints. |
| `src/components/` | `views/`, `ui/`, `layout/`, `complaints/`, `maps/` | **Separated UI layer** — receives clean props from `src/app/` and renders Tailwind CSS interfaces. |
| `src/lib/` | `ai/`, `auth/`, `db/`, `audit/`, `notifications/`, `utils/` | **Backend/Algorithm layer** — deterministic/Gemini classification, Haversine + TF-IDF duplicate detection, 5-signal fraud scoring, and JWT helpers. |

**Why this separation is great to mention:**
- Inside `src/app/`, every page is only **20–80 lines long** because all JSX/HTML markup is moved into `src/components/views/`.
- You can show a teacher a single `src/app/.../page.tsx` file and they can immediately see *what Next.js does* (auth check + Prisma query + passing props to UI) without scrolling through hundreds of lines of Tailwind classes.

---

## 3. Step-by-Step Next.js Walkthrough (Exact Files to Open)

Open these files in order when explaining Next.js concepts to your teacher:

### Concept A: File-Based Routing & Dynamic `[id]` Routes (`src/app/`)
Explain that in Next.js **App Router**, folder names inside `src/app/` automatically become URLs, and a `page.tsx` file makes that route publicly reachable:
- `/` → `src/app/page.tsx` (Public Landing Page)
- `/track` → `src/app/track/page.tsx` (Public Reference Tracker reading `?ref=...` from `searchParams`)
- `/login`, `/register`, `/about`, `/how-it-works` → Public pages
- `/citizen/complaints/[id]` → `src/app/citizen/complaints/[id]/page.tsx` (Dynamic route where `[id]` comes from `params.id`)
- `/officer/complaints/[id]` → `src/app/officer/complaints/[id]/page.tsx` (Officer inspection view for any complaint ID)

### Concept B: Nested Layouts & Role-Based Access Control (RBAC)
Show these 4 layout files side by side:
1. `src/app/layout.tsx` (**Root Layout**): Loads Google Fonts (`IBM_Plex_Sans`, `Newsreader`, `IBM_Plex_Mono`), calls `await getSessionUser()` on the server, and wraps every page in `<Navbar user={user} />` and `<Footer />`.
2. `src/app/citizen/layout.tsx`: Runs on the server before any `/citizen/*` page renders. If `!user`, it executes `redirect('/login')`, and renders `<PortalNav role="CITIZEN" />`.
3. `src/app/officer/layout.tsx`: Checks `user.role !== 'OFFICER' && user.role !== 'ADMIN'` → `redirect('/citizen')`, and renders `<PortalNav role="OFFICER" />`.
4. `src/app/admin/layout.tsx`: Checks `user.role !== 'ADMIN'` → `redirect('/citizen')`, and renders `<PortalNav role="ADMIN" />`.

> **Key point for your teacher:** *"Because these layouts are Async Server Components, role security happens on the server before any HTML or private data is sent to the browser."*

### Concept C: Server Components vs. Client Components (`'use client'`)
By default, every component in Next.js App Router is a **React Server Component (RSC)** — it runs only on the server and can directly query PostgreSQL via Prisma without exposing database credentials or creating extra `GET` API endpoints.

**Best example to show your teacher:**
1. Open `src/app/citizen/submit/page.tsx` (**Server Component**):
   - Queries `prisma.complaintCategory.findMany({ where: { active: true } })` on the server.
   - Passes `categories` as props to `<SubmitGrievanceWizard categories={categories} />`.
2. Open `src/components/views/SubmitGrievanceWizard.tsx` (**Client Component** with `'use client'` at line 1):
   - Handles React `useState` for the 4-step form wizard, file upload (`fetch('/api/upload')`), map pin selection, and final submission (`fetch('/api/complaints')`).

Also point out:
- `src/components/views/CitizenViews.tsx`, `OfficerViews.tsx`, `AdminViews.tsx`, and `PublicViews.tsx` are **pure Server-rendered view components** (no `'use client'`), while small interactive buttons inside them—like `ReopenComplaintButton.tsx`, `MarkNotificationsReadButton.tsx`, and `OfficerActionConsole.tsx`—are isolated **Client Component islands** (`'use client'`).

### Concept D: Handling Browser-Only Libraries with `next/dynamic` (`ssr: false`)
Leaflet (`leaflet`) accesses `window` and `document`, which do not exist on the Node.js server during SSR.
- Show lines 22–32 of `src/components/views/SubmitGrievanceWizard.tsx` (or `CitizenViews.tsx` / `OfficerViews.tsx`):
  ```ts
  const LeafletLocationPicker = dynamic(
    () => import('@/components/maps/LeafletLocationPicker'),
    { ssr: false }
  );
  ```
- **Explain:** *"Using `next/dynamic` with `ssr: false` prevents `window is not defined` crashes on the server and lazy-loads the map only in the browser."*

### Concept E: Next.js API Route Handlers (`src/app/api/**/route.ts`)
Explain why there are only **7 concise API endpoints** left in `src/app/api/`:
- **Reads (`GET`)** happen directly inside Server Components using Prisma—faster, fewer network hops, zero API boilerplate.
- **Mutations (`POST` / `PATCH`)** from browser forms use Next.js Route Handlers:
  1. `POST /api/auth/login` (`src/app/api/auth/login/route.ts`) — Validates input with Zod, verifies `bcrypt` hash, signs HS256 JWT, sets an `httpOnly` cookie via `setSessionCookie()`.
  2. `POST /api/auth/register` (`src/app/api/auth/register/route.ts`) — Creates a `CITIZEN` account and sets session cookie.
  3. `POST /api/auth/logout` (`src/app/api/auth/logout/route.ts`) — Clears the session cookie via `clearSessionCookie()`.
  4. `POST /api/upload` (`src/app/api/upload/route.ts`) — Checks actual image **magic bytes** (JPEG/PNG/WebP), computes a **SHA-256 hash**, and writes to `public/uploads/`.
  5. `POST /api/complaints` (`src/app/api/complaints/route.ts`) — Verifies `CITIZEN` role, re-computes server-side image hashes, creates the complaint, triggers `runFullAIProcessingPipeline()`, creates a notification, writes an audit log, and returns the routing summary (while masking internal fraud scores from citizens).
  6. `PATCH /api/complaints/[id]/status` (`src/app/api/complaints/[id]/status/route.ts`) — Enforces role-specific status transitions and updates both `Complaint` and `ComplaintStatusHistory` atomically inside `prisma.$transaction`.
  7. `PATCH /api/notifications` (`src/app/api/notifications/route.ts`) — Marks one or all notifications as read.

### Concept F: Dynamic Rendering (`force-dynamic`) & `router.refresh()`
- Pages querying live PostgreSQL data export `export const dynamic = 'force-dynamic';` so Next.js fetches fresh database data on every request instead of caching stale build-time HTML.
- Client components like `OfficerActionConsole.tsx`, `ReopenComplaintButton.tsx`, and `LoginForm` call `router.refresh()` after a `POST`/`PATCH` succeeds so Next.js re-runs the surrounding Server Component and updates the UI seamlessly without a hard browser reload.

---

## 4. Explaining the AI & Algorithmic Layer (`src/lib/ai/`)

When the teacher asks *"Where is the AI / Fake Complaint Detection?"*, open `src/lib/ai/pipeline.ts` (`runFullAIProcessingPipeline`) and walk through its 4 stages:

1. **Classification (`src/lib/ai/classification.ts` & `provider.ts`)**:
   - Uses a Dual Provider pattern (`getAIProvider()`): a zero-cost deterministic keyword/urgency classifier by default (`AI_PROVIDER="mock"`), or live Google Gemini 1.5 Flash (`AI_PROVIDER="gemini"` + `GEMINI_API_KEY`) with automatic deterministic fallback.
   - Maps complaints to categories (`ROADS`, `WATER_SUPPLY`, `SANITATION`, `LIGHTING`, `DRAINAGE`, `PUBLIC_DAMAGE`) and elevates priority to `URGENT` when hazard terms (`sparking`, `burst`, `emergency`) appear.
2. **Multi-Signal Duplicate Detection (`src/lib/ai/duplicate-detection.ts` & `src/lib/utils/index.ts`)**:
   - Queries active complaints from the last 60 days within a bounding box, then computes:
     `Combined Score = (0.35 * TextSim + 0.35 * GeoSim + 0.15 * CategoryMatch + 0.15 * ImageSim) * TemporalDecay`
   - `GeoSim` uses the **Haversine great-circle distance** (`<= 2 km`).
   - `TextSim` uses **cosine token overlap** with stop-word removal and stemming.
   - `ImageSim` checks **SHA-256 photo hash** matches (`0.95` if matched).
3. **Advisory Fraud Risk Scoring (`src/lib/ai/fraud-risk.ts`)**:
   - Evaluates 5 signals on a 0–100 scale (`LOW`, `MEDIUM`, `HIGH`):
     - Brief description `< 25` chars (`+25`)
     - Keyboard-smash / spam regex like `asdf`, `qwerty`, repeated chars (`+30`)
     - Velocity burst: 4th+ submission within 10 minutes (`+35`)
     - Reused image hash across different citizen accounts (`+45`) or repeated by same user (`+20`)
     - Category–text keyword mismatch (`+15`)
   - **Ethical safeguard:** Advisory only — never auto-rejects complaints or collects biometric data.
4. **Workload-Balanced Routing (`src/lib/ai/routing.ts`)**:
   - Resolves target department (preferred → category default → custom `RoutingRule` keywords → AI recommendation), then picks the active department officer with the **fewest open complaints**.

---

## 5. 5-Minute Live Demo Script

Run `npm run dev` (after `npx prisma db push && npm run prisma:seed`) and open `http://localhost:3000`:

1. **Public Landing Page (`/`) & Tracker (`/track`) — 1 min**:
   - Point out live database counts (`Total registered dockets`, `Resolved cases`, `Active municipal departments`, `Duplicate-flagged reports`) and the featured docket card.
   - Enter `GRV-2026-10045` in *"Check an existing docket"* to show `/track?ref=GRV-2026-10045` (public timeline only; internal staff notes and fraud scores are hidden).
2. **Citizen Portal (`/login` → `/citizen/submit`) — 1.5 min**:
   - On `/login`, click the **Citizen (`citizen@grievance.gov.in` / `Citizen@123`)** quick-fill button and sign in.
   - Open **File grievance** (`/citizen/submit`), walk through the 4 steps (Details → Photo Upload → Leaflet Map Pin → Review & Submit), and show the instant AI routing summary + generated `GRV-YYYY-XXXXXX` reference number.
3. **Officer Workspace (`/officer`) — 1.5 min**:
   - Log out and sign in with **Officer (PWD)** (`officer.pwd@grievance.gov.in` / `Officer@123`), or inspect the Water Supply duplicate/fraud seeded cases (`officer.water@grievance.gov.in` / `Officer@123`).
   - Open a complaint (`/officer/complaints/[id]`) to show what citizens *cannot* see: **Classification & Confidence**, **Advisory Fraud Risk Meter**, **Linked Duplicate Candidates**, **Leaflet Map**, and the **Officer Action Console** (post an internal note vs. public resolution).
4. **Administrator Console (`/admin`) — 1 min**:
   - Sign in as **Admin** (`admin@grievance.gov.in` / `Admin@123`).
   - Show system-wide KPIs, department load bars, `/admin/routing` (keyword rules), and `/admin/audit` (immutable `AuditLog` trail).

---

## 6. Top 12 Viva Questions & Short Answers

1. **Why did you use Next.js App Router instead of standard React + separate Express backend?**
   App Router unifies Server Components, nested RBAC layouts, and REST API Route Handlers in one TypeScript codebase, eliminating CORS issues and letting Server Components query PostgreSQL directly without extra API roundtrips.
2. **What is the difference between a Server Component and a Client Component in your project?**
   Server Components (like `src/app/citizen/page.tsx`) run only on the server, fetch Prisma data directly, and ship zero component JS to the client. Client Components (marked `'use client'`, like `SubmitGrievanceWizard.tsx` or `LoginForm`) run in the browser for state, forms, and map interactions.
3. **How are routes protected against unauthorized roles?**
   Two layers: Server Layouts (`src/app/citizen/layout.tsx`, `officer/layout.tsx`, `admin/layout.tsx`) verify the JWT cookie via `getSessionUser()` and redirect unauthorized roles on the server; API Route Handlers (`POST /api/complaints`, `PATCH /api/complaints/[id]/status`) also re-verify the session and role before writing to PostgreSQL.
4. **Why are fraud scores hidden from citizens?**
   To prevent bad actors from reverse-engineering thresholds (`POST /api/complaints` and `/track` never return `fraudRiskScore`, `fraudRiskLevel`, or `isInternal: true` history entries).
5. **How do you store passwords and sessions securely?**
   Passwords are hashed with `bcryptjs` (`SALT_ROUNDS = 10` in `src/lib/auth/password.ts`). Sessions use HS256-signed JWTs stored in `httpOnly`, `SameSite=Lax` cookies (`src/lib/auth/session.ts`), preventing XSS JavaScript access.
6. **How do you prevent fake file uploads (e.g., an `.exe` renamed to `.jpg`)?**
   `POST /api/upload` reads the actual binary file header **magic bytes** (`FF D8 FF` for JPEG, `89 50 4E 47` for PNG, `RIFF....WEBP` for WebP), derives the extension server-side, and computes a full-buffer SHA-256 hash.
7. **Why did you wrap Leaflet in `next/dynamic` with `ssr: false`?**
   Leaflet accesses `window` on import. `ssr: false` tells Next.js to skip server-rendering the map component and load it only on the client.
8. **How does duplicate detection avoid comparing every complaint in a huge database?**
   `src/lib/ai/duplicate-detection.ts` filters to active complaints from the last 60 days inside a latitude/longitude bounding box (plus matching image hashes or category) before computing exact Haversine distance and cosine text similarity.
9. **Does your system automatically delete or reject high-fraud complaints?**
   No. By design, the fraud risk score (`0–100`) is strictly advisory to assist human officers during verification. No complaint is auto-rejected.
10. **How do you ensure complaint status updates and history stay consistent?**
    `PATCH /api/complaints/[id]/status` wraps both `prisma.complaint.update` and `prisma.complaintStatusHistory.create` inside `prisma.$transaction`, so either both succeed or neither is saved.
11. **What happens if there is no Gemini API key during the demo?**
    `getAIProvider()` in `src/lib/ai/provider.ts` defaults to `MockAIProvider` (and also falls back to it if Gemini errors), which runs the deterministic rule engine in `src/lib/ai/classification.ts` with zero external cost or latency.
12. **How did you verify that your algorithms and auth work?**
    With the automated Vitest suite in `tests/` (`ai-classification.test.ts`, `duplicate-detection.test.ts`, `fraud-risk.test.ts`, and `auth-roles.test.ts`).
