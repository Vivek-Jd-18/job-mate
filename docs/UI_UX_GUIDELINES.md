# UI/UX Guidelines — JobMate AI

## 1. Visual & Usability Principles
- **Clarity over Decoration:** Clean SaaS-inspired mobile UI (referencing Linear, Notion, Stripe) with generous whitespace and zero unnecessary gradients or glassmorphism.
- **Progressive Disclosure:** Break long forms (onboarding, profile) into focused steps; never dump all fields on one screen.
- **Human-in-the-Loop Trust:** Every AI-generated email, cover letter, or application action must clearly show a preview and require an explicit **Approve & Send** action.
- **Explainable Intelligence:** Match scores always show factor breakdowns and missing skills, with a clear note that compatibility ≠ hiring probability.

## 2. Responsive & Platform Behavior (Android & iOS)
- **Safe Areas:** Use `react-native-safe-area-context` on all screens.
- **Keyboard Handling:** `KeyboardAvoidingView` (`padding` on iOS, `height` on Android) + scroll-to-focused-input on all forms.
- **Screen Sizes:** Support small phones (360px width), standard phones (390px), and large phones (430px+) using flexible layouts (`flex: 1`, `maxWidth` containers) rather than fixed pixel widths.
- **Platform Conventions:** Native-feeling back navigation, iOS swipe-back, Android hardware back support, and native date/file pickers.

## 3. Accessibility (WCAG 2.2 AA Target)
- Minimum `4.5:1` contrast for normal text and `3:1` for large text/icons.
- `accessibilityLabel`, `accessibilityRole`, and `accessibilityHint` on all interactive elements.
- Never rely on color alone for status (pair color with icons + text labels).
- Respect `useReducedMotion` (disable non-essential Reanimated transitions) and system font scaling.

## 4. Micro-Interactions & Performance
- Subtle scale/opacity feedback (`0.97` scale) on primary buttons and cards.
- Skeleton loaders for async lists; staged progress indicators (without fake percentages) for AI resume parsing.
- Keep animations on the UI thread via `react-native-reanimated` where needed; avoid heavy blur/shadow layers.
