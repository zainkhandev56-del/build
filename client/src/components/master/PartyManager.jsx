import { useEffect, useState, useMemo } from 'react';
import { partiesAPI, citiesAPI, itemsAPI, subItemsAPI, ratesAPI } from '../../services/api';
import { Save, Plus, Search, X, Edit, MapPin, CheckCircle, History, Clock, User, Users, ArrowUpDown, Zap, Layers } from 'lucide-react';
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
  const [selectedSubParty, setSelectedSubParty] = useState({}); // {[partyName]: subItemPartyObj}
  const [subItemModal, setSubItemModal] = useState(null);
  const [editingSubRate, setEditingSubRate] = useState(null);
  const [availableSubItems, setAvailableSubItems] = useState([]);
  const [subItemRates, setSubItemRates] = useState([]); // [{subItemId, name, rent, labor}]
  const [generalRates, setGeneralRates] = useState([]);
  const [expandedItems, setExpandedItems] = useState({});
  const [itemTab, setItemTab] = useState({});
  const [itemTypeTab, setItemTypeTab] = useState({});
  const [selectedItemFilter, setSelectedItemFilter] = useState(null);
  const [perItemSort, setPerItemSort] = useState({}); // {[itemName]: 'name-asc'}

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
        const active = (res.data?.data || []).filter(s => s.isActive);
        setAvailableSubItems(active);
        if (active.length > 0 && !editingId) {
          setSubItemRates(active.map(s => ({ subItemId: s.id, name: s.name, rent: '', labor: '' })));
        }
      });
    } else {
      setAvailableSubItems([]);
      setSubItemRates([]);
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
      const q = searchQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || (p.item?.name || '').toLowerCase().includes(q));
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
      const basePayload = {
        name: formData.name.trim(),
        cityId: parseInt(formData.cityId),
        itemId: formData.itemId ? parseInt(formData.itemId) : null,
        biltyCharges: parseInt(formData.biltyCharges) || 0,
        tt: parseInt(formData.tt) || 0,
        partyType: formData.partyType,
        ttEnabled: formData.ttEnabled,
      };

      if (editingId) {
        if (subItemRates.length > 0) {
          for (const sr of subItemRates) {
            const rent = parseInt(sr.rent) || 0;
            const labor = parseInt(sr.labor) || 0;
            if (sr.partyId) {
              await partiesAPI.update(sr.partyId, { ...basePayload, subItemId: sr.subItemId, rent, labor });
            } else if (rent > 0 || labor > 0) {
              await partiesAPI.create({ ...basePayload, subItemId: sr.subItemId, rent, labor });
            }
          }
          toast.success('All sub-item rates updated!');
        } else {
          const payload = { ...basePayload, subItemId: formData.subItemId ? parseInt(formData.subItemId) : null, rent: parseInt(formData.rent) || 0, labor: parseInt(formData.labor) || 0 };
          await partiesAPI.update(editingId, payload);
          toast.success('Party updated!');
        }
      } else if (availableSubItems.length > 0 && subItemRates.some(sr => parseInt(sr.rent) > 0 || parseInt(sr.labor) > 0)) {
        // Create one party per sub-item that has rates
        let created = 0;
        for (const sr of subItemRates) {
          const rent = parseInt(sr.rent) || 0;
          const labor = parseInt(sr.labor) || 0;
          if (rent > 0 || labor > 0) {
            await partiesAPI.create({ ...basePayload, subItemId: sr.subItemId, rent, labor });
            created++;
          }
        }
        // Also create main item party if main rent/labor set
        if (parseInt(formData.rent) > 0 || parseInt(formData.labor) > 0) {
          await partiesAPI.create({ ...basePayload, subItemId: null, rent: parseInt(formData.rent) || 0, labor: parseInt(formData.labor) || 0 });
          created++;
        }
        toast.success(`${created} party rate(s) added!`);
      } else {
        // No sub-items or no sub-item rates — single party
        const payload = { ...basePayload, subItemId: formData.subItemId ? parseInt(formData.subItemId) : null, rent: parseInt(formData.rent) || 0, labor: parseInt(formData.labor) || 0 };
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
    setSubItemRates([]);
  }

  function handleEditClick(p) {
    setEditingId(p.id);
    setFormData({
      name: p.name, cityId: p.cityId, itemId: p.itemId || '', subItemId: p.subItemId || '',
      rent: p.rent || '', labor: p.labor || '', biltyCharges: p.biltyCharges || '', tt: p.tt || '',
      partyType: p.partyType || 'RECEIVER', ttEnabled: p.ttEnabled || false,
    });
    // Load all sibling sub-item parties
    if (p.itemId) {
      const siblings = allParties.filter(pp =>
        pp.name.toLowerCase() === p.name.toLowerCase() && pp.cityId === p.cityId && pp.itemId === p.itemId && pp.subItemId
      );
      subItemsAPI.list({ itemId: p.itemId }).then(res => {
        const active = (res.data?.data || []).filter(s => s.isActive);
        setAvailableSubItems(active);
        if (active.length > 0) {
          setSubItemRates(active.map(s => {
            const match = siblings.find(sp => sp.subItemId === s.id);
            return { subItemId: s.id, name: s.name, rent: match?.rent || '', labor: match?.labor || '', partyId: match?.id || null };
          }));
        } else {
          setSubItemRates([]);
        }
      });
    } else {
      setSubItemRates([]);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function loadHistory() {
    try {
      const res = await partiesAPI.history();
      setHistoryData(res.data.data || []);
      setShowHistory(true);
    } catch { toast.error('Failed to load history.'); }
  }

  // Count unique parties by name (not by record count)
  function uniqueCount(list) {
    return new Set(list.map(p => p.name.toLowerCase())).size;
  }

  const cityGroups = useMemo(() => {
    const groups = {};
    allParties.forEach(p => {
      if (!groups[p.cityId]) groups[p.cityId] = { name: p.city?.name || 'Unknown', parties: [] };
      groups[p.cityId].parties.push(p);
    });
    // Count unique names per city
    Object.values(groups).forEach(g => { g.count = uniqueCount(g.parties); });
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

        {/* Sub-item rates — per sub-item Rent/Labor */}
        {availableSubItems.length > 0 && subItemRates.length > 0 && (
          <div style={{ marginTop: 10, padding: '12px 16px', borderRadius: 10, background: 'rgba(168,85,247,0.06)', border: '1px solid rgba(168,85,247,0.15)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#a855f7', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Sub-Item Rates (Rent & Labor per sub-item)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {subItemRates.map((sr, idx) => (
                <div key={sr.subItemId} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '6px 10px', borderRadius: 8, background: 'rgba(168,85,247,0.04)' }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#c084fc', minWidth: 80 }}>{sr.name}</span>
                  <input className="form-input" type="number" min="0" placeholder="Rent" value={sr.rent}
                    onChange={e => { const arr = [...subItemRates]; arr[idx] = { ...arr[idx], rent: e.target.value }; setSubItemRates(arr); }}
                    style={{ flex: 1, fontSize: 13, padding: '4px 8px' }} />
                  <input className="form-input" type="number" min="0" placeholder="Labor" value={sr.labor}
                    onChange={e => { const arr = [...subItemRates]; arr[idx] = { ...arr[idx], labor: e.target.value }; setSubItemRates(arr); }}
                    style={{ flex: 1, fontSize: 13, padding: '4px 8px' }} />
                </div>
              ))}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>BB & TT below apply to all sub-items</div>
          </div>
        )}

        <div className="form-row" style={{ marginTop: 8 }}>
          {/* Show Rent/Labor only when no sub-items */}
          {availableSubItems.length === 0 && (
            <>
              <div className="form-group">
                <label className="form-label">Rent</label>
                <input className="form-input" type="number" step="1" min="0" value={formData.rent} onChange={e => setFormData({ ...formData, rent: e.target.value })} placeholder="0" />
              </div>
              <div className="form-group">
                <label className="form-label">Labor</label>
                <input className="form-input" type="number" step="1" min="0" value={formData.labor} onChange={e => setFormData({ ...formData, labor: e.target.value })} placeholder="0" />
              </div>
            </>
          )}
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ fontSize: 16, margin: 0 }}>
              {cityGroups[selectedCity]?.name} — Parties <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 400 }}>({uniqueCount(cityParties)})</span>
            </h3>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <div style={{ position: 'relative', width: 155 }}>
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
                <input className="form-input" placeholder="Search party or item..." style={{ paddingLeft: 30, fontSize: 13 }}
                  value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
              </div>
              <button className="btn-secondary btn-sm" onClick={loadHistory} style={{ display: 'flex', alignItems: 'center', gap: 4, height: 36, whiteSpace: 'nowrap' }}>
                <History size={14} /> History
              </button>
            </div>
          </div>

          {/* Horizontal item tabs — smooth scrolling */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 14, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden' }}>
            <button type="button" onClick={() => { const el = document.getElementById('party-item-tabs'); if (el) el.scrollBy({ left: -200, behavior: 'smooth' }); }}
              style={{ background: 'rgba(99,102,241,0.08)', border: 'none', borderRight: '1px solid var(--border)', padding: '10px 12px', cursor: 'pointer', color: '#818cf8', flexShrink: 0, fontSize: 14, fontWeight: 700 }}>◀</button>
            <div id="party-item-tabs" className="hide-scrollbar" style={{ display: 'flex', flex: 1, overflowX: 'auto', scrollBehavior: 'smooth' }}>
              {groupedParties.map((g, idx) => (
                <button key={g.itemName} onClick={() => {
                  const newFilter = selectedItemFilter === g.itemName ? null : g.itemName;
                  setSelectedItemFilter(newFilter);
                  if (newFilter) {
                    setExpandedItems(prev => ({ ...prev, [g.itemName]: true }));
                    setTimeout(() => {
                      const el = document.getElementById(`party-section-${g.itemName.replace(/\s+/g, '-')}`);
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }, 50);
                  }
                }}
                  style={{
                    padding: '10px 20px', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap', fontSize: 12, fontWeight: 600,
                    flex: '1 0 auto', textAlign: 'center',
                    background: selectedItemFilter === g.itemName ? 'var(--primary)' : 'transparent',
                    color: selectedItemFilter === g.itemName ? '#fff' : 'var(--text-muted)',
                    borderRight: idx < groupedParties.length - 1 ? '1px solid var(--border)' : 'none',
                    transition: 'all 0.2s',
                  }}>{g.itemName} ({uniqueCount(g.parties)})</button>
              ))}
            </div>
            <button type="button" onClick={() => { const el = document.getElementById('party-item-tabs'); if (el) el.scrollBy({ left: 200, behavior: 'smooth' }); }}
              style={{ background: 'rgba(99,102,241,0.08)', border: 'none', borderLeft: '1px solid var(--border)', padding: '10px 12px', cursor: 'pointer', color: '#818cf8', flexShrink: 0, fontSize: 14, fontWeight: 700 }}>▶</button>
          </div>

          {cityParties.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
              <Users size={40} style={{ opacity: 0.2, marginBottom: 8 }} />
              <p>No parties found.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* Two groups: Items → Items with Sub-Items, each with header then items */}
              {(() => {
                const filtered = selectedItemFilter ? groupedParties.filter(g => g.itemName === selectedItemFilter) : groupedParties;
                const hasSubItems = (g) => { const it = items.find(i => i.name === g.itemName); return it && (it.subItems || []).filter(s => s.isActive !== false).length > 0; };
                const noSub = filtered.filter(g => !hasSubItems(g));
                const withSub = filtered.filter(g => hasSubItems(g));
                const renderGroup = (list) => list.map(group => {
                const isExpanded = !!expandedItems[group.itemName];
                const currentTab = itemTab[group.itemName] || null;
                const currentTypeTab = itemTypeTab[group.itemName] || 'RECEIVER';

                const itemSortKey = perItemSort[group.itemName] || 'name-asc';
                const sortFn = (a, b) => {
                  switch (itemSortKey) {
                    case 'name-desc': return b.name.localeCompare(a.name);
                    case 'rent-high': return (b.rent || 0) - (a.rent || 0);
                    case 'rent-low': return (a.rent || 0) - (b.rent || 0);
                    case 'labor-high': return (b.labor || 0) - (a.labor || 0);
                    case 'tt-high': return (b.tt || 0) - (a.tt || 0);
                    default: return a.name.localeCompare(b.name);
                  }
                };
                const specificParties = group.parties.filter(p => p.rent > 0 || p.labor > 0).sort(sortFn);
                const generalParties = group.parties.filter(p => !p.rent && !p.labor).sort(sortFn);

                // Group specific parties by name, then split by type
                const groupSpecificByName = (parties) => {
                  const groups = {};
                  parties.forEach(p => {
                    const key = p.name.toLowerCase();
                    if (!groups[key]) groups[key] = { main: p, siblings: [] };
                    if (p.subItemId) groups[key].siblings.push(p);
                    else groups[key].main = p;
                  });
                  return Object.values(groups);
                };

                const specificReceivers = specificParties.filter(p => p.partyType === 'RECEIVER');
                const specificSenders = specificParties.filter(p => p.partyType === 'SENDER');
                const generalReceivers = generalParties.filter(p => p.partyType === 'RECEIVER');
                const generalSenders = generalParties.filter(p => p.partyType === 'SENDER');

                const groupedSpecificReceivers = groupSpecificByName(specificReceivers);
                const groupedSpecificSenders = groupSpecificByName(specificSenders);

                const renderPartyCard = (p, isGeneral, siblings) => {
                  const generalRate = isGeneral ? generalRates.find(gr => String(gr.itemId) === String(p.itemId) && !gr.subItemId) : null;
                  const allSubParties = siblings || [];
                  return (
                    <div key={p.id} style={{
                      padding: '16px 20px', borderRadius: 12,
                      border: p.partyType === 'SENDER' ? '1px solid rgba(99,102,241,0.25)' : '1px solid rgba(245,158,11,0.25)',
                      background: p.partyType === 'SENDER'
                        ? 'linear-gradient(135deg, rgba(99,102,241,0.06), rgba(168,85,247,0.04))'
                        : 'linear-gradient(135deg, rgba(245,158,11,0.06), rgba(239,68,68,0.03))',
                      transition: 'all 0.2s',
                    }}>
                      {/* Top row */}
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
                          <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700, background: p.partyType === 'SENDER' ? 'rgba(99,102,241,0.2)' : 'rgba(245,158,11,0.2)', color: p.partyType === 'SENDER' ? '#818cf8' : '#fbbf24' }}>
                            {p.partyType === 'SENDER' ? 'Sender' : 'Receiver'}
                          </span>
                          {p.ttEnabled && <span style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 800, background: 'rgba(34,197,94,0.15)', color: '#4ade80' }}><Zap size={11} /> TT</span>}
                          {/* Sub-item name chips — clickable to switch (only in specific tab) */}
                          {!isGeneral && allSubParties.length > 0 && allSubParties.map(sp => {
                            const isActive = selectedSubParty[p.name]?.id === sp.id;
                            return (
                              <span key={sp.id} onClick={() => setSelectedSubParty(prev => ({ ...prev, [p.name]: isActive ? null : sp }))}
                                style={{
                                  padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s',
                                  background: isActive ? 'rgba(168,85,247,0.3)' : 'rgba(168,85,247,0.1)',
                                  color: isActive ? '#e9d5ff' : '#c084fc',
                                  border: isActive ? '2px solid #a855f7' : '1px solid rgba(168,85,247,0.2)',
                                }}>
                                {sp.subItem?.name || `Sub #${sp.subItemId}`}
                              </span>
                            );
                          })}
                        </div>
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{timeAgo(p.createdAt)}</span>
                          <button className="btn-secondary btn-sm" onClick={() => handleEditClick(p)} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12 }}>
                            <Edit size={12} /> Edit
                          </button>
                        </div>
                      </div>

                      {/* Rate details bar — for specific parties */}
                      {!isGeneral && (() => {
                        const sel = selectedSubParty[p.name];
                        const show = sel || p;
                        const showLabel = sel ? sel.subItem?.name : null;
                        return (show.rent > 0 || show.labor > 0 || p.biltyCharges > 0 || p.tt > 0) ? (
                          <div style={{ marginTop: 12 }}>
                            {showLabel && <div style={{ fontSize: 11, color: '#c084fc', fontWeight: 700, marginBottom: 4 }}>Showing: {showLabel}</div>}
                            <div style={{ display: 'flex', gap: 12, padding: '10px 16px', borderRadius: 10, background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(168,85,247,0.06))', border: '1px solid rgba(99,102,241,0.12)' }}>
                              {show.rent > 0 && (
                                <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(99,102,241,0.1)' }}>
                                  <div style={{ fontSize: 10, color: '#818cf8', fontWeight: 600 }}>Rent</div>
                                  <div style={{ fontSize: 15, fontWeight: 800, color: '#a5b4fc' }}>Rs {show.rent}</div>
                                </div>
                              )}
                              {show.labor > 0 && (
                                <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(14,165,233,0.1)' }}>
                                  <div style={{ fontSize: 10, color: '#38bdf8', fontWeight: 600 }}>Labor</div>
                                  <div style={{ fontSize: 15, fontWeight: 800, color: '#7dd3fc' }}>Rs {show.labor}</div>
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
                          </div>
                        ) : null;
                      })()}

                      {/* General rate display — for general parties */}
                      {isGeneral && generalRate && (
                        <div style={{ display: 'flex', gap: 12, marginTop: 12, padding: '10px 16px', borderRadius: 10, background: 'linear-gradient(135deg, rgba(99,102,241,0.04), rgba(156,163,175,0.06))', border: '1px dashed rgba(99,102,241,0.18)' }}>
                          <div style={{ fontSize: 11, color: 'var(--text-muted)', fontStyle: 'italic', fontWeight: 600, display: 'flex', alignItems: 'center', marginRight: 8 }}>General Rate</div>
                          {(generalRate.rentRate || 0) > 0 && (
                            <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(99,102,241,0.06)' }}>
                              <div style={{ fontSize: 10, color: '#818cf8', fontWeight: 600, fontStyle: 'italic' }}>Rent</div>
                              <div style={{ fontSize: 14, fontWeight: 700, color: '#a5b4fc', fontStyle: 'italic' }}>Rs {generalRate.rentRate}</div>
                            </div>
                          )}
                          {(generalRate.laborRate || 0) > 0 && (
                            <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(14,165,233,0.06)' }}>
                              <div style={{ fontSize: 10, color: '#38bdf8', fontWeight: 600, fontStyle: 'italic' }}>Labor</div>
                              <div style={{ fontSize: 14, fontWeight: 700, color: '#7dd3fc', fontStyle: 'italic' }}>Rs {generalRate.laborRate}</div>
                            </div>
                          )}
                          {(generalRate.biltyCharges || 0) > 0 && (
                            <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(245,158,11,0.06)' }}>
                              <div style={{ fontSize: 10, color: '#fbbf24', fontWeight: 600, fontStyle: 'italic' }}>BB</div>
                              <div style={{ fontSize: 14, fontWeight: 700, color: '#fcd34d', fontStyle: 'italic' }}>Rs {generalRate.biltyCharges}</div>
                            </div>
                          )}
                          {(generalRate.tt || 0) > 0 && (
                            <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(34,197,94,0.06)' }}>
                              <div style={{ fontSize: 10, color: '#4ade80', fontWeight: 600, fontStyle: 'italic' }}>TT</div>
                              <div style={{ fontSize: 14, fontWeight: 700, color: '#86efac', fontStyle: 'italic' }}>Rs {generalRate.tt}</div>
                            </div>
                          )}
                          {!(generalRate.rentRate || 0) && !(generalRate.laborRate || 0) && (
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontStyle: 'italic', alignSelf: 'center' }}>No general rate set</div>
                          )}
                        </div>
                      )}
                      {isGeneral && !generalRate && (
                        <div style={{ marginTop: 10, fontSize: 11, color: 'var(--text-muted)', fontStyle: 'italic', padding: '6px 12px' }}>
                          General rate not configured yet
                        </div>
                      )}
                    </div>
                  );
                };

                const tabButtonStyle = (active) => ({
                  flex: 1, padding: '8px 16px', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 12,
                  background: active ? 'var(--primary)' : 'transparent',
                  color: active ? '#fff' : 'var(--text-muted)',
                  transition: 'all 0.2s',
                });

                return (
                <div key={group.itemName} id={`party-section-${group.itemName.replace(/\s+/g, '-')}`}
                  onMouseEnter={() => { setExpandedItems(prev => ({ ...prev, [group.itemName]: true })); }}
                  onMouseLeave={() => { setExpandedItems(prev => ({ ...prev, [group.itemName]: false })); }}
                  style={{ borderRadius: 12, border: '1px solid var(--border)', overflow: 'hidden', background: 'var(--bg-card)', marginBottom: 4, transition: 'all 0.2s ease' }}>
                  {/* Item Group Header — fold icon on RIGHT */}
                  <div onClick={() => setExpandedItems(prev => ({ ...prev, [group.itemName]: !prev[group.itemName] }))}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 18px', borderBottom: isExpanded ? '1px solid var(--border)' : 'none', cursor: 'pointer', userSelect: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
                        {group.itemName}
                      </span>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{uniqueCount(group.parties)} parties</span>
                    </div>
                    <span style={{ fontSize: 14, color: 'var(--text-muted)', transition: 'transform 0.2s', transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)', display: 'inline-block' }}>&#9660;</span>
                  </div>

                  {/* Expanded content */}
                  {isExpanded && (
                    <div style={{ padding: '12px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {/* Dynamic Property Selection UI */}
                      {!currentTab ? (
                        /* Step 1: Show Specific / General options + sort */
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                          <div style={{ display: 'flex', gap: 8, flex: 1 }}>
                            <button
                              onClick={() => setItemTab(prev => ({ ...prev, [group.itemName]: 'specific' }))}
                              style={{ ...tabButtonStyle(false), flex: 1, padding: '10px 18px', borderRadius: 8, border: '1px solid var(--border)', fontWeight: 700, fontSize: 13 }}>
                              Specific ({uniqueCount(specificParties)})
                            </button>
                            <button
                              onClick={() => setItemTab(prev => ({ ...prev, [group.itemName]: 'general' }))}
                              style={{ ...tabButtonStyle(false), flex: 1, padding: '10px 18px', borderRadius: 8, border: '1px solid var(--border)', fontWeight: 700, fontSize: 13 }}>
                              General ({uniqueCount(generalParties)})
                            </button>
                          </div>
                          <select className="form-select" value={perItemSort[group.itemName] || 'name-asc'}
                            onChange={e => setPerItemSort(prev => ({ ...prev, [group.itemName]: e.target.value }))}
                            style={{ fontSize: 11, height: 36, width: 130, appearance: 'auto', flexShrink: 0 }}>
                            <option value="name-asc">A → Z</option>
                            <option value="name-desc">Z → A</option>
                            <option value="rent-high">Rent High</option>
                            <option value="rent-low">Rent Low</option>
                            <option value="labor-high">Labor High</option>
                            <option value="tt-high">TT High</option>
                          </select>
                        </div>
                      ) : (
                        <>
                          {/* Step 2: Selected mode as chip + Receiver/Sender + sort */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 700, background: currentTab === 'specific' ? 'rgba(99,102,241,0.2)' : 'rgba(168,85,247,0.2)', color: currentTab === 'specific' ? '#a5b4fc' : '#c084fc', border: `1px solid ${currentTab === 'specific' ? '#6366f1' : '#a855f7'}` }}>
                                {currentTab === 'specific' ? 'Specific' : 'General'}
                                <span onClick={() => setItemTab(prev => ({ ...prev, [group.itemName]: null }))} style={{ cursor: 'pointer', fontSize: 14, lineHeight: 1, opacity: 0.7 }}>×</span>
                              </span>
                              <div style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)' }}>
                                <button onClick={() => setItemTypeTab(prev => ({ ...prev, [group.itemName]: 'RECEIVER' }))}
                                  style={tabButtonStyle(currentTypeTab === 'RECEIVER')}>
                                  Receiver
                                </button>
                                <button onClick={() => setItemTypeTab(prev => ({ ...prev, [group.itemName]: 'SENDER' }))}
                                  style={tabButtonStyle(currentTypeTab === 'SENDER')}>
                                  Sender
                                </button>
                              </div>
                            </div>
                            <select className="form-select" value={perItemSort[group.itemName] || 'name-asc'}
                              onChange={e => setPerItemSort(prev => ({ ...prev, [group.itemName]: e.target.value }))}
                              style={{ fontSize: 11, height: 32, width: 130, appearance: 'auto', flexShrink: 0 }}>
                              <option value="name-asc">A → Z</option>
                              <option value="name-desc">Z → A</option>
                              <option value="rent-high">Rent High</option>
                              <option value="rent-low">Rent Low</option>
                              <option value="labor-high">Labor High</option>
                              <option value="tt-high">TT High</option>
                            </select>
                          </div>

                          {/* Party list */}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {(() => {
                              if (currentTab === 'specific') {
                                const grouped = currentTypeTab === 'RECEIVER' ? groupedSpecificReceivers : groupedSpecificSenders;
                                if (grouped.length === 0) return <div style={{ padding: '16px 20px', borderRadius: 10, background: 'var(--bg-card)', border: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>No {currentTypeTab.toLowerCase()} parties with specific rates</div>;
                                return grouped.map(({ main: p, siblings }) => renderPartyCard(p, false, siblings.length > 0 ? siblings : null));
                              } else {
                                const parties = currentTypeTab === 'RECEIVER' ? generalReceivers : generalSenders;
                                if (parties.length === 0) return <div style={{ padding: '16px 20px', borderRadius: 10, background: 'var(--bg-card)', border: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>No {currentTypeTab.toLowerCase()} parties with general rates</div>;
                                return parties.map(p => renderPartyCard(p, true));
                              }
                            })()}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
                );
              });
                return (<>
                  {noSub.length > 0 && (
                    <div style={{ padding: '8px 12px', borderRadius: 8, background: 'rgba(99,102,241,0.06)', fontSize: 12, fontWeight: 700, color: '#6366f1' }}>Items ({noSub.length})</div>
                  )}
                  {renderGroup(noSub)}
                  {withSub.length > 0 && (
                    <div style={{ padding: '8px 12px', borderRadius: 8, background: 'rgba(168,85,247,0.06)', fontSize: 12, fontWeight: 700, color: '#a855f7', marginTop: 8 }}>Items with Sub-Items ({withSub.length})</div>
                  )}
                  {renderGroup(withSub)}
                </>);
              })()}
            </div>
          )}
        </>
      )}

      {/* ─── Sub-Item Rates Modal ─── */}
      {subItemModal && (
        <div className="modal-overlay" onClick={() => { setSubItemModal(null); setEditingSubRate(null); }}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 650, maxHeight: '80vh', overflow: 'auto', padding: '24px 28px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Layers size={18} color="#a855f7" /> Sub-Item Rates — {subItemModal.party.name}
              </h3>
              <button className="btn-secondary btn-sm" onClick={() => { setSubItemModal(null); setEditingSubRate(null); }}><X size={14} /></button>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
              BB: <strong>₨{subItemModal.party.biltyCharges || 0}</strong> | TT: <strong>₨{subItemModal.party.tt || 0}</strong> (shared across all sub-items)
            </div>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr><th>Sub-Item</th><th>Rent</th><th>Labor</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {subItemModal.siblings.map(sp => (
                    <tr key={sp.id}>
                      <td>
                        <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 700, background: 'rgba(168,85,247,0.12)', color: '#c084fc' }}>
                          {sp.subItem?.name || `Sub #${sp.subItemId}`}
                        </span>
                      </td>
                      {editingSubRate?.id === sp.id ? (
                        <>
                          <td><input className="form-input" type="number" value={editingSubRate.rent} onChange={e => setEditingSubRate({...editingSubRate, rent: e.target.value})} style={{ width: 80, fontSize: 13, padding: '4px 8px' }} /></td>
                          <td><input className="form-input" type="number" value={editingSubRate.labor} onChange={e => setEditingSubRate({...editingSubRate, labor: e.target.value})} style={{ width: 80, fontSize: 13, padding: '4px 8px' }} /></td>
                          <td>
                            <div style={{ display: 'flex', gap: 4 }}>
                              <button className="btn-primary" style={{ padding: '4px 10px', fontSize: 11 }} onClick={async () => {
                                try {
                                  await partiesAPI.update(sp.id, { rent: parseInt(editingSubRate.rent) || 0, labor: parseInt(editingSubRate.labor) || 0 });
                                  toast.success('Updated!');
                                  setEditingSubRate(null);
                                  loadAllParties();
                                  // Refresh modal data
                                  const fresh = allParties.filter(pp => pp.name.toLowerCase() === subItemModal.party.name.toLowerCase() && pp.cityId === subItemModal.party.cityId && pp.itemId === subItemModal.party.itemId && pp.subItemId);
                                  setSubItemModal({ ...subItemModal, siblings: fresh.length > 0 ? fresh : subItemModal.siblings.map(s => s.id === sp.id ? { ...s, rent: parseInt(editingSubRate.rent) || 0, labor: parseInt(editingSubRate.labor) || 0 } : s) });
                                } catch { toast.error('Failed'); }
                              }}><Save size={11} /></button>
                              <button className="btn-secondary btn-sm" style={{ padding: '4px 8px' }} onClick={() => setEditingSubRate(null)}><X size={11} /></button>
                            </div>
                          </td>
                        </>
                      ) : (
                        <>
                          <td><span style={{ fontWeight: 700, color: '#a5b4fc' }}>₨ {sp.rent || 0}</span></td>
                          <td><span style={{ fontWeight: 700, color: '#7dd3fc' }}>₨ {sp.labor || 0}</span></td>
                          <td>
                            <button className="btn-secondary btn-sm" onClick={() => setEditingSubRate({ id: sp.id, rent: sp.rent || '', labor: sp.labor || '' })}
                              style={{ padding: '3px 8px', fontSize: 11, display: 'flex', alignItems: 'center', gap: 3 }}>
                              <Edit size={11} /> Edit
                            </button>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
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
