import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { vouchersAPI, biltiesAPI, citiesAPI, itemsAPI, partiesAPI, ratesAPI } from '../services/api';
import { Plus, ArrowRight, Edit, Gift, Trash2, Wallet, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

export default function VoucherCreate() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const existingVoucherId = searchParams.get('voucherId');
  const [step, setStep] = useState(existingVoucherId ? 2 : 1);
  const [session, setSession] = useState(null);

  const [cities, setCities] = useState([]);
  const [formVoucher, setFormVoucher] = useState({
    voucherDate: new Date().toISOString().split('T')[0],
    vehicleNumber: '', driverName: '', cityId: '',
  });

  const [items, setItems] = useState([]);
  const [parties, setParties] = useState([]);
  const [biltyForm, setBiltyForm] = useState({
    biltyNumber: '', partyName: '', senderName: '', itemName: '', subItemId: '', subCity: '',
    quantity: '', weightQty: '', rent: '', labor: '', biltyCharges: '', tt: '', advance: '', commission: '',
    isPaid: false,
  });
  const [sessionBilties, setSessionBilties] = useState([]);
  const [selectedItemObj, setSelectedItemObj] = useState(null);
  const [editingBiltyId, setEditingBiltyId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [rateStatus, setRateStatus] = useState(null); // null, 'found', 'not-found', 'party-specific'

  // Sub-items for selected item
  const [availableSubItems, setAvailableSubItems] = useState([]);
  const [selectedSubItems, setSelectedSubItems] = useState([]); // [{subItemId, quantity}]
  const [subItemQtys, setSubItemQtys] = useState({}); // {[subItemId]: qty}
  const [subItemRates, setSubItemRates] = useState({}); // {[subItemId]: {rent, labor}}

  // Sort bilties
  const [sortBy, setSortBy] = useState('default');
  const [subCityOrder, setSubCityOrder] = useState([]); // custom ordered sub-city names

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
    }).catch(() => { toast.error('Failed to load voucher'); navigate('/vouchers'); });
  }, [existingVoucherId]);

  // Load sub-items when item changes
  useEffect(() => {
    if (!selectedItemObj || !(selectedItemObj.subItems || []).filter(s => s.isActive).length) {
      setAvailableSubItems([]);
      setSelectedSubItems([]);
      return;
    }
    const active = selectedItemObj.subItems.filter(s => s.isActive);
    setAvailableSubItems(active);
    setSubItemQtys({});
    setSubItemRates({});
  }, [selectedItemObj]);

  async function handleStartSession(e) {
    e.preventDefault();
    if (!formVoucher.cityId) return toast.error('Please select a City first');
    if (!formVoucher.vehicleNumber.trim()) return toast.error('Please enter Vehicle Number');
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
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
    finally { setSaving(false); }
  }

  // Rate lookup — supports sub-items, auto-fills biltyCharges/TT
  useEffect(() => {
    if (step !== 2 || !session?.cityId) return;
    const matchItem = items.find(i => i.name.toLowerCase() === biltyForm.itemName.trim().toLowerCase());
    setSelectedItemObj(matchItem || null);
    if (!matchItem) { setRateStatus(null); return; }
    // When multi sub-items are active, a separate useEffect handles rate calculation
    if ((matchItem.subItems || []).filter(s => s.isActive).length > 0) return;

    // Find party for rate lookup
    let lookupPartyId = null;
    const senderName = biltyForm.senderName?.trim();
    if (senderName) {
      const sp = parties.find(p => p.name.toLowerCase() === senderName.toLowerCase() && p.cityId === session.cityId && p.partyType === 'SENDER');
      if (sp && sp.itemId === matchItem.id && sp.rent > 0) lookupPartyId = sp.id;
    }
    if (!lookupPartyId) {
      const rp = parties.find(p => p.name.toLowerCase() === biltyForm.partyName.trim().toLowerCase() && p.cityId === session.cityId);
      if (rp && (rp.itemId === matchItem.id || !rp.itemId) && rp.rent > 0) lookupPartyId = rp.id;
    }

    // Include subItemId in lookup for sub-item specific rates
    const lookupParams = { cityId: session.cityId, itemId: matchItem.id };
    if (lookupPartyId) lookupParams.partyId = lookupPartyId;
    if (biltyForm.subItemId) lookupParams.subItemId = biltyForm.subItemId;

    ratesAPI.lookup(lookupParams.cityId, lookupParams.itemId, lookupParams.partyId, lookupParams.subItemId)
      .then(res => {
        const qty = parseInt(biltyForm.quantity) || 0;
        const rentRate = parseInt(res.data.rentRate || 0);
        const laborRate = parseInt(res.data.laborRate || 0);
        const source = res.data.source || 'none';

        // Set rate status for user feedback
        if (source === 'none' || (rentRate === 0 && laborRate === 0)) {
          setRateStatus('not-found');
        } else if (source === 'party' || source === 'party-subitem') {
          setRateStatus('party-specific');
        } else {
          setRateStatus('found');
        }

        let calcRent, calcLabor;
        if (matchItem.chargeBy === 'WEIGHT') {
          calcRent = Math.round(((qty / 40) * rentRate) / 10) * 10;
          calcLabor = Math.round(((qty / 40) * laborRate) / 10) * 10;
        } else {
          calcRent = Math.round((qty * rentRate) / 10) * 10;
          calcLabor = Math.round((qty * laborRate) / 10) * 10;
        }
        const updates = { rent: calcRent, labor: calcLabor };
        if (res.data.biltyCharges > 0) updates.biltyCharges = res.data.biltyCharges;
        if (res.data.tt > 0) updates.tt = res.data.tt;
        setBiltyForm(prev => ({ ...prev, ...updates }));
      }).catch(() => { setRateStatus('not-found'); });
  }, [biltyForm.itemName, biltyForm.partyName, biltyForm.senderName, biltyForm.subItemId, biltyForm.quantity, session?.cityId, items, parties, step]);

  // Multi sub-item rate calculation — lookups for each sub-item with qty > 0
  useEffect(() => {
    if (step !== 2 || !session?.cityId || availableSubItems.length === 0) return;
    const matchItem = items.find(i => i.name.toLowerCase() === biltyForm.itemName.trim().toLowerCase());
    if (!matchItem) return;

    // Find the right party ID per sub-item (each sub-item has its own party record)
    const partyName = biltyForm.senderName?.trim() || biltyForm.partyName.trim();
    const partyType = biltyForm.senderName?.trim() ? 'SENDER' : 'RECEIVER';

    function findPartyForSubItem(subItemId) {
      const name = partyName.toLowerCase();
      // First: exact match with this sub-item
      const exact = parties.find(p => p.name.toLowerCase() === name && p.cityId === session.cityId && p.itemId === matchItem.id && p.subItemId === subItemId && p.partyType === partyType);
      if (exact && (exact.rent > 0 || exact.labor > 0)) return exact.id;
      // Fallback: party with this item but no sub-item
      const main = parties.find(p => p.name.toLowerCase() === name && p.cityId === session.cityId && p.itemId === matchItem.id && !p.subItemId);
      if (main && (main.rent > 0 || main.labor > 0)) return main.id;
      // Fallback: any party with this name + item
      const any = parties.find(p => p.name.toLowerCase() === name && p.cityId === session.cityId && p.itemId === matchItem.id);
      if (any) return any.id;
      return null;
    }

    // Collect sub-items with qty > 0
    const activeEntries = availableSubItems
      .filter(s => (parseInt(subItemQtys[s.id]) || 0) > 0)
      .map(s => ({ subItemId: s.id, qty: parseInt(subItemQtys[s.id]) }));

    if (activeEntries.length === 0) {
      const totalQty = 0;
      setBiltyForm(prev => ({ ...prev, quantity: totalQty, rent: 0, labor: 0 }));
      setSubItemRates({});
      return;
    }

    // Lookup rates for each sub-item with its own party ID
    Promise.all(
      activeEntries.map(entry => {
        const pid = findPartyForSubItem(entry.subItemId);
        return ratesAPI.lookup(session.cityId, matchItem.id, pid, entry.subItemId)
          .then(res => ({ subItemId: entry.subItemId, qty: entry.qty, rentRate: parseInt(res.data.rentRate || 0), laborRate: parseInt(res.data.laborRate || 0), biltyCharges: res.data.biltyCharges, tt: res.data.tt }))
          .catch(() => ({ subItemId: entry.subItemId, qty: entry.qty, rentRate: 0, laborRate: 0 }));
      })
    ).then(results => {
      let totalRent = 0, totalLabor = 0, totalQty = 0;
      const newRates = {};
      results.forEach(r => {
        const rent = Math.round((r.qty * r.rentRate) / 10) * 10;
        const labor = Math.round((r.qty * r.laborRate) / 10) * 10;
        totalRent += rent;
        totalLabor += labor;
        totalQty += r.qty;
        newRates[r.subItemId] = { rent, labor, rentRate: r.rentRate, laborRate: r.laborRate };
      });
      setSubItemRates(newRates);
      const updates = { quantity: totalQty, rent: Math.round(totalRent / 10) * 10, labor: Math.round(totalLabor / 10) * 10 };
      // Auto-fill biltyCharges/TT from first result that has them
      const firstWithCharges = results.find(r => r.biltyCharges > 0);
      const firstWithTT = results.find(r => r.tt > 0);
      if (firstWithCharges) updates.biltyCharges = firstWithCharges.biltyCharges;
      if (firstWithTT) updates.tt = firstWithTT.tt;
      setBiltyForm(prev => ({ ...prev, ...updates }));
    });
  }, [subItemQtys, availableSubItems, session?.cityId, biltyForm.itemName, biltyForm.partyName, biltyForm.senderName, items, parties, step]);

  const biltyNetAmount = useMemo(() => {
    return Math.round((parseInt(biltyForm.rent) || 0) + (parseInt(biltyForm.labor) || 0) +
           (parseInt(biltyForm.biltyCharges) || 0) + (parseInt(biltyForm.tt) || 0) +
           (parseInt(biltyForm.advance) || 0));
  }, [biltyForm.rent, biltyForm.labor, biltyForm.biltyCharges, biltyForm.tt, biltyForm.advance]);

  async function handleAddBilty(e) {
    e.preventDefault();
    if (!biltyForm.biltyNumber.trim()) return toast.error('Please enter Bilty Number');
    if (!biltyForm.partyName.trim()) return toast.error('Please enter Party Name');
    if (!biltyForm.itemName.trim()) return toast.error('Please select an Item');
    if (!biltyForm.quantity || parseInt(biltyForm.quantity) <= 0) return toast.error('Please enter Quantity / Weight');
    if (!biltyForm.biltyCharges && biltyForm.biltyCharges !== 0 && biltyForm.biltyCharges !== '0') return toast.error('Bilty Charges is required');

    setSaving(true);
    try {
      // Resolve item first (need itemId for party creation)
      const typedItemName = biltyForm.itemName.trim();
      let matchItem = items.find(i => i.name.toLowerCase() === typedItemName.toLowerCase());
      if (!matchItem) {
        const newItemRes = await itemsAPI.create({ name: typedItemName, chargeBy: 'QTY' });
        matchItem = newItemRes.data;
        setItems(prev => [...prev, matchItem]);
      }

      // Create RECEIVER party
      const typedPartyName = biltyForm.partyName.trim();
      let partyRes = await partiesAPI.create({ name: typedPartyName, cityId: session.cityId, itemId: matchItem.id, partyType: 'RECEIVER' });
      const finalPartyId = partyRes.data.id;
      if (!parties.find(p => p.id === finalPartyId)) setParties(prev => [...prev, partyRes.data]);

      // Create SENDER party if sender name provided
      const senderName = biltyForm.senderName?.trim() || null;
      if (senderName) {
        const senderRes = await partiesAPI.create({ name: senderName, cityId: session.cityId, itemId: matchItem.id, partyType: 'SENDER' });
        if (!parties.find(p => p.id === senderRes.data.id)) setParties(prev => [...prev, senderRes.data]);
      }

      const biltyData = {
        biltyNumber: biltyForm.biltyNumber,
        partyId: finalPartyId,
        itemId: matchItem.id,
        subCity: biltyForm.subCity || null,
        senderName: senderName,
        quantity: parseInt(biltyForm.quantity) || 0,
        weightQty: parseInt(biltyForm.weightQty) || 0,
        rent: parseInt(biltyForm.rent) || 0,
        labor: parseInt(biltyForm.labor) || 0,
        biltyCharges: parseInt(biltyForm.biltyCharges) || 0,
        tt: parseInt(biltyForm.tt) || 0,
        advance: parseInt(biltyForm.advance) || 0,
        commission: parseInt(biltyForm.commission) || 0,
        isPaid: biltyForm.isPaid,
      };

      if (editingBiltyId) {
        await biltiesAPI.update(editingBiltyId, biltyData);
        toast.success('Bilty updated!');
        setEditingBiltyId(null);
      } else {
        await biltiesAPI.create({ ...biltyData, biltyDate: formVoucher.voucherDate, cityId: session.cityId, voucherId: session.id });
        toast.success('Bilty added!');
      }

      const vs = await vouchersAPI.get(session.id);
      setSessionBilties(vs.data.bilties || []);
      setSession(vs.data);
      resetBiltyForm();
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Failed');
    } finally { setSaving(false); }
  }

  function resetBiltyForm() {
    setBiltyForm({ biltyNumber: '', partyName: '', senderName: '', itemName: '', subItemId: '', subCity: '', quantity: '', weightQty: '', rent: '', labor: '', biltyCharges: '', tt: '', advance: '', commission: '', isPaid: false });
    setSelectedSubItems([]);
    setSubItemQtys({});
    setSubItemRates({});
  }

  function handleEditBilty(b) {
    setEditingBiltyId(b.id);
    setBiltyForm({
      biltyNumber: b.biltyNumber, partyName: b.party?.name || '', senderName: b.senderName || '',
      itemName: b.item?.name || '', subItemId: b.subItemId || '', subCity: b.subCity || '', quantity: b.quantity || '',
      weightQty: b.weightQty || '', rent: b.rent || '', labor: b.labor || '', biltyCharges: b.biltyCharges || '',
      tt: b.tt || '', advance: b.advance || '', commission: b.commission || '', isPaid: b.isPaid || false,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleDeleteBilty(biltyId) {
    if (!window.confirm('Delete this bilty?')) return;
    try {
      await biltiesAPI.cancel(biltyId, 'Deleted by operator');
      toast.success('Bilty deleted');
      const vs = await vouchersAPI.get(session.id);
      setSessionBilties(vs.data.bilties || []);
      setSession(vs.data);
    } catch { toast.error('Failed to delete'); }
  }

  function handleFreeBiltyForm() {
    setBiltyForm(f => ({ ...f, rent: '0', labor: '0', biltyCharges: '0', tt: '0', advance: '0', commission: '0' }));
  }

  function handlePaidBiltyForm() {
    setBiltyForm(f => ({ ...f, isPaid: !f.isPaid }));
  }

  // Filter sender/receiver in datalists — filter by selected item if available
  const senderParties = useMemo(() => {
    let list = parties.filter(p => p.cityId === session?.cityId && p.partyType === 'SENDER');
    if (selectedItemObj) list = list.filter(p => p.itemId === selectedItemObj.id || !p.itemId);
    // Deduplicate by name
    const seen = new Set();
    return list.filter(p => { if (seen.has(p.name.toLowerCase())) return false; seen.add(p.name.toLowerCase()); return true; });
  }, [parties, session?.cityId, selectedItemObj]);
  const receiverParties = useMemo(() => {
    let list = parties.filter(p => p.cityId === session?.cityId && p.partyType === 'RECEIVER');
    if (selectedItemObj) list = list.filter(p => p.itemId === selectedItemObj.id || !p.itemId);
    // Deduplicate by name
    const seen = new Set();
    return list.filter(p => { if (seen.has(p.name.toLowerCase())) return false; seen.add(p.name.toLowerCase()); return true; });
  }, [parties, session?.cityId, selectedItemObj]);

  // Sort and group bilties
  const sortedBilties = useMemo(() => {
    const list = [...sessionBilties].filter(b => b.status !== 'CANCELLED');
    if (sortBy === 'subCity') list.sort((a, b) => (a.subCity || '').localeCompare(b.subCity || ''));
    else if (sortBy === 'party') list.sort((a, b) => (a.party?.name || '').localeCompare(b.party?.name || ''));
    else if (sortBy === 'rentDesc') list.sort((a, b) => (b.rent || 0) - (a.rent || 0));
    else if (sortBy === 'rentAsc') list.sort((a, b) => (a.rent || 0) - (b.rent || 0));
    else if (sortBy === 'netDesc') {
      const calcNet = x => (x.rent || 0) + (x.labor || 0) + (x.biltyCharges || 0) + (x.tt || 0) + (x.advance || 0);
      list.sort((a, b) => calcNet(b) - calcNet(a));
    }
    return list;
  }, [sessionBilties, sortBy]);

  // Auto-detect sub-cities from bilties and sync with custom order
  const allSubCities = useMemo(() => {
    const set = new Set();
    sessionBilties.filter(b => b.status !== 'CANCELLED' && b.subCity).forEach(b => set.add(b.subCity));
    return [...set];
  }, [sessionBilties]);

  // Keep subCityOrder in sync (add new ones, remove deleted)
  useEffect(() => {
    setSubCityOrder(prev => {
      const existing = prev.filter(sc => allSubCities.includes(sc));
      const newOnes = allSubCities.filter(sc => !existing.includes(sc));
      return [...existing, ...newOnes];
    });
  }, [allSubCities]);

  // Group by subCity for display
  const groupedBilties = useMemo(() => {
    if (sortBy !== 'subCity') return [{ key: 'all', label: null, bilties: sortedBilties }];
    const groups = {};
    sortedBilties.forEach(b => {
      const key = b.subCity || '__none__';
      if (!groups[key]) groups[key] = [];
      groups[key].push(b);
    });
    // Use custom order
    const ordered = [];
    subCityOrder.forEach(sc => {
      if (groups[sc]) { ordered.push({ key: sc, label: sc, bilties: groups[sc] }); delete groups[sc]; }
    });
    // Add any remaining (not in custom order)
    Object.entries(groups).forEach(([key, bilties]) => {
      if (key !== '__none__') ordered.push({ key, label: key, bilties });
    });
    // "No Sub-City" always last
    if (groups['__none__']) ordered.push({ key: '__none__', label: 'No Sub-City', bilties: groups['__none__'] });
    return ordered;
  }, [sortedBilties, sortBy, subCityOrder]);

  // Per-unit rent & labor (calculated from current bilty form)
  const perUnitStats = useMemo(() => {
    const qty = parseInt(biltyForm.quantity) || 0;
    const rent = parseInt(biltyForm.rent) || 0;
    const labor = parseInt(biltyForm.labor) || 0;
    if (qty <= 0 || rent <= 0) return null;
    const isWeight = selectedItemObj?.chargeBy === 'WEIGHT';
    const divider = isWeight ? (qty / 40) : qty;
    if (divider <= 0) return null;
    return {
      perUnitRent: Math.round(rent / divider),
      perUnitLabor: Math.round(labor / divider),
      label: isWeight ? 'Per Maund (40kg)' : 'Per Unit',
    };
  }, [biltyForm.quantity, biltyForm.rent, biltyForm.labor, selectedItemObj]);

  const qtyLabel = selectedItemObj?.chargeBy === 'WEIGHT' ? 'Weight (kg)' : 'Quantity';

  // Helper: check if bilty party has specific rate (rent > 0 on party record)
  function getPartyRateType(b) {
    const partyId = b.partyId || b.party?.id;
    if (!partyId) return 'G';
    const partyMatch = parties.find(p => p.id === partyId);
    return (partyMatch && partyMatch.rent > 0) ? 'S' : 'G';
  }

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
              <label className="form-label">Date</label>
              <input className="form-input" type="date" value={formVoucher.voucherDate} onChange={e => setFormVoucher({ ...formVoucher, voucherDate: e.target.value })} required />
            </div>
          </div>
          <div className="form-actions" style={{ marginTop: 24 }}>
            <button type="submit" className="btn-primary" disabled={saving} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              Start Session <ArrowRight size={16}/>
            </button>
            <button type="button" className="btn-secondary" onClick={() => navigate('/vouchers')}>Cancel</button>
          </div>
        </form>
      )}

      {step === 2 && session && (
        <>
          {/* ─── Bilty Entry Form ─── */}
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, borderBottom: '1px solid var(--border)', paddingBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h3 style={{ fontSize: 15, margin: 0 }}>{editingBiltyId ? 'Edit Bilty' : 'Add Bilty'}</h3>
                <button type="button" className="btn-secondary btn-sm" onClick={handleFreeBiltyForm} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Gift size={12} /> Free
                </button>
                <button type="button" onClick={handlePaidBiltyForm}
                  style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 6, border: '1px solid var(--border)', cursor: 'pointer', fontSize: 12, fontWeight: 600,
                    background: biltyForm.isPaid ? 'rgba(34,197,94,0.15)' : 'transparent',
                    color: biltyForm.isPaid ? '#22c55e' : 'var(--text-muted)',
                  }}>
                  <Wallet size={12} /> Paid
                </button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {biltyForm.isPaid && <span style={{ fontSize: 11, padding: '3px 8px', borderRadius: 4, background: 'rgba(34,197,94,0.12)', color: '#22c55e', fontWeight: 600 }}>PAID</span>}
                {perUnitStats && (
                  <>
                    <span style={{ fontSize: 11, padding: '3px 8px', borderRadius: 4, background: 'rgba(99,102,241,0.1)', color: '#a5b4fc', fontWeight: 600 }}>
                      {perUnitStats.label} R: ₨{perUnitStats.perUnitRent}
                    </span>
                    <span style={{ fontSize: 11, padding: '3px 8px', borderRadius: 4, background: 'rgba(14,165,233,0.1)', color: '#7dd3fc', fontWeight: 600 }}>
                      {perUnitStats.label} L: ₨{perUnitStats.perUnitLabor}
                    </span>
                  </>
                )}
                <div style={{ padding: '6px 16px', borderRadius: 8, background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.2)' }}>
                  <span style={{ fontSize: 18, fontWeight: 800, color: '#22c55e' }}>₨ {biltyNetAmount.toLocaleString()}</span>
                </div>
                {editingBiltyId && (
                  <button className="btn-secondary btn-sm" onClick={() => { setEditingBiltyId(null); resetBiltyForm(); }}>Cancel Edit</button>
                )}
              </div>
            </div>

            <form onSubmit={handleAddBilty} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {/* Row 1: Number → Item → Sub Item → Sender → Receiver → Qty */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Bilty #</label>
                  <input className="form-input" value={biltyForm.biltyNumber} onChange={e => setBiltyForm(f => ({...f, biltyNumber: e.target.value}))} autoFocus required />
                </div>
                <div className="form-group" style={{ flex: 1.5 }}>
                  <label className="form-label">Item</label>
                  <select className="form-select" value={biltyForm.itemName} onChange={e => setBiltyForm(f => ({...f, itemName: e.target.value, subItemId: '', partyName: '', senderName: ''}))} required>
                    <option value="">Select item...</option>
                    {items.map(i => <option key={i.id} value={i.name}>{i.name} {(i.subItems || []).filter(s => s.isActive).length > 0 ? `(${(i.subItems || []).filter(s => s.isActive).length} sub)` : ''}</option>)}
                  </select>
                </div>
                {/* Sub-item dropdown hidden — multi sub-item qty section shown below */}
                <div className="form-group" style={{ flex: 1.5 }}>
                  <label className="form-label">Sender</label>
                  <input className="form-input" list="sender-list" value={biltyForm.senderName}
                    onChange={e => setBiltyForm(f => ({...f, senderName: e.target.value}))}
                    placeholder={selectedItemObj ? 'Type or select sender...' : 'Select item first'}
                    disabled={!selectedItemObj} />
                  <datalist id="sender-list">
                    {senderParties.map(p => <option key={p.id} value={p.name} />)}
                  </datalist>
                </div>
                <div className="form-group" style={{ flex: 1.5 }}>
                  <label className="form-label">Receiver</label>
                  <input className="form-input" list="receiver-list" value={biltyForm.partyName}
                    onChange={e => setBiltyForm(f => ({...f, partyName: e.target.value}))}
                    placeholder={selectedItemObj ? 'Type or select receiver...' : 'Select item first'}
                    disabled={!selectedItemObj} required />
                  <datalist id="receiver-list">
                    {receiverParties.map(p => <option key={p.id} value={p.name} />)}
                  </datalist>
                </div>
                {/* Single Quantity field — hidden when item has sub-items */}
                {availableSubItems.length === 0 && (
                  <div className="form-group">
                    <label className="form-label">{selectedItemObj?.chargeBy === 'WEIGHT' ? 'Weight (kg)' : 'Quantity'} <span style={{ color: '#ef4444' }}>*</span></label>
                    <input className="form-input" type="number" min="1" required value={biltyForm.quantity} onChange={e => setBiltyForm(f => ({...f, quantity: e.target.value}))} onFocus={e => e.target.select()}
                      style={!biltyForm.quantity || parseInt(biltyForm.quantity) <= 0 ? { borderColor: 'rgba(239,68,68,0.4)' } : {}} />
                  </div>
                )}
                {availableSubItems.length === 0 && selectedItemObj?.chargeBy === 'WEIGHT' && (
                  <div className="form-group">
                    <label className="form-label">Qty (units)</label>
                    <input className="form-input" type="number" min="0" value={biltyForm.weightQty || ''} onChange={e => setBiltyForm(f => ({...f, weightQty: e.target.value}))} onFocus={e => e.target.select()} placeholder="e.g. 50" />
                  </div>
                )}
                {/* Show total qty badge when multi sub-items active */}
                {availableSubItems.length > 0 && (
                  <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
                    <div style={{ padding: '8px 14px', borderRadius: 8, background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', textAlign: 'center', minWidth: 60 }}>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600 }}>Total Qty</div>
                      <div style={{ fontSize: 18, fontWeight: 800, color: '#a5b4fc' }}>{parseInt(biltyForm.quantity) || 0}</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Multi Sub-Item Quantity Section */}
              {availableSubItems.length > 0 && (
                <div style={{ padding: '10px 12px', borderRadius: 10, background: 'rgba(99,102,241,0.04)', border: '1px solid rgba(99,102,241,0.12)' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#a5b4fc', marginBottom: 8 }}>Sub-Items</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {availableSubItems.map((s, idx) => {
                      const colors = ['rgba(99,102,241,0.08)', 'rgba(14,165,233,0.08)', 'rgba(168,85,247,0.08)', 'rgba(245,158,11,0.08)', 'rgba(34,197,94,0.08)', 'rgba(239,68,68,0.08)'];
                      const borderColors = ['rgba(99,102,241,0.25)', 'rgba(14,165,233,0.25)', 'rgba(168,85,247,0.25)', 'rgba(245,158,11,0.25)', 'rgba(34,197,94,0.25)', 'rgba(239,68,68,0.25)'];
                      const bg = colors[idx % colors.length];
                      const bc = borderColors[idx % borderColors.length];
                      const qty = parseInt(subItemQtys[s.id]) || 0;
                      const rates = subItemRates[s.id];
                      return (
                        <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 10px', borderRadius: 8, background: bg, border: `1px solid ${bc}` }}>
                          <span style={{ fontSize: 13, fontWeight: 600, flex: 1, minWidth: 100 }}>{s.name}</span>
                          <input
                            className="form-input"
                            type="number"
                            min="0"
                            value={subItemQtys[s.id] || ''}
                            onChange={e => setSubItemQtys(prev => ({ ...prev, [s.id]: e.target.value }))}
                            onFocus={e => e.target.select()}
                            placeholder="Qty"
                            style={{ width: 80, textAlign: 'center' }}
                          />
                          {qty > 0 && rates && (
                            <div style={{ display: 'flex', gap: 6, fontSize: 11, fontWeight: 600 }}>
                              <span style={{ padding: '2px 6px', borderRadius: 4, background: 'rgba(99,102,241,0.12)', color: '#a5b4fc' }}>
                                R: {rates.rent.toLocaleString()} ({rates.rentRate}/u)
                              </span>
                              <span style={{ padding: '2px 6px', borderRadius: 4, background: 'rgba(14,165,233,0.12)', color: '#7dd3fc' }}>
                                L: {rates.labor.toLocaleString()} ({rates.laborRate}/u)
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Row 2: Rent → Labor → BB → TT → Advance → Commission → Sub City → Add */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Rent</label>
                  <input className="form-input" type="number" min="0" value={biltyForm.rent} onChange={e => setBiltyForm(f => ({...f, rent: e.target.value}))} onFocus={e => e.target.select()} />
                </div>
                <div className="form-group">
                  <label className="form-label">Labor</label>
                  <input className="form-input" type="number" min="0" value={biltyForm.labor} onChange={e => setBiltyForm(f => ({...f, labor: e.target.value}))} onFocus={e => e.target.select()} />
                </div>
                <div className="form-group">
                  <label className="form-label">BB *</label>
                  <input className="form-input" type="number" min="0" value={biltyForm.biltyCharges} onChange={e => setBiltyForm(f => ({...f, biltyCharges: e.target.value}))} onFocus={e => e.target.select()} placeholder="Req" />
                </div>
                <div className="form-group">
                  <label className="form-label">TT</label>
                  <input className="form-input" type="number" min="0" value={biltyForm.tt} onChange={e => setBiltyForm(f => ({...f, tt: e.target.value}))} onFocus={e => e.target.select()} />
                </div>
                <div className="form-group">
                  <label className="form-label">Advance (+)</label>
                  <input className="form-input" type="number" min="0" value={biltyForm.advance} onChange={e => setBiltyForm(f => ({...f, advance: e.target.value}))} onFocus={e => e.target.select()} />
                </div>
                <div className="form-group">
                  <label className="form-label">Commission</label>
                  <input className="form-input" type="number" min="0" value={biltyForm.commission} onChange={e => setBiltyForm(f => ({...f, commission: e.target.value}))} onFocus={e => e.target.select()} />
                </div>
                <div className="form-group">
                  <label className="form-label">Sub-City</label>
                  <input className="form-input" value={biltyForm.subCity} onChange={e => setBiltyForm(f => ({...f, subCity: e.target.value}))} placeholder="Optional" />
                </div>
                <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
                  <button type="submit" className="btn-primary" disabled={saving} style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: 6, height: 42 }}>
                    {editingBiltyId ? 'Update' : <><Plus size={16} /> Add</>}
                  </button>
                </div>
              </div>
              {/* Rate status indicator */}
              {rateStatus && (
                <div style={{
                  marginTop: 10, padding: '8px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600,
                  background: rateStatus === 'not-found' ? 'rgba(239,68,68,0.1)' : rateStatus === 'party-specific' ? 'rgba(245,158,11,0.1)' : 'rgba(34,197,94,0.1)',
                  border: `1px solid ${rateStatus === 'not-found' ? 'rgba(239,68,68,0.2)' : rateStatus === 'party-specific' ? 'rgba(245,158,11,0.2)' : 'rgba(34,197,94,0.2)'}`,
                  color: rateStatus === 'not-found' ? '#f87171' : rateStatus === 'party-specific' ? '#fbbf24' : '#4ade80',
                }}>
                  {rateStatus === 'not-found' && '⚠ No rate configured for this item in this city. Please set rate in Rate Management first, or enter rent/labor manually.'}
                  {rateStatus === 'party-specific' && '✓ Using party-specific rate'}
                  {rateStatus === 'found' && '✓ Using general rate'}
                </div>
              )}
            </form>
          </div>

          {/* ─── Bilties List ─── */}
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 style={{ fontSize: 15, margin: 0 }}>Bilties ({sortedBilties.length})</h3>
              <div style={{ display: 'flex', gap: 0, borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border)', flexWrap: 'wrap' }}>
                {[
                  { v: 'default', l: 'Default' },
                  { v: 'subCity', l: 'By Sub-City' },
                  { v: 'party', l: 'By Party' },
                  { v: 'rentDesc', l: 'Rent High\u2192Low' },
                  { v: 'rentAsc', l: 'Rent Low\u2192High' },
                  { v: 'netDesc', l: 'Net High\u2192Low' },
                ].map(s => (
                  <button key={s.v} onClick={() => setSortBy(s.v)}
                    style={{ padding: '4px 10px', border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 600,
                      background: sortBy === s.v ? 'var(--primary)' : 'transparent',
                      color: sortBy === s.v ? '#fff' : 'var(--text-muted)',
                    }}>{s.l}</button>
                ))}
              </div>
            </div>


            {/* Sub-city order controls */}
            {sortBy === 'subCity' && subCityOrder.length > 0 && (
              <div style={{ marginBottom: 10, padding: '8px 12px', borderRadius: 8, background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.12)' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#a5b4fc', marginBottom: 6 }}>Sub-City Order (drag to reorder)</div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                  {subCityOrder.map((sc, idx) => (
                    <div key={sc} style={{ display: 'flex', alignItems: 'center', gap: 2, padding: '4px 8px', borderRadius: 6, background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>
                      <button type="button" onClick={() => {
                        if (idx === 0) return;
                        const arr = [...subCityOrder]; [arr[idx-1], arr[idx]] = [arr[idx], arr[idx-1]]; setSubCityOrder(arr);
                      }} style={{ background: 'none', border: 'none', cursor: idx === 0 ? 'default' : 'pointer', color: idx === 0 ? 'var(--border)' : '#818cf8', fontSize: 12, padding: 0 }}>▲</button>
                      <span style={{ fontSize: 12, fontWeight: 600, color: '#a5b4fc', padding: '0 4px' }}>{sc}</span>
                      <button type="button" onClick={() => {
                        if (idx === subCityOrder.length - 1) return;
                        const arr = [...subCityOrder]; [arr[idx], arr[idx+1]] = [arr[idx+1], arr[idx]]; setSubCityOrder(arr);
                      }} style={{ background: 'none', border: 'none', cursor: idx === subCityOrder.length - 1 ? 'default' : 'pointer', color: idx === subCityOrder.length - 1 ? 'var(--border)' : '#818cf8', fontSize: 12, padding: 0 }}>▼</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {sortedBilties.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 20, color: 'var(--text-muted)' }}>No bilties added yet.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {groupedBilties.map(group => (
                  <div key={group.key}>
                    {group.label && (
                      <div style={{
                        padding: '10px 16px', marginBottom: 8, borderRadius: 10,
                        background: group.label === 'No Sub-City'
                          ? 'linear-gradient(135deg, rgba(107,114,128,0.12), rgba(75,85,99,0.06))'
                          : 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.08))',
                        borderLeft: `5px solid ${group.label === 'No Sub-City' ? '#6b7280' : '#818cf8'}`,
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      }}>
                        <span style={{ fontSize: 15, fontWeight: 800, color: group.label === 'No Sub-City' ? '#9ca3af' : '#a5b4fc' }}>
                          {group.label}
                        </span>
                        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', padding: '2px 10px', borderRadius: 20, background: 'rgba(255,255,255,0.05)' }}>
                          {group.bilties.length} bilties
                        </span>
                      </div>
                    )}
                    {group.bilties.map(b => {
                      const bNet = (b.rent || 0) + (b.labor || 0) + (b.biltyCharges || 0) + (b.tt || 0) + (b.advance || 0);
                      const rateType = getPartyRateType(b);
                      return (
                        <div key={b.id} style={{
                          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                          padding: '12px 16px', borderRadius: 10, border: '1px solid var(--border)',
                          background: editingBiltyId === b.id ? 'rgba(99,102,241,0.06)' : 'var(--bg-card)',
                          opacity: b.isFree ? 0.5 : 1,
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, flexWrap: 'wrap' }}>
                            {/* Bilty number */}
                            <span style={{ fontWeight: 700, fontSize: 16, minWidth: 45 }}>{b.biltyNumber}</span>
                            {/* Free / Paid / TT icons */}
                            {b.isFree && (
                              <span title="Free" style={{ display: 'inline-flex', alignItems: 'center', padding: '1px 5px', borderRadius: 4, background: 'rgba(147,51,234,0.1)', color: '#9333ea' }}>
                                <Gift size={12} />
                              </span>
                            )}
                            {b.isPaid && (
                              <span title="Paid" style={{ display: 'inline-flex', alignItems: 'center', padding: '1px 5px', borderRadius: 4, background: 'rgba(34,197,94,0.1)', color: '#22c55e' }}>
                                <Wallet size={12} />
                              </span>
                            )}
                            {b.tt > 0 && (
                              <span title={`TT: ${b.tt}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 2, padding: '1px 5px', borderRadius: 4, background: 'rgba(34,197,94,0.1)', color: '#22c55e', fontSize: 10, fontWeight: 600 }}>
                                <Zap size={11} /> {b.tt}
                              </span>
                            )}
                            {/* General / Specific rate badge */}
                            <span style={{ padding: '1px 6px', borderRadius: 3, fontSize: 10, fontWeight: 700,
                              background: rateType === 'S' ? 'rgba(245,158,11,0.1)' : 'rgba(99,102,241,0.1)',
                              color: rateType === 'S' ? '#f59e0b' : '#6366f1',
                            }}>{rateType}</span>
                            {/* Party & item info */}
                            <span style={{ fontSize: 15, fontWeight: 600 }}>{b.party?.name}</span>
                            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{b.item?.name}</span>
                            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                              {b.item?.chargeBy === 'WEIGHT'
                                ? `${b.quantity}kg${b.weightQty > 0 ? ` / ${b.weightQty} units` : ''}`
                                : `x${b.quantity}`}
                            </span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            {/* Detailed value chips — larger, more visible */}
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                              <span style={{ padding: '4px 10px', borderRadius: 6, background: 'rgba(99,102,241,0.12)', color: '#a5b4fc', fontWeight: 700, fontSize: 13 }}>R: {(b.rent || 0).toLocaleString()}</span>
                              <span style={{ padding: '4px 10px', borderRadius: 6, background: 'rgba(14,165,233,0.12)', color: '#7dd3fc', fontWeight: 700, fontSize: 13 }}>L: {(b.labor || 0).toLocaleString()}</span>
                              {(b.biltyCharges || 0) > 0 && <span style={{ padding: '4px 10px', borderRadius: 6, background: 'rgba(245,158,11,0.12)', color: '#fcd34d', fontWeight: 700, fontSize: 13 }}>BB: {b.biltyCharges}</span>}
                              {b.advance > 0 && <span style={{ padding: '4px 10px', borderRadius: 6, background: 'rgba(34,197,94,0.1)', color: '#4ade80', fontWeight: 700, fontSize: 13 }}>+{b.advance}</span>}
                            </div>
                            {/* Net amount — prominent */}
                            <span style={{ fontSize: 18, fontWeight: 800, color: '#22c55e', minWidth: 100, textAlign: 'right' }}>
                              ₨{bNet.toLocaleString()}
                            </span>
                            <div style={{ display: 'flex', gap: 2 }}>
                              <button className="btn-secondary btn-sm" onClick={() => handleEditBilty(b)} style={{ padding: '3px 6px' }} title="Edit">
                                <Edit size={12} />
                              </button>
                              <button className="btn-secondary btn-sm" onClick={() => handleDeleteBilty(b.id)} style={{ padding: '3px 6px' }} title="Delete">
                                <Trash2 size={12} color="#ef4444" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="form-actions">
            <button className="btn-primary" onClick={() => navigate(`/voucher/${session.id}`)} disabled={sortedBilties.length === 0} style={{ padding: '12px 24px', fontSize: 16, display: 'inline-flex', alignItems: 'center', gap: 8, opacity: sortedBilties.length === 0 ? 0.5 : 1 }}>
              See Voucher <ArrowRight size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
