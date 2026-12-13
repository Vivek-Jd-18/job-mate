import { Profile } from '../../services/supabase';
import {
  CareerPreferences,
  CandidateSkill,
  Certification,
  Education,
  Project,
  WorkExperience,
} from './types';

export interface ProfileCompletionResult {
  percentage: number;
  completedSections: string[];
  missingSections: { key: string; label: string; route: string }[];
}

export function calculateProfileCompletion(params: {
  profile: (Profile & { summary?: string | null }) | null;
  educationCount: number;
  experienceCount: number;
  skillsCount: number;
  projectsCount: number;
  certificationsCount: number;
  hasPreferences: boolean;
}): ProfileCompletionResult {
  const checks = [
    {
      key: 'personal',
      label: 'Personal Information',
      route: '/profile/personal',
      weight: 20,
      done: Boolean(params.profile?.full_name?.trim() && params.profile?.professional_headline?.trim()),
    },
    {
      key: 'summary',
      label: 'Professional Summary',
      route: '/profile/personal',
      weight: 10,
      done: Boolean(params.profile?.summary?.trim()),
    },
    {
      key: 'education',
      label: 'Education',
      route: '/profile/education',
      weight: 20,
      done: params.educationCount > 0,
    },
    {
      key: 'experience',
      label: 'Work Experience',
      route: '/profile/experience',
      weight: 15,
      done: params.experienceCount > 0,
    },
    {
      key: 'skills',
      label: 'Skills (at least 3)',
      route: '/profile/skills',
      weight: 15,
      done: params.skillsCount >= 3,
    },
    {
      key: 'projects',
      label: 'Projects',
      route: '/profile/projects',
      weight: 5,
      done: params.projectsCount > 0,
    },
    {
      key: 'certifications',
      label: 'Certifications',
      route: '/profile/certifications',
      weight: 5,
      done: params.certificationsCount > 0,
    },
    {
      key: 'preferences',
      label: 'Career Preferences',
      route: '/profile/preferences',
      weight: 10,
      done: params.hasPreferences,
    },
  ];

  let percentage = 0;
  const completedSections: string[] = [];
  const missingSections: { key: string; label: string; route: string }[] = [];

  for (const item of checks) {
    if (item.done) {
      percentage += item.weight;
      completedSections.push(item.label);
    } else {
      missingSections.push({ key: item.key, label: item.label, route: item.route });
    }
  }

  return { percentage, completedSections, missingSections };
}
