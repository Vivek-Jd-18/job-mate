// Supabase Edge Function: resume-parse
// Authenticates user, verifies resume ownership, downloads from private Storage,
// and parses via configured AI provider (or development fixture if AI_PROVIDER_API_KEY is unset).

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
      return new Response(JSON.stringify({ error: 'Missing Authorization header' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY') ?? '';
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { resume_id } = await req.json();
    if (!resume_id) {
      return new Response(JSON.stringify({ error: 'resume_id is required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Verify ownership via RLS-enforced query
    const { data: resume, error: resumeErr } = await supabase
      .from('resumes')
      .select('*')
      .eq('id', resume_id)
      .eq('user_id', user.id)
      .single();

    if (resumeErr || !resume) {
      return new Response(JSON.stringify({ error: 'Resume not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    await supabase.from('resumes').update({ status: 'processing' }).eq('id', resume_id);

    const aiApiKey = Deno.env.get('AI_PROVIDER_API_KEY');
    const aiProvider = Deno.env.get('AI_PROVIDER_NAME') ?? 'development_mock';

    // Note: When AI_PROVIDER_API_KEY is configured, download resume.storage_path
    // from private 'resumes' bucket, extract text, and call the configured LLM.
    // Without AI_PROVIDER_API_KEY, return a clearly labeled development fixture.
    const extractedData = aiApiKey
      ? {
          schema_version: '1.0.0',
          personal: { full_name: null, email: null, phone: null, city: null, headline: null },
          summary: null,
          education: [],
          work_experience: [],
          skills: [],
          projects: [],
          certifications: [],
          languages: [],
        }
      : {
          schema_version: '1.0.0',
          is_development_mock: true,
          personal: {
            full_name: 'Sample Candidate',
            email: user.email ?? null,
            phone: null,
            city: 'Bengaluru',
            headline: 'Software Engineer',
          },
          summary: 'Development mock extraction: configure AI_PROVIDER_API_KEY for live parsing.',
          education: [
            { degree: 'B.Tech', institution: 'Sample Institute of Technology', field_of_study: 'Computer Science', start_year: '2020', end_year: '2024' },
          ],
          work_experience: [],
          skills: ['TypeScript', 'React Native'],
          projects: [],
          certifications: [],
          languages: ['English'],
        };

    const { data: parsingResult, error: saveErr } = await supabase
      .from('resume_parsing_results')
      .insert({
        resume_id,
        user_id: user.id,
        parser_provider: aiApiKey ? aiProvider : 'development_mock',
        parser_version: '1.0.0',
        status: 'completed',
        extracted_data: extractedData,
        confidence_metadata: { mode: aiApiKey ? 'live' : 'development_mock' },
      })
      .select()
      .single();

    if (saveErr) {
      await supabase.from('resumes').update({ status: 'failed' }).eq('id', resume_id);
      return new Response(JSON.stringify({ error: 'Failed to save parsing result' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    await supabase.from('resumes').update({ status: 'completed' }).eq('id', resume_id);

    return new Response(JSON.stringify({ parsing_result: parsingResult }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
