# User Flows — JobMate AI

## 1. Registration & Onboarding
```mermaid
flowchart LR
    A1["Splash (A1)"] --> A2["Welcome (A2)"]
    A2 --> A3["Register (A3)"]
    A3 --> A6["Verify Email (A6)"]
    A6 --> B1["Onboarding Intro (B1)"]
    B1 --> B2["Basic Info (B2)"]
    B2 --> B3["Preferences (B3)"]
    B3 --> B4["Experience (B4)"]
    B4 --> B5["Resume Intro (B5)"]
    B5 -->|Upload| F2["Upload Resume (F2)"]
    B5 -->|Skip| B6["Done (B6)"]
    B6 --> C1["Home Dashboard (C1)"]
```

## 2. Resume Upload & AI Parsing
```mermaid
flowchart LR
    F2["Upload (F2)"] --> F3["AI Processing Stages (F3)"]
    F3 -->|Success| F4["Extraction Review (F4)"]
    F3 -->|Error| Err["Retry / Manual Entry"]
    F4 -->|Confirm| E1["Verified Profile (E1)"]
```

## 3. Job Discovery & Explainable Matching
```mermaid
flowchart LR
    D1["Discover (D1)"] --> D2["Search Results (D2)"]
    D2 --> D4["Job Details (D4)"]
    D4 --> D5["AI Match Explanation (D5)"]
    D4 -->|Save| D6["Saved Jobs (D6)"]
    D4 -->|Apply| G1["App Prep (G1)"]
```

## 4. Application Preparation, Approval & Tracking
```mermaid
flowchart LR
    G1["Prep Overview (G1)"] --> G2["Email / Cover Letter / Msg (G2-G4)"]
    G2 --> G5["Application Review (G5)"]
    G5 -->|Explicit Approve| Send["Send via OAuth / Handoff"]
    Send --> H3["Application Details & Timeline (H3-H4)"]
```

## 5. Interview Preparation & Account Deletion
- **Interview Prep:** `J1` Prep Home → `J2` Select Role → `J3` Categories → `J4` Q&A or `J5` Mock Interview → `J6` Feedback.
- **Account Deletion:** `L1` Settings → `L7` Delete Account → Re-authenticate + Confirm → Cascade Delete → `A2` Welcome.
