# Technical Architecture — JobMate AI

## 1. High-Level System Architecture

JobMate AI uses a **modular, serverless-first architecture** centered on **React Native (Expo)** for mobile, **Supabase** for backend/database/auth/storage/edge functions, a **provider-independent AI service layer**, and a separate **React + Vite Admin Dashboard**.

```mermaid
flowchart TB
    subgraph Clients
        Mobile["Mobile App (React Native + Expo + TS)"]
        Admin["Admin Dashboard (React + Vite + TS)"]
    end

    subgraph Supabase["Supabase Platform"]
        Auth["Supabase Auth (JWT + OAuth)"]
        PG["PostgreSQL + RLS"]
        Storage["Supabase Storage (Private Buckets)"]
        Edge["Supabase Edge Functions"]
        Cron["pg_cron / Scheduled Triggers"]
    end

    subgraph External["External Services"]
        AI["AI Providers (LLM Gateway)"]
        Gmail["Gmail API (OAuth)"]
        MS["Microsoft Graph (OAuth)"]
        Jobs["Authorized Job APIs / Feeds"]
        Push["Expo Push Service"]
        OCR["OCR / Doc Extraction"]
    end

    Mobile -->|HTTPS + JWT| Auth
    Mobile -->|HTTPS + JWT| PG
    Mobile -->|Signed URLs| Storage
    Mobile -->|HTTPS + JWT| Edge
    Admin -->|HTTPS + Admin JWT| Edge

    Edge --> PG
    Edge --> Storage
    Edge --> AI
    Edge --> Gmail
    Edge --> MS
    Edge --> OCR
    Edge --> Push
    Cron --> Edge
    Jobs --> Edge
```

---

## 2. Mobile Application Architecture
- **Framework:** React Native + Expo (Managed Workflow) + TypeScript.
- **Navigation:** Expo Router (file-based routing with `(auth)`, `(onboarding)`, `(tabs)`).
- **State Management:** TanStack Query (server state, caching, offline-friendly retries) + lightweight Zustand/Context for UI/session state.
- **Forms & Validation:** React Hook Form + Zod (shared schemas with backend where possible).
- **Animations:** React Native Reanimated (respecting `useReducedMotion`).
- **Secure Storage:** `expo-secure-store` for session tokens.

```mermaid
flowchart LR
    UI["Screens (Expo Router)"] --> Features["Feature Modules"]
    Features --> Hooks["TanStack Query Hooks"]
    Hooks --> Services["API / Supabase Client"]
    Features --> Validation["Zod Schemas"]
    Services --> SecureStore["expo-secure-store"]
```

---

## 3. Backend Architecture (Supabase)
- **PostgreSQL + RLS:** Primary relational data store; Row Level Security enforces per-user data isolation.
- **Supabase Auth:** Handles email/password, Google, Apple Sign-In, JWT issuance, and password recovery.
- **Supabase Storage:** Private `resumes` bucket; accessed only via short-lived signed URLs.
- **Supabase Edge Functions (Deno/TypeScript):** Hosts all sensitive business logic:
  - AI orchestration & prompt execution
  - Resume parsing & OCR coordination
  - OAuth token exchange, refresh, and email sending
  - Job ingestion & deduplication
  - Push notification dispatch
- **When to add a dedicated Node.js backend:** Only if long-running (>150s) heavy PDF/OCR jobs, complex WebSocket streams, or high-volume job-ingestion workers exceed Edge Function limits.

---

## 4. Authentication Flow

```mermaid
sequenceDiagram
    participant U as Candidate
    participant App as Mobile App
    participant Auth as Supabase Auth
    participant DB as PostgreSQL (RLS)

    U->>App: Sign Up / Sign In (Email, Google, Apple)
    App->>Auth: Authenticate
    Auth-->>App: Access JWT + Refresh Token
    App->>App: Store tokens in expo-secure-store
    App->>DB: Query profile with JWT
    DB-->>App: Return rows where auth.uid() = user_id
```

