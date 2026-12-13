# Mobile Navigation Architecture — JobMate AI

## 1. Bottom Tab Evaluation
The 5-tab structure (**Home, Discover, Applications, AI Assistant, Profile**) is optimal:
- Maps directly to the 5 core user jobs-to-be-done.
- Keeps tab labels short and scannable on 360px+ screens.
- Avoids burying AI Assistant or Applications inside nested menus.

## 2. Navigation Hierarchy (Expo Router)

```mermaid
flowchart TD
    Root["_layout.tsx (Auth Gate)"] -->|Unauthenticated| Auth["(auth) Stack"]
    Root -->|New User| Onboard["(onboarding) Stack"]
    Root -->|Authenticated| Tabs["(tabs) Bottom Tabs"]

    Auth --> A1["Splash / Welcome / Login / Register / Forgot / Verify"]
    Onboard --> B1["Intro -> Basic Info -> Preferences -> Experience -> Resume -> Done"]

    Tabs --> T1["Home"]
    Tabs --> T2["Discover"]
    Tabs --> T3["Applications"]
    Tabs --> T4["AI Assistant"]
    Tabs --> T5["Profile"]

    T2 --> D_Stack["Job Details -> Match Explanation / Saved Jobs"]
    T3 --> H_Stack["Application Details -> Timeline / Interviews / Add Manual"]
    T4 --> I_Stack["AI Chat / JD Analyzer / Skill Gap / Interview Prep"]
    T5 --> E_Stack["Profile Sections / Resume Library / Notifications / Settings"]
```

## 3. Modals, Bottom Sheets & Deep Links
- **Bottom Sheets:** Job Filters (`D3`), Quick Apply / Save, Resume Attachment Picker.
- **Full-Screen Modals:** Application Review & Approve (`G5`), Mock Interview (`J5`), Resume Preview (`F7`).
- **Deep Links:** `jobmate://jobs/:id`, `jobmate://applications/:id`, `jobmate://notifications` (for push notification routing).
- **Platform Behavior:** iOS uses swipe-from-left-edge back gesture; Android supports hardware back button with confirmation on unsaved forms.
