import { ResumeBuilderData, ResumeTemplateId } from './types';

export const RESUME_TEMPLATES: { id: ResumeTemplateId; name: string; category: string; atsFriendly: boolean }[] = [
  { id: 'minimal-ats', name: 'Minimal ATS', category: 'ATS-Friendly', atsFriendly: true },
  { id: 'professional-classic', name: 'Professional Classic', category: 'ATS-Friendly', atsFriendly: true },
  { id: 'modern-clean', name: 'Modern Clean', category: 'Modern', atsFriendly: false },
];

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderResumeHtml(
  data: ResumeBuilderData,
  templateId: ResumeTemplateId,
  sectionOrder: string[],
  visibility: Record<string, boolean>
): string {
  const accent = templateId === 'modern-clean' ? '#4F46E5' : '#0F172A';
  const font = templateId === 'professional-classic' ? 'Georgia, serif' : 'Arial, Helvetica, sans-serif';

  const sectionsHtml = sectionOrder
    .filter((sec) => visibility[sec] !== false)
    .map((sec) => {
      if (sec === 'summary' && data.summary.trim()) {
        return `<section><h2>Summary</h2><p>${escapeHtml(data.summary)}</p></section>`;
      }
      if (sec === 'experience' && data.experience.length > 0) {
        const items = data.experience
          .map(
            (e) =>
              `<div class="item"><strong>${escapeHtml(e.jobTitle)}</strong> — ${escapeHtml(e.company)} <span class="muted">(${escapeHtml(e.startDate)} – ${escapeHtml(e.endDate || 'Present')})</span><p>${escapeHtml(e.description)}</p></div>`
          )
          .join('');
        return `<section><h2>Experience</h2>${items}</section>`;
      }
      if (sec === 'education' && data.education.length > 0) {
        const items = data.education
          .map(
            (e) =>
              `<div class="item"><strong>${escapeHtml(e.degree)}</strong>, ${escapeHtml(e.institution)} <span class="muted">(${escapeHtml(e.startDate)} – ${escapeHtml(e.endDate || 'Present')})</span></div>`
          )
          .join('');
        return `<section><h2>Education</h2>${items}</section>`;
      }
      if (sec === 'skills' && data.skills.length > 0) {
        return `<section><h2>Skills</h2><p>${escapeHtml(data.skills.join(' • '))}</p></section>`;
      }
      if (sec === 'projects' && data.projects.length > 0) {
        const items = data.projects
          .map((p) => `<div class="item"><strong>${escapeHtml(p.name)}</strong><p>${escapeHtml(p.description)}</p></div>`)
          .join('');
        return `<section><h2>Projects</h2>${items}</section>`;
      }
      return '';
    })
    .join('');

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<style>
  body { font-family: ${font}; color: #111827; margin: 32px; line-height: 1.45; font-size: 13px; }
  h1 { margin: 0; font-size: 22px; color: ${accent}; }
  .headline { font-size: 14px; color: #374151; margin-top: 2px; }
  .contact { font-size: 12px; color: #4B5563; margin-top: 6px; margin-bottom: 16px; }
  h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; color: ${accent}; border-bottom: 1px solid #D1D5DB; padding-bottom: 3px; margin-top: 16px; }
  .item { margin-bottom: 10px; }
  .muted { color: #6B7280; font-size: 12px; }
  p { margin: 4px 0; }
</style>
</head>
<body>
  <h1>${escapeHtml(data.contact.fullName || 'Candidate Name')}</h1>
  ${data.contact.headline ? `<div class="headline">${escapeHtml(data.contact.headline)}</div>` : ''}
  <div class="contact">${[data.contact.email, data.contact.phone, data.contact.location].filter(Boolean).map(escapeHtml).join(' | ')}</div>
  ${sectionsHtml}
</body>
</html>`;
}
