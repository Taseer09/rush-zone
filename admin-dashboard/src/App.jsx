import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Overview from './pages/Overview';
import Users from './pages/Users';
import Tournaments from './pages/Tournaments';
import Financials from './pages/Financials';
import SupportTickets from './pages/SupportTickets';
import Announcements from './pages/Announcements';
import Login from './pages/Login';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <Login onLogin={setIsAuthenticated} />;
  }

  return (
    <BrowserRouter>
      <div className="admin-layout">
        <Sidebar />
        <main className="main-content">
          <div className="topbar">
            <h2 style={{ fontSize: '18px', fontWeight: '800', letterSpacing: '1px' }}>RUSH ZONE <span style={{ color: 'var(--spark)' }}>ADMIN</span></h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--spark-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>👑</div>
              <span style={{ fontWeight: '600', fontSize: '14px' }}>TASEER</span>
            </div>
          </div>
          <div className="page-content">
            <Routes>
              <Route path="/" element={<Navigate to="/overview" replace />} />
              <Route path="/overview" element={<Overview />} />
              <Route path="/users" element={<Users />} />
              <Route path="/tournaments" element={<Tournaments />} />
              <Route path="/financials" element={<Financials />} />
              <Route path="/support" element={<SupportTickets />} />
              <Route path="/announcements" element={<Announcements />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
