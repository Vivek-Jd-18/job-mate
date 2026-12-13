# AI Architecture — JobMate AI

## 1. Provider-Independent AI Service Layer
All AI logic lives in `supabase/functions/ai-gateway/` behind a unified `AIProvider` interface (`generateText`, `generateStructuredJSON`). The mobile app never calls AI providers directly and never holds API keys.

### Modular AI Services
1. `ResumeParsingService`: Extracts structured JSON (education, experience, skills) with confidence indicators.
2. `ResumeImprovementService`: Improves grammar, impact bullets, and summaries without inventing facts.
3. `JobAnalysisService`: Extracts key requirements, skills, and seniority from job descriptions.
4. `JobMatchingAssistant`: Generates human-readable explanations for deterministic + semantic match scores.
5. `CoverLetterService` & `EmailGenerationService`: Drafts tailored application materials.
6. `RecruiterMessageService`: Drafts concise WhatsApp/LinkedIn messages.
7. `InterviewPreparationService` & `CareerAssistantService`: Mock interviews, feedback, and skill-gap guidance.

## 2. Model Tiering Strategy
- **Fast / Low-Cost Tier** (e.g., Gemini Flash / GPT-4o-mini): Resume parsing, JD extraction, grammar polish, short recruiter messages.
- **Reasoning / High-Quality Tier** (e.g., Gemini Pro / Claude Sonnet): Mock interviews, complex career guidance, tailored cover letters.
- *Pricing & exact model selection will be finalized in Phase 2/5 using current official provider docs.*

## 3. AI Safety & Grounding Rules
- **Zero Fabrication:** System prompts strictly forbid inventing companies, degrees, certifications, or metrics.
- **Human-in-the-Loop:** Extracted resume data requires candidate confirmation; AI-drafted emails/messages require explicit approval before sending.
- **Cost Controls:** Per-user daily/monthly rate limits, prompt caching for repeated JD analysis, token logging in `ai_generations`.
