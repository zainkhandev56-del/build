import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { vouchersAPI } from '../services/api';
import { Truck, ArrowLeft, Eye, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

export default function VoucherProceed() {
  const [vouchers, setVouchers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [closingDay, setClosingDay] = useState(false);

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    setLoading(true);
    try {
      const res = await vouchersAPI.list({ status: 'CLOSED', dayCloseStatus: 'pending', limit: 100 });
      setVouchers(res.data.data || []);
    } catch { toast.error('Failed to load vouchers'); }
    finally { setLoading(false); }
  }

  // Group by vehicle
  const groups = useMemo(() => {
    const g = {};
    vouchers.forEach(v => {
      if (!g[v.vehicleNumber]) {
        g[v.vehicleNumber] = {
          vehicleNumber: v.vehicleNumber, driverName: v.driverName, vouchers: [],
          totalRent: 0, totalLabor: 0, totalCommission: 0, totalTt: 0, totalBiltyCharges: 0,
          totalAdvance: 0, grandTotal: 0, biltyCount: 0,
          totalDeliveryCharges: 0, totalVehicleRent: 0,
        };
      }
      const grp = g[v.vehicleNumber];
      grp.vouchers.push(v);
      grp.totalRent += v.totalRent || 0;
      grp.totalLabor += v.totalLabor || 0;
      grp.totalCommission += v.totalCommission || 0;
      grp.totalTt += v.totalTt || 0;
      grp.totalBiltyCharges += v.totalBiltyCharges || 0;
      grp.totalAdvance += v.totalAdvance || 0;
      grp.grandTotal += v.grandTotal || 0;
      grp.biltyCount += (v.bilties || []).length;
      grp.totalDeliveryCharges += v.deliveryCharges || 0;
      grp.totalVehicleRent += v.vehicleRent || 0;
    });
    return Object.values(g);
  }, [vouchers]);

  async function handleCloseDay() {
    if (!window.confirm('Close day? All closed vouchers will move to admin view.')) return;
    setClosingDay(true);
    try {
      const res = await vouchersAPI.closeDay();
      const count = res.data.count || 0;
      if (count > 0) {
        toast.success(`Day closed! ${count} voucher(s) moved to admin.`);
        loadData(); // refresh — closed vouchers will disappear
      } else {
        toast.error('No closed vouchers to move.');
      }
    } catch (err) { toast.error(err.response?.data?.error || 'Failed to close day'); }
    finally { setClosingDay(false); }
  }

  if (loading) return <div style={{ padding: 40, textAlign: 'center' }}>Loading...</div>;

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Proceed Vouchers</h1>
          <p className="page-subtitle">Today's closed vouchers grouped by vehicle — {vouchers.length} voucher(s)</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {groups.length > 0 && (
            <button className="btn-primary" onClick={handleCloseDay} disabled={closingDay} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Clock size={16} /> {closingDay ? 'Closing...' : 'Close Day'}
            </button>
          )}
          <Link to="/vouchers" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <ArrowLeft size={16} /> Back
          </Link>
        </div>
      </div>

      {groups.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 50, color: 'var(--text-muted)' }}>
          <Truck size={48} style={{ opacity: 0.2, marginBottom: 12 }} />
          <p style={{ fontSize: 16 }}>No closed vouchers to proceed.</p>
          <p style={{ fontSize: 13 }}>Close vouchers first, then come here to review before closing the day.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {groups.map((g, gi) => (
            <div key={gi} style={{ borderRadius: 14, border: '1px solid var(--border)', background: 'var(--bg-card)', overflow: 'hidden', borderTop: '4px solid var(--primary)' }}>
              {/* Vehicle Header */}
              <div style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Truck size={22} color="var(--primary)" />
                  <div>
                    <span style={{ fontSize: 17, fontWeight: 700 }}>{g.vehicleNumber}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 8 }}>{g.driverName || ''} — {g.vouchers.length} voucher(s)</span>
                  </div>
                </div>
              </div>

              {/* Summary — removed total rent & total vehicle rent, added delivery */}
              <div style={{ padding: '10px 18px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))', gap: 8 }}>
                {[
                  { label: 'Rent Given', value: g.totalVehicleRent, color: '#f87171' },
                  { label: 'Labor', value: g.totalLabor },
                  { label: 'Advance', value: g.totalAdvance, color: '#22c55e' },
                ].map((s, i) => (
                  <div key={i} style={{ padding: '6px', background: 'rgba(0,0,0,0.06)', borderRadius: 6, textAlign: 'center' }}>
                    <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{s.label}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: s.color || 'var(--text-primary)' }}>₨ {(s.value || 0).toLocaleString()}</div>
                  </div>
                ))}
              </div>

              {/* Vouchers */}
              <div style={{ padding: '0 18px 14px' }}>
                {g.vouchers.map(v => {
                  const totalNet = (v.totalRent||0) + (v.totalLabor||0) + (v.totalBiltyCharges||0) + (v.totalTt||0) + (v.totalAdvance||0);
                  const del = v.deliveryCharges || 0;
                  const lt = v.laborTip || 0;
                  const gr = v.vehicleRent || 0;
                  return (
                  <div key={v.id} style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ fontWeight: 600 }}>#{v.id}</span>
                        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{v.city?.name}</span>
                        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{(v.bilties || []).length} bilties</span>
                      </div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: 13, fontWeight: 600, flexWrap: 'wrap' }}>
                          <span style={{ color: '#a5b4fc' }}>Net: ₨{totalNet.toLocaleString()}</span>
                          {del > 0 && <span style={{ color: '#ef4444' }}>− Del: {del.toLocaleString()}</span>}
                          {lt > 0 && <span style={{ color: '#ef4444' }}>− Tip: {lt.toLocaleString()}</span>}
                          {gr > 0 && <span style={{ color: '#ef4444' }}>− Given Rent: {gr.toLocaleString()}</span>}
                          <span style={{ color: 'var(--text-muted)' }}>=</span>
                        </div>
                        <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: 15 }}>₨ {(v.grandTotal || 0).toLocaleString()}</span>
                        <Link to={`/voucher/${v.id}`} className="btn-secondary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Eye size={13} /> View
                        </Link>
                      </div>
                    </div>
                  </div>
                  );
                })}
                {/* Totals bar */}
                <div style={{ marginTop: 10, padding: '10px 14px', borderRadius: 8, background: 'rgba(99,102,241,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700 }}>Total: {g.biltyCount} bilties</span>
                  <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--primary)' }}>₨ {g.grandTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
