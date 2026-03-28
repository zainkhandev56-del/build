import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileStack, BadgeDollarSign, FolderOpen, Clock, FilePlus, ReceiptText, FileText, TrendingUp } from 'lucide-react';
import { biltiesAPI, vouchersAPI } from '../services/api';
import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState({ todayBilties: 0, totalRentToday: 0, pendingRecovery: 0, openVouchers: 0 });
  const [weeklyData, setWeeklyData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    try {
      const today = new Date();
      const todayStr = today.toISOString().split('T')[0];

      // Get date 7 days ago
      const weekAgo = new Date(today);
      weekAgo.setDate(weekAgo.getDate() - 6);
      const weekAgoStr = weekAgo.toISOString().split('T')[0];

      const [biltiesRes, vouchersRes, weekBiltiesRes] = await Promise.all([
        biltiesAPI.list({ dateFrom: todayStr, dateTo: todayStr, limit: 100000 }),
        vouchersAPI.list({ limit: 100000 }),
        biltiesAPI.list({ dateFrom: weekAgoStr, dateTo: todayStr, limit: 100000 }),
      ]);

      const todayBiltiesData = biltiesRes.data.data || [];
      const vouchersData = vouchersRes.data.data || [];
      const weekBiltiesData = weekBiltiesRes.data.data || [];

      const todayBilties = todayBiltiesData.length;
      const totalRentToday = todayBiltiesData.reduce((sum, b) => sum + parseFloat(b.rent || 0), 0);
      const openVouchers = vouchersData.filter(v => v.status === 'OPEN').length;
      const pendingRecovery = vouchersData
        .filter(v => v.cashRecovery?.status !== 'PAID')
        .reduce((sum, v) => sum + parseFloat(v.cashRecovery?.remaining || 0), 0);

      setStats({ todayBilties, totalRentToday, pendingRecovery, openVouchers });

      // Build weekly data for charts
      const dayMap = {};
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      for (let i = 0; i < 7; i++) {
        const d = new Date(weekAgo);
        d.setDate(d.getDate() + i);
        const key = d.toISOString().split('T')[0];
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        dayMap[key] = { day: d.getDate() + ' ' + monthNames[d.getMonth()], bilties: 0, revenue: 0 };
      }

      weekBiltiesData.forEach(b => {
        const key = new Date(b.biltyDate).toISOString().split('T')[0];
        if (dayMap[key]) {
          dayMap[key].bilties += 1;
          dayMap[key].revenue += parseFloat(b.rent || 0);
        }
      });

      setWeeklyData(Object.values(dayMap));
    } catch (err) {
      console.error('Failed to load stats:', err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="loading">Loading dashboard...</div>;

  const chartTooltipStyle = { 
    backgroundColor: 'var(--bg-card)', 
    border: '1px solid var(--border)', 
    borderRadius: 8, 
    fontSize: 12,
    color: 'var(--text-primary)',
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Transport Management System Overview</p>
      </div>

      <div className="card-grid" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-icon"><FileStack size={20} /></div>
          <div className="stat-value">{stats.todayBilties}</div>
          <div className="stat-label">Today's Bilties</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon"><BadgeDollarSign size={20} /></div>
          <div className="stat-value">₨ {stats.totalRentToday.toLocaleString()}</div>
          <div className="stat-label">Today's Rent</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon"><FolderOpen size={20} /></div>
          <div className="stat-value">{stats.openVouchers}</div>
          <div className="stat-label">Open Vouchers</div>
        </div>
        <Link to="/admin/cash" className="stat-card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="stat-icon"><Clock size={20} /></div>
          <div className="stat-value">₨ {stats.pendingRecovery.toLocaleString()}</div>
          <div className="stat-label">Pending Recovery</div>
        </Link>
      </div>

      {/* Charts Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        <div className="card">
          <h3 style={{ fontSize: 14, margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <FileStack size={16} /> Weekly Bilty Volume
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Bar dataKey="bilties" name="Bilties" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 14, margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <TrendingUp size={16} /> Revenue Trend (₨)
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
              <Tooltip contentStyle={chartTooltipStyle} formatter={(val) => ['₨ ' + Number(val).toLocaleString(), 'Revenue']} />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" fill="url(#revenueGradient)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="page-header">
        <h2 style={{ fontSize: 16, fontWeight: 500 }}>Quick Actions</h2>
      </div>
      <div className="quick-actions">
        <Link to="/bilty/new" className="quick-action" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FilePlus size={18} /> New Bilty</Link>
        <Link to="/voucher/new" className="quick-action" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><ReceiptText size={18} /> New Voucher</Link>
        <Link to="/vouchers" className="quick-action" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FolderOpen size={18} /> View Vouchers</Link>
        <Link to="/bilties" className="quick-action" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FileText size={18} /> View Bilties</Link>
      </div>
    </div>
  );
}
