import { useEffect, useState } from 'react';
import { itemsAPI, subItemsAPI } from '../../services/api';
import { CheckCircle, XCircle, Save, Plus, Search, X, History, Layers } from 'lucide-react';
import toast from 'react-hot-toast';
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

  // History modal
  const [showHistory, setShowHistory] = useState(false);
  const [historyData, setHistoryData] = useState([]);

  // Sub-items modal
  const [subItemModal, setSubItemModal] = useState(null); // { itemId, itemName }
  const [subItems, setSubItems] = useState([]);
  const [newSubItemName, setNewSubItemName] = useState('');
  const [savingSubItem, setSavingSubItem] = useState(false);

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
    if (!formData.name.trim()) { toast.error('Please enter Item name'); return; }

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

  async function handleToggleStatus(id, currentlyActive) {
    try {
      await itemsAPI.update(id, { isActive: !currentlyActive });
      loadData();
    } catch {
      setErrorMsg('Failed to update status.');
    }
  }

  async function loadHistory() {
    try {
      const res = await itemsAPI.history();
      setHistoryData(res.data.data || []);
      setShowHistory(true);
    } catch {
      setErrorMsg('Failed to load history.');
    }
  }

  async function openSubItemModal(item) {
    setSubItemModal({ itemId: item.id, itemName: item.name });
    setNewSubItemName('');
    try {
      const res = await subItemsAPI.list({ itemId: item.id });
      setSubItems(res.data.data || []);
    } catch {
      setSubItems([]);
    }
  }

  async function handleAddSubItem() {
    if (!newSubItemName.trim()) return;
    setSavingSubItem(true);
    try {
      await subItemsAPI.create({ name: newSubItemName.trim(), itemId: subItemModal.itemId });
      setNewSubItemName('');
      const res = await subItemsAPI.list({ itemId: subItemModal.itemId });
      setSubItems(res.data.data || []);
      loadData();
    } catch (err) {
      setErrorMsg(err.response?.data?.error || 'Failed to add sub-item.');
    } finally {
      setSavingSubItem(false);
    }
  }

  async function handleToggleSubItem(subItem) {
    try {
      await subItemsAPI.update(subItem.id, { isActive: !subItem.isActive });
      const res = await subItemsAPI.list({ itemId: subItemModal.itemId });
      setSubItems(res.data.data || []);
      loadData();
    } catch {
      setErrorMsg('Failed to update sub-item.');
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
              <th>Charge By</th>
              <th>Sub Items</th>
              <th style={{ width: '100px' }}>Status</th>
              <th style={{ width: '250px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {(data || []).length === 0 ? (
              <tr><td colSpan="5" style={{ textAlign: 'center', padding: 20 }}>No records found.</td></tr>
            ) : data.map(d => (
              <tr key={d.id}>
                <td style={{ fontWeight: 500 }}>{d.name}</td>
                <td><span className={`badge badge-${d.chargeBy === 'WEIGHT' ? 'warning' : 'info'}`}>{d.chargeBy}</span></td>
                <td>
                  {(d.subItems || []).length > 0 ? (
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {d.subItems.filter(s => s.isActive).map(s => (
                        <span key={s.id} style={{ fontSize: 11, padding: '2px 8px', background: 'rgba(99,102,241,0.1)', color: 'var(--primary)', borderRadius: 4 }}>
                          {s.name}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>None</span>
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
                    <button className="btn-secondary btn-sm" onClick={() => openSubItemModal(d)} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Layers size={12} /> Sub Items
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
              <h3 style={{ margin: 0, fontSize: 16 }}>Item History</h3>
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

      {/* Sub Items Modal */}
      {subItemModal && (
        <div className="modal-overlay" onClick={() => setSubItemModal(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 500, maxHeight: '80vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16 }}>Sub Items — {subItemModal.itemName}</h3>
              <button className="btn-secondary btn-sm" onClick={() => setSubItemModal(null)}><X size={14} /></button>
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <input
                className="form-input"
                placeholder="Sub-item name..."
                value={newSubItemName}
                onChange={e => setNewSubItemName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAddSubItem()}
                style={{ flex: 1 }}
              />
              <button className="btn-primary btn-sm" onClick={handleAddSubItem} disabled={savingSubItem} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Plus size={14} /> Add
              </button>
            </div>

            {subItems.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: 20 }}>No sub-items yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {subItems.map(s => (
                  <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 6 }}>
                    <span style={{ fontWeight: 500, opacity: s.isActive ? 1 : 0.5 }}>{s.name}</span>
                    <button
                      onClick={() => handleToggleSubItem(s)}
                      className={`badge badge-${s.isActive ? 'success' : 'danger'}`}
                      style={{ cursor: 'pointer', border: 'none', padding: '4px 10px', borderRadius: 6, fontWeight: 600, fontSize: 11 }}
                    >
                      {s.isActive ? 'Active' : 'Deactive'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
