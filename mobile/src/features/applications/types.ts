export type ApplicationStatus =
  | 'interested'
  | 'preparing'
  | 'ready_to_apply'
  | 'applied'
  | 'screening'
  | 'interview'
  | 'assessment'
  | 'offer'
  | 'rejected'
  | 'withdrawn'
  | 'closed';

export const APPLICATION_STATUSES: { value: ApplicationStatus; label: string }[] = [
  { value: 'interested', label: 'Interested' },
  { value: 'preparing', label: 'Preparing' },
  { value: 'ready_to_apply', label: 'Ready to Apply' },
  { value: 'applied', label: 'Applied' },
  { value: 'screening', label: 'Screening' },
  { value: 'interview', label: 'Interview' },
  { value: 'offer', label: 'Offer' },
  { value: 'rejected', label: 'Rejected' },
];

export interface JobApplication {
  id: string;
  user_id: string;
  job_id: string | null;
  job_title: string;
  company_name: string;
  location: string | null;
  status: ApplicationStatus;
  status_source: 'candidate_reported' | 'provider_verified';
  applied_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ApplicationNote {
  id: string;
  application_id: string;
  note_text: string;
  created_at: string;
}

export interface ApplicationReminder {
  id: string;
  application_id: string;
  title: string;
  remind_at: string;
  is_completed: boolean;
}

export interface JobAlertPreference {
  id: string;
  keywords: string;
  location: string | null;
  frequency: 'immediate' | 'daily' | 'weekly' | 'disabled';
  is_active: boolean;
}
