import { useEffect, useState } from 'react';
import { itemsAPI, subItemsAPI } from '../../services/api';
import { Save, Plus, Search, X, History, Package, Clock, User, ArrowUpDown, Layers, Pencil } from 'lucide-react';
import toast from 'react-hot-toast';

const subItemColors = [
  { bg: 'rgba(99,102,241,0.1)', color: '#6366f1', border: 'rgba(99,102,241,0.2)' },
  { bg: 'rgba(34,197,94,0.1)', color: '#22c55e', border: 'rgba(34,197,94,0.2)' },
  { bg: 'rgba(245,158,11,0.1)', color: '#f59e0b', border: 'rgba(245,158,11,0.2)' },
  { bg: 'rgba(236,72,153,0.1)', color: '#ec4899', border: 'rgba(236,72,153,0.2)' },
  { bg: 'rgba(14,165,233,0.1)', color: '#0ea5e9', border: 'rgba(14,165,233,0.2)' },
  { bg: 'rgba(168,85,247,0.1)', color: '#a855f7', border: 'rgba(168,85,247,0.2)' },
];

export default function ItemManager() {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({ name: '', chargeBy: 'QTY' });
  const [saving, setSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [filterType, setFilterType] = useState('ALL');

  // History modal
  const [showHistory, setShowHistory] = useState(false);
  const [historyData, setHistoryData] = useState([]);
  const [historyPage, setHistoryPage] = useState(1);
  const historyPageSize = 10;
  const [historyFilterItem, setHistoryFilterItem] = useState('');

  // Sub-item state
  const [subItemModal, setSubItemModal] = useState(null);
  const [subItems, setSubItems] = useState([]);
  const [newSubItemName, setNewSubItemName] = useState('');
  const [savingSubItem, setSavingSubItem] = useState(false);
  const [editingSubItemId, setEditingSubItemId] = useState(null);
  const [editingSubItemName, setEditingSubItemName] = useState('');

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    try {
      const res = await itemsAPI.list({ all: true, paginate: false });
      setData(res.data.data || []);
    } catch {
      toast.error('Failed to load items.');
    }
  }

  // Filter by search, then by charge type
  const searchFiltered = searchQuery.trim()
    ? data.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : data;

  const filteredData = searchFiltered.filter(d => {
    if (filterType === 'QTY') return d.chargeBy === 'QTY';
    if (filterType === 'WEIGHT') return d.chargeBy === 'WEIGHT';
    if (filterType === 'SUB') return (d.subItems || []).length > 0;
    return true;
  });

  const qtyItems = filteredData.filter(d => d.chargeBy === 'QTY');
  const weightItems = filteredData.filter(d => d.chargeBy === 'WEIGHT');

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

  function handleEditClick(d) {
    setEditingId(d.id);
    setFormData({ name: d.name || '', chargeBy: d.chargeBy || 'QTY' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ─── Sub-item functions ───
  async function openSubItemModal(item) {
    setSubItemModal(item);
    setNewSubItemName('');
    try {
      const res = await subItemsAPI.list({ itemId: item.id });
      setSubItems(res.data.data || []);
    } catch {
      toast.error('Failed to load sub-items.');
      setSubItems([]);
    }
  }

  async function handleAddSubItem() {
    if (!newSubItemName.trim() || !subItemModal) return;
    setSavingSubItem(true);
    try {
      await subItemsAPI.create({ itemId: subItemModal.id, name: newSubItemName.trim() });
      toast.success('Sub-item added!');
      setNewSubItemName('');
      const res = await subItemsAPI.list({ itemId: subItemModal.id });
      setSubItems(res.data.data || []);
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add sub-item.');
    } finally { setSavingSubItem(false); }
  }

  async function handleToggleSubItem(subItem) {
    try {
      await subItemsAPI.update(subItem.id, { isActive: !subItem.isActive });
      toast.success(subItem.isActive ? 'Sub-item deactivated' : 'Sub-item activated');
      const res = await subItemsAPI.list({ itemId: subItemModal.id });
      setSubItems(res.data.data || []);
      loadData();
    } catch { toast.error('Failed to update sub-item.'); }
  }

  async function handleUpdateSubItem(subItem) {
    if (!editingSubItemName.trim()) { toast.error('Please enter sub-item name'); return; }
    if (editingSubItemName.trim() === subItem.name) { setEditingSubItemId(null); return; }
    setSavingSubItem(true);
    try {
      await subItemsAPI.update(subItem.id, { name: editingSubItemName.trim() });
      toast.success('Sub-item updated!');
      setEditingSubItemId(null);
      const res = await subItemsAPI.list({ itemId: subItemModal.id });
      setSubItems(res.data.data || []);
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to update sub-item.');
    } finally { setSavingSubItem(false); }
  }

  // ─── Render an item card ───
  function renderItemCard(d) {
    const activeSubItems = (d.subItems || []).filter(s => s.isActive !== false);
    return (
      <div key={d.id} style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        <div style={{
          padding: '16px 20px', borderRadius: activeSubItems.length > 0 ? '12px 12px 0 0' : 12,
          border: '1px solid var(--border)',
          borderBottom: activeSubItems.length > 0 ? 'none' : '1px solid var(--border)',
          background: 'var(--bg-card)',
          opacity: d.isActive !== false ? 1 : 0.6,
          transition: 'all 0.2s',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: d.chargeBy === 'WEIGHT' ? 'rgba(245,158,11,0.1)' : 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Package size={18} color={d.chargeBy === 'WEIGHT' ? '#f59e0b' : 'var(--primary)'} />
              </div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>{d.name}</div>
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
                onClick={() => openSubItemModal(d)}
                className="btn-secondary btn-sm"
                style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11 }}
              >
                <Layers size={13} /> Sub Items ({(d.subItems || []).length})
              </button>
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
                <button className="btn-secondary btn-sm" onClick={() => handleEditClick(d)} style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Pencil size={12} /> Edit
                </button>
              )}
            </div>
          </div>
        </div>
        {/* Active sub-items as colored chips */}
        {activeSubItems.length > 0 && (
          <div style={{
            padding: '10px 20px',
            borderRadius: '0 0 12px 12px',
            border: '1px solid var(--border)',
            borderTop: '1px dashed var(--border)',
            background: 'var(--bg-card)',
            display: 'flex', flexWrap: 'wrap', gap: 6,
            opacity: d.isActive !== false ? 1 : 0.6,
          }}>
            {activeSubItems.map((s, idx) => {
              const c = subItemColors[idx % subItemColors.length];
              return (
                <span key={s.id} style={{
                  padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600,
                  background: c.bg, color: c.color, border: `1px solid ${c.border}`,
                  display: 'flex', alignItems: 'center', gap: 4,
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: c.color, display: 'inline-block' }} />
                  {s.name}
                </span>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // ─── Render a group section ───
  function renderGroup(title, items, bgColor, textColor) {
    if (items.length === 0) return null;
    return (
      <div style={{ marginBottom: 20 }}>
        <div style={{
          padding: '10px 16px', borderRadius: 10, marginBottom: 12,
          background: bgColor, color: textColor,
          fontWeight: 700, fontSize: 13,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span>{title}</span>
          <span style={{ fontSize: 11, fontWeight: 600, opacity: 0.8 }}>{items.length} item{items.length !== 1 ? 's' : ''}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {items.map(d => renderItemCard(d))}
        </div>
      </div>
    );
  }

  // ─── History detail renderer ───
  function renderHistoryDetail(details) {
    if (!details) return null;
    const parts = details.split(' | ');
    return parts.map((part, j) => {
      if (part.includes('\u2192')) {
        const [label, ...rest] = part.split(':');
        const valuePart = rest.join(':').trim();
        const arrowIdx = valuePart.indexOf('\u2192');
        if (arrowIdx !== -1) {
          const oldVal = valuePart.substring(0, arrowIdx).trim();
          const newVal = valuePart.substring(arrowIdx + 1).trim();
          return (
            <div key={j} style={{ lineHeight: 1.8, fontSize: 12 }}>
              <span style={{ fontWeight: 600 }}>{label.trim()}:</span>{' '}
              <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: 11 }}>{oldVal}</span>
              {' \u2192 '}
              <span style={{ fontWeight: 700, color: '#22c55e' }}>{newVal}</span>
            </div>
          );
        }
      }
      return <div key={j} style={{ lineHeight: 1.8, fontSize: 12 }}>{part}</div>;
    });
  }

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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
        <h3 style={{ fontSize: 16, margin: 0 }}>Manage Items <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 400 }}>({filteredData.length})</span></h3>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <ArrowUpDown size={14} style={{ color: 'var(--text-muted)' }} />
            <select
              className="form-select"
              value={filterType}
              onChange={e => setFilterType(e.target.value)}
              style={{ fontSize: 12, minWidth: 130, height: 36 }}
            >
              <option value="ALL">All Items</option>
              <option value="QTY">Only Quantity</option>
              <option value="WEIGHT">Only Weight</option>
              <option value="SUB">With Sub-Items</option>
            </select>
          </div>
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

      {/* ─── Item Cards grouped by charge type ─── */}
      {filteredData.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
          <Package size={40} style={{ opacity: 0.2, marginBottom: 8 }} />
          <p>No items found.</p>
        </div>
      ) : (
        <>
          {renderGroup('By Quantity', qtyItems, 'rgba(99,102,241,0.12)', '#6366f1')}
          {renderGroup('By Weight', weightItems, 'rgba(245,158,11,0.12)', '#f59e0b')}
        </>
      )}

      {/* ─── Sub-Items Modal ─── */}
      {subItemModal && (
        <div className="modal-overlay" onClick={() => setSubItemModal(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 520, maxHeight: '80vh', overflow: 'auto', padding: '24px 28px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Layers size={18} /> Sub-Items for <span style={{ color: 'var(--primary)' }}>{subItemModal.name}</span>
              </h3>
              <button className="btn-secondary btn-sm" onClick={() => setSubItemModal(null)}><X size={14} /></button>
            </div>

            {/* Add new sub-item */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
              <input
                className="form-input"
                placeholder="New sub-item name..."
                value={newSubItemName}
                onChange={e => setNewSubItemName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAddSubItem()}
                style={{ flex: 1, fontSize: 13 }}
              />
              <button className="btn-primary btn-sm" onClick={handleAddSubItem} disabled={savingSubItem || !newSubItemName.trim()} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Plus size={14} /> {savingSubItem ? 'Adding...' : 'Add'}
              </button>
            </div>

            {/* Sub-items list */}
            {subItems.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)', fontSize: 13 }}>
                No sub-items yet. Add one above.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {subItems.map((s, idx) => {
                  const c = subItemColors[idx % subItemColors.length];
                  const isEditing = editingSubItemId === s.id;
                  return (
                    <div key={s.id} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '10px 14px', borderRadius: 8,
                      border: `1px solid ${c.border}`,
                      background: c.bg,
                      opacity: s.isActive !== false ? 1 : 0.5,
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: c.color, display: 'inline-block', flexShrink: 0 }} />
                        {isEditing ? (
                          <div style={{ display: 'flex', gap: 6, flex: 1 }}>
                            <input className="form-input" value={editingSubItemName}
                              onChange={e => setEditingSubItemName(e.target.value)}
                              onKeyDown={e => { if (e.key === 'Enter') handleUpdateSubItem(s); if (e.key === 'Escape') setEditingSubItemId(null); }}
                              autoFocus style={{ fontSize: 13, padding: '4px 10px', flex: 1 }} />
                            <button className="btn-primary" onClick={() => handleUpdateSubItem(s)} disabled={savingSubItem}
                              style={{ padding: '4px 12px', fontSize: 11 }}>
                              <Save size={12} />
                            </button>
                            <button className="btn-secondary btn-sm" onClick={() => setEditingSubItemId(null)}
                              style={{ padding: '4px 8px' }}>
                              <X size={12} />
                            </button>
                          </div>
                        ) : (
                          <span style={{ fontSize: 13, fontWeight: 600, color: c.color }}>{s.name}</span>
                        )}
                      </div>
                      {!isEditing && (
                        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                          {s.isActive !== false && (
                            <button className="btn-secondary btn-sm"
                              onClick={() => { setEditingSubItemId(s.id); setEditingSubItemName(s.name); }}
                              style={{ padding: '4px 10px', fontSize: 10, display: 'flex', alignItems: 'center', gap: 3 }}>
                              <Pencil size={10} /> Edit
                            </button>
                          )}
                          <button
                            onClick={() => handleToggleSubItem(s)}
                            style={{
                              cursor: 'pointer', border: 'none', padding: '4px 12px', borderRadius: 16, fontWeight: 600, fontSize: 10,
                              background: s.isActive !== false ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
                              color: s.isActive !== false ? '#22c55e' : '#ef4444',
                            }}
                          >
                            {s.isActive !== false ? 'Active' : 'Deactive'}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ─── History Modal ─── */}
      {showHistory && (() => {
        const filtered = historyFilterItem ? historyData.filter(h => (h.itemName || '').toLowerCase().includes(historyFilterItem.toLowerCase())) : historyData;
        const paginatedHistory = filtered.slice((historyPage - 1) * historyPageSize, historyPage * historyPageSize);
        const historyTotalPages = Math.ceil(filtered.length / historyPageSize);
        return (
        <div className="modal-overlay" onClick={() => setShowHistory(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 850, maxHeight: '85vh', overflow: 'auto', padding: '28px 32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <History size={18} /> Item History ({filtered.length}{filtered.length !== historyData.length ? ` / ${historyData.length}` : ''})
              </h3>
              <button className="btn-secondary btn-sm" onClick={() => setShowHistory(false)}><X size={14} /></button>
            </div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
              <select className="form-select" value={historyFilterItem} onChange={e => { setHistoryFilterItem(e.target.value); setHistoryPage(1); }} style={{ flex: 1, fontSize: 12 }}>
                <option value="">All Items</option>
                {[...new Set(historyData.map(h => h.itemName).filter(Boolean))].map(name => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
              {historyFilterItem && <button className="btn-secondary btn-sm" onClick={() => { setHistoryFilterItem(''); setHistoryPage(1); }} style={{ fontSize: 11 }}>Clear</button>}
            </div>
            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}><p>No history found.</p></div>
            ) : (
              <>
                <div className="table-wrapper">
                  <table>
                    <thead><tr><th>Date</th><th>Name</th><th>Action</th><th>Details</th><th>By</th></tr></thead>
                    <tbody>
                      {paginatedHistory.map(h => (
                        <tr key={h.id}>
                          <td style={{ fontSize: 11, whiteSpace: 'nowrap' }}>{new Date(h.createdAt).toLocaleDateString()}<br/><span style={{ color: 'var(--text-muted)', fontSize: 10 }}>{new Date(h.createdAt).toLocaleTimeString()}</span></td>
                          <td style={{ fontWeight: 600 }}>{h.itemName || ''}</td>
                          <td><span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600, background: h.action === 'CREATE' ? 'rgba(34,197,94,0.1)' : 'rgba(99,102,241,0.1)', color: h.action === 'CREATE' ? '#22c55e' : '#6366f1' }}>{h.action}</span></td>
                          <td>{renderHistoryDetail(h.details)}</td>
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
