# Component Library — JobMate AI

All components consume tokens from `DESIGN_SYSTEM.md` and support Light/Dark themes.

## 1. Basic Components
- **Button (`Primary`, `Secondary`, `Text`, `Icon`):** Height `48px` (large) / `40px` (medium), `8px` radius, `0.97` press scale, built-in `ActivityIndicator` loading state, `0.5` opacity when disabled.
- **Input (`Text`, `Password`, `Search`, `Dropdown`, `DatePicker`):** Height `48px`, `8px` radius, `1px` `border` (turns `primary` on focus, `error` on validation failure), helper/error text below.
- **Chip / Badge (`FilterChip`, `StatusBadge`):** `full` radius, `12px` caption text, paired icon + text for accessibility.
- **ProgressIndicator:** Linear bar (profile completion) and staged stepper (AI resume parsing).

## 2. Layout Components
- **ScreenContainer:** SafeAreaView + `background` token + optional `KeyboardAvoidingView`.
- **Card:** `surface` background, `12px` radius, `16px` padding, `1px` `border`.
- **BottomSheet / Modal:** `surfaceElevated` background, `16px` top radius, drag handle.
- **EmptyState & LoadingSkeleton:** Centered icon/illustration, concise message, primary CTA; animated shimmer skeleton for lists.

## 3. Domain Components
- **JobCard:** Company logo (`40x40`), job title, company + location, work-mode/salary chips, `MatchScoreBadge` (Teal/Indigo), bookmark toggle.
- **ResumeCard & ParsingStatus:** File icon, version badge, primary indicator, last-modified date, staged progress indicator.
- **ApplicationCard & TimelineItem:** Status badge (`candidate_reported` vs `externally_confirmed`), vertical timeline connector, interview/follow-up badges.
- **AIComponents (`ChatBubble`, `AIResponseCard`, `MatchExplanation`):** Distinct AI surface tint, copy/edit/approve actions, disclaimer footer where applicable.
