import { useEffect, useState, useMemo } from 'react';
import { partiesAPI, citiesAPI, itemsAPI, subItemsAPI } from '../../services/api';
import { Save, Plus, Search, X, Edit, MapPin, CheckCircle, History, Clock, User, Users, ArrowUpDown, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

export default function PartyManager() {
  const [cities, setCities] = useState([]);
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    name: '', cityId: '', itemId: '', subItemId: '', rent: '', labor: '',
    biltyCharges: '', tt: '', partyType: 'RECEIVER', ttEnabled: false,
  });
  const [saving, setSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [allParties, setAllParties] = useState([]);
  const [availableSubItems, setAvailableSubItems] = useState([]);

  // Sort
  const [sortBy, setSortBy] = useState('name'); // name, item, type, date
  const [showSortMenu, setShowSortMenu] = useState(false);

  // History modal
  const [showHistory, setShowHistory] = useState(false);
  const [historyData, setHistoryData] = useState([]);

  useEffect(() => {
    citiesAPI.list({ paginate: false }).then(res => setCities((res.data?.data || []).filter(c => c.isActive !== false)));
    itemsAPI.list({ paginate: false }).then(res => setItems((res.data?.data || []).filter(i => i.isActive !== false)));
    loadAllParties();
  }, []);

  function loadAllParties() {
    partiesAPI.list({ paginate: false }).then(res => setAllParties(res.data?.data || []));
  }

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

  // Get parties for selected city
  const cityParties = useMemo(() => {
    if (!selectedCity) return [];
    let list = allParties.filter(p => String(p.cityId) === String(selectedCity));
    if (searchQuery.trim()) {
      list = list.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    // Sort
    list.sort((a, b) => {
      if (sortBy === 'item') return (a.item?.name || 'zzz').localeCompare(b.item?.name || 'zzz');
      if (sortBy === 'type') return (a.partyType || '').localeCompare(b.partyType || '');
      if (sortBy === 'date') return new Date(b.createdAt) - new Date(a.createdAt);
      return a.name.localeCompare(b.name);
    });
    return list;
  }, [allParties, selectedCity, searchQuery, sortBy]);

  // Group by item for display
  const groupedParties = useMemo(() => {
    const groups = {};
    cityParties.forEach(p => {
      const key = p.item?.name || 'General';
      if (!groups[key]) groups[key] = { itemName: key, isGeneral: !p.itemId, parties: [] };
      groups[key].parties.push(p);
    });
    return Object.values(groups);
  }, [cityParties]);

  async function handleSave() {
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
        tt: parseInt(formData.tt) || 0,
        partyType: formData.partyType,
        ttEnabled: formData.ttEnabled,
      };
      if (editingId) {
        await partiesAPI.update(editingId, payload);
        toast.success('Party updated!');
      } else {
        await partiesAPI.create(payload);
        toast.success('Party added!');
      }
      resetForm();
      loadAllParties();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to save.');
    } finally { setSaving(false); }
  }

  function resetForm() {
    setEditingId(null);
    setFormData({ name: '', cityId: '', itemId: '', subItemId: '', rent: '', labor: '', biltyCharges: '', tt: '', partyType: 'RECEIVER', ttEnabled: false });
  }

  function handleEditClick(p) {
    setEditingId(p.id);
    setFormData({
      name: p.name, cityId: p.cityId, itemId: p.itemId || '', subItemId: p.subItemId || '',
      rent: p.rent || '', labor: p.labor || '', biltyCharges: p.biltyCharges || '', tt: p.tt || '',
      partyType: p.partyType || 'RECEIVER', ttEnabled: p.ttEnabled || false,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function loadHistory() {
    try {
      const res = await partiesAPI.history();
      setHistoryData(res.data.data || []);
      setShowHistory(true);
    } catch { toast.error('Failed to load history.'); }
  }

  const cityGroups = useMemo(() => {
    const groups = {};
    allParties.forEach(p => {
      if (!groups[p.cityId]) groups[p.cityId] = { name: p.city?.name || 'Unknown', count: 0 };
      groups[p.cityId].count++;
    });
    return groups;
  }, [allParties]);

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

  const sortOptions = [
    { value: 'name', label: 'Party Name' },
    { value: 'item', label: 'Item Type' },
    { value: 'type', label: 'Sender / Receiver' },
    { value: 'date', label: 'Date Added' },
  ];

  return (
    <>
      {/* ─── Add/Edit Form ─── */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ fontSize: 14, margin: 0 }}>{editingId ? 'Edit' : 'Add New'} Party</h3>
          {editingId && (
            <button className="btn-secondary btn-sm" onClick={resetForm}>Cancel Edit</button>
          )}
        </div>

        {/* Sender/Receiver Toggle — Receiver default */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 16, borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)', width: 'fit-content' }}>
          {['RECEIVER', 'SENDER'].map(type => (
            <button key={type} onClick={() => setFormData({ ...formData, partyType: type })}
              style={{
                padding: '8px 20px', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13,
                background: formData.partyType === type ? 'var(--primary)' : 'transparent',
                color: formData.partyType === type ? '#fff' : 'var(--text-muted)',
                transition: 'all 0.2s',
              }}>
              By {type.charAt(0) + type.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        <div className="form-row">
          <div className="form-group" style={{ flex: 2 }}>
            <label className="form-label">Party Name</label>
            <input className="form-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
              placeholder="Party name" onKeyDown={e => e.key === 'Enter' && handleSave()} />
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
              {items.map(i => <option key={i.id} value={i.id}>{i.name} {i.subItems?.length > 0 ? `(${i.subItems.filter(s=>s.isActive).length} sub)` : ''}</option>)}
            </select>
          </div>
        </div>

        {/* Sub-item dropdown */}
        {availableSubItems.length > 0 && (
          <div className="form-row" style={{ marginTop: 8 }}>
            <div className="form-group" style={{ flex: 1 }}>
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

        {/* TT Toggle + TT Value — appears after rent/labor entered */}
        {(parseInt(formData.rent) > 0 || parseInt(formData.labor) > 0 || parseInt(formData.biltyCharges) > 0) && (
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              onClick={() => setFormData({ ...formData, ttEnabled: !formData.ttEnabled, tt: formData.ttEnabled ? '' : formData.tt })}
              style={{
                padding: '8px 16px', borderRadius: 8, border: '1px solid var(--border)', cursor: 'pointer',
                fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6,
                background: formData.ttEnabled ? 'rgba(34,197,94,0.1)' : 'transparent',
                color: formData.ttEnabled ? '#22c55e' : 'var(--text-muted)',
              }}
            >
              <Zap size={14} /> {formData.ttEnabled ? 'TT Enabled' : 'Enable TT'}
            </button>
            {formData.ttEnabled && (
              <div className="form-group" style={{ margin: 0, flex: 1, maxWidth: 200 }}>
                <input className="form-input" type="number" min="0" value={formData.tt}
                  onChange={e => setFormData({ ...formData, tt: e.target.value })}
                  placeholder="TT value" style={{ fontSize: 14, fontWeight: 600 }} />
              </div>
            )}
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
          <div key={cId} onClick={() => { setSelectedCity(selectedCity === cId ? null : cId); setSearchQuery(''); }}
            style={{
              padding: '16px 12px', borderRadius: 10, textAlign: 'center', cursor: 'pointer',
              border: selectedCity === cId ? '2px solid var(--primary)' : '1px solid var(--border)',
              background: selectedCity === cId ? 'rgba(99,102,241,0.06)' : 'var(--bg-card)',
              transition: 'all 0.2s',
            }}>
            <MapPin size={22} color={selectedCity === cId ? '#6366f1' : 'var(--text-muted)'} style={{ marginBottom: 6 }} />
            <div style={{ fontWeight: 600, fontSize: 14 }}>{group.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{group.count} parties</div>
          </div>
        ))}
        {Object.keys(cityGroups).length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No parties yet. Add one above.</div>
        )}
      </div>

      {/* ─── Party List — Card Style ─── */}
      {selectedCity && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: 16, margin: 0 }}>
              {cityGroups[selectedCity]?.name} — Parties <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 400 }}>({cityParties.length})</span>
            </h3>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              {/* Sort Menu */}
              <div style={{ position: 'relative' }}>
                <button className="btn-secondary btn-sm" onClick={() => setShowSortMenu(!showSortMenu)} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <ArrowUpDown size={13} /> Sort
                </button>
                {showSortMenu && (
                  <div style={{ position: 'absolute', right: 0, top: '100%', marginTop: 4, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: 4, zIndex: 10, minWidth: 160, boxShadow: '0 8px 24px rgba(0,0,0,0.3)' }}>
                    {sortOptions.map(opt => (
                      <button key={opt.value} onClick={() => { setSortBy(opt.value); setShowSortMenu(false); }}
                        style={{
                          display: 'block', width: '100%', textAlign: 'left', padding: '8px 12px', border: 'none', cursor: 'pointer',
                          borderRadius: 6, fontSize: 13, fontWeight: sortBy === opt.value ? 700 : 400,
                          background: sortBy === opt.value ? 'rgba(99,102,241,0.1)' : 'transparent',
                          color: sortBy === opt.value ? 'var(--primary)' : 'var(--text-primary)',
                        }}>
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div style={{ position: 'relative', width: 200 }}>
                <Search size={14} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)' }} />
                <input className="form-input" placeholder="Search..." style={{ paddingLeft: 30, fontSize: 13 }}
                  value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
              </div>
            </div>
          </div>

          {cityParties.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
              <Users size={40} style={{ opacity: 0.2, marginBottom: 8 }} />
              <p>No parties found.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {groupedParties.map(group => (
                <div key={group.itemName}>
                  {/* Item Group Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, paddingBottom: 6, borderBottom: '1px solid var(--border)' }}>
                    <span style={{
                      padding: '3px 12px', borderRadius: 6, fontSize: 12, fontWeight: 700,
                      background: group.isGeneral ? 'rgba(156,163,175,0.12)' : 'rgba(99,102,241,0.12)',
                      color: group.isGeneral ? '#9ca3af' : '#6366f1',
                    }}>
                      {group.itemName}
                    </span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{group.parties.length} parties</span>
                  </div>

                  {/* Party Cards */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {group.parties.map(p => (
                      <div key={p.id} style={{
                        padding: '14px 18px', borderRadius: 10, border: '1px solid var(--border)',
                        background: 'var(--bg-card)', transition: 'all 0.2s',
                      }}>
                        {/* Top row: Name + Type badge + Item + Actions */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ fontSize: 15, fontWeight: 600 }}>{p.name}</span>
                            <span style={{
                              padding: '2px 8px', borderRadius: 4, fontSize: 10, fontWeight: 700,
                              background: p.partyType === 'SENDER' ? 'rgba(99,102,241,0.1)' : 'rgba(245,158,11,0.1)',
                              color: p.partyType === 'SENDER' ? '#6366f1' : '#f59e0b',
                            }}>
                              {p.partyType === 'SENDER' ? 'Sender' : 'Receiver'}
                            </span>
                            {p.item && (
                              <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 10, fontWeight: 600, background: 'rgba(99,102,241,0.06)', color: 'var(--text-muted)' }}>
                                {p.item.name}
                              </span>
                            )}
                            {p.subItem && (
                              <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 10, fontWeight: 600, background: 'rgba(168,85,247,0.1)', color: '#a855f7' }}>
                                {p.subItem.name}
                              </span>
                            )}
                            {p.ttEnabled && (
                              <span style={{ display: 'flex', alignItems: 'center', gap: 3, padding: '2px 8px', borderRadius: 4, fontSize: 10, fontWeight: 700, background: 'rgba(34,197,94,0.1)', color: '#22c55e' }}>
                                <Zap size={10} /> TT
                              </span>
                            )}
                          </div>
                          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{timeAgo(p.createdAt)}</span>
                            <button className="btn-secondary btn-sm" onClick={() => handleEditClick(p)} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12 }}>
                              <Edit size={12} /> Edit
                            </button>
                          </div>
                        </div>

                        {/* Rate details bar */}
                        {(p.rent > 0 || p.labor > 0 || p.biltyCharges > 0 || p.tt > 0) && (
                          <div style={{ display: 'flex', gap: 16, marginTop: 10, padding: '8px 14px', borderRadius: 8, background: 'rgba(0,0,0,0.06)' }}>
                            {p.rent > 0 && (
                              <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Rent</div>
                                <div style={{ fontSize: 14, fontWeight: 700 }}>₨ {p.rent}</div>
                              </div>
                            )}
                            {p.labor > 0 && (
                              <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Labor</div>
                                <div style={{ fontSize: 14, fontWeight: 700 }}>₨ {p.labor}</div>
                              </div>
                            )}
                            {p.biltyCharges > 0 && (
                              <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Bilty Chg</div>
                                <div style={{ fontSize: 14, fontWeight: 700 }}>₨ {p.biltyCharges}</div>
                              </div>
                            )}
                            {p.tt > 0 && (
                              <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>TT</div>
                                <div style={{ fontSize: 14, fontWeight: 700, color: '#22c55e' }}>₨ {p.tt}</div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* ─── History Modal — Timeline ─── */}
      {showHistory && (
        <div className="modal-overlay" onClick={() => setShowHistory(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 550, maxHeight: '80vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <History size={18} /> Party History
              </h3>
              <button className="btn-secondary btn-sm" onClick={() => setShowHistory(false)}><X size={14} /></button>
            </div>
            {historyData.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                <Clock size={32} style={{ opacity: 0.2, marginBottom: 8 }} />
                <p>No history yet.</p>
              </div>
            ) : (
              <div style={{ position: 'relative', paddingLeft: 24 }}>
                <div style={{ position: 'absolute', left: 7, top: 8, bottom: 8, width: 2, background: 'var(--border)' }} />
                {historyData.map((h, i) => (
                  <div key={h.id} style={{ position: 'relative', marginBottom: i < historyData.length - 1 ? 20 : 0 }}>
                    <div style={{
                      position: 'absolute', left: -20, top: 4, width: 12, height: 12, borderRadius: '50%',
                      background: h.action === 'CREATE' ? '#22c55e' : h.action === 'UPDATE' ? '#6366f1' : '#ef4444',
                      border: '2px solid var(--bg-card)',
                    }} />
                    <div style={{ padding: '12px 16px', borderRadius: 10, background: 'rgba(0,0,0,0.08)', border: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <span style={{
                          padding: '2px 10px', borderRadius: 4, fontSize: 11, fontWeight: 700,
                          background: h.action === 'CREATE' ? 'rgba(34,197,94,0.12)' : h.action === 'UPDATE' ? 'rgba(99,102,241,0.12)' : 'rgba(239,68,68,0.12)',
                          color: h.action === 'CREATE' ? '#22c55e' : h.action === 'UPDATE' ? '#6366f1' : '#ef4444',
                        }}>
                          {h.action}
                        </span>
                        <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Clock size={10} /> {timeAgo(h.createdAt)}
                        </span>
                      </div>
                      <div style={{ marginBottom: 4 }}>
                        {(h.details || '').split(' | ').map((part, j) => (
                          <span key={j} style={{ display: 'block', fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{part}</span>
                        ))}
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6, paddingTop: 6, borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                        <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <User size={10} /> {h.performedBy}
                        </span>
                        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{new Date(h.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
