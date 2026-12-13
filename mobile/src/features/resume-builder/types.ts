export type ResumeTemplateId = 'minimal-ats' | 'professional-classic' | 'modern-clean';

export interface ResumeBuilderData {
  contact: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    headline: string;
  };
  summary: string;
  experience: Array<{
    jobTitle: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  education: Array<{
    degree: string;
    institution: string;
    startDate: string;
    endDate: string;
  }>;
  skills: string[];
  projects: Array<{ name: string; description: string }>;
  certifications: Array<{ name: string; issuer: string }>;
  languages: string[];
}

export interface CandidateResumeRecord {
  id: string;
  user_id: string;
  resume_name: string;
  template_id: ResumeTemplateId;
  resume_type: string;
  resume_data: ResumeBuilderData;
  section_order: string[];
  visibility_settings: Record<string, boolean>;
  version: number;
  is_primary: boolean;
  created_at: string;
  updated_at: string;
}
