export const MAX_RESUME_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export const SUPPORTED_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
] as const;

export interface ExtractedResumeData {
  schema_version: string;
  is_development_mock?: boolean;
  personal: {
    full_name: string | null;
    email: string | null;
    phone: string | null;
    city: string | null;
    headline: string | null;
  };
  summary: string | null;
  education: Array<{
    degree: string;
    institution: string;
    field_of_study?: string | null;
    start_year?: string | null;
    end_year?: string | null;
  }>;
  work_experience: Array<{
    job_title: string;
    company: string;
    start_date?: string | null;
    end_date?: string | null;
    responsibilities?: string | null;
  }>;
  skills: string[];
  projects: Array<{ name: string; description?: string | null }>;
  certifications: Array<{ name: string; issuer?: string | null }>;
  languages: string[];
}

export interface ResumeRecord {
  id: string;
  user_id: string;
  original_file_name: string;
  storage_path: string;
  file_type: 'pdf' | 'docx';
  file_size: number;
  status: 'uploaded' | 'queued' | 'processing' | 'completed' | 'failed' | 'deleted';
  is_primary: boolean;
  uploaded_at: string;
}

export function validateResumeFile(file: { name: string; size?: number; mimeType?: string }): string | null {
  const lower = file.name.toLowerCase();
  const isPdf = lower.endsWith('.pdf');
  const isDocx = lower.endsWith('.docx');
  if (!isPdf && !isDocx) {
    return 'Unsupported format. Please select a .pdf or .docx file.';
  }
  if (file.mimeType && !SUPPORTED_MIME_TYPES.includes(file.mimeType as (typeof SUPPORTED_MIME_TYPES)[number])) {
    return 'Invalid file MIME type. Only PDF and DOCX are supported.';
  }
  if (!file.size || file.size <= 0) {
    return 'The selected file is empty.';
  }
  if (file.size > MAX_RESUME_SIZE_BYTES) {
    return 'File is too large. Maximum supported size is 10 MB.';
  }
  return null;
}
