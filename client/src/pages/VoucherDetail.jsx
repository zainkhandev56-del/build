import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { vouchersAPI, biltiesAPI, ratesAPI } from '../services/api';
import ConfirmModal from '../components/ConfirmModal';
import toast from 'react-hot-toast';
import { CheckCircle, XCircle, Printer, Edit, Trash2, ArrowUpDown, X, Zap, Gift, Wallet, ChevronUp, ChevronDown } from 'lucide-react';

export default function VoucherDetail({ isAdmin }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [voucher, setVoucher] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detachTarget, setDetachTarget] = useState(null);

  const [deliveryCharges, setDeliveryCharges] = useState('');
  const [laborTip, setLaborTip] = useState('');
  const [vehicleRent, setVehicleRent] = useState('');
  const [closing, setClosing] = useState(false);

  // Sort
  const [sortBy, setSortBy] = useState('default');
  const [showTotalRent, setShowTotalRent] = useState(false); // false=unpaid, true=total
  const [subCityOrder, setSubCityOrder] = useState([]);
  const [filterSubCity, setFilterSubCity] = useState('');

  // Party detail modal
  const [partyDetail, setPartyDetail] = useState(null);
  const [detailModal, setDetailModal] = useState(null); // {title, field, color}

  // Refs for Tab/Enter navigation
  const deliveryRef = useRef(null);
  const vehicleRentRef = useRef(null);

  function loadVoucher(signal) {
    vouchersAPI.get(id).then(res => {
      if (signal?.aborted) return;
      const v = res.data;
      setVoucher(v);
      setDeliveryCharges(v.deliveryCharges > 0 ? String(v.deliveryCharges) : '');
      setLaborTip(v.laborTip > 0 ? String(v.laborTip) : '');
      setVehicleRent(v.vehicleRent > 0 ? String(v.vehicleRent) : '');
      setLoading(false);
    }).catch(() => { if (!signal?.aborted) setLoading(false); });
  }

  useEffect(() => {
    const ac = new AbortController();
    setLoading(true);
    setVoucher(null);
    loadVoucher(ac.signal);
    return () => ac.abort();
  }, [id]);

  async function handleDetach() {
    if (!detachTarget) return;
    try {
      await vouchersAPI.detachBilties(voucher.id, [detachTarget]);
      toast.success('Bilty detached');
      setDetachTarget(null);
      loadVoucher();
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
  }

  async function handleDeleteBilty(biltyId) {
    if (!window.confirm('Delete this bilty?')) return;
    try {
      await biltiesAPI.cancel(biltyId, 'Deleted');
      toast.success('Bilty deleted');
      loadVoucher();
    } catch { toast.error('Failed to delete'); }
  }

  async function handleCloseVoucher() {
    if (!bilties.length) return toast.error('Cannot close voucher without bilties.');
    if (!window.confirm('Close this voucher? Closed vouchers are admin-only.')) return;
    setClosing(true);
    try {
      await vouchersAPI.close(voucher.id, {
        deliveryCharges: parseInt(deliveryCharges) || 0,
        laborTip: parseInt(laborTip) || 0,
        vehicleRent: parseInt(vehicleRent) || 0
      });
      toast.success('Voucher closed');
      if (!isAdmin) {
        window.location.href = '/vouchers';
        return;
      }
      loadVoucher();
    } catch { toast.error('Failed to close'); }
    finally { setClosing(false); }
  }

  async function handleSaveDeductions() {
    try {
      await vouchersAPI.update(voucher.id, {
        deliveryCharges: parseInt(deliveryCharges) || 0,
        laborTip: parseInt(laborTip) || 0,
        vehicleRent: parseInt(vehicleRent) || 0,
      });
      toast.success('Deductions saved');
      loadVoucher();
    } catch { toast.error('Failed to save'); }
  }

  function handlePrint() {
    window.open(`http://localhost:3001/api/print/voucher/${voucher.id}`, '_blank');
  }

  function handleFieldKeyDown(e, nextRef) {
    if (e.key === 'Enter') { e.preventDefault(); nextRef?.current?.focus(); }
  }
  function handleNumInput(setter) {
    return (e) => setter(e.target.value === '' ? '' : e.target.value);
  }
  function handleFocus(e) { e.target.select(); }

  async function showPartyDetail(partyId) {
    const p = allParties.find(pp => pp.id === partyId);
    if (!p) return;
    // If party has no specific rates, fetch general rate for display
    if ((!p.rent || p.rent === 0) && (!p.labor || p.labor === 0) && p.itemId && voucher?.cityId) {
      try {
        const res = await ratesAPI.lookup(voucher.cityId, p.itemId);
        setPartyDetail({ ...p, _generalRate: res.data });
      } catch {
        setPartyDetail(p);
      }
    } else {
      setPartyDetail(p);
    }
  }

  // ALL hooks must be before conditional returns
  const bilties = useMemo(() => (voucher?.bilties || []).filter(b => b.status !== 'CANCELLED'), [voucher?.bilties]);
  const isOpen = voucher?.status === 'OPEN';

  // Build party map from bilty data (no need to load all parties)
  const allParties = useMemo(() => {
    const map = {};
    bilties.forEach(b => { if (b.party) map[b.party.id] = b.party; });
    return Object.values(map);
  }, [bilties]);

  // Sort bilties
  const sortedBilties = useMemo(() => {
    const list = [...bilties];
    list.sort((a, b) => {
      switch (sortBy) {
        case 'rent-high': return (b.rent || 0) - (a.rent || 0);
        case 'rent-low': return (a.rent || 0) - (b.rent || 0);
        case 'sender': return (b.senderName ? 1 : 0) - (a.senderName ? 1 : 0);
        case 'receiver': return (a.senderName ? 1 : 0) - (b.senderName ? 1 : 0);
        case 'tt-high': return (b.tt || 0) - (a.tt || 0);
        case 'net-high': {
          const netA = (a.rent || 0) + (a.labor || 0) + (a.biltyCharges || 0) + (a.tt || 0) + (a.advance || 0);
          const netB = (b.rent || 0) + (b.labor || 0) + (b.biltyCharges || 0) + (b.tt || 0) + (b.advance || 0);
          return netB - netA;
        }
        case 'general': {
          const aSpec = allParties.find(p => p.id === a.partyId);
          const bSpec = allParties.find(p => p.id === b.partyId);
          return ((aSpec?.rent || 0) > 0 ? 1 : 0) - ((bSpec?.rent || 0) > 0 ? 1 : 0);
        }
        case 'specific': {
          const aSpec2 = allParties.find(p => p.id === a.partyId);
          const bSpec2 = allParties.find(p => p.id === b.partyId);
          return ((bSpec2?.rent || 0) > 0 ? 1 : 0) - ((aSpec2?.rent || 0) > 0 ? 1 : 0);
        }
        case 'subCity': return (a.subCity || '').localeCompare(b.subCity || '');
        default: return 0;
      }
    });
    return list;
  }, [bilties, sortBy, allParties]);

  // Sub-city helpers
  const allSubCities = useMemo(() => {
    const set = new Set();
    bilties.filter(b => b.status !== 'CANCELLED' && b.subCity).forEach(b => set.add(b.subCity));
    return [...set];
  }, [bilties]);

  useEffect(() => {
    setSubCityOrder(prev => {
      const existing = prev.filter(sc => allSubCities.includes(sc));
      const newOnes = allSubCities.filter(sc => !existing.includes(sc));
      return [...existing, ...newOnes];
    });
  }, [allSubCities]);

  const filteredBilties = useMemo(() => {
    if (!filterSubCity) return sortedBilties;
    return sortedBilties.filter(b => (b.subCity || '') === filterSubCity);
  }, [sortedBilties, filterSubCity]);

  const groupedBilties = useMemo(() => {
    if (sortBy !== 'subCity') return [{ key: 'all', label: null, bilties: filteredBilties }];
    const groups = {};
    filteredBilties.forEach(b => {
      const key = b.subCity || '__none__';
      if (!groups[key]) groups[key] = [];
      groups[key].push(b);
    });
    const ordered = [];
    subCityOrder.forEach(sc => {
      if (groups[sc]) { ordered.push({ key: sc, label: sc, bilties: groups[sc] }); delete groups[sc]; }
    });
    Object.entries(groups).forEach(([k, v]) => {
      if (k !== '__none__') ordered.push({ key: k, label: k, bilties: v });
    });
    if (groups['__none__']) ordered.push({ key: '__none__', label: 'No Sub-City', bilties: groups['__none__'] });
    return ordered;
  }, [filteredBilties, sortBy, subCityOrder]);

  function moveSubCity(sc, dir) {
    setSubCityOrder(prev => {
      const arr = [...prev];
      const idx = arr.indexOf(sc);
      if (idx < 0) return arr;
      const newIdx = dir === 'up' ? idx - 1 : idx + 1;
      if (newIdx < 0 || newIdx >= arr.length) return arr;
      [arr[idx], arr[newIdx]] = [arr[newIdx], arr[idx]];
      return arr;
    });
  }

  // Commission bilties
  const commissionBilties = useMemo(() => bilties.filter(b => (b.commission || 0) > 0), [bilties]);

  // Compute totals excluding paid bilties
  const computedTotals = useMemo(() => {
    const unpaid = bilties.filter(b => !b.isPaid);
    const paid = bilties.filter(b => b.isPaid);
    const sum = (list, key) => list.reduce((s, b) => s + (b[key] || 0), 0);
    return {
      unpaidRent: sum(unpaid, 'rent'),
      unpaidLabor: sum(unpaid, 'labor'),
      unpaidBB: sum(unpaid, 'biltyCharges'),
      unpaidTT: sum(unpaid, 'tt'),
      unpaidAdvance: sum(unpaid, 'advance'),
      unpaidCommission: sum(unpaid, 'commission'),
      paidRent: sum(paid, 'rent'),
      paidLabor: sum(paid, 'labor'),
      paidBB: sum(paid, 'biltyCharges'),
      paidTT: sum(paid, 'tt'),
      paidAdvance: sum(paid, 'advance'),
      paidTotal: paid.reduce((s, b) => s + (b.rent || 0) + (b.labor || 0) + (b.biltyCharges || 0) + (b.tt || 0) + (b.advance || 0), 0),
      allRent: sum(bilties, 'rent'),
      allLabor: sum(bilties, 'labor'),
      allBB: sum(bilties, 'biltyCharges'),
      allTT: sum(bilties, 'tt'),
      allAdvance: sum(bilties, 'advance'),
      allCommission: sum(bilties, 'commission'),
    };
  }, [bilties]);

  // Auto-suggest delivery ONLY on first load (not on every change)
  const [deliveryManuallySet, setDeliveryManuallySet] = useState(false);
  useEffect(() => {
    if (!voucher || !isOpen || deliveryManuallySet) return;
    const city = voucher.city;
    if (!city?.deliveryChargePercent) return;
    if (deliveryCharges && parseInt(deliveryCharges) > 0) return; // don't overwrite existing
    const base = city.deliveryChargeType === 'RENT' ? computedTotals.unpaidRent : (computedTotals.unpaidRent + computedTotals.unpaidLabor + computedTotals.unpaidBB + computedTotals.unpaidTT + computedTotals.unpaidAdvance);
    const autoValue = Math.round((base * city.deliveryChargePercent) / 100);
    if (autoValue > 0) setDeliveryCharges(String(autoValue));
  }, [voucher?.city]);

  // Auto-suggested delivery value (for display only)
  const suggestedDelivery = useMemo(() => {
    const city = voucher?.city;
    if (!city?.deliveryChargePercent) return 0;
    const base = city.deliveryChargeType === 'RENT' ? computedTotals.unpaidRent : (computedTotals.unpaidRent + computedTotals.unpaidLabor + computedTotals.unpaidBB + computedTotals.unpaidTT + computedTotals.unpaidAdvance);
    return Math.round((base * city.deliveryChargePercent) / 100);
  }, [computedTotals, voucher?.city]);

  // Step-by-step breakdown (Commission NOT deducted — shown as-is)
  const breakdown = useMemo(() => {
    const unpaidGross = computedTotals.unpaidRent + computedTotals.unpaidLabor + computedTotals.unpaidBB + computedTotals.unpaidTT + computedTotals.unpaidAdvance;
    const del = parseInt(deliveryCharges) || 0;
    const lt = parseInt(laborTip) || 0;
    const vr = parseInt(vehicleRent) || 0;
    const remaining = unpaidGross - del - lt - vr;
    return { unpaidGross, delivery: del, laborTip: lt, vehicleRent: vr, remaining };
  }, [computedTotals, deliveryCharges, laborTip, vehicleRent]);

  const liveNetAmount = breakdown.remaining;

  if (loading) return <div style={{ padding: 40, textAlign: 'center' }}>Loading...</div>;
  if (!voucher) return <div style={{ padding: 40, textAlign: 'center' }}>Not found</div>;

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="page-title">Voucher #{voucher.id}</h1>
          <p className="page-subtitle">
            {voucher.vehicleNumber} {voucher.driverName ? `(${voucher.driverName})` : ''} — {voucher.city?.name}<br/>
            {new Date(voucher.voucherDate).toLocaleDateString()}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className={`badge badge-${isOpen ? 'success' : voucher.status === 'CANCELLED' ? 'danger' : 'info'}`} style={{ fontSize: 13, padding: '4px 10px' }}>
            {voucher.status}
          </span>
          <button className="btn-secondary" onClick={handlePrint} style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Printer size={16} /> Print</button>
          {isOpen && (
            <button className="btn-secondary" onClick={() => navigate(`/voucher/new?voucherId=${voucher.id}`)} style={{ fontSize: 13 }}>+ Add More Bilties</button>
          )}
          <Link to="/vouchers" className="btn-secondary">← Back</Link>
        </div>
      </div>

      {/* ─── Summary Cards — all clickable ─── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: 10, marginBottom: 20 }}>
        {/* Rent — switchable */}
        <div onClick={() => setShowTotalRent(prev => !prev)}
          style={{ padding: '12px 10px', background: 'var(--bg-card)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 8, textAlign: 'center', cursor: 'pointer' }}>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>
            {showTotalRent ? 'Total Rent' : 'Rent (Unpaid)'} <span style={{ fontSize: 9, color: '#818cf8' }}>⇄ click</span>
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#a5b4fc' }}>₨ {(showTotalRent ? computedTotals.allRent : computedTotals.unpaidRent).toLocaleString()}</div>
        </div>
        {[
          { label: 'Labor', value: computedTotals.allLabor, color: '#7dd3fc', field: 'labor', title: 'Labor Details' },
          { label: 'BB', value: computedTotals.allBB, color: '#fcd34d', field: 'biltyCharges', title: 'BB Details' },
          { label: 'TT', value: computedTotals.allTT, color: '#86efac', field: 'tt', title: 'TT Details' },
          { label: 'Advance', value: computedTotals.allAdvance, color: '#4ade80', field: 'advance', title: 'Advance Details' },
        ].map((s, i) => (
          <div key={i} onClick={() => setDetailModal({ title: s.title, field: s.field, color: s.color })}
            style={{ padding: '12px 10px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, textAlign: 'center', cursor: 'pointer' }}>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: s.color }}>₨ {(s.value || 0).toLocaleString()}</div>
          </div>
        ))}
        {/* Paid Net */}
        {computedTotals.paidTotal > 0 && (
          <div onClick={() => setDetailModal({ title: 'Paid Bilties', field: '_paid', color: '#22c55e' })}
            style={{ padding: '12px 10px', background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 8, textAlign: 'center', cursor: 'pointer' }}>
            <div style={{ fontSize: 10, color: '#4ade80', marginBottom: 4 }}>Paid Net</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#22c55e' }}>₨ {computedTotals.paidTotal.toLocaleString()}</div>
            <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 2 }}>Excluded</div>
          </div>
        )}
        {/* Commission */}
        <div onClick={() => commissionBilties.length > 0 && setDetailModal({ title: 'Commission', field: 'commission', color: '#f87171' })}
          style={{ padding: '12px 10px', background: 'var(--bg-card)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, textAlign: 'center', cursor: commissionBilties.length > 0 ? 'pointer' : 'default' }}>
          <div style={{ fontSize: 10, color: '#ef4444', marginBottom: 4 }}>Commission</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#f87171' }}>₨ {(computedTotals.allCommission || 0).toLocaleString()}</div>
        </div>
      </div>

      {/* ─── Calculation Breakdown ─── */}
      <div className="card" style={{ marginBottom: 20, borderTop: '4px solid var(--primary)' }}>
        {/* Left: breakdown | Right: result */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {/* Left — formula breakdown */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: 14 }}>
              <span>Total Net (without paid)</span>
              <span style={{ fontWeight: 700 }}>₨ {breakdown.unpaidGross.toLocaleString()}</span>
            </div>
            {computedTotals.allCommission > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: 13, color: 'var(--text-muted)' }}>
                <span>Commission (as-is)</span>
                <span style={{ color: '#f87171' }}>₨ {computedTotals.allCommission.toLocaleString()}</span>
              </div>
            )}
            <div style={{ borderTop: '1px solid var(--border)', marginTop: 8, paddingTop: 8 }}>
              <div className="form-group" style={{ margin: '0 0 8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: 13, color: '#ef4444' }}>− Delivery Charges</label>
                  {voucher.city?.deliveryChargePercent > 0 && (
                    <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Suggested: ₨{suggestedDelivery}</span>
                  )}
                </div>
                <input ref={deliveryRef} className="form-input" type="number" min="0" step="1"
                  value={deliveryCharges} onChange={e => { handleNumInput(setDeliveryCharges)(e); setDeliveryManuallySet(true); }}
                  onFocus={handleFocus} onKeyDown={e => handleFieldKeyDown(e, vehicleRentRef)}
                  disabled={!isOpen} style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }} />
              </div>
              <div className="form-group" style={{ margin: '0 0 8px' }}>
                <label style={{ fontSize: 13, color: '#ef4444' }}>− Labor Tip</label>
                <input className="form-input" type="number" min="0" step="1"
                  value={laborTip} onChange={handleNumInput(setLaborTip)}
                  onFocus={handleFocus}
                  disabled={!isOpen} style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }} />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label style={{ fontSize: 13, color: '#ef4444' }}>− Given Rent (Vehicle)</label>
                <input ref={vehicleRentRef} className="form-input" type="number" min="0" step="1"
                  value={vehicleRent} onChange={handleNumInput(setVehicleRent)}
                  onFocus={handleFocus}
                  disabled={!isOpen} style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }} />
              </div>
            </div>
          </div>

          {/* Right — step-by-step breakdown */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '20px 24px', borderRadius: 12, background: 'rgba(99,102,241,0.04)', border: '1px solid rgba(99,102,241,0.15)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 10, borderBottom: '1px solid var(--border)', marginBottom: 10 }}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>Total Net</span>
              <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-primary)' }}>₨ {breakdown.unpaidGross.toLocaleString()}</span>
            </div>
            {breakdown.delivery > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0' }}>
                <span style={{ fontSize: 13, color: '#ef4444' }}>− Delivery</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#ef4444' }}>₨ {breakdown.delivery.toLocaleString()}</span>
              </div>
            )}
            {breakdown.laborTip > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0' }}>
                <span style={{ fontSize: 13, color: '#ef4444' }}>− Labor Tip</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#ef4444' }}>₨ {breakdown.laborTip.toLocaleString()}</span>
              </div>
            )}
            {breakdown.vehicleRent > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0' }}>
                <span style={{ fontSize: 13, color: '#ef4444' }}>− Given Rent</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#ef4444' }}>₨ {breakdown.vehicleRent.toLocaleString()}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '2px solid var(--border)', marginTop: 8 }}>
              <span style={{ fontSize: 14, fontWeight: 700 }}>= Remaining</span>
              <span style={{ fontSize: 28, fontWeight: 800, color: 'var(--primary)' }}>₨ {liveNetAmount.toLocaleString()}</span>
            </div>
            {computedTotals.paidTotal > 0 && (
              <div style={{ marginTop: 12, padding: '8px 16px', borderRadius: 8, background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 11, color: '#4ade80' }}>Paid Net</span>
                <span style={{ fontSize: 16, fontWeight: 700, color: '#22c55e' }}>₨ {computedTotals.paidTotal.toLocaleString()}</span>
              </div>
            )}
          </div>
        </div>

        {isOpen && (
          <div style={{ display: 'flex', gap: 8, marginTop: 16, borderTop: '1px solid var(--border)', paddingTop: 16 }}>
            <button className="btn-secondary" onClick={handleSaveDeductions}>Save Deductions</button>
            <div style={{ marginLeft: 'auto' }}>
              <button className="btn-primary" onClick={handleCloseVoucher} disabled={closing} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 20px' }}>
                <CheckCircle size={18} /> {closing ? 'Closing...' : 'Close Voucher'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ─── Bilties Header with Sort & Actions ─── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h3 style={{ fontSize: 15, margin: 0 }}>Bilties ({bilties.length})</h3>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {isOpen && (
            <button className="btn-secondary btn-sm" onClick={() => navigate(`/voucher/new?voucherId=${voucher.id}`)} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12 }}>
              <Edit size={12} /> Add / Edit Bilties
            </button>
          )}
          <div style={{ position: 'relative', width: 160 }}>
            <ArrowUpDown size={14} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)', pointerEvents: 'none' }} />
            <select className="form-select" value={sortBy} onChange={e => setSortBy(e.target.value)}
              style={{ paddingLeft: 32, fontSize: 12, height: 36, appearance: 'auto' }}>
              <option value="default">Default</option>
              <option value="rent-high">Rent High→Low</option>
              <option value="rent-low">Rent Low→High</option>
              <option value="sender">Sender First</option>
              <option value="receiver">Receiver First</option>
              <option value="tt-high">TT High→Low</option>
              <option value="net-high">Net High→Low</option>
              <option value="general">General First</option>
              <option value="specific">Specific First</option>
              {allSubCities.length > 0 && <option value="subCity">By Sub-City</option>}
            </select>
          </div>
          {allSubCities.length > 0 && (
            <select className="form-select" value={filterSubCity} onChange={e => setFilterSubCity(e.target.value)}
              style={{ fontSize: 12, height: 36, width: 150, appearance: 'auto' }}>
              <option value="">All Sub-Cities</option>
              {allSubCities.sort().map(sc => <option key={sc} value={sc}>{sc}</option>)}
            </select>
          )}
        </div>
      </div>

      {/* Sub-City Reorder Panel */}
      {sortBy === 'subCity' && subCityOrder.length > 0 && (
        <div style={{ marginBottom: 16, padding: '12px 18px', borderRadius: 10, background: 'rgba(99,102,241,0.04)', border: '1px solid rgba(99,102,241,0.15)' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#818cf8', marginBottom: 8, textTransform: 'uppercase' }}>Sub-City Order</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
            {subCityOrder.map((sc, idx) => (
              <div key={sc} style={{ display: 'flex', alignItems: 'center', gap: 2, padding: '4px 10px', borderRadius: 8, background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>
                <button onClick={() => moveSubCity(sc, 'up')} disabled={idx === 0}
                  style={{ background: 'none', border: 'none', cursor: idx === 0 ? 'default' : 'pointer', padding: 0, color: idx === 0 ? 'var(--text-muted)' : '#818cf8', opacity: idx === 0 ? 0.3 : 1 }}>
                  <ChevronUp size={14} />
                </button>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#a5b4fc', padding: '0 4px' }}>{sc}</span>
                <button onClick={() => moveSubCity(sc, 'down')} disabled={idx === subCityOrder.length - 1}
                  style={{ background: 'none', border: 'none', cursor: idx === subCityOrder.length - 1 ? 'default' : 'pointer', padding: 0, color: idx === subCityOrder.length - 1 ? 'var(--text-muted)' : '#818cf8', opacity: idx === subCityOrder.length - 1 ? 0.3 : 1 }}>
                  <ChevronDown size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {bilties.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No bilties.</div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Sr</th><th>Bilty #</th><th>Type</th><th>Party</th><th>Item</th>
                <th>Qty</th><th>WT</th><th>Rent</th><th>Labor</th>
                <th>BB</th><th>TT</th><th>Adv.</th><th style={{ color: '#22c55e' }}>Net</th>
                <th style={{ color: '#f87171' }}>Comm.</th>
                {isOpen && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {groupedBilties.map(group => (<React.Fragment key={group.key}>
              {group.label && (
                <tr><td colSpan={isOpen ? 15 : 14} style={{ padding: '8px 12px', background: 'rgba(99,102,241,0.06)', fontWeight: 700, fontSize: 12, color: '#818cf8' }}>
                  {group.label} ({group.bilties.length})
                </td></tr>
              )}
              {group.bilties.map((b, i) => {
                const biltyNet = (b.rent || 0) + (b.labor || 0) + (b.biltyCharges || 0) + (b.tt || 0) + (b.advance || 0);
                const nature = b.senderName ? 'S' : 'R';
                const partyData = allParties.find(p => p.id === b.partyId);
                const isSpecific = partyData && (partyData.rent > 0 || partyData.labor > 0);
                return (
                  <tr key={b.id} style={{ opacity: b.isFree ? 0.5 : 1 }}>
                    <td>{i + 1}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <span style={{ fontWeight: 700 }}>{b.biltyNumber}</span>
                        {b.isFree && <span title="Free" style={{ display: 'inline-flex', padding: '1px 4px', borderRadius: 3, background: 'rgba(168,85,247,0.15)', color: '#c084fc' }}><Gift size={10} /></span>}
                        {b.isPaid && <span title="Paid" style={{ display: 'inline-flex', padding: '1px 4px', borderRadius: 3, background: 'rgba(34,197,94,0.15)', color: '#4ade80' }}><Wallet size={10} /></span>}
                      </div>
                    </td>
                    <td>
                      <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 10, fontWeight: 700,
                        background: nature === 'S' ? 'rgba(99,102,241,0.1)' : 'rgba(245,158,11,0.1)',
                        color: nature === 'S' ? '#818cf8' : '#fbbf24',
                      }}>{nature === 'S' ? 'Sender' : 'Receiver'}</span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontWeight: 600, cursor: 'pointer', textDecoration: 'underline', textDecorationStyle: 'dotted' }}
                          onClick={() => showPartyDetail(b.partyId)}>
                          {b.party?.name}
                        </span>
                        <span style={{
                          padding: '1px 6px', borderRadius: 10, fontSize: 9, fontWeight: 700,
                          background: isSpecific ? 'rgba(245,158,11,0.12)' : 'rgba(99,102,241,0.1)',
                          color: isSpecific ? '#fbbf24' : '#818cf8',
                        }}>{isSpecific ? 'S' : 'G'}</span>
                      </div>
                    </td>
                    <td style={{ fontSize: 12 }}>{b.item?.name}</td>
                    <td style={{ fontWeight: 600 }}>{b.item?.chargeBy === 'WEIGHT' ? (b.weightQty > 0 ? b.weightQty : '—') : b.quantity}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{b.item?.chargeBy === 'WEIGHT' ? b.quantity : (b.weightQty > 0 ? b.weightQty : '—')}</td>
                    <td><span style={{ padding: '2px 6px', borderRadius: 4, fontSize: 12, fontWeight: 700, background: 'rgba(99,102,241,0.08)', color: '#a5b4fc' }}>{(b.rent || 0).toLocaleString()}</span></td>
                    <td><span style={{ padding: '2px 6px', borderRadius: 4, fontSize: 12, fontWeight: 700, background: 'rgba(14,165,233,0.08)', color: '#7dd3fc' }}>{(b.labor || 0).toLocaleString()}</span></td>
                    <td>{(b.biltyCharges || 0) > 0 ? <span style={{ padding: '2px 6px', borderRadius: 4, fontSize: 12, fontWeight: 700, background: 'rgba(245,158,11,0.08)', color: '#fcd34d' }}>{b.biltyCharges}</span> : <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>—</span>}</td>
                    <td>{(b.tt || 0) > 0 ? <span style={{ padding: '2px 6px', borderRadius: 4, fontSize: 12, fontWeight: 700, background: 'rgba(34,197,94,0.08)', color: '#86efac', display: 'inline-flex', alignItems: 'center', gap: 2 }}><Zap size={9} />{b.tt}</span> : <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>—</span>}</td>
                    <td>{(b.advance || 0) > 0 ? <span style={{ padding: '2px 6px', borderRadius: 4, fontSize: 12, fontWeight: 700, background: 'rgba(34,197,94,0.06)', color: '#4ade80' }}>+{b.advance}</span> : <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>—</span>}</td>
                    <td style={{ fontWeight: 800, fontSize: 14, color: '#22c55e' }}>₨{biltyNet.toLocaleString()}</td>
                    <td>{(b.commission || 0) > 0 ? <span style={{ fontWeight: 700, color: '#f87171' }}>₨{b.commission}</span> : <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>—</span>}</td>
                    {isOpen && (
                      <td>
                        <div style={{ display: 'flex', gap: 4 }}>
                          <button onClick={() => handleDeleteBilty(b.id)} className="btn-secondary btn-sm" style={{ padding: '3px 6px' }} title="Delete">
                            <Trash2 size={12} color="#ef4444" />
                          </button>
                          {isAdmin && (
                            <button onClick={() => setDetachTarget(b.id)} className="btn-secondary btn-sm" style={{ padding: '3px 6px' }} title="Detach">
                              <XCircle size={12} color="#ef4444" />
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
              </React.Fragment>))}
              {/* Totals Row — unpaid only */}
              <tr style={{ fontWeight: 700, background: 'rgba(99,102,241,0.04)', borderTop: '2px solid var(--border)' }}>
                <td colSpan="7">UNPAID TOTAL ({bilties.filter(b => !b.isPaid).length} bilties)</td>
                <td><span style={{ color: '#a5b4fc' }}>{computedTotals.unpaidRent.toLocaleString()}</span></td>
                <td><span style={{ color: '#7dd3fc' }}>{computedTotals.unpaidLabor.toLocaleString()}</span></td>
                <td><span style={{ color: '#fcd34d' }}>{computedTotals.unpaidBB.toLocaleString()}</span></td>
                <td><span style={{ color: '#86efac' }}>{computedTotals.unpaidTT.toLocaleString()}</span></td>
                <td><span style={{ color: '#4ade80' }}>{computedTotals.unpaidAdvance.toLocaleString()}</span></td>
                <td style={{ color: '#22c55e', fontSize: 14 }}>₨{(computedTotals.unpaidRent + computedTotals.unpaidLabor + computedTotals.unpaidBB + computedTotals.unpaidTT + computedTotals.unpaidAdvance).toLocaleString()}</td>
                <td style={{ color: '#f87171' }}>{computedTotals.unpaidCommission.toLocaleString()}</td>
                {isOpen && <td></td>}
              </tr>
              {computedTotals.paidRent > 0 && (
                <tr style={{ fontWeight: 600, background: 'rgba(34,197,94,0.04)', fontSize: 12 }}>
                  <td colSpan="7" style={{ color: '#4ade80' }}>PAID ({bilties.filter(b => b.isPaid).length} bilties — excluded from delivery)</td>
                  <td><span style={{ color: '#4ade80' }}>{computedTotals.paidRent.toLocaleString()}</span></td>
                  <td><span style={{ color: '#4ade80' }}>{computedTotals.paidLabor.toLocaleString()}</span></td>
                  <td><span style={{ color: '#4ade80' }}>{computedTotals.paidBB.toLocaleString()}</span></td>
                  <td><span style={{ color: '#4ade80' }}>{computedTotals.paidTT.toLocaleString()}</span></td>
                  <td><span style={{ color: '#4ade80' }}>{computedTotals.paidAdvance.toLocaleString()}</span></td>
                  <td style={{ color: '#4ade80' }}>₨{computedTotals.paidTotal.toLocaleString()}</td>
                  <td></td>
                  {isOpen && <td></td>}
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {detachTarget && (
        <ConfirmModal title="Detach Bilty" message="Detach this bilty from the voucher?" onConfirm={handleDetach} onCancel={() => setDetachTarget(null)} />
      )}

      {/* Detail modal — for all summary cards */}
      {detailModal && (() => {
        const { title, field, color } = detailModal;
        const filtered = field === '_paid'
          ? bilties.filter(b => b.isPaid)
          : field === 'commission'
          ? bilties.filter(b => (b.commission || 0) > 0)
          : bilties.filter(b => !b.isPaid && (b[field] || 0) > 0);
        const total = filtered.reduce((s, b) => s + (field === '_paid' ? (b.rent || 0) : (b[field] || 0)), 0);
        return (
          <div className="modal-overlay" onClick={() => setDetailModal(null)}>
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 700, maxHeight: '75vh', overflow: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h3 style={{ margin: 0, fontSize: 16 }}>{title} ({filtered.length})</h3>
                <button className="btn-secondary btn-sm" onClick={() => setDetailModal(null)}><X size={14} /></button>
              </div>
              {filtered.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No bilties found</div>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Bilty #</th><th>Party</th><th>Item</th><th>Qty</th>
                        <th style={{ color }}>{field === '_paid' ? 'Rent (Paid)' : field === 'biltyCharges' ? 'BB' : field.charAt(0).toUpperCase() + field.slice(1)}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map(b => (
                        <tr key={b.id}>
                          <td style={{ fontWeight: 600 }}>{b.biltyNumber}</td>
                          <td>{b.party?.name}</td>
                          <td style={{ fontSize: 12 }}>{b.item?.name}</td>
                          <td>{b.quantity}</td>
                          <td style={{ fontWeight: 700, color }}>₨ {(field === '_paid' ? (b.rent || 0) : (b[field] || 0)).toLocaleString()}</td>
                        </tr>
                      ))}
                      <tr style={{ fontWeight: 700, borderTop: '2px solid var(--border)' }}>
                        <td colSpan="4">Total</td>
                        <td style={{ color, fontSize: 15 }}>₨ {total.toLocaleString()}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* Party detail modal */}
      {partyDetail && (
        <div className="modal-overlay" onClick={() => setPartyDetail(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 500 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: partyDetail.partyType === 'SENDER' ? 'rgba(99,102,241,0.15)' : 'rgba(245,158,11,0.15)',
                  color: partyDetail.partyType === 'SENDER' ? '#818cf8' : '#fbbf24', fontWeight: 800, fontSize: 16,
                }}>
                  {partyDetail.name.charAt(0).toUpperCase()}
                </div>
                {partyDetail.name}
              </h3>
              <button className="btn-secondary btn-sm" onClick={() => setPartyDetail(null)}><X size={14} /></button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700, background: partyDetail.partyType === 'SENDER' ? 'rgba(99,102,241,0.15)' : 'rgba(245,158,11,0.15)', color: partyDetail.partyType === 'SENDER' ? '#818cf8' : '#fbbf24' }}>
                  {partyDetail.partyType === 'SENDER' ? 'Sender' : 'Receiver'}
                </span>
                {partyDetail.item && <span style={{ padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700, background: 'rgba(14,165,233,0.12)', color: '#38bdf8' }}>{partyDetail.item.name}</span>}
                {partyDetail.subItem && <span style={{ padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700, background: 'rgba(168,85,247,0.12)', color: '#c084fc' }}>{partyDetail.subItem.name}</span>}
                {partyDetail.ttEnabled && <span style={{ padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 800, background: 'rgba(34,197,94,0.12)', color: '#4ade80', display: 'flex', alignItems: 'center', gap: 4 }}><Zap size={12} /> TT Enabled</span>}
                <span style={{ padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700, background: (partyDetail.rent > 0 || partyDetail.labor > 0) ? 'rgba(245,158,11,0.12)' : 'rgba(99,102,241,0.1)', color: (partyDetail.rent > 0 || partyDetail.labor > 0) ? '#fbbf24' : '#818cf8' }}>
                  {(partyDetail.rent > 0 || partyDetail.labor > 0) ? 'Specific Rate' : 'General Rate'}
                </span>
              </div>

              {/* Show specific rates OR general rates */}
              {(() => {
                const hasSpecific = partyDetail.rent > 0 || partyDetail.labor > 0;
                const gr = partyDetail._generalRate;
                const showRent = hasSpecific ? partyDetail.rent : (gr?.rentRate || 0);
                const showLabor = hasSpecific ? partyDetail.labor : (gr?.laborRate || 0);
                const showBB = hasSpecific ? (partyDetail.biltyCharges || 0) : (gr?.biltyCharges || 0);
                const showTT = hasSpecific ? (partyDetail.tt || 0) : (gr?.tt || 0);
                const source = hasSpecific ? 'Party Rate' : (gr ? 'General Rate' : null);
                return (showRent > 0 || showLabor > 0 || showBB > 0 || showTT > 0) ? (
                  <>
                    {source && <div style={{ fontSize: 11, color: 'var(--text-muted)', fontStyle: 'italic' }}>Rate Source: {source}</div>}
                    <div style={{ display: 'flex', gap: 10, padding: '12px 16px', borderRadius: 10, background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(168,85,247,0.06))', border: '1px solid rgba(99,102,241,0.12)' }}>
                      {showRent > 0 && (
                        <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(99,102,241,0.1)' }}>
                          <div style={{ fontSize: 10, color: '#818cf8', fontWeight: 600 }}>Rent</div>
                          <div style={{ fontSize: 16, fontWeight: 800, color: '#a5b4fc' }}>Rs {showRent}</div>
                        </div>
                      )}
                      {showLabor > 0 && (
                        <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(14,165,233,0.1)' }}>
                          <div style={{ fontSize: 10, color: '#38bdf8', fontWeight: 600 }}>Labor</div>
                          <div style={{ fontSize: 16, fontWeight: 800, color: '#7dd3fc' }}>Rs {showLabor}</div>
                        </div>
                      )}
                      {showBB > 0 && (
                        <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(245,158,11,0.1)' }}>
                          <div style={{ fontSize: 10, color: '#fbbf24', fontWeight: 600 }}>BB</div>
                          <div style={{ fontSize: 16, fontWeight: 800, color: '#fcd34d' }}>Rs {showBB}</div>
                        </div>
                      )}
                      {showTT > 0 && (
                        <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(34,197,94,0.1)' }}>
                          <div style={{ fontSize: 10, color: '#4ade80', fontWeight: 600 }}>TT</div>
                          <div style={{ fontSize: 16, fontWeight: 800, color: '#86efac' }}>Rs {showTT}</div>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <div style={{ padding: '12px 16px', borderRadius: 10, background: 'rgba(107,114,128,0.06)', border: '1px solid rgba(107,114,128,0.1)', fontSize: 13, color: 'var(--text-muted)' }}>
                    No specific or general rate found for this party.
                  </div>
                );
              })()}

              {partyDetail.city && (
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>City: <strong>{partyDetail.city.name}</strong></div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
