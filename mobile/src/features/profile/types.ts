export interface Education {
  id: string;
  user_id: string;
  degree: string;
  institution: string;
  field_of_study: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  grade: string | null;
  description: string | null;
}

export interface WorkExperience {
  id: string;
  user_id: string;
  job_title: string;
  company_name: string;
  employment_type: string;
  location: string | null;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  description: string | null;
  achievements: string | null;
}

export interface CandidateSkill {
  id: string;
  user_id: string;
  skill_name: string;
  category: 'technical' | 'professional';
  proficiency: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export interface Project {
  id: string;
  user_id: string;
  name: string;
  description: string;
  technologies: string[];
  project_url: string | null;
  github_url: string | null;
  start_date: string | null;
  end_date: string | null;
}

export interface Certification {
  id: string;
  user_id: string;
  name: string;
  issuing_organization: string;
  issue_date: string;
  expiry_date: string | null;
  credential_id: string | null;
  credential_url: string | null;
}

export interface Language {
  id: string;
  user_id: string;
  language_name: string;
  proficiency: 'basic' | 'conversational' | 'fluent' | 'native';
}

export interface CareerPreferences {
  id: string;
  user_id: string;
  desired_roles: string[];
  preferred_industries: string[];
  preferred_locations: string[];
  work_mode: 'remote' | 'hybrid' | 'onsite' | 'any';
  employment_types: string[];
  experience_level: 'fresher' | 'experienced' | 'student' | 'internship';
  min_salary: number | null;
  max_salary: number | null;
  currency: string;
}
