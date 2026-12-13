# Architecture Decisions (ADR Log) — JobMate AI

## ADR-001: React Native + Expo (Managed Workflow) + TypeScript
- **Decision:** Use React Native with Expo (Managed Workflow), Expo Router, and TypeScript.
- **Reason:** Enables single-codebase iOS & Android development, fast iteration via Expo Go, and cloud builds via EAS without requiring local Xcode/Android Studio (critical given 21 GiB free disk space).
- **Alternatives Considered:** Flutter, bare React Native CLI, native Swift/Kotlin.
- **Advantages:** Fast development, strong TypeScript ecosystem, OTA updates, easy push notifications.
- **Disadvantages:** Occasional native module constraints (mitigated by Expo Dev Client / EAS Build).
- **Future Migration:** Can eject to bare workflow or use Expo Prebuild if custom native code is ever required.

## ADR-002: Supabase as Primary Backend
- **Decision:** Use Supabase (PostgreSQL, Auth, Storage, Edge Functions, RLS) instead of a custom Node.js/Express backend.
- **Reason:** Eliminates boilerplate for auth, file storage, and database security; beginner-friendly and cost-effective for MVP/early launch.
- **Alternatives Considered:** Custom Node.js + PostgreSQL, Firebase, AWS Amplify.
- **Advantages:** Relational SQL power, built-in RLS, integrated auth & storage, generous free tier.
- **Disadvantages:** Edge Function execution time/memory limits for heavy CPU tasks.
- **Future Migration:** Standard PostgreSQL makes migrating to a dedicated Node.js/Python worker service straightforward when needed.

## ADR-003: Provider-Independent Server-Side AI Gateway
- **Decision:** Abstract all AI calls behind server-side Edge Functions with a unified interface.
- **Reason:** Prevents exposing API keys in the mobile app, enables swapping/mixing models (e.g., fast/cheap models for parsing, stronger models for mock interviews), and centralizes cost/safety controls.
- **Alternatives Considered:** Direct client-side API calls, single-vendor SDK lock-in.
- **Advantages:** Security, cost optimization, zero mobile app rewrites when changing AI providers.
- **Disadvantages:** Slight extra network hop through Edge Functions.

## ADR-004: Hybrid Deterministic + Semantic Job Matching
- **Decision:** Combine deterministic rule checks (location, experience, mandatory skills) with weighted scoring and optional semantic similarity.
- **Reason:** Pure LLM scoring is expensive, slow, and non-deterministic. Candidates need explainable breakdowns.
- **Advantages:** Fast, cheap, transparent, and auditable.

## ADR-005: Separate React + Vite Admin Dashboard
- **Decision:** Build the admin dashboard as a separate React + Vite + TypeScript web app communicating with protected Admin Edge Functions.
- **Reason:** Keeps admin bundle/logic out of the mobile app and enforces strict RBAC without exposing service-role keys.
