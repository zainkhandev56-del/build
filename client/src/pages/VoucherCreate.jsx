import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { vouchersAPI, biltiesAPI, citiesAPI, itemsAPI, partiesAPI, ratesAPI } from '../services/api';
import { Plus, ArrowRight, Edit, DollarSign, Gift } from 'lucide-react';
import toast from 'react-hot-toast';

export default function VoucherCreate() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const existingVoucherId = searchParams.get('voucherId');
  const [step, setStep] = useState(existingVoucherId ? 2 : 1);
  const [session, setSession] = useState(null);

  // Step 1 State
  const [cities, setCities] = useState([]);
  const [formVoucher, setFormVoucher] = useState({
    voucherDate: new Date().toISOString().split('T')[0],
    vehicleNumber: '', driverName: '', cityId: '',
  });

  // Step 2 State
  const [items, setItems] = useState([]);
  const [parties, setParties] = useState([]);
  const [biltyForm, setBiltyForm] = useState({
    biltyNumber: '', partyName: '', senderName: '', itemName: '', subCity: '',
    quantity: '',
    rent: '', labor: '', biltyCharges: '', tt: '', advance: '', commission: '',
  });
  const [sessionBilties, setSessionBilties] = useState([]);
  const [selectedItemObj, setSelectedItemObj] = useState(null);
  const [editingBiltyId, setEditingBiltyId] = useState(null);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      citiesAPI.list({ paginate: false }),
      itemsAPI.list({ paginate: false }),
      partiesAPI.list({ paginate: false })
    ]).then(([c, i, p]) => {
      setCities((c.data?.data || []).filter(x => x.isActive !== false));
      setItems((i.data?.data || []).filter(x => x.isActive !== false));
      setParties(p.data?.data || []);
    }).catch(console.error);
  }, []);

  // Load existing voucher if voucherId provided (for "Add More Bilties")
  useEffect(() => {
    if (!existingVoucherId) return;
    vouchersAPI.get(existingVoucherId).then(res => {
      setSession(res.data);
      setSessionBilties(res.data.bilties || []);
      setFormVoucher({
        voucherDate: res.data.voucherDate ? new Date(res.data.voucherDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        vehicleNumber: res.data.vehicleNumber || '',
        driverName: res.data.driverName || '',
        cityId: String(res.data.cityId),
      });
      setStep(2);
    }).catch(() => {
      toast.error('Failed to load voucher');
      navigate('/vouchers');
    });
  }, [existingVoucherId]);

  // Step 1: Start voucher session
  async function handleStartSession(e) {
    e.preventDefault();
    setError('');
    if (!formVoucher.cityId) return toast.error('Please select a City first');
    if (!formVoucher.vehicleNumber.trim()) return toast.error('Please enter Vehicle Number');
    if (!formVoucher.voucherDate) return toast.error('Please select a Date');
    setSaving(true);
    try {
      const res = await vouchersAPI.create({
        voucherDate: formVoucher.voucherDate,
        vehicleNumber: formVoucher.vehicleNumber.trim(),
        driverName: formVoucher.driverName?.trim() || '',
        cityId: parseInt(formVoucher.cityId),
      });
      setSession(res.data);
      setStep(2);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to start session');
    } finally { setSaving(false); }
  }

  // Auto-lookup rate when item/party/quantity changes
  useEffect(() => {
    if (step !== 2 || !session?.cityId) return;

    // Find item by name
    const matchItem = items.find(i => i.name.toLowerCase() === biltyForm.itemName.trim().toLowerCase());
    setSelectedItemObj(matchItem || null);

    if (!matchItem) return;

    // Determine which party to use for rate lookup
    // If sender name matches a known party, use sender's rates
    let lookupPartyId = null;
    const senderName = biltyForm.senderName?.trim();
    if (senderName) {
      const senderParty = parties.find(p => p.name.toLowerCase() === senderName.toLowerCase() && p.cityId === session.cityId);
      if (senderParty) lookupPartyId = senderParty.id;
    }
    if (!lookupPartyId) {
      const matchParty = parties.find(p => p.name.toLowerCase() === biltyForm.partyName.trim().toLowerCase() && p.cityId === session.cityId);
      if (matchParty) lookupPartyId = matchParty.id;
    }

    ratesAPI.lookup(session.cityId, matchItem.id, lookupPartyId)
      .then(res => {
        const qty = parseInt(biltyForm.quantity) || 0;
        const rentRate = parseInt(res.data.rentRate || 0);
        const laborRate = parseInt(res.data.laborRate || 0);

        // Weight-based: weight / 40 * rate. Quantity-based: qty * rate
        let calcRent, calcLabor;
        if (matchItem.chargeBy === 'WEIGHT') {
          calcRent = Math.round((qty / 40) * rentRate);
          calcLabor = Math.round((qty / 40) * laborRate);
        } else {
          calcRent = qty * rentRate;
          calcLabor = qty * laborRate;
        }

        setBiltyForm(prev => ({
          ...prev,
          rent: calcRent,
          labor: calcLabor,
        }));
      })
      .catch(() => {});
  }, [biltyForm.itemName, biltyForm.partyName, biltyForm.senderName, biltyForm.quantity, session?.cityId, items, parties, step]);

  // Calculate bilty net amount in real-time
  const biltyNetAmount = useMemo(() => {
    return (parseInt(biltyForm.rent) || 0) + (parseInt(biltyForm.labor) || 0) +
           (parseInt(biltyForm.biltyCharges) || 0) + (parseInt(biltyForm.tt) || 0) +
           (parseInt(biltyForm.advance) || 0);
    // Commission excluded from net per client requirement
  }, [biltyForm.rent, biltyForm.labor, biltyForm.biltyCharges, biltyForm.tt, biltyForm.advance]);

  // Add bilty to session
  async function handleAddBilty(e) {
    e.preventDefault();
    setError('');

    // Validate required fields with toast messages
    if (!biltyForm.biltyNumber.trim()) return toast.error('Please enter Bilty Number');
    if (!biltyForm.partyName.trim()) return toast.error('Please enter Party Name');
    if (!biltyForm.itemName.trim()) return toast.error('Please select an Item');
    if (!biltyForm.quantity || parseInt(biltyForm.quantity) <= 0) return toast.error('Please enter Quantity / Weight');

    setSaving(true);
    try {
      // Resolve party (find or create)
      const typedPartyName = biltyForm.partyName.trim();

      let partyRes = await partiesAPI.create({ name: typedPartyName, cityId: session.cityId });
      const finalPartyId = partyRes.data.id;
      if (!parties.find(p => p.id === finalPartyId)) setParties(prev => [...prev, partyRes.data]);

      // Resolve item (find or create)
      const typedItemName = biltyForm.itemName.trim();
      let matchItem = items.find(i => i.name.toLowerCase() === typedItemName.toLowerCase());
      if (!matchItem) {
        const newItemRes = await itemsAPI.create({ name: typedItemName, chargeBy: 'QTY' });
        matchItem = newItemRes.data;
        setItems(prev => [...prev, matchItem]);
      }

      const biltyData = {
        biltyNumber: biltyForm.biltyNumber,
        partyId: finalPartyId,
        itemId: matchItem.id,
        subCity: biltyForm.subCity || null,
        senderName: biltyForm.senderName?.trim() || null,
        quantity: parseInt(biltyForm.quantity) || 0,
        rent: parseInt(biltyForm.rent) || 0,
        labor: parseInt(biltyForm.labor) || 0,
        biltyCharges: parseInt(biltyForm.biltyCharges) || 0,
        tt: parseInt(biltyForm.tt) || 0,
        advance: parseInt(biltyForm.advance) || 0,
        commission: parseInt(biltyForm.commission) || 0,
      };

      if (editingBiltyId) {
        await biltiesAPI.update(editingBiltyId, biltyData);
        toast.success('Bilty updated!');
        setEditingBiltyId(null);
      } else {
        await biltiesAPI.create({
          ...biltyData,
          biltyDate: formVoucher.voucherDate,
          cityId: session.cityId,
          voucherId: session.id,
        });
        toast.success('Bilty added!');
      }

      // Reload session
      const vs = await vouchersAPI.get(session.id);
      setSessionBilties(vs.data.bilties || []);
      setSession(vs.data);

      // Reset form
      setBiltyForm({ biltyNumber: '', partyName: '', senderName: '', itemName: '', subCity: '', quantity: '', rent: '', labor: '', biltyCharges: '', tt: '', advance: '', commission: '' });
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Failed');
    } finally { setSaving(false); }
  }

  function handleEditBilty(b) {
    setEditingBiltyId(b.id);
    setBiltyForm({
      biltyNumber: b.biltyNumber,
      partyName: b.party?.name || '',
      senderName: b.senderName || '',
      itemName: b.item?.name || '',
      subCity: b.subCity || '',
      quantity: b.quantity || '',
      rent: b.rent || '',
      labor: b.labor || '',
      biltyCharges: b.biltyCharges || '',
      tt: b.tt || '',
      advance: b.advance || '',
      commission: b.commission || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleMarkPaid(biltyId) {
    try {
      await biltiesAPI.markPaid(biltyId);
      toast.success('Bilty paid status toggled');
      const vs = await vouchersAPI.get(session.id);
      setSessionBilties(vs.data.bilties || []);
      setSession(vs.data);
    } catch { toast.error('Failed'); }
  }

  async function handleMarkFree(biltyId) {
    try {
      await biltiesAPI.markFree(biltyId);
      toast.success('Bilty marked as free');
      const vs = await vouchersAPI.get(session.id);
      setSessionBilties(vs.data.bilties || []);
      setSession(vs.data);
    } catch { toast.error('Failed'); }
  }

  function handleFreeBiltyForm() {
    setBiltyForm(f => ({ ...f, rent: '0', labor: '0', biltyCharges: '0', tt: '0', advance: '0', commission: '0' }));
  }

  const qtyLabel = selectedItemObj?.chargeBy === 'WEIGHT' ? 'Weight (kg)' : selectedItemObj?.chargeBy === 'QTY' ? 'Quantity' : 'Qty / Weight';

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      <div className="page-header">
        <h1 className="page-title">Generate Voucher</h1>
        <p className="page-subtitle">
          {step === 1 ? 'Step 1: Voucher Details' : `Step 2: Add Bilties — ${session?.city?.name || ''} — ${session?.vehicleNumber || ''}`}
        </p>
      </div>

      {error && <div className="error-msg" style={{ margin: '12px 0' }}>{error}</div>}

      {step === 1 && (
        <form onSubmit={handleStartSession} className="card" style={{ maxWidth: 700 }}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">City</label>
              <select className="form-select" value={formVoucher.cityId} onChange={e => setFormVoucher({ ...formVoucher, cityId: e.target.value })} required>
                <option value="">Select city...</option>
                {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Vehicle Number</label>
              <input className="form-input" value={formVoucher.vehicleNumber} onChange={e => setFormVoucher({ ...formVoucher, vehicleNumber: e.target.value })} placeholder="e.g. ABC-1234" required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Driver Name</label>
              <input className="form-input" value={formVoucher.driverName} onChange={e => setFormVoucher({ ...formVoucher, driverName: e.target.value })} placeholder="Driver name" />
            </div>
            <div className="form-group">
              <label className="form-label">Date (auto)</label>
              <input className="form-input" type="date" value={formVoucher.voucherDate} onChange={e => setFormVoucher({ ...formVoucher, voucherDate: e.target.value })} required />
            </div>
          </div>
          <div className="form-actions" style={{ marginTop: 24 }}>
            <button type="submit" className="btn-primary" disabled={saving || !formVoucher.vehicleNumber || !formVoucher.cityId} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              Start Session <ArrowRight size={16}/>
            </button>
            <button type="button" className="btn-secondary" onClick={() => navigate('/vouchers')}>Cancel</button>
          </div>
        </form>
      )}

      {step === 2 && session && (
        <>
          {/* Bilty Entry Form */}
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, borderBottom: '1px solid var(--border)', paddingBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <h3 style={{ fontSize: 15, margin: 0 }}>{editingBiltyId ? 'Edit Bilty' : 'Add Bilty'}</h3>
                <button type="button" className="btn-secondary btn-sm" onClick={handleFreeBiltyForm} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Gift size={12} /> Free Bilty
                </button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {/* Real-time net amount */}
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--primary)' }}>
                  Net: ₨ {biltyNetAmount.toLocaleString()}
                </div>
                {editingBiltyId && (
                  <button className="btn-secondary btn-sm" onClick={() => { setEditingBiltyId(null); setBiltyForm({ biltyNumber: '', partyName: '', senderName: '', itemName: '', subCity: '', quantity: '', rent: '', labor: '', biltyCharges: '', tt: '', advance: '', commission: '' }); }}>Cancel Edit</button>
                )}
              </div>
            </div>

            <form onSubmit={handleAddBilty} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Bilty #</label>
                  <input className="form-input" value={biltyForm.biltyNumber} onChange={e => setBiltyForm(f => ({...f, biltyNumber: e.target.value}))} required />
                </div>
                <div className="form-group" style={{ flex: 1.5 }}>
                  <label className="form-label">Party Name</label>
                  <input className="form-input" list="party-opts" value={biltyForm.partyName} onChange={e => setBiltyForm(f => ({...f, partyName: e.target.value}))} placeholder="Type to search or create new..." required />
                  <datalist id="party-opts">
                    {parties.filter(p => p.cityId === session.cityId).map(p => <option key={p.id} value={p.name} />)}
                  </datalist>
                </div>
                <div className="form-group" style={{ flex: 1.5 }}>
                  <label className="form-label">Sender Name</label>
                  <input className="form-input" list="sender-opts" value={biltyForm.senderName} onChange={e => setBiltyForm(f => ({...f, senderName: e.target.value}))} placeholder="Sender (optional)..." />
                  <datalist id="sender-opts">
                    {parties.filter(p => p.cityId === session.cityId).map(p => <option key={p.id} value={p.name} />)}
                  </datalist>
                </div>
                <div className="form-group" style={{ flex: 1.5 }}>
                  <label className="form-label">Item</label>
                  <input className="form-input" list="item-opts" value={biltyForm.itemName} onChange={e => setBiltyForm(f => ({...f, itemName: e.target.value}))} placeholder="Type to search or create..." required />
                  <datalist id="item-opts">
                    {items.map(i => <option key={i.id} value={i.name} />)}
                  </datalist>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">{qtyLabel}</label>
                  <input className="form-input" type="number" min="0" value={biltyForm.quantity} onChange={e => setBiltyForm(f => ({...f, quantity: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Rent</label>
                  <input className="form-input" type="number" min="0" value={biltyForm.rent} onChange={e => setBiltyForm(f => ({...f, rent: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Labor</label>
                  <input className="form-input" type="number" min="0" value={biltyForm.labor} onChange={e => setBiltyForm(f => ({...f, labor: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Sub-City</label>
                  <input className="form-input" value={biltyForm.subCity} onChange={e => setBiltyForm(f => ({...f, subCity: e.target.value}))} placeholder="e.g. 128 GB" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group"><label className="form-label">Bilty Charges</label><input className="form-input" type="number" min="0" value={biltyForm.biltyCharges} onChange={e => setBiltyForm(f => ({...f, biltyCharges: e.target.value}))} /></div>
                <div className="form-group"><label className="form-label">TT</label><input className="form-input" type="number" min="0" value={biltyForm.tt} onChange={e => setBiltyForm(f => ({...f, tt: e.target.value}))} /></div>
                <div className="form-group"><label className="form-label">Commission</label><input className="form-input" type="number" min="0" value={biltyForm.commission} onChange={e => setBiltyForm(f => ({...f, commission: e.target.value}))} /></div>
                <div className="form-group"><label className="form-label">Advance (+)</label><input className="form-input" type="number" min="0" value={biltyForm.advance} onChange={e => setBiltyForm(f => ({...f, advance: e.target.value}))} /></div>
                <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
                  <button type="submit" className="btn-primary" disabled={saving} style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: 6 }}>
                    {editingBiltyId ? 'Update' : <><Plus size={16} /> Add</>}
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Session Bilties */}
          <div className="card" style={{ marginBottom: 16 }}>
            <h3 style={{ fontSize: 15, marginBottom: 12 }}>Bilties ({sessionBilties.length})</h3>
            {sessionBilties.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 20, color: 'var(--text-muted)' }}>No bilties added yet.</div>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Bilty #</th><th>Party</th><th>Item</th><th>Sub-City</th><th>Qty</th>
                      <th>Rent</th><th>Labor</th><th>Comm.</th><th>Adv.</th><th>Net</th><th style={{ width: 90 }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {sessionBilties.map(b => {
                      const bNet = (b.rent || 0) + (b.labor || 0) + (b.biltyCharges || 0) + (b.tt || 0) + (b.advance || 0);
                      return (
                        <tr key={b.id} style={{ background: editingBiltyId === b.id ? 'rgba(99,102,241,0.05)' : undefined, opacity: b.isFree ? 0.5 : 1 }}>
                          <td style={{ fontWeight: 500 }}>
                            {b.biltyNumber}
                            {b.isPaid && <DollarSign size={11} color="#22c55e" style={{ marginLeft: 3 }} />}
                            {b.isFree && <Gift size={11} color="#f59e0b" style={{ marginLeft: 3 }} />}
                          </td>
                          <td>{b.party?.name}</td>
                          <td>{b.item?.name}</td>
                          <td>{b.subCity || '—'}</td>
                          <td>{b.quantity}</td>
                          <td>₨{(b.rent || 0).toLocaleString()}</td>
                          <td>₨{(b.labor || 0).toLocaleString()}</td>
                          <td>₨{(b.commission || 0).toLocaleString()}</td>
                          <td style={{ color: 'var(--success)' }}>+₨{(b.advance || 0).toLocaleString()}</td>
                          <td style={{ fontWeight: 600 }}>₨{bNet.toLocaleString()}</td>
                          <td>
                            <div style={{ display: 'flex', gap: 2 }}>
                              <button className="btn-secondary btn-sm" onClick={() => handleEditBilty(b)} style={{ padding: '2px 6px' }}>
                                <Edit size={13} />
                              </button>
                              <button className="btn-secondary btn-sm" onClick={() => handleMarkPaid(b.id)} style={{ padding: '2px 6px' }} title={b.isPaid ? 'Unmark Paid' : 'Mark Paid'}>
                                <DollarSign size={13} color={b.isPaid ? '#22c55e' : 'var(--text-muted)'} />
                              </button>
                              {!b.isFree && (
                                <button className="btn-secondary btn-sm" onClick={() => handleMarkFree(b.id)} style={{ padding: '2px 6px' }} title="Free Bilty">
                                  <Gift size={13} color="var(--text-muted)" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="form-actions">
            <button className="btn-primary" onClick={() => navigate(`/voucher/${session.id}`)} disabled={sessionBilties.length === 0} style={{ padding: '12px 24px', fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              See Voucher <ArrowRight size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
