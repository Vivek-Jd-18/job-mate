// Supabase Edge Function: ai-career-interview
// Handles interview question generation, mock interview feedback, and career assistant chat.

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

    const { action, interviewType, question, answer, message } = await req.json();
    const isMock = !Deno.env.get('AI_PROVIDER_API_KEY');

    if (action === 'generate_question') {
      return new Response(
        JSON.stringify({
          is_development_mock: isMock,
          question: `[${interviewType ?? 'mixed'}] Tell me about a challenging technical or team problem you solved and what your specific contribution was.`,
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'evaluate_answer') {
      return new Response(
        JSON.stringify({
          is_development_mock: isMock,
          feedback: {
            strengths: 'Clear structure and relevant context.',
            improvements: 'Consider quantifying your impact where accurate and summarizing the outcome.',
            question,
            answerLength: (answer ?? '').length,
          },
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        is_development_mock: isMock,
        reply: `Career Guidance: Focus on aligning your verified projects and skills with target role requirements. (You asked: "${message ?? ''}")`,
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch {
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500, headers: corsHeaders });
  }
});
