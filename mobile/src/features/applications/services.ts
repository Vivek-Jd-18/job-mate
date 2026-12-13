import { supabase } from '../../services/supabase';
import {
  ApplicationNote,
  ApplicationReminder,
  ApplicationStatus,
  JobAlertPreference,
  JobApplication,
} from './types';

async function getUserId(): Promise<string> {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw new Error('Not authenticated');
  return data.user.id;
}

export const applicationsService = {
  async list(): Promise<JobApplication[]> {
    const userId = await getUserId();
    const { data, error } = await supabase
      .from('job_applications')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as JobApplication[];
  },

  async create(params: { job_title: string; company_name: string; location?: string; status?: ApplicationStatus; job_id?: string }) {
    const userId = await getUserId();
    const status = params.status ?? 'interested';
    const { data, error } = await supabase
      .from('job_applications')
      .insert({
        user_id: userId,
        job_id: params.job_id ?? null,
        job_title: params.job_title,
        company_name: params.company_name,
        location: params.location ?? null,
        status,
        status_source: 'candidate_reported',
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as JobApplication;
  },

  async updateStatus(id: string, previousStatus: ApplicationStatus, newStatus: ApplicationStatus) {
    const userId = await getUserId();
    const { error } = await supabase
      .from('job_applications')
      .update({
        status: newStatus,
        status_source: 'candidate_reported',
        updated_at: new Date().toISOString(),
        ...(newStatus === 'applied' ? { applied_at: new Date().toISOString() } : {}),
      })
      .eq('id', id)
      .eq('user_id', userId);
    if (error) throw new Error(error.message);

    await supabase.from('application_status_history').insert({
      application_id: id,
      user_id: userId,
      previous_status: previousStatus,
      new_status: newStatus,
      source: 'candidate_reported',
    });
  },

  async listNotes(applicationId: string): Promise<ApplicationNote[]> {
    const userId = await getUserId();
    const { data, error } = await supabase
      .from('application_notes')
      .select('*')
      .eq('application_id', applicationId)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as ApplicationNote[];
  },

  async addNote(applicationId: string, noteText: string) {
    const userId = await getUserId();
    const { error } = await supabase
      .from('application_notes')
      .insert({ application_id: applicationId, user_id: userId, note_text: noteText });
    if (error) throw new Error(error.message);
  },

  async listReminders(applicationId: string): Promise<ApplicationReminder[]> {
    const userId = await getUserId();
    const { data, error } = await supabase
      .from('application_reminders')
      .select('*')
      .eq('application_id', applicationId)
      .eq('user_id', userId)
      .order('remind_at', { ascending: true });
    if (error) throw new Error(error.message);
    return (data ?? []) as ApplicationReminder[];
  },

  async addReminder(applicationId: string, title: string, remindAtIso: string) {
    const userId = await getUserId();
    const { error } = await supabase
      .from('application_reminders')
      .insert({ application_id: applicationId, user_id: userId, title, remind_at: remindAtIso });
    if (error) throw new Error(error.message);
  },

  async listAlerts(): Promise<JobAlertPreference[]> {
    const userId = await getUserId();
    const { data, error } = await supabase
      .from('job_alert_preferences')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as JobAlertPreference[];
  },

  async createAlert(keywords: string, location: string) {
    const userId = await getUserId();
    const { error } = await supabase
      .from('job_alert_preferences')
      .insert({ user_id: userId, keywords, location: location || null, frequency: 'daily', is_active: true });
    if (error) throw new Error(error.message);
  },
};
