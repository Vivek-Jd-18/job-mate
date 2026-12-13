export interface JobListing {
  id: string;
  title: string;
  company_name: string;
  company_logo_url: string | null;
  description: string;
  responsibilities: string | null;
  requirements: string | null;
  skills: string[];
  category: string | null;
  location_city: string | null;
  location_state: string | null;
  location_country: string | null;
  is_remote: boolean;
  work_mode: 'remote' | 'hybrid' | 'onsite';
  employment_type: 'full_time' | 'part_time' | 'internship' | 'contract' | 'freelance';
  experience_level: string | null;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string | null;
  application_url: string;
  original_source_url: string | null;
  published_at: string;
  last_verified_at: string;
  status: 'active' | 'expired' | 'unavailable';
}

export interface JobSearchFilters {
  query?: string;
  work_mode?: 'remote' | 'hybrid' | 'onsite';
  employment_type?: string;
  location?: string;
  page?: number;
  pageSize?: number;
}

export function isSafeExternalUrl(url?: string | null): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
