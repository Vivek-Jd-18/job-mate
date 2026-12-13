import { JobListing } from '../jobs/types';
import { CareerPreferences } from '../profile/types';

export const MATCH_ALGORITHM_VERSION = '1.0.0';

export const SCORING_WEIGHTS = {
  skills: 35,
  experience: 25,
  roleRelevance: 15,
  education: 10,
  preferences: 10,
  locationWorkMode: 5,
} as const;

const SKILL_ALIASES: Record<string, string> = {
  js: 'javascript',
  ts: 'typescript',
  'react.js': 'react',
  reactjs: 'react',
  'node.js': 'nodejs',
  postgres: 'postgresql',
};

export function normalizeSkill(skill: string): string {
  const lower = skill.trim().toLowerCase();
  return SKILL_ALIASES[lower] ?? lower;
}

export interface MatchResult {
  job: JobListing;
  compatibilityScore: number;
  breakdown: Record<keyof typeof SCORING_WEIGHTS, number>;
  matchingSkills: string[];
  missingSkills: string[];
  reasons: string[];
  gaps: string[];
}

export function calculateJobCompatibility(params: {
  job: JobListing;
  candidateSkills: string[];
  experienceCount: number;
  educationCount: number;
  preferences: CareerPreferences | null;
}): MatchResult {
  const { job, candidateSkills, experienceCount, educationCount, preferences } = params;
  const candSet = new Set(candidateSkills.map(normalizeSkill));
  const jobSkills = job.skills ?? [];

  const matchingSkills: string[] = [];
  const missingSkills: string[] = [];
  for (const s of jobSkills) {
    if (candSet.has(normalizeSkill(s))) {
      matchingSkills.push(s);
    } else {
      missingSkills.push(s);
    }
  }

  const skillsScore =
    jobSkills.length === 0
      ? SCORING_WEIGHTS.skills * 0.6
      : (matchingSkills.length / jobSkills.length) * SCORING_WEIGHTS.skills;

  const experienceScore =
    experienceCount > 0 || job.experience_level === 'fresher'
      ? SCORING_WEIGHTS.experience
      : SCORING_WEIGHTS.experience * 0.4;

  const roleMatch = preferences?.desired_roles.some((r) =>
    job.title.toLowerCase().includes(r.toLowerCase())
  );
  const roleRelevanceScore = roleMatch ? SCORING_WEIGHTS.roleRelevance : SCORING_WEIGHTS.roleRelevance * 0.5;

  const educationScore = educationCount > 0 ? SCORING_WEIGHTS.education : SCORING_WEIGHTS.education * 0.5;

  const prefWorkMatch = !preferences || preferences.work_mode === 'any' || preferences.work_mode === job.work_mode;
  const preferencesScore = prefWorkMatch ? SCORING_WEIGHTS.preferences : SCORING_WEIGHTS.preferences * 0.4;

  const locMatch =
    job.is_remote ||
    !preferences?.preferred_locations.length ||
    preferences.preferred_locations.some((l) =>
      (job.location_city ?? '').toLowerCase().includes(l.toLowerCase())
    );
  const locationWorkModeScore = locMatch ? SCORING_WEIGHTS.locationWorkMode : 0;

  const total = Math.round(
    skillsScore + experienceScore + roleRelevanceScore + educationScore + preferencesScore + locationWorkModeScore
  );

  const reasons: string[] = [];
  if (matchingSkills.length > 0) {
    reasons.push(`Matching skills: ${matchingSkills.join(', ')}.`);
  }
  if (prefWorkMatch) {
    reasons.push(`Work mode (${job.work_mode}) aligns with your preferences.`);
  }
  if (roleMatch) {
    reasons.push(`Job title aligns with your desired roles.`);
  }

  const gaps: string[] = [];
  if (missingSkills.length > 0) {
    gaps.push(`Missing listed skills: ${missingSkills.join(', ')}.`);
  }
  if (!locMatch) {
    gaps.push(`Location (${job.location_city ?? 'Onsite'}) differs from your preferred locations.`);
  }

  return {
    job,
    compatibilityScore: Math.min(100, Math.max(0, total)),
    breakdown: {
      skills: Math.round(skillsScore),
      experience: Math.round(experienceScore),
      roleRelevance: Math.round(roleRelevanceScore),
      education: Math.round(educationScore),
      preferences: Math.round(preferencesScore),
      locationWorkMode: Math.round(locationWorkModeScore),
    },
    matchingSkills,
    missingSkills,
    reasons,
    gaps,
  };
}
