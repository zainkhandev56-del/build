import React, { useEffect, useState, useMemo } from 'react';
import { ratesAPI, citiesAPI, itemsAPI } from '../services/api';
import { Activity, Save, Edit, MapPin, Plus } from 'lucide-react';
import Pagination from '../components/Pagination';
import toast from 'react-hot-toast';

export default function AdminRates() {
  const [cities, setCities] = useState([]);
  const [items, setItems] = useState([]);
  const [generalRates, setGeneralRates] = useState([]);
  const [partyRates, setPartyRates] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  
  const [form, setForm] = useState({ id: null, cityId: '', itemId: '', rentRate: '', laborRate: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  // Pagination for rates table
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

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

  // Load rates when city selected
  useEffect(() => {
    if (!selectedCity) { setGeneralRates([]); setPartyRates([]); return; }
    setCurrentPage(1);
    Promise.all([
      ratesAPI.listGeneral({ cityId: selectedCity }),
      ratesAPI.listParty({ cityId: selectedCity })
    ]).then(([gr, pr]) => {
      setGeneralRates(gr.data || []);
      setPartyRates(pr.data || []);
    });
  }, [selectedCity]);

  function handleEditClick(rate) {
    setForm({ id: rate.id, cityId: rate.cityId, itemId: rate.itemId, rentRate: rate.rentRate, laborRate: rate.laborRate });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleNewRate(overrideCityId) {
    setForm({ id: null, cityId: overrideCityId || selectedCity || '', itemId: '', rentRate: '', laborRate: '' });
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
      setForm({ id: null, cityId: selectedCity || '', itemId: '', rentRate: '', laborRate: '' });
      setIsEditing(false);
      if (selectedCity) {
        const [gr, pr] = await Promise.all([ratesAPI.listGeneral({ cityId: selectedCity }), ratesAPI.listParty({ cityId: selectedCity })]);
        setGeneralRates(gr.data || []);
        setPartyRates(pr.data || []);
      }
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
      if (!groups[gr.itemId]) groups[gr.itemId] = { name: iName, general: null, parties: [] };
      groups[gr.itemId].general = gr;
    });
    partyRates.forEach(pr => {
      const iId = pr.itemId || 'none';
      const iName = pr.item?.name || 'Any Item';
      if (!groups[iId]) groups[iId] = { name: iName, general: null, parties: [] };
      groups[iId].parties.push(pr);
    });
    return groups;
  }, [generalRates, partyRates]);

  // Paginate the item groups
  const allGroupEntries = Object.entries(itemRateGroups);
  const totalRatePages = Math.ceil(allGroupEntries.length / pageSize);
  const paginatedGroups = allGroupEntries.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const selectedCityName = cities.find(c => c.id === parseInt(selectedCity))?.name || '';

  // Paginate history
  const paginatedHistory = historyModal.logs.slice((historyPage - 1) * historyPageSize, historyPage * historyPageSize);
  const historyTotalPages = Math.ceil(historyModal.logs.length / historyPageSize);

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto' }}>
      <div className="page-header">
        <h1 className="page-title">Rate Management</h1>
        <p className="page-subtitle">Select a city to view and manage rates (integers only)</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
        <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: 6 }} onClick={showHistory}>
          <Activity size={16}/> View History
        </button>
      </div>

      {/* City Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12, marginBottom: 24 }}>
        {cities.map(c => {
          const rateCount = generalRates.length > 0 && selectedCity === String(c.id) ? generalRates.length : 0;
          return (
            <div
              key={c.id}
              onClick={() => { const newCity = selectedCity === String(c.id) ? null : String(c.id); setSelectedCity(newCity); handleNewRate(newCity); }}
              style={{
                padding: '16px 12px', borderRadius: 10, textAlign: 'center', cursor: 'pointer',
                border: selectedCity === String(c.id) ? '2px solid var(--primary)' : '1px solid var(--border)',
                background: selectedCity === String(c.id) ? 'rgba(99,102,241,0.06)' : 'var(--bg-card)',
                transition: 'all 0.2s',
              }}
            >
              <MapPin size={22} color={selectedCity === String(c.id) ? '#6366f1' : 'var(--text-muted)'} style={{ marginBottom: 6 }} />
              <div style={{ fontWeight: 600, fontSize: 14 }}>{c.name}</div>
              {selectedCity === String(c.id) && rateCount > 0 && (
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{rateCount} rates</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Rate Form (only when city selected) */}
      {selectedCity && (
        <>
          <div className="card" style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 style={{ fontSize: 14, margin: 0 }}>{isEditing ? 'Edit Rate' : 'Add New Rate'} — {selectedCityName}</h3>
              {isEditing && (
                <button className="btn-secondary btn-sm" onClick={handleNewRate}>Cancel Edit</button>
              )}
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Item</label>
                <select className="form-select" value={form.itemId} onChange={e => setForm({ ...form, itemId: e.target.value })} disabled={isEditing}>
                  <option value="">Select Item...</option>
                  {items.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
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
              <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
                <button className="btn-primary" onClick={handleSave} disabled={saving} style={{ display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap' }}>
                  {isEditing ? <><Save size={16} /> Update</> : <><Plus size={16} /> Create</>}
                </button>
              </div>
            </div>
          </div>

          {/* Items + Rates Table with Pagination */}
          <h3 style={{ fontSize: 15, marginBottom: 12 }}>{selectedCityName} — Items &amp; Rates ({allGroupEntries.length})</h3>
          {allGroupEntries.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No rates set for this city yet.</div>
          ) : (
            <div className="table-wrapper">
              {paginatedGroups.map(([itemId, group]) => (
                <div key={itemId} style={{ marginBottom: 8, border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
                  {/* General Rate Header — BOLD */}
                  <div style={{ 
                    padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    background: 'rgba(48,43,99,0.06)', borderBottom: group.parties.length > 0 ? '1px solid var(--border)' : 'none'
                  }}>
                    <div>
                      <span style={{ fontWeight: 700, fontSize: 15 }}>{group.name}</span>
                      {group.general && (
                        <span style={{ marginLeft: 16, fontWeight: 700, color: 'var(--primary)' }}>
                          Rent: ₨ {group.general.rentRate} &nbsp;|&nbsp; Labor: ₨ {group.general.laborRate}
                        </span>
                      )}
                      {!group.general && <span style={{ marginLeft: 16, color: 'var(--text-muted)', fontSize: 13 }}>No general rate</span>}
                    </div>
                    {group.general && (
                      <button className="btn-secondary btn-sm" onClick={() => handleEditClick(group.general)} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Edit size={14} /> Edit
                      </button>
                    )}
                  </div>
                  {group.parties.length > 0 && (
                    <div>
                      {group.parties.map(pr => (
                        <div key={pr.id} style={{ padding: '8px 16px 8px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(0,0,0,0.04)', fontSize: 13 }}>
                          <span style={{ color: 'var(--text-muted)', marginRight: 8 }}>↳</span>
                          <span style={{ flex: 1, fontWeight: 500 }}>{pr.party?.name}</span>
                          <span style={{ marginRight: 24 }}>Rent: ₨ {pr.rentRate}</span>
                          <span>Labor: ₨ {pr.laborRate}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Pagination 
                currentPage={currentPage} totalPages={totalRatePages} 
                setCurrentPage={setCurrentPage} pageSize={pageSize} setPageSize={setPageSize} 
              />
            </div>
          )}
        </>
      )}

      {/* History Modal with Pagination */}
      {historyModal.show && (
        <div className="modal-overlay" onClick={() => setHistoryModal({ show: false, logs: [] })}>
          <div className="modal" style={{ maxWidth: 850 }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0 }}>Rate Change History ({historyModal.logs.length})</h3>
              <button className="btn-secondary btn-sm" onClick={() => setHistoryModal({ show: false, logs: [] })}>Close</button>
            </div>

            {historyModal.logs.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No history found.</div>
            ) : (
              <>
                <div className="table-wrapper" style={{ maxHeight: 450, overflowY: 'auto' }}>
                  <table>
                    <thead>
                      <tr><th>Date</th><th>City</th><th>Item</th><th>Type</th><th>Rent Change</th><th>Labor Change</th><th>By</th></tr>
                    </thead>
                    <tbody>
                      {paginatedHistory.map(log => (
                        <tr key={log.id}>
                          <td style={{ fontSize: 12, whiteSpace: 'nowrap' }}>{new Date(log.createdAt).toLocaleString()}</td>
                          <td>{cities.find(c => c.id === log.cityId)?.name || log.cityId}</td>
                          <td>{log.item?.name}</td>
                          <td>{log.partyId ? 'Party' : 'General'}</td>
                          <td>₨{log.oldRent} → <span style={{ color: 'var(--success)', fontWeight: 600 }}>₨{log.newRent}</span></td>
                          <td>₨{log.oldLabor} → <span style={{ color: 'var(--success)', fontWeight: 600 }}>₨{log.newLabor}</span></td>
                          <td style={{ fontWeight: 500 }}>{log.changedBy}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <Pagination 
                  currentPage={historyPage} totalPages={historyTotalPages} 
                  setCurrentPage={setHistoryPage} pageSize={historyPageSize} setPageSize={setHistoryPageSize} 
                />
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
