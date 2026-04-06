import { useEffect, useState, useMemo } from 'react';
import { partiesAPI, citiesAPI, itemsAPI } from '../../services/api';
import { Save, Plus, Search, X, Edit, MapPin } from 'lucide-react';
import Pagination from '../Pagination';

export default function PartyManager() {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [cities, setCities] = useState([]);
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({ name: '', cityId: '', itemId: '', rent: '', labor: '' });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  // Load city list for cards (always full list)
  const [allParties, setAllParties] = useState([]);

  useEffect(() => { 
    citiesAPI.list({ paginate: false }).then(res => setCities((res.data?.data || []).filter(c => c.isActive !== false)));
    itemsAPI.list({ paginate: false }).then(res => setItems((res.data?.data || []).filter(i => i.isActive !== false)));
    // Load all parties once for city card counts
    partiesAPI.list({ paginate: false }).then(res => setAllParties(res.data?.data || []));
  }, []);

  // Load paginated data when city/page/search changes
  useEffect(() => {
    if (!selectedCity) return;
    loadData();
  }, [selectedCity, currentPage, pageSize, searchQuery]);

  async function loadData() {
    try {
      if (searchQuery.trim()) {
        // Client-side search within city
        const res = await partiesAPI.list({ paginate: false, cityId: selectedCity });
        const filtered = (res.data?.data || []).filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
        setTotalPages(Math.ceil(filtered.length / pageSize));
        setTotal(filtered.length);
        setData(filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize));
      } else {
        const res = await partiesAPI.list({ page: currentPage, limit: pageSize, cityId: selectedCity });
        setData(res.data?.data || []);
        setTotal(res.data?.total || 0);
        setTotalPages(Math.ceil((res.data?.total || 0) / pageSize));
      }
    } catch { setMsg({ type: 'error', text: 'Failed to load parties.' }); }
  }

  async function handleSave() {
    setMsg({ type: '', text: '' });
    if (!formData.name.trim()) return setMsg({ type: 'error', text: 'Party name is required.' });
    if (!formData.cityId) return setMsg({ type: 'error', text: 'City is required.' });

    setSaving(true);
    try {
      const payload = {
        name: formData.name.trim(),
        cityId: parseInt(formData.cityId),
        itemId: formData.itemId ? parseInt(formData.itemId) : null,
        rent: parseInt(formData.rent) || 0,
        labor: parseInt(formData.labor) || 0,
      };
      if (editingId) {
        await partiesAPI.update(editingId, payload);
        setMsg({ type: 'success', text: 'Party updated!' });
      } else {
        await partiesAPI.create(payload);
        setMsg({ type: 'success', text: 'Party added!' });
      }
      setEditingId(null);
      setFormData({ name: '', cityId: '', itemId: '', rent: '', labor: '' });
      setTimeout(() => setMsg({ type: '', text: '' }), 3000);
      // Reload counts and data
      partiesAPI.list({ paginate: false }).then(res => setAllParties(res.data?.data || []));
      if (selectedCity) loadData();
    } catch (err) { 
      setMsg({ type: 'error', text: err.response?.data?.error || 'Failed to save.' });
    } finally { setSaving(false); }
  }

  function handleEditClick(p) {
    setEditingId(p.id);
    setFormData({ name: p.name, cityId: p.cityId, itemId: p.itemId || '', rent: p.rent || '', labor: p.labor || '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Group all parties by city for card counts
  const cityGroups = useMemo(() => {
    const groups = {};
    allParties.forEach(p => {
      if (!groups[p.cityId]) groups[p.cityId] = { name: p.city?.name || 'Unknown', count: 0 };
      groups[p.cityId].count++;
    });
    return groups;
  }, [allParties]);

  return (
    <>
      {/* ─── Add/Edit Form ─── */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ fontSize: 14, margin: 0 }}>{editingId ? 'Edit' : 'Add New'} Party</h3>
          {editingId && (
            <button className="btn-secondary btn-sm" onClick={() => { setEditingId(null); setFormData({ name: '', cityId: '', itemId: '', rent: '', labor: '' }); }}>Cancel Edit</button>
          )}
        </div>
        
        <div className="form-row">
          <div className="form-group" style={{ flex: 2 }}>
            <label className="form-label">Party Name</label>
            <input className="form-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="Party name (case-insensitive)" />
          </div>
          <div className="form-group">
            <label className="form-label">City</label>
            <select className="form-select" value={formData.cityId} onChange={e => setFormData({ ...formData, cityId: e.target.value })}>
              <option value="">Select City...</option>
              {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Type of Item</label>
            <select className="form-select" value={formData.itemId} onChange={e => setFormData({ ...formData, itemId: e.target.value })}>
              <option value="">All Items</option>
              {items.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
            </select>
          </div>
        </div>

        <div className="form-row" style={{ marginTop: 8 }}>
          <div className="form-group">
            <label className="form-label">Rent</label>
            <input className="form-input" type="number" step="1" min="0" value={formData.rent} onChange={e => setFormData({ ...formData, rent: e.target.value })} placeholder="0" />
          </div>
          <div className="form-group">
            <label className="form-label">Labor</label>
            <input className="form-input" type="number" step="1" min="0" value={formData.labor} onChange={e => setFormData({ ...formData, labor: e.target.value })} placeholder="0" />
          </div>
          <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button className="btn-primary" onClick={handleSave} disabled={saving} style={{ display: 'flex', alignItems: 'center', gap: 6, width: '100%', justifyContent: 'center' }}>
              {saving ? 'Saving...' : (editingId ? <><Save size={16} /> Update</> : <><Plus size={16} /> Add Party</>)}
            </button>
          </div>
        </div>

        {msg.text && (
          <div style={{ marginTop: 12, padding: '8px 12px', borderRadius: 6, fontSize: 13, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            background: msg.type === 'error' ? 'rgba(239,68,68,0.08)' : 'rgba(34,197,94,0.08)',
            color: msg.type === 'error' ? '#ef4444' : '#22c55e'
          }}>
            {msg.text}
            <button onClick={() => setMsg({ type: '', text: '' })} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}><X size={14} /></button>
          </div>
        )}
      </div>

      {/* ─── City Cards ─── */}
      <h3 style={{ fontSize: 16, marginBottom: 16 }}>Select a City to View Parties</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12, marginBottom: 20 }}>
        {Object.entries(cityGroups).map(([cId, group]) => (
          <div
            key={cId}
            onClick={() => { setSelectedCity(selectedCity === cId ? null : cId); setSearchQuery(''); setCurrentPage(1); }}
            style={{
              padding: '16px 12px', borderRadius: 10, textAlign: 'center', cursor: 'pointer',
              border: selectedCity === cId ? '2px solid var(--primary)' : '1px solid var(--border)',
              background: selectedCity === cId ? 'rgba(99,102,241,0.06)' : 'var(--bg-card)',
              transition: 'all 0.2s',
            }}
          >
            <MapPin size={22} color={selectedCity === cId ? '#6366f1' : 'var(--text-muted)'} style={{ marginBottom: 6 }} />
            <div style={{ fontWeight: 600, fontSize: 14 }}>{group.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{group.count} parties</div>
          </div>
        ))}
        {Object.keys(cityGroups).length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No parties yet. Add one above.</div>
        )}
      </div>

      {/* ─── Party Table for Selected City with Pagination ─── */}
      {selectedCity && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ fontSize: 15, margin: 0 }}>
              {cityGroups[selectedCity]?.name} — Parties ({total})
            </h3>
            <div style={{ position: 'relative', width: 220 }}>
              <Search size={14} style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-muted)' }} />
              <input className="form-input" placeholder="Search..." style={{ paddingLeft: 30, fontSize: 13 }}
                value={searchQuery} onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); }} />
            </div>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th style={{ paddingLeft: 16 }}>Party Name</th>
                  <th>Item</th>
                  <th>Rent</th>
                  <th>Labor</th>
                  <th>Created At</th>
                  <th style={{ width: 80 }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {data.map(p => (
                  <tr key={p.id}>
                    <td style={{ paddingLeft: 16, fontWeight: 500 }}>{p.name}</td>
                    <td>{p.item?.name || <span style={{ color: 'var(--text-muted)' }}>Any</span>}</td>
                    <td>{p.rent > 0 ? `₨ ${p.rent}` : <span style={{ color: 'var(--text-muted)' }}>General</span>}</td>
                    <td>{p.labor > 0 ? `₨ ${p.labor}` : <span style={{ color: 'var(--text-muted)' }}>General</span>}</td>
                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.createdAt ? new Date(p.createdAt).toLocaleDateString() : '—'}</td>
                    <td>
                      <button className="btn-secondary btn-sm" onClick={() => handleEditClick(p)} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Edit size={14} /> Edit
                      </button>
                    </td>
                  </tr>
                ))}
                {data.length === 0 && (
                  <tr><td colSpan="6" style={{ textAlign: 'center', padding: 20, color: 'var(--text-muted)' }}>No parties found.</td></tr>
                )}
              </tbody>
            </table>
            <Pagination 
              currentPage={currentPage} totalPages={totalPages} 
              setCurrentPage={setCurrentPage} pageSize={pageSize} setPageSize={setPageSize} 
            />
          </div>
        </>
      )}
    </>
  );
}
