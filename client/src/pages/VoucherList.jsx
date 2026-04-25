import { useEffect, useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { vouchersAPI, citiesAPI, biltiesAPI } from '../services/api';
import { FolderOpen, Search, Edit, Filter, Clock, ArrowRight, Truck, DollarSign, X, Eye } from 'lucide-react';
import Pagination from '../components/Pagination';
import ConfirmModal from '../components/ConfirmModal';
import toast from 'react-hot-toast';

export default function VoucherList({ isAdmin }) {
  const navigate = useNavigate();
  const [vouchers, setVouchers] = useState([]);
  const [cities, setCities] = useState([]);
  const [filters, setFilters] = useState({ cityId: '', status: '', dateFrom: '', dateTo: '', biltySearch: '' });
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [closingDay, setClosingDay] = useState(false);

  // Admin: grouped view + paid bilties
  const [adminGroups, setAdminGroups] = useState([]);
  const [adminDate, setAdminDate] = useState(new Date().toISOString().split('T')[0]);
  const [adminLoading, setAdminLoading] = useState(false);
  const [showPaidBilties, setShowPaidBilties] = useState(false);
  const [paidBilties, setPaidBilties] = useState([]);

  function loadVouchers() {
    setLoading(true);
    const params = { page: currentPage, limit: pageSize };
    if (filters.biltySearch) params.biltySearch = filters.biltySearch;
    if (filters.cityId) params.cityId = filters.cityId;

    // Operator: only OPEN, non-day-closed
    params.status = 'OPEN';
    params.dayCloseStatus = 'pending';

    vouchersAPI.list(params).then(res => {
      setVouchers(res.data.data);
      setTotalPages(res.data.totalPages);
      setTotalRecords(res.data.total);
      setLoading(false);
    }).catch(e => { console.error(e); setLoading(false); });
  }

  // Admin: load grouped vouchers
  async function loadAdminData() {
    setAdminLoading(true);
    try {
      const res = await vouchersAPI.groupedByVehicle({ date: adminDate });
      setAdminGroups(res.data.data || []);
    } catch { toast.error('Failed to load vouchers'); }
    finally { setAdminLoading(false); }
  }

  async function loadPaidBilties() {
    try {
      const res = await biltiesAPI.listPaid({ date: adminDate });
      setPaidBilties(res.data.data || []);
      setShowPaidBilties(true);
    } catch { toast.error('Failed to load paid bilties'); }
  }

  useEffect(() => {
    citiesAPI.list({ paginate: false }).then(res => setCities((res.data?.data || []).filter(c => c.isActive !== false)));
  }, []);

  useEffect(() => { setCurrentPage(1); }, [filters]);
  useEffect(() => {
    if (isAdmin) return;
    const timer = setTimeout(loadVouchers, 400);
    return () => clearTimeout(timer);
  }, [filters, currentPage, pageSize, isAdmin]);

  useEffect(() => {
    if (isAdmin) loadAdminData();
  }, [isAdmin, adminDate]);

  function handleFilter(e) { setFilters({ ...filters, [e.target.name]: e.target.value }); }

  async function handleCancel(reason) {
    if (!reason || !cancelTarget) return;
    try {
      await vouchersAPI.cancel(cancelTarget, reason);
      toast.success('Voucher cancelled');
      setCancelTarget(null);
      if (isAdmin) loadAdminData(); else loadVouchers();
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
  }

  async function handleCloseDay() {
    if (!window.confirm('Close day? All CLOSED vouchers will move to admin view.')) return;
    setClosingDay(true);
    try {
      const res = await vouchersAPI.closeDay();
      toast.success(`Day closed! ${res.data.count} voucher(s) moved.`);
      loadVouchers();
    } catch (err) { toast.error(err.response?.data?.error || 'Failed to close day'); }
    finally { setClosingDay(false); }
  }

  // Operator: group vouchers by vehicle for card display
  const operatorGroups = useMemo(() => {
    const groups = {};
    vouchers.forEach(v => {
      if (!groups[v.vehicleNumber]) {
        groups[v.vehicleNumber] = { vehicleNumber: v.vehicleNumber, driverName: v.driverName, vouchers: [], totalLabor: 0, totalAdvance: 0, grandTotal: 0, biltyCount: 0 };
      }
      const g = groups[v.vehicleNumber];
      g.vouchers.push(v);
      g.totalLabor += v.totalLabor || 0;
      g.totalAdvance += v.totalAdvance || 0;
      g.grandTotal += v.grandTotal || 0;
      g.biltyCount += (v.bilties || []).length;
    });
    return Object.values(groups);
  }, [vouchers]);

  // ═══════════════════════════════════════
  // OPERATOR VIEW
  // ═══════════════════════════════════════
  if (!isAdmin) {
    return (
      <div>
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 className="page-title">Vouchers</h1>
            <p className="page-subtitle">{totalRecords} open voucher{totalRecords !== 1 ? 's' : ''} today</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn-secondary" onClick={handleCloseDay} disabled={closingDay} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Clock size={16} /> {closingDay ? 'Closing...' : 'Close Day'}
            </button>
            <button className="btn-secondary" onClick={() => navigate('/vouchers/proceed')} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              Proceed Vouchers <ArrowRight size={16} />
            </button>
            <Link to="/voucher/new" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>+ Generate Voucher</Link>
          </div>
        </div>

        {/* Full width search + city filter */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 20, alignItems: 'stretch' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 0 }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
            <input className="form-input" name="biltySearch" value={filters.biltySearch} onChange={handleFilter}
              placeholder="Search by bilty number..." style={{ paddingLeft: 36, width: '100%', fontSize: 14, height: '100%' }} />
          </div>
          <select className="form-select" name="cityId" value={filters.cityId} onChange={handleFilter} style={{ width: 200, flexShrink: 0 }}>
            <option value="">All Cities</option>
            {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>Loading...</div>
        ) : vouchers.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 50, color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <FolderOpen size={48} style={{ opacity: 0.2 }} />
            <p style={{ fontSize: 16, margin: 0 }}>No open vouchers</p>
            <Link to="/voucher/new" className="btn-primary" style={{ textDecoration: 'none' }}>Generate First Voucher</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {operatorGroups.map(g => (
              <div key={g.vehicleNumber} style={{ borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-card)', overflow: 'hidden' }}>
                {/* Vehicle Header */}
                <div style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(99,102,241,0.04)', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Truck size={20} color="var(--primary)" />
                    <span style={{ fontSize: 16, fontWeight: 700 }}>{g.vehicleNumber}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{g.driverName || ''}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Labor</div>
                      <div style={{ fontSize: 14, fontWeight: 700 }}>₨ {g.totalLabor.toLocaleString()}</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Advance</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: '#22c55e' }}>₨ {g.totalAdvance.toLocaleString()}</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Total</div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--primary)' }}>₨ {g.grandTotal.toLocaleString()}</div>
                    </div>
                  </div>
                </div>
                {/* Vouchers table */}
                <div style={{ padding: '0 8px 8px' }}>
                  <div className="table-wrapper" style={{ margin: 0 }}>
                    <table>
                      <thead>
                        <tr>
                          <th>ID</th><th>City</th><th>Bilties</th><th>Rent</th><th>Labor</th>
                          <th>B.Chg</th><th>TT</th><th>Comm.</th><th>Adv.</th><th style={{ color: '#22c55e' }}>Total</th><th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {g.vouchers.map(v => (
                          <tr key={v.id}>
                            <td style={{ fontWeight: 600 }}>#{v.id}</td>
                            <td>{v.city?.name}</td>
                            <td>{(v.bilties || []).length}</td>
                            <td>₨ {(v.totalRent || 0).toLocaleString()}</td>
                            <td>₨ {(v.totalLabor || 0).toLocaleString()}</td>
                            <td>₨ {(v.totalBiltyCharges || 0).toLocaleString()}</td>
                            <td>₨ {(v.totalTt || 0).toLocaleString()}</td>
                            <td>₨ {(v.totalCommission || 0).toLocaleString()}</td>
                            <td style={{ color: '#22c55e' }}>₨ {(v.totalAdvance || 0).toLocaleString()}</td>
                            <td style={{ fontWeight: 700, color: '#22c55e' }}>₨ {(v.grandTotal || 0).toLocaleString()}</td>
                            <td>
                              <Link to={`/voucher/${v.id}`} className="btn-secondary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                <Edit size={13} /> Edit
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ═══════════════════════════════════════
  // ADMIN VIEW — Day-closed grouped by vehicle
  // ═══════════════════════════════════════
  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Vouchers — Admin</h1>
          <p className="page-subtitle">Day-closed vouchers grouped by vehicle</p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button className="btn-secondary" onClick={loadPaidBilties} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <DollarSign size={14} /> Paid Bilties
          </button>
          <input className="form-input" type="date" value={adminDate} onChange={e => setAdminDate(e.target.value)} style={{ width: 170 }} />
          <Link to="/voucher/new" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>+ Generate Voucher</Link>
        </div>
      </div>

      {adminLoading ? (
        <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>Loading...</div>
      ) : adminGroups.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 50, color: 'var(--text-muted)' }}>
          <Truck size={48} style={{ opacity: 0.2, marginBottom: 12 }} />
          <p style={{ fontSize: 16 }}>No day-closed vouchers for this date.</p>
          <p style={{ fontSize: 13 }}>Operator must close the day first.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {adminGroups.map((g, gi) => (
            <div key={gi} style={{ borderRadius: 14, border: '1px solid var(--border)', background: 'var(--bg-card)', overflow: 'hidden', borderTop: '4px solid var(--primary)' }}>
              {/* Vehicle Header */}
              <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Truck size={22} color="var(--primary)" />
                  </div>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 700 }}>{g.vehicleNumber}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{g.driverName || 'No driver'} — {g.vouchers.length} voucher(s) — {g.biltyCount} bilties</div>
                  </div>
                </div>
              </div>

              {/* Summary Cards */}
              <div style={{ padding: '12px 20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: 8 }}>
                {[
                  { label: 'Rent', value: g.totalRent },
                  { label: 'Labor', value: g.totalLabor },
                  { label: 'Commission', value: g.totalCommission },
                  { label: 'TT', value: g.totalTt },
                  { label: 'Bilty Chg.', value: g.totalBiltyCharges },
                  { label: 'Advance', value: g.totalAdvance, color: '#22c55e' },
                  { label: 'Net Amount', value: g.grandTotal, color: 'var(--primary)', bold: true },
                ].map((s, i) => (
                  <div key={i} style={{ padding: '8px 6px', background: 'rgba(0,0,0,0.06)', borderRadius: 8, textAlign: 'center' }}>
                    <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</div>
                    <div style={{ fontSize: s.bold ? 16 : 14, fontWeight: 700, color: s.color || 'var(--text-primary)' }}>₨ {(s.value || 0).toLocaleString()}</div>
                  </div>
                ))}
              </div>

              {/* Vehicle Calculation Bar */}
              <div style={{ margin: '0 20px 12px', padding: 14, borderRadius: 10, background: 'linear-gradient(135deg, rgba(99,102,241,0.06), rgba(118,75,162,0.06))', border: '1px solid rgba(99,102,241,0.12)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Total Rent</div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>₨ {(g.totalRent || 0).toLocaleString()}</div>
                  </div>
                  <span style={{ fontSize: 18, color: 'var(--text-muted)' }}>−</span>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Delivery</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#ef4444' }}>₨ {(g.totalDeliveryCharges || 0).toLocaleString()}</div>
                  </div>
                  <span style={{ fontSize: 18, color: 'var(--text-muted)' }}>−</span>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Vehicle Rent</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#ef4444' }}>₨ {(g.totalVehicleRent || 0).toLocaleString()}</div>
                  </div>
                  <span style={{ fontSize: 18, color: 'var(--text-muted)' }}>=</span>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Remaining</div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--primary)' }}>
                      ₨ {((g.totalRent || 0) - (g.totalDeliveryCharges || 0) - (g.totalVehicleRent || 0)).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Voucher Table */}
              <div style={{ padding: '0 20px 16px' }}>
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Voucher</th><th>City</th><th>Bilties</th><th>Rent</th><th>Labor</th><th>Comm.</th><th>TT</th><th>Adv.</th><th>Net</th><th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {g.vouchers.map(v => (
                        <tr key={v.id}>
                          <td style={{ fontWeight: 600 }}>#{v.id}</td>
                          <td>{v.city?.name}</td>
                          <td>{(v.bilties || []).length}</td>
                          <td>₨ {(v.totalRent || 0).toLocaleString()}</td>
                          <td>₨ {(v.totalLabor || 0).toLocaleString()}</td>
                          <td>₨ {(v.totalCommission || 0).toLocaleString()}</td>
                          <td>₨ {(v.totalTt || 0).toLocaleString()}</td>
                          <td style={{ color: '#22c55e' }}>₨ {(v.totalAdvance || 0).toLocaleString()}</td>
                          <td style={{ fontWeight: 700 }}>₨ {(v.grandTotal || 0).toLocaleString()}</td>
                          <td>
                            <div style={{ display: 'flex', gap: 4 }}>
                              <Link to={`/voucher/${v.id}`} className="btn-secondary btn-sm"><Eye size={13} /></Link>
                              {v.status !== 'CANCELLED' && (
                                <button onClick={() => setCancelTarget(v.id)} className="btn-danger btn-sm" style={{ fontSize: 11 }}>Cancel</button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                      {/* Totals */}
                      <tr style={{ fontWeight: 700, background: 'rgba(99,102,241,0.04)', borderTop: '2px solid var(--border)' }}>
                        <td colSpan="2">TOTAL</td>
                        <td>{g.biltyCount}</td>
                        <td>₨ {(g.totalRent || 0).toLocaleString()}</td>
                        <td>₨ {(g.totalLabor || 0).toLocaleString()}</td>
                        <td>₨ {(g.totalCommission || 0).toLocaleString()}</td>
                        <td>₨ {(g.totalTt || 0).toLocaleString()}</td>
                        <td style={{ color: '#22c55e' }}>₨ {(g.totalAdvance || 0).toLocaleString()}</td>
                        <td style={{ color: 'var(--primary)' }}>₨ {(g.grandTotal || 0).toLocaleString()}</td>
                        <td></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {cancelTarget && (
        <ConfirmModal title="Cancel Voucher" message={`Cancel Voucher #${cancelTarget}? This cannot be undone.`}
          showInput inputLabel="Reason" inputPlaceholder="Enter reason..."
          onConfirm={handleCancel} onCancel={() => setCancelTarget(null)} />
      )}

      {/* Paid Bilties Modal */}
      {showPaidBilties && (
        <div className="modal-overlay" onClick={() => setShowPaidBilties(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 700, maxHeight: '80vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <DollarSign size={18} color="#22c55e" /> Paid Bilties — {new Date(adminDate).toLocaleDateString()}
              </h3>
              <button className="btn-secondary btn-sm" onClick={() => setShowPaidBilties(false)}><X size={14} /></button>
            </div>
            {paidBilties.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No paid bilties for this date.</div>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr><th>Bilty #</th><th>Party</th><th>Item</th><th>Qty</th><th>Rent</th><th>Labor</th><th>Voucher</th></tr>
                  </thead>
                  <tbody>
                    {paidBilties.map(b => (
                      <tr key={b.id}>
                        <td style={{ fontWeight: 500 }}>{b.biltyNumber}</td>
                        <td>{b.party?.name}</td>
                        <td>{b.item?.name}</td>
                        <td>{b.quantity}</td>
                        <td>₨ {(b.rent || 0).toLocaleString()}</td>
                        <td>₨ {(b.labor || 0).toLocaleString()}</td>
                        <td>{b.voucherId ? `#${b.voucherId}` : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
