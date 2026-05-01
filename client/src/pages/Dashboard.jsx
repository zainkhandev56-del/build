import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyticsAPI, citiesAPI } from '../services/api';
import { TrendingUp, FileText, MapPin, DollarSign, Wallet, BarChart3, Users, AlertTriangle, Calendar } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import toast from 'react-hot-toast';

const COLORS = ['#6366f1', '#f59e0b', '#22c55e', '#ec4899', '#0ea5e9', '#a855f7', '#ef4444', '#14b8a6'];

export default function Dashboard() {
  const navigate = useNavigate();
  const [cities, setCities] = useState([]);
  const [cityId, setCityId] = useState('');
  const [dateRange, setDateRange] = useState('month'); // today, week, month, year, custom
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [groupBy, setGroupBy] = useState('day');
  const [inactiveDays, setInactiveDays] = useState(30);

  // Data
  const [summary, setSummary] = useState(null);
  const [revenueTrend, setRevenueTrend] = useState([]);
  const [cityProfit, setCityProfit] = useState([]);
  const [billing, setBilling] = useState([]);
  const [topParties, setTopParties] = useState([]);
  const [inactiveParties, setInactiveParties] = useState([]);
  const [itemBreakdown, setItemBreakdown] = useState([]);
  const [recovery, setRecovery] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    citiesAPI.list({ paginate: false }).then(res => setCities((res.data?.data || []).filter(c => c.isActive)));
  }, []);

  // Compute actual dates from preset
  useEffect(() => {
    const now = new Date();
    let from = '', to = now.toISOString().split('T')[0];
    if (dateRange === 'today') { from = to; }
    else if (dateRange === 'week') { const d = new Date(now); d.setDate(d.getDate() - 7); from = d.toISOString().split('T')[0]; }
    else if (dateRange === 'month') { const d = new Date(now); d.setMonth(d.getMonth() - 1); from = d.toISOString().split('T')[0]; }
    else if (dateRange === 'year') { const d = new Date(now); d.setFullYear(d.getFullYear() - 1); from = d.toISOString().split('T')[0]; }
    else if (dateRange === 'custom') return; // user sets manually
    setDateFrom(from);
    setDateTo(to);
  }, [dateRange]);

  // Auto set groupBy based on range
  useEffect(() => {
    if (dateRange === 'today' || dateRange === 'week') setGroupBy('day');
    else if (dateRange === 'month') setGroupBy('day');
    else if (dateRange === 'year') setGroupBy('month');
  }, [dateRange]);

  // Load all analytics data
  useEffect(() => {
    if (!dateFrom || !dateTo) return;
    loadAll();
  }, [dateFrom, dateTo, cityId, groupBy, inactiveDays]);

  async function loadAll() {
    setLoading(true);
    const params = { dateFrom, dateTo };
    if (cityId) params.cityId = cityId;

    try {
      const [sumRes, trendRes, cityRes, billRes, partyRes, itemRes, recRes] = await Promise.all([
        analyticsAPI.summary(params),
        analyticsAPI.revenueTrend({ ...params, groupBy }),
        analyticsAPI.cityProfit(params),
        analyticsAPI.billingComposition(params),
        analyticsAPI.partyPerformance({ ...params, inactiveDays }),
        analyticsAPI.itemBreakdown(params),
        analyticsAPI.recoveryStatus(params),
      ]);
      setSummary(sumRes.data);
      setRevenueTrend(trendRes.data.data || []);
      setCityProfit(cityRes.data.data || []);
      setBilling(billRes.data.data || []);
      setTopParties(partyRes.data.topParties || []);
      setInactiveParties(partyRes.data.inactiveParties || []);
      setItemBreakdown(itemRes.data.data || []);
      setRecovery(recRes.data.data || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load analytics');
    } finally { setLoading(false); }
  }

  const fmt = (n) => (n || 0).toLocaleString();

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      {/* ─── Header + Filters ─── */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Business Analytics & Insights</p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Date Presets */}
          <div style={{ display: 'flex', gap: 0, borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)' }}>
            {[
              { v: 'today', l: 'Today' }, { v: 'week', l: 'Week' },
              { v: 'month', l: 'Month' }, { v: 'year', l: 'Year' },
              { v: 'custom', l: 'Custom' },
            ].map(p => (
              <button key={p.v} onClick={() => setDateRange(p.v)}
                style={{ padding: '6px 12px', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600,
                  background: dateRange === p.v ? 'var(--primary)' : 'transparent',
                  color: dateRange === p.v ? '#fff' : 'var(--text-muted)',
                }}>{p.l}</button>
            ))}
          </div>
          {dateRange === 'custom' && (
            <>
              <input className="form-input" type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} style={{ width: 140, fontSize: 12 }} />
              <input className="form-input" type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} style={{ width: 140, fontSize: 12 }} />
            </>
          )}
          <select className="form-select" value={cityId} onChange={e => setCityId(e.target.value)} style={{ minWidth: 140, fontSize: 12 }}>
            <option value="">All Cities</option>
            {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        /* ─── Skeleton Loading ─── */
        <div>
          {/* KPI Skeletons */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 14, marginBottom: 24 }}>
            {[1,2,3,4,5,6].map(i => (
              <div key={i} style={{ padding: '18px 16px', borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-card)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <div className="skeleton" style={{ width: 36, height: 36, borderRadius: 8 }} />
                  <div className="skeleton" style={{ width: 80, height: 12 }} />
                </div>
                <div className="skeleton" style={{ width: 120, height: 24 }} />
              </div>
            ))}
          </div>
          {/* Chart Skeleton */}
          <div style={{ borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-card)', padding: 20, marginBottom: 24 }}>
            <div className="skeleton" style={{ width: 140, height: 16, marginBottom: 16 }} />
            <div className="skeleton" style={{ width: '100%', height: 250 }} />
          </div>
          {/* Two Column Skeleton */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
            {[1,2].map(i => (
              <div key={i} style={{ borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-card)', padding: 20 }}>
                <div className="skeleton" style={{ width: 120, height: 16, marginBottom: 16 }} />
                <div className="skeleton" style={{ width: '100%', height: 220 }} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* ─── KPI Cards ─── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 14, marginBottom: 24 }}>
            {[
              { icon: DollarSign, label: 'Total Profit', value: `₨ ${fmt(summary?.totalRevenue)}`, color: '#22c55e', bg: 'rgba(34,197,94,0.1)', link: '/analytics/profit' },
              { icon: BarChart3, label: 'Bilties', value: summary?.totalBilties || 0, color: '#6366f1', bg: 'rgba(99,102,241,0.1)', link: '/analytics/bilties' },
              { icon: TrendingUp, label: 'Recovery Rate', value: `${summary?.recoveryRate || 0}%`, color: summary?.recoveryRate >= 70 ? '#22c55e' : '#ef4444', bg: summary?.recoveryRate >= 70 ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)' },
              { icon: Wallet, label: 'Pending', value: `₨ ${fmt(summary?.totalPending)}`, color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
              { icon: MapPin, label: 'City Profit', value: 'View →', color: '#0ea5e9', bg: 'rgba(14,165,233,0.1)', link: '/analytics/city-profit' },
              { icon: AlertTriangle, label: 'Inactive Parties', value: 'Monitor →', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', link: '/analytics/inactive-parties' },
            ].map((card, i) => (
              <div key={i} onClick={() => card.link && navigate(card.link)}
                style={{ padding: '18px 16px', borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-card)', cursor: card.link ? 'pointer' : 'default', transition: 'all 0.2s' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <card.icon size={18} color={card.color} />
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{card.label}</span>
                  {card.link && <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--text-muted)' }}>Click →</span>}
                </div>
                <div style={{ fontSize: 22, fontWeight: 800, color: card.color }}>{card.value}</div>
              </div>
            ))}
          </div>

          {/* ─── Revenue Trend ─── */}
          <div className="card" style={{ marginBottom: 24, padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 15 }}>Revenue Trend</h3>
              <div style={{ display: 'flex', gap: 0, borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border)' }}>
                {['day', 'week', 'month'].map(g => (
                  <button key={g} onClick={() => setGroupBy(g)}
                    style={{ padding: '4px 10px', border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 600,
                      background: groupBy === g ? 'var(--primary)' : 'transparent', color: groupBy === g ? '#fff' : 'var(--text-muted)',
                    }}>{g.charAt(0).toUpperCase() + g.slice(1)}</button>
                ))}
              </div>
            </div>
            {revenueTrend.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No data for this period</div>
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={revenueTrend}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} />
                  <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8, fontSize: 12 }}
                    formatter={(v) => [`₨ ${v.toLocaleString()}`, '']} />
                  <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" name="Revenue" />
                  <Area type="monotone" dataKey="rent" stroke="#f59e0b" strokeWidth={1.5} fillOpacity={0} name="Rent" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* ─── Row: City Profit + Billing Composition ─── */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
            {/* City Profit */}
            <div className="card" style={{ padding: 20 }}>
              <h3 style={{ margin: '0 0 16px', fontSize: 15 }}>City-wise Profit</h3>
              {cityProfit.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No data</div>
              ) : (
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={cityProfit} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                    <XAxis type="number" tick={{ fontSize: 11, fill: '#9ca3af' }} />
                    <YAxis dataKey="city" type="category" tick={{ fontSize: 12, fill: '#ddd' }} width={80} />
                    <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8, fontSize: 12 }}
                      formatter={(v) => [`₨ ${v.toLocaleString()}`, '']} />
                    <Bar dataKey="net" fill="#6366f1" radius={[0, 4, 4, 0]} name="Net Profit" />
                    <Bar dataKey="rent" fill="rgba(99,102,241,0.3)" radius={[0, 4, 4, 0]} name="Rent" />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* Billing Composition */}
            <div className="card" style={{ padding: 20 }}>
              <h3 style={{ margin: '0 0 16px', fontSize: 15 }}>Billing Composition</h3>
              {billing.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No data</div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <ResponsiveContainer width="55%" height={220}>
                    <PieChart>
                      <Pie data={billing} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                        {billing.map((d, i) => <Cell key={i} fill={d.color || COLORS[i]} />)}
                      </Pie>
                      <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8, fontSize: 12 }}
                        formatter={(v) => [`₨ ${v.toLocaleString()}`, '']} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ flex: 1 }}>
                    {billing.map((d, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: d.color || COLORS[i] }} />
                        <span style={{ fontSize: 12, flex: 1, color: 'var(--text-muted)' }}>{d.name}</span>
                        <span style={{ fontSize: 12, fontWeight: 600 }}>₨ {fmt(d.value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ─── Row: Top Parties + Item Distribution ─── */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
            {/* Top Parties */}
            <div className="card" style={{ padding: 20 }}>
              <h3 style={{ margin: '0 0 16px', fontSize: 15 }}>Top Parties <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 400 }}>by Revenue</span></h3>
              {topParties.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No data</div>
              ) : (
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={topParties.slice(0, 8)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                    <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#9ca3af' }} angle={-30} textAnchor="end" height={60} />
                    <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} />
                    <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8, fontSize: 12 }}
                      formatter={(v) => [`₨ ${v.toLocaleString()}`, '']} />
                    <Bar dataKey="totalRent" fill="#6366f1" radius={[4, 4, 0, 0]} name="Rent" />
                    <Bar dataKey="totalLabor" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Labor" />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* Item Distribution */}
            <div className="card" style={{ padding: 20 }}>
              <h3 style={{ margin: '0 0 16px', fontSize: 15 }}>Item Distribution</h3>
              {itemBreakdown.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No data</div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <ResponsiveContainer width="55%" height={220}>
                    <PieChart>
                      <Pie data={itemBreakdown} cx="50%" cy="50%" outerRadius={80} dataKey="rent" paddingAngle={2}>
                        {itemBreakdown.map((d, i) => <Cell key={i} fill={d.color || COLORS[i]} />)}
                      </Pie>
                      <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8, fontSize: 12 }}
                        formatter={(v, name, props) => [`₨ ${v.toLocaleString()} (${props.payload.count} bilties)`, props.payload.name]} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ flex: 1 }}>
                    {itemBreakdown.map((d, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: d.color || COLORS[i] }} />
                        <span style={{ fontSize: 12, flex: 1, color: 'var(--text-muted)' }}>{d.name}</span>
                        <span style={{ fontSize: 11, fontWeight: 600 }}>{d.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ─── Recovery Status ─── */}
          <div className="card" style={{ marginBottom: 24, padding: 20 }}>
            <h3 style={{ margin: '0 0 16px', fontSize: 15 }}>Recovery Status</h3>
            {recovery.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No recovery data</div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                <ResponsiveContainer width="40%" height={200}>
                  <PieChart>
                    <Pie data={recovery} cx="50%" cy="50%" innerRadius={45} outerRadius={75} dataKey="value" paddingAngle={4}>
                      {recovery.map((d, i) => <Cell key={i} fill={d.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8, fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                  {recovery.map((d, i) => (
                    <div key={i} style={{ padding: '14px', borderRadius: 10, background: `${d.color}10`, border: `1px solid ${d.color}25`, textAlign: 'center' }}>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>{d.name}</div>
                      <div style={{ fontSize: 20, fontWeight: 800, color: d.color }}>{d.value}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>₨ {fmt(d.amount)}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ─── Inactive Parties Alert ─── */}
          <div className="card" style={{ padding: 20, marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
                <AlertTriangle size={16} color="#f59e0b" /> Inactive Parties
              </h3>
              <div style={{ display: 'flex', gap: 0, borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border)' }}>
                {[30, 60, 90].map(d => (
                  <button key={d} onClick={() => setInactiveDays(d)}
                    style={{ padding: '4px 12px', border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 600,
                      background: inactiveDays === d ? '#f59e0b' : 'transparent', color: inactiveDays === d ? '#fff' : 'var(--text-muted)',
                    }}>{d} days</button>
                ))}
              </div>
            </div>
            {inactiveParties.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>
                <Users size={32} style={{ opacity: 0.2, marginBottom: 8 }} />
                <p>All parties are active within {inactiveDays} days</p>
              </div>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr><th>Party</th><th>City</th><th>Total Bilties</th><th>Total Rent</th><th>Last Active</th><th>Days Inactive</th></tr>
                  </thead>
                  <tbody>
                    {inactiveParties.slice(0, 15).map(p => (
                      <tr key={p.partyId}>
                        <td style={{ fontWeight: 500 }}>{p.name}</td>
                        <td>{p.city}</td>
                        <td>{p.totalBilties}</td>
                        <td>₨ {fmt(p.totalRent)}</td>
                        <td style={{ fontSize: 12 }}>{p.lastActive ? new Date(p.lastActive).toLocaleDateString() : 'Never'}</td>
                        <td>
                          <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600,
                            background: (p.daysSinceActive || 999) > 60 ? 'rgba(239,68,68,0.12)' : 'rgba(245,158,11,0.12)',
                            color: (p.daysSinceActive || 999) > 60 ? '#ef4444' : '#f59e0b',
                          }}>
                            {p.daysSinceActive != null ? `${p.daysSinceActive}d` : '—'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
