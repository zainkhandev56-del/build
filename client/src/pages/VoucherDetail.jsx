import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { vouchersAPI, biltiesAPI } from '../services/api';
import ConfirmModal from '../components/ConfirmModal';
import toast from 'react-hot-toast';
import { CheckCircle, XCircle, Printer, Gift, DollarSign } from 'lucide-react';

export default function VoucherDetail({ isAdmin }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [voucher, setVoucher] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detachTarget, setDetachTarget] = useState(null);

  const [deliveryCharges, setDeliveryCharges] = useState('');
  const [vehicleRent, setVehicleRent] = useState('');
  const [closing, setClosing] = useState(false);

  function loadVoucher() {
    vouchersAPI.get(id).then(res => {
      const v = res.data;
      setVoucher(v);
      setDeliveryCharges(v.deliveryCharges || '');
      setVehicleRent(v.vehicleRent || '');

      // Auto-fill delivery charges from city config if not yet set
      if ((v.deliveryCharges === 0 || !v.deliveryCharges) && v.city?.deliveryChargePercent > 0) {
        const percent = v.city.deliveryChargePercent;
        const base = v.city.deliveryChargeType === 'RENT' ? (v.totalRent || 0) : (v.grandTotal || 0);
        const autoValue = Math.round((base * percent) / 100);
        setDeliveryCharges(autoValue);
      }

      setLoading(false);
    });
  }

  useEffect(() => { loadVoucher(); }, [id]);

  // Redirect operator away from closed/cancelled vouchers
  useEffect(() => {
    if (!loading && voucher && !isAdmin && voucher.status !== 'OPEN') {
      navigate('/vouchers');
    }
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

  async function handleCloseVoucher() {
    if (!bilties.length) return toast.error('Cannot close voucher without bilties. Add bilties first.');
    if (!window.confirm('Close this voucher with the entered deductions? Closed vouchers are admin-only.')) return;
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

  async function handleMarkBiltyPaid(biltyId) {
    try {
      await biltiesAPI.markPaid(biltyId);
      toast.success('Bilty paid status toggled');
      loadVoucher();
    } catch { toast.error('Failed'); }
  }

  async function handleMarkBiltyFree(biltyId) {
    try {
      await biltiesAPI.markFree(biltyId);
      toast.success('Bilty marked as free');
      loadVoucher();
    } catch { toast.error('Failed'); }
  }

  if (loading) return <div style={{ padding: 40, textAlign: 'center' }}>Loading...</div>;
  if (!voucher) return <div style={{ padding: 40, textAlign: 'center' }}>Not found</div>;

  const bilties = voucher.bilties || [];
  const isOpen = voucher.status === 'OPEN';

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="page-title">
            Voucher #{voucher.id}
          </h1>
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
          { label: 'Commission', value: voucher.totalCommission },
          { label: 'Advance (+)', value: voucher.totalAdvance, color: 'var(--success)' },
        ].map((s, i) => (
          <div key={i} style={{ padding: '12px 10px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: s.color || 'var(--text-primary)' }}>₨ {(s.value || 0).toLocaleString()}</div>
          </div>
        ))}
      </div>

      {/* ─── Deductions & Net Amount ─── */}
      <div className="card" style={{ marginBottom: 20, borderTop: '4px solid var(--primary)' }}>
        <div style={{ display: 'flex', gap: 20, alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div className="form-group" style={{ flex: 1, minWidth: 150 }}>
            <label className="form-label" style={{ fontSize: 13 }}>Delivery Charges (−)</label>
            <input className="form-input" type="number" min="0" step="1" value={deliveryCharges} onChange={e => setDeliveryCharges(e.target.value)} disabled={!isOpen} style={{ fontSize: 16, fontWeight: 600 }} placeholder="0" />
            {voucher.city?.deliveryChargePercent > 0 && (
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
                Auto: {voucher.city.deliveryChargePercent}% of {voucher.city.deliveryChargeType === 'RENT' ? 'Rent' : 'Net'}
              </div>
            )}
          </div>
          <div className="form-group" style={{ flex: 1, minWidth: 150 }}>
            <label className="form-label" style={{ fontSize: 13 }}>Vehicle Rent (−)</label>
            <input className="form-input" type="number" min="0" step="1" value={vehicleRent} onChange={e => setVehicleRent(e.target.value)} disabled={!isOpen} style={{ fontSize: 16, fontWeight: 600 }} placeholder="0" />
          </div>
          <div style={{ flex: 1.5, minWidth: 200, textAlign: 'right' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Net Amount</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--primary)', lineHeight: 1, marginBottom: 4 }}>
              ₨ {(voucher.grandTotal || 0).toLocaleString()}
            </div>
          </div>
        </div>

        {isOpen && (
          <div style={{ display: 'flex', gap: 8, marginTop: 16, borderTop: '1px solid var(--border)', paddingTop: 16 }}>
            <button className="btn-secondary" onClick={handleSaveDeductions} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              Save Deductions
            </button>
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
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Sr</th><th>Bilty #</th><th>Party</th><th>Item</th><th>Sub-City</th><th>Qty</th>
              <th>Rent</th><th>Labor</th><th>Comm.</th><th>Adv.</th><th>Net</th>
              <th style={{ width: 80 }}></th>
            </tr>
          </thead>
          <tbody>
            {bilties.map((b, i) => {
              const biltyNet = (b.rent || 0) + (b.labor || 0) + (b.biltyCharges || 0) + (b.tt || 0) + (b.advance || 0);
              return (
                <tr key={b.id} style={{ opacity: b.isFree ? 0.5 : 1 }}>
                  <td>{i + 1}</td>
                  <td style={{ fontWeight: 500 }}>
                    {b.biltyNumber}
                    {b.isPaid && <DollarSign size={12} color="#22c55e" style={{ marginLeft: 4 }} />}
                    {b.isFree && <Gift size={12} color="#f59e0b" style={{ marginLeft: 4 }} />}
                  </td>
                  <td>{b.party?.name}</td>
                  <td>{b.item?.name}</td>
                  <td>{b.subCity || '—'}</td>
                  <td>{b.quantity}</td>
                  <td>₨ {(b.rent || 0).toLocaleString()}</td>
                  <td>₨ {(b.labor || 0).toLocaleString()}</td>
                  <td>₨ {(b.commission || 0).toLocaleString()}</td>
                  <td style={{ color: 'var(--success)' }}>+₨ {(b.advance || 0).toLocaleString()}</td>
                  <td style={{ fontWeight: 600 }}>₨ {biltyNet.toLocaleString()}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {isOpen && (
                        <>
                          <button onClick={() => handleMarkBiltyPaid(b.id)} className="btn-secondary btn-sm" style={{ padding: 4 }} title={b.isPaid ? 'Unmark Paid' : 'Mark Paid'}>
                            <DollarSign size={12} color={b.isPaid ? '#22c55e' : 'var(--text-muted)'} />
                          </button>
                          {!b.isFree && (
                            <button onClick={() => handleMarkBiltyFree(b.id)} className="btn-secondary btn-sm" style={{ padding: 4 }} title="Free Bilty">
                              <Gift size={12} color="var(--text-muted)" />
                            </button>
                          )}
                        </>
                      )}
                      {isAdmin && isOpen && (
                        <button onClick={() => setDetachTarget(b.id)} className="btn-secondary btn-sm" style={{ padding: 4 }} title="Detach">
                          <XCircle size={14} color="var(--danger)" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
            {bilties.length === 0 && (
              <tr><td colSpan="12" style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No bilties.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {detachTarget && (
        <ConfirmModal title="Detach Bilty" message="Detach this bilty from the voucher?" onConfirm={handleDetach} onCancel={() => setDetachTarget(null)} />
      )}
    </div>
  );
}
