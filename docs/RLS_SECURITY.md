# Row Level Security (RLS) — JobMate AI

RLS is enabled on all Phase 3 tables (`profiles`, `user_preferences`, `user_consents`):
- **Profiles:** `SELECT`, `INSERT`, `UPDATE` restricted to `auth.uid() = id`.
- **User Preferences:** `SELECT`, `INSERT`, `UPDATE` restricted to `auth.uid() = user_id`.
- **User Consents:** `SELECT`, `INSERT` restricted to `auth.uid() = user_id`.

Cross-user reads/writes and unauthenticated access are denied at the PostgreSQL layer.
