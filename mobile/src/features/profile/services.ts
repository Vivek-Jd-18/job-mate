import { supabase } from '../../services/supabase';
import {
  CandidateSkill,
  CareerPreferences,
  Certification,
  Education,
  Language,
  Project,
  WorkExperience,
} from './types';

async function getCurrentUserId(): Promise<string> {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw new Error('Not authenticated');
  return data.user.id;
}

async function listRecords<T>(table: string, orderBy = 'created_at', ascending = false): Promise<T[]> {
  const userId = await getCurrentUserId();
  const { data, error } = await supabase
    .from(table)
    .select('*')
    .eq('user_id', userId)
    .order(orderBy, { ascending });
  if (error) throw new Error(error.message);
  return (data ?? []) as T[];
}

async function insertRecord<T>(table: string, payload: Record<string, unknown>): Promise<T> {
  const userId = await getCurrentUserId();
  const { data, error } = await supabase
    .from(table)
    .insert({ ...payload, user_id: userId })
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data as T;
}

async function deleteRecord(table: string, id: string): Promise<void> {
  const userId = await getCurrentUserId();
  const { error } = await supabase.from(table).delete().eq('id', id).eq('user_id', userId);
  if (error) throw new Error(error.message);
}

export const profileDataService = {
  listEducation: () => listRecords<Education>('education', 'start_date', false),
  addEducation: (item: Omit<Education, 'id' | 'user_id'>) => insertRecord<Education>('education', item),
  deleteEducation: (id: string) => deleteRecord('education', id),

  listExperience: () => listRecords<WorkExperience>('work_experience', 'start_date', false),
  addExperience: (item: Omit<WorkExperience, 'id' | 'user_id'>) => insertRecord<WorkExperience>('work_experience', item),
  deleteExperience: (id: string) => deleteRecord('work_experience', id),

  listSkills: () => listRecords<CandidateSkill>('candidate_skills', 'skill_name', true),
  addSkill: (item: Omit<CandidateSkill, 'id' | 'user_id'>) => insertRecord<CandidateSkill>('candidate_skills', item),
  deleteSkill: (id: string) => deleteRecord('candidate_skills', id),

  listProjects: () => listRecords<Project>('projects', 'created_at', false),
  addProject: (item: Omit<Project, 'id' | 'user_id'>) => insertRecord<Project>('projects', item),
  deleteProject: (id: string) => deleteRecord('projects', id),

  listCertifications: () => listRecords<Certification>('certifications', 'issue_date', false),
  addCertification: (item: Omit<Certification, 'id' | 'user_id'>) => insertRecord<Certification>('certifications', item),
  deleteCertification: (id: string) => deleteRecord('certifications', id),

  listLanguages: () => listRecords<Language>('languages', 'language_name', true),
  addLanguage: (item: Omit<Language, 'id' | 'user_id'>) => insertRecord<Language>('languages', item),
  deleteLanguage: (id: string) => deleteRecord('languages', id),

  async getPreferences(): Promise<CareerPreferences | null> {
    const userId = await getCurrentUserId();
    const { data, error } = await supabase
      .from('career_preferences')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data as CareerPreferences | null;
  },

  async upsertPreferences(item: Omit<CareerPreferences, 'id' | 'user_id'>): Promise<CareerPreferences> {
    const userId = await getCurrentUserId();
    const { data, error } = await supabase
      .from('career_preferences')
      .upsert({ ...item, user_id: userId, updated_at: new Date().toISOString() }, { onConflict: 'user_id' })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as CareerPreferences;
  },
};
