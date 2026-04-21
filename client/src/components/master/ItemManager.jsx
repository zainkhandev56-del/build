import { useEffect, useState } from 'react';
import { itemsAPI, subItemsAPI } from '../../services/api';
import { Save, Plus, Search, X, History, Layers, Package, Clock, User } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ItemManager() {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({ name: '', chargeBy: 'QTY' });
  const [saving, setSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState(null);

  // History modal
  const [showHistory, setShowHistory] = useState(false);
  const [historyData, setHistoryData] = useState([]);

  // Sub-items modal
  const [subItemModal, setSubItemModal] = useState(null);
  const [subItems, setSubItems] = useState([]);
  const [newSubItemName, setNewSubItemName] = useState('');
  const [savingSubItem, setSavingSubItem] = useState(false);

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    try {
      const res = await itemsAPI.list({ all: true, paginate: false });
      setData(res.data.data || []);
    } catch {
      toast.error('Failed to load items.');
    }
  }

  const filteredData = searchQuery.trim()
    ? data.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : data;

  async function handleAdd() {
    if (!formData.name.trim()) { toast.error('Please enter Item name'); return; }
    setSaving(true);
    try {
      if (editingId) {
        await itemsAPI.update(editingId, { name: formData.name.trim(), chargeBy: formData.chargeBy });
        toast.success('Item updated!');
      } else {
        await itemsAPI.create({ name: formData.name.trim(), chargeBy: formData.chargeBy });
        toast.success('Item added!');
      }
      setEditingId(null);
      setFormData({ name: '', chargeBy: 'QTY' });
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to save item.');
    } finally { setSaving(false); }
  }

  async function handleToggleStatus(id, currentlyActive) {
    try {
      await itemsAPI.update(id, { isActive: !currentlyActive });
      toast.success(currentlyActive ? 'Item deactivated' : 'Item activated');
      loadData();
    } catch { toast.error('Failed to update status.'); }
  }

  async function loadHistory() {
    try {
      const res = await itemsAPI.history();
      setHistoryData(res.data.data || []);
      setShowHistory(true);
    } catch { toast.error('Failed to load history.'); }
  }

  async function openSubItemModal(item) {
    setSubItemModal({ itemId: item.id, itemName: item.name });
    setNewSubItemName('');
    try {
      const res = await subItemsAPI.list({ itemId: item.id });
      setSubItems(res.data.data || []);
    } catch { setSubItems([]); }
  }

  async function handleAddSubItem() {
    if (!newSubItemName.trim()) { toast.error('Please enter sub-item name'); return; }
    setSavingSubItem(true);
    try {
      await subItemsAPI.create({ name: newSubItemName.trim(), itemId: subItemModal.itemId });
      toast.success('Sub-item added!');
      setNewSubItemName('');
      const res = await subItemsAPI.list({ itemId: subItemModal.itemId });
      setSubItems(res.data.data || []);
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add sub-item.');
    } finally { setSavingSubItem(false); }
  }

  async function handleToggleSubItem(subItem) {
    try {
      await subItemsAPI.update(subItem.id, { isActive: !subItem.isActive });
      const res = await subItemsAPI.list({ itemId: subItemModal.itemId });
      setSubItems(res.data.data || []);
      loadData();
    } catch { toast.error('Failed to update sub-item.'); }
  }

  function handleEditClick(d) {
    setEditingId(d.id);
    setFormData({ name: d.name || '', chargeBy: d.chargeBy || 'QTY' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function formatHistoryDetails(details) {
    if (!details) return '';
    return details.split(' | ').map((part, i) => (
      <span key={i} style={{ display: 'block', fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{part}</span>
    ));
  }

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

  // Sub-item colors for differentiation
  const subItemColors = [
    { bg: 'rgba(99,102,241,0.1)', color: '#6366f1', border: 'rgba(99,102,241,0.2)' },
    { bg: 'rgba(34,197,94,0.1)', color: '#22c55e', border: 'rgba(34,197,94,0.2)' },
    { bg: 'rgba(245,158,11,0.1)', color: '#f59e0b', border: 'rgba(245,158,11,0.2)' },
    { bg: 'rgba(236,72,153,0.1)', color: '#ec4899', border: 'rgba(236,72,153,0.2)' },
    { bg: 'rgba(14,165,233,0.1)', color: '#0ea5e9', border: 'rgba(14,165,233,0.2)' },
    { bg: 'rgba(168,85,247,0.1)', color: '#a855f7', border: 'rgba(168,85,247,0.2)' },
  ];

  return (
    <>
      {/* ─── Add/Edit Form ─── */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ fontSize: 14, margin: 0 }}>{editingId ? 'Edit' : 'Add New'} Item</h3>
          {editingId && (
            <button className="btn-secondary btn-sm" onClick={() => { setEditingId(null); setFormData({ name: '', chargeBy: 'QTY' }); }}>Cancel Edit</button>
          )}
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }}>
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Name</label>
            <input className="form-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
              placeholder="Item name" onKeyDown={e => e.key === 'Enter' && handleAdd()} />
          </div>
          <div className="form-group" style={{ minWidth: 140 }}>
            <label className="form-label">Charge By</label>
            <select className="form-select" value={formData.chargeBy} onChange={e => setFormData({ ...formData, chargeBy: e.target.value })}>
              <option value="QTY">Quantity</option>
              <option value="WEIGHT">Weight</option>
            </select>
          </div>
          <button className="btn-primary" onClick={handleAdd} disabled={saving} style={{ display: 'flex', alignItems: 'center', gap: '6px', height: 42 }}>
            {saving ? 'Saving...' : (editingId ? <><Save size={16} /> Save</> : <><Plus size={16} /> Add</>)}
          </button>
        </div>
      </div>

      {/* ─── Header ─── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ fontSize: 16, margin: 0 }}>Manage Items <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 400 }}>({filteredData.length})</span></h3>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button className="btn-secondary btn-sm" onClick={loadHistory} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <History size={14} /> History
          </button>
          <div style={{ position: 'relative', width: 220 }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)' }} />
            <input className="form-input" placeholder="Search..." style={{ paddingLeft: 32, fontSize: 13 }}
              value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          </div>
        </div>
      </div>

      {/* ─── Item Cards ─── */}
      {filteredData.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
          <Package size={40} style={{ opacity: 0.2, marginBottom: 8 }} />
          <p>No items found.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filteredData.map(d => {
            const activeSubItems = (d.subItems || []).filter(s => s.isActive);
            const inactiveSubItems = (d.subItems || []).filter(s => !s.isActive);
            return (
              <div key={d.id} style={{
                padding: '16px 20px', borderRadius: 12,
                border: '1px solid var(--border)',
                background: 'var(--bg-card)',
                opacity: d.isActive !== false ? 1 : 0.6,
                transition: 'all 0.2s',
              }}>
                {/* Top Row: Name + Charge Badge + Status + Actions */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: d.chargeBy === 'WEIGHT' ? 'rgba(245,158,11,0.1)' : 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Package size={18} color={d.chargeBy === 'WEIGHT' ? '#f59e0b' : 'var(--primary)'} />
                    </div>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 600 }}>{d.name}</div>
                    </div>
                    <span style={{
                      padding: '3px 10px', borderRadius: 4, fontSize: 11, fontWeight: 700,
                      background: d.chargeBy === 'WEIGHT' ? 'rgba(245,158,11,0.12)' : 'rgba(99,102,241,0.12)',
                      color: d.chargeBy === 'WEIGHT' ? '#f59e0b' : '#6366f1',
                    }}>
                      {d.chargeBy === 'WEIGHT' ? 'Weight' : 'Quantity'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <button
                      onClick={() => handleToggleStatus(d.id, d.isActive !== false)}
                      style={{
                        cursor: 'pointer', border: 'none', padding: '5px 14px', borderRadius: 20, fontWeight: 600, fontSize: 11,
                        background: d.isActive !== false ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
                        color: d.isActive !== false ? '#22c55e' : '#ef4444',
                      }}
                    >
                      {d.isActive !== false ? 'Active' : 'Deactive'}
                    </button>
                    {d.isActive !== false && (
                      <button className="btn-secondary btn-sm" onClick={() => handleEditClick(d)} style={{ fontSize: 12 }}>Edit</button>
                    )}
                    <button className="btn-secondary btn-sm" onClick={() => openSubItemModal(d)} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12 }}>
                      <Layers size={12} /> Sub Items {activeSubItems.length > 0 && `(${activeSubItems.length})`}
                    </button>
                  </div>
                </div>

                {/* Sub Items - Full Width Highlighted Bar with separated chips */}
                {activeSubItems.length > 0 && (
                  <div style={{
                    marginTop: 12, padding: '10px 16px', borderRadius: 8,
                    background: 'linear-gradient(135deg, rgba(99,102,241,0.04), rgba(168,85,247,0.04))',
                    border: '1px solid rgba(99,102,241,0.1)',
                  }}>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Sub Items
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {activeSubItems.map((s, idx) => {
                        const colorScheme = subItemColors[idx % subItemColors.length];
                        return (
                          <span key={s.id} style={{
                            fontSize: 13, padding: '5px 14px', fontWeight: 600,
                            background: colorScheme.bg,
                            color: colorScheme.color,
                            border: `1px solid ${colorScheme.border}`,
                            borderRadius: 20,
                            display: 'inline-flex', alignItems: 'center', gap: 4,
                          }}>
                            <span style={{ width: 6, height: 6, borderRadius: '50%', background: colorScheme.color, display: 'inline-block' }} />
                            {s.name}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ─── History Modal — Timeline Style ─── */}
      {showHistory && (
        <div className="modal-overlay" onClick={() => setShowHistory(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 550, maxHeight: '80vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <History size={18} /> Item History
              </h3>
              <button className="btn-secondary btn-sm" onClick={() => setShowHistory(false)}><X size={14} /></button>
            </div>
            {historyData.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                <Clock size={32} style={{ opacity: 0.2, marginBottom: 8 }} />
                <p>No history yet.</p>
              </div>
            ) : (
              <div style={{ position: 'relative', paddingLeft: 24 }}>
                <div style={{ position: 'absolute', left: 7, top: 8, bottom: 8, width: 2, background: 'var(--border)' }} />
                {historyData.map((h, i) => (
                  <div key={h.id} style={{ position: 'relative', marginBottom: i < historyData.length - 1 ? 20 : 0 }}>
                    <div style={{
                      position: 'absolute', left: -20, top: 4, width: 12, height: 12, borderRadius: '50%',
                      background: h.action === 'CREATE' ? '#22c55e' : h.action === 'UPDATE' ? '#6366f1' : '#ef4444',
                      border: '2px solid var(--bg-card)',
                    }} />
                    <div style={{ padding: '12px 16px', borderRadius: 10, background: 'rgba(0,0,0,0.08)', border: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <span style={{
                          padding: '2px 10px', borderRadius: 4, fontSize: 11, fontWeight: 700,
                          background: h.action === 'CREATE' ? 'rgba(34,197,94,0.12)' : h.action === 'UPDATE' ? 'rgba(99,102,241,0.12)' : 'rgba(239,68,68,0.12)',
                          color: h.action === 'CREATE' ? '#22c55e' : h.action === 'UPDATE' ? '#6366f1' : '#ef4444',
                        }}>
                          {h.action}
                        </span>
                        <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Clock size={10} /> {timeAgo(h.createdAt)}
                        </span>
                      </div>
                      <div style={{ marginBottom: 4 }}>{formatHistoryDetails(h.details)}</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6, paddingTop: 6, borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                        <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <User size={10} /> {h.performedBy}
                        </span>
                        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{new Date(h.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ─── Sub Items Modal ─── */}
      {subItemModal && (
        <div className="modal-overlay" onClick={() => setSubItemModal(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 500, maxHeight: '80vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Layers size={18} /> Sub Items — {subItemModal.itemName}
              </h3>
              <button className="btn-secondary btn-sm" onClick={() => setSubItemModal(null)}><X size={14} /></button>
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
              <input className="form-input" placeholder="Sub-item name..." value={newSubItemName}
                onChange={e => setNewSubItemName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAddSubItem()}
                style={{ flex: 1 }} />
              <button className="btn-primary" onClick={handleAddSubItem} disabled={savingSubItem} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Plus size={14} /> Add
              </button>
            </div>

            {subItems.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>
                <Layers size={32} style={{ opacity: 0.2, marginBottom: 8 }} />
                <p>No sub-items yet. Add one above.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {subItems.map((s, idx) => {
                  const colorScheme = subItemColors[idx % subItemColors.length];
                  return (
                    <div key={s.id} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '12px 16px', borderRadius: 10,
                      background: s.isActive ? colorScheme.bg : 'rgba(0,0,0,0.05)',
                      border: `1px solid ${s.isActive ? colorScheme.border : 'var(--border)'}`,
                      opacity: s.isActive ? 1 : 0.5,
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: s.isActive ? colorScheme.color : 'var(--text-muted)' }} />
                        <span style={{ fontWeight: 600, fontSize: 14 }}>{s.name}</span>
                      </div>
                      <button
                        onClick={() => handleToggleSubItem(s)}
                        style={{
                          cursor: 'pointer', border: 'none', padding: '5px 14px', borderRadius: 20, fontWeight: 600, fontSize: 11,
                          background: s.isActive ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
                          color: s.isActive ? '#22c55e' : '#ef4444',
                        }}
                      >
                        {s.isActive ? 'Active' : 'Deactive'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
