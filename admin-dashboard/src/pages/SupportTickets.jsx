import { useState } from 'react';
import { MessageSquare, CheckCircle, XCircle } from 'lucide-react';

export default function SupportTickets() {
  const [tickets] = useState([
    { id: 'TK-1029', user: 'PHANTOM', category: 'Tournament Dispute', status: 'open', time: '10 mins ago', evidence: true },
    { id: 'TK-1028', user: 'GHOST', category: 'Wallet / FC Issue', status: 'open', time: '1 hour ago', evidence: false },
    { id: 'TK-1027', user: 'VORTEX', category: 'Report a Cheater', status: 'open', time: '2 hours ago', evidence: true },
  ]);

  return (
    <div>
      <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '24px' }}>Support & Disputes</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
        
        {/* Open Column */}
        <div style={{ background: 'var(--bg-inset)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--spark)' }}>OPEN (Requires Action)</h3>
            <span style={{ background: 'rgba(255,107,44,0.1)', color: 'var(--spark)', padding: '2px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: '800' }}>3</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {tickets.map(t => (
              <div key={t.id} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px', padding: '16px', cursor: 'pointer', transition: 'border 0.2s' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '12px', fontWeight: '800', color: 'var(--text-3)' }}>{t.id}</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-2)' }}>{t.time}</span>
                </div>
                <div style={{ fontSize: '14px', fontWeight: '700', marginBottom: '4px' }}>{t.user}</div>
                <div style={{ fontSize: '13px', color: 'var(--text-2)', marginBottom: '12px' }}>{t.category}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {t.evidence && <span style={{ fontSize: '11px', background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '4px' }}>📎 Evidence</span>}
                  </div>
                  <button style={{ background: 'var(--spark)', color: '#FFF', border: 'none', borderRadius: '4px', padding: '6px 12px', fontSize: '12px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                    <MessageSquare size={14} /> Review
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resolved Column */}
        <div style={{ background: 'var(--bg-inset)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px', opacity: 0.7 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#2ecc71' }}>RESOLVED (Refunded)</h3>
            <span style={{ background: 'rgba(46, 204, 113, 0.1)', color: '#2ecc71', padding: '2px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: '800' }}>12</span>
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text-3)', textAlign: 'center', padding: '24px 0' }}>Tickets closed today.</div>
        </div>

        {/* Rejected Column */}
        <div style={{ background: 'var(--bg-inset)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px', opacity: 0.7 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-3)' }}>REJECTED (FC Kept)</h3>
            <span style={{ background: 'var(--bg)', color: 'var(--text-3)', padding: '2px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: '800' }}>4</span>
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text-3)', textAlign: 'center', padding: '24px 0' }}>Spam or invalid claims.</div>
        </div>

      </div>
    </div>
  );
}
