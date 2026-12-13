import { supabase } from '../../services/supabase';

export interface ConnectedEmailAccount {
  id: string;
  provider: 'gmail' | 'outlook';
  email_address: string;
  status: 'connected' | 'expired' | 'revoked' | 'disconnected';
  created_at: string;
}

export interface EmailSendRecord {
  id: string;
  provider: 'gmail' | 'outlook';
  recipient_email: string;
  subject: string;
  status: string;
  sent_at: string | null;
  created_at: string;
}

async function getUserId(): Promise<string> {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw new Error('Not authenticated');
  return data.user.id;
}

export const emailIntegrationService = {
  async listConnectedAccounts(): Promise<ConnectedEmailAccount[]> {
    const userId = await getUserId();
    const { data, error } = await supabase
      .from('connected_email_accounts')
      .select('id, provider, email_address, status, created_at')
      .eq('user_id', userId);
    if (error) throw new Error(error.message);
    return (data ?? []) as ConnectedEmailAccount[];
  },

  async disconnectAccount(id: string): Promise<void> {
    const userId = await getUserId();
    const { error } = await supabase
      .from('connected_email_accounts')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);
    if (error) throw new Error(error.message);
  },

  async listSendHistory(): Promise<EmailSendRecord[]> {
    const userId = await getUserId();
    const { data, error } = await supabase
      .from('email_send_records')
      .select('id, provider, recipient_email, subject, status, sent_at, created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as EmailSendRecord[];
  },

  async sendApprovedEmail(params: {
    connected_account_id: string;
    recipient_email: string;
    subject: string;
    body: string;
    candidate_confirmed: boolean;
  }) {
    if (!params.candidate_confirmed) {
      throw new Error('Explicit candidate confirmation is required before sending.');
    }
    const { data, error } = await supabase.functions.invoke('oauth-email', {
      body: { action: 'send', ...params },
    });
    if (error) throw new Error(error.message);
    return data;
  },
};
