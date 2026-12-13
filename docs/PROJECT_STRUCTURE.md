# Project Structure — JobMate AI

Since the current workspace (`/Users/vivekdhage/Documents/personal-projects/job-mate`) is empty, we will initialize a clean monorepo structure in **Phase 2**.

## Proposed Monorepo Layout

```text
job-mate/
├── mobile/                  # React Native + Expo + TypeScript mobile app
│   ├── app/                 # Expo Router file-based routes
│   │   ├── (auth)/          # Login, register, forgot password
│   │   ├── (onboarding)/    # Initial setup & resume upload entry
│   │   ├── (tabs)/          # Main bottom tabs (Home, Discover, Applications, Assistant, Profile)
│   │   ├── jobs/            # Job details & match breakdown
│   │   ├── resume/          # Resume library, parser review, builder
│   │   ├── applications/    # Application detail, timeline, interviews
│   │   ├── assistant/       # AI chat & interview prep
│   │   └── _layout.tsx      # Root layout & auth gate
│   ├── src/
│   │   ├── components/      # Reusable UI primitives (Button, Card, Input)
│   │   ├── features/        # Feature-specific UI & hooks
│   │   ├── hooks/           # Shared React/TanStack Query hooks
│   │   ├── services/        # Supabase client & API wrappers
│   │   ├── stores/          # Lightweight UI/session state
│   │   ├── theme/           # Design tokens (colors, typography, spacing)
│   │   ├── types/           # Mobile-specific TypeScript types
│   │   ├── utils/           # Pure helper functions
│   │   └── constants/       # App constants
│   ├── assets/              # Icons, splash, fonts
│   ├── app.json
│   ├── tsconfig.json
│   └── package.json
├── admin/                   # Future React + Vite + TypeScript admin dashboard
│   ├── src/
│   │   ├── components/
│   │   ├── features/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── types/
│   │   └── utils/
│   └── package.json
├── supabase/                # Backend: DB migrations, Edge Functions, seeds
│   ├── migrations/
│   ├── functions/           # Deno Edge Functions (ai-gateway, resume-parse, oauth, jobs)
│   ├── seed/
│   └── config.toml
├── packages/
│   └── shared/              # Shared TypeScript types & Zod validation schemas
├── docs/                    # Phase 0+ architecture & planning documentation
├── .gitignore
├── README.md
└── package.json             # Workspace root (npm workspaces)
```

## Directory Responsibilities & Boundaries
- **`mobile/`**: Contains only mobile UI, client state, and API calls. **Must never** contain AI API keys, OAuth client secrets, or Supabase service-role keys.
- **`admin/`**: Separate web app for internal operations. **Must never** contain service-role keys; authenticates via Admin JWTs to Admin Edge Functions.
- **`supabase/functions/`**: All privileged server-side logic (AI calls, OAuth token exchange, email sending, job ingestion).
- **`packages/shared/`**: Pure TypeScript interfaces and Zod schemas shared across `mobile/`, `admin/`, and `supabase/functions/`. No platform-specific UI code.
