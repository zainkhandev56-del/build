import { useEffect, useState } from 'react';
import { citiesAPI } from '../../services/api';
import { CheckCircle, XCircle, Save, Plus, Search, X, History, Settings, Clock, User, MapPin, ArrowUpDown } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CityManager() {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({ name: '' });
  const [saving, setSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name-asc');
  const [editingId, setEditingId] = useState(null);

  // History modal
  const [showHistory, setShowHistory] = useState(false);
  const [historyData, setHistoryData] = useState([]);
  const [historyPage, setHistoryPage] = useState(1);
  const historyPageSize = 10;
  const [historyFilterCity, setHistoryFilterCity] = useState('');

  // Delivery charges modal
  const [deliveryModal, setDeliveryModal] = useState(null);

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    try {
      const res = await citiesAPI.list({ all: true, paginate: false });
      setData(res.data.data || []);
    } catch {
      toast.error('Failed to load cities.');
    }
  }

  // Filter cities by search, then sort
  const filteredData = (() => {
    let result = searchQuery.trim()
      ? data.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()))
      : [...data];

    result.sort((a, b) => {
      switch (sortBy) {
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'status':
          return (b.isActive === false ? 0 : 1) - (a.isActive === false ? 0 : 1);
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        default:
          return 0;
      }
    });

    return result;
  })();

  async function handleAdd() {
    if (!formData.name.trim()) { toast.error('Please enter City name'); return; }
    setSaving(true);
    try {
      if (editingId) {
        await citiesAPI.update(editingId, { name: formData.name.trim() });
        toast.success('City updated!');
      } else {
        await citiesAPI.create({ name: formData.name.trim() });
        toast.success('City added!');
      }
      setEditingId(null);
      setFormData({ name: '' });
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to save city.');
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleStatus(id, currentlyActive) {
    try {
      await citiesAPI.update(id, { isActive: !currentlyActive });
      toast.success(currentlyActive ? 'City deactivated' : 'City activated');
      loadData();
    } catch {
      toast.error('Failed to update status.');
    }
  }

  async function loadHistory() {
    try {
      const res = await citiesAPI.history();
      setHistoryData(res.data.data || []);
      setShowHistory(true);
    } catch {
      toast.error('Failed to load history.');
    }
  }

  async function handleSaveDelivery() {
    if (!deliveryModal) return;
    try {
      await citiesAPI.update(deliveryModal.id, {
        deliveryChargeType: deliveryModal.type,
        deliveryChargePercent: parseInt(deliveryModal.percent) || 0,
      });
      setDeliveryModal(null);
      toast.success('Delivery charges updated!');
      loadData();
    } catch {
      toast.error('Failed to update delivery charges.');
    }
  }

  function handleEditClick(d) {
    setEditingId(d.id);
    setFormData({ name: d.name || '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Format history details into readable text
  function formatHistoryDetails(details) {
    if (!details) return '';
    return details.split(' | ').map((part, i) => (
      <span key={i} style={{ display: 'block', fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        {part}
      </span>
    ));
  }

  // Format relative time
  function timeAgo(date) {
    const now = new Date();
    const d = new Date(date);
    const diffMs = now - d;
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 7) return `${days}d ago`;
    return d.toLocaleDateString();
  }

  return (
    <>
      {/* ─── Add/Edit Form ─── */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ fontSize: 14, margin: 0 }}>{editingId ? 'Edit' : 'Add New'} City</h3>
          {editingId && (
            <button className="btn-secondary btn-sm" onClick={() => { setEditingId(null); setFormData({ name: '' }); }}>Cancel Edit</button>
          )}
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }}>
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Name</label>
            <input className="form-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
              placeholder="City name" onKeyDown={e => e.key === 'Enter' && handleAdd()} />
          </div>
          <button className="btn-primary" onClick={handleAdd} disabled={saving} style={{ display: 'flex', alignItems: 'center', gap: '6px', height: 42 }}>
            {saving ? 'Saving...' : (editingId ? <><Save size={16} /> Save</> : <><Plus size={16} /> Add</>)}
          </button>
        </div>
      </div>

      {/* ─── Header with Search & History ─── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ fontSize: 16, margin: 0 }}>Manage Cities <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 400 }}>({filteredData.length})</span></h3>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button className="btn-secondary btn-sm" onClick={loadHistory} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <History size={14} /> History
          </button>
          <div style={{ position: 'relative', width: 160 }}>
            <ArrowUpDown size={14} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)', pointerEvents: 'none' }} />
            <select className="form-select" value={sortBy} onChange={e => setSortBy(e.target.value)}
              style={{ paddingLeft: 32, fontSize: 13, height: 36, appearance: 'auto' }}>
              <option value="name-asc">Name A→Z</option>
              <option value="name-desc">Name Z→A</option>
              <option value="status">Active First</option>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
          <div style={{ position: 'relative', width: 220 }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)' }} />
            <input className="form-input" placeholder="Search..." style={{ paddingLeft: 32, fontSize: 13 }}
              value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          </div>
        </div>
      </div>

      {/* ─── City Cards Grid ─── */}
      {filteredData.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
          <MapPin size={40} style={{ opacity: 0.2, marginBottom: 8 }} />
          <p>No cities found.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filteredData.map(d => (
            <div key={d.id} style={{
              padding: '16px 20px', borderRadius: 12,
              border: '1px solid var(--border)',
              background: 'var(--bg-card)',
              opacity: d.isActive !== false ? 1 : 0.6,
              transition: 'all 0.2s',
            }}>
              {/* Top Row: Name + Status + Actions */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: d.deliveryChargePercent > 0 ? 12 : 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MapPin size={18} color="var(--primary)" />
                  </div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 600 }}>{d.name}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <button
                    onClick={() => handleToggleStatus(d.id, d.isActive !== false)}
                    style={{
                      cursor: 'pointer', border: 'none', padding: '5px 14px', borderRadius: 20, fontWeight: 600, fontSize: 11,
                      background: d.isActive !== false ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
                      color: d.isActive !== false ? '#22c55e' : '#ef4444',
                    }}
                  >
                    {d.isActive !== false ? 'Active' : 'Deactive'}
                  </button>
                  {d.isActive !== false && (
                    <button className="btn-secondary btn-sm" onClick={() => handleEditClick(d)} style={{ fontSize: 12 }}>Edit</button>
                  )}
                  <button className="btn-secondary btn-sm" onClick={() => setDeliveryModal({
                    id: d.id, name: d.name,
                    type: d.deliveryChargeType || 'NET',
                    percent: d.deliveryChargePercent || 0,
                  })} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12 }}>
                    <Settings size={12} /> Delivery
                  </button>
                </div>
              </div>

              {/* Delivery Charges - Full Width Highlighted Bar */}
              {d.deliveryChargePercent > 0 && (
                <div style={{
                  padding: '10px 16px', borderRadius: 8, marginTop: 4,
                  background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(118,75,162,0.08))',
                  border: '1px solid rgba(99,102,241,0.15)',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Delivery Charges</span>
                    <span style={{
                      padding: '3px 10px', borderRadius: 4, fontSize: 11, fontWeight: 700,
                      background: d.deliveryChargeType === 'RENT' ? 'rgba(245,158,11,0.15)' : 'rgba(34,197,94,0.15)',
                      color: d.deliveryChargeType === 'RENT' ? '#f59e0b' : '#22c55e',
                    }}>
                      {d.deliveryChargeType === 'RENT' ? 'By Rent' : 'By Net'}
                    </span>
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary)' }}>
                    {d.deliveryChargePercent}%
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ─── History Modal — Table Style ─── */}
      {showHistory && (() => {
        const filtered = historyFilterCity ? historyData.filter(h => (h.cityName || '').toLowerCase().includes(historyFilterCity.toLowerCase())) : historyData;
        const paginatedHistory = filtered.slice((historyPage - 1) * historyPageSize, historyPage * historyPageSize);
        const historyTotalPages = Math.ceil(filtered.length / historyPageSize);
        return (
        <div className="modal-overlay" onClick={() => setShowHistory(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 850, maxHeight: '85vh', overflow: 'auto', padding: '28px 32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <History size={18} /> City History ({filtered.length}{filtered.length !== historyData.length ? ` / ${historyData.length}` : ''})
              </h3>
              <button className="btn-secondary btn-sm" onClick={() => setShowHistory(false)}><X size={14} /></button>
            </div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
              <select className="form-select" value={historyFilterCity} onChange={e => { setHistoryFilterCity(e.target.value); setHistoryPage(1); }} style={{ flex: 1, fontSize: 12 }}>
                <option value="">All Cities</option>
                {[...new Set(historyData.map(h => h.cityName).filter(Boolean))].map(name => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
              {historyFilterCity && <button className="btn-secondary btn-sm" onClick={() => { setHistoryFilterCity(''); setHistoryPage(1); }} style={{ fontSize: 11 }}>Clear</button>}
            </div>
            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}><p>No history found.</p></div>
            ) : (
              <>
                <div className="table-wrapper">
                  <table>
                    <thead><tr><th>Date</th><th>City</th><th>Action</th><th>Details</th><th>By</th></tr></thead>
                    <tbody>
                      {paginatedHistory.map(h => (
                        <tr key={h.id}>
                          <td style={{ fontSize: 11, whiteSpace: 'nowrap' }}>{new Date(h.createdAt).toLocaleDateString()}<br/><span style={{ color: 'var(--text-muted)', fontSize: 10 }}>{new Date(h.createdAt).toLocaleTimeString()}</span></td>
                          <td style={{ fontWeight: 600 }}>{h.cityName || ''}</td>
                          <td><span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600, background: h.action === 'CREATE' ? 'rgba(34,197,94,0.1)' : 'rgba(99,102,241,0.1)', color: h.action === 'CREATE' ? '#22c55e' : '#6366f1' }}>{h.action}</span></td>
                          <td style={{ fontSize: 13 }}>{(h.details || '').split(' | ').map((p, j) => <div key={j} style={{ lineHeight: 1.6 }}>{p}</div>)}</td>
                          <td style={{ fontSize: 11, color: 'var(--text-muted)' }}>{h.performedBy}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {historyTotalPages > 1 && (
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 16 }}>
                    <button className="btn-secondary btn-sm" disabled={historyPage <= 1} onClick={() => setHistoryPage(p => p - 1)}>Prev</button>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)', alignSelf: 'center' }}>{historyPage} / {historyTotalPages}</span>
                    <button className="btn-secondary btn-sm" disabled={historyPage >= historyTotalPages} onClick={() => setHistoryPage(p => p + 1)}>Next</button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
        );
      })()}

      {/* ─── Delivery Charges Modal ─── */}
      {deliveryModal && (
        <div className="modal-overlay" onClick={() => setDeliveryModal(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 450 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: 16 }}>Delivery Charges — {deliveryModal.name}</h3>
              <button className="btn-secondary btn-sm" onClick={() => setDeliveryModal(null)}><X size={14} /></button>
            </div>
            <div className="form-group" style={{ marginBottom: 16 }}>
              <label className="form-label">Calculate By</label>
              <select className="form-select" value={deliveryModal.type} onChange={e => setDeliveryModal({ ...deliveryModal, type: e.target.value })}>
                <option value="NET">Net Amount</option>
                <option value="RENT">Rent</option>
              </select>
            </div>
            <div className="form-group" style={{ marginBottom: 20 }}>
              <label className="form-label">Percentage (%)</label>
              <input className="form-input" type="number" min="0" max="100" value={deliveryModal.percent}
                onChange={e => setDeliveryModal({ ...deliveryModal, percent: e.target.value })}
                style={{ fontSize: 24, fontWeight: 700, textAlign: 'center', padding: '12px 16px' }} />
            </div>

            {/* Preview */}
            <div style={{
              padding: '12px 16px', borderRadius: 8, marginBottom: 20,
              background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(118,75,162,0.08))',
              border: '1px solid rgba(99,102,241,0.15)',
              textAlign: 'center',
            }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Preview: </span>
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
                {deliveryModal.percent || 0}% of {deliveryModal.type === 'RENT' ? 'Rent' : 'Net Amount'}
              </span>
            </div>

            <button className="btn-primary" onClick={handleSaveDelivery} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <Save size={16} /> Save Delivery Charges
            </button>
          </div>
        </div>
      )}
    </>
  );
}
