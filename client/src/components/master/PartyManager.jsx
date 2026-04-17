import { useEffect, useState, useMemo } from 'react';
import { partiesAPI, citiesAPI, itemsAPI, subItemsAPI } from '../../services/api';
import { Save, Plus, Search, X, Edit, MapPin, CheckCircle, History } from 'lucide-react';
import toast from 'react-hot-toast';
import Pagination from '../Pagination';

export default function PartyManager() {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [cities, setCities] = useState([]);
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    name: '', cityId: '', itemId: '', subItemId: '', rent: '', labor: '',
    biltyCharges: '', partyType: 'SENDER', ttEnabled: false,
  });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [allParties, setAllParties] = useState([]);

  // Sub-items for selected item
  const [availableSubItems, setAvailableSubItems] = useState([]);

  // History modal
  const [showHistory, setShowHistory] = useState(false);
  const [historyData, setHistoryData] = useState([]);

  useEffect(() => {
    citiesAPI.list({ paginate: false }).then(res => setCities((res.data?.data || []).filter(c => c.isActive !== false)));
    itemsAPI.list({ paginate: false }).then(res => setItems((res.data?.data || []).filter(i => i.isActive !== false)));
    partiesAPI.list({ paginate: false }).then(res => setAllParties(res.data?.data || []));
  }, []);

  // Load sub-items when item changes
  useEffect(() => {
    if (formData.itemId) {
      subItemsAPI.list({ itemId: formData.itemId }).then(res => {
        setAvailableSubItems((res.data?.data || []).filter(s => s.isActive));
      });
    } else {
      setAvailableSubItems([]);
      setFormData(f => ({ ...f, subItemId: '' }));
    }
  }, [formData.itemId]);

  useEffect(() => {
    if (!selectedCity) return;
    loadData();
  }, [selectedCity, currentPage, pageSize, searchQuery]);

  async function loadData() {
    try {
      if (searchQuery.trim()) {
        const res = await partiesAPI.list({ paginate: false, cityId: selectedCity });
        const filtered = (res.data?.data || []).filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
        setTotalPages(Math.ceil(filtered.length / pageSize));
        setTotal(filtered.length);
        setData(filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize));
      } else {
        const res = await partiesAPI.list({ page: currentPage, limit: pageSize, cityId: selectedCity });
        setData(res.data?.data || []);
        setTotal(res.data?.total || 0);
        setTotalPages(Math.ceil((res.data?.total || 0) / pageSize));
      }
    } catch { setMsg({ type: 'error', text: 'Failed to load parties.' }); }
  }

  async function handleSave() {
    setMsg({ type: '', text: '' });
    if (!formData.name.trim()) { toast.error('Please enter Party Name'); return; }
    if (!formData.cityId) { toast.error('Please select a City first'); return; }

    setSaving(true);
    try {
      const payload = {
        name: formData.name.trim(),
        cityId: parseInt(formData.cityId),
        itemId: formData.itemId ? parseInt(formData.itemId) : null,
        subItemId: formData.subItemId ? parseInt(formData.subItemId) : null,
        rent: parseInt(formData.rent) || 0,
        labor: parseInt(formData.labor) || 0,
        biltyCharges: parseInt(formData.biltyCharges) || 0,
        partyType: formData.partyType,
        ttEnabled: formData.ttEnabled,
      };
      if (editingId) {
        await partiesAPI.update(editingId, payload);
        setMsg({ type: 'success', text: 'Party updated!' });
      } else {
        await partiesAPI.create(payload);
        setMsg({ type: 'success', text: 'Party added!' });
      }
      setEditingId(null);
      setFormData({ name: '', cityId: '', itemId: '', subItemId: '', rent: '', labor: '', biltyCharges: '', partyType: 'SENDER', ttEnabled: false });
      setTimeout(() => setMsg({ type: '', text: '' }), 3000);
      partiesAPI.list({ paginate: false }).then(res => setAllParties(res.data?.data || []));
      if (selectedCity) loadData();
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.error || 'Failed to save.' });
    } finally { setSaving(false); }
  }

  function handleEditClick(p) {
    setEditingId(p.id);
    setFormData({
      name: p.name, cityId: p.cityId, itemId: p.itemId || '', subItemId: p.subItemId || '',
      rent: p.rent || '', labor: p.labor || '', biltyCharges: p.biltyCharges || '',
      partyType: p.partyType || 'SENDER', ttEnabled: p.ttEnabled || false,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function loadHistory() {
    try {
      // Use audit logs for PARTY entity
      const res = await citiesAPI.history(); // reuse - we'll filter client-side or add party history endpoint later
      // For now show a message; actual history would need a dedicated endpoint
      setHistoryData([]);
      setShowHistory(true);
    } catch {
      setMsg({ type: 'error', text: 'Failed to load history.' });
    }
  }

  const cityGroups = useMemo(() => {
    const groups = {};
    allParties.forEach(p => {
      if (!groups[p.cityId]) groups[p.cityId] = { name: p.city?.name || 'Unknown', count: 0 };
      groups[p.cityId].count++;
    });
    return groups;
  }, [allParties]);

  // Group data by item type for display
  const groupedByItem = useMemo(() => {
    const groups = {};
    data.forEach(p => {
      const key = p.item?.name || 'General';
      if (!groups[key]) groups[key] = [];
      groups[key].push(p);
    });
    return groups;
  }, [data]);

  const showTTColumn = data.some(p => p.ttEnabled);

  return (
    <>
      {/* ─── Add/Edit Form ─── */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ fontSize: 14, margin: 0 }}>{editingId ? 'Edit' : 'Add New'} Party</h3>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {editingId && (
              <button className="btn-secondary btn-sm" onClick={() => { setEditingId(null); setFormData({ name: '', cityId: '', itemId: '', subItemId: '', rent: '', labor: '', biltyCharges: '', partyType: 'SENDER', ttEnabled: false }); }}>Cancel Edit</button>
            )}
          </div>
        </div>

        {/* Sender/Receiver Toggle */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 16, borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)', width: 'fit-content' }}>
          {['SENDER', 'RECEIVER'].map(type => (
            <button
              key={type}
              onClick={() => setFormData({ ...formData, partyType: type })}
              style={{
                padding: '8px 20px', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13,
                background: formData.partyType === type ? 'var(--primary)' : 'transparent',
                color: formData.partyType === type ? '#fff' : 'var(--text-muted)',
                transition: 'all 0.2s',
              }}
            >
              By {type.charAt(0) + type.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        <div className="form-row">
          <div className="form-group" style={{ flex: 2 }}>
            <label className="form-label">Party Name</label>
            <input className="form-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="Party name (case-insensitive)" />
          </div>
          <div className="form-group">
            <label className="form-label">City</label>
            <select className="form-select" value={formData.cityId} onChange={e => setFormData({ ...formData, cityId: e.target.value })}>
              <option value="">Select City...</option>
              {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Type of Item</label>
            <select className="form-select" value={formData.itemId} onChange={e => setFormData({ ...formData, itemId: e.target.value, subItemId: '' })}>
              <option value="">All Items</option>
              {items.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
            </select>
          </div>
        </div>

        {/* Sub-item dropdown (only if item has sub-items) */}
        {availableSubItems.length > 0 && (
          <div className="form-row" style={{ marginTop: 8 }}>
            <div className="form-group">
              <label className="form-label">Sub Item</label>
              <select className="form-select" value={formData.subItemId} onChange={e => setFormData({ ...formData, subItemId: e.target.value })}>
                <option value="">Select Sub Item...</option>
                {availableSubItems.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          </div>
        )}

        <div className="form-row" style={{ marginTop: 8 }}>
          <div className="form-group">
            <label className="form-label">Rent</label>
            <input className="form-input" type="number" step="1" min="0" value={formData.rent} onChange={e => setFormData({ ...formData, rent: e.target.value })} placeholder="0" />
          </div>
          <div className="form-group">
            <label className="form-label">Labor</label>
            <input className="form-input" type="number" step="1" min="0" value={formData.labor} onChange={e => setFormData({ ...formData, labor: e.target.value })} placeholder="0" />
          </div>
          <div className="form-group">
            <label className="form-label">Bilty Charges</label>
            <input className="form-input" type="number" step="1" min="0" value={formData.biltyCharges} onChange={e => setFormData({ ...formData, biltyCharges: e.target.value })} placeholder="0" />
          </div>
          <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button className="btn-primary" onClick={handleSave} disabled={saving} style={{ display: 'flex', alignItems: 'center', gap: 6, width: '100%', justifyContent: 'center' }}>
              {saving ? 'Saving...' : (editingId ? <><Save size={16} /> Update</> : <><Plus size={16} /> Add Party</>)}
            </button>
          </div>
        </div>

        {/* TT Toggle (appears after rent/labor entered) */}
        {(parseInt(formData.rent) > 0 || parseInt(formData.labor) > 0) && (
          <div style={{ marginTop: 12 }}>
            <button
              onClick={() => setFormData({ ...formData, ttEnabled: !formData.ttEnabled })}
              style={{
                padding: '6px 14px', borderRadius: 6, border: '1px solid var(--border)', cursor: 'pointer',
                fontWeight: 600, fontSize: 12,
                background: formData.ttEnabled ? 'rgba(34,197,94,0.1)' : 'transparent',
                color: formData.ttEnabled ? '#22c55e' : 'var(--text-muted)',
              }}
            >
              {formData.ttEnabled ? '✓ TT Enabled' : '+ Enable TT'}
            </button>
          </div>
        )}

        {msg.text && (
          <div style={{ marginTop: 12, padding: '8px 12px', borderRadius: 6, fontSize: 13, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            background: msg.type === 'error' ? 'rgba(239,68,68,0.08)' : 'rgba(34,197,94,0.08)',
            color: msg.type === 'error' ? '#ef4444' : '#22c55e'
          }}>
            {msg.text}
            <button onClick={() => setMsg({ type: '', text: '' })} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}><X size={14} /></button>
          </div>
        )}
      </div>

      {/* ─── City Cards ─── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ fontSize: 16, margin: 0 }}>Select a City to View Parties</h3>
        <button className="btn-secondary btn-sm" onClick={loadHistory} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <History size={14} /> History
        </button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12, marginBottom: 20 }}>
        {Object.entries(cityGroups).map(([cId, group]) => (
          <div
            key={cId}
            onClick={() => { setSelectedCity(selectedCity === cId ? null : cId); setSearchQuery(''); setCurrentPage(1); }}
            style={{
              padding: '16px 12px', borderRadius: 10, textAlign: 'center', cursor: 'pointer',
              border: selectedCity === cId ? '2px solid var(--primary)' : '1px solid var(--border)',
              background: selectedCity === cId ? 'rgba(99,102,241,0.06)' : 'var(--bg-card)',
              transition: 'all 0.2s',
            }}
          >
            <MapPin size={22} color={selectedCity === cId ? '#6366f1' : 'var(--text-muted)'} style={{ marginBottom: 6 }} />
            <div style={{ fontWeight: 600, fontSize: 14 }}>{group.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{group.count} parties</div>
          </div>
        ))}
        {Object.keys(cityGroups).length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No parties yet. Add one above.</div>
        )}
      </div>

      {/* ─── Party Table ─── */}
      {selectedCity && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ fontSize: 15, margin: 0 }}>
              {cityGroups[selectedCity]?.name} — Parties ({total})
            </h3>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              {showTTColumn && (
                <span style={{ fontSize: 11, padding: '4px 8px', background: 'rgba(34,197,94,0.1)', color: '#22c55e', borderRadius: 4, fontWeight: 600 }}>
                  TT
                </span>
              )}
              <div style={{ position: 'relative', width: 220 }}>
                <Search size={14} style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-muted)' }} />
                <input className="form-input" placeholder="Search..." style={{ paddingLeft: 30, fontSize: 13 }}
                  value={searchQuery} onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); }} />
              </div>
            </div>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th style={{ paddingLeft: 16 }}>Party Name</th>
                  <th>Type</th>
                  <th>Item</th>
                  <th>Rent</th>
                  <th>Labor</th>
                  <th>B.Chg</th>
                  <th>TT</th>
                  <th style={{ width: 80 }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(groupedByItem).map(([itemName, parties]) => (
                  parties.map((p, idx) => (
                    <tr key={p.id}>
                      <td style={{ paddingLeft: 16, fontWeight: 500 }}>
                        {p.name}
                        {p.subItem && <span style={{ fontSize: 10, marginLeft: 6, padding: '1px 6px', background: 'rgba(99,102,241,0.1)', color: 'var(--primary)', borderRadius: 3 }}>{p.subItem.name}</span>}
                      </td>
                      <td>
                        <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 4, fontWeight: 600,
                          background: p.partyType === 'SENDER' ? 'rgba(99,102,241,0.1)' : 'rgba(245,158,11,0.1)',
                          color: p.partyType === 'SENDER' ? '#6366f1' : '#f59e0b',
                        }}>
                          {p.partyType === 'SENDER' ? 'S' : 'R'}
                        </span>
                      </td>
                      <td>{p.item?.name || <span style={{ color: 'var(--text-muted)' }}>Any</span>}</td>
                      <td>{p.rent > 0 ? `₨ ${p.rent}` : <span style={{ color: 'var(--text-muted)' }}>—</span>}</td>
                      <td>{p.labor > 0 ? `₨ ${p.labor}` : <span style={{ color: 'var(--text-muted)' }}>—</span>}</td>
                      <td>{p.biltyCharges > 0 ? `₨ ${p.biltyCharges}` : <span style={{ color: 'var(--text-muted)' }}>—</span>}</td>
                      <td>
                        {p.ttEnabled ? (
                          <CheckCircle size={16} color="#22c55e" />
                        ) : (
                          <span style={{ color: 'var(--text-muted)' }}>—</span>
                        )}
                      </td>
                      <td>
                        <button className="btn-secondary btn-sm" onClick={() => handleEditClick(p)} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Edit size={14} /> Edit
                        </button>
                      </td>
                    </tr>
                  ))
                ))}
                {data.length === 0 && (
                  <tr><td colSpan="8" style={{ textAlign: 'center', padding: 20, color: 'var(--text-muted)' }}>No parties found.</td></tr>
                )}
              </tbody>
            </table>
            <Pagination
              currentPage={currentPage} totalPages={totalPages}
              setCurrentPage={setCurrentPage} pageSize={pageSize} setPageSize={setPageSize}
            />
          </div>
        </>
      )}

      {/* History Modal */}
      {showHistory && (
        <div className="modal-overlay" onClick={() => setShowHistory(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 700, maxHeight: '80vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16 }}>Party History</h3>
              <button className="btn-secondary btn-sm" onClick={() => setShowHistory(false)}><X size={14} /></button>
            </div>
            {historyData.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: 20 }}>No history yet.</p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr><th>Date</th><th>Action</th><th>Details</th><th>By</th></tr>
                  </thead>
                  <tbody>
                    {historyData.map(h => (
                      <tr key={h.id}>
                        <td style={{ fontSize: 12 }}>{new Date(h.createdAt).toLocaleString()}</td>
                        <td><span className={`badge badge-${h.action === 'CREATE' ? 'success' : 'info'}`}>{h.action}</span></td>
                        <td style={{ fontSize: 12 }}>{h.details}</td>
                        <td style={{ fontSize: 12 }}>{h.performedBy}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
