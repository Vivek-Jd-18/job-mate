# API Contracts — JobMate AI (Proposed)

All Edge Function endpoints require `Authorization: Bearer <supabase_jwt>` unless noted.

## 1. Standard Error Response
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable description",
    "details": {}
  }
}
```

## 2. Resume Parsing (`POST /functions/v1/resume-parse`)
**Request:**
```json
{
  "resume_id": "uuid",
  "storage_path": "user_id/resume_v1.pdf"
}
```
**Response (`202 Accepted`):**
```json
{
  "parsing_job_id": "uuid",
  "status": "processing"
}
```

## 3. AI Application Draft (`POST /functions/v1/ai-gateway`)
**Request:**
```json
{
  "type": "application_email",
  "job_id": "uuid",
  "resume_version_id": "uuid",
  "tone": "professional"
}
```
**Response (`200 OK`):**
```json
{
  "generation_id": "uuid",
  "subject": "Application for Frontend Engineer — Vivek Dhage",
  "body": "Dear Hiring Team...",
  "requires_candidate_approval": true
}
```

## 4. Send Approved Email (`POST /functions/v1/oauth-gmail/send`)
**Request:**
```json
{
  "application_id": "uuid",
  "connected_account_id": "uuid",
  "to": "hr@company.com",
  "subject": "Application for Frontend Engineer",
  "body": "Dear Hiring Team...",
  "resume_version_id": "uuid",
  "candidate_approved": true
}
```
**Response (`200 OK`):**
```json
{
  "status": "sent",
  "external_message_id": "gmail_msg_12345",
  "sent_at": "2026-12-13T16:00:00Z"
}
```
*(Rejects with `400` if `candidate_approved !== true`.)*
