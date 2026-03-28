import { useEffect, useState } from 'react';
import { ratesAPI, citiesAPI, itemsAPI, partiesAPI } from '../services/api';
import Pagination from '../components/Pagination';
import { Activity } from 'lucide-react';

export default function AdminRates() {
  const [tab, setTab] = useState('general');
  const [cities, setCities] = useState([]);
  const [items, setItems] = useState([]);
  const [parties, setParties] = useState([]);
  const [generalRates, setGeneralRates] = useState([]);
  const [partyRates, setPartyRates] = useState([]);
  const [form, setForm] = useState({ cityId: '', itemId: '', partyId: '', rentRate: '', laborRate: '' });
  const [saving, setSaving] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [historyModal, setHistoryModal] = useState({ show: false, logs: [] });

  useEffect(() => {
    Promise.all([
      citiesAPI.list({ paginate: false }), itemsAPI.list({ paginate: false }), partiesAPI.list({ paginate: false }), 
      ratesAPI.listGeneral(), ratesAPI.listParty()
    ])
      .then(([c, i, p, gr, pr]) => {
        setCities(c.data.data ? c.data.data.filter(x => x.isActive !== false) : []); 
        setItems(i.data.data ? i.data.data.filter(x => x.isActive !== false) : []); 
        setParties(p.data.data ? p.data.data.filter(x => x.isActive !== false) : []);
        setGeneralRates(gr.data || []); setPartyRates(pr.data || []);
      })
      .catch(console.error);
  }, []);

  function handleEditClick(rate) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setForm({
      cityId: rate.cityId,
      itemId: rate.itemId,
      partyId: rate.partyId || '',
      rentRate: rate.rentRate,
      laborRate: rate.laborRate
    });
  }

  async function handleSave() {
    setSaving(true);
    try {
      if (tab === 'general') {
        await ratesAPI.setGeneral({
          cityId: parseInt(form.cityId), itemId: parseInt(form.itemId),
          rentRate: parseFloat(form.rentRate), laborRate: parseFloat(form.laborRate),
        });
        const res = await ratesAPI.listGeneral();
        setGeneralRates(res.data);
      } else {
        await ratesAPI.setParty({
          partyId: parseInt(form.partyId), cityId: parseInt(form.cityId), itemId: parseInt(form.itemId),
          rentRate: parseFloat(form.rentRate), laborRate: parseFloat(form.laborRate),
        });
        const res = await ratesAPI.listParty();
        setPartyRates(res.data);
      }
      setForm({ cityId: '', itemId: '', partyId: '', rentRate: '', laborRate: '' });
    } catch (err) {
      alert('Failed to save rate');
    } finally { setSaving(false); }
  }

  async function showHistory() {
    try {
      const res = await ratesAPI.history();
      setHistoryModal({ show: false, logs: res.data }); // Wait, show: true
      setHistoryModal({ show: true, logs: res.data });
    } catch (err) {
      alert('Failed to load history');
    }
  }

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto' }}>
      <div className="page-header">
        <h1 className="page-title">Rate Management</h1>
        <p className="page-subtitle">Set general and party-specific rates</p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        <button className={tab === 'general' ? 'btn-primary' : 'btn-secondary'} onClick={() => { setTab('general'); setCurrentPage(1); }}>General Rates</button>
        <button className={tab === 'party' ? 'btn-primary' : 'btn-secondary'} onClick={() => { setTab('party'); setCurrentPage(1); }}>Party-Specific</button>
        <button className="btn-secondary" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }} onClick={showHistory}><Activity size={16}/> View History</button>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ fontSize: 14, marginBottom: 12 }}>Add / Update Rate</h3>
        <div className="form-row">
          {tab === 'party' && (
            <div className="form-group">
              <label className="form-label">Party</label>
              <select className="form-select" value={form.partyId} onChange={e => setForm({ ...form, partyId: e.target.value })}>
                <option value="">Select...</option>
                {parties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
          )}
          <div className="form-group">
            <label className="form-label">City</label>
            <select className="form-select" value={form.cityId} onChange={e => setForm({ ...form, cityId: e.target.value })}>
              <option value="">Select...</option>
              {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Item</label>
            <select className="form-select" value={form.itemId} onChange={e => setForm({ ...form, itemId: e.target.value })}>
              <option value="">Select...</option>
              {items.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Rent Rate</label>
            <input className="form-input" type="number" step="0.01" value={form.rentRate} onChange={e => setForm({ ...form, rentRate: e.target.value })} placeholder="0" />
          </div>
          <div className="form-group">
            <label className="form-label">Labor Rate</label>
            <input className="form-input" type="number" step="0.01" value={form.laborRate} onChange={e => setForm({ ...form, laborRate: e.target.value })} placeholder="0" />
          </div>
        </div>
        <button className="btn-primary" onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save Rate'}</button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>{tab === 'party' && <th>Party</th>}<th>City</th><th>Item</th><th>Rent Rate</th><th>Labor Rate</th><th>Action</th></tr>
          </thead>
          <tbody>
            {(tab === 'general' ? generalRates : partyRates).slice((currentPage - 1) * pageSize, currentPage * pageSize).map(r => (
              <tr key={r.id}>
                {tab === 'party' && <td>{r.party?.name}</td>}
                <td>{r.city?.name}</td>
                <td>{r.item?.name}</td>
                <td>₨ {parseFloat(r.rentRate).toFixed(2)}</td>
                <td>₨ {parseFloat(r.laborRate).toFixed(2)}</td>
                <td>
                  <button className="btn-secondary btn-sm" onClick={() => handleEditClick(r)} style={{ padding: '2px 8px', fontSize: 12 }}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination 
          currentPage={currentPage} 
          totalPages={Math.ceil((tab === 'general' ? generalRates : partyRates).length / pageSize)} 
          setCurrentPage={setCurrentPage} pageSize={pageSize} setPageSize={setPageSize} 
        />
      </div>

      {historyModal.show && (
        <div className="modal-overlay" onClick={() => setHistoryModal({ show: false, logs: [] })}>
          <div className="modal" style={{ maxWidth: 800 }} onClick={e => e.stopPropagation()}>
            <h3 style={{ marginBottom: 16 }}>Rate Change History</h3>
            <div className="table-wrapper" style={{ maxHeight: 400, overflowY: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>Date</th><th>Admin</th><th>City</th><th>Party</th><th>Item</th><th>Rent Change</th><th>Labor Change</th>
                  </tr>
                </thead>
                <tbody>
                  {historyModal.logs.map(log => {
                    const ct = cities.find(c => c.id === log.cityId);
                    const pt = parties.find(p => p.id === log.partyId);
                    return (
                      <tr key={log.id}>
                        <td style={{ whiteSpace: 'nowrap' }}>{new Date(log.createdAt).toLocaleString()}</td>
                        <td style={{ fontWeight: 500 }}>{log.changedBy}</td>
                        <td>{ct?.name || log.cityId}</td>
                        <td>{pt?.name || 'General'}</td>
                        <td>{log.item?.name}</td>
                        <td>₨{parseFloat(log.oldRent)} → <span style={{color: 'var(--success)'}}>₨{parseFloat(log.newRent)}</span></td>
                        <td>₨{parseFloat(log.oldLabor)} → <span style={{color: 'var(--success)'}}>₨{parseFloat(log.newLabor)}</span></td>
                      </tr>
                    )
                  })}
                  {historyModal.logs.length === 0 && <tr><td colSpan="7" style={{textAlign:'center'}}>No history found</td></tr>}
                </tbody>
              </table>
            </div>
            <div className="modal-actions" style={{ marginTop: 16 }}>
              <button className="btn-secondary" onClick={() => setHistoryModal({ show: false, logs: [] })}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
