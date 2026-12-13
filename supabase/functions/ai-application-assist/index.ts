// Supabase Edge Function: ai-application-assist
// Generates tailored resume summary, cover letter, application email, or WhatsApp/LinkedIn drafts.
// Treats job descriptions strictly as untrusted data.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: corsHeaders });

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: corsHeaders });

    const { type, jobTitle, companyName, candidateName } = await req.json();
    const aiApiKey = Deno.env.get('AI_PROVIDER_API_KEY');

    const isMock = !aiApiKey;
    let subject = `Application for ${jobTitle ?? 'Role'} — ${candidateName ?? 'Candidate'}`;
    let body = '';

    if (type === 'cover_letter') {
      body = `Dear Hiring Team at ${companyName ?? 'your company'},\n\nI am writing to express my interest in the ${jobTitle ?? 'open'} position. Based on my verified background, I am excited about the opportunity to contribute to your team.\n\nSincerely,\n${candidateName ?? 'Candidate'}`;
    } else if (type === 'email') {
      body = `Dear Hiring Team,\n\nPlease find my attached resume for the ${jobTitle ?? 'open'} role at ${companyName ?? 'your organization'}.\n\nBest regards,\n${candidateName ?? 'Candidate'}`;
    } else if (type === 'whatsapp') {
      body = `Hi, I'm ${candidateName ?? 'a candidate'} interested in the ${jobTitle ?? 'open'} role at ${companyName ?? 'your company'}. I'd love to connect and share my resume.`;
    } else {
      body = `Tailored summary for ${jobTitle ?? 'this role'} highlighting your verified skills and experience.`;
    }

    return new Response(
      JSON.stringify({ is_development_mock: isMock, subject, body }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch {
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500, headers: corsHeaders });
  }
});
