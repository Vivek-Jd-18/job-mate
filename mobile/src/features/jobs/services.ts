import { supabase } from '../../services/supabase';
import { JobListing, JobSearchFilters } from './types';

async function getUserId(): Promise<string> {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw new Error('Not authenticated');
  return data.user.id;
}

export const jobsService = {
  async searchJobs(filters: JobSearchFilters = {}): Promise<{ jobs: JobListing[]; total: number }> {
    const page = filters.page ?? 0;
    const pageSize = filters.pageSize ?? 20;
    const from = page * pageSize;
    const to = from + pageSize - 1;

    let query = supabase
      .from('jobs')
      .select('*', { count: 'exact' })
      .eq('status', 'active')
      .order('published_at', { ascending: false })
      .range(from, to);

    if (filters.query?.trim()) {
      const q = filters.query.trim();
      query = query.or(`title.ilike.%${q}%,company_name.ilike.%${q}%,location_city.ilike.%${q}%`);
    }
    if (filters.work_mode) {
      query = query.eq('work_mode', filters.work_mode);
    }
    if (filters.employment_type) {
      query = query.eq('employment_type', filters.employment_type);
    }

    const { data, count, error } = await query;
    if (error) throw new Error(error.message);
    return { jobs: (data ?? []) as JobListing[], total: count ?? 0 };
  },

  async getJobById(id: string): Promise<JobListing | null> {
    const { data, error } = await supabase.from('jobs').select('*').eq('id', id).maybeSingle();
    if (error) throw new Error(error.message);
    return data as JobListing | null;
  },

  async listSavedJobs(): Promise<JobListing[]> {
    const userId = await getUserId();
    const { data, error } = await supabase
      .from('saved_jobs')
      .select('job_id, jobs(*)')
      .eq('user_id', userId)
      .order('saved_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []).map((row: { jobs: unknown }) => row.jobs as JobListing).filter(Boolean);
  },

  async saveJob(jobId: string): Promise<void> {
    const userId = await getUserId();
    const { error } = await supabase
      .from('saved_jobs')
      .upsert({ user_id: userId, job_id: jobId }, { onConflict: 'user_id,job_id' });
    if (error) throw new Error(error.message);
  },

  async unsaveJob(jobId: string): Promise<void> {
    const userId = await getUserId();
    const { error } = await supabase.from('saved_jobs').delete().eq('user_id', userId).eq('job_id', jobId);
    if (error) throw new Error(error.message);
  },
};
