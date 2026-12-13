// Supabase Edge Function: admin-api
// Enforces server-side RBAC against public.admin_users and logs all mutations to admin_audit_logs.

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

    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
    const anonClient = createClient(supabaseUrl, Deno.env.get('SUPABASE_ANON_KEY') ?? '', {
      global: { headers: { Authorization: authHeader } },
    });

    const { data: { user }, error: userErr } = await anonClient.auth.getUser();
    if (userErr || !user) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: corsHeaders });

    const serviceClient = createClient(supabaseUrl, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '');
    const { data: adminRecord } = await serviceClient
      .from('admin_users')
      .select('role, is_active')
      .eq('user_id', user.id)
      .single();

    if (!adminRecord || !adminRecord.is_active) {
      return new Response(JSON.stringify({ error: 'Forbidden: Admin access required' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { action, jobId, newStatus, reason } = await req.json();

    if (action === 'overview') {
      const [profiles, jobs, apps] = await Promise.all([
        serviceClient.from('profiles').select('id', { count: 'exact', head: true }),
        serviceClient.from('jobs').select('id', { count: 'exact', head: true }),
        serviceClient.from('job_applications').select('id', { count: 'exact', head: true }),
      ]);
      return new Response(
        JSON.stringify({
          role: adminRecord.role,
          metrics: {
            totalCandidates: profiles.count ?? 0,
            totalJobs: jobs.count ?? 0,
            totalApplications: apps.count ?? 0,
          },
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'moderate_job') {
      if (adminRecord.role === 'read_only_analyst' || adminRecord.role === 'support_admin') {
        return new Response(JSON.stringify({ error: 'Forbidden for your role' }), { status: 403, headers: corsHeaders });
      }
      await serviceClient.from('jobs').update({ status: newStatus }).eq('id', jobId);
      await serviceClient.from('admin_audit_logs').insert({
        admin_user_id: user.id,
        action_type: 'moderate_job',
        affected_resource: `jobs:${jobId}`,
        reason: reason ?? null,
        metadata: { newStatus },
      });
      return new Response(JSON.stringify({ status: 'updated' }), { status: 200, headers: corsHeaders });
    }

    return new Response(JSON.stringify({ error: 'Unknown action' }), { status: 400, headers: corsHeaders });
  } catch {
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500, headers: corsHeaders });
  }
});
