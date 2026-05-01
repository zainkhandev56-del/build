import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { vouchersAPI, biltiesAPI, partiesAPI } from '../services/api';
import ConfirmModal from '../components/ConfirmModal';
import toast from 'react-hot-toast';
import { CheckCircle, XCircle, Printer, Edit, Trash2, ArrowUpDown, X, Zap, Gift, Wallet } from 'lucide-react';

export default function VoucherDetail({ isAdmin }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [voucher, setVoucher] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detachTarget, setDetachTarget] = useState(null);
  const [showCommBilties, setShowCommBilties] = useState(false);

  const [deliveryCharges, setDeliveryCharges] = useState('');
  const [vehicleRent, setVehicleRent] = useState('');
  const [closing, setClosing] = useState(false);

  // Sort
  const [sortBy, setSortBy] = useState('default');

  // Party detail modal
  const [partyDetail, setPartyDetail] = useState(null);
  const [allParties, setAllParties] = useState([]);

  // Refs for Tab/Enter navigation
  const deliveryRef = useRef(null);
  const vehicleRentRef = useRef(null);

  function loadVoucher() {
    vouchersAPI.get(id).then(res => {
      const v = res.data;
      setVoucher(v);
      setDeliveryCharges(v.deliveryCharges > 0 ? String(v.deliveryCharges) : '');
      setVehicleRent(v.vehicleRent > 0 ? String(v.vehicleRent) : '');

      // Auto-fill delivery charges from city config if not yet set
      if ((v.deliveryCharges === 0 || !v.deliveryCharges) && v.city?.deliveryChargePercent > 0) {
        const percent = v.city.deliveryChargePercent;
        const base = v.city.deliveryChargeType === 'RENT' ? (v.totalRent || 0) : (v.grandTotal || 0);
        const autoValue = Math.round((base * percent) / 100);
        if (autoValue > 0) setDeliveryCharges(String(autoValue));
      }
      setLoading(false);
    });
  }

  useEffect(() => {
    loadVoucher();
    partiesAPI.list({ paginate: false }).then(res => setAllParties(res.data?.data || []));
  }, [id]);

  useEffect(() => {
    if (!loading && voucher && !isAdmin && voucher.status !== 'OPEN') navigate('/vouchers');
  }, [loading, voucher, isAdmin]);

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
        vehicleRent: parseInt(vehicleRent) || 0
      });
      toast.success('Voucher closed');
      loadVoucher();
    } catch { toast.error('Failed to close'); }
    finally { setClosing(false); }
  }

  async function handleSaveDeductions() {
    try {
      await vouchersAPI.update(voucher.id, {
        deliveryCharges: parseInt(deliveryCharges) || 0,
        vehicleRent: parseInt(vehicleRent) || 0,
      });
      toast.success('Deductions saved');
      loadVoucher();
    } catch { toast.error('Failed to save'); }
  }

  function handlePrint() {
    const token = localStorage.getItem('tms_token');
    if (!token) return toast.error('You must be logged in to print.');
    window.open(`http://localhost:3001/api/print/voucher/${voucher.id}?token=${token}`, '_blank');
  }

  function handleFieldKeyDown(e, nextRef) {
    if (e.key === 'Enter') { e.preventDefault(); nextRef?.current?.focus(); }
  }
  function handleNumInput(setter) {
    return (e) => setter(e.target.value === '' ? '' : e.target.value);
  }
  function handleFocus(e) { e.target.select(); }

  function showPartyDetail(partyId) {
    const p = allParties.find(pp => pp.id === partyId);
    if (p) setPartyDetail(p);
  }

  // ALL hooks must be before conditional returns
  const bilties = (voucher?.bilties || []).filter(b => b.status !== 'CANCELLED');
  const isOpen = voucher?.status === 'OPEN';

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
        default: return 0;
      }
    });
    return list;
  }, [bilties, sortBy, allParties]);

  // Commission bilties
  const commissionBilties = useMemo(() => bilties.filter(b => (b.commission || 0) > 0), [bilties]);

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

      {/* ─── Summary Cards ─── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Rent', value: voucher.totalRent, bg: 'rgba(99,102,241,0.1)', color: '#a5b4fc' },
          { label: 'Labor', value: voucher.totalLabor, bg: 'rgba(14,165,233,0.1)', color: '#7dd3fc' },
          { label: 'BB', value: voucher.totalBiltyCharges, bg: 'rgba(245,158,11,0.1)', color: '#fcd34d' },
          { label: 'TT', value: voucher.totalTt, bg: 'rgba(34,197,94,0.1)', color: '#86efac' },
          { label: 'Advance (+)', value: voucher.totalAdvance, bg: 'rgba(34,197,94,0.08)', color: '#4ade80' },
        ].map((s, i) => (
          <div key={i} style={{ padding: '12px 10px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: s.color }}>₨ {(s.value || 0).toLocaleString()}</div>
          </div>
        ))}
        {/* Commission card — red */}
        <div onClick={() => commissionBilties.length > 0 && setShowCommBilties(true)}
          style={{ padding: '12px 10px', background: 'var(--bg-card)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, textAlign: 'center', cursor: commissionBilties.length > 0 ? 'pointer' : 'default' }}>
          <div style={{ fontSize: 11, color: '#ef4444', marginBottom: 4 }}>Commission {commissionBilties.length > 0 && <span style={{ fontSize: 10 }}>({commissionBilties.length})</span>}</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#f87171' }}>₨ {(voucher.totalCommission || 0).toLocaleString()}</div>
        </div>
      </div>

      {/* ─── Deductions & Net Amount ─── */}
      <div className="card" style={{ marginBottom: 20, borderTop: '4px solid var(--primary)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, alignItems: 'end' }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" style={{ fontSize: 13 }}>Delivery Charges (−)</label>
            <input ref={deliveryRef} className="form-input" type="number" min="0" step="1"
              value={deliveryCharges} onChange={handleNumInput(setDeliveryCharges)}
              onFocus={handleFocus} onKeyDown={e => handleFieldKeyDown(e, vehicleRentRef)}
              disabled={!isOpen} style={{ fontSize: 18, fontWeight: 700 }} placeholder="" />
            {voucher.city?.deliveryChargePercent > 0 && (
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
                Auto: {voucher.city.deliveryChargePercent}% of {voucher.city.deliveryChargeType === 'RENT' ? 'Rent' : 'Net'}
              </div>
            )}
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" style={{ fontSize: 13 }}>Vehicle Rent (−)</label>
            <input ref={vehicleRentRef} className="form-input" type="number" min="0" step="1"
              value={vehicleRent} onChange={handleNumInput(setVehicleRent)}
              onFocus={handleFocus}
              disabled={!isOpen} style={{ fontSize: 18, fontWeight: 700 }} placeholder="" />
          </div>
          <div style={{ textAlign: 'right', paddingBottom: 4 }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Net Amount</div>
            <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--primary)', lineHeight: 1 }}>
              ₨ {(voucher.grandTotal || 0).toLocaleString()}
            </div>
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
            </select>
          </div>
        </div>
      </div>

      {bilties.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No bilties.</div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Sr</th><th>Bilty #</th><th>Type</th><th>Party</th><th>Item</th>
                <th>Qty</th><th>Rent</th><th>Labor</th>
                <th>BB</th><th>TT</th><th>Adv.</th><th style={{ color: '#22c55e' }}>Net</th>
                <th style={{ color: '#f87171' }}>Comm.</th>
                {isOpen && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {sortedBilties.map((b, i) => {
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
                    <td style={{ fontWeight: 600 }}>{b.quantity}</td>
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
              {/* Totals Row */}
              <tr style={{ fontWeight: 700, background: 'rgba(99,102,241,0.04)', borderTop: '2px solid var(--border)' }}>
                <td colSpan="6">TOTAL ({bilties.length} bilties)</td>
                <td><span style={{ color: '#a5b4fc' }}>{(voucher.totalRent || 0).toLocaleString()}</span></td>
                <td><span style={{ color: '#7dd3fc' }}>{(voucher.totalLabor || 0).toLocaleString()}</span></td>
                <td><span style={{ color: '#fcd34d' }}>{(voucher.totalBiltyCharges || 0).toLocaleString()}</span></td>
                <td><span style={{ color: '#86efac' }}>{(voucher.totalTt || 0).toLocaleString()}</span></td>
                <td><span style={{ color: '#4ade80' }}>{(voucher.totalAdvance || 0).toLocaleString()}</span></td>
                <td style={{ color: '#22c55e', fontSize: 14 }}>₨{((voucher.totalRent || 0) + (voucher.totalLabor || 0) + (voucher.totalBiltyCharges || 0) + (voucher.totalTt || 0) + (voucher.totalAdvance || 0)).toLocaleString()}</td>
                <td style={{ color: '#f87171' }}>{(voucher.totalCommission || 0).toLocaleString()}</td>
                {isOpen && <td></td>}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {detachTarget && (
        <ConfirmModal title="Detach Bilty" message="Detach this bilty from the voucher?" onConfirm={handleDetach} onCancel={() => setDetachTarget(null)} />
      )}

      {/* Commission bilties modal */}
      {showCommBilties && (
        <div className="modal-overlay" onClick={() => setShowCommBilties(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 600, maxHeight: '70vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16 }}>Commission Bilties ({commissionBilties.length})</h3>
              <button className="btn-secondary btn-sm" onClick={() => setShowCommBilties(false)}><X size={14} /></button>
            </div>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr><th>Bilty #</th><th>Party</th><th>Item</th><th style={{ color: '#f87171' }}>Commission</th></tr>
                </thead>
                <tbody>
                  {commissionBilties.map(b => (
                    <tr key={b.id}>
                      <td style={{ fontWeight: 500 }}>{b.biltyNumber}</td>
                      <td>{b.party?.name}</td>
                      <td>{b.item?.name}</td>
                      <td style={{ fontWeight: 700, color: '#f87171' }}>₨ {(b.commission || 0).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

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

              {(partyDetail.rent > 0 || partyDetail.labor > 0 || partyDetail.biltyCharges > 0 || partyDetail.tt > 0) && (
                <div style={{ display: 'flex', gap: 10, padding: '12px 16px', borderRadius: 10, background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(168,85,247,0.06))', border: '1px solid rgba(99,102,241,0.12)' }}>
                  {partyDetail.rent > 0 && (
                    <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(99,102,241,0.1)' }}>
                      <div style={{ fontSize: 10, color: '#818cf8', fontWeight: 600 }}>Rent</div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: '#a5b4fc' }}>Rs {partyDetail.rent}</div>
                    </div>
                  )}
                  {partyDetail.labor > 0 && (
                    <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(14,165,233,0.1)' }}>
                      <div style={{ fontSize: 10, color: '#38bdf8', fontWeight: 600 }}>Labor</div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: '#7dd3fc' }}>Rs {partyDetail.labor}</div>
                    </div>
                  )}
                  {partyDetail.biltyCharges > 0 && (
                    <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(245,158,11,0.1)' }}>
                      <div style={{ fontSize: 10, color: '#fbbf24', fontWeight: 600 }}>BB</div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: '#fcd34d' }}>Rs {partyDetail.biltyCharges}</div>
                    </div>
                  )}
                  {partyDetail.tt > 0 && (
                    <div style={{ textAlign: 'center', padding: '4px 12px', borderRadius: 8, background: 'rgba(34,197,94,0.1)' }}>
                      <div style={{ fontSize: 10, color: '#4ade80', fontWeight: 600 }}>TT</div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: '#86efac' }}>Rs {partyDetail.tt}</div>
                    </div>
                  )}
                </div>
              )}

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
