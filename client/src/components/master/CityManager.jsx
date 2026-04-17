import { useEffect, useState } from 'react';
import { citiesAPI } from '../../services/api';
import { CheckCircle, XCircle, Save, Plus, Search, X, History, Settings } from 'lucide-react';
import toast from 'react-hot-toast';
import Pagination from '../Pagination';

export default function CityManager() {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({ name: '' });
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [editingId, setEditingId] = useState(null);
  const [pageSize, setPageSize] = useState(10);

  // History modal
  const [showHistory, setShowHistory] = useState(false);
  const [historyData, setHistoryData] = useState([]);

  // Delivery charges modal
  const [deliveryModal, setDeliveryModal] = useState(null); // { id, name, type, percent }

  useEffect(() => { loadData(); }, [currentPage, pageSize, searchQuery]);

  async function loadData() {
    try {
      let res;
      if (searchQuery.trim() !== '') {
        res = await citiesAPI.list({ all: true, paginate: false });
        const filtered = res.data.data.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()));
        setTotalPages(Math.ceil(filtered.length / pageSize));
        setData(filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize));
      } else {
        res = await citiesAPI.list({ page: currentPage, limit: pageSize, all: true });
        setData(res.data.data);
        setTotalPages(Math.ceil(res.data.total / pageSize));
      }
    } catch {
      setErrorMsg('Failed to load cities.');
    }
  }

  async function handleAdd() {
    setErrorMsg(''); setSuccessMsg('');
    if (!formData.name.trim()) { toast.error('Please enter City name'); return; }

    setSaving(true);
    try {
      if (editingId) {
        await citiesAPI.update(editingId, { name: formData.name.trim() });
        setSuccessMsg('Successfully updated!');
      } else {
        await citiesAPI.create({ name: formData.name.trim() });
        setSuccessMsg('Successfully added!');
      }
      setEditingId(null);
      setFormData({ name: '' });
      setTimeout(() => setSuccessMsg(''), 3000);
      loadData();
    } catch (err) {
      setErrorMsg(err.response?.data?.error || 'Failed to save city.');
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleStatus(id, currentlyActive) {
    try {
      await citiesAPI.update(id, { isActive: !currentlyActive });
      loadData();
    } catch {
      setErrorMsg('Failed to update status.');
    }
  }

  async function loadHistory() {
    try {
      const res = await citiesAPI.history();
      setHistoryData(res.data.data || []);
      setShowHistory(true);
    } catch {
      setErrorMsg('Failed to load history.');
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
      setSuccessMsg('Delivery charges updated!');
      setTimeout(() => setSuccessMsg(''), 3000);
      loadData();
    } catch {
      setErrorMsg('Failed to update delivery charges.');
    }
  }

  function handleEditClick(d) {
    setEditingId(d.id);
    setFormData({ name: d.name || '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <>
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ fontSize: 14, margin: 0 }}>{editingId ? 'Edit' : 'Add New'} City</h3>
          {editingId && (
            <button className="btn-secondary btn-sm" onClick={() => { setEditingId(null); setFormData({ name: '' }); }}>Cancel Edit</button>
          )}
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Name</label>
            <input className="form-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="City name" />
          </div>
        </div>

        {errorMsg && (
          <div className="error-msg" style={{ marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><XCircle size={16} /> {errorMsg}</div>
            <button type="button" onClick={() => setErrorMsg('')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 4, display: 'flex' }}><X size={16} /></button>
          </div>
        )}
        {successMsg && (
          <div style={{ color: 'var(--success)', fontSize: 13, marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><CheckCircle size={16} /> {successMsg}</div>
            <button type="button" onClick={() => setSuccessMsg('')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 4, display: 'flex' }}><X size={16} /></button>
          </div>
        )}

        <button className="btn-primary" onClick={handleAdd} disabled={saving} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: 16 }}>
          {saving ? 'Saving...' : (editingId ? <><Save size={16} /> Save Changes</> : <><Plus size={16} /> Add</>)}
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16 }}>
        <h3 style={{ fontSize: 16, margin: 0 }}>Manage Cities</h3>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button className="btn-secondary btn-sm" onClick={loadHistory} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <History size={14} /> History
          </button>
          <div style={{ position: 'relative', width: 250 }}>
            <Search size={16} style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-muted)' }} />
            <input
              className="form-input"
              placeholder="Search..."
              style={{ width: '100%', paddingLeft: 34 }}
              value={searchQuery}
              onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            />
          </div>
        </div>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th style={{ paddingLeft: 16 }}>Name</th>
              <th>Delivery Charges</th>
              <th style={{ width: '100px' }}>Status</th>
              <th style={{ width: '220px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {(data || []).length === 0 ? (
              <tr><td colSpan="4" style={{ textAlign: 'center', padding: 20 }}>No records found.</td></tr>
            ) : data.map(d => (
              <tr key={d.id}>
                <td style={{ fontWeight: 500 }}>{d.name}</td>
                <td>
                  {d.deliveryChargePercent > 0 ? (
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      by <strong style={{ color: 'var(--primary)' }}>{d.deliveryChargeType === 'RENT' ? 'Rent' : 'Net'}</strong> — <strong style={{ color: 'var(--text-primary)' }}>{d.deliveryChargePercent}%</strong>
                    </span>
                  ) : (
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Not set</span>
                  )}
                </td>
                <td>
                  <button
                    onClick={() => handleToggleStatus(d.id, d.isActive !== false)}
                    className={`badge badge-${d.isActive !== false ? 'success' : 'danger'}`}
                    style={{ cursor: 'pointer', border: 'none', padding: '4px 10px', borderRadius: 6, fontWeight: 600, fontSize: 12 }}
                  >
                    {d.isActive !== false ? 'Active' : 'Deactive'}
                  </button>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {d.isActive !== false && (
                      <button className="btn-secondary btn-sm" onClick={() => handleEditClick(d)}>Update</button>
                    )}
                    <button className="btn-secondary btn-sm" onClick={() => setDeliveryModal({
                      id: d.id, name: d.name,
                      type: d.deliveryChargeType || 'NET',
                      percent: d.deliveryChargePercent || 0,
                    })} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Settings size={12} /> Delivery
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination
          currentPage={currentPage} totalPages={totalPages}
          setCurrentPage={setCurrentPage} pageSize={pageSize} setPageSize={setPageSize}
        />
      </div>

      {/* History Modal */}
      {showHistory && (
        <div className="modal-overlay" onClick={() => setShowHistory(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 700, maxHeight: '80vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16 }}>City History</h3>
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

      {/* Delivery Charges Modal */}
      {deliveryModal && (
        <div className="modal-overlay" onClick={() => setDeliveryModal(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 450 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16 }}>Delivery Charges — {deliveryModal.name}</h3>
              <button className="btn-secondary btn-sm" onClick={() => setDeliveryModal(null)}><X size={14} /></button>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Calculate By</label>
                <select className="form-select" value={deliveryModal.type} onChange={e => setDeliveryModal({ ...deliveryModal, type: e.target.value })}>
                  <option value="NET">Net Amount</option>
                  <option value="RENT">Rent</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Percentage (%)</label>
                <input className="form-input" type="number" min="0" max="100" value={deliveryModal.percent} onChange={e => setDeliveryModal({ ...deliveryModal, percent: e.target.value })} />
              </div>
            </div>
            <button className="btn-primary" onClick={handleSaveDelivery} style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Save size={16} /> Save
            </button>
          </div>
        </div>
      )}
    </>
  );
}
