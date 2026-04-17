import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { vouchersAPI } from '../services/api';
import { Truck, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export default function VoucherProceed() {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => { loadGrouped(); }, [date]);

  async function loadGrouped() {
    setLoading(true);
    try {
      const res = await vouchersAPI.groupedByVehicle({ date });
      setGroups(res.data.data || []);
    } catch (err) {
      toast.error('Failed to load grouped vouchers');
    } finally { setLoading(false); }
  }

  if (loading) return <div style={{ padding: 40, textAlign: 'center' }}>Loading...</div>;

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Proceed Vouchers</h1>
          <p className="page-subtitle">Vouchers grouped by vehicle — Day closed</p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input className="form-input" type="date" value={date} onChange={e => setDate(e.target.value)} style={{ width: 180 }} />
          <Link to="/vouchers" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <ArrowLeft size={16} /> Back
          </Link>
        </div>
      </div>

      {groups.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
          <Truck size={48} style={{ marginBottom: 12, opacity: 0.3 }} />
          <p>No day-closed vouchers found for this date.</p>
          <p style={{ fontSize: 13 }}>Close the day from Vouchers page first.</p>
        </div>
      ) : (
        groups.map((g, gi) => (
          <div key={gi} className="card" style={{ marginBottom: 24, borderTop: '4px solid var(--primary)' }}>
            {/* Vehicle Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 48, height: 48, borderRadius: 10, background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Truck size={24} color="var(--primary)" />
                </div>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>{g.vehicleNumber}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{g.driverName || 'No driver'} — {g.vouchers.length} voucher(s) — {g.biltyCount} bilties</div>
                </div>
              </div>
            </div>

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: 10, marginBottom: 16 }}>
              {[
                { label: 'Rent', value: g.totalRent },
                { label: 'Labor', value: g.totalLabor },
                { label: 'Commission', value: g.totalCommission },
                { label: 'TT', value: g.totalTt },
                { label: 'Bilty Chg.', value: g.totalBiltyCharges },
                { label: 'Advance', value: g.totalAdvance, color: 'var(--success)' },
              ].map((s, i) => (
                <div key={i} style={{ padding: '10px 8px', background: 'rgba(0,0,0,0.05)', borderRadius: 8, textAlign: 'center' }}>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>{s.label}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: s.color || 'var(--text-primary)' }}>₨ {(s.value || 0).toLocaleString()}</div>
                </div>
              ))}
            </div>

            {/* Vehicle Calculation */}
            <div style={{ padding: 16, background: 'rgba(99,102,241,0.04)', borderRadius: 10, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Total Rent</div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>₨ {(g.totalRent || 0).toLocaleString()}</div>
                  </div>
                  <div style={{ fontSize: 20, color: 'var(--text-muted)', alignSelf: 'center' }}>−</div>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Delivery</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#ef4444' }}>₨ {(g.totalDeliveryCharges || 0).toLocaleString()}</div>
                  </div>
                  <div style={{ fontSize: 20, color: 'var(--text-muted)', alignSelf: 'center' }}>−</div>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Vehicle Rent</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#ef4444' }}>₨ {(g.totalVehicleRent || 0).toLocaleString()}</div>
                  </div>
                  <div style={{ fontSize: 20, color: 'var(--text-muted)', alignSelf: 'center' }}>=</div>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Remaining</div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary)' }}>
                      ₨ {((g.totalRent || 0) - (g.totalDeliveryCharges || 0) - (g.totalVehicleRent || 0)).toLocaleString()}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Grand Total</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--primary)' }}>₨ {(g.grandTotal || 0).toLocaleString()}</div>
                </div>
              </div>
            </div>

            {/* Voucher list within this vehicle */}
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Voucher</th><th>City</th><th>Bilties</th><th>Rent</th><th>Labor</th><th>Commission</th><th>TT</th><th>Advance</th><th>Net</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {g.vouchers.map(v => (
                    <tr key={v.id}>
                      <td style={{ fontWeight: 500 }}>#{v.id}</td>
                      <td>{v.city?.name}</td>
                      <td>{(v.bilties || []).length}</td>
                      <td>₨ {(v.totalRent || 0).toLocaleString()}</td>
                      <td>₨ {(v.totalLabor || 0).toLocaleString()}</td>
                      <td>₨ {(v.totalCommission || 0).toLocaleString()}</td>
                      <td>₨ {(v.totalTt || 0).toLocaleString()}</td>
                      <td style={{ color: 'var(--success)' }}>₨ {(v.totalAdvance || 0).toLocaleString()}</td>
                      <td style={{ fontWeight: 700 }}>₨ {(v.grandTotal || 0).toLocaleString()}</td>
                      <td>
                        <Link to={`/voucher/${v.id}`} className="btn-secondary btn-sm">View</Link>
                      </td>
                    </tr>
                  ))}
                  {/* Totals Row */}
                  <tr style={{ fontWeight: 700, borderTop: '2px solid var(--border)', background: 'rgba(99,102,241,0.03)' }}>
                    <td colSpan="2">TOTAL</td>
                    <td>{g.biltyCount}</td>
                    <td>₨ {(g.totalRent || 0).toLocaleString()}</td>
                    <td>₨ {(g.totalLabor || 0).toLocaleString()}</td>
                    <td>₨ {(g.totalCommission || 0).toLocaleString()}</td>
                    <td>₨ {(g.totalTt || 0).toLocaleString()}</td>
                    <td style={{ color: 'var(--success)' }}>₨ {(g.totalAdvance || 0).toLocaleString()}</td>
                    <td style={{ color: 'var(--primary)' }}>₨ {(g.grandTotal || 0).toLocaleString()}</td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
