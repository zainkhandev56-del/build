import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyticsAPI, citiesAPI } from '../services/api';
import { ArrowLeft, AlertTriangle, Clock, Users, Calendar, TrendingDown, X } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';

function getStatus(daysSinceLast, avgPeriod) {
  if (!avgPeriod || avgPeriod <= 0) return 'ontime';
  if (daysSinceLast > 2 * avgPeriod) return 'overdue';
  if (daysSinceLast > avgPeriod) return 'warning';
  return 'ontime';
}

const statusColors = { ontime: '#22c55e', warning: '#f59e0b', overdue: '#ef4444' };
const statusLabels = { ontime: 'On Time', warning: 'Due Soon', overdue: 'Overdue' };

const avatarColors = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6'];
function avatarColor(name) {
  let h = 0;
  for (let i = 0; i < (name || '').length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return avatarColors[Math.abs(h) % avatarColors.length];
}

export default function InactivePartyDetail() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [parties, setParties] = useState([]);
  const [cities, setCities] = useState([]);
  const [cityId, setCityId] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    citiesAPI.list({ paginate: false }).then(res => {
      setCities((res.data?.data || []).filter(c => c.isActive !== false));
    }).catch(() => {});
  }, []);

  useEffect(() => { loadData(); }, [cityId]);

  function loadData() {
    setLoading(true);
    const params = {};
    if (cityId) params.cityId = cityId;
    analyticsAPI.inactiveDetail(params).then(res => {
      const list = res.data?.data || [];
      // Sort: overdue first, then by daysSinceLast desc
      list.sort((a, b) => {
        const sa = getStatus(a.daysSinceLast, a.avgPeriod);
        const sb = getStatus(b.daysSinceLast, b.avgPeriod);
        const order = { overdue: 0, warning: 1, ontime: 2 };
        if (order[sa] !== order[sb]) return order[sa] - order[sb];
        return (b.daysSinceLast || 0) - (a.daysSinceLast || 0);
      });
      setParties(list);
    }).catch(err => {
      toast.error('Failed to load inactive party data');
      console.error(err);
    }).finally(() => setLoading(false));
  }

  const overdueCount = parties.filter(p => getStatus(p.daysSinceLast, p.avgPeriod) === 'overdue').length;
  const avgPeriodAll = parties.length ? Math.round(parties.reduce((s, p) => s + (p.avgPeriod || 0), 0) / parties.length) : 0;

  // Chart data: top 10 overdue
  const chartData = parties
    .filter(p => (p.daysSinceLast || 0) > (p.avgPeriod || 0))
    .map(p => ({ name: p.name?.length > 15 ? p.name.slice(0, 15) + '...' : p.name, daysOverdue: (p.daysSinceLast || 0) - (p.avgPeriod || 0) }))
    .slice(0, 10);

  const cardStyle = {
    background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: 20,
    marginBottom: 12, cursor: 'pointer', transition: 'all 0.2s',
  };

  return (
    <div style={{ padding: '24px 28px', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
        <button onClick={() => navigate('/dashboard')} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, padding: '8px 12px', cursor: 'pointer', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <ArrowLeft size={18} /> Back
        </button>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, color: 'var(--text-primary)', fontWeight: 700 }}>Inactive Party Monitor</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--text-muted)', fontSize: 13 }}>Track party visit patterns and overdue statuses</p>
        </div>
      </div>

      {/* City Filter */}
      <div style={{ marginBottom: 20 }}>
        <select
          value={cityId}
          onChange={e => setCityId(e.target.value)}
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 14px', color: 'var(--text-primary)', fontSize: 14, minWidth: 200, outline: 'none' }}
        >
          <option value="">All Cities</option>
          {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
        <SummaryCard icon={<Users size={20} />} label="Total Parties Tracked" value={parties.length} color="#6366f1" />
        <SummaryCard icon={<AlertTriangle size={20} />} label="Overdue Parties" value={overdueCount} color="#ef4444" />
        <SummaryCard icon={<Clock size={20} />} label="Average Period" value={`${avgPeriodAll} days`} color="#3b82f6" />
      </div>

      {/* Bar Chart */}
      {chartData.length > 0 && (
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: 20, marginBottom: 28 }}>
          <h3 style={{ margin: '0 0 16px', color: 'var(--text-primary)', fontSize: 16, fontWeight: 600 }}>
            <TrendingDown size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
            Top Overdue Parties (Days Over Average)
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} angle={-20} textAnchor="end" height={60} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text-primary)' }} />
              <Bar dataKey="daysOverdue" fill="#ef4444" radius={[6, 6, 0, 0]} name="Days Overdue" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
          <Clock size={32} style={{ marginBottom: 12, opacity: 0.5 }} />
          <p>Loading party data...</p>
        </div>
      )}

      {/* Party Cards */}
      {!loading && parties.length === 0 && (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
          <Users size={40} style={{ marginBottom: 12, opacity: 0.4 }} />
          <p style={{ fontSize: 16 }}>No party data found</p>
        </div>
      )}

      {!loading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {parties.map(p => {
            const status = getStatus(p.daysSinceLast, p.avgPeriod);
            const borderColor = statusColors[status];
            const isExpanded = expandedId === p.partyId;
            const progressPct = p.avgPeriod > 0 ? Math.min((p.daysSinceLast / p.avgPeriod) * 100, 100) : 0;
            const isSender = (p.type || '').toUpperCase() === 'SENDER';

            return (
              <div
                key={p.partyId}
                onClick={() => setExpandedId(isExpanded ? null : p.partyId)}
                style={{
                  borderRadius: 16, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.2s',
                  background: status === 'overdue'
                    ? 'linear-gradient(135deg, rgba(239,68,68,0.08), rgba(220,38,38,0.03))'
                    : status === 'warning'
                    ? 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(217,119,6,0.03))'
                    : 'linear-gradient(135deg, rgba(34,197,94,0.06), rgba(22,163,74,0.02))',
                  border: `1px solid ${borderColor}30`,
                  borderLeft: `5px solid ${borderColor}`,
                }}
              >
                {/* Main Content */}
                <div style={{ padding: '18px 22px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    {/* Avatar */}
                    <div style={{
                      width: 52, height: 52, borderRadius: 14, flexShrink: 0,
                      background: `linear-gradient(135deg, ${avatarColor(p.name)}, ${avatarColor(p.name)}88)`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 22, fontWeight: 800, color: '#fff',
                      boxShadow: `0 4px 12px ${avatarColor(p.name)}40`,
                    }}>
                      {(p.name || '?')[0].toUpperCase()}
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1 }}>
                      {/* Name + Status */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                        <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-primary)' }}>{p.name}</span>
                        <span style={{
                          padding: '4px 14px', borderRadius: 20, fontSize: 11, fontWeight: 700, color: '#fff',
                          background: statusColors[status],
                          boxShadow: `0 2px 8px ${statusColors[status]}50`,
                          animation: status === 'overdue' ? 'pulse 1.5s infinite' : 'none',
                        }}>
                          {statusLabels[status]}
                        </span>
                      </div>

                      {/* Badges */}
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                        {p.city && <Badge label={p.city} bg="rgba(14,165,233,0.15)" color="#38bdf8" />}
                        {p.item && <Badge label={p.item} bg="rgba(34,197,94,0.15)" color="#4ade80" />}
                        <Badge
                          label={isSender ? 'SENDER' : 'RECEIVER'}
                          bg={isSender ? 'rgba(99,102,241,0.2)' : 'rgba(245,158,11,0.2)'}
                          color={isSender ? '#818cf8' : '#fbbf24'}
                        />
                      </div>

                      {/* Progress Bar — visual period tracker */}
                      <div style={{ marginBottom: 12 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>
                          <span>Period Progress ({p.daysSinceLast || 0} / {p.avgPeriod || 0} days)</span>
                          <span style={{ color: borderColor, fontWeight: 700 }}>{Math.round(progressPct)}%</span>
                        </div>
                        <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                          <div style={{
                            height: '100%', borderRadius: 3, transition: 'width 0.5s',
                            width: `${progressPct}%`,
                            background: status === 'overdue' ? 'linear-gradient(90deg, #ef4444, #dc2626)'
                              : status === 'warning' ? 'linear-gradient(90deg, #f59e0b, #d97706)'
                              : 'linear-gradient(90deg, #22c55e, #16a34a)',
                          }} />
                        </div>
                      </div>
                    </div>

                    {/* Stats Cards — right side */}
                    <div style={{ display: 'flex', gap: 10, flexShrink: 0 }}>
                      <StatPill label="Every" value={`${p.avgPeriod || 0}d`} color="#6366f1" />
                      <StatPill label="Last" value={`${p.daysSinceLast || 0}d`} color={borderColor} />
                      <StatPill label="Bilties" value={p.totalBilties || 0} color="#0ea5e9" />
                      <StatPill label="Rent" value={`₨${((p.totalRent || 0) / 1000).toFixed(1)}k`} color="#22c55e" />
                    </div>
                  </div>
                </div>

                {/* Expanded: entries */}
                {isExpanded && (
                  <div onClick={e => e.stopPropagation()}
                    style={{ padding: '0 22px 18px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <h4 style={{ margin: '14px 0 10px', fontSize: 13, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Previous Records ({(p.entries || []).length})
                    </h4>
                    {(!p.entries || p.entries.length === 0) ? (
                      <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>No records</p>
                    ) : (
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 8 }}>
                        {p.entries.slice(0, 10).map((e, i) => (
                          <div key={i} style={{
                            padding: '10px 14px', borderRadius: 10,
                            background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.1)',
                          }}>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>
                              {e.date ? new Date(e.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}
                            </div>
                            <div style={{ display: 'flex', gap: 12 }}>
                              <span style={{ fontSize: 14, fontWeight: 700, color: '#a5b4fc' }}>R: {(e.rent ?? 0).toLocaleString()}</span>
                              <span style={{ fontSize: 14, fontWeight: 700, color: '#7dd3fc' }}>L: {(e.labor ?? 0).toLocaleString()}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Pulse animation for overdue badge */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
      `}</style>
    </div>
  );
}

function SummaryCard({ icon, label, value, color }) {
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ width: 42, height: 42, borderRadius: 10, background: color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', color }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)' }}>{value}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{label}</div>
      </div>
    </div>
  );
}

function Badge({ label, bg, color }) {
  return (
    <span style={{ padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700, background: bg, color }}>
      {label}
    </span>
  );
}

function StatPill({ label, value, color }) {
  return (
    <div style={{
      textAlign: 'center', padding: '8px 14px', borderRadius: 10,
      background: `${color}12`, border: `1px solid ${color}25`, minWidth: 65,
    }}>
      <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 15, fontWeight: 800, color }}>{value}</div>
    </div>
  );
}
