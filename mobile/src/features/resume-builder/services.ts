import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { supabase, getMyProfile } from '../../services/supabase';
import { profileDataService } from '../profile/services';
import { renderResumeHtml } from './templates';
import { CandidateResumeRecord, ResumeBuilderData, ResumeTemplateId } from './types';

async function getUserId(): Promise<string> {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw new Error('Not authenticated');
  return data.user.id;
}

export const resumeBuilderService = {
  async list(): Promise<CandidateResumeRecord[]> {
    const userId = await getUserId();
    const { data, error } = await supabase
      .from('candidate_resumes')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as CandidateResumeRecord[];
  },

  async buildInitialDataFromProfile(): Promise<ResumeBuilderData> {
    const [{ data: profile }, { data: authData }, edu, exp, skills, proj, certs, langs] = await Promise.all([
      getMyProfile(),
      supabase.auth.getUser(),
      profileDataService.listEducation(),
      profileDataService.listExperience(),
      profileDataService.listSkills(),
      profileDataService.listProjects(),
      profileDataService.listCertifications(),
      profileDataService.listLanguages(),
    ]);

    return {
      contact: {
        fullName: profile?.full_name ?? '',
        email: authData.user?.email ?? '',
        phone: profile?.phone_number ?? '',
        location: [profile?.location_city, profile?.location_country].filter(Boolean).join(', '),
        headline: profile?.professional_headline ?? '',
      },
      summary: (profile as { summary?: string | null } | null)?.summary ?? '',
      experience: exp.map((e) => ({
        jobTitle: e.job_title,
        company: e.company_name,
        location: e.location ?? '',
        startDate: e.start_date,
        endDate: e.is_current ? 'Present' : (e.end_date ?? ''),
        description: e.description ?? '',
      })),
      education: edu.map((e) => ({
        degree: e.degree,
        institution: e.institution,
        startDate: e.start_date,
        endDate: e.is_current ? 'Present' : (e.end_date ?? ''),
      })),
      skills: skills.map((s) => s.skill_name),
      projects: proj.map((p) => ({ name: p.name, description: p.description })),
      certifications: certs.map((c) => ({ name: c.name, issuer: c.issuing_organization })),
      languages: langs.map((l) => l.language_name),
    };
  },

  async create(params: {
    resume_name: string;
    template_id: ResumeTemplateId;
    resume_type: string;
    resume_data: ResumeBuilderData;
  }): Promise<CandidateResumeRecord> {
    const userId = await getUserId();
    const { data, error } = await supabase
      .from('candidate_resumes')
      .insert({ ...params, user_id: userId })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as CandidateResumeRecord;
  },

  async update(id: string, updates: Partial<CandidateResumeRecord>): Promise<CandidateResumeRecord> {
    const userId = await getUserId();
    const { data, error } = await supabase
      .from('candidate_resumes')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as CandidateResumeRecord;
  },

  async remove(id: string): Promise<void> {
    const userId = await getUserId();
    const { error } = await supabase.from('candidate_resumes').delete().eq('id', id).eq('user_id', userId);
    if (error) throw new Error(error.message);
  },

  async requestAiAssist(action: 'summary' | 'experience' | 'grammar', content: string, style = 'professional') {
    const { data, error } = await supabase.functions.invoke('ai-resume-assist', {
      body: { action, content, style },
    });
    if (error) throw new Error(error.message);
    return data as { available: boolean; is_development_mock: boolean; suggestion: string };
  },

  async exportPdf(resume: CandidateResumeRecord): Promise<void> {
    const html = renderResumeHtml(
      resume.resume_data,
      resume.template_id,
      resume.section_order,
      resume.visibility_settings
    );
    const { uri } = await Print.printToFileAsync({ html });
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri, { mimeType: 'application/pdf', dialogTitle: `${resume.resume_name}.pdf` });
    }
  },
};
