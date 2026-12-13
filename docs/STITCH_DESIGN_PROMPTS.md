# Google Stitch Design Prompts — JobMate AI

> **Note:** These are copy-ready prompts for Google Stitch. No designs have been generated or exported yet.

## 1. Master Design System Prompt (Prepend to Every Group)
> Design mobile app screens (390x844 iOS & Android) for **JobMate AI**, an AI-powered job search and application assistant. Use a clean, modern SaaS aesthetic inspired by Linear, Notion, and Stripe.
> **Colors:** Primary Deep Indigo `#4F46E5`, Secondary Teal `#0D9488`, Background `#F8FAFC`, Surface `#FFFFFF`, Text Primary `#0F172A`, Text Secondary `#475569`, Border `#E2E8F0`.
> **Typography:** Inter sans-serif, clear hierarchy (24px bold titles, 15px body, 12px captions).
> **Components:** 12px card radius with 1px `#E2E8F0` border (no heavy shadows), 8px button/input radius, 48px input height, 16px screen margins, 5-tab bottom bar (Home, Discover, Applications, AI Assistant, Profile). Avoid excessive gradients or glassmorphism.

---

## 2. Screen-Group Prompts (Groups 1–9)

### Group 1: Splash, Auth & Onboarding (`A1–A6`, `B1–B6`)
- **Prompt:** Using the JobMate AI Master Design System, create: (1) Welcome screen with "Forward Spark" logo, value proposition, primary "Get Started" and secondary "Sign In" buttons; (2) Login & Registration screens with email, password, Google/Apple buttons; (3) 4-step Onboarding flow (Basic Info, Career Preferences, Experience Level, Resume Upload Intro) with a top progress bar and "Skip for now" option.

### Group 2: Home & Job Discovery (`C1`, `D1–D6`)
- **Prompt:** Using the Master Design System, create: (1) Home Dashboard with personalized greeting, profile completion ring, 2 recommended Job Cards with Teal match-score badges, application summary pills, and quick actions; (2) Job Discovery & Search Results with search bar, filter chips, and Job Cards; (3) Job Details screen with sticky "Prepare Application" CTA and "View Match Breakdown" link; (4) AI Match Explanation sheet showing matching skills, missing skills, and a note that compatibility ≠ hiring probability.

### Group 3: Candidate Profile (`E1–E10`)
- **Prompt:** Using the Master Design System, create: (1) Profile Overview with avatar, headline, completion bar, and modular section cards (Education, Experience, Skills, Projects, Certifications, Preferences); (2) Reusable Add/Edit Work Experience form with clean 48px inputs and date pickers.

### Group 4: Resume Management & Builder (`F1–F8`)
- **Prompt:** Using the Master Design System, create: (1) Resume Library with primary resume badge and "Upload" / "Create New" CTAs; (2) AI Processing screen with staged checklist (Uploading, Extracting, Analyzing, Ready); (3) Extraction Review screen highlighting AI-extracted fields for candidate confirmation; (4) ATS Template Picker & Resume Preview.

### Group 5: AI Application Assistant (`G1–G5`)
- **Prompt:** Using the Master Design System, create: (1) Application Prep Overview; (2) Email & Cover Letter Generator with editable text area and tone chips; (3) **Application Review & Approval** screen showing selected job, attached resume, email preview, and a prominent **"Approve & Send"** button.

### Group 6: Application Tracker (`H1–H6`)
- **Prompt:** Using the Master Design System, create: (1) Application Tracker Dashboard with status summary cards (In Progress, Interviews, Offers); (2) Application Details & vertical Timeline distinguishing "Candidate Reported" vs "Externally Confirmed" statuses; (3) Interview Scheduling card.

### Group 7: AI Career Assistant (`I1–I5`)
- **Prompt:** Using the Master Design System, create: (1) AI Assistant Home with suggested career prompts; (2) Conversational AI Chat with clean message bubbles and follow-up chips; (3) Skill-Gap Analysis screen showing existing vs. missing skills.

### Group 8: Interview Preparation (`J1–J6`)
- **Prompt:** Using the Master Design System, create: (1) Interview Prep Home & Question Categories (HR, Technical, Behavioral); (2) Mock Interview chat interface; (3) Interview Feedback card showing Strengths and Improvement Areas.

### Group 9: Notifications & Settings (`K1–K2`, `L1–L9`)
- **Prompt:** Using the Master Design System, create: (1) Notification Center grouped by Today/Earlier; (2) Settings Overview with Connected Accounts (Gmail/Outlook OAuth status), Notification Preferences toggles, Data Export, and Delete Account confirmation modal.

---

## 3. Design Review Checklist (Per Group)
- [ ] Matches Master Design System colors (`#4F46E5`, `#0D9488`, `#F8FAFC`) and 12px card radius.
- [ ] Bottom tab bar consistent across all top-level screens.
- [ ] Touch targets ≥ 44pt; readable typography (≥ 14px body).
- [ ] Includes loading, empty, and error states where applicable.
