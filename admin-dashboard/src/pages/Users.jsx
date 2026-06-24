import { useState, useEffect } from 'react';
import { Search, ShieldAlert, ShieldCheck, User as UserIcon, X, DollarSign, Activity } from 'lucide-react';
import { officialAdmin, legendAdmin, player } from '../data/mock.js';
import Moderation from './Moderation';

export default function Users() {
  const [activeSubTab, setActiveSubTab] = useState('users');
  const [users, setUsers] = useState([
    { ...officialAdmin, status: 'active', infractions: [] },
    { ...legendAdmin, status: 'active', infractions: [] },
    { ...player, status: 'active', infractions: [] },
    { id: 'usr_ghost', gamertag: 'GHOST', uid: '12345678', follower_count: 340, level: 12, is_verified: false, is_official: false, role: 'player', status: 'active', infractions: [{ date: 'May 20, 2026', type: 'Toxicity', tier: 'Warning', reason: 'Abusive language in global chat.', admin: 'Auto-Mod' }] },
    { id: 'usr_nova', gamertag: 'NOVA', uid: '87654321', follower_count: 890, level: 25, is_verified: true, is_official: false, role: 'player', status: 'active', infractions: [] },
  ]);

  const [selectedUser, setSelectedUser] = useState(null);
  const [fcAmount, setFcAmount] = useState('');
  
  // Real-time ticking clock to drive live countdowns
  const [time, setTime] = useState(Date.now());

  // Derive activeSelectedUser directly from users to guarantee flawless synchronization
  const activeSelectedUser = selectedUser ? users.find(u => u.id === selectedUser.id) : null;

  // Penalty System State
  const [penaltyTarget, setPenaltyTarget] = useState(null);
  const [penaltyForm, setPenaltyForm] = useState({ type: 'Toxicity', tier: 'Tier 1 (Warning)', duration: '10 Seconds', reason: '' });

  // Live ticking timer that drives auto-unban checks and updates countdown animations
  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      setTime(now);

      setUsers(prev => {
        let changed = false;
        const next = prev.map(u => {
          if (u.status === 'suspended' && u.unbanTimestamp && now >= u.unbanTimestamp) {
            changed = true;
            const autoLiftLog = {
              date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              type: 'Penalty Lifted',
              tier: 'Automatic System',
              reason: 'Suspension duration completed. Account automatically restored.',
              admin: 'System'
            };
            return {
              ...u,
              status: 'active',
              unbanTimestamp: undefined,
              infractions: [...(u.infractions || []), autoLiftLog]
            };
          }
          return u;
        });
        return changed ? next : prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format countdowns cleanly with seconds support for quick verification
  const formatCountdown = (unbanTimestamp) => {
    const remaining = unbanTimestamp - time;
    if (remaining <= 0) return '0s';
    
    const seconds = Math.floor((remaining / 1000) % 60);
    const minutes = Math.floor((remaining / (1000 * 60)) % 60);
    const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24);
    const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
    
    const parts = [];
    if (days > 0) parts.push(`${days}d`);
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0) parts.push(`${minutes}m`);
    if (seconds > 0 || parts.length === 0) parts.push(`${seconds}s`);
    
    return parts.join(' ');
  };

  const openPenaltyModal = (user) => {
    setPenaltyTarget(user);
    setPenaltyForm({ type: 'Toxicity', tier: 'Tier 1 (Warning)', duration: '10 Seconds', reason: '' });
  };

  const handleIssuePenalty = (e) => {
    e.preventDefault();
    const isSuspension = penaltyForm.tier === 'Tier 3 (Suspension)';
    
    let durationMs = 0;
    if (isSuspension) {
      if (penaltyForm.duration === '10 Seconds') durationMs = 10 * 1000;
      else if (penaltyForm.duration === '30 Seconds') durationMs = 30 * 1000;
      else if (penaltyForm.duration === '1 Minute') durationMs = 60 * 1000;
      else if (penaltyForm.duration === '24 Hours') durationMs = 24 * 60 * 60 * 1000;
      else if (penaltyForm.duration === '3 Days') durationMs = 3 * 24 * 60 * 60 * 1000;
      else if (penaltyForm.duration === '7 Days') durationMs = 7 * 24 * 60 * 60 * 1000;
      else if (penaltyForm.duration === '30 Days') durationMs = 30 * 24 * 60 * 60 * 1000;
    }

    const unbanTime = isSuspension ? Date.now() + durationMs : undefined;

    const newInfraction = {
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      type: penaltyForm.type,
      tier: isSuspension ? `Tier 3 (Suspension: ${penaltyForm.duration})` : penaltyForm.tier,
      reason: penaltyForm.reason,
      admin: 'Supervisor'
    };

    setUsers(prev => prev.map(u => {
      if (u.id === penaltyTarget.id) {
        let newStatus = u.status;
        if (penaltyForm.tier === 'Tier 4 (Permanent Ban)') newStatus = 'banned';
        else if (penaltyForm.tier === 'Tier 3 (Suspension)') newStatus = 'suspended';
        
        return { 
          ...u, 
          status: newStatus,
          unbanTimestamp: unbanTime,
          infractions: [...(u.infractions || []), newInfraction]
        };
      }
      return u;
    }));
    
    setPenaltyTarget(null);
    alert(`Penalty successfully issued to ${penaltyTarget.gamertag}.`);
  };

  const handleGrantFc = () => {
    if(!fcAmount) return;
    alert(`Successfully injected ${fcAmount} FC to ${activeSelectedUser.gamertag}'s wallet.`);
    setFcAmount('');
  };

  const handleDeductFc = () => {
    if(!fcAmount) return;
    alert(`Successfully deducted ${fcAmount} FC from ${activeSelectedUser.gamertag}'s wallet.`);
    setFcAmount('');
  };

  const handleStripVerification = () => {
    if(confirm(`Are you sure you want to revoke ${activeSelectedUser.gamertag}'s Verification Badge?`)) {
      setUsers(prev => prev.map(u => u.id === activeSelectedUser.id ? { ...u, is_verified: false } : u));
    }
  };

  const handleLiftPenalty = () => {
    if(confirm(`Are you sure you want to lift the penalty and restore ${activeSelectedUser.gamertag}'s account?`)) {
      const liftLog = {
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        type: 'Penalty Lifted',
        tier: 'Admin Override',
        reason: 'Manual unban/unsuspend issued by Supervisor.',
        admin: 'Supervisor'
      };
      
      setUsers(prev => prev.map(u => u.id === activeSelectedUser.id ? { 
        ...u, 
        status: 'active',
        unbanTimestamp: undefined,
        infractions: [...(u.infractions || []), liftLog]
      } : u));
    }
  };

  return (
    <div>
      {/* Navigation sub-tabs at the top */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border)', marginBottom: '28px' }}>
        <button 
          onClick={() => setActiveSubTab('users')} 
          style={{ padding: '12px 20px', background: 'transparent', border: 'none', color: activeSubTab === 'users' ? 'var(--spark)' : 'var(--text-3)', borderBottom: activeSubTab === 'users' ? '2px solid var(--spark)' : '2px solid transparent', cursor: 'pointer', fontWeight: '700', fontSize: '14px', transition: 'all 0.2s' }}
        >
          User Accounts
        </button>
        <button 
          onClick={() => setActiveSubTab('moderation')} 
          style={{ padding: '12px 20px', background: 'transparent', border: 'none', color: activeSubTab === 'moderation' ? 'var(--spark)' : 'var(--text-3)', borderBottom: activeSubTab === 'moderation' ? '2px solid var(--spark)' : '2px solid transparent', cursor: 'pointer', fontWeight: '700', fontSize: '14px', transition: 'all 0.2s' }}
        >
          Content Moderation
        </button>
      </div>

      {activeSubTab === 'moderation' ? (
        <Moderation />
      ) : (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h1 style={{ fontSize: '24px', fontWeight: '800' }}>User Management</h1>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' }} />
              <input 
                type="text" 
                placeholder="Search gamertag or UID..." 
                style={{ background: 'var(--bg-inset)', border: '1px solid var(--border)', padding: '10px 16px 10px 40px', borderRadius: '8px', color: 'var(--text)', outline: 'none', width: '300px' }}
              />
            </div>
          </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--bg-active)', textAlign: 'left' }}>
              <th style={{ padding: '16px', fontWeight: '600', fontSize: '13px', color: 'var(--text-3)', borderBottom: '1px solid var(--border)' }}>GAMERTAG</th>
              <th style={{ padding: '16px', fontWeight: '600', fontSize: '13px', color: 'var(--text-3)', borderBottom: '1px solid var(--border)' }}>UID</th>
              <th style={{ padding: '16px', fontWeight: '600', fontSize: '13px', color: 'var(--text-3)', borderBottom: '1px solid var(--border)' }}>LEVEL</th>
              <th style={{ padding: '16px', fontWeight: '600', fontSize: '13px', color: 'var(--text-3)', borderBottom: '1px solid var(--border)' }}>ROLE</th>
              <th style={{ padding: '16px', fontWeight: '600', fontSize: '13px', color: 'var(--text-3)', borderBottom: '1px solid var(--border)' }}>STATUS</th>
              <th style={{ padding: '16px', fontWeight: '600', fontSize: '13px', color: 'var(--text-3)', borderBottom: '1px solid var(--border)' }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: '700' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {u.gamertag}
                    {u.is_verified && <ShieldCheck size={16} color="var(--spark)" />}
                  </div>
                </td>
                <td style={{ padding: '16px', color: 'var(--text-2)' }}>{u.uid || 'N/A'}</td>
                <td style={{ padding: '16px' }}>{u.level}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{ 
                    padding: '4px 8px', 
                    borderRadius: '4px', 
                    fontSize: '11px', 
                    fontWeight: '700', 
                    textTransform: 'uppercase',
                    background: u.role === 'admin' ? 'rgba(255,107,44,0.1)' : 'var(--bg)',
                    color: u.role === 'admin' ? 'var(--spark)' : 'var(--text-2)'
                  }}>
                    {u.role || 'Player'}
                  </span>
                </td>
                <td style={{ padding: '16px' }}>
                  {u.status === 'active' ? (
                    <span style={{ color: '#2ecc71', fontSize: '12px', fontWeight: '600' }}>Active</span>
                  ) : u.status === 'suspended' ? (
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ color: '#FFD700', fontSize: '12px', fontWeight: '700' }}>Suspended</span>
                      {u.unbanTimestamp && (
                        <span style={{ fontSize: '10px', color: 'var(--text-3)', marginTop: '2px', fontFamily: 'monospace' }}>
                          Ends in: {formatCountdown(u.unbanTimestamp)}
                        </span>
                      )}
                    </div>
                  ) : (
                    <span style={{ color: '#FF4500', fontSize: '12px', fontWeight: '600' }}>Banned</span>
                  )}
                </td>
                <td style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={() => setSelectedUser(u)} style={{ background: 'var(--bg)', color: '#00C6FF', border: '1px solid rgba(0,198,255,0.3)', borderRadius: '4px', padding: '6px 12px', fontSize: '12px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <UserIcon size={14} /> Profile
                    </button>
                    {!u.is_official && u.status !== 'banned' && (
                      <button onClick={() => openPenaltyModal(u)} style={{ background: 'rgba(255,69,0,0.1)', border: '1px solid rgba(255,69,0,0.3)', padding: '6px 12px', borderRadius: '4px', color: '#FF4500', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <ShieldAlert size={14} /> Penalize
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* God View Profile Modal */}
      {activeSelectedUser && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div className="card" style={{ width: '500px', maxHeight: '90vh', display: 'flex', flexDirection: 'column', padding: 0 }}>
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', background: 'var(--bg-active)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'linear-gradient(135deg, var(--spark), #FFD700)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: '900', color: '#000' }}>
                  {activeSelectedUser.gamertag.charAt(0)}
                </div>
                <div>
                  <h2 style={{ fontSize: '20px', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {activeSelectedUser.gamertag}
                    {activeSelectedUser.is_verified && <ShieldCheck size={18} color="var(--spark)" />}
                  </h2>
                  <div style={{ fontSize: '13px', color: 'var(--text-3)', marginTop: '4px' }}>UID: {activeSelectedUser.uid} • Level {activeSelectedUser.level}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                {activeSelectedUser.is_verified && (
                  <button onClick={handleStripVerification} style={{ background: 'rgba(255, 69, 0, 0.1)', border: '1px solid rgba(255, 69, 0, 0.3)', color: '#FF4500', padding: '8px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}>
                    Strip Verification
                  </button>
                )}
                <button onClick={() => setSelectedUser(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-3)', cursor: 'pointer' }}><X size={24} /></button>
              </div>
            </div>
            
            {(activeSelectedUser.status === 'banned' || activeSelectedUser.status === 'suspended') && (
              <div style={{ padding: '16px 24px', background: 'rgba(255, 69, 0, 0.1)', borderBottom: '1px solid rgba(255,69,0,0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ color: '#FF4500', fontWeight: '800', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}><ShieldAlert size={16}/> ACCOUNT RESTRICTED</div>
                  <div style={{ color: 'var(--text-2)', fontSize: '12px', marginTop: '2px' }}>
                    {activeSelectedUser.status === 'suspended' ? (
                      <span>Suspended. Auto-unbans in: <strong style={{ color: '#FFD700', fontFamily: 'monospace' }}>{activeSelectedUser.unbanTimestamp ? formatCountdown(activeSelectedUser.unbanTimestamp) : '0s'}</strong></span>
                    ) : (
                      'This account is permanently banned.'
                    )}
                  </div>
                </div>
                <button onClick={handleLiftPenalty} style={{ background: '#FF4500', color: '#FFF', border: 'none', padding: '8px 16px', borderRadius: '6px', fontSize: '12px', fontWeight: '800', cursor: 'pointer' }}>
                  Lift Penalty (Unban)
                </button>
              </div>
            )}
            
            <div style={{ padding: '24px', flex: 1, overflowY: 'auto' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                <div style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px' }}>
                  <div style={{ fontSize: '12px', color: 'var(--text-2)', fontWeight: '700', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <DollarSign size={14} color="#2ecc71" /> WALLET BALANCE
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: '900' }}>1,500 FC</div>
                </div>
                <div style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px' }}>
                  <div style={{ fontSize: '12px', color: 'var(--text-2)', fontWeight: '700', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Activity size={14} color="#00C6FF" /> CURRENT MMR
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: '900' }}>2,450</div>
                </div>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: '800', marginBottom: '12px', color: 'var(--text-2)' }}>MANUAL BALANCE OVERRIDE</h3>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <input 
                    type="number" 
                    placeholder="Amount (FC)" 
                    value={fcAmount}
                    onChange={(e) => setFcAmount(e.target.value)}
                    style={{ flex: 1, background: 'var(--bg)', border: '1px solid var(--border)', padding: '10px 16px', borderRadius: '8px', color: 'var(--text)', outline: 'none' }}
                  />
                  <button onClick={handleGrantFc} style={{ background: 'rgba(46, 204, 113, 0.1)', color: '#2ecc71', border: '1px solid rgba(46, 204, 113, 0.3)', borderRadius: '8px', padding: '0 16px', fontWeight: '700', cursor: 'pointer' }}>Grant</button>
                  <button onClick={handleDeductFc} style={{ background: 'rgba(255, 69, 0, 0.1)', color: '#FF4500', border: '1px solid rgba(255, 69, 0, 0.3)', borderRadius: '8px', padding: '0 16px', fontWeight: '700', cursor: 'pointer' }}>Deduct</button>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '14px', fontWeight: '800', marginBottom: '12px', color: 'var(--text-2)' }}>RECENT TRANSACTIONS</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'var(--bg)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: '700' }}>Deposit via Easypaisa</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-3)', marginTop: '2px' }}>May 28, 2026</div>
                    </div>
                    <div style={{ color: '#2ecc71', fontWeight: '800' }}>+1000 FC</div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'var(--bg)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: '700' }}>1v1 Match Fee</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-3)', marginTop: '2px' }}>May 27, 2026</div>
                    </div>
                    <div style={{ color: '#FF4500', fontWeight: '800' }}>-500 FC</div>
                  </div>
                </div>
              </div>

              {/* Rap Sheet Section */}
              <div style={{ marginTop: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <ShieldAlert size={16} color="#FF4500" />
                  <h3 style={{ fontSize: '14px', fontWeight: '800', color: 'var(--text-2)' }}>RAP SHEET (INFRACTIONS)</h3>
                </div>
                
                {(!activeSelectedUser.infractions || activeSelectedUser.infractions.length === 0) ? (
                  <div style={{ padding: '20px', background: 'var(--bg)', borderRadius: '8px', border: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-3)', fontSize: '13px' }}>
                    This user has a clean record.
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {activeSelectedUser.infractions.map((inf, i) => (
                      <div key={i} style={{ padding: '16px', background: 'var(--bg)', borderRadius: '8px', border: '1px solid rgba(255, 69, 0, 0.2)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                          <span style={{ fontSize: '13px', fontWeight: '800', color: '#FF4500' }}>{inf.tier}: {inf.type}</span>
                          <span style={{ fontSize: '11px', color: 'var(--text-3)' }}>{inf.date}</span>
                        </div>
                        <p style={{ fontSize: '13px', color: 'var(--text-2)', lineHeight: '1.5' }}>"{inf.reason}"</p>
                        <div style={{ fontSize: '11px', color: 'var(--text-3)', marginTop: '8px' }}>Issued by: {inf.admin}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Penalty Modal */}
      {penaltyTarget && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
          <div className="card" style={{ width: '450px', padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#FF4500', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldAlert size={20} /> Issue Penalty
              </h2>
              <button type="button" onClick={() => setPenaltyTarget(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-3)', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            
            <div style={{ marginBottom: '20px', fontSize: '13px', color: 'var(--text-2)' }}>
              Targeting: <span style={{ fontWeight: '800', color: 'var(--text)' }}>{penaltyTarget.gamertag}</span>
            </div>

            <form onSubmit={handleIssuePenalty} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: 'var(--text-2)', marginBottom: '8px' }}>INFRACTION TYPE</label>
                <select value={penaltyForm.type} onChange={e => setPenaltyForm({...penaltyForm, type: e.target.value})} style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', padding: '10px 12px', borderRadius: '6px', color: 'var(--text)', outline: 'none' }}>
                  <option value="Toxicity">Toxicity / Harassment</option>
                  <option value="Match Dodging">Match Dodging</option>
                  <option value="Suspected Cheating">Suspected Cheating (Review)</option>
                  <option value="Escrow Fraud">Escrow Fraud</option>
                </select>
              </div>
              
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: 'var(--text-2)', marginBottom: '8px' }}>PENALTY TIER</label>
                <select value={penaltyForm.tier} onChange={e => setPenaltyForm({...penaltyForm, tier: e.target.value})} style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', padding: '10px 12px', borderRadius: '6px', color: 'var(--text)', outline: 'none' }}>
                  <option value="Tier 1 (Warning)">Tier 1: Official Warning (No Restriction)</option>
                  <option value="Tier 2 (Chat Mute)">Tier 2: 24-Hour Chat Mute</option>
                  <option value="Tier 3 (Suspension)">Tier 3: Temporary Suspension (App Lock)</option>
                  <option value="Tier 4 (Permanent Ban)">Tier 4: Permanent Ban</option>
                </select>
              </div>

              {penaltyForm.tier === 'Tier 3 (Suspension)' && (
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: 'var(--text-2)', marginBottom: '8px' }}>SUSPENSION DURATION</label>
                  <select value={penaltyForm.duration} onChange={e => setPenaltyForm({...penaltyForm, duration: e.target.value})} style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', padding: '10px 12px', borderRadius: '6px', color: 'var(--text)', outline: 'none' }}>
                    <option value="10 Seconds">10 Seconds (Quick Test)</option>
                    <option value="30 Seconds">30 Seconds (Quick Test)</option>
                    <option value="1 Minute">1 Minute (Quick Test)</option>
                    <option value="24 Hours">24 Hours</option>
                    <option value="3 Days">3 Days</option>
                    <option value="7 Days">7 Days</option>
                    <option value="30 Days">30 Days</option>
                  </select>
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: 'var(--text-2)', marginBottom: '8px' }}>REASON (Sent to User)</label>
                <textarea required value={penaltyForm.reason} onChange={e => setPenaltyForm({...penaltyForm, reason: e.target.value})} placeholder="Explain the exact reason for this penalty..." rows={3} style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', padding: '10px 12px', borderRadius: '6px', color: 'var(--text)', outline: 'none', resize: 'vertical' }} />
              </div>

              <button type="submit" style={{ background: '#FF4500', color: '#FFF', border: 'none', padding: '14px', borderRadius: '8px', fontSize: '14px', fontWeight: '800', cursor: 'pointer', marginTop: '8px' }}>
                Apply Penalty
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )}
</div>
);
}
