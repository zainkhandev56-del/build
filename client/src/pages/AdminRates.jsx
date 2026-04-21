import React, { useEffect, useState, useMemo } from 'react';
import { ratesAPI, citiesAPI, itemsAPI, subItemsAPI } from '../services/api';
import { Activity, Save, Edit, MapPin, Plus, Zap, X, Clock, User, History } from 'lucide-react';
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

  const [historyModal, setHistoryModal] = useState({ show: false, logs: [] });
  const [historyPage, setHistoryPage] = useState(1);
  const [historyPageSize, setHistoryPageSize] = useState(10);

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
    setForm({ id: rate.id, cityId: rate.cityId, itemId: rate.itemId, rentRate: rate.rentRate, laborRate: rate.laborRate, biltyCharges: '', tt: '', ttEnabled: false });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleNewRate(overrideCityId) {
    setForm({ id: null, cityId: overrideCityId || selectedCity || '', itemId: '', rentRate: '', laborRate: '', biltyCharges: '', tt: '', ttEnabled: false });
    setIsEditing(false);
  }

  async function handleSave() {
    const cityToUse = form.cityId || selectedCity;
    if (!cityToUse || !form.itemId) return toast.error('City and Item required');
    setSaving(true);
    try {
      if (isEditing && form.id) {
        await ratesAPI.updateGeneral(form.id, { rentRate: parseInt(form.rentRate) || 0, laborRate: parseInt(form.laborRate) || 0 });
        toast.success('Rate updated!');
      } else {
        await ratesAPI.createGeneral({ cityId: parseInt(cityToUse), itemId: parseInt(form.itemId), rentRate: parseInt(form.rentRate) || 0, laborRate: parseInt(form.laborRate) || 0 });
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
      setHistoryModal({ show: true, logs: res.data });
      setHistoryPage(1);
    } catch { toast.error('Failed to load history'); }
  }

  // Group rates by item
  const itemRateGroups = useMemo(() => {
    const groups = {};
    generalRates.forEach(gr => {
      const iName = gr.item?.name || `Item ${gr.itemId}`;
      if (!groups[gr.itemId]) groups[gr.itemId] = { name: iName, item: gr.item, general: null, senderParties: [], receiverParties: [] };
      groups[gr.itemId].general = gr;
    });
    partyRates.forEach(pr => {
      const iId = pr.itemId || 'none';
      const iName = pr.item?.name || 'Any Item';
      if (!groups[iId]) groups[iId] = { name: iName, item: pr.item, general: null, senderParties: [], receiverParties: [] };
      if (pr.partyType === 'SENDER') {
        groups[iId].senderParties.push(pr);
      } else {
        groups[iId].receiverParties.push(pr);
      }
    });
    return groups;
  }, [generalRates, partyRates]);

  const allGroupEntries = Object.entries(itemRateGroups);
  const selectedCityName = cities.find(c => c.id === parseInt(selectedCity))?.name || '';

  // History pagination
  const paginatedHistory = historyModal.logs.slice((historyPage - 1) * historyPageSize, historyPage * historyPageSize);
  const historyTotalPages = Math.ceil(historyModal.logs.length / historyPageSize);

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

            {/* Sub-items info */}
            {availableSubItems.length > 0 && !isEditing && (
              <div style={{ marginTop: 8, padding: '8px 14px', borderRadius: 8, background: 'rgba(168,85,247,0.06)', border: '1px solid rgba(168,85,247,0.1)', fontSize: 12, color: 'var(--text-muted)' }}>
                This item has <strong style={{ color: '#a855f7' }}>{availableSubItems.length} sub-items</strong>: {availableSubItems.map(s => s.name).join(', ')}. Set sub-item specific rates in Party section. Bilty charges & TT apply to the whole item.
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

          {/* Items & Rates List */}
          <h3 style={{ fontSize: 16, marginBottom: 16 }}>{selectedCityName} — Items & Rates <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 400 }}>({allGroupEntries.length})</span></h3>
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

                  {/* Party Rates — Separated by Sender/Receiver */}
                  {(group.receiverParties.length > 0 || group.senderParties.length > 0) && (
                    <div style={{ padding: '8px 0' }}>
                      {/* Receiver Parties */}
                      {group.receiverParties.length > 0 && (
                        <>
                          <div style={{ padding: '6px 18px', fontSize: 11, fontWeight: 700, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#f59e0b' }} /> Receiver Rates ({group.receiverParties.length})
                          </div>
                          {group.receiverParties.map(pr => (
                            <div key={pr.id} style={{ padding: '8px 18px 8px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.03)', fontSize: 13 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
                                <span style={{ fontWeight: 500 }}>{pr.party?.name}</span>
                                {pr.subItem && <span style={{ fontSize: 10, padding: '1px 6px', borderRadius: 3, background: 'rgba(168,85,247,0.1)', color: '#a855f7' }}>{pr.subItem.name}</span>}
                                {pr.ttEnabled && <Zap size={12} color="#22c55e" />}
                              </div>
                              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                                <span>₨ {pr.rentRate}</span>
                                <span style={{ color: 'var(--text-muted)' }}>|</span>
                                <span>₨ {pr.laborRate}</span>
                                {pr.biltyCharges > 0 && <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>B:{pr.biltyCharges}</span>}
                                {pr.tt > 0 && <span style={{ fontSize: 11, color: '#22c55e' }}>TT:{pr.tt}</span>}
                              </div>
                            </div>
                          ))}
                        </>
                      )}

                      {/* Sender Parties */}
                      {group.senderParties.length > 0 && (
                        <>
                          <div style={{ padding: '6px 18px', marginTop: group.receiverParties.length > 0 ? 8 : 0, fontSize: 11, fontWeight: 700, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#6366f1' }} /> Sender Rates ({group.senderParties.length})
                          </div>
                          {group.senderParties.map(pr => (
                            <div key={pr.id} style={{ padding: '8px 18px 8px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.03)', fontSize: 13 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
                                <span style={{ fontWeight: 500 }}>{pr.party?.name}</span>
                                {pr.subItem && <span style={{ fontSize: 10, padding: '1px 6px', borderRadius: 3, background: 'rgba(168,85,247,0.1)', color: '#a855f7' }}>{pr.subItem.name}</span>}
                                {pr.ttEnabled && <Zap size={12} color="#22c55e" />}
                              </div>
                              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                                <span>₨ {pr.rentRate}</span>
                                <span style={{ color: 'var(--text-muted)' }}>|</span>
                                <span>₨ {pr.laborRate}</span>
                                {pr.biltyCharges > 0 && <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>B:{pr.biltyCharges}</span>}
                                {pr.tt > 0 && <span style={{ fontSize: 11, color: '#22c55e' }}>TT:{pr.tt}</span>}
                              </div>
                            </div>
                          ))}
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

      {/* History Modal — Timeline */}
      {historyModal.show && (
        <div className="modal-overlay" onClick={() => setHistoryModal({ show: false, logs: [] })}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 600, maxHeight: '80vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <History size={18} /> Rate Change History ({historyModal.logs.length})
              </h3>
              <button className="btn-secondary btn-sm" onClick={() => setHistoryModal({ show: false, logs: [] })}><X size={14} /></button>
            </div>

            {historyModal.logs.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                <Clock size={32} style={{ opacity: 0.2, marginBottom: 8 }} />
                <p>No history found.</p>
              </div>
            ) : (
              <>
                <div style={{ position: 'relative', paddingLeft: 24 }}>
                  <div style={{ position: 'absolute', left: 7, top: 8, bottom: 8, width: 2, background: 'var(--border)' }} />
                  {paginatedHistory.map((log, i) => (
                    <div key={log.id} style={{ position: 'relative', marginBottom: i < paginatedHistory.length - 1 ? 16 : 0 }}>
                      <div style={{ position: 'absolute', left: -20, top: 4, width: 12, height: 12, borderRadius: '50%', background: '#6366f1', border: '2px solid var(--bg-card)' }} />
                      <div style={{ padding: '12px 16px', borderRadius: 10, background: 'rgba(0,0,0,0.08)', border: '1px solid var(--border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                            <span style={{ fontWeight: 600, fontSize: 13 }}>{log.item?.name || 'Item'}</span>
                            <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 10, fontWeight: 600, background: log.partyId ? 'rgba(245,158,11,0.1)' : 'rgba(99,102,241,0.1)', color: log.partyId ? '#f59e0b' : '#6366f1' }}>
                              {log.partyId ? 'Party' : 'General'}
                            </span>
                          </div>
                          <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Clock size={10} /> {timeAgo(log.createdAt)}
                          </span>
                        </div>
                        <div style={{ display: 'flex', gap: 20, fontSize: 13 }}>
                          <div>
                            <span style={{ color: 'var(--text-muted)' }}>Rent: </span>
                            <span style={{ textDecoration: 'line-through', opacity: 0.5 }}>₨{log.oldRent}</span>
                            <span style={{ marginLeft: 4, color: '#22c55e', fontWeight: 700 }}>₨{log.newRent}</span>
                          </div>
                          <div>
                            <span style={{ color: 'var(--text-muted)' }}>Labor: </span>
                            <span style={{ textDecoration: 'line-through', opacity: 0.5 }}>₨{log.oldLabor}</span>
                            <span style={{ marginLeft: 4, color: '#22c55e', fontWeight: 700 }}>₨{log.newLabor}</span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, paddingTop: 6, borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                          <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}><User size={10} /> {log.changedBy}</span>
                          <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{new Date(log.createdAt).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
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
