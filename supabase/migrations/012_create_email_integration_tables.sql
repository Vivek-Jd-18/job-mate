-- 012_create_email_integration_tables.sql
-- Phase 10: Connected Email Accounts (server-side tokens) & Email Send Records

CREATE TABLE IF NOT EXISTS public.connected_email_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL CHECK (provider IN ('gmail', 'outlook')),
  email_address TEXT NOT NULL,
  encrypted_access_token TEXT,
  encrypted_refresh_token TEXT,
  expires_at TIMESTAMPTZ,
  scopes TEXT[] NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'connected' CHECK (status IN ('connected', 'expired', 'revoked', 'disconnected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, provider, email_address)
);

CREATE TABLE IF NOT EXISTS public.email_send_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  connected_account_id UUID REFERENCES public.connected_email_accounts(id) ON DELETE SET NULL,
  job_id UUID REFERENCES public.jobs(id) ON DELETE SET NULL,
  provider TEXT NOT NULL CHECK (provider IN ('gmail', 'outlook')),
  recipient_email TEXT NOT NULL,
  subject TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'awaiting_confirmation' CHECK (status IN ('draft', 'awaiting_confirmation', 'sending', 'sent', 'failed')),
  provider_message_id TEXT,
  error_category TEXT,
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_connected_email_user ON public.connected_email_accounts(user_id);
CREATE INDEX IF NOT EXISTS idx_email_send_records_user ON public.email_send_records(user_id, created_at DESC);

ALTER TABLE public.connected_email_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_send_records ENABLE ROW LEVEL SECURITY;

-- Note: In production, use a view or column-level privileges so tokens are never selected by client.
CREATE POLICY "Users view own connected_email_accounts" ON public.connected_email_accounts FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users delete own connected_email_accounts" ON public.connected_email_accounts FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users view own email_send_records" ON public.email_send_records FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own email_send_records" ON public.email_send_records FOR INSERT WITH CHECK (auth.uid() = user_id);
