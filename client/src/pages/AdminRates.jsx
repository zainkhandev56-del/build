import React, { useEffect, useState, useMemo } from 'react';
import { ratesAPI, citiesAPI, itemsAPI, subItemsAPI, partiesAPI } from '../services/api';
import { Activity, Save, Edit, MapPin, Plus, Zap, X, Clock, User, History, Search, ArrowUpDown, ChevronDown, ChevronRight, ChevronLeft } from 'lucide-react';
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

  // Party-style rate list features
  const [expandedRateItems, setExpandedRateItems] = useState({});
  const [rateTypeTab, setRateTypeTab] = useState({}); // {[itemId]: 'RECEIVER'|'SENDER'}
  const [rateViewMode, setRateViewMode] = useState({}); // {[itemId]: 'specific'|'general'|null}
  const [selectedSubRate, setSelectedSubRate] = useState({}); // {[partyName]: subPartyObj}
  const [selectedSubRateTab, setSelectedSubRateTab] = useState({}); // {[itemId]: subItemRateId}
  const [selectedRateItem, setSelectedRateItem] = useState(null);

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

  // Populate sub-item rate fields when sub-items load (only for NEW rates, not editing)
  useEffect(() => {
    if (isEditing) return; // Don't overwrite when editing
    if (availableSubItems.length > 0) {
      setSubItemRates(availableSubItems.map(s => ({ subItemId: s.id, name: s.name, rentRate: '', laborRate: '' })));
    } else {
      setSubItemRates([]);
    }
  }, [availableSubItems]);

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
    setForm({ id: rate.id, cityId: rate.cityId, itemId: String(rate.itemId), rentRate: rate.rentRate, laborRate: rate.laborRate, biltyCharges: rate.biltyCharges || '', tt: rate.tt || '', ttEnabled: (rate.tt || 0) > 0 });
    setIsEditing(true);
    // Load existing sub-item rates for this item
    const existingSubRates = generalRates.filter(gr => gr.itemId === rate.itemId && gr.subItemId);
    const matchItem = items.find(i => i.id === rate.itemId);
    if (matchItem) {
      subItemsAPI.list({ itemId: matchItem.id }).then(res => {
        const activeSubs = (res.data?.data || []).filter(s => s.isActive);
        setAvailableSubItems(activeSubs);
        if (activeSubs.length > 0) {
          // Merge existing rates with available sub-items
          setSubItemRates(activeSubs.map(s => {
            const existing = existingSubRates.find(sr => sr.subItemId === s.id);
            return {
              subItemId: s.id,
              name: s.name,
              rentRate: existing ? (existing.rentRate || '') : '',
              laborRate: existing ? (existing.laborRate || '') : '',
              id: existing?.id || null,
            };
          }));
        } else {
          setSubItemRates([]);
        }
      });
    } else {
      setSubItemRates([]);
      setAvailableSubItems([]);
    }
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
  }

  function handleNewRate(overrideCityId) {
    setForm({ id: null, cityId: overrideCityId || selectedCity || '', itemId: '', rentRate: '', laborRate: '', biltyCharges: '', tt: '', ttEnabled: false });
    setIsEditing(false);
    setSubItemRates([]);
    setSelectedRateItem(null);
    setExpandedRateItems({});
    setRateTypeTab({});
    setSelectedSubRate({});
  }

  async function handleSave() {
    const cityToUse = form.cityId || selectedCity;
    if (!cityToUse || !form.itemId) return toast.error('City and Item required');
    setSaving(true);
    try {
      if (isEditing && form.id) {
        await ratesAPI.updateGeneral(form.id, { rentRate: parseInt(form.rentRate) || 0, laborRate: parseInt(form.laborRate) || 0, biltyCharges: parseInt(form.biltyCharges) || 0, tt: form.ttEnabled ? (parseInt(form.tt) || 0) : 0 });
        // Update sub-item rates
        for (const sr of subItemRates) {
          const rent = parseInt(sr.rentRate) || 0;
          const labor = parseInt(sr.laborRate) || 0;
          if (sr.id) {
            await ratesAPI.updateGeneral(sr.id, { rentRate: rent, laborRate: labor });
          } else if (rent > 0 || labor > 0) {
            await ratesAPI.createGeneral({ cityId: parseInt(form.cityId || selectedCity), itemId: parseInt(form.itemId), subItemId: sr.subItemId, rentRate: rent, laborRate: labor, biltyCharges: 0, tt: 0 });
          }
        }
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

  function uniquePartyCount(list) { return new Set(list.map(p => (p.party?.name || '').toLowerCase())).size; }

  const tabStyle = (active) => ({
    flex: 1, padding: '8px 16px', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 12,
    background: active ? 'var(--primary)' : 'transparent',
    color: active ? '#fff' : 'var(--text-muted)',
    transition: 'all 0.2s',
  });

  // Group parties by name for sub-item switching
  function groupPartiesByName(parties) {
    const groups = {};
    parties.forEach(pr => {
      const key = pr.party?.name || String(pr.id);
      if (!groups[key]) groups[key] = [];
      groups[key].push(pr);
    });
    return groups;
  }

  // Show all entries always (no filtering by selected tab)
  const displayedEntries = allGroupEntries;

  // Render a party card (same style as Parties section)
  function renderPartyRow(pr, bgGradient, borderColor, avatarBg, avatarColor, badgeBg, badgeColor, badgeText, subChips) {
    return (
      <div key={pr.id} style={{ padding: '14px 18px', borderRadius: 12, background: bgGradient, border: `1px solid ${borderColor}` }}>
        {/* Top row: name + badges + edit */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', background: avatarBg, color: avatarColor, fontWeight: 800, fontSize: 16 }}>
              {(pr.party?.name || '?').charAt(0).toUpperCase()}
            </div>
            <span style={{ fontSize: 16, fontWeight: 700 }}>{pr.party?.name}</span>
            <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700, background: badgeBg, color: badgeColor }}>{badgeText}</span>
            {pr.ttEnabled && <span style={{ display: 'flex', alignItems: 'center', gap: 3, padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 800, background: 'rgba(34,197,94,0.15)', color: '#4ade80' }}><Zap size={10} /> TT</span>}
            {/* Sub-item chips */}
            {subChips}
          </div>
          <button className="btn-secondary btn-sm" onClick={() => startEditParty(pr)} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12 }}><Edit size={12} /> Edit</button>
        </div>
        {/* Rate bar below */}
        {editingPartyId === pr.id ? (
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', marginTop: 10 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: '#818cf8', marginBottom: 4, textTransform: 'uppercase' }}>Rent</div>
              <input className="form-input" type="number" min="0" value={editPartyForm.rent} onChange={e => setEditPartyForm(f => ({ ...f, rent: e.target.value }))} placeholder="0" style={{ fontSize: 12, height: 32, width: '100%' }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: '#38bdf8', marginBottom: 4, textTransform: 'uppercase' }}>Labor</div>
              <input className="form-input" type="number" min="0" value={editPartyForm.labor} onChange={e => setEditPartyForm(f => ({ ...f, labor: e.target.value }))} placeholder="0" style={{ fontSize: 12, height: 32, width: '100%' }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: '#fbbf24', marginBottom: 4, textTransform: 'uppercase' }}>BB</div>
              <input className="form-input" type="number" min="0" value={editPartyForm.biltyCharges} onChange={e => setEditPartyForm(f => ({ ...f, biltyCharges: e.target.value }))} placeholder="0" style={{ fontSize: 12, height: 32, width: '100%' }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: '#4ade80', marginBottom: 4, textTransform: 'uppercase' }}>TT</div>
              <input className="form-input" type="number" min="0" value={editPartyForm.tt} onChange={e => setEditPartyForm(f => ({ ...f, tt: e.target.value }))} placeholder="0" style={{ fontSize: 12, height: 32, width: '100%' }} />
            </div>
            <button className="btn-primary btn-sm" onClick={savePartyRate} style={{ height: 32, flexShrink: 0 }}><Save size={12} /></button>
            <button className="btn-secondary btn-sm" onClick={() => setEditingPartyId(null)} style={{ height: 32, flexShrink: 0 }}><X size={12} /></button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 10, marginTop: 10, padding: '8px 14px', borderRadius: 8, background: 'linear-gradient(135deg, rgba(99,102,241,0.06), rgba(168,85,247,0.04))', border: '1px solid rgba(99,102,241,0.1)' }}>
            <div style={{ textAlign: 'center', padding: '2px 10px', borderRadius: 6, background: 'rgba(99,102,241,0.1)' }}>
              <div style={{ fontSize: 9, color: '#818cf8', fontWeight: 600 }}>Rent</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#a5b4fc' }}>Rs {pr.rentRate}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '2px 10px', borderRadius: 6, background: 'rgba(14,165,233,0.1)' }}>
              <div style={{ fontSize: 9, color: '#38bdf8', fontWeight: 600 }}>Labor</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#7dd3fc' }}>Rs {pr.laborRate}</div>
            </div>
            {pr.biltyCharges > 0 && <div style={{ textAlign: 'center', padding: '2px 10px', borderRadius: 6, background: 'rgba(245,158,11,0.1)' }}>
              <div style={{ fontSize: 9, color: '#fbbf24', fontWeight: 600 }}>BB</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fcd34d' }}>Rs {pr.biltyCharges}</div>
            </div>}
            {pr.tt > 0 && <div style={{ textAlign: 'center', padding: '2px 10px', borderRadius: 6, background: 'rgba(34,197,94,0.1)' }}>
              <div style={{ fontSize: 9, color: '#4ade80', fontWeight: 600 }}>TT</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#86efac' }}>Rs {pr.tt}</div>
            </div>}
          </div>
        )}
      </div>
    );
  }

  // Render parties with sub-item grouping
  function renderPartiesWithSubGrouping(parties, itemId, type) {
    const filteredParties = showTTOnly ? parties.filter(pr => pr.ttEnabled) : parties;
    const sorted = sortParties(filteredParties, itemId);
    const grouped = groupPartiesByName(sorted);
    const isReceiver = type === 'RECEIVER';
    const bgGradient = isReceiver ? 'linear-gradient(135deg, rgba(245,158,11,0.06), rgba(239,68,68,0.03))' : 'linear-gradient(135deg, rgba(99,102,241,0.06), rgba(168,85,247,0.04))';
    const borderColor = isReceiver ? 'rgba(245,158,11,0.2)' : 'rgba(99,102,241,0.2)';
    const avatarBg = isReceiver ? 'rgba(245,158,11,0.15)' : 'rgba(99,102,241,0.15)';
    const avatarColor = isReceiver ? '#fbbf24' : '#818cf8';
    const badgeBg = isReceiver ? 'rgba(245,158,11,0.2)' : 'rgba(99,102,241,0.2)';
    const badgeColor = isReceiver ? '#fbbf24' : '#818cf8';
    const badgeText = isReceiver ? 'Receiver' : 'Sender';

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {Object.entries(grouped).map(([partyName, partyGroup]) => {
          if (partyGroup.length === 1) {
            return renderPartyRow(partyGroup[0], bgGradient, borderColor, avatarBg, avatarColor, badgeBg, badgeColor, badgeText, null);
          }
          // Multiple sub-items for same party — show chips inline like Parties section
          const selectedPr = selectedSubRate[`${type}-${partyName}`] || partyGroup[0];
          const chips = partyGroup.map(pr => {
            const isActive = selectedPr.id === pr.id;
            return (
              <span key={pr.id} onClick={(e) => { e.stopPropagation(); setSelectedSubRate(prev => ({ ...prev, [`${type}-${partyName}`]: pr })); }}
                style={{
                  padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s',
                  background: isActive ? 'rgba(168,85,247,0.3)' : 'rgba(168,85,247,0.1)',
                  color: isActive ? '#e9d5ff' : '#c084fc',
                  border: isActive ? '2px solid #a855f7' : '1px solid rgba(168,85,247,0.2)',
                }}>
                {pr.subItem?.name || 'Default'}
              </span>
            );
          });
          return (
            <div key={partyName}>
              {renderPartyRow(selectedPr, bgGradient, borderColor, avatarBg, avatarColor, badgeBg, badgeColor, badgeText, chips)}
            </div>
          );
        })}
      </div>
    );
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
            <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Item</label>
                <select className="form-select" value={form.itemId} onChange={e => setForm({ ...form, itemId: e.target.value })} disabled={isEditing}>
                  <option value="">Select Item...</option>
                  {items.map(i => <option key={i.id} value={i.id}>{i.name} {(i.subItems || []).filter(s => s.isActive).length > 0 ? `(${(i.subItems || []).filter(s => s.isActive).length} sub)` : ''}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ width: 140, flexShrink: 0 }}>
                <label className="form-label">Bilty Charges</label>
                <input className="form-input" type="number" step="1" min="0" value={form.biltyCharges} onChange={e => setForm({ ...form, biltyCharges: e.target.value })} placeholder="0" />
              </div>
            </div>
            {availableSubItems.length === 0 && (
              <div style={{ display: 'flex', gap: 12 }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Rent Rate</label>
                  <input className="form-input" type="number" step="1" min="0" value={form.rentRate} onChange={e => setForm({ ...form, rentRate: e.target.value })} placeholder="0" />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Labor Rate</label>
                  <input className="form-input" type="number" step="1" min="0" value={form.laborRate} onChange={e => setForm({ ...form, laborRate: e.target.value })} placeholder="0" />
                </div>
              </div>
            )}

            {/* Sub-item rate fields — matching Parties design */}
            {subItemRates.length > 0 && (
              <div style={{ marginTop: 12, padding: '12px 16px', borderRadius: 10, background: 'rgba(168,85,247,0.04)', border: '1px solid rgba(168,85,247,0.12)' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#a855f7', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Sub-Item Rates (Rent & Labor per sub-item)
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {subItemRates.map((sr, idx) => (
                    <div key={sr.subItemId} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', borderRadius: 8, background: 'rgba(168,85,247,0.04)' }}>
                      <span style={{ minWidth: 80, fontSize: 14, fontWeight: 700, color: '#c084fc' }}>{sr.name}</span>
                      <div style={{ display: 'flex', gap: 10, flex: 1 }}>
                        <input className="form-input" type="number" min="0" placeholder="Rent" value={sr.rentRate}
                          onChange={e => { const updated = [...subItemRates]; updated[idx] = { ...updated[idx], rentRate: e.target.value }; setSubItemRates(updated); }}
                          style={{ fontSize: 13, flex: 1 }} />
                        <input className="form-input" type="number" min="0" placeholder="Labor" value={sr.laborRate}
                          onChange={e => { const updated = [...subItemRates]; updated[idx] = { ...updated[idx], laborRate: e.target.value }; setSubItemRates(updated); }}
                          style={{ fontSize: 13, flex: 1 }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>Bilty charges & TT apply to the whole item only. Leave sub-item rates empty to skip.</div>
              </div>
            )}

            {/* TT row */}
            <div className="form-row" style={{ marginTop: 12 }}>
              <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
                <button type="button" onClick={() => setForm({ ...form, ttEnabled: !form.ttEnabled, tt: form.ttEnabled ? '' : form.tt })}
                  style={{
                    padding: '0 14px', height: 42, borderRadius: 8, border: '1px solid var(--border)', cursor: 'pointer',
                    fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6,
                    background: form.ttEnabled ? 'rgba(34,197,94,0.1)' : 'transparent',
                    color: form.ttEnabled ? '#22c55e' : 'var(--text-muted)',
                  }}>
                  <Zap size={14} /> {form.ttEnabled ? 'TT On' : 'TT'}
                </button>
              </div>
              {form.ttEnabled && (
                <div className="form-group">
                  <label className="form-label">TT Value</label>
                  <input className="form-input" type="number" min="0" value={form.tt}
                    onChange={e => setForm({ ...form, tt: e.target.value })}
                    placeholder="0" style={{ fontWeight: 600 }} />
                </div>
              )}
            </div>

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
              {/* Search */}
              <div style={{ position: 'relative', width: 200 }}>
                <Search size={14} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)' }} />
                <input className="form-input" placeholder="Search item..." style={{ paddingLeft: 32, fontSize: 13, height: 36 }}
                  value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
              </div>
            </div>
          </div>
          {/* Horizontal Item Tabs — smooth scrolling bar */}
          {allGroupEntries.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 16, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden' }}>
              <button type="button" onClick={() => { const el = document.getElementById('rate-item-tabs'); if (el) el.scrollBy({ left: -200, behavior: 'smooth' }); }}
                style={{ background: 'rgba(99,102,241,0.08)', border: 'none', borderRight: '1px solid var(--border)', padding: '10px 12px', cursor: 'pointer', color: '#818cf8', flexShrink: 0, fontSize: 14, fontWeight: 700 }}>◀</button>
              <div id="rate-item-tabs" className="hide-scrollbar" style={{ display: 'flex', flex: 1, overflowX: 'auto', scrollBehavior: 'smooth' }}>
                {allGroupEntries.map(([itemId, group], idx) => {
                  const partyCount = uniquePartyCount([...group.receiverParties, ...group.senderParties]);
                  return (
                    <button key={itemId} onClick={() => {
                      setSelectedRateItem(itemId);
                      setExpandedRateItems(prev => ({ ...prev, [itemId]: true }));
                      const el = document.getElementById(`rate-section-${itemId}`);
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }}
                      style={{
                        padding: '10px 20px', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap', fontSize: 12, fontWeight: 600,
                        flex: '1 0 auto', textAlign: 'center',
                        background: selectedRateItem === itemId ? 'var(--primary)' : 'transparent',
                        color: selectedRateItem === itemId ? '#fff' : 'var(--text-muted)',
                        borderRight: idx < allGroupEntries.length - 1 ? '1px solid var(--border)' : 'none',
                        transition: 'all 0.2s',
                      }}>
                      {group.name} ({partyCount})
                    </button>
                  );
                })}
              </div>
              <button type="button" onClick={() => { const el = document.getElementById('rate-item-tabs'); if (el) el.scrollBy({ left: 200, behavior: 'smooth' }); }}
                style={{ background: 'rgba(99,102,241,0.08)', border: 'none', borderLeft: '1px solid var(--border)', padding: '10px 12px', cursor: 'pointer', color: '#818cf8', flexShrink: 0, fontSize: 14, fontWeight: 700 }}>▶
              </button>
            </div>
          )}

          {allGroupEntries.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No rates set for this city yet.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Group 1: Items without sub-items */}
              {displayedEntries.filter(([, g]) => (g.subItemRates || []).length === 0).length > 0 && (
                <div style={{ padding: '8px 12px', borderRadius: 8, background: 'rgba(99,102,241,0.06)', fontSize: 12, fontWeight: 700, color: '#6366f1' }}>
                  Items ({displayedEntries.filter(([, g]) => (g.subItemRates || []).length === 0).length})
                </div>
              )}
              {displayedEntries.filter(([, g]) => (g.subItemRates || []).length === 0).map(([itemId, group]) => (
                <div key={itemId} id={`rate-section-${itemId}`}
                  onMouseEnter={() => setExpandedRateItems(prev => ({ ...prev, [itemId]: true }))}
                  style={{ borderRadius: 12, border: '1px solid var(--border)', overflow: 'hidden', background: 'var(--bg-card)', transition: 'all 0.2s ease' }}>
                  {/* Item Header — name + general rate + fold icon on RIGHT */}
                  <div
                    onClick={() => { setExpandedRateItems(prev => ({ ...prev, [itemId]: !prev[itemId] })); if (expandedRateItems[itemId]) setRateViewMode(prev => ({ ...prev, [itemId]: null })); }}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 18px', borderBottom: (expandedRateItems[itemId]) ? '1px solid var(--border)' : 'none', cursor: 'pointer', userSelect: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 16, fontWeight: 700 }}>{group.name}</span>
                      {group.general ? (
                        <>
                          {group.general.rentRate > 0 && <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: 'rgba(99,102,241,0.1)', color: '#6366f1' }}>Rent: ₨{group.general.rentRate}</span>}
                          {group.general.laborRate > 0 && <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: 'rgba(245,158,11,0.1)', color: '#f59e0b' }}>Labor: ₨{group.general.laborRate}</span>}
                          {group.general.biltyCharges > 0 && <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: 'rgba(14,165,233,0.1)', color: '#0ea5e9' }}>BB: ₨{group.general.biltyCharges}</span>}
                          {group.general.tt > 0 && <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: 'rgba(34,197,94,0.1)', color: '#22c55e' }}>TT: ₨{group.general.tt}</span>}
                          {group.general.rentRate === 0 && group.general.laborRate === 0 && group.general.biltyCharges === 0 && <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>No rate set</span>}
                        </>
                      ) : <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>No rate set</span>}
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{uniquePartyCount([...group.receiverParties, ...group.senderParties])} parties</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      {group.general && (
                        <button className="btn-secondary btn-sm" onClick={(e) => { e.stopPropagation(); handleEditClick(group.general); }} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11 }}>
                          <Edit size={12} /> Edit
                        </button>
                      )}
                      <span style={{ fontSize: 14, color: 'var(--text-muted)', transition: 'transform 0.2s', transform: (expandedRateItems[itemId]) ? 'rotate(0deg)' : 'rotate(-90deg)', display: 'inline-block' }}>&#9660;</span>
                    </div>
                  </div>

                  {/* Expanded Content — Sub-Item Rates + Party Rates */}
                  {(expandedRateItems[itemId]) && (
                    <div className="expand-animate">
                      {/* Sub-Item Rates — as clickable tabs */}
                      {group.subItemRates.length > 0 && (() => {
                        const activeSr = group.subItemRates.find(sr => sr.id === selectedSubRateTab[itemId]) || group.subItemRates[0];
                        return (
                        <div style={{ padding: '10px 18px', borderBottom: '1px solid var(--border)', background: 'rgba(168,85,247,0.03)' }}>
                          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
                            {group.subItemRates.map(sr => {
                              const isActive = activeSr.id === sr.id;
                              return (
                                <span key={sr.id} onClick={() => setSelectedSubRateTab(prev => ({ ...prev, [itemId]: sr.id }))}
                                  style={{ padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s',
                                    background: isActive ? 'rgba(168,85,247,0.25)' : 'rgba(168,85,247,0.08)',
                                    color: isActive ? '#e9d5ff' : '#c084fc',
                                    border: isActive ? '2px solid #a855f7' : '1px solid rgba(168,85,247,0.2)',
                                  }}>{sr.subItem?.name || 'Sub'}</span>
                              );
                            })}
                          </div>
                          <div style={{ display: 'flex', gap: 10, padding: '8px 14px', borderRadius: 8, background: 'rgba(168,85,247,0.05)', border: '1px solid rgba(168,85,247,0.12)' }}>
                            {activeSr.rentRate > 0 ? (
                              <div style={{ textAlign: 'center', padding: '2px 12px', borderRadius: 6, background: 'rgba(99,102,241,0.1)' }}>
                                <div style={{ fontSize: 9, color: '#818cf8', fontWeight: 600 }}>Rent</div>
                                <div style={{ fontSize: 15, fontWeight: 800, color: '#a5b4fc' }}>Rs {activeSr.rentRate}</div>
                              </div>
                            ) : null}
                            {activeSr.laborRate > 0 ? (
                              <div style={{ textAlign: 'center', padding: '2px 12px', borderRadius: 6, background: 'rgba(245,158,11,0.1)' }}>
                                <div style={{ fontSize: 9, color: '#f59e0b', fontWeight: 600 }}>Labor</div>
                                <div style={{ fontSize: 15, fontWeight: 800, color: '#fcd34d' }}>Rs {activeSr.laborRate}</div>
                              </div>
                            ) : null}
                            {activeSr.rentRate === 0 && activeSr.laborRate === 0 && (
                              <span style={{ fontSize: 12, color: 'var(--text-muted)', padding: '4px 0' }}>No rate set</span>
                            )}
                          </div>
                        </div>);
                      })()}

                      {/* Party Rates — Dynamic Selection UI */}
                      {(group.receiverParties.length > 0 || group.senderParties.length > 0) && (
                        <div style={{ padding: '10px 18px' }}>
                          {!rateViewMode[itemId] ? (
                            /* Step 1: Show Specific / General options + sort */
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                              <div style={{ display: 'flex', gap: 8, flex: 1 }}>
                                <button onClick={() => setRateViewMode(prev => ({ ...prev, [itemId]: 'specific' }))}
                                  style={{ ...tabStyle(false), flex: 1, padding: '10px 18px', borderRadius: 8, border: '1px solid var(--border)', fontWeight: 700, fontSize: 13 }}>
                                  Specific Rates ({uniquePartyCount([...group.receiverParties, ...group.senderParties].filter(p => p.rentRate > 0 || p.laborRate > 0))})
                                </button>
                                <button onClick={() => setRateViewMode(prev => ({ ...prev, [itemId]: 'general' }))}
                                  style={{ ...tabStyle(false), flex: 1, padding: '10px 18px', borderRadius: 8, border: '1px solid var(--border)', fontWeight: 700, fontSize: 13 }}>
                                  General Rates ({uniquePartyCount([...group.receiverParties, ...group.senderParties].filter(p => !p.rentRate && !p.laborRate))})
                                </button>
                              </div>
                              <select className="form-select" value={itemSortBy[itemId] || 'name-asc'}
                                onChange={e => setItemSortBy(prev => ({ ...prev, [itemId]: e.target.value }))}
                                style={{ fontSize: 11, height: 36, width: 130, appearance: 'auto', flexShrink: 0 }}>
                                <option value="name-asc">A → Z</option>
                                <option value="name-desc">Z → A</option>
                                <option value="rent-desc">Rent High</option>
                                <option value="rent-low">Rent Low</option>
                                <option value="labor-high">Labor High</option>
                                <option value="tt-high">TT High</option>
                              </select>
                            </div>
                          ) : (
                            <>
                              {/* Step 2: Selected mode as chip + Receiver/Sender + sort */}
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap', gap: 8 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 700, background: rateViewMode[itemId] === 'specific' ? 'rgba(99,102,241,0.2)' : 'rgba(168,85,247,0.2)', color: rateViewMode[itemId] === 'specific' ? '#a5b4fc' : '#c084fc', border: `1px solid ${rateViewMode[itemId] === 'specific' ? '#6366f1' : '#a855f7'}` }}>
                                    {rateViewMode[itemId] === 'specific' ? 'Specific Rates' : 'General Rates'}
                                    <span onClick={() => setRateViewMode(prev => ({ ...prev, [itemId]: null }))} style={{ cursor: 'pointer', fontSize: 14, lineHeight: 1, opacity: 0.7 }}>×</span>
                                  </span>
                                  <div style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)' }}>
                                    <button onClick={() => setRateTypeTab(prev => ({ ...prev, [itemId]: 'RECEIVER' }))}
                                      style={tabStyle((rateTypeTab[itemId] || 'RECEIVER') === 'RECEIVER')}>
                                      Receiver
                                    </button>
                                    <button onClick={() => setRateTypeTab(prev => ({ ...prev, [itemId]: 'SENDER' }))}
                                      style={tabStyle((rateTypeTab[itemId] || 'RECEIVER') === 'SENDER')}>
                                      Sender
                                    </button>
                                  </div>
                                </div>
                                <select className="form-select" value={itemSortBy[itemId] || 'name-asc'}
                                  onChange={e => setItemSortBy(prev => ({ ...prev, [itemId]: e.target.value }))}
                                  style={{ fontSize: 11, height: 32, width: 130, appearance: 'auto', flexShrink: 0 }}>
                                  <option value="name-asc">A → Z</option>
                                  <option value="name-desc">Z → A</option>
                                  <option value="rent-desc">Rent High</option>
                                  <option value="rent-low">Rent Low</option>
                                  <option value="labor-high">Labor High</option>
                                  <option value="tt-high">TT High</option>
                                </select>
                              </div>
                              {/* Party list filtered by mode */}
                              {(() => {
                                const isSpecific = rateViewMode[itemId] === 'specific';
                                const parties = (rateTypeTab[itemId] || 'RECEIVER') === 'RECEIVER' ? group.receiverParties : group.senderParties;
                                const filtered = isSpecific ? parties.filter(p => p.rentRate > 0 || p.laborRate > 0) : parties.filter(p => !p.rentRate && !p.laborRate);
                                const typeName = (rateTypeTab[itemId] || 'RECEIVER') === 'RECEIVER' ? 'RECEIVER' : 'SENDER';
                                return filtered.length > 0
                                  ? renderPartiesWithSubGrouping(filtered, itemId, typeName)
                                  : <div style={{ textAlign: 'center', padding: 20, color: 'var(--text-muted)', fontSize: 12 }}>No {typeName.toLowerCase()} parties with {isSpecific ? 'specific' : 'general'} rates</div>;
                              })()}
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {/* Group 2: Items with sub-items */}
              {displayedEntries.filter(([, g]) => (g.subItemRates || []).length > 0).length > 0 && (
                <div style={{ padding: '8px 12px', borderRadius: 8, background: 'rgba(168,85,247,0.06)', fontSize: 12, fontWeight: 700, color: '#a855f7', marginTop: 8 }}>
                  Items with Sub-Items ({displayedEntries.filter(([, g]) => (g.subItemRates || []).length > 0).length})
                </div>
              )}
              {displayedEntries.filter(([, g]) => (g.subItemRates || []).length > 0).map(([itemId, group]) => (
                <div key={itemId + '-sub'} id={`rate-section-${itemId}`}
                  style={{ borderRadius: 12, border: '1px solid rgba(168,85,247,0.2)', overflow: 'hidden', background: 'var(--bg-card)', transition: 'all 0.2s ease' }}>
                  {/* Item Header — click only (no hover for sub-item items) */}
                  <div
                    onClick={() => { setExpandedRateItems(prev => ({ ...prev, [itemId]: !prev[itemId] })); if (expandedRateItems[itemId]) setRateViewMode(prev => ({ ...prev, [itemId]: null })); }}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 18px', borderBottom: (expandedRateItems[itemId]) ? '1px solid var(--border)' : 'none', cursor: 'pointer', userSelect: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 16, fontWeight: 700 }}>{group.name}</span>
                      {group.general ? (
                        <>
                          {group.general.rentRate > 0 && <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: 'rgba(99,102,241,0.1)', color: '#6366f1' }}>Rent: ₨{group.general.rentRate}</span>}
                          {group.general.laborRate > 0 && <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: 'rgba(245,158,11,0.1)', color: '#f59e0b' }}>Labor: ₨{group.general.laborRate}</span>}
                          {group.general.biltyCharges > 0 && <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: 'rgba(14,165,233,0.1)', color: '#0ea5e9' }}>BB: ₨{group.general.biltyCharges}</span>}
                        </>
                      ) : <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>No rate set</span>}
                      <span style={{ padding: '3px 8px', borderRadius: 20, fontSize: 10, fontWeight: 700, background: 'rgba(168,85,247,0.1)', color: '#a855f7' }}>{group.subItemRates.length} sub-items</span>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{uniquePartyCount([...group.receiverParties, ...group.senderParties])} parties</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      {group.general && (
                        <button className="btn-secondary btn-sm" onClick={(e) => { e.stopPropagation(); handleEditClick(group.general); }} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11 }}>
                          <Edit size={12} /> Edit
                        </button>
                      )}
                      <span style={{ fontSize: 14, color: 'var(--text-muted)', transition: 'transform 0.2s', transform: (expandedRateItems[itemId]) ? 'rotate(0deg)' : 'rotate(-90deg)', display: 'inline-block' }}>&#9660;</span>
                    </div>
                  </div>
                  {(expandedRateItems[itemId]) && (
                    <div className="expand-animate">
                      {/* Section 1: Sub-Items Table — all sub-items visible at once */}
                      {group.subItemRates.length > 0 && (
                        <div style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)', background: 'rgba(168,85,247,0.03)', overflowX: 'auto' }}>
                          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: group.subItemRates.length * 120 }}>
                            <thead>
                              <tr>
                                <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', borderBottom: '1px solid var(--border)', width: 70 }}></th>
                                {group.subItemRates.map(sr => (
                                  <th key={sr.id} style={{ padding: '8px 12px', textAlign: 'center', fontSize: 12, fontWeight: 700, color: '#c084fc', borderBottom: '1px solid var(--border)', borderLeft: '1px solid var(--border)' }}>
                                    {sr.subItem?.name || 'Sub'}
                                  </th>
                                ))}
                                <th style={{ padding: '8px 12px', textAlign: 'center', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', borderBottom: '1px solid var(--border)', borderLeft: '1px solid var(--border)', width: 50 }}>
                                  <ChevronDown size={14} />
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td style={{ padding: '8px 12px', fontSize: 11, fontWeight: 700, color: '#818cf8' }}>Rent</td>
                                {group.subItemRates.map(sr => (
                                  <td key={sr.id} style={{ padding: '8px 12px', textAlign: 'center', fontSize: 14, fontWeight: 800, color: sr.rentRate > 0 ? '#a5b4fc' : 'var(--text-muted)', borderLeft: '1px solid var(--border)' }}>
                                    {sr.rentRate > 0 ? `Rs ${sr.rentRate}` : '—'}
                                  </td>
                                ))}
                                <td style={{ borderLeft: '1px solid var(--border)' }}></td>
                              </tr>
                              <tr>
                                <td style={{ padding: '8px 12px', fontSize: 11, fontWeight: 700, color: '#f59e0b' }}>Labor</td>
                                {group.subItemRates.map(sr => (
                                  <td key={sr.id} style={{ padding: '8px 12px', textAlign: 'center', fontSize: 14, fontWeight: 800, color: sr.laborRate > 0 ? '#fcd34d' : 'var(--text-muted)', borderLeft: '1px solid var(--border)' }}>
                                    {sr.laborRate > 0 ? `Rs ${sr.laborRate}` : '—'}
                                  </td>
                                ))}
                                <td style={{ borderLeft: '1px solid var(--border)' }}></td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      )}

                      {/* Section 2: Property Selection — Specific / General → Tag → Sender/Receiver */}
                      {(group.receiverParties.length > 0 || group.senderParties.length > 0) && (
                        <div style={{ padding: '10px 18px' }}>
                          {!rateViewMode[itemId] ? (
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                              <div style={{ display: 'flex', gap: 8, flex: 1 }}>
                                <button onClick={() => setRateViewMode(prev => ({ ...prev, [itemId]: 'specific' }))}
                                  style={{ ...tabStyle(false), flex: 1, padding: '10px 18px', borderRadius: 8, border: '1px solid var(--border)', fontWeight: 700, fontSize: 13 }}>
                                  Specific ({uniquePartyCount([...group.receiverParties, ...group.senderParties].filter(p => p.rentRate > 0 || p.laborRate > 0))})
                                </button>
                                <button onClick={() => setRateViewMode(prev => ({ ...prev, [itemId]: 'general' }))}
                                  style={{ ...tabStyle(false), flex: 1, padding: '10px 18px', borderRadius: 8, border: '1px solid var(--border)', fontWeight: 700, fontSize: 13 }}>
                                  General ({uniquePartyCount([...group.receiverParties, ...group.senderParties].filter(p => !p.rentRate && !p.laborRate))})
                                </button>
                              </div>
                              <select className="form-select" value={itemSortBy[itemId] || 'name-asc'}
                                onChange={e => setItemSortBy(prev => ({ ...prev, [itemId]: e.target.value }))}
                                style={{ fontSize: 11, height: 36, width: 130, appearance: 'auto', flexShrink: 0 }}>
                                <option value="name-asc">A → Z</option>
                                <option value="name-desc">Z → A</option>
                                <option value="rent-desc">Rent High</option>
                                <option value="rent-low">Rent Low</option>
                                <option value="labor-high">Labor High</option>
                                <option value="tt-high">TT High</option>
                              </select>
                            </div>
                          ) : (
                            <>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap', gap: 8 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 700, background: rateViewMode[itemId] === 'specific' ? 'rgba(99,102,241,0.2)' : 'rgba(168,85,247,0.2)', color: rateViewMode[itemId] === 'specific' ? '#a5b4fc' : '#c084fc', border: `1px solid ${rateViewMode[itemId] === 'specific' ? '#6366f1' : '#a855f7'}` }}>
                                    {rateViewMode[itemId] === 'specific' ? 'Specific' : 'General'}
                                    <span onClick={() => setRateViewMode(prev => ({ ...prev, [itemId]: null }))} style={{ cursor: 'pointer', fontSize: 14, lineHeight: 1, opacity: 0.7 }}>×</span>
                                  </span>
                                  <div style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)' }}>
                                    <button onClick={() => setRateTypeTab(prev => ({ ...prev, [itemId]: 'RECEIVER' }))} style={tabStyle((rateTypeTab[itemId] || 'RECEIVER') === 'RECEIVER')}>Receiver</button>
                                    <button onClick={() => setRateTypeTab(prev => ({ ...prev, [itemId]: 'SENDER' }))} style={tabStyle((rateTypeTab[itemId] || 'RECEIVER') === 'SENDER')}>Sender</button>
                                  </div>
                                </div>
                                <select className="form-select" value={itemSortBy[itemId] || 'name-asc'} onChange={e => setItemSortBy(prev => ({ ...prev, [itemId]: e.target.value }))} style={{ fontSize: 11, height: 32, width: 130, appearance: 'auto', flexShrink: 0 }}>
                                  <option value="name-asc">A → Z</option>
                                  <option value="name-desc">Z → A</option>
                                  <option value="rent-desc">Rent High</option>
                                  <option value="rent-low">Rent Low</option>
                                  <option value="labor-high">Labor High</option>
                                  <option value="tt-high">TT High</option>
                                </select>
                              </div>
                              {(() => {
                                const isSpecific = rateViewMode[itemId] === 'specific';
                                const parties = (rateTypeTab[itemId] || 'RECEIVER') === 'RECEIVER' ? group.receiverParties : group.senderParties;
                                const filtered = isSpecific ? parties.filter(p => p.rentRate > 0 || p.laborRate > 0) : parties.filter(p => !p.rentRate && !p.laborRate);
                                const typeName = (rateTypeTab[itemId] || 'RECEIVER') === 'RECEIVER' ? 'RECEIVER' : 'SENDER';
                                return filtered.length > 0
                                  ? renderPartiesWithSubGrouping(filtered, itemId, typeName)
                                  : <div style={{ textAlign: 'center', padding: 20, color: 'var(--text-muted)', fontSize: 12 }}>No {typeName.toLowerCase()} parties with {isSpecific ? 'specific' : 'general'} rates</div>;
                              })()}
                            </>
                          )}
                        </div>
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
