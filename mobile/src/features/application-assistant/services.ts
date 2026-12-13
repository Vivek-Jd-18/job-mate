import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { supabase } from '../../services/supabase';

async function getUserId(): Promise<string> {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw new Error('Not authenticated');
  return data.user.id;
}

export const applicationAssistantService = {
  async generateDraft(params: {
    type: 'tailored_summary' | 'cover_letter' | 'email' | 'whatsapp';
    jobTitle: string;
    companyName: string;
    candidateName: string;
  }) {
    const { data, error } = await supabase.functions.invoke('ai-application-assist', { body: params });
    if (error) throw new Error(error.message);
    return data as { is_development_mock: boolean; subject?: string; body: string };
  },

  async saveCoverLetter(jobId: string, content: string, isApproved: boolean) {
    const userId = await getUserId();
    const { error } = await supabase.from('cover_letters').insert({
      user_id: userId,
      job_id: jobId,
      content,
      is_approved: isApproved,
    });
    if (error) throw new Error(error.message);
  },

  async saveMessage(jobId: string, channel: 'email' | 'whatsapp' | 'linkedin_connect', subject: string | null, body: string, isApproved: boolean) {
    const userId = await getUserId();
    const { error } = await supabase.from('application_messages').insert({
      user_id: userId,
      job_id: jobId,
      channel,
      subject,
      body,
      is_approved: isApproved,
    });
    if (error) throw new Error(error.message);
  },

  async exportCoverLetterPdf(title: string, content: string) {
    const html = `<html><body style="font-family: Arial, sans-serif; margin: 36px; line-height: 1.5;"><h2>${title}</h2><p style="white-space: pre-wrap;">${content}</p></body></html>`;
    const { uri } = await Print.printToFileAsync({ html });
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri, { mimeType: 'application/pdf' });
    }
  },
};
