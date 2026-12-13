import { supabase } from '../../services/supabase';
import { jobsService } from '../jobs/services';
import { profileDataService } from '../profile/services';
import { calculateJobCompatibility, MATCH_ALGORITHM_VERSION, MatchResult } from './engine';

async function getUserId(): Promise<string> {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw new Error('Not authenticated');
  return data.user.id;
}

export const matchingService = {
  async getRecommendations(): Promise<MatchResult[]> {
    const userId = await getUserId();
    const [{ jobs }, skills, exp, edu, prefs, dismissedRes] = await Promise.all([
      jobsService.searchJobs({ pageSize: 30 }),
      profileDataService.listSkills(),
      profileDataService.listExperience(),
      profileDataService.listEducation(),
      profileDataService.getPreferences(),
      supabase.from('dismissed_job_recommendations').select('job_id').eq('user_id', userId),
    ]);

    const dismissedIds = new Set((dismissedRes.data ?? []).map((d: { job_id: string }) => d.job_id));
    const candidateSkills = skills.map((s) => s.skill_name);

    const results = jobs
      .filter((j) => !dismissedIds.has(j.id))
      .map((job) =>
        calculateJobCompatibility({
          job,
          candidateSkills,
          experienceCount: exp.length,
          educationCount: edu.length,
          preferences: prefs,
        })
      )
      .sort((a, b) => b.compatibilityScore - a.compatibilityScore);

    // Cache top matches in job_match_results
    if (results.length > 0) {
      const upserts = results.slice(0, 10).map((r) => ({
        user_id: userId,
        job_id: r.job.id,
        compatibility_score: r.compatibilityScore,
        score_breakdown: r.breakdown,
        explanation: { reasons: r.reasons, gaps: r.gaps },
        matching_skills: r.matchingSkills,
        missing_required_skills: r.missingSkills,
        algorithm_version: MATCH_ALGORITHM_VERSION,
        calculated_at: new Date().toISOString(),
      }));
      await supabase.from('job_match_results').upsert(upserts, { onConflict: 'user_id,job_id' });
    }

    return results;
  },

  async dismissRecommendation(jobId: string): Promise<void> {
    const userId = await getUserId();
    const { error } = await supabase
      .from('dismissed_job_recommendations')
      .upsert({ user_id: userId, job_id: jobId }, { onConflict: 'user_id,job_id' });
    if (error) throw new Error(error.message);
  },
};
