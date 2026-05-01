import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyticsAPI, citiesAPI } from '../services/api';
import { ArrowLeft, MapPin, Package, Users, ChevronRight } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';

const COLORS = ['#6366f1', '#f59e0b', '#22c55e', '#ec4899', '#0ea5e9', '#a855f7', '#ef4444', '#14b8a6'];

const tooltipStyle = { background: '#1a1a2e', border: '1px solid #333', borderRadius: 8, fontSize: 12 };

function fmt(n) {
  if (n == null) return '0';
  return Number(n).toLocaleString('en-IN');
}

export default function CityProfit() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  // Drill state
  const [drillCity, setDrillCity] = useState(null);
  const [drillItem, setDrillItem] = useState(null);
  const [drillCityName, setDrillCityName] = useState('');
  const [drillItemName, setDrillItemName] = useState('');

  // Date filters
  const [dateRange, setDateRange] = useState('month');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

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

  // Load data on filter/drill change
  useEffect(() => {
    if (!dateFrom || !dateTo) return;
    loadData();
  }, [dateFrom, dateTo, drillCity, drillItem]);

  async function loadData() {
    setLoading(true);
    try {
      const params = { dateFrom, dateTo };
      if (drillCity) params.cityId = drillCity;
      if (drillItem) params.itemId = drillItem;
      const res = await analyticsAPI.cityDrill(params);
      setData(res.data?.data || []);
    } catch (err) {
      toast.error('Failed to load data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function handleCityClick(city) {
    setDrillCity(city.cityId);
    setDrillCityName(city.city);
    setDrillItem(null);
    setDrillItemName('');
  }

  function handleItemClick(item) {
    setDrillItem(item.itemId);
    setDrillItemName(item.item);
  }

  function goBackToCity() {
    setDrillCity(null);
    setDrillCityName('');
    setDrillItem(null);
    setDrillItemName('');
  }

  function goBackToItems() {
    setDrillItem(null);
    setDrillItemName('');
  }

  // Current level
  const level = drillItem ? 'party' : drillCity ? 'item' : 'city';

  // Pie data for city level
  const totalProfit = data.reduce((s, d) => s + (Number(d.profit) || 0), 0);

  const pieData = data.map((d, i) => ({
    name: d.city,
    value: Math.max(Number(d.profit) || 0, 0),
    color: COLORS[i % COLORS.length],
  })).filter(d => d.value > 0);

  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    if (percent < 0.04) return null;
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    return (
      <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={700}>
        {(percent * 100).toFixed(0)}%
      </text>
    );
  };

  const dateButtons = [
    { key: 'today', label: 'Day' },
    { key: 'week', label: 'Week' },
    { key: 'month', label: 'Month' },
    { key: 'year', label: 'Year' },
    { key: 'custom', label: 'Custom' },
  ];

  return (
    <div style={{ padding: '24px 28px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button onClick={() => navigate('/dashboard')} style={{
            background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)',
            borderRadius: 10, padding: '8px 10px', cursor: 'pointer', color: '#818cf8',
            display: 'flex', alignItems: 'center',
          }}>
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: 'var(--text-primary)' }}>City Profit Analysis</h1>
            {/* Breadcrumb */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, fontSize: 13, color: 'var(--text-muted)' }}>
              <span onClick={goBackToCity} style={{ cursor: 'pointer', color: level === 'city' ? 'var(--primary)' : '#818cf8', fontWeight: level === 'city' ? 700 : 400 }}>
                Cities
              </span>
              {drillCity && (
                <>
                  <ChevronRight size={14} />
                  <span onClick={goBackToItems} style={{ cursor: 'pointer', color: level === 'item' ? 'var(--primary)' : '#818cf8', fontWeight: level === 'item' ? 700 : 400 }}>
                    {drillCityName}
                  </span>
                </>
              )}
              {drillItem && (
                <>
                  <ChevronRight size={14} />
                  <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{drillItemName}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24, flexWrap: 'wrap',
        padding: '12px 16px', borderRadius: 12, background: 'var(--bg-card)', border: '1px solid var(--border)',
      }}>
        {dateButtons.map(b => (
          <button key={b.key} onClick={() => setDateRange(b.key)} style={{
            padding: '6px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600,
            background: dateRange === b.key ? 'var(--primary)' : 'rgba(99,102,241,0.1)',
            color: dateRange === b.key ? '#fff' : 'var(--text-muted)',
            transition: 'all 0.2s',
          }}>
            {b.label}
          </button>
        ))}
        {dateRange === 'custom' && (
          <>
            <input className="form-input" type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)}
              style={{ width: 140, fontSize: 12, marginLeft: 8 }} />
            <input className="form-input" type="date" value={dateTo} onChange={e => setDateTo(e.target.value)}
              style={{ width: 140, fontSize: 12 }} />
          </>
        )}
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)', fontSize: 14 }}>Loading...</div>
      )}

      {!loading && data.length === 0 && (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)', fontSize: 14 }}>No data for this period</div>
      )}

      {/* Level 1 — Cities */}
      {!loading && level === 'city' && data.length > 0 && (
        <>
          {/* Pie Chart */}
          <div style={{
            padding: 24, borderRadius: 16, background: 'var(--bg-card)', border: '1px solid var(--border)', marginBottom: 24,
          }}>
            <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <MapPin size={16} style={{ color: '#818cf8' }} /> Profit Share by City
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={110} innerRadius={50}
                  dataKey="value" labelLine={false} label={renderCustomLabel}>
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => ['Rs ' + fmt(v), 'Profit']} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginTop: 8 }}>
              {pieData.map((d, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: d.color }} />
                  {d.name}
                </div>
              ))}
            </div>
          </div>

          {/* City Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
            {data.map((c, i) => (
              <div key={c.cityId} onClick={() => handleCityClick(c)} style={{
                padding: '18px 20px', borderRadius: 14, cursor: 'pointer',
                background: 'var(--bg-card)',
                border: `1px solid ${COLORS[i % COLORS.length]}33`,
                borderLeft: `4px solid ${COLORS[i % COLORS.length]}`,
                transition: 'all 0.2s',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: `${COLORS[i % COLORS.length]}22`, color: COLORS[i % COLORS.length], fontWeight: 800, fontSize: 15,
                    }}>
                      <MapPin size={18} />
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>{c.city}</span>
                  </div>
                  <ChevronRight size={18} style={{ color: 'var(--text-muted)' }} />
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, color: '#22c55e', marginBottom: 10 }}>
                  Rs {fmt(c.profit)}
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <StatBadge label="Bilties" value={c.bilties} color="#6366f1" />
                  <StatBadge label="Rent" value={fmt(c.rent)} color="#f59e0b" />
                  <StatBadge label="Labor" value={fmt(c.labor)} color="#ec4899" />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Level 2 — Items for selected city */}
      {!loading && level === 'item' && data.length > 0 && (
        <>
          {/* Bar Chart */}
          <div style={{
            padding: 24, borderRadius: 16, background: 'var(--bg-card)', border: '1px solid var(--border)', marginBottom: 24,
          }}>
            <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Package size={16} style={{ color: '#f59e0b' }} /> Item-wise Profit — {drillCityName}
            </h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="item" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => ['Rs ' + fmt(v), 'Profit']} />
                <Bar dataKey="profit" radius={[6, 6, 0, 0]}>
                  {data.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Item Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
            {data.map((item, i) => (
              <div key={item.itemId} onClick={() => handleItemClick(item)} style={{
                padding: '18px 20px', borderRadius: 14, cursor: 'pointer',
                background: 'var(--bg-card)',
                border: `1px solid ${COLORS[i % COLORS.length]}33`,
                borderLeft: `4px solid ${COLORS[i % COLORS.length]}`,
                transition: 'all 0.2s',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: `${COLORS[i % COLORS.length]}22`, color: COLORS[i % COLORS.length], fontWeight: 800, fontSize: 15,
                    }}>
                      <Package size={18} />
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>{item.item}</span>
                  </div>
                  <ChevronRight size={18} style={{ color: 'var(--text-muted)' }} />
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, color: '#22c55e', marginBottom: 10 }}>
                  Rs {fmt(item.profit)}
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <StatBadge label="Bilties" value={item.bilties} color="#6366f1" />
                  <StatBadge label="Rent" value={fmt(item.rent)} color="#f59e0b" />
                  <StatBadge label="Labor" value={fmt(item.labor)} color="#ec4899" />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Level 3 — Parties for city + item */}
      {!loading && level === 'party' && data.length > 0 && (
        <>
          <h3 style={{
            margin: '0 0 16px', fontSize: 15, fontWeight: 700, color: 'var(--text-primary)',
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <Users size={16} style={{ color: '#a855f7' }} /> Top Parties — {drillCityName} / {drillItemName}
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
            {[...data].sort((a, b) => (Number(b.profit) || 0) - (Number(a.profit) || 0)).map((p, i) => {
              const isSender = p.type === 'SENDER';
              return (
                <div key={p.partyId || i} style={{
                  padding: '18px 20px', borderRadius: 14,
                  border: isSender ? '1px solid rgba(99,102,241,0.25)' : '1px solid rgba(245,158,11,0.25)',
                  background: isSender
                    ? 'linear-gradient(135deg, rgba(99,102,241,0.06), rgba(168,85,247,0.04))'
                    : 'linear-gradient(135deg, rgba(245,158,11,0.06), rgba(239,68,68,0.03))',
                  transition: 'all 0.2s',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: isSender ? 'rgba(99,102,241,0.15)' : 'rgba(245,158,11,0.15)',
                        color: isSender ? '#818cf8' : '#fbbf24',
                        fontWeight: 800, fontSize: 16,
                      }}>
                        {p.party?.[0] || 'P'}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>{p.party}</div>
                      </div>
                    </div>
                    <span style={{
                      padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700,
                      background: isSender ? 'rgba(99,102,241,0.2)' : 'rgba(245,158,11,0.2)',
                      color: isSender ? '#818cf8' : '#fbbf24',
                    }}>
                      {isSender ? 'Sender' : 'Receiver'}
                    </span>
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: '#22c55e', marginBottom: 10 }}>
                    Rs {fmt(p.profit)}
                  </div>
                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <StatBadge label="Bilties" value={p.bilties} color="#6366f1" />
                    <StatBadge label="Rent" value={fmt(p.rent)} color="#f59e0b" />
                    <StatBadge label="Labor" value={fmt(p.labor)} color="#ec4899" />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function StatBadge({ label, value, color }) {
  return (
    <div style={{
      padding: '4px 12px', borderRadius: 8, fontSize: 12,
      background: `${color}15`, border: `1px solid ${color}25`,
    }}>
      <span style={{ color: 'var(--text-muted)' }}>{label} </span>
      <span style={{ fontWeight: 700, color }}>{value}</span>
    </div>
  );
}
