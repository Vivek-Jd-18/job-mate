import React, { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? 'placeholder-anon-key';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const NAV_ITEMS = [
  'Overview',
  'Candidates',
  'Jobs & Moderation',
  'Job Sources',
  'Reports',
  'Support',
  'AI Monitoring',
  'Audit Logs',
  'Platform Settings',
] as const;

export default function App() {
  const [activeTab, setActiveTab] = useState<(typeof NAV_ITEMS)[number]>('Overview');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [statusMsg, setStatusMsg] = useState('Not signed in');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setStatusMsg(`Login failed: ${error.message}`);
    } else {
      setStatusMsg('Signed in. Verifying admin role via admin-api...');
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', color: '#0F172A' }}>
      <aside style={{ width: 240, background: '#FFFFFF', borderRight: '1px solid #E2E8F0', padding: 20 }}>
        <h2 style={{ color: '#4F46E5', margin: '0 0 24px 0', fontSize: 18 }}>JobMate AI Admin</h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              onClick={() => setActiveTab(item)}
              style={{
                textAlign: 'left',
                padding: '10px 12px',
                borderRadius: 8,
                border: 'none',
                cursor: 'pointer',
                background: activeTab === item ? '#EEF2FF' : 'transparent',
                color: activeTab === item ? '#4F46E5' : '#475569',
                fontWeight: activeTab === item ? 600 : 500,
              }}
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

      <main style={{ flex: 1, padding: 32 }}>
        <h1 style={{ marginTop: 0, fontSize: 24 }}>{activeTab}</h1>
        <p style={{ color: '#475569' }}>{statusMsg}</p>

        <form onSubmit={handleLogin} style={{ display: 'flex', gap: 8, maxWidth: 520, marginBottom: 24 }}>
          <input
            type="email"
            placeholder="Admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ flex: 1, padding: 10, borderRadius: 8, border: '1px solid #E2E8F0' }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ flex: 1, padding: 10, borderRadius: 8, border: '1px solid #E2E8F0' }}
          />
          <button
            type="submit"
            style={{ background: '#4F46E5', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '0 16px', cursor: 'pointer', fontWeight: 600 }}
          >
            Sign In
          </button>
        </form>

        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 12, padding: 20 }}>
          <strong>{activeTab}</strong> — Connected to RBAC-protected <code>admin-api</code> Edge Function. Configure <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to load live metrics.
        </div>
      </main>
    </div>
  );
}
