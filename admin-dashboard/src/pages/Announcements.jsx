import { useState } from 'react';
import { Send, Image as ImageIcon, Pin, Megaphone, ShieldAlert, FileText } from 'lucide-react';

export default function Announcements() {
  const [content, setContent] = useState('');
  const [type, setType] = useState('announcement');
  const [isPinned, setIsPinned] = useState(false);

  const handlePost = (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    // Build the payload mapping to the mock.js structure
    const payload = {
      action: 'NEW_ANNOUNCEMENT',
      post: {
        id: 'p_' + Date.now(),
        type: type, // 'announcement', 'rule', or 'warning'
        pinned: isPinned,
        timestamp: Date.now(),
        content: content,
        likes: 0,
        comments: 0,
        shares: 0,
        author: {
          name: 'TASEER',
          emoji: '',
          is_official: true,
          clan: 'ADMIN',
          rank: {
            name: 'Supernova', tier: 'I',
            bg: 'linear-gradient(135deg, #00e5ff, #2979ff)',
            emblem: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="url(#nova-grad)"><defs><linearGradient id="nova-grad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#00e5ff"/><stop offset="100%" stop-color="#2979ff"/></linearGradient></defs><path d="M12 2L13.5 9.5L21 11L14.5 13.5L15.5 21L12 16L8.5 21L9.5 13.5L3 11L10.5 9.5L12 2z"/><circle cx="12" cy="12" r="3" fill="#fff"/></svg>`
          }
        }
      }
    };

    // Send to Sync Server
    try {
      const ws = new WebSocket('ws://localhost:8080');
      ws.onopen = () => {
        ws.send(JSON.stringify(payload));
        alert('Broadcast successfully beamed to Mobile App!');
        setContent('');
        setIsPinned(false);
        ws.close();
      };
      ws.onerror = () => {
        alert('Sync server is offline. Please start node sync-server.js');
      };
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '24px' }}>Global Announcements</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        
        {/* Creation Form */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '700' }}>Create New Post</h2>
          
          <div style={{ display: 'flex', gap: '12px' }}>
            <button 
              onClick={() => setType('announcement')}
              style={{ flex: 1, padding: '12px', borderRadius: '8px', border: type === 'announcement' ? '1px solid var(--spark)' : '1px solid var(--border)', background: type === 'announcement' ? 'rgba(255,107,44,0.1)' : 'var(--bg)', color: type === 'announcement' ? 'var(--spark)' : 'var(--text)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer', fontWeight: '600' }}
            >
              <Megaphone size={16} /> Announcement
            </button>
            <button 
              onClick={() => setType('rule')}
              style={{ flex: 1, padding: '12px', borderRadius: '8px', border: type === 'rule' ? '1px solid #00C6FF' : '1px solid var(--border)', background: type === 'rule' ? 'rgba(0,198,255,0.1)' : 'var(--bg)', color: type === 'rule' ? '#00C6FF' : 'var(--text)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer', fontWeight: '600' }}
            >
              <FileText size={16} /> Rule Update
            </button>
            <button 
              onClick={() => setType('warning')}
              style={{ flex: 1, padding: '12px', borderRadius: '8px', border: type === 'warning' ? '1px solid #FF4500' : '1px solid var(--border)', background: type === 'warning' ? 'rgba(255,69,0,0.1)' : 'var(--bg)', color: type === 'warning' ? '#FF4500' : 'var(--text)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer', fontWeight: '600' }}
            >
              <ShieldAlert size={16} /> Warning
            </button>
          </div>

          <textarea 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your official message to the community..."
            style={{ width: '100%', minHeight: '150px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '8px', padding: '16px', color: 'var(--text)', fontSize: '14px', resize: 'vertical', outline: 'none', fontFamily: 'var(--font-sans)' }}
            onFocus={(e) => e.target.style.border = '1px solid var(--spark)'}
            onBlur={(e) => e.target.style.border = '1px solid var(--border)'}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '16px' }}>
              <button style={{ background: 'transparent', border: 'none', color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontWeight: '600' }}>
                <ImageIcon size={18} /> Attach Image
              </button>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: isPinned ? 'var(--spark)' : 'var(--text-3)', cursor: 'pointer', fontWeight: '600' }}>
                <input type="checkbox" checked={isPinned} onChange={() => setIsPinned(!isPinned)} style={{ display: 'none' }} />
                <Pin size={18} /> Pin to Top
              </label>
            </div>
            
            <button onClick={handlePost} disabled={!content.trim()} style={{ background: content.trim() ? 'var(--spark-gradient)' : 'var(--bg-active)', color: content.trim() ? '#FFF' : 'var(--text-3)', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px', cursor: content.trim() ? 'pointer' : 'not-allowed', transition: 'all 0.2s' }}>
              <Send size={16} /> Broadcast
            </button>
          </div>
        </div>

        {/* Mobile Preview */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-3)' }}>Mobile Feed Preview</h3>
          <div style={{ width: '100%', maxWidth: '350px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '16px', padding: '16px', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--spark-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800' }}>👑</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '14px', fontWeight: '800' }}>TASEER</span>
                  <ShieldAlert size={14} color="var(--spark)" />
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-2)' }}>just now • Official {type.charAt(0).toUpperCase() + type.slice(1)}</div>
              </div>
              {isPinned && <Pin size={14} color="var(--spark)" />}
            </div>
            <div style={{ fontSize: '14px', lineHeight: '1.5', whiteSpace: 'pre-wrap', color: 'var(--text)' }}>
              {content || 'Your text will appear here...'}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
