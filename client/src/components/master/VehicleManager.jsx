import { useEffect, useState } from 'react';
import { vehiclesAPI } from '../../services/api';
import { CheckCircle, XCircle, Save, Plus, Search, X } from 'lucide-react';
import Pagination from '../Pagination';

export default function VehicleManager() {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({ vehicleNumber: '', driverName: '' });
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
        res = await vehiclesAPI.list({ all: true, paginate: false });
        const filtered = res.data.data.filter(d => d.vehicleNumber.toLowerCase().includes(searchQuery.toLowerCase()));
        setTotalPages(Math.ceil(filtered.length / pageSize));
        setData(filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize));
      } else {
        res = await vehiclesAPI.list({ page: currentPage, limit: pageSize, all: true });
        setData(res.data.data);
        setTotalPages(Math.ceil(res.data.total / pageSize));
      }
    } catch {
      setErrorMsg('Failed to load vehicles.');
    }
  }

  async function handleAdd() {
    setErrorMsg(''); setSuccessMsg('');
    if (!formData.vehicleNumber.trim()) return setErrorMsg('Vehicle number is required.');

    setSaving(true);
    try {
      if (editingId) {
        await vehiclesAPI.update(editingId, { vehicleNumber: formData.vehicleNumber.trim(), driverName: formData.driverName.trim() });
        setSuccessMsg('Successfully updated!');
      } else {
        await vehiclesAPI.create({ vehicleNumber: formData.vehicleNumber.trim(), driverName: formData.driverName.trim() });
        setSuccessMsg('Successfully added!');
      }
      setEditingId(null);
      setFormData({ vehicleNumber: '', driverName: '' });
      setTimeout(() => setSuccessMsg(''), 3000);
      loadData();
    } catch (err) { 
      setErrorMsg(err.response?.data?.error || 'Failed to save vehicle.');
    } finally { 
      setSaving(false); 
    }
  }

  async function handleStatusChange(id, newValue) {
    try {
      const isActive = newValue === 'Active';
      await vehiclesAPI.update(id, { isActive });
      loadData();
    } catch { 
      setErrorMsg('Failed to update status.'); 
    }
  }

  function handleEditClick(d) {
    setEditingId(d.id);
    setFormData({ vehicleNumber: d.vehicleNumber || '', driverName: d.driverName || '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <>
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ fontSize: 14, margin: 0 }}>{editingId ? 'Edit' : 'Add New'} Vehicle</h3>
          {editingId && (
            <button className="btn-secondary btn-sm" onClick={() => { setEditingId(null); setFormData({ vehicleNumber: '', driverName: '' }); }}>Cancel Edit</button>
          )}
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Vehicle Number</label>
            <input className="form-input" value={formData.vehicleNumber} onChange={e => setFormData({ ...formData, vehicleNumber: e.target.value })} placeholder="e.g. ABC-1234" />
          </div>
          <div className="form-group">
            <label className="form-label">Driver Name</label>
            <input className="form-input" value={formData.driverName} onChange={e => setFormData({ ...formData, driverName: e.target.value })} placeholder="Driver name" />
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
        <h3 style={{ fontSize: 16, margin: 0 }}>Manage Vehicles</h3>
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
              <th style={{ paddingLeft: 16 }}>Vehicle Number</th>
              <th>Driver Name</th>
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
                <td style={{ fontWeight: 500, paddingLeft: 16 }}>{d.vehicleNumber}</td>
                <td>{d.driverName || '—'}</td>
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
