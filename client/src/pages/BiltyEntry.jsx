import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { biltiesAPI, citiesAPI, partiesAPI, itemsAPI, ratesAPI } from '../services/api';
import { CheckCircle, Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function BiltyEntry() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);
  const [cities, setCities] = useState([]);
  const [parties, setParties] = useState([]);
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    biltyNumber: '', biltyDate: new Date().toISOString().split('T')[0],
    cityId: '', partyId: '', itemId: '',
    quantity: '', weight: '',
    biltyCharges: '', tt: '', advance: '',
  });
  const [rate, setRate] = useState({ rentRate: 0, laborRate: 0, source: '' });
  const [calcRent, setCalcRent] = useState(0);
  const [calcLabor, setCalcLabor] = useState(0);
  const [netAmount, setNetAmount] = useState(0);
  const [selectedItem, setSelectedItem] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([citiesAPI.list({ paginate: false }), partiesAPI.list({ paginate: false }), itemsAPI.list({ paginate: false })])
      .then(([c, p, i]) => { 
        setCities(c.data.data ? c.data.data.filter(x => x.isActive !== false) : []); 
        setParties(p.data.data ? p.data.data.filter(x => x.isActive !== false) : []); 
        setItems(i.data.data ? i.data.data.filter(x => x.isActive !== false) : []); 
        
        if (id) {
          biltiesAPI.get(id).then(res => {
            const b = res.data;
            setForm({
              biltyNumber: b.biltyNumber, biltyDate: new Date(b.biltyDate).toISOString().split('T')[0],
              cityId: b.cityId, partyId: b.partyId, itemId: b.itemId,
              quantity: b.quantity, weight: b.weight || '',
              biltyCharges: b.biltyCharges, tt: b.tt, advance: b.advance,
            });
            setCalcRent(b.rent);
            setCalcLabor(b.labor);
          }).catch(() => setError('Failed to load bilty for editing.'));
        }
      })
      .catch(console.error);
  }, [id]);

  // Auto-fetch rate when city/party/item changes
  useEffect(() => {
    if (form.cityId && form.itemId) {
      ratesAPI.lookup(form.cityId, form.itemId, form.partyId || undefined)
        .then(res => setRate(res.data))
        .catch(() => setRate({ rentRate: 0, laborRate: 0, source: '' }));
    }
  }, [form.cityId, form.itemId, form.partyId]);

  // Auto-calculate rent & labor
  useEffect(() => {
    const item = items.find(i => i.id === parseInt(form.itemId));
    setSelectedItem(item);
    const chargeQty = item?.chargeBy === 'WEIGHT' ? parseFloat(form.weight || 0) : parseFloat(form.quantity || 0);
    setCalcRent(parseFloat((chargeQty * parseFloat(rate.rentRate)).toFixed(2)));
    setCalcLabor(parseFloat((chargeQty * parseFloat(rate.laborRate)).toFixed(2)));
  }, [form.quantity, form.weight, rate, form.itemId, items]);

  useEffect(() => {
    const rent = calcRent || 0;
    const labor = calcLabor || 0;
    const bc = parseFloat(form.biltyCharges) || 0;
    const tt = parseFloat(form.tt) || 0;
    const adv = parseFloat(form.advance) || 0;
    setNetAmount(rent + labor + bc + tt - adv);
  }, [calcRent, calcLabor, form.biltyCharges, form.tt, form.advance]);

  function handleChange(e) {
    let value = e.target.value;
    if (e.target.type === 'number' && parseFloat(value) < 0) value = '0';
    
    if (e.target.name === 'itemId') {
      const item = items.find(i => i.id === parseInt(value));
      setForm(prev => ({
        ...prev, 
        [e.target.name]: value,
        weight: item?.chargeBy === 'QTY' ? '' : prev.weight,
        quantity: item?.chargeBy === 'WEIGHT' ? '' : prev.quantity
      }));
    } else {
      setForm(prev => ({ ...prev, [e.target.name]: value }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!form.biltyNumber?.trim()) return toast.error('Please enter Bilty Number');
    if (!form.cityId) return toast.error('Please select a City');
    if (!form.partyId) return toast.error('Please select a Party');
    if (!form.itemId) return toast.error('Please select an Item');
    if (!form.quantity || parseFloat(form.quantity) <= 0) return toast.error('Please enter Quantity / Weight');
    setSaving(true);
    try {
      const payload = {
        biltyNumber: form.biltyNumber,
        biltyDate: form.biltyDate,
        cityId: parseInt(form.cityId),
        partyId: parseInt(form.partyId),
        itemId: parseInt(form.itemId),
        quantity: parseFloat(form.quantity) || 0,
        weight: form.weight ? parseFloat(form.weight) : null,
        biltyCharges: parseFloat(form.biltyCharges) || 0,
        tt: parseFloat(form.tt) || 0,
        advance: parseFloat(form.advance) || 0,
      };
      
      if (isEditing) {
        await biltiesAPI.update(id, payload);
      } else {
        await biltiesAPI.create(payload);
      }
      navigate('/bilties');
    } catch (err) {
      setError(err.response?.data?.error || `Failed to ${isEditing ? 'update' : 'create'} bilty`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="page-header" style={{ maxWidth: 1000, margin: '0 auto 24px' }}>
        <h1 className="page-title">{isEditing ? `Edit Bilty #${form.biltyNumber}` : 'New Bilty Entry'}</h1>
        <p className="page-subtitle">{isEditing ? 'Update bilty details below' : 'Create a new bilty — rent & labor auto-calculate'}</p>
      </div>

      <form onSubmit={handleSubmit} className="card" style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Bilty Number</label>
            <input className="form-input" name="biltyNumber" value={form.biltyNumber} onChange={handleChange} placeholder="e.g. B-001" required />
          </div>
          <div className="form-group">
            <label className="form-label">Date</label>
            <input className="form-input" type="date" name="biltyDate" value={form.biltyDate} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">City</label>
            <select className="form-select" name="cityId" value={form.cityId} onChange={handleChange} required>
              <option value="">Select city...</option>
              {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Party</label>
            <select className="form-select" name="partyId" value={form.partyId} onChange={handleChange} required>
              <option value="">Select party...</option>
              {parties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Item</label>
            <select className="form-select" name="itemId" value={form.itemId} onChange={handleChange} required>
              <option value="">Select item...</option>
              {items.map(i => <option key={i.id} value={i.id}>{i.name} ({i.chargeBy})</option>)}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Quantity</label>
            <input className="form-input" type="number" min="0" step="0.01" name="quantity" value={form.quantity} onChange={handleChange} placeholder="0" disabled={selectedItem?.chargeBy === 'WEIGHT'} />
          </div>
          <div className="form-group">
            <label className="form-label">Weight {selectedItem?.chargeBy === 'WEIGHT' && <span style={{color: 'var(--accent-light)'}}>(used for calc)</span>}</label>
            <input className="form-input" type="number" min="0" step="0.01" name="weight" value={form.weight} onChange={handleChange} placeholder="0" disabled={selectedItem?.chargeBy === 'QTY'} />
          </div>
        </div>

        {rate.rentRate > 0 && (
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '4px 0 12px', padding: '8px 12px', background: 'rgba(48,43,99,.1)', borderRadius: 8 }}>
            Rate: ₨ {rate.rentRate}/unit rent, ₨ {rate.laborRate}/unit labor
            {rate.source === 'party' ? ' (Party-specific)' : ' (General)'}
          </div>
        )}

        <div className="calc-display">
          <div className="calc-item"><div className="calc-label">Rent</div><div className="calc-value">₨ {calcRent.toLocaleString()}</div></div>
          <div className="calc-item"><div className="calc-label">Labor</div><div className="calc-value">₨ {calcLabor.toLocaleString()}</div></div>
          <div className="calc-item" style={{ flex: 1.5, background: 'rgba(56,189,248,0.1)' }}>
            <div className="calc-label">Net Amount</div>
            <div className="calc-value" style={{ fontSize: 22, color: 'var(--success)' }}>₨ {netAmount.toLocaleString()}</div>
          </div>
        </div>

        <div className="form-row" style={{ marginTop: 16 }}>
          <div className="form-group">
            <label className="form-label">Bilty Charges (manual)</label>
            <input className="form-input" type="number" min="0" step="0.01" name="biltyCharges" value={form.biltyCharges} onChange={handleChange} placeholder="0" />
          </div>
          <div className="form-group">
            <label className="form-label">TT (manual)</label>
            <input className="form-input" type="number" min="0" step="0.01" name="tt" value={form.tt} onChange={handleChange} placeholder="0" />
          </div>
          <div className="form-group">
            <label className="form-label">Advance (manual)</label>
            <input className="form-input" type="number" min="0" step="0.01" name="advance" value={form.advance} onChange={handleChange} placeholder="0" />
          </div>
        </div>

        {error && <div className="error-msg" style={{ margin: '12px 0' }}>{error}</div>}

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={saving} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {saving ? 'Saving...' : isEditing ? <><Save size={18} /> Update Bilty</> : <><CheckCircle size={18} /> Create Bilty</>}
          </button>
          <button type="button" className="btn-secondary" onClick={() => navigate('/bilties')}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
