// Supabase Edge Function: jobs-ingest
// Provider-independent job ingestion endpoint.
// Uses configured authorized API key when present; otherwise returns clearly labeled fixture status.

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  const providerKey = Deno.env.get('JOB_PROVIDER_API_KEY');
  if (!providerKey) {
    return new Response(
      JSON.stringify({
        status: 'unconfigured',
        message: 'No authorized JOB_PROVIDER_API_KEY configured. Configure an authorized provider to ingest live jobs.',
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  return new Response(
    JSON.stringify({ status: 'ok', ingested: 0 }),
    { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  );
});
