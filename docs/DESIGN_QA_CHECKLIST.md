# Design QA Checklist — JobMate AI

- **Visual Quality:** Consistent `#4F46E5` / `#0D9488` palette, `Inter` typography scale, 12px card radius, balanced whitespace.
- **Usability:** 5-tab navigation, progressive disclosure in onboarding/profile, explicit **Approve & Send** gate on all external communications.
- **Accessibility:** WCAG 2.2 AA contrast (4.5:1 text), `44x44pt`+ touch targets, color-independent status badges, `useReducedMotion` support.
- **Responsiveness:** Tested across 360px, 390px, and 430px+ widths with `SafeAreaView` and `KeyboardAvoidingView`.
- **Feasibility:** All components implementable with standard React Native + Expo + Reanimated without heavy custom native modules.
