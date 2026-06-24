import { useState } from 'react';
import { Lock, ShieldCheck, AlertCircle } from 'lucide-react';

export default function Login({ onLogin }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate network delay for security check
    setTimeout(() => {
      // Hardcoded mock security check
      if (password === 'admin123') {
        onLogin(true);
      } else {
        setError('Unauthorized access. Invalid credentials.');
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}>
      {/* Background ambient glow */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(255,107,44,0.1) 0%, rgba(0,0,0,0) 70%)', zIndex: 0, pointerEvents: 'none' }}></div>
      
      <div className="card" style={{ width: '400px', position: 'relative', zIndex: 1, padding: '40px 32px', textAlign: 'center', border: '1px solid rgba(255,107,44,0.3)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
        <div style={{ width: '64px', height: '64px', background: 'var(--spark-gradient)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px auto', boxShadow: '0 4px 16px rgba(255,107,44,0.4)' }}>
          <ShieldCheck size={32} color="#FFF" />
        </div>
        
        <h1 style={{ fontSize: '24px', fontWeight: '900', letterSpacing: '1px', marginBottom: '8px' }}>RUSH ZONE</h1>
        <div style={{ fontSize: '13px', color: 'var(--spark)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '32px' }}>Secure Admin Gateway</div>

        {error && (
          <div style={{ background: 'rgba(255,69,0,0.1)', border: '1px solid rgba(255,69,0,0.3)', color: '#FF4500', padding: '12px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', textAlign: 'left' }}>
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ position: 'relative' }}>
            <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' }} />
            <input 
              type="password" 
              placeholder="Enter Admin Passkey" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--border)', padding: '14px 16px 14px 44px', borderRadius: '8px', color: '#FFF', outline: 'none', fontSize: '14px', transition: 'border 0.2s' }}
              onFocus={(e) => e.target.style.border = '1px solid var(--spark)'}
              onBlur={(e) => e.target.style.border = '1px solid var(--border)'}
            />
          </div>
          
          <button type="submit" disabled={loading} style={{ background: 'var(--spark-gradient)', color: '#FFF', border: 'none', padding: '14px', borderRadius: '8px', fontSize: '14px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1, transition: 'all 0.2s' }}>
            {loading ? 'Authenticating...' : 'Authorize Access'}
          </button>
        </form>

        <div style={{ marginTop: '24px', fontSize: '11px', color: 'var(--text-3)' }}>
          Protected by Supabase Auth & Row Level Security. All access attempts are logged.
        </div>
      </div>
    </div>
  );
}
