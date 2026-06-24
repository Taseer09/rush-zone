import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Trophy, Wallet, LifeBuoy, Settings, Megaphone } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ width: '40px', height: '40px', background: 'var(--spark)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: '900', fontSize: '18px', letterSpacing: '1px' }}>RUSH ZONE</span>
          <span style={{ fontSize: '11px', color: 'var(--spark)', fontWeight: '600', textTransform: 'uppercase' }}>Admin Portal</span>
        </div>
      </div>

      <nav style={{ flex: 1, padding: '24px 0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <NavLink to="/overview" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={20} />
          Overview
        </NavLink>
        <NavLink to="/tournaments" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Trophy size={20} />
          Tournaments & Lobbies
        </NavLink>
        <NavLink to="/users" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Users size={20} />
          Users & Moderation
        </NavLink>
        <NavLink to="/financials" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Wallet size={20} />
          Financial Ledger
        </NavLink>
        <NavLink to="/support" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <LifeBuoy size={20} />
          Support & Disputes
        </NavLink>
        <NavLink to="/announcements" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Megaphone size={20} />
          Global Announcements
        </NavLink>
      </nav>

      <div style={{ padding: '24px', borderTop: '1px solid var(--border)' }}>
        <a href="#" className="nav-link" style={{ color: 'var(--text-3)' }}>
          <Settings size={20} />
          Settings
        </a>
      </div>
    </aside>
  );
}
