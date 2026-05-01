import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyticsAPI, citiesAPI } from '../services/api';
import { ArrowLeft, FileText, TrendingUp, TrendingDown } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';

const COLORS = ['#6366f1', '#f59e0b', '#22c55e', '#ec4899', '#0ea5e9', '#a855f7', '#ef4444', '#14b8a6'];

const tooltipStyle = { background: '#1a1a2e', border: '1px solid #333', borderRadius: 8, fontSize: 12 };

const cardStyle = {
  background: 'var(--bg-card)',
  border: '1px solid var(--border)',
  borderRadius: 12,
  padding: '18px 16px',
};

const btnBase = {
  padding: '6px 14px',
  border: 'none',
  cursor: 'pointer',
  fontSize: 13,
  fontWeight: 500,
  transition: 'all .2s',
};

export default function BiltyAnalytics() {
  const navigate = useNavigate();

  const [cities, setCities] = useState([]);
  const [cityId, setCityId] = useState('');
  const [dateRange, setDateRange] = useState('month');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [groupBy, setGroupBy] = useState('day');
  const [loading, setLoading] = useState(true);

  // Data
  const [total, setTotal] = useState(0);
  const [cityData, setCityData] = useState([]);
  const [trend, setTrend] = useState([]);

  useEffect(() => {
    citiesAPI.list({ paginate: false }).then(res => setCities((res.data?.data || []).filter(c => c.isActive)));
  }, []);

  // Compute dates from preset
  useEffect(() => {
    const now = new Date();
    let from = '', to = now.toISOString().split('T')[0];
    if (dateRange === 'today') { from = to; }
    else if (dateRange === 'week') { const d = new Date(now); d.setDate(d.getDate() - 7); from = d.toISOString().split('T')[0]; }
    else if (dateRange === 'month') { const d = new Date(now); d.setMonth(d.getMonth() - 1); from = d.toISOString().split('T')[0]; }
    else if (dateRange === 'year') { const d = new Date(now); d.setFullYear(d.getFullYear() - 1); from = d.toISOString().split('T')[0]; }
    else if (dateRange === 'custom') return;
    setDateFrom(from);
    setDateTo(to);
  }, [dateRange]);

  // Auto groupBy based on range
  useEffect(() => {
    if (dateRange === 'today' || dateRange === 'week') setGroupBy('day');
    else if (dateRange === 'month') setGroupBy('day');
    else if (dateRange === 'year') setGroupBy('month');
  }, [dateRange]);

  // Load analytics
  useEffect(() => {
    if (!dateFrom || !dateTo) return;
    loadData();
  }, [dateFrom, dateTo, cityId, groupBy]);

  async function loadData() {
    setLoading(true);
    const params = { dateFrom, dateTo, groupBy };
    if (cityId) params.cityId = cityId;
    try {
      const res = await analyticsAPI.biltyAnalytics(params);
      const d = res.data || {};
      setTotal(d.total || 0);
      setCityData(d.cityData || []);
      setTrend(d.trend || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load bilty analytics');
    } finally {
      setLoading(false);
    }
  }

  // ─── Computed ───
  const fmt = (n) => (n || 0).toLocaleString();

  // Period change: compare last period vs second-to-last
  const periodChange = (() => {
    if (trend.length < 2) return null;
    const last = trend[trend.length - 1]?.count || 0;
    const prev = trend[trend.length - 2]?.count || 0;
    if (prev === 0) return last > 0 ? 100 : 0;
    return ((last - prev) / prev * 100).toFixed(1);
  })();

  // Average per day
  const avgPerDay = (() => {
    if (!dateFrom || !dateTo) return 0;
    const d1 = new Date(dateFrom);
    const d2 = new Date(dateTo);
    const days = Math.max(1, Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24)));
    return (total / days).toFixed(1);
  })();

  // Pie data
  const totalCityCount = cityData.reduce((s, c) => s + (c.count || 0), 0) || 1;
  const pieData = cityData.map(c => ({
    name: c.city,
    value: c.count || 0,
    pct: ((c.count || 0) / totalCityCount * 100).toFixed(1),
  }));

  // Bar data with colors
  const barData = trend.map((t, i) => ({
    ...t,
    fill: i === 0 ? COLORS[0] : (t.count >= (trend[i - 1]?.count || 0) ? '#22c55e' : '#ef4444'),
  }));

  const renderPieLabel = ({ name, value, pct, cx, x, y }) => {
    const anchor = x > cx ? 'start' : 'end';
    return (
      <text x={x} y={y} fill="var(--text-primary)" textAnchor={anchor} fontSize={11} dominantBaseline="central">
        {name} ({value}, {pct}%)
      </text>
    );
  };

  const presets = ['today', 'week', 'month', 'year', 'custom'];
  const groupOptions = ['day', 'week', 'month'];

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      {/* ─── Header ─── */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            onClick={() => navigate('/dashboard')}
            style={{ ...btnBase, background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-primary)', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <ArrowLeft size={16} /> Back
          </button>
          <div>
            <h1 className="page-title" style={{ margin: 0 }}>Bilty Analytics</h1>
            <p className="page-subtitle" style={{ margin: 0, color: 'var(--text-muted)', fontSize: 13 }}>Bilty consumption insights &amp; trends</p>
          </div>
        </div>
      </div>

      {/* ─── Filters ─── */}
      <div style={{ ...cardStyle, marginBottom: 16, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        {/* Date Range Toggle */}
        <div style={{ display: 'flex', gap: 0, borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)' }}>
          {presets.map(p => (
            <button
              key={p}
              onClick={() => setDateRange(p)}
              style={{
                ...btnBase,
                background: dateRange === p ? '#6366f1' : 'var(--bg-card)',
                color: dateRange === p ? '#fff' : 'var(--text-muted)',
                borderRight: '1px solid var(--border)',
              }}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>

        {/* Custom dates */}
        {dateRange === 'custom' && (
          <>
            <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 10px', color: 'var(--text-primary)', fontSize: 13 }} />
            <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 10px', color: 'var(--text-primary)', fontSize: 13 }} />
          </>
        )}

        {/* City Dropdown */}
        <select
          value={cityId}
          onChange={e => setCityId(e.target.value)}
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 10px', color: 'var(--text-primary)', fontSize: 13, minWidth: 140 }}
        >
          <option value="">All Cities</option>
          {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>

        {/* GroupBy Toggle */}
        <div style={{ display: 'flex', gap: 0, borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)' }}>
          {groupOptions.map(g => (
            <button
              key={g}
              onClick={() => setGroupBy(g)}
              style={{
                ...btnBase,
                background: groupBy === g ? '#6366f1' : 'var(--bg-card)',
                color: groupBy === g ? '#fff' : 'var(--text-muted)',
                borderRight: '1px solid var(--border)',
              }}
            >
              {g.charAt(0).toUpperCase() + g.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>Loading analytics...</div>
      ) : (
        <>
          {/* ─── KPI Cards ─── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 24 }}>
            {/* Total Bilties */}
            <div style={{ ...cardStyle, borderLeft: '4px solid #6366f1' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 4 }}>Total Bilties</div>
                  <div style={{ fontSize: 32, fontWeight: 700, color: '#6366f1' }}>{fmt(total)}</div>
                </div>
                <FileText size={28} style={{ color: '#6366f1', opacity: 0.6 }} />
              </div>
              {periodChange !== null && (
                <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 4, fontSize: 13 }}>
                  {Number(periodChange) >= 0
                    ? <><TrendingUp size={14} style={{ color: '#22c55e' }} /><span style={{ color: '#22c55e' }}>+{periodChange}%</span></>
                    : <><TrendingDown size={14} style={{ color: '#ef4444' }} /><span style={{ color: '#ef4444' }}>{periodChange}%</span></>
                  }
                  <span style={{ color: 'var(--text-muted)', marginLeft: 4 }}>vs prev period</span>
                </div>
              )}
            </div>

            {/* Average Per Day */}
            <div style={{ ...cardStyle, borderLeft: '4px solid #22c55e' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 4 }}>Avg / Day</div>
                  <div style={{ fontSize: 32, fontWeight: 700, color: '#22c55e' }}>{avgPerDay}</div>
                </div>
                <TrendingUp size={28} style={{ color: '#22c55e', opacity: 0.6 }} />
              </div>
              <div style={{ marginTop: 8, fontSize: 13, color: 'var(--text-muted)' }}>
                Over selected period
              </div>
            </div>
          </div>

          {/* ─── Charts Row ─── */}
          <div style={{ display: 'grid', gridTemplateColumns: pieData.length > 0 ? '1fr 1fr' : '1fr', gap: 16, marginBottom: 24 }}>
            {/* City Share Pie Chart */}
            {pieData.length > 0 && (
              <div style={cardStyle}>
                <h3 style={{ margin: '0 0 12px', fontSize: 15, color: 'var(--text-primary)' }}>City Share</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label={renderPieLabel}
                      labelLine={{ stroke: 'var(--text-muted)', strokeWidth: 0.5 }}
                    >
                      {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Consumption Trend AreaChart */}
            <div style={cardStyle}>
              <h3 style={{ margin: '0 0 12px', fontSize: 15, color: 'var(--text-primary)' }}>Consumption Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={trend}>
                  <defs>
                    <linearGradient id="biltyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                  <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value, name, props) => {
                      const change = props.payload.change;
                      const arrow = change >= 0 ? `+${change}%` : `${change}%`;
                      const color = change >= 0 ? '#22c55e' : '#ef4444';
                      return [<span key="v">{value} <span style={{ color, fontSize: 11 }}>({arrow})</span></span>, 'Bilties'];
                    }}
                  />
                  <Area type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={2} fill="url(#biltyGrad)" dot={{ r: 3, fill: '#6366f1' }} activeDot={{ r: 5 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* ─── Bar Chart ─── */}
          <div style={{ ...cardStyle, marginBottom: 24 }}>
            <h3 style={{ margin: '0 0 12px', fontSize: 15, color: 'var(--text-primary)' }}>Bilties Per Period</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="date" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} label={{ position: 'top', fill: 'var(--text-muted)', fontSize: 11 }}>
                  {barData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* ─── City-wise Table ─── */}
          {cityData.length > 0 && (
            <div style={{ ...cardStyle, marginBottom: 24, overflowX: 'auto' }}>
              <h3 style={{ margin: '0 0 12px', fontSize: 15, color: 'var(--text-primary)' }}>City-wise Breakdown</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    {['City', 'Total Bilties', 'Share %', 'Rent', 'Labor'].map(h => (
                      <th key={h} style={{ textAlign: h === 'City' ? 'left' : 'right', padding: '10px 12px', color: 'var(--text-muted)', fontWeight: 600, fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...cityData].sort((a, b) => (b.count || 0) - (a.count || 0)).map((row, i) => {
                    const share = ((row.count || 0) / totalCityCount * 100).toFixed(1);
                    return (
                      <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '10px 12px', color: 'var(--text-primary)', fontWeight: 500 }}>
                          <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: COLORS[i % COLORS.length], marginRight: 8 }} />
                          {row.city}
                        </td>
                        <td style={{ padding: '10px 12px', textAlign: 'right', color: 'var(--text-primary)' }}>{fmt(row.count)}</td>
                        <td style={{ padding: '10px 12px', textAlign: 'right', color: 'var(--text-muted)' }}>{share}%</td>
                        <td style={{ padding: '10px 12px', textAlign: 'right', color: 'var(--text-primary)' }}>{fmt(row.rent)}</td>
                        <td style={{ padding: '10px 12px', textAlign: 'right', color: 'var(--text-primary)' }}>{fmt(row.labor)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
