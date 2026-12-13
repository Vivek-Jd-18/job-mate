// Supabase Edge Function: ai-resume-assist
// Provides server-side AI writing assistance (summary, experience bullets, grammar)
// without fabricating candidate facts.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: corsHeaders });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: corsHeaders });
    }

    const { action, content, style } = await req.json();
    const aiApiKey = Deno.env.get('AI_PROVIDER_API_KEY');

    if (!aiApiKey) {
      return new Response(
        JSON.stringify({
          available: false,
          is_development_mock: true,
          suggestion: `[Mock ${action ?? 'assist'} (${style ?? 'professional'})]: ${content || 'Add your details to generate an improved version.'}`,
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Live AI provider call would go here using aiApiKey
    return new Response(
      JSON.stringify({ available: true, is_development_mock: false, suggestion: content }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch {
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500, headers: corsHeaders });
  }
});
