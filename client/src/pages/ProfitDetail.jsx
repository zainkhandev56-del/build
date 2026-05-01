import { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyticsAPI, citiesAPI, expensesAPI } from '../services/api';
import { TrendingUp, TrendingDown, ArrowLeft, DollarSign, Plus, Trash2, X } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import toast from 'react-hot-toast';

const COLORS = ['#6366f1', '#f59e0b', '#22c55e', '#ec4899', '#0ea5e9', '#a855f7', '#ef4444', '#14b8a6'];

const CATEGORY_OPTIONS = ['fuel', 'maintenance', 'salary', 'office', 'other'];
const ICON_OPTIONS = ['fuel', 'wrench', 'users', 'building', 'receipt'];

const tooltipStyle = { background: '#1a1a2e', border: '1px solid #333', borderRadius: 8, fontSize: 12 };

const fmt = (n) => (n || 0).toLocaleString();

export default function ProfitDetail() {
  const navigate = useNavigate();

  // Filters
  const [dateRange, setDateRange] = useState('month');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [cityId, setCityId] = useState('');
  const [groupBy, setGroupBy] = useState('day');
  const [cities, setCities] = useState([]);

  // Data
  const [totals, setTotals] = useState(null);
  const [trend, setTrend] = useState([]);
  const [cityProfit, setCityProfit] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [expenseSummary, setExpenseSummary] = useState({ data: [], total: 0 });
  const [loading, setLoading] = useState(true);

  // Component detail
  const [selectedComponent, setSelectedComponent] = useState(null);

  // Expense modal
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [expenseForm, setExpenseForm] = useState({ description: '', amount: '', category: 'fuel', icon: 'fuel', expenseDate: '' });
  const [savingExpense, setSavingExpense] = useState(false);

  // Load cities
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

  // Auto groupBy
  useEffect(() => {
    if (dateRange === 'today' || dateRange === 'week') setGroupBy('day');
    else if (dateRange === 'month') setGroupBy('day');
    else if (dateRange === 'year') setGroupBy('month');
  }, [dateRange]);

  // Load data
  useEffect(() => {
    if (!dateFrom || !dateTo) return;
    loadAll();
  }, [dateFrom, dateTo, cityId, groupBy]);

  async function loadAll() {
    setLoading(true);
    const params = { dateFrom, dateTo };
    if (cityId) params.cityId = cityId;

    try {
      const [profitRes, cityRes, expRes, expSumRes] = await Promise.all([
        analyticsAPI.profitBreakdown({ ...params, groupBy }),
        analyticsAPI.cityProfit(params),
        expensesAPI.list(params),
        expensesAPI.summary(params),
      ]);
      setTotals(profitRes.data?.totals || null);
      setTrend(profitRes.data?.trend || []);
      setCityProfit(cityRes.data?.data || []);
      setExpenses(expRes.data?.data || []);
      setExpenseSummary({ data: expSumRes.data?.data || [], total: expSumRes.data?.total || 0 });
    } catch (err) {
      console.error(err);
      toast.error('Failed to load profit data');
    } finally { setLoading(false); }
  }

  // Computed total profit
  const totalProfit = useMemo(() => {
    if (!totals) return 0;
    return (totals.totalRent || 0) + (totals.totalLabor || 0) + (totals.totalBB || 0) + (totals.totalTT || 0) + (totals.totalAdvance || 0)
      - (totals.totalDelivery || 0) - (totals.totalVehicleRent || 0) - (totals.totalCommission || 0);
  }, [totals]);

  const profitAfterExpenses = useMemo(() => totalProfit - (expenseSummary.total || 0), [totalProfit, expenseSummary.total]);

  // Component day-wise detail data
  const componentDetail = useMemo(() => {
    if (!selectedComponent || !trend.length) return [];
    const key = selectedComponent;
    return trend.map((row, i) => {
      const val = row[key] || 0;
      const prev = i > 0 ? (trend[i - 1][key] || 0) : 0;
      const change = i === 0 ? null : prev === 0 ? (val > 0 ? 100 : 0) : (((val - prev) / prev) * 100);
      return { date: row.date, amount: val, change };
    });
  }, [selectedComponent, trend]);

  // Expense handlers
  async function handleCreateExpense(e) {
    e.preventDefault();
    if (!expenseForm.description || !expenseForm.amount) return toast.error('Fill all fields');
    setSavingExpense(true);
    try {
      await expensesAPI.create({
        description: expenseForm.description,
        amount: parseFloat(expenseForm.amount),
        category: expenseForm.category,
        icon: expenseForm.icon,
        expenseDate: expenseForm.expenseDate || new Date().toISOString().split('T')[0],
      });
      toast.success('Expense added');
      setShowExpenseModal(false);
      setExpenseForm({ description: '', amount: '', category: 'fuel', icon: 'fuel', expenseDate: '' });
      loadAll();
    } catch (err) {
      toast.error('Failed to add expense');
    } finally { setSavingExpense(false); }
  }

  async function handleDeleteExpense(id) {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await expensesAPI.delete(id);
      toast.success('Expense deleted');
      loadAll();
    } catch (err) {
      toast.error('Failed to delete expense');
    }
  }

  // KPI cards config
  const kpiCards = useMemo(() => {
    if (!totals) return [];
    return [
      { key: null, label: 'Total Profit', value: totalProfit, color: '#22c55e', bg: 'rgba(34,197,94,0.1)', large: true },
      { key: 'rent', label: 'Rent Earned', value: totals.totalRent, color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
      { key: 'labor', label: 'Labor Earned', value: totals.totalLabor, color: '#0ea5e9', bg: 'rgba(14,165,233,0.1)' },
      { key: 'bb', label: 'BB Earned', value: totals.totalBB, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
      { key: 'tt', label: 'TT Earned', value: totals.totalTT, color: '#22c55e', bg: 'rgba(34,197,94,0.1)' },
      { key: null, label: 'Total Expenses', value: expenseSummary.total, color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
    ];
  }, [totals, totalProfit, expenseSummary.total]);

  // City pie data
  const cityPieData = useMemo(() => {
    return cityProfit.map(c => ({ name: c.city, value: c.net || 0 })).filter(c => c.value > 0);
  }, [cityProfit]);

  // Expense pie data
  const expensePieData = useMemo(() => {
    return (expenseSummary.data || []).map(e => ({ name: e.category, value: e.total || 0 }));
  }, [expenseSummary.data]);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      {/* ─── Header ─── */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={() => navigate('/dashboard')}
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', color: 'var(--text-primary)' }}>
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="page-title" style={{ margin: 0 }}>Profit Analytics</h1>
            <p className="page-subtitle" style={{ margin: 0 }}>Detailed profit breakdown & expenses</p>
          </div>
        </div>
      </div>

      {/* ─── Filters ─── */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
        {/* Date Presets */}
        <div style={{ display: 'flex', gap: 0, borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)' }}>
          {[
            { v: 'today', l: 'Day' }, { v: 'week', l: 'Week' },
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
        {/* GroupBy */}
        <div style={{ display: 'flex', gap: 0, borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border)' }}>
          {['day', 'week', 'month'].map(g => (
            <button key={g} onClick={() => setGroupBy(g)}
              style={{ padding: '4px 10px', border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 600,
                background: groupBy === g ? 'var(--primary)' : 'transparent', color: groupBy === g ? '#fff' : 'var(--text-muted)',
              }}>{g.charAt(0).toUpperCase() + g.slice(1)}</button>
          ))}
        </div>
      </div>

      {loading ? (
        <div>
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
          <div style={{ borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-card)', padding: 20, marginBottom: 24 }}>
            <div className="skeleton" style={{ width: 140, height: 16, marginBottom: 16 }} />
            <div className="skeleton" style={{ width: '100%', height: 250 }} />
          </div>
        </div>
      ) : (
        <>
          {/* ─── KPI Cards ─── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 14, marginBottom: 24 }}>
            {kpiCards.map((card, i) => (
              <div key={i}
                onClick={() => card.key && setSelectedComponent(card.key)}
                style={{
                  padding: '18px 16px', borderRadius: 12,
                  border: selectedComponent === card.key && card.key ? `2px solid ${card.color}` : '1px solid var(--border)',
                  background: 'var(--bg-card)',
                  cursor: card.key ? 'pointer' : 'default',
                  transition: 'border 0.15s ease',
                }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {card.label === 'Total Expenses' ? <TrendingDown size={18} color={card.color} /> : <DollarSign size={18} color={card.color} />}
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{card.label}</span>
                </div>
                <div style={{ fontSize: card.large ? 26 : 22, fontWeight: 800, color: card.color }}>
                  ₨ {fmt(card.value)}
                </div>
                {card.key && (
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>Click for day-wise detail</div>
                )}
              </div>
            ))}
          </div>

          {/* ─── Profit Trend Chart ─── */}
          <div className="card" style={{ marginBottom: 24, padding: 20 }}>
            <h3 style={{ margin: '0 0 16px', fontSize: 15 }}>Profit Trend</h3>
            {trend.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No data for this period</div>
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={trend}>
                  <defs>
                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} />
                  <Tooltip contentStyle={tooltipStyle}
                    formatter={(v, name, props) => {
                      const ch = props.payload.change;
                      const suffix = ch != null ? ` (${ch >= 0 ? '+' : ''}${ch.toFixed(1)}%)` : '';
                      return [`₨ ${(v || 0).toLocaleString()}${suffix}`, name];
                    }} />
                  <Area type="monotone" dataKey="profit" stroke="#22c55e" strokeWidth={2} fillOpacity={1} fill="url(#colorProfit)" name="Profit" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* ─── Component Bar Chart ─── */}
          <div className="card" style={{ marginBottom: 24, padding: 20 }}>
            <h3 style={{ margin: '0 0 16px', fontSize: 15 }}>Component Comparison</h3>
            {trend.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No data for this period</div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={trend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#9ca3af' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`₨ ${(v || 0).toLocaleString()}`, '']} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="rent" fill="#6366f1" radius={[3, 3, 0, 0]} name="Rent" />
                  <Bar dataKey="labor" fill="#0ea5e9" radius={[3, 3, 0, 0]} name="Labor" />
                  <Bar dataKey="bb" fill="#f59e0b" radius={[3, 3, 0, 0]} name="BB" />
                  <Bar dataKey="tt" fill="#22c55e" radius={[3, 3, 0, 0]} name="TT" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* ─── Component Day-wise Detail ─── */}
          {selectedComponent && (
            <div className="card" style={{ marginBottom: 24, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h3 style={{ margin: 0, fontSize: 15 }}>
                  Day-wise: <span style={{ color: '#6366f1', textTransform: 'capitalize' }}>{selectedComponent}</span>
                </h3>
                <button onClick={() => setSelectedComponent(null)}
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4 }}>
                  <X size={16} />
                </button>
              </div>
              {componentDetail.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No data</div>
              ) : (
                <div className="table-wrapper" style={{ maxHeight: 400, overflow: 'auto' }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th style={{ textAlign: 'right' }}>Amount</th>
                        <th style={{ textAlign: 'right' }}>% Change</th>
                      </tr>
                    </thead>
                    <tbody>
                      {componentDetail.map((row, i) => (
                        <tr key={i}>
                          <td style={{ fontSize: 13 }}>{row.date}</td>
                          <td style={{ textAlign: 'right', fontWeight: 600 }}>₨ {fmt(row.amount)}</td>
                          <td style={{ textAlign: 'right' }}>
                            {row.change === null ? (
                              <span style={{ color: 'var(--text-muted)' }}>—</span>
                            ) : (
                              <span style={{
                                display: 'inline-flex', alignItems: 'center', gap: 4,
                                padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600,
                                background: row.change >= 0 ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
                                color: row.change >= 0 ? '#22c55e' : '#ef4444',
                              }}>
                                {row.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                                {row.change >= 0 ? '+' : ''}{row.change.toFixed(1)}%
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ─── Row: City Pie + Expense Pie ─── */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
            {/* City Pie */}
            <div className="card" style={{ padding: 20 }}>
              <h3 style={{ margin: '0 0 16px', fontSize: 15 }}>City-wise Profit</h3>
              {cityPieData.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No data</div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <ResponsiveContainer width="55%" height={220}>
                    <PieChart>
                      <Pie data={cityPieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                        {cityPieData.map((d, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`₨ ${v.toLocaleString()}`, '']} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ flex: 1 }}>
                    {cityPieData.map((d, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: COLORS[i % COLORS.length] }} />
                        <span style={{ fontSize: 12, flex: 1, color: 'var(--text-muted)' }}>{d.name}</span>
                        <span style={{ fontSize: 12, fontWeight: 600 }}>₨ {fmt(d.value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Expense by Category Pie */}
            <div className="card" style={{ padding: 20 }}>
              <h3 style={{ margin: '0 0 16px', fontSize: 15 }}>Expenses by Category</h3>
              {expensePieData.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No expenses</div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <ResponsiveContainer width="55%" height={220}>
                    <PieChart>
                      <Pie data={expensePieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                        {expensePieData.map((d, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`₨ ${v.toLocaleString()}`, '']} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ flex: 1 }}>
                    {expensePieData.map((d, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: COLORS[i % COLORS.length] }} />
                        <span style={{ fontSize: 12, flex: 1, color: 'var(--text-muted)', textTransform: 'capitalize' }}>{d.name}</span>
                        <span style={{ fontSize: 12, fontWeight: 600 }}>₨ {fmt(d.value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ─── Expense Section ─── */}
          <div className="card" style={{ marginBottom: 24, padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 15 }}>Expenses</h3>
              <button onClick={() => { setShowExpenseModal(true); setExpenseForm({ description: '', amount: '', category: 'fuel', icon: 'fuel', expenseDate: '' }); }}
                style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600, background: 'var(--primary)', color: '#fff' }}>
                <Plus size={14} /> Add Expense
              </button>
            </div>
            {expenses.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No expenses recorded</div>
            ) : (
              <div className="table-wrapper" style={{ maxHeight: 350, overflow: 'auto' }}>
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Description</th>
                      <th>Category</th>
                      <th style={{ textAlign: 'right' }}>Amount</th>
                      <th style={{ textAlign: 'center', width: 50 }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {expenses.map(exp => (
                      <tr key={exp.id}>
                        <td style={{ fontSize: 12 }}>{exp.expenseDate ? new Date(exp.expenseDate).toLocaleDateString() : '—'}</td>
                        <td style={{ fontWeight: 500 }}>{exp.description}</td>
                        <td>
                          <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600, background: 'rgba(99,102,241,0.12)', color: '#6366f1', textTransform: 'capitalize' }}>
                            {exp.category}
                          </span>
                        </td>
                        <td style={{ textAlign: 'right', fontWeight: 600 }}>₨ {fmt(exp.amount)}</td>
                        <td style={{ textAlign: 'center' }}>
                          <button onClick={() => handleDeleteExpense(exp.id)}
                            style={{ background: 'rgba(239,68,68,0.1)', border: 'none', borderRadius: 6, padding: '4px 6px', cursor: 'pointer', color: '#ef4444' }}>
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* ─── Profit After Expenses ─── */}
          <div style={{
            padding: '24px 20px', borderRadius: 12, marginBottom: 24,
            border: `2px solid ${profitAfterExpenses >= 0 ? '#22c55e' : '#ef4444'}`,
            background: profitAfterExpenses >= 0 ? 'rgba(34,197,94,0.06)' : 'rgba(239,68,68,0.06)',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 6 }}>Profit After Expenses</div>
            <div style={{ fontSize: 36, fontWeight: 800, color: profitAfterExpenses >= 0 ? '#22c55e' : '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              {profitAfterExpenses >= 0 ? <TrendingUp size={28} /> : <TrendingDown size={28} />}
              ₨ {fmt(Math.abs(profitAfterExpenses))}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
              Total Profit ₨ {fmt(totalProfit)} — Expenses ₨ {fmt(expenseSummary.total)}
            </div>
          </div>
        </>
      )}

      {/* ─── Add Expense Modal ─── */}
      {showExpenseModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
          onClick={() => setShowExpenseModal(false)}>
          <div style={{ background: 'var(--bg-card)', borderRadius: 16, padding: 24, width: 420, maxWidth: '90vw', border: '1px solid var(--border)' }}
            onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: 16 }}>Add Expense</h3>
              <button onClick={() => setShowExpenseModal(false)}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4 }}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleCreateExpense}>
              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Description</label>
                <input className="form-input" value={expenseForm.description} onChange={e => setExpenseForm({ ...expenseForm, description: e.target.value })}
                  placeholder="Expense description" style={{ width: '100%' }} />
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Amount</label>
                <input className="form-input" type="number" value={expenseForm.amount} onChange={e => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                  placeholder="0" style={{ width: '100%' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Category</label>
                  <select className="form-select" value={expenseForm.category} onChange={e => setExpenseForm({ ...expenseForm, category: e.target.value })} style={{ width: '100%' }}>
                    {CATEGORY_OPTIONS.map(c => <option key={c} value={c} style={{ textTransform: 'capitalize' }}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Icon</label>
                  <select className="form-select" value={expenseForm.icon} onChange={e => setExpenseForm({ ...expenseForm, icon: e.target.value })} style={{ width: '100%' }}>
                    {ICON_OPTIONS.map(ic => <option key={ic} value={ic}>{ic.charAt(0).toUpperCase() + ic.slice(1)}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Date</label>
                <input className="form-input" type="date" value={expenseForm.expenseDate} onChange={e => setExpenseForm({ ...expenseForm, expenseDate: e.target.value })}
                  style={{ width: '100%' }} />
              </div>
              <button type="submit" disabled={savingExpense}
                style={{ width: '100%', padding: '10px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600, background: 'var(--primary)', color: '#fff', opacity: savingExpense ? 0.6 : 1 }}>
                {savingExpense ? 'Saving...' : 'Add Expense'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
