import { Activity, Users, Trophy, DollarSign } from 'lucide-react';
import { player, tournaments, posts } from '../data/mock.js';

export default function Overview() {
  return (
    <div>
      <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '24px' }}>Dashboard Overview</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255,107,44,0.1)', color: 'var(--spark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Users size={24} />
          </div>
          <div>
            <div style={{ fontSize: '13px', color: 'var(--text-3)', fontWeight: '600', textTransform: 'uppercase' }}>Total Users</div>
            <div style={{ fontSize: '24px', fontWeight: '800' }}>14,782</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(46, 204, 113, 0.1)', color: '#2ecc71', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <DollarSign size={24} />
          </div>
          <div>
            <div style={{ fontSize: '13px', color: 'var(--text-3)', fontWeight: '600', textTransform: 'uppercase' }}>FC in Circulation</div>
            <div style={{ fontSize: '24px', fontWeight: '800' }}>1.2M</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(138, 43, 226, 0.1)', color: '#8A2BE2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Trophy size={24} />
          </div>
          <div>
            <div style={{ fontSize: '13px', color: 'var(--text-3)', fontWeight: '600', textTransform: 'uppercase' }}>Live Tournaments</div>
            <div style={{ fontSize: '24px', fontWeight: '800' }}>{tournaments.filter(t => t.status === 'live').length}</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255, 69, 0, 0.1)', color: '#FF4500', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Activity size={24} />
          </div>
          <div>
            <div style={{ fontSize: '13px', color: 'var(--text-3)', fontWeight: '600', textTransform: 'uppercase' }}>Open Tickets</div>
            <div style={{ fontSize: '24px', fontWeight: '800' }}>8</div>
          </div>
        </div>

      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        <div className="card">
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Recent Activity</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {posts.slice(0, 4).map(post => (
              <div key={post.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'var(--bg)', borderRadius: '8px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--spark-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', color: 'var(--spark)' }}>
                  {post.author.name.charAt(0)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: '600' }}>{post.author.name} <span style={{ color: 'var(--text-3)', fontWeight: 'normal' }}>posted a new update</span></div>
                  <div style={{ fontSize: '12px', color: 'var(--text-2)', marginTop: '4px' }}>{post.content.substring(0, 50)}...</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="card">
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>System Status</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '13px', fontWeight: '600' }}>PostgreSQL DB</span>
                <span style={{ fontSize: '13px', color: '#2ecc71' }}>Connected</span>
              </div>
              <div style={{ width: '100%', height: '6px', background: 'var(--bg)', borderRadius: '3px' }}>
                <div style={{ width: '100%', height: '100%', background: '#2ecc71', borderRadius: '3px' }}></div>
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '13px', fontWeight: '600' }}>Supabase Realtime</span>
                <span style={{ fontSize: '13px', color: '#2ecc71' }}>Active</span>
              </div>
              <div style={{ width: '100%', height: '6px', background: 'var(--bg)', borderRadius: '3px' }}>
                <div style={{ width: '100%', height: '100%', background: '#2ecc71', borderRadius: '3px' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
