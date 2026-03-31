import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { vouchersAPI, biltiesAPI, citiesAPI, vehiclesAPI } from '../services/api';
import { CheckCircle } from 'lucide-react';

export default function VoucherCreate() {
  const navigate = useNavigate();
  const [cities, setCities] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [unassignedBilties, setUnassignedBilties] = useState([]);
  const [selectedBilties, setSelectedBilties] = useState([]);
  const [form, setForm] = useState({
    voucherDate: new Date().toISOString().split('T')[0],
    vehicleId: '', cityId: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([citiesAPI.list({ paginate: false }), vehiclesAPI.list({ paginate: false })])
      .then(([c, v]) => { 
        setCities(c.data.data ? c.data.data.filter(x => x.isActive !== false) : []); 
        setVehicles(v.data.data ? v.data.data.filter(x => x.isActive !== false) : []); 
      })
      .catch(console.error);
  }, []);

  // Load unassigned bilties when city changes
  useEffect(() => {
    if (form.cityId) {
      biltiesAPI.list({ unassigned: 'true', cityId: form.cityId })
        .then(res => {
          const d = res.data?.data || res.data;
          setUnassignedBilties(Array.isArray(d) ? d : []);
        })
        .catch(() => setUnassignedBilties([]));
    } else {
      setUnassignedBilties([]);
    }
  }, [form.cityId]);

  function toggleBilty(id) {
    setSelectedBilties(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  }

  const totals = unassignedBilties
    .filter(b => selectedBilties.includes(b.id))
    .reduce((acc, b) => ({
      rent: acc.rent + parseFloat(b.rent || 0),
      labor: acc.labor + parseFloat(b.labor || 0),
      biltyCharges: acc.biltyCharges + parseFloat(b.biltyCharges || 0),
      tt: acc.tt + parseFloat(b.tt || 0),
      advance: acc.advance + parseFloat(b.advance || 0),
    }), { rent: 0, labor: 0, biltyCharges: 0, tt: 0, advance: 0 });

  totals.grand = totals.rent + totals.labor + totals.biltyCharges + totals.tt + totals.advance;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (selectedBilties.length === 0) {
      setError('Select at least one bilty');
      return;
    }
    setSaving(true);
    try {
      const res = await vouchersAPI.create({
        voucherDate: form.voucherDate,
        vehicleId: parseInt(form.vehicleId),
        cityId: parseInt(form.cityId),
        biltyIds: selectedBilties,
      });
      navigate(`/voucher/${res.data.id}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create voucher');
    } finally {
      setSaving(false);
    }
  }

  const [step, setStep] = useState(1);

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      <div className="page-header">
        <h1 className="page-title">Create Voucher</h1>
        <p className="page-subtitle">
          {step === 1 ? 'Step 1: Select vehicle and city details' : 'Step 2: Assign unassigned bilties to this voucher'}
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div className="card" style={{ marginBottom: 16, maxWidth: 700 }}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Voucher Date</label>
                <input className="form-input" type="date" value={form.voucherDate} onChange={e => setForm({ ...form, voucherDate: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">Vehicle</label>
                <select className="form-select" value={form.vehicleId} onChange={e => setForm({ ...form, vehicleId: e.target.value })} required>
                  <option value="">Select vehicle...</option>
                  {vehicles.map(v => <option key={v.id} value={v.id}>{v.vehicleNumber} — {v.driverName}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">City</label>
                <select className="form-select" value={form.cityId} onChange={e => { setForm({ ...form, cityId: e.target.value }); setSelectedBilties([]); }} required>
                  <option value="">Select city...</option>
                  {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </div>
            <div className="form-actions" style={{ marginTop: 24 }}>
              <button 
                type="button" 
                className="btn-primary" 
                onClick={() => setStep(2)} 
                disabled={!form.voucherDate || !form.vehicleId || !form.cityId}
              >
                Next: Assign Bilties →
              </button>
              <button type="button" className="btn-secondary" onClick={() => navigate('/vouchers')}>Cancel</button>
            </div>
          </div>
        )}

        {step === 2 && form.cityId && (
          <>
            <div className="card" style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h3 style={{ fontSize: 16, margin: 0 }}>
                  Unassigned Bilties ({unassignedBilties.length})
                  {selectedBilties.length > 0 && <span style={{ color: 'var(--accent-light)', marginLeft: 8 }}>— {selectedBilties.length} selected</span>}
                </h3>
                <button type="button" className="btn-secondary" onClick={() => setStep(1)} style={{ padding: '6px 14px', fontSize: 13 }}>
                  ← Back to Details
                </button>
              </div>
              {unassignedBilties.length === 0 ? (
                <div className="empty-state" style={{ padding: 30 }}>No unassigned bilties for this city</div>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>✓</th><th>Bilty #</th><th>Date</th><th>Party</th><th>Item</th><th>Qty</th><th>Rent</th><th>Labor</th>
                      </tr>
                    </thead>
                    <tbody>
                      {unassignedBilties.map(b => (
                        <tr key={b.id} onClick={() => toggleBilty(b.id)} style={{ cursor: 'pointer', background: selectedBilties.includes(b.id) ? 'rgba(48,43,99,.15)' : undefined }}>
                          <td><input type="checkbox" checked={selectedBilties.includes(b.id)} readOnly /></td>
                          <td style={{ fontWeight: 500 }}>{b.biltyNumber}</td>
                          <td>{new Date(b.biltyDate).toLocaleDateString()}</td>
                          <td>{b.party?.name}</td>
                          <td>{b.item?.name}</td>
                          <td>{b.quantity}</td>
                          <td>₨ {parseFloat(b.rent).toLocaleString()}</td>
                          <td>₨ {parseFloat(b.labor).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {selectedBilties.length > 0 && (
              <div className="calc-display" style={{ marginBottom: 16 }}>
                <div className="calc-item"><div className="calc-label">Rent</div><div className="calc-value">₨ {totals.rent.toLocaleString()}</div></div>
                <div className="calc-item"><div className="calc-label">Labor</div><div className="calc-value">₨ {totals.labor.toLocaleString()}</div></div>
                <div className="calc-item"><div className="calc-label">Bilty Charges</div><div className="calc-value">₨ {totals.biltyCharges.toLocaleString()}</div></div>
                <div className="calc-item"><div className="calc-label">TT</div><div className="calc-value">₨ {totals.tt.toLocaleString()}</div></div>
                <div className="calc-item"><div className="calc-label">Advance</div><div className="calc-value">₨ {totals.advance.toLocaleString()}</div></div>
                <div className="calc-item"><div className="calc-label">Grand Total</div><div className="calc-value" style={{ fontSize: 22 }}>₨ {totals.grand.toLocaleString()}</div></div>
              </div>
            )}

            {error && <div className="error-msg" style={{ margin: '12px 0' }}>{error}</div>}

            <div className="form-actions">
              <button type="submit" className="btn-primary" disabled={saving || selectedBilties.length === 0} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {saving ? 'Creating...' : <><CheckCircle size={18} /> Create Voucher</>}
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
