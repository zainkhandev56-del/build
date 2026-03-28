import { useEffect, useState } from 'react';
import { itemsAPI } from '../../services/api';
import { CheckCircle, XCircle, Save, Plus, Search, X } from 'lucide-react';
import Pagination from '../Pagination';

export default function ItemManager() {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({ name: '', chargeBy: 'QTY' });
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [editingId, setEditingId] = useState(null);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => { loadData(); }, [currentPage, pageSize, searchQuery]);

  async function loadData() {
    try {
      let res;
      if (searchQuery.trim() !== '') {
        res = await itemsAPI.list({ all: true, paginate: false });
        const filtered = res.data.data.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()));
        setTotalPages(Math.ceil(filtered.length / pageSize));
        setData(filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize));
      } else {
        res = await itemsAPI.list({ page: currentPage, limit: pageSize, all: true });
        setData(res.data.data);
        setTotalPages(Math.ceil(res.data.total / pageSize));
      }
    } catch {
      setErrorMsg('Failed to load items.');
    }
  }

  async function handleAdd() {
    setErrorMsg(''); setSuccessMsg('');
    if (!formData.name.trim()) return setErrorMsg('Item name is required.');

    setSaving(true);
    try {
      if (editingId) {
        await itemsAPI.update(editingId, { name: formData.name.trim(), chargeBy: formData.chargeBy });
        setSuccessMsg('Successfully updated!');
      } else {
        await itemsAPI.create({ name: formData.name.trim(), chargeBy: formData.chargeBy });
        setSuccessMsg('Successfully added!');
      }
      setEditingId(null);
      setFormData({ name: '', chargeBy: 'QTY' });
      setTimeout(() => setSuccessMsg(''), 3000);
      loadData();
    } catch (err) { 
      setErrorMsg(err.response?.data?.error || 'Failed to save item.');
    } finally { 
      setSaving(false); 
    }
  }

  async function handleStatusChange(id, newValue) {
    try {
      const isActive = newValue === 'Active';
      await itemsAPI.update(id, { isActive });
      loadData();
    } catch { 
      setErrorMsg('Failed to update status.'); 
    }
  }

  function handleEditClick(d) {
    setEditingId(d.id);
    setFormData({ name: d.name || '', chargeBy: d.chargeBy || 'QTY' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <>
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ fontSize: 14, margin: 0 }}>{editingId ? 'Edit' : 'Add New'} Item</h3>
          {editingId && (
            <button className="btn-secondary btn-sm" onClick={() => { setEditingId(null); setFormData({ name: '', chargeBy: 'QTY' }); }}>Cancel Edit</button>
          )}
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Name</label>
            <input className="form-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="Item name" />
          </div>
          <div className="form-group">
            <label className="form-label">Charge By</label>
            <select className="form-select" value={formData.chargeBy} onChange={e => setFormData({ ...formData, chargeBy: e.target.value })}>
              <option value="QTY">Quantity</option>
              <option value="WEIGHT">Weight</option>
            </select>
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
        <h3 style={{ fontSize: 16, margin: 0 }}>Manage Items</h3>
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

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th style={{ paddingLeft: 16 }}>Name</th>
              <th>Charge By</th>
              <th>Created At</th>
              <th>Updated At</th>
              <th style={{ width: '100px' }}>Status</th>
              <th style={{ width: '200px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {(data || []).length === 0 ? (
              <tr><td colSpan="6" style={{ textAlign: 'center', padding: 20 }}>No records found.</td></tr>
            ) : data.map(d => (
              <tr key={d.id}>
                <td style={{ fontWeight: 500 }}>{d.name}</td>
                <td><span className={`badge badge-${d.chargeBy === 'WEIGHT' ? 'warning' : 'info'}`}>{d.chargeBy}</span></td>
                <td>{d.createdAt ? new Date(d.createdAt).toLocaleDateString() : '—'}</td>
                <td>{d.updatedAt ? new Date(d.updatedAt).toLocaleDateString() : '—'}</td>
                <td>
                  <span className={`badge badge-${d.isActive !== false ? 'success' : 'danger'}`}>
                    {d.isActive !== false ? 'Active' : 'Deactive'}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {d.isActive !== false ? (
                      <button className="btn-secondary btn-sm" onClick={() => handleEditClick(d)}>Update</button>
                    ) : (
                      <div style={{ width: '60px' }}></div>
                    )}
                    <select 
                      className="form-select" 
                      style={{ width: '100px', padding: '4px' }}
                      value={d.isActive !== false ? 'Active' : 'Deactive'} 
                      onChange={e => handleStatusChange(d.id, e.target.value)}
                    >
                      <option value="Active">Active</option>
                      <option value="Deactive">Deactive</option>
                    </select>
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
    </>
  );
}