---

## 5. Resume Parsing Flow

```mermaid
sequenceDiagram
    participant U as Candidate
    participant App as Mobile App
    participant Storage as Supabase Storage
    participant Edge as Edge Function
    participant AI as AI Parsing Service
    participant DB as PostgreSQL

    U->>App: Select PDF/DOCX
    App->>Storage: Upload to private bucket
    App->>Edge: Trigger parse_resume(resume_id)
    Edge->>DB: Create resume_parsing_job (pending)
    Edge->>Storage: Fetch file
    Edge->>Edge: Extract text / OCR if scanned
    Edge->>AI: Structured extraction (JSON schema)
    AI-->>Edge: Extracted fields + confidence
    Edge->>DB: Save resume_extraction_results
    Edge-->>App: Parsing complete
    U->>App: Review & confirm extracted data
    App->>DB: Save to verified candidate_profile
```

---

## 6. Job Ingestion Flow

```mermaid
flowchart LR
    Sources["Authorized APIs / Licensed Feeds / Employer Portal"] --> Ingest["Ingestion Edge Function"]
    Ingest --> Normalize["Normalize Schema"]
    Normalize --> Dedupe["Deduplicate (source_id + hash)"]
    Dedupe --> DB["PostgreSQL (jobs)"]
    Cron["Scheduled Expiry Check"] --> DB
```

---

## 7. AI Job Matching Flow

```mermaid
flowchart LR
    Profile["Verified Candidate Profile"] --> Rules["Deterministic Rules (Mandatory Checks)"]
    Job["Normalized Job"] --> Rules
    Rules --> Score["Weighted Factor Scoring (Skills, Exp, Loc, Salary)"]
    Score --> Semantic["Optional Semantic Similarity"]
    Semantic --> Explain["Explainable Match + Missing Skills"]
    Explain --> DB["job_matches & job_match_factors"]
```

---

## 8. Application Approval & Submission Flow

```mermaid
sequenceDiagram
    participant U as Candidate
    participant App as Mobile App
    participant Edge as Edge Function
    participant Mail as Gmail / Outlook API
    participant DB as PostgreSQL

    U->>App: Request AI Email / Cover Letter
    App->>Edge: Generate draft
    Edge-->>App: Draft content
    U->>App: Review, edit & tap "Approve & Send"
    App->>Edge: send_approved_email(application_id, approval_flag=true)
    Edge->>DB: Verify user_consent & fetch OAuth token
    Edge->>Mail: Send email with resume attachment
    Mail-->>Edge: Message ID / Confirmation
    Edge->>DB: Record application_event (sent)
```

---

## 9. Email OAuth Integration

```mermaid
sequenceDiagram
    participant App as Mobile App
    participant Edge as Edge Function
    participant OAuth as Google / Microsoft OAuth
    participant DB as PostgreSQL (Encrypted)

    App->>OAuth: Open AuthSession (least-privilege scopes)
    OAuth-->>App: Authorization Code
    App->>Edge: Exchange code for tokens
    Edge->>OAuth: Token endpoint (client_secret on server)
    OAuth-->>Edge: Access + Refresh Tokens
    Edge->>DB: Store encrypted tokens in connected_accounts
    Edge-->>App: Connection status (no tokens returned)
```

---

## 10. Notification Architecture

```mermaid
flowchart LR
    Events["DB Events / Cron Reminders"] --> Edge["Notification Edge Function"]
    Edge --> Prefs["Check notification_preferences"]
    Prefs --> Expo["Expo Push Service"]
    Expo --> Device["Candidate iOS / Android Device"]
    Edge --> History["Log to notification_history"]
```

---

## 11. Admin Architecture

```mermaid
flowchart LR
    Admin["Admin Web App (React + Vite + TS)"] -->|Admin JWT| Edge["Admin Edge Functions"]
    Edge -->|RBAC Check + Audit Log| PG["PostgreSQL (Service Role)"]
```
