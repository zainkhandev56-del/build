import React, { useEffect, useState, useMemo } from 'react';
import { ratesAPI, citiesAPI, itemsAPI, subItemsAPI, partiesAPI } from '../services/api';
import { Activity, Save, Edit, MapPin, Plus, Zap, X, Clock, User, History, Search, ArrowUpDown } from 'lucide-react';
import Pagination from '../components/Pagination';
import toast from 'react-hot-toast';

export default function AdminRates() {
  const [cities, setCities] = useState([]);
  const [items, setItems] = useState([]);
  const [generalRates, setGeneralRates] = useState([]);
  const [partyRates, setPartyRates] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);

  const [form, setForm] = useState({ id: null, cityId: '', itemId: '', rentRate: '', laborRate: '', biltyCharges: '', tt: '', ttEnabled: false });
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  // Sub-items
  const [availableSubItems, setAvailableSubItems] = useState([]);
  const [subItemRates, setSubItemRates] = useState([]);

  // Search & Sort
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name-asc');
  const [itemSortBy, setItemSortBy] = useState({});
  const [showTTOnly, setShowTTOnly] = useState(false);
  const [editingPartyId, setEditingPartyId] = useState(null);
  const [editPartyForm, setEditPartyForm] = useState({ rent: '', labor: '', biltyCharges: '', tt: '' });

  const [historyModal, setHistoryModal] = useState({ show: false, logs: [] });
  const [historyPage, setHistoryPage] = useState(1);
  const [historyPageSize, setHistoryPageSize] = useState(10);
  const [historyFilterCity, setHistoryFilterCity] = useState('');
  const [historyFilterItem, setHistoryFilterItem] = useState('');

  useEffect(() => { loadData(); }, []);

  function loadData() {
    Promise.all([
      citiesAPI.list({ paginate: false }),
      itemsAPI.list({ paginate: false }),
    ]).then(([c, i]) => {
      setCities((c.data?.data || []).filter(x => x.isActive !== false));
      setItems((i.data?.data || []).filter(x => x.isActive !== false));
    }).catch(console.error);
  }

  // Load sub-items when item changes in form
  useEffect(() => {
    if (form.itemId) {
      subItemsAPI.list({ itemId: form.itemId }).then(res => {
        setAvailableSubItems((res.data?.data || []).filter(s => s.isActive));
      });
    } else {
      setAvailableSubItems([]);
    }
  }, [form.itemId]);

  // Populate sub-item rate fields when sub-items load (only for new rates)
  useEffect(() => {
    if (availableSubItems.length > 0 && !isEditing) {
      setSubItemRates(availableSubItems.map(s => ({ subItemId: s.id, name: s.name, rentRate: '', laborRate: '' })));
    } else {
      setSubItemRates([]);
    }
  }, [availableSubItems, isEditing]);

  // Load rates when city selected
  useEffect(() => {
    if (!selectedCity) { setGeneralRates([]); setPartyRates([]); return; }
    loadRates();
  }, [selectedCity]);

  function loadRates() {
    Promise.all([
      ratesAPI.listGeneral({ cityId: selectedCity }),
      ratesAPI.listParty({ cityId: selectedCity })
    ]).then(([gr, pr]) => {
      setGeneralRates(gr.data || []);
      setPartyRates(pr.data || []);
    });
  }

  function handleEditClick(rate) {
    setForm({ id: rate.id, cityId: rate.cityId, itemId: rate.itemId, rentRate: rate.rentRate, laborRate: rate.laborRate, biltyCharges: rate.biltyCharges || '', tt: rate.tt || '', ttEnabled: (rate.tt || 0) > 0 });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleNewRate(overrideCityId) {
    setForm({ id: null, cityId: overrideCityId || selectedCity || '', itemId: '', rentRate: '', laborRate: '', biltyCharges: '', tt: '', ttEnabled: false });
    setIsEditing(false);
    setSubItemRates([]);
  }

  async function handleSave() {
    const cityToUse = form.cityId || selectedCity;
    if (!cityToUse || !form.itemId) return toast.error('City and Item required');
    setSaving(true);
    try {
      if (isEditing && form.id) {
        await ratesAPI.updateGeneral(form.id, { rentRate: parseInt(form.rentRate) || 0, laborRate: parseInt(form.laborRate) || 0, biltyCharges: parseInt(form.biltyCharges) || 0, tt: form.ttEnabled ? (parseInt(form.tt) || 0) : 0 });
        toast.success('Rate updated!');
      } else {
        await ratesAPI.createGeneral({ cityId: parseInt(cityToUse), itemId: parseInt(form.itemId), rentRate: parseInt(form.rentRate) || 0, laborRate: parseInt(form.laborRate) || 0, biltyCharges: parseInt(form.biltyCharges) || 0, tt: form.ttEnabled ? (parseInt(form.tt) || 0) : 0 });
        // Create sub-item rates
        for (const sr of subItemRates) {
          const rent = parseInt(sr.rentRate) || 0;
          const labor = parseInt(sr.laborRate) || 0;
          if (rent > 0 || labor > 0) {
            await ratesAPI.createGeneral({ cityId: parseInt(cityToUse), itemId: parseInt(form.itemId), subItemId: sr.subItemId, rentRate: rent, laborRate: labor, biltyCharges: 0, tt: 0 });
          }
        }
        toast.success('Rate created!');
      }
      handleNewRate(selectedCity);
      if (selectedCity) loadRates();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to save rate');
    } finally { setSaving(false); }
  }

  async function showHistory() {
    try {
      const res = await ratesAPI.history(selectedCity ? { cityId: selectedCity } : {});
      setHistoryModal({ show: true, logs: res.data, cityLocked: !!selectedCity });
      setHistoryPage(1);
      // Reset filters — if city selected, no need for city filter
      setHistoryFilterCity('');
      setHistoryFilterItem('');
    } catch { toast.error('Failed to load history'); }
  }

  // Group rates by item
  const itemRateGroups = useMemo(() => {
    const groups = {};
    generalRates.forEach(gr => {
      const iName = gr.item?.name || `Item ${gr.itemId}`;
      if (!groups[gr.itemId]) groups[gr.itemId] = { name: iName, item: gr.item, general: null, subItemRates: [], senderParties: [], receiverParties: [] };
      if (gr.subItemId) {
        groups[gr.itemId].subItemRates.push(gr);
      } else {
        groups[gr.itemId].general = gr;
      }
    });
    partyRates.forEach(pr => {
      const iId = pr.itemId || 'none';
      const iName = pr.item?.name || 'Any Item';
      if (!groups[iId]) groups[iId] = { name: iName, item: pr.item, general: null, subItemRates: [], senderParties: [], receiverParties: [] };
      if (pr.partyType === 'SENDER') {
        groups[iId].senderParties.push(pr);
      } else {
        groups[iId].receiverParties.push(pr);
      }
    });
    return groups;
  }, [generalRates, partyRates]);

  const selectedCityName = cities.find(c => c.id === parseInt(selectedCity))?.name || '';

  // Sort helper for party rates (per-item sort)
  function sortParties(list, itemId) {
    const sortKey = itemSortBy[itemId] || 'name-asc';
    return [...list].sort((a, b) => {
      switch (sortKey) {
        case 'name-asc': return (a.party?.name || '').localeCompare(b.party?.name || '');
        case 'rent-desc': return (b.rentRate || 0) - (a.rentRate || 0);
        default: return 0;
      }
    });
  }

  // R4: Start editing a party rate inline
  function startEditParty(pr) {
    setEditingPartyId(pr.id);
    setEditPartyForm({ rent: pr.rentRate || 0, labor: pr.laborRate || 0, biltyCharges: pr.biltyCharges || 0, tt: pr.tt || 0 });
  }

  async function savePartyRate() {
    if (!editingPartyId) return;
    try {
      await partiesAPI.update(editingPartyId, {
        rent: parseInt(editPartyForm.rent) || 0,
        labor: parseInt(editPartyForm.labor) || 0,
        biltyCharges: parseInt(editPartyForm.biltyCharges) || 0,
        tt: parseInt(editPartyForm.tt) || 0,
      });
      toast.success('Party rate updated!');
      setEditingPartyId(null);
      if (selectedCity) loadRates();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to update party rate');
    }
  }

  // Filter + sort item groups
  const allGroupEntries = useMemo(() => {
    let entries = Object.entries(itemRateGroups);
    // Search filter
    if (searchQuery.trim()) {
      entries = entries.filter(([, group]) => group.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    // TT filter
    if (showTTOnly) {
      entries = entries.filter(([, group]) => {
        const generalHasTT = (group.general?.tt || 0) > 0;
        const partyHasTT = [...group.senderParties, ...group.receiverParties].some(pr => pr.ttEnabled);
        return generalHasTT || partyHasTT;
      });
    }
    // Sort items
    entries.sort((a, b) => {
      const [, gA] = a;
      const [, gB] = b;
      switch (sortBy) {
        case 'name-asc': return gA.name.localeCompare(gB.name);
        case 'name-desc': return gB.name.localeCompare(gA.name);
        case 'rent-high': return (gB.general?.rentRate || 0) - (gA.general?.rentRate || 0);
        case 'rent-low': return (gA.general?.rentRate || 0) - (gB.general?.rentRate || 0);
        case 'most-parties': return (gB.senderParties.length + gB.receiverParties.length) - (gA.senderParties.length + gA.receiverParties.length);
        default: return 0;
      }
    });
    return entries;
  }, [itemRateGroups, searchQuery, sortBy, showTTOnly]);

  // History filter + pagination
  const filteredHistory = useMemo(() => {
    let list = historyModal.logs || [];
    if (historyFilterCity) list = list.filter(l => (l.cityName || '').toLowerCase().includes(historyFilterCity.toLowerCase()));
    if (historyFilterItem) list = list.filter(l => (l.item?.name || '').toLowerCase().includes(historyFilterItem.toLowerCase()));
    return list;
  }, [historyModal.logs, historyFilterCity, historyFilterItem]);
  const paginatedHistory = filteredHistory.slice((historyPage - 1) * historyPageSize, historyPage * historyPageSize);
  const historyTotalPages = Math.ceil(filteredHistory.length / historyPageSize);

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
    <div style={{ maxWidth: 1000, margin: '0 auto' }}>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Rate Management</h1>
          <p className="page-subtitle">Select a city to view and manage rates</p>
        </div>
        <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: 6 }} onClick={showHistory}>
          <Activity size={16}/> View History
        </button>
      </div>

      {/* City Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12, marginBottom: 24 }}>
        {cities.map(c => (
          <div key={c.id}
            onClick={() => { const newCity = selectedCity === String(c.id) ? null : String(c.id); setSelectedCity(newCity); handleNewRate(newCity); }}
            style={{
              padding: '16px 12px', borderRadius: 10, textAlign: 'center', cursor: 'pointer',
              border: selectedCity === String(c.id) ? '2px solid var(--primary)' : '1px solid var(--border)',
              background: selectedCity === String(c.id) ? 'rgba(99,102,241,0.06)' : 'var(--bg-card)',
              transition: 'all 0.2s',
            }}>
            <MapPin size={22} color={selectedCity === String(c.id) ? '#6366f1' : 'var(--text-muted)'} style={{ marginBottom: 6 }} />
            <div style={{ fontWeight: 600, fontSize: 14 }}>{c.name}</div>
          </div>
        ))}
      </div>

      {/* Rate Form */}
      {selectedCity && (
        <>
          <div className="card" style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 style={{ fontSize: 14, margin: 0 }}>{isEditing ? 'Edit Rate' : 'Add New Rate'} — {selectedCityName}</h3>
              {isEditing && <button className="btn-secondary btn-sm" onClick={() => handleNewRate(selectedCity)}>Cancel Edit</button>}
            </div>
            <div className="form-row">
              <div className="form-group" style={{ flex: 1.5 }}>
                <label className="form-label">Item</label>
                <select className="form-select" value={form.itemId} onChange={e => setForm({ ...form, itemId: e.target.value })} disabled={isEditing}>
                  <option value="">Select Item...</option>
                  {items.map(i => <option key={i.id} value={i.id}>{i.name} {(i.subItems || []).filter(s => s.isActive).length > 0 ? `(${(i.subItems || []).filter(s => s.isActive).length} sub)` : ''}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Rent Rate</label>
                <input className="form-input" type="number" step="1" min="0" value={form.rentRate} onChange={e => setForm({ ...form, rentRate: e.target.value })} placeholder="0" />
              </div>
              <div className="form-group">
                <label className="form-label">Labor Rate</label>
                <input className="form-input" type="number" step="1" min="0" value={form.laborRate} onChange={e => setForm({ ...form, laborRate: e.target.value })} placeholder="0" />
              </div>
              <div className="form-group">
                <label className="form-label">Bilty Charges</label>
                <input className="form-input" type="number" step="1" min="0" value={form.biltyCharges} onChange={e => setForm({ ...form, biltyCharges: e.target.value })} placeholder="0" />
              </div>
            </div>

            {/* Sub-item rate fields */}
            {subItemRates.length > 0 && !isEditing && (
              <div style={{ marginTop: 12, padding: '12px 16px', borderRadius: 10, background: 'rgba(168,85,247,0.04)', border: '1px solid rgba(168,85,247,0.12)' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#a855f7', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                  Sub-Item Rates ({subItemRates.length})
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {subItemRates.map((sr, idx) => (
                    <div key={sr.subItemId} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ minWidth: 120, fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{sr.name}</span>
                      <div className="form-group" style={{ margin: 0, flex: 1, maxWidth: 140 }}>
                        <input className="form-input" type="number" min="0" placeholder="Rent" value={sr.rentRate}
                          onChange={e => { const updated = [...subItemRates]; updated[idx] = { ...updated[idx], rentRate: e.target.value }; setSubItemRates(updated); }}
                          style={{ fontSize: 13, height: 34 }} />
                      </div>
                      <div className="form-group" style={{ margin: 0, flex: 1, maxWidth: 140 }}>
                        <input className="form-input" type="number" min="0" placeholder="Labor" value={sr.laborRate}
                          onChange={e => { const updated = [...subItemRates]; updated[idx] = { ...updated[idx], laborRate: e.target.value }; setSubItemRates(updated); }}
                          style={{ fontSize: 13, height: 34 }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>Bilty charges & TT apply to the whole item only. Leave sub-item rates empty to skip.</div>
              </div>
            )}

            {/* TT Toggle + Value */}
            {(parseInt(form.rentRate) > 0 || parseInt(form.laborRate) > 0 || parseInt(form.biltyCharges) > 0) && (
              <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
                <button onClick={() => setForm({ ...form, ttEnabled: !form.ttEnabled, tt: form.ttEnabled ? '' : form.tt })}
                  style={{
                    padding: '8px 16px', borderRadius: 8, border: '1px solid var(--border)', cursor: 'pointer',
                    fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6,
                    background: form.ttEnabled ? 'rgba(34,197,94,0.1)' : 'transparent',
                    color: form.ttEnabled ? '#22c55e' : 'var(--text-muted)',
                  }}>
                  <Zap size={14} /> {form.ttEnabled ? 'TT Enabled' : 'Enable TT'}
                </button>
                {form.ttEnabled && (
                  <div className="form-group" style={{ margin: 0, flex: 1, maxWidth: 200 }}>
                    <input className="form-input" type="number" min="0" value={form.tt}
                      onChange={e => setForm({ ...form, tt: e.target.value })}
                      placeholder="TT value" style={{ fontSize: 14, fontWeight: 600 }} />
                  </div>
                )}
              </div>
            )}

            <button className="btn-primary" onClick={handleSave} disabled={saving} style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 6 }}>
              {isEditing ? <><Save size={16} /> Update</> : <><Plus size={16} /> Create Rate</>}
            </button>
          </div>

          {/* Items & Rates List Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
            <h3 style={{ fontSize: 16, margin: 0 }}>{selectedCityName} — Items & Rates <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 400 }}>({allGroupEntries.length})</span></h3>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              {/* Item Sort */}
              <div style={{ position: 'relative', width: 155 }}>
                <ArrowUpDown size={14} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)', pointerEvents: 'none' }} />
                <select className="form-select" value={sortBy} onChange={e => setSortBy(e.target.value)}
                  style={{ paddingLeft: 32, fontSize: 12, height: 36, appearance: 'auto' }}>
                  <option value="name-asc">Item A→Z</option>
                  <option value="name-desc">Item Z→A</option>
                  <option value="rent-high">Rent High→Low</option>
                  <option value="rent-low">Rent Low→High</option>
                  <option value="most-parties">Most Parties</option>
                </select>
              </div>
              {/* TT Filter Toggle */}
              <button onClick={() => setShowTTOnly(v => !v)}
                style={{
                  padding: '0 14px', height: 36, borderRadius: 8, border: '1px solid var(--border)', cursor: 'pointer',
                  fontWeight: 600, fontSize: 12, display: 'flex', alignItems: 'center', gap: 5,
                  background: showTTOnly ? 'rgba(34,197,94,0.12)' : 'transparent',
                  color: showTTOnly ? '#22c55e' : 'var(--text-muted)',
                }}>
                <Zap size={13} /> {showTTOnly ? 'TT Only' : 'TT Filter'}
              </button>
              {/* Search */}
              <div style={{ position: 'relative', width: 200 }}>
                <Search size={14} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)' }} />
                <input className="form-input" placeholder="Search item..." style={{ paddingLeft: 32, fontSize: 13, height: 36 }}
                  value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
              </div>
            </div>
          </div>
          {allGroupEntries.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No rates set for this city yet.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {allGroupEntries.map(([itemId, group]) => (
                <div key={itemId} style={{ borderRadius: 12, border: '1px solid var(--border)', overflow: 'hidden', background: 'var(--bg-card)' }}>
                  {/* General Rate Header */}
                  <div style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(99,102,241,0.04)', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ fontSize: 16, fontWeight: 700 }}>{group.name}</span>
                      {group.general ? (
                        <div style={{ display: 'flex', gap: 12 }}>
                          <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 700, background: 'rgba(99,102,241,0.1)', color: '#6366f1' }}>
                            Rent: ₨ {group.general.rentRate}
                          </span>
                          <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 700, background: 'rgba(245,158,11,0.1)', color: '#f59e0b' }}>
                            Labor: ₨ {group.general.laborRate}
                          </span>
                          {group.general.biltyCharges > 0 && (
                            <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 700, background: 'rgba(14,165,233,0.1)', color: '#0ea5e9' }}>
                              BB: ₨ {group.general.biltyCharges}
                            </span>
                          )}
                          {group.general.tt > 0 && (
                            <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 700, background: 'rgba(34,197,94,0.1)', color: '#22c55e', display: 'flex', alignItems: 'center', gap: 4 }}>
                              <Zap size={12} /> TT: ₨ {group.general.tt}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>No general rate</span>
                      )}
                    </div>
                    {group.general && (
                      <button className="btn-secondary btn-sm" onClick={() => handleEditClick(group.general)} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Edit size={13} /> Edit
                      </button>
                    )}
                  </div>

                  {/* Sub-Item Rates */}
                  {group.subItemRates.length > 0 && (
                    <div style={{ padding: '8px 18px', borderBottom: '1px solid var(--border)', background: 'rgba(168,85,247,0.03)' }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: '#a855f7', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#a855f7' }} /> Sub-Item Rates ({group.subItemRates.length})
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        {group.subItemRates.map(sr => (
                          <div key={sr.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 12px', borderRadius: 8, background: 'rgba(168,85,247,0.05)', border: '1px solid rgba(168,85,247,0.1)' }}>
                            <span style={{ fontWeight: 600, fontSize: 13, color: '#c084fc', minWidth: 100 }}>{sr.subItem?.name || `Sub ${sr.subItemId}`}</span>
                            <span style={{ padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: 'rgba(99,102,241,0.1)', color: '#6366f1' }}>Rent: Rs {sr.rentRate}</span>
                            <span style={{ padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: 'rgba(245,158,11,0.1)', color: '#f59e0b' }}>Labor: Rs {sr.laborRate}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Party Rates — Separated by Sender/Receiver */}
                  {(group.receiverParties.length > 0 || group.senderParties.length > 0) && (
                    <div style={{ padding: '10px 14px' }}>
                      {/* Per-item party sort */}
                      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
                        <div style={{ position: 'relative', width: 140 }}>
                          <ArrowUpDown size={12} style={{ position: 'absolute', left: 8, top: 9, color: 'var(--text-muted)', pointerEvents: 'none' }} />
                          <select className="form-select" value={itemSortBy[itemId] || 'name-asc'}
                            onChange={e => setItemSortBy(prev => ({ ...prev, [itemId]: e.target.value }))}
                            style={{ paddingLeft: 26, fontSize: 11, height: 30, appearance: 'auto' }}>
                            <option value="name-asc">A-Z</option>
                            <option value="rent-desc">Rent High→Low</option>
                          </select>
                        </div>
                      </div>
                      {/* Receiver Parties */}
                      {group.receiverParties.length > 0 && (
                        <>
                          <div style={{ padding: '6px 4px', fontSize: 11, fontWeight: 700, color: '#fbbf24', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#fbbf24' }} /> Receiver Rates ({group.receiverParties.length})
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            {sortParties(showTTOnly ? group.receiverParties.filter(pr => pr.ttEnabled) : group.receiverParties, itemId).map(pr => (
                              <div key={pr.id} style={{
                                padding: '10px 14px', borderRadius: 10,
                                background: 'linear-gradient(135deg, rgba(245,158,11,0.06), rgba(239,68,68,0.03))',
                                border: '1px solid rgba(245,158,11,0.2)',
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                              }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
                                  <div style={{
                                    width: 30, height: 30, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    background: 'rgba(245,158,11,0.15)', color: '#fbbf24', fontWeight: 800, fontSize: 13,
                                  }}>
                                    {(pr.party?.name || '?').charAt(0).toUpperCase()}
                                  </div>
                                  <span style={{ fontWeight: 700, fontSize: 14 }}>{pr.party?.name}</span>
                                  <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700, background: 'rgba(245,158,11,0.2)', color: '#fbbf24' }}>Receiver</span>
                                  {pr.subItem && <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700, background: 'rgba(168,85,247,0.15)', color: '#c084fc' }}>{pr.subItem.name}</span>}
                                  {pr.ttEnabled && <span style={{ display: 'flex', alignItems: 'center', gap: 3, padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 800, background: 'rgba(34,197,94,0.15)', color: '#4ade80' }}><Zap size={10} /> TT</span>}
                                </div>
                                {editingPartyId === pr.id ? (
                                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                                    <input className="form-input" type="number" min="0" value={editPartyForm.rent} onChange={e => setEditPartyForm(f => ({ ...f, rent: e.target.value }))} placeholder="Rent" style={{ width: 70, fontSize: 12, height: 30, padding: '0 6px' }} />
                                    <input className="form-input" type="number" min="0" value={editPartyForm.labor} onChange={e => setEditPartyForm(f => ({ ...f, labor: e.target.value }))} placeholder="Labor" style={{ width: 70, fontSize: 12, height: 30, padding: '0 6px' }} />
                                    <input className="form-input" type="number" min="0" value={editPartyForm.biltyCharges} onChange={e => setEditPartyForm(f => ({ ...f, biltyCharges: e.target.value }))} placeholder="BB" style={{ width: 60, fontSize: 12, height: 30, padding: '0 6px' }} />
                                    <input className="form-input" type="number" min="0" value={editPartyForm.tt} onChange={e => setEditPartyForm(f => ({ ...f, tt: e.target.value }))} placeholder="TT" style={{ width: 60, fontSize: 12, height: 30, padding: '0 6px' }} />
                                    <button className="btn-primary btn-sm" onClick={savePartyRate} style={{ fontSize: 11, padding: '4px 10px', height: 30 }}><Save size={12} /> Save</button>
                                    <button className="btn-secondary btn-sm" onClick={() => setEditingPartyId(null)} style={{ fontSize: 11, padding: '4px 8px', height: 30 }}><X size={12} /></button>
                                  </div>
                                ) : (
                                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                                    <span style={{ padding: '4px 10px', borderRadius: 8, fontSize: 12, fontWeight: 700, background: 'rgba(99,102,241,0.1)', color: '#a5b4fc' }}>R: {pr.rentRate}</span>
                                    <span style={{ padding: '4px 10px', borderRadius: 8, fontSize: 12, fontWeight: 700, background: 'rgba(14,165,233,0.1)', color: '#7dd3fc' }}>L: {pr.laborRate}</span>
                                    {pr.biltyCharges > 0 && <span style={{ padding: '4px 10px', borderRadius: 8, fontSize: 12, fontWeight: 700, background: 'rgba(245,158,11,0.1)', color: '#fcd34d' }}>BB: {pr.biltyCharges}</span>}
                                    {pr.tt > 0 && <span style={{ padding: '4px 10px', borderRadius: 8, fontSize: 12, fontWeight: 700, background: 'rgba(34,197,94,0.1)', color: '#86efac' }}>TT: {pr.tt}</span>}
                                    <button className="btn-secondary btn-sm" onClick={() => startEditParty(pr)} style={{ fontSize: 11, padding: '4px 8px', height: 26, display: 'flex', alignItems: 'center', gap: 3 }}><Edit size={11} /> Edit</button>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </>
                      )}

                      {/* Sender Parties */}
                      {group.senderParties.length > 0 && (
                        <>
                          <div style={{ padding: '6px 4px', marginTop: group.receiverParties.length > 0 ? 12 : 0, fontSize: 11, fontWeight: 700, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#818cf8' }} /> Sender Rates ({group.senderParties.length})
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            {sortParties(showTTOnly ? group.senderParties.filter(pr => pr.ttEnabled) : group.senderParties, itemId).map(pr => (
                              <div key={pr.id} style={{
                                padding: '10px 14px', borderRadius: 10,
                                background: 'linear-gradient(135deg, rgba(99,102,241,0.06), rgba(168,85,247,0.04))',
                                border: '1px solid rgba(99,102,241,0.2)',
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                              }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
                                  <div style={{
                                    width: 30, height: 30, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    background: 'rgba(99,102,241,0.15)', color: '#818cf8', fontWeight: 800, fontSize: 13,
                                  }}>
                                    {(pr.party?.name || '?').charAt(0).toUpperCase()}
                                  </div>
                                  <span style={{ fontWeight: 700, fontSize: 14 }}>{pr.party?.name}</span>
                                  <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700, background: 'rgba(99,102,241,0.2)', color: '#818cf8' }}>Sender</span>
                                  {pr.subItem && <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700, background: 'rgba(168,85,247,0.15)', color: '#c084fc' }}>{pr.subItem.name}</span>}
                                  {pr.ttEnabled && <span style={{ display: 'flex', alignItems: 'center', gap: 3, padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 800, background: 'rgba(34,197,94,0.15)', color: '#4ade80' }}><Zap size={10} /> TT</span>}
                                </div>
                                {editingPartyId === pr.id ? (
                                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                                    <input className="form-input" type="number" min="0" value={editPartyForm.rent} onChange={e => setEditPartyForm(f => ({ ...f, rent: e.target.value }))} placeholder="Rent" style={{ width: 70, fontSize: 12, height: 30, padding: '0 6px' }} />
                                    <input className="form-input" type="number" min="0" value={editPartyForm.labor} onChange={e => setEditPartyForm(f => ({ ...f, labor: e.target.value }))} placeholder="Labor" style={{ width: 70, fontSize: 12, height: 30, padding: '0 6px' }} />
                                    <input className="form-input" type="number" min="0" value={editPartyForm.biltyCharges} onChange={e => setEditPartyForm(f => ({ ...f, biltyCharges: e.target.value }))} placeholder="BB" style={{ width: 60, fontSize: 12, height: 30, padding: '0 6px' }} />
                                    <input className="form-input" type="number" min="0" value={editPartyForm.tt} onChange={e => setEditPartyForm(f => ({ ...f, tt: e.target.value }))} placeholder="TT" style={{ width: 60, fontSize: 12, height: 30, padding: '0 6px' }} />
                                    <button className="btn-primary btn-sm" onClick={savePartyRate} style={{ fontSize: 11, padding: '4px 10px', height: 30 }}><Save size={12} /> Save</button>
                                    <button className="btn-secondary btn-sm" onClick={() => setEditingPartyId(null)} style={{ fontSize: 11, padding: '4px 8px', height: 30 }}><X size={12} /></button>
                                  </div>
                                ) : (
                                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                                    <span style={{ padding: '4px 10px', borderRadius: 8, fontSize: 12, fontWeight: 700, background: 'rgba(99,102,241,0.1)', color: '#a5b4fc' }}>R: {pr.rentRate}</span>
                                    <span style={{ padding: '4px 10px', borderRadius: 8, fontSize: 12, fontWeight: 700, background: 'rgba(14,165,233,0.1)', color: '#7dd3fc' }}>L: {pr.laborRate}</span>
                                    {pr.biltyCharges > 0 && <span style={{ padding: '4px 10px', borderRadius: 8, fontSize: 12, fontWeight: 700, background: 'rgba(245,158,11,0.1)', color: '#fcd34d' }}>BB: {pr.biltyCharges}</span>}
                                    {pr.tt > 0 && <span style={{ padding: '4px 10px', borderRadius: 8, fontSize: 12, fontWeight: 700, background: 'rgba(34,197,94,0.1)', color: '#86efac' }}>TT: {pr.tt}</span>}
                                    <button className="btn-secondary btn-sm" onClick={() => startEditParty(pr)} style={{ fontSize: 11, padding: '4px 8px', height: 26, display: 'flex', alignItems: 'center', gap: 3 }}><Edit size={11} /> Edit</button>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* History Modal — Table */}
      {historyModal.show && (
        <div className="modal-overlay" onClick={() => setHistoryModal({ show: false, logs: [] })}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 950, maxHeight: '85vh', overflow: 'auto', padding: '28px 32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <History size={18} /> Rate Change History ({filteredHistory.length}{filteredHistory.length !== historyModal.logs.length ? ` / ${historyModal.logs.length}` : ''})
              </h3>
              <button className="btn-secondary btn-sm" onClick={() => setHistoryModal({ show: false, logs: [] })}><X size={14} /></button>
            </div>

            {/* Filters — hide city filter when viewing specific city's history */}
            <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
              {!historyModal.cityLocked && (
                <select className="form-select" value={historyFilterCity} onChange={e => { setHistoryFilterCity(e.target.value); setHistoryPage(1); }} style={{ flex: 1, fontSize: 12 }}>
                  <option value="">All Cities</option>
                  {cities.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              )}
              <select className="form-select" value={historyFilterItem} onChange={e => { setHistoryFilterItem(e.target.value); setHistoryPage(1); }} style={{ flex: 1, fontSize: 12 }}>
                <option value="">All Items</option>
                {items.map(i => <option key={i.id} value={i.name}>{i.name}</option>)}
              </select>
              {historyFilterItem && (
                <button className="btn-secondary btn-sm" onClick={() => { setHistoryFilterItem(''); setHistoryPage(1); }} style={{ fontSize: 11 }}>Clear</button>
              )}
            </div>

            {filteredHistory.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                <Clock size={32} style={{ opacity: 0.2, marginBottom: 8 }} />
                <p>No history found.</p>
              </div>
            ) : (
              <>
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Item</th>
                        <th>City</th>
                        <th>Type</th>
                        <th>Old Rent</th>
                        <th>New Rent</th>
                        <th>Old Labor</th>
                        <th>New Labor</th>
                        <th>By</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedHistory.map(log => (
                        <tr key={log.id}>
                          <td style={{ fontSize: 11, whiteSpace: 'nowrap' }}>{new Date(log.createdAt).toLocaleDateString()}<br/><span style={{ color: 'var(--text-muted)', fontSize: 10 }}>{new Date(log.createdAt).toLocaleTimeString()}</span></td>
                          <td style={{ fontWeight: 600 }}>{log.item?.name}</td>
                          <td>
                            <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600, background: 'rgba(14,165,233,0.1)', color: '#0ea5e9' }}>
                              {log.cityName}
                            </span>
                          </td>
                          <td>
                            <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600,
                              background: log.partyId ? 'rgba(245,158,11,0.1)' : 'rgba(99,102,241,0.1)',
                              color: log.partyId ? '#f59e0b' : '#6366f1',
                            }}>{log.partyId ? 'Party' : 'General'}</span>
                          </td>
                          <td style={{ textDecoration: 'line-through', opacity: 0.5 }}>₨{log.oldRent}</td>
                          <td style={{ color: '#22c55e', fontWeight: 700 }}>₨{log.newRent}</td>
                          <td style={{ textDecoration: 'line-through', opacity: 0.5 }}>₨{log.oldLabor}</td>
                          <td style={{ color: '#22c55e', fontWeight: 700 }}>₨{log.newLabor}</td>
                          <td style={{ fontSize: 11, color: 'var(--text-muted)' }}>{log.changedBy}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div style={{ marginTop: 16 }}>
                  <Pagination currentPage={historyPage} totalPages={historyTotalPages}
                    setCurrentPage={setHistoryPage} pageSize={historyPageSize} setPageSize={setHistoryPageSize} />
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
