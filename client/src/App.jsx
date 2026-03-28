import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, FilePlus, FileText, ReceiptText, FolderOpen, 
  Tag, Database, Wallet, HardDrive, Lock, Unlock, Truck, Settings, Activity, Eye, EyeOff
} from 'lucide-react';
import Dashboard from './pages/Dashboard';
import BiltyEntry from './pages/BiltyEntry';
import BiltyList from './pages/BiltyList';
import VoucherCreate from './pages/VoucherCreate';
import VoucherDetail from './pages/VoucherDetail';
import VoucherList from './pages/VoucherList';
import AdminRates from './pages/AdminRates';
import AdminMaster from './pages/AdminMaster';
import AdminCash from './pages/AdminCash';
import AdminBackup from './pages/AdminBackup';
import AdminSettings from './pages/AdminSettings';
import AdminAudit from './pages/AdminAudit';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState('');
  const [showAdminPassword, setShowAdminPassword] = useState(false);

  // Auto-lock admin session after 15 mins of inactivity
  useEffect(() => {
    let timeoutId;

    const resetTimer = () => {
      clearTimeout(timeoutId);
      if (isAdmin) {
        timeoutId = setTimeout(() => {
          setIsAdmin(false);
          localStorage.removeItem('tms_token');
          alert('Admin session locked due to 15 minutes of inactivity.');
        }, 15 * 60 * 1000);
      }
    };

    if (isAdmin) {
      resetTimer();
      window.addEventListener('mousemove', resetTimer);
      window.addEventListener('keydown', resetTimer);
      window.addEventListener('click', resetTimer);
      window.addEventListener('scroll', resetTimer);
    }

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('keydown', resetTimer);
      window.removeEventListener('click', resetTimer);
      window.removeEventListener('scroll', resetTimer);
    };
  }, [isAdmin]);

  const handleAdminUnlock = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'admin', password: adminPassword }),
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem('tms_token', data.token);
        setIsAdmin(true);
        setShowAdminModal(false);
        setAdminPassword('');
        setAdminError('');
      } else {
        setAdminError('Invalid password');
      }
    } catch {
      setAdminError('Connection error');
    }
  };

  return (
    <BrowserRouter>
      <div className="app">
        <nav className="sidebar">
          <div
            className="logo"
            title={isAdmin ? 'Admin Mode Active' : 'TMS Application'}
          >
            <div className="logo-icon"><Truck size={24} /></div>
            <span className="logo-text">TMS</span>
            {isAdmin && <span className="admin-badge">ADMIN</span>}
          </div>

          <div className="nav-section">
            <div className="nav-label">Operations</div>
            <NavLink to="/" end className="nav-link">
              <span className="nav-icon"><LayoutDashboard size={18} /></span> Dashboard
            </NavLink>
            <NavLink to="/bilty/new" className="nav-link">
              <span className="nav-icon"><FilePlus size={18} /></span> New Bilty
            </NavLink>
            <NavLink to="/bilties" className="nav-link">
              <span className="nav-icon"><FileText size={18} /></span> Bilty List
            </NavLink>
            <NavLink to="/voucher/new" className="nav-link">
              <span className="nav-icon"><ReceiptText size={18} /></span> New Voucher
            </NavLink>
            <NavLink to="/vouchers" className="nav-link">
              <span className="nav-icon"><FolderOpen size={18} /></span> Vouchers
            </NavLink>
          </div>

          {isAdmin && (
            <div className="nav-section">
              <div className="nav-label">Admin</div>
              <NavLink to="/admin/rates" className="nav-link">
                <span className="nav-icon"><Tag size={18} /></span> Rates
              </NavLink>
              <NavLink to="/admin/master" className="nav-link">
                <span className="nav-icon"><Database size={18} /></span> Master Data
              </NavLink>
              <NavLink to="/admin/cash" className="nav-link">
                <span className="nav-icon"><Wallet size={18} /></span> Cash Recovery
              </NavLink>
              <NavLink to="/admin/backup" className="nav-link">
                <span className="nav-icon"><HardDrive size={18} /></span> Backup
              </NavLink>
              <NavLink to="/admin/audit" className="nav-link">
                <span className="nav-icon"><Activity size={18} /></span> Audit Logs
              </NavLink>
              <NavLink to="/admin/settings" className="nav-link">
                <span className="nav-icon"><Settings size={18} /></span> Settings
              </NavLink>
            </div>
          )}

          <div style={{ padding: '0 1rem', marginBottom: '1rem', marginTop: 'auto' }}>
            {isAdmin ? (
              <button className="logout-btn" onClick={() => {
                setIsAdmin(false);
                localStorage.removeItem('tms_token');
              }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <Lock size={18} /> Lock Admin
              </button>
            ) : (
              <button className="logout-btn" onClick={() => setShowAdminModal(true)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <Unlock size={18} /> Unlock Admin
              </button>
            )}
          </div>
        </nav>

        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/bilty/new" element={<BiltyEntry />} />
            <Route path="/bilty/edit/:id" element={<BiltyEntry />} />
            <Route path="/bilties" element={<BiltyList />} />
            <Route path="/voucher/new" element={<VoucherCreate />} />
            <Route path="/vouchers" element={<VoucherList />} />
            <Route path="/voucher/:id" element={<VoucherDetail />} />
            {isAdmin && (
              <Route element={<ProtectedRoute adminOnly={true} />}>
                <Route path="/admin/rates" element={<AdminRates />} />
                <Route path="/admin/master" element={<AdminMaster />} />
                <Route path="/admin/cash" element={<AdminCash />} />
                <Route path="/admin/backup" element={<AdminBackup />} />
                <Route path="/admin/audit" element={<AdminAudit />} />
                <Route path="/admin/settings" element={<AdminSettings />} />
              </Route>
            )}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        {/* Admin Password Modal */}
        {showAdminModal && (
          <div className="modal-overlay" onClick={() => setShowAdminModal(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Lock size={20} /> Admin Access</h3>
              <p>Enter admin password to unlock management features.</p>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input
                  type={showAdminPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAdminUnlock()}
                  autoFocus
                  style={{ width: '100%', paddingRight: '40px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowAdminPassword(p => !p)}
                  style={{ position: 'absolute', right: '10px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 0, display: 'flex' }}
                >
                  {showAdminPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {adminError && <div className="error-msg">{adminError}</div>}
              <div className="modal-actions">
                <button className="btn-secondary" onClick={() => setShowAdminModal(false)}>Cancel</button>
                <button className="btn-primary" onClick={handleAdminUnlock}>Unlock</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;
