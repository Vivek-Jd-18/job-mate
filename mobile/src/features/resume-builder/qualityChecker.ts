import { ResumeBuilderData } from './types';

export interface QualityIssue {
  severity: 'warning' | 'suggestion';
  message: string;
}

export function checkResumeQuality(data: ResumeBuilderData): QualityIssue[] {
  const issues: QualityIssue[] = [];
  if (!data.contact.fullName.trim() || !data.contact.email.trim()) {
    issues.push({ severity: 'warning', message: 'Add your full name and email in Contact Information.' });
  }
  if (!data.summary.trim()) {
    issues.push({ severity: 'suggestion', message: 'Add a concise Professional Summary.' });
  }
  if (data.education.length === 0) {
    issues.push({ severity: 'warning', message: 'Add at least one Education entry.' });
  }
  if (data.skills.length < 3) {
    issues.push({ severity: 'suggestion', message: 'List at least 3 relevant skills.' });
  }
  for (const exp of data.experience) {
    if (!exp.description.trim()) {
      issues.push({ severity: 'suggestion', message: `Add responsibilities for ${exp.jobTitle || 'your role'}.` });
    }
  }
  return issues;
}
