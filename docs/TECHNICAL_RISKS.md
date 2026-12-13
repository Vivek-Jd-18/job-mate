# Technical Risks & Dependencies — JobMate AI

| # | Risk | Prob. | Impact | Severity | Mitigation & Fallback |
|---|---|---|---|---|---|
| 1 | **Limited job platform APIs** (LinkedIn/Naukri/Indeed restricted) | High | High | **Critical** | Use authorized aggregators (Adzuna/JSearch) + direct employer/ATS feeds; never scrape. |
| 2 | **Cost of licensed job feeds** | Medium | High | **High** | Start with freemium aggregator tiers & employer-submitted jobs. |
| 3 | **AI API usage costs** | Medium | High | **High** | Tiered models (fast/cheap for parsing), per-user rate limits, JD caching. |
| 4 | **Resume extraction inaccuracies** | High | Medium | **High** | Mandatory candidate review/confirmation UI before saving to profile. |
| 5 | **Scanned PDF processing (OCR)** | Medium | Medium | **Medium** | Server-side OCR fallback; warn user if image-only PDF has low confidence. |
| 6 | **AI hallucinations** | Medium | High | **High** | Strict grounding prompts + human-in-the-loop approval before sending. |
| 7 | **Job listing duplication & expiry** | High | Medium | **Medium** | `dedupe_hash` unique constraint + scheduled `expires_at` cleanup. |
| 8 | **Google/Microsoft OAuth verification** | High | High | **High** | Start verification early (Phase 10); fallback to `mailto:` / copy-paste draft. |
| 9 | **Push notification reliability** | Low | Medium | **Medium** | Backend cron + Expo Push Service + in-app notification center. |
| 10 | **Local disk space (21 GiB free)** | High | Medium | **Medium** | Use Expo Go + EAS cloud builds; avoid installing Xcode/Android Studio locally. |
| 11 | **App Store / Play Store review** | Medium | High | **High** | Clear privacy policy, account deletion, and explicit user-consent flows. |
