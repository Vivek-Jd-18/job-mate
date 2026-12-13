# Design System — JobMate AI

## 1. Brand Identity & Logo Direction
- **Brand Personality:** Trustworthy, intelligent, calm, modern, and empowering.
- **Logo Concepts:**
  1. **Concept A (Recommended): "Forward Spark"** — A clean geometric monogram combining a stylized `J` / briefcase corner with an upward-right spark/arrow, symbolizing career advancement and AI intelligence. Works cleanly at 16px–1024px.
  2. **Concept B: "Compass Node"** — A minimalist compass needle integrated into a rounded square, representing job discovery and guidance.
  3. **Concept C: "Monogram JM"** — Interlocking `J` and `M` with a subtle accent dot.

---

## 2. Color Palette & Semantic Tokens

| Token | Light Theme | Dark Theme | Usage |
|---|---|---|---|
| `primary` | `#4F46E5` (Indigo 600) | `#6366F1` (Indigo 500) | Primary CTAs, active tabs, key highlights |
| `primaryPressed` | `#4338CA` | `#4F46E5` | Pressed state |
| `secondary` | `#0D9488` (Teal 600) | `#14B8A6` (Teal 500) | Match badges, growth indicators |
| `background` | `#F8FAFC` (Slate 50) | `#0F172A` (Slate 900) | Screen background |
| `surface` | `#FFFFFF` | `#1E293B` (Slate 800) | Cards, sheets, inputs |
| `surfaceElevated` | `#FFFFFF` | `#334155` (Slate 700) | Modals, dropdowns |
| `textPrimary` | `#0F172A` (Slate 900) | `#F8FAFC` (Slate 50) | Headings, primary copy |
| `textSecondary` | `#475569` (Slate 600) | `#94A3B8` (Slate 400) | Subtitles, metadata |
| `textDisabled` | `#94A3B8` | `#64748B` | Disabled labels |
| `border` | `#E2E8F0` (Slate 200) | `#334155` (Slate 700) | Card & input borders |
| `success` | `#16A34A` | `#22C55E` | Verified, approved, offer |
| `warning` | `#D97706` | `#F59E0B` | Pending review, expiring soon |
| `error` | `#DC2626` | `#EF4444` | Validation errors, rejected |
| `info` | `#2563EB` | `#3B82F6` | Informational banners |

---

## 3. Typography Scale
- **Font Family:** `Inter` (loaded via `expo-font`) with system fallback (`SF Pro` on iOS, `Roboto` on Android).
- **Scale:**
  - `display`: 28px / 34px line-height / Bold (700) / `-0.5` tracking
  - `pageTitle`: 24px / 30px / Bold (700) / `-0.3`
  - `sectionTitle`: 18px / 24px / SemiBold (600)
  - `cardTitle`: 16px / 22px / SemiBold (600)
  - `body`: 15px / 22px / Regular (400)
  - `bodySecondary`: 14px / 20px / Regular (400)
  - `caption`: 12px / 16px / Medium (500)
  - `button`: 15px / 20px / SemiBold (600)
  - `numeric`: `tabular-nums` for match scores, salaries, and counts.

---

## 4. Spacing, Radius & Elevation
- **Spacing Scale (4px base):** `xs: 4`, `sm: 8`, `md: 12`, `lg: 16`, `xl: 24`, `2xl: 32`.
- **Screen Horizontal Margin:** `16px` (`lg`).
- **Card Padding:** `16px` (`lg`).
- **Border Radius:** `sm: 8px` (inputs, chips, buttons), `md: 12px` (cards), `lg: 16px` (bottom sheets/modals), `full: 9999px` (pills, avatars).
- **Elevation:** Subtle 1px border (`border` token) + minimal shadow in light mode (`shadowOpacity: 0.05, shadowRadius: 8`); border-only in dark mode.
- **Touch Targets:** Minimum `44x44pt` (iOS) / `48x48dp` (Android).
