import { useEffect, useState, useMemo } from 'react';
import { partiesAPI, citiesAPI, itemsAPI, subItemsAPI, ratesAPI } from '../../services/api';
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
  const [generalRates, setGeneralRates] = useState([]);

  // Sort
  const [sortBy, setSortBy] = useState('name-asc');

  // History modal
  const [showHistory, setShowHistory] = useState(false);
  const [historyData, setHistoryData] = useState([]);
  const [historyPage, setHistoryPage] = useState(1);
  const historyPageSize = 10;
  const [historyFilterCity, setHistoryFilterCity] = useState('');
  const [historyFilterParty, setHistoryFilterParty] = useState('');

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

  // Load general rates when city is selected
  useEffect(() => {
    if (selectedCity) {
      ratesAPI.listGeneral({ cityId: selectedCity }).then(res => setGeneralRates(res.data || []));
    } else {
      setGeneralRates([]);
    }
  }, [selectedCity]);

  // Get parties for selected city
  const cityParties = useMemo(() => {
    if (!selectedCity) return [];
    let list = allParties.filter(p => String(p.cityId) === String(selectedCity));
    if (searchQuery.trim()) {
      list = list.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    // Filter by type
    if (sortBy === 'sender') list = list.filter(p => p.partyType === 'SENDER');
    if (sortBy === 'receiver') list = list.filter(p => p.partyType === 'RECEIVER');
    // Sort
    list.sort((a, b) => {
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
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
    { value: 'name-asc', label: 'Name A→Z' },
    { value: 'name-desc', label: 'Name Z→A' },
    { value: 'sender', label: 'Only Sender' },
    { value: 'receiver', label: 'Only Receiver' },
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

        {/* Sender/Receiver Toggle — standalone row on top */}
        <div style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)', marginBottom: 12 }}>
          {['RECEIVER', 'SENDER'].map(type => (
            <button key={type} onClick={() => setFormData({ ...formData, partyType: type })}
              style={{
                flex: 1, padding: '10px 0', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14,
                background: formData.partyType === type ? 'var(--primary)' : 'transparent',
                color: formData.partyType === type ? '#fff' : 'var(--text-muted)',
                transition: 'all 0.2s',
              }}>
              {type.charAt(0) + type.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">City</label>
            <select className="form-select" value={formData.cityId} onChange={e => setFormData({ ...formData, cityId: e.target.value })}>
              <option value="">Select City...</option>
              {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="form-group" style={{ flex: 2 }}>
            <label className="form-label">Party Name</label>
            <input className="form-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
              placeholder="Party name" onKeyDown={e => e.key === 'Enter' && handleSave()} />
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
            <button
              onClick={() => setFormData({ ...formData, ttEnabled: !formData.ttEnabled, tt: formData.ttEnabled ? '' : formData.tt })}
              style={{
                padding: '0 14px', height: 42, borderRadius: 8, border: '1px solid var(--border)', cursor: 'pointer',
                fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6,
                background: formData.ttEnabled ? 'rgba(34,197,94,0.1)' : 'transparent',
                color: formData.ttEnabled ? '#22c55e' : 'var(--text-muted)',
              }}
            >
              <Zap size={14} /> {formData.ttEnabled ? 'TT On' : 'TT'}
            </button>
          </div>
          {formData.ttEnabled && (
            <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
              <input className="form-input" type="number" min="0" value={formData.tt}
                onChange={e => setFormData({ ...formData, tt: e.target.value })}
                placeholder="TT value" style={{ fontSize: 14, fontWeight: 600, height: 42, width: 120 }} />
            </div>
          )}
          <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button className="btn-primary" onClick={handleSave} disabled={saving} style={{ display: 'flex', alignItems: 'center', gap: 6, height: 42, justifyContent: 'center' }}>
              {saving ? 'Saving...' : (editingId ? <><Save size={16} /> Update</> : <><Plus size={16} /> Add Party</>)}
            </button>
          </div>
        </div>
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
              <div style={{ position: 'relative', width: 160 }}>
                <ArrowUpDown size={14} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)', pointerEvents: 'none' }} />
                <select className="form-select" value={sortBy} onChange={e => setSortBy(e.target.value)}
                  style={{ paddingLeft: 32, fontSize: 13, height: 36, appearance: 'auto' }}>
                  {sortOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div style={{ position: 'relative', width: 200 }}>
                <Search size={14} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)' }} />
                <input className="form-input" placeholder="Search..." style={{ paddingLeft: 30, fontSize: 13 }}
                  value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
              </div>
              <button className="btn-secondary btn-sm" onClick={loadHistory} style={{ display: 'flex', alignItems: 'center', gap: 4, height: 36, whiteSpace: 'nowrap' }}>
                <History size={14} /> History
              </button>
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

                  {/* Party Cards — split into Specific and General */}
                  {(() => {
                    const specificParties = group.parties.filter(p => p.rent > 0 || p.labor > 0);
                    const generalParties = group.parties.filter(p => !p.rent && !p.labor);

                    const renderPartyCard = (p, isGeneral) => {
                      const generalRate = isGeneral ? generalRates.find(gr => String(gr.itemId) === String(p.itemId)) : null;
                      return (
                        <div key={p.id} style={{
                          padding: '16px 20px', borderRadius: 12,
                          border: p.partyType === 'SENDER' ? '1px solid rgba(99,102,241,0.25)' : '1px solid rgba(245,158,11,0.25)',
                          background: p.partyType === 'SENDER'
                            ? 'linear-gradient(135deg, rgba(99,102,241,0.06), rgba(168,85,247,0.04))'
                            : 'linear-gradient(135deg, rgba(245,158,11,0.06), rgba(239,68,68,0.03))',
                          transition: 'all 0.2s',
                        }}>
                          {/* Top row: Name + Type badge + Item + Actions */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                              <div style={{
                                width: 36, height: 36, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                background: p.partyType === 'SENDER' ? 'rgba(99,102,241,0.15)' : 'rgba(245,158,11,0.15)',
                                color: p.partyType === 'SENDER' ? '#818cf8' : '#fbbf24',
                                fontWeight: 800, fontSize: 16,
                              }}>
                                {p.name.charAt(0).toUpperCase()}
                              </div>
                              <span style={{ fontSize: 16, fontWeight: 700 }}>{p.name}</span>
                              <span style={{
                                padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700,
                                background: p.partyType === 'SENDER' ? 'rgba(99,102,241,0.2)' : 'rgba(245,158,11,0.2)',
                                color: p.partyType === 'SENDER' ? '#818cf8' : '#fbbf24',
                              }}>
                                {p.partyType === 'SENDER' ? 'Sender' : 'Receiver'}
                              </span>
                              {p.item && (
                                <span style={{ padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700, background: 'rgba(14,165,233,0.15)', color: '#38bdf8' }}>
                                  {p.item.name}
                                </span>
                              )}
                              {p.subItem && (
                                <span style={{ padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700, background: 'rgba(168,85,247,0.15)', color: '#c084fc' }}>
                                  {p.subItem.name}
                                </span>
                              )}
                              {p.ttEnabled && (
                                <span style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 800, background: 'rgba(34,197,94,0.15)', color: '#4ade80' }}>
                                  <Zap size={11} /> TT
                                </span>
                              )}
                              {/* Specific / General badge */}
                              <span style={{
                                padding: '4px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700,
                                background: isGeneral ? 'rgba(99,102,241,0.12)' : 'rgba(245,158,11,0.12)',
                                color: isGeneral ? '#6366f1' : '#f59e0b',
                              }}>
                                {isGeneral ? 'General' : 'Specific'}
                              </span>
                            </div>
                            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{timeAgo(p.createdAt)}</span>
                              <button className="btn-secondary btn-sm" onClick={() => handleEditClick(p)} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12 }}>
                                <Edit size={12} /> Edit
                              </button>
                            </div>
                          </div>

                          {/* Rate details bar — for specific parties */}
                          {!isGeneral && (p.rent > 0 || p.labor > 0 || p.biltyCharges > 0 || p.tt > 0) && (
                            <div style={{ display: 'flex', gap: 12, marginTop: 12, padding: '10px 16px', borderRadius: 10, background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(168,85,247,0.06))', border: '1px solid rgba(99,102,241,0.12)' }}>
                              {p.rent > 0 && (
                                <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(99,102,241,0.1)' }}>
                                  <div style={{ fontSize: 10, color: '#818cf8', fontWeight: 600 }}>Rent</div>
                                  <div style={{ fontSize: 15, fontWeight: 800, color: '#a5b4fc' }}>Rs {p.rent}</div>
                                </div>
                              )}
                              {p.labor > 0 && (
                                <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(14,165,233,0.1)' }}>
                                  <div style={{ fontSize: 10, color: '#38bdf8', fontWeight: 600 }}>Labor</div>
                                  <div style={{ fontSize: 15, fontWeight: 800, color: '#7dd3fc' }}>Rs {p.labor}</div>
                                </div>
                              )}
                              {p.biltyCharges > 0 && (
                                <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(245,158,11,0.1)' }}>
                                  <div style={{ fontSize: 10, color: '#fbbf24', fontWeight: 600 }}>Bilty Chg</div>
                                  <div style={{ fontSize: 15, fontWeight: 800, color: '#fcd34d' }}>Rs {p.biltyCharges}</div>
                                </div>
                              )}
                              {p.tt > 0 && (
                                <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(34,197,94,0.1)' }}>
                                  <div style={{ fontSize: 10, color: '#4ade80', fontWeight: 600 }}>TT</div>
                                  <div style={{ fontSize: 15, fontWeight: 800, color: '#86efac' }}>Rs {p.tt}</div>
                                </div>
                              )}
                            </div>
                          )}

                          {/* General rate display — for general parties */}
                          {isGeneral && generalRate && (
                            <div style={{ display: 'flex', gap: 12, marginTop: 12, padding: '10px 16px', borderRadius: 10, background: 'linear-gradient(135deg, rgba(99,102,241,0.04), rgba(156,163,175,0.06))', border: '1px dashed rgba(99,102,241,0.18)' }}>
                              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontStyle: 'italic', fontWeight: 600, display: 'flex', alignItems: 'center', marginRight: 8 }}>General Rate</div>
                              {generalRate.rent > 0 && (
                                <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(99,102,241,0.06)' }}>
                                  <div style={{ fontSize: 10, color: '#818cf8', fontWeight: 600, fontStyle: 'italic' }}>Rent</div>
                                  <div style={{ fontSize: 14, fontWeight: 700, color: '#a5b4fc', fontStyle: 'italic' }}>Rs {generalRate.rent}</div>
                                </div>
                              )}
                              {generalRate.labor > 0 && (
                                <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(14,165,233,0.06)' }}>
                                  <div style={{ fontSize: 10, color: '#38bdf8', fontWeight: 600, fontStyle: 'italic' }}>Labor</div>
                                  <div style={{ fontSize: 14, fontWeight: 700, color: '#7dd3fc', fontStyle: 'italic' }}>Rs {generalRate.labor}</div>
                                </div>
                              )}
                              {(p.biltyCharges > 0) && (
                                <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(245,158,11,0.06)' }}>
                                  <div style={{ fontSize: 10, color: '#fbbf24', fontWeight: 600, fontStyle: 'italic' }}>Bilty Chg</div>
                                  <div style={{ fontSize: 14, fontWeight: 700, color: '#fcd34d', fontStyle: 'italic' }}>Rs {p.biltyCharges}</div>
                                </div>
                              )}
                              {p.tt > 0 && (
                                <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(34,197,94,0.06)' }}>
                                  <div style={{ fontSize: 10, color: '#4ade80', fontWeight: 600, fontStyle: 'italic' }}>TT</div>
                                  <div style={{ fontSize: 14, fontWeight: 700, color: '#86efac', fontStyle: 'italic' }}>Rs {p.tt}</div>
                                </div>
                              )}
                              {!generalRate.rent && !generalRate.labor && (
                                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontStyle: 'italic', alignSelf: 'center' }}>No general rate set</div>
                              )}
                            </div>
                          )}
                          {isGeneral && !generalRate && (
                            <div style={{ marginTop: 10, fontSize: 11, color: 'var(--text-muted)', fontStyle: 'italic', padding: '6px 12px' }}>
                              Uses general rate (not configured yet)
                            </div>
                          )}
                        </div>
                      );
                    };

                    return (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {specificParties.length > 0 && (
                          <>
                            <div style={{ fontSize: 12, fontWeight: 700, color: '#f59e0b', padding: '4px 0', display: 'flex', alignItems: 'center', gap: 6 }}>
                              <span style={{ padding: '2px 8px', borderRadius: 4, background: 'rgba(245,158,11,0.12)', fontSize: 11 }}>Specific Rates ({specificParties.length})</span>
                            </div>
                            {specificParties.map(p => renderPartyCard(p, false))}
                          </>
                        )}
                        {generalParties.length > 0 && (
                          <>
                            <div style={{ fontSize: 12, fontWeight: 700, color: '#6366f1', padding: '4px 0', marginTop: specificParties.length > 0 ? 8 : 0, display: 'flex', alignItems: 'center', gap: 6 }}>
                              <span style={{ padding: '2px 8px', borderRadius: 4, background: 'rgba(99,102,241,0.12)', fontSize: 11 }}>General Rates ({generalParties.length})</span>
                            </div>
                            {generalParties.map(p => renderPartyCard(p, true))}
                          </>
                        )}
                      </div>
                    );
                  })()}
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* ─── History Modal — Table Style ─── */}
      {showHistory && (() => {
        let filtered = historyData;
        if (historyFilterCity) filtered = filtered.filter(h => (h.partyCity || '').toLowerCase().includes(historyFilterCity.toLowerCase()));
        if (historyFilterParty) filtered = filtered.filter(h => (h.partyName || '').toLowerCase().includes(historyFilterParty.toLowerCase()));
        const paginatedHistory = filtered.slice((historyPage - 1) * historyPageSize, historyPage * historyPageSize);
        const historyTotalPages = Math.ceil(filtered.length / historyPageSize);
        return (
        <div className="modal-overlay" onClick={() => setShowHistory(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 1050, maxHeight: '85vh', overflow: 'auto', padding: '28px 32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <History size={18} /> Party History ({filtered.length}{filtered.length !== historyData.length ? ` / ${historyData.length}` : ''})
              </h3>
              <button className="btn-secondary btn-sm" onClick={() => setShowHistory(false)}><X size={14} /></button>
            </div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
              <select className="form-select" value={historyFilterCity} onChange={e => { setHistoryFilterCity(e.target.value); setHistoryPage(1); }} style={{ flex: 1, fontSize: 12 }}>
                <option value="">All Cities</option>
                {[...new Set(historyData.map(h => h.partyCity).filter(Boolean))].map(name => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
              <select className="form-select" value={historyFilterParty} onChange={e => { setHistoryFilterParty(e.target.value); setHistoryPage(1); }} style={{ flex: 1, fontSize: 12 }}>
                <option value="">All Parties</option>
                {[...new Set(historyData.map(h => h.partyName).filter(Boolean))].map(name => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
              {(historyFilterCity || historyFilterParty) && <button className="btn-secondary btn-sm" onClick={() => { setHistoryFilterCity(''); setHistoryFilterParty(''); setHistoryPage(1); }} style={{ fontSize: 11 }}>Clear</button>}
            </div>
            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}><p>No history found.</p></div>
            ) : (
              <>
                <div className="table-wrapper">
                  <table>
                    <thead><tr><th>Date</th><th>Party</th><th>City</th><th>Item</th><th>Action</th><th>Details</th><th>By</th></tr></thead>
                    <tbody>
                      {paginatedHistory.map(h => (
                        <tr key={h.id}>
                          <td style={{ fontSize: 11, whiteSpace: 'nowrap' }}>{new Date(h.createdAt).toLocaleDateString()}<br/><span style={{ color: 'var(--text-muted)', fontSize: 10 }}>{new Date(h.createdAt).toLocaleTimeString()}</span></td>
                          <td style={{ fontWeight: 600 }}>{h.partyName || ''}</td>
                          <td><span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600, background: 'rgba(14,165,233,0.1)', color: '#0ea5e9' }}>{h.partyCity || ''}</span></td>
                          <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{h.partyItem || ''}</td>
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
    </>
  );
}
