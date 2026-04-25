import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { vouchersAPI, biltiesAPI } from '../services/api';
import ConfirmModal from '../components/ConfirmModal';
import toast from 'react-hot-toast';
import { CheckCircle, XCircle, Printer, Edit, Trash2 } from 'lucide-react';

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

  // Refs for Tab/Enter navigation (point 6)
  const deliveryRef = useRef(null);
  const vehicleRentRef = useRef(null);

  function loadVoucher() {
    vouchersAPI.get(id).then(res => {
      const v = res.data;
      setVoucher(v);
      // Set values — use empty string for 0 to avoid "0 prefix" issue (point 7)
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

  useEffect(() => { loadVoucher(); }, [id]);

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

  // Handle Enter key to move to next field (point 6)
  function handleFieldKeyDown(e, nextRef) {
    if (e.key === 'Enter') {
      e.preventDefault();
      nextRef?.current?.focus();
    }
  }

  // Handle number input — prevent 0 prefix issue (point 7)
  function handleNumInput(setter) {
    return (e) => {
      const val = e.target.value;
      // If user types, replace the value entirely (no 0 prefix)
      setter(val === '' ? '' : val);
    };
  }

  // Focus handler — select all on focus so typing replaces value (point 5 + 7)
  function handleFocus(e) {
    e.target.select();
  }

  // ALL hooks must be before conditional returns (React rules of hooks)
  const bilties = (voucher?.bilties || []).filter(b => b.status !== 'CANCELLED');
  const isOpen = voucher?.status === 'OPEN';

  // Group bilties by subCity
  const groupedBilties = useMemo(() => {
    const groups = {};
    bilties.forEach(b => {
      const key = b.subCity || '—';
      if (!groups[key]) groups[key] = [];
      groups[key].push(b);
    });
    return Object.entries(groups);
  }, [bilties]);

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
          { label: 'Rent', value: voucher.totalRent },
          { label: 'Labor', value: voucher.totalLabor },
          { label: 'Bilty Chg.', value: voucher.totalBiltyCharges },
          { label: 'TT', value: voucher.totalTt },
          { label: 'Advance (+)', value: voucher.totalAdvance, color: 'var(--success)' },
        ].map((s, i) => (
          <div key={i} style={{ padding: '12px 10px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: s.color || 'var(--text-primary)' }}>₨ {(s.value || 0).toLocaleString()}</div>
          </div>
        ))}
        {/* Commission — clickable to show bilties (point 4) */}
        <div onClick={() => commissionBilties.length > 0 && setShowCommBilties(true)}
          style={{ padding: '12px 10px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, textAlign: 'center', cursor: commissionBilties.length > 0 ? 'pointer' : 'default' }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Commission {commissionBilties.length > 0 && <span style={{ fontSize: 10 }}>({commissionBilties.length})</span>}</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#0ea5e9' }}>₨ {(voucher.totalCommission || 0).toLocaleString()}</div>
        </div>
      </div>

      {/* ─── Deductions & Net Amount (point 2 — layout fix) ─── */}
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

      {/* ─── Bilties Table ─── */}
      <h3 style={{ fontSize: 15, marginBottom: 12 }}>Bilties ({bilties.length})</h3>

      {bilties.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No bilties.</div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Sr</th><th>Bilty #</th><th>Type</th><th>Party</th><th>Item</th>
                <th>Sub-City</th><th>Qty</th><th>Rent</th><th>Labor</th>
                <th>B.Chg</th><th>TT</th><th>Comm.</th><th>Adv.</th>
                <th style={{ color: '#22c55e' }}>Net</th>
                {isOpen && <th></th>}
              </tr>
            </thead>
            <tbody>
              {bilties.map((b, i) => {
                const biltyNet = (b.rent || 0) + (b.labor || 0) + (b.biltyCharges || 0) + (b.tt || 0) + (b.advance || 0);
                const nature = b.senderName ? 'S' : 'R';
                return (
                  <tr key={b.id} style={{ opacity: b.isFree ? 0.5 : 1 }}>
                    <td>{i + 1}</td>
                    <td style={{ fontWeight: 600 }}>{b.biltyNumber}</td>
                    <td>
                      <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 10, fontWeight: 700,
                        background: nature === 'S' ? 'rgba(99,102,241,0.1)' : 'rgba(245,158,11,0.1)',
                        color: nature === 'S' ? '#6366f1' : '#f59e0b',
                      }}>{nature === 'S' ? 'Sender' : 'Receiver'}</span>
                    </td>
                    <td style={{ fontWeight: 500 }}>{b.party?.name}</td>
                    <td>{b.item?.name}</td>
                    <td>{b.subCity || '—'}</td>
                    <td>{b.quantity}</td>
                    <td>₨ {(b.rent || 0).toLocaleString()}</td>
                    <td>₨ {(b.labor || 0).toLocaleString()}</td>
                    <td>₨ {(b.biltyCharges || 0).toLocaleString()}</td>
                    <td>₨ {(b.tt || 0).toLocaleString()}</td>
                    <td>₨ {(b.commission || 0).toLocaleString()}</td>
                    <td style={{ color: 'var(--success)' }}>₨ {(b.advance || 0).toLocaleString()}</td>
                    <td style={{ fontWeight: 700, fontSize: 14, color: '#22c55e' }}>₨ {biltyNet.toLocaleString()}</td>
                    {isOpen && (
                      <td>
                        <div style={{ display: 'flex', gap: 4 }}>
                          <button onClick={() => navigate(`/voucher/new?voucherId=${voucher.id}`)} className="btn-secondary btn-sm" style={{ padding: '3px 6px' }}>
                            <Edit size={12} />
                          </button>
                          {isAdmin && (
                            <button onClick={() => setDetachTarget(b.id)} className="btn-secondary btn-sm" style={{ padding: '3px 6px' }}>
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
                <td colSpan="7">TOTAL ({bilties.length} bilties)</td>
                <td>₨ {(voucher.totalRent || 0).toLocaleString()}</td>
                <td>₨ {(voucher.totalLabor || 0).toLocaleString()}</td>
                <td>₨ {(voucher.totalBiltyCharges || 0).toLocaleString()}</td>
                <td>₨ {(voucher.totalTt || 0).toLocaleString()}</td>
                <td>₨ {(voucher.totalCommission || 0).toLocaleString()}</td>
                <td style={{ color: 'var(--success)' }}>₨ {(voucher.totalAdvance || 0).toLocaleString()}</td>
                <td style={{ color: '#22c55e', fontSize: 14 }}>₨ {((voucher.totalRent || 0) + (voucher.totalLabor || 0) + (voucher.totalBiltyCharges || 0) + (voucher.totalTt || 0) + (voucher.totalAdvance || 0)).toLocaleString()}</td>
                {isOpen && <td></td>}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {detachTarget && (
        <ConfirmModal title="Detach Bilty" message="Detach this bilty from the voucher?" onConfirm={handleDetach} onCancel={() => setDetachTarget(null)} />
      )}

      {/* Commission bilties modal (point 4) */}
      {showCommBilties && (
        <div className="modal-overlay" onClick={() => setShowCommBilties(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 600, maxHeight: '70vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16 }}>Commission Bilties ({commissionBilties.length})</h3>
              <button className="btn-secondary btn-sm" onClick={() => setShowCommBilties(false)}>Close</button>
            </div>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr><th>Bilty #</th><th>Party</th><th>Item</th><th>Commission</th></tr>
                </thead>
                <tbody>
                  {commissionBilties.map(b => (
                    <tr key={b.id}>
                      <td style={{ fontWeight: 500 }}>{b.biltyNumber}</td>
                      <td>{b.party?.name}</td>
                      <td>{b.item?.name}</td>
                      <td style={{ fontWeight: 700, color: '#0ea5e9' }}>₨ {(b.commission || 0).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
