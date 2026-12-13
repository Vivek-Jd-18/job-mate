import { supabase, updateMyProfile } from '../../services/supabase';
import { profileDataService } from '../profile/services';
import { ExtractedResumeData, ResumeRecord } from './schema';

async function getUserId(): Promise<string> {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw new Error('Not authenticated');
  return data.user.id;
}

export const resumeService = {
  async listResumes(): Promise<ResumeRecord[]> {
    const userId = await getUserId();
    const { data, error } = await supabase
      .from('resumes')
      .select('*')
      .eq('user_id', userId)
      .neq('status', 'deleted')
      .order('uploaded_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as ResumeRecord[];
  },

  async uploadAndCreateRecord(file: {
    uri: string;
    name: string;
    size: number;
    mimeType: string;
  }): Promise<ResumeRecord> {
    const userId = await getUserId();
    const ext = file.name.toLowerCase().endsWith('.docx') ? 'docx' : 'pdf';
    const storagePath = `${userId}/${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;

    const response = await fetch(file.uri);
    const blob = await response.blob();

    const { error: uploadError } = await supabase.storage
      .from('resumes')
      .upload(storagePath, blob, { contentType: file.mimeType, upsert: false });

    if (uploadError) throw new Error(uploadError.message);

    const { data, error: dbError } = await supabase
      .from('resumes')
      .insert({
        user_id: userId,
        original_file_name: file.name,
        storage_path: storagePath,
        file_type: ext,
        file_size: file.size,
        status: 'uploaded',
      })
      .select()
      .single();

    if (dbError) {
      await supabase.storage.from('resumes').remove([storagePath]);
      throw new Error(dbError.message);
    }

    return data as ResumeRecord;
  },

  async triggerParsing(resumeId: string): Promise<ExtractedResumeData> {
    const { data, error } = await supabase.functions.invoke('resume-parse', {
      body: { resume_id: resumeId },
    });
    if (error) throw new Error(error.message);
    return data.parsing_result.extracted_data as ExtractedResumeData;
  },

  async deleteResume(resume: ResumeRecord): Promise<void> {
    const userId = await getUserId();
    await supabase.storage.from('resumes').remove([resume.storage_path]);
    const { error } = await supabase
      .from('resumes')
      .delete()
      .eq('id', resume.id)
      .eq('user_id', userId);
    if (error) throw new Error(error.message);
  },

  async applyApprovedSections(
    extracted: ExtractedResumeData,
    approved: { personal: boolean; education: boolean; skills: boolean }
  ): Promise<void> {
    if (approved.personal) {
      await updateMyProfile({
        full_name: extracted.personal.full_name ?? undefined,
        phone_number: extracted.personal.phone ?? undefined,
        location_city: extracted.personal.city ?? undefined,
        professional_headline: extracted.personal.headline ?? undefined,
      });
    }
    if (approved.education) {
      for (const edu of extracted.education) {
        await profileDataService.addEducation({
          degree: edu.degree,
          institution: edu.institution,
          field_of_study: edu.field_of_study ?? '',
          start_date: `${edu.start_year || '2020'}-01-01`,
          end_date: edu.end_year ? `${edu.end_year}-01-01` : null,
          is_current: !edu.end_year,
          grade: null,
          description: null,
        });
      }
    }
    if (approved.skills) {
      const existing = await profileDataService.listSkills();
      for (const skill of extracted.skills) {
        if (!existing.some((e) => e.skill_name.toLowerCase() === skill.toLowerCase())) {
          await profileDataService.addSkill({
            skill_name: skill,
            category: 'technical',
            proficiency: 'intermediate',
          });
        }
      }
    }
  },
};
