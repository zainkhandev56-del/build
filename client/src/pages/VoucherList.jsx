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
  const [detailPaidModal, setDetailPaidModal] = useState(null);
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
      const count = res.data.count || 0;
      if (count > 0) {
        toast.success(`Day closed! ${count} voucher(s) moved to admin.`);
      } else {
        toast.error('No closed vouchers to move. Close vouchers first from voucher detail.');
      }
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
          <button className={adminDate ? 'btn-secondary' : 'btn-primary'} onClick={() => setAdminDate('')} style={{ fontSize: 12, height: 36, whiteSpace: 'nowrap' }}>
            All Dates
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
          <p style={{ fontSize: 16 }}>{adminDate ? 'No day-closed vouchers for this date.' : 'No day-closed vouchers found.'}</p>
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
                <div style={{ display: 'flex', gap: 12, fontSize: 12, alignItems: 'center' }}>
                  <span style={{ color: '#7dd3fc' }}>Labor: <b>₨{(g.totalLabor||0).toLocaleString()}</b></span>
                  <span style={{ color: '#4ade80' }}>Advance: <b>₨{(g.totalAdvance||0).toLocaleString()}</b></span>
                  <span style={{ fontWeight: 700, color: '#22c55e' }}>Total: <b>₨{((g.totalRent||0)+(g.totalLabor||0)+(g.totalBiltyCharges||0)+(g.totalTt||0)+(g.totalAdvance||0)).toLocaleString()}</b></span>
                </div>
              </div>

              {/* Vehicle Summary — structured breakdown */}
              {(() => {
                const R = g.totalRent||0, D = g.totalDeliveryCharges||0, C = g.totalCommission||0, G = g.totalVehicleRent||0;
                const L = g.totalLabor||0, TT = g.totalTt||0, BB = g.totalBiltyCharges||0, A = g.totalAdvance||0;
                const paidTotal = (g.vouchers||[]).reduce((s,v) => s + (v.bilties||[]).filter(b=>b.isPaid).reduce((ss,b) => ss+(b.rent||0)+(b.labor||0)+(b.biltyCharges||0)+(b.tt||0)+(b.advance||0), 0), 0);
                const rentWithPaid = R + paidTotal;
                const afterDel = rentWithPaid - D, afterComm = afterDel - C;
                const profitByRent = rentWithPaid - D - C - G;
                const totalNet = R + L + BB + TT + A;
                const remainingNet = totalNet - D - C - G;
                const totalProfit = profitByRent + BB + TT;
                return (
                  <div style={{ padding: '12px 16px' }}>
                    {/* Summary chips */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(85px, 1fr))', gap: 6, marginBottom: 10 }}>
                      {[
                        { l: 'Rent w/ Paid', v: rentWithPaid, c: '#a5b4fc', hi: true },
                        { l: 'Delivery', v: D, c: '#ef4444' },
                        { l: 'After Del.', v: afterDel, c: '#a5b4fc' },
                        { l: 'Commission', v: C, c: '#f87171' },
                        { l: 'After Comm.', v: afterComm, c: '#a5b4fc' },
                        { l: 'Given Rent', v: G, c: '#ef4444' },
                        { l: 'Profit by Rent', v: profitByRent, c: '#fbbf24', hi: true },
                        { l: 'Labor', v: L, c: '#7dd3fc' },
                        { l: 'TT', v: TT, c: '#86efac' },
                        { l: 'BB', v: BB, c: '#fcd34d' },
                        { l: 'Advance', v: A, c: '#4ade80' },
                        { l: 'Total Net', v: totalNet, c: 'var(--primary)', hi: true },
                        { l: 'Remaining Net', v: remainingNet, c: '#22c55e', hi: true },
                      ].map((s, i) => (
                        <div key={i} style={{ padding: '5px 8px', borderRadius: 6, background: s.hi ? `${s.c}15` : 'rgba(0,0,0,0.06)', border: s.hi ? `1px solid ${s.c}30` : 'none', textAlign: 'center' }}>
                          <div style={{ fontSize: 7, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.3px' }}>{s.l}</div>
                          <div style={{ fontSize: s.hi ? 13 : 11, fontWeight: 700, color: s.c }}>₨{(s.v||0).toLocaleString()}</div>
                        </div>
                      ))}
                    </div>
                    {/* Profit formula */}
                    <div style={{ padding: '10px 14px', borderRadius: 10, background: 'linear-gradient(135deg, rgba(34,197,94,0.06), rgba(99,102,241,0.04))', border: '1px solid rgba(34,197,94,0.15)' }}>
                      <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Company Profit</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', fontSize: 12 }}>
                        <span>₨{rentWithPaid.toLocaleString()}</span>
                        <span style={{ color: '#ef4444' }}>− ₨{D.toLocaleString()}</span>
                        <span style={{ color: '#ef4444' }}>− ₨{C.toLocaleString()}</span>
                        <span style={{ color: '#ef4444' }}>− ₨{G.toLocaleString()}</span>
                        <span style={{ color: 'var(--text-muted)' }}>=</span>
                        <span style={{ fontWeight: 700, color: '#fbbf24' }}>₨{profitByRent.toLocaleString()}</span>
                        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>(Rent Profit)</span>
                        <span style={{ color: '#fcd34d' }}>+ BB ₨{BB.toLocaleString()}</span>
                        <span style={{ color: '#86efac' }}>+ TT ₨{TT.toLocaleString()}</span>
                        <span style={{ color: 'var(--text-muted)' }}>=</span>
                        <span style={{ fontWeight: 800, fontSize: 15, color: '#22c55e', padding: '2px 10px', borderRadius: 6, background: 'rgba(34,197,94,0.1)' }}>
                          ₨{totalProfit.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Voucher Table */}
              <div style={{ padding: '0 20px 16px' }}>
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr style={{ fontSize: 10 }}>
                        <th>ID</th><th>City</th><th>Bilties</th>
                        <th>Rent w/ Paid</th><th>Delivery</th><th>After Del.</th>
                        <th>Comm.</th><th>After Comm.</th><th>Given</th>
                        <th style={{ color: '#fbbf24' }}>Profit</th>
                        <th>Labor</th><th>TT</th><th>BB</th><th>Adv.</th>
                        <th style={{ color: '#22c55e' }}>Total Net</th>
                        <th style={{ color: '#4ade80' }}>Remaining</th><th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {g.vouchers.map(v => {
                        const rent = v.totalRent||0;
                        const del = v.deliveryCharges||0;
                        const comm = v.totalCommission||0;
                        const given = v.vehicleRent||0;
                        const labor = v.totalLabor||0;
                        const tt = v.totalTt||0;
                        const bb = v.totalBiltyCharges||0;
                        const adv = v.totalAdvance||0;
                        const paidTotal = (v.bilties||[]).filter(b=>b.isPaid).reduce((s,b) => s+(b.rent||0)+(b.labor||0)+(b.biltyCharges||0)+(b.tt||0)+(b.advance||0), 0);
                        const rentWPaid = rent + paidTotal;
                        const afterDel = rentWPaid - del;
                        const afterComm = afterDel - comm;
                        const profit = rentWPaid - del - comm - given;
                        const totalNet = rent + labor + bb + tt + adv;
                        const remaining = totalNet - del - comm - given;
                        return (
                        <tr key={v.id}>
                          <td style={{ fontWeight: 600 }}>#{v.id}</td>
                          <td>{v.city?.name}</td>
                          <td>{(v.bilties || []).length}</td>
                          <td style={{ color: '#a5b4fc' }}>₨{rentWPaid.toLocaleString()}</td>
                          <td style={{ color: '#ef4444' }}>₨{del.toLocaleString()}</td>
                          <td style={{ color: '#a5b4fc' }}>₨{afterDel.toLocaleString()}</td>
                          <td style={{ color: '#f87171' }}>₨{comm.toLocaleString()}</td>
                          <td style={{ color: '#a5b4fc' }}>₨{afterComm.toLocaleString()}</td>
                          <td style={{ color: '#ef4444' }}>₨{given.toLocaleString()}</td>
                          <td style={{ fontWeight: 700, color: '#fbbf24' }}>₨{profit.toLocaleString()}</td>
                          <td style={{ color: '#7dd3fc' }}>₨{labor.toLocaleString()}</td>
                          <td style={{ color: '#86efac' }}>₨{tt.toLocaleString()}</td>
                          <td style={{ color: '#fcd34d' }}>₨{bb.toLocaleString()}</td>
                          <td style={{ color: '#4ade80' }}>₨{adv.toLocaleString()}</td>
                          <td style={{ fontWeight: 700, color: '#22c55e' }}>₨{totalNet.toLocaleString()}</td>
                          <td style={{ fontWeight: 700, color: '#4ade80' }}>₨{remaining.toLocaleString()}</td>
                          <td><Link to={`/voucher/${v.id}`} className="btn-secondary btn-sm"><Eye size={13} /></Link></td>
                        </tr>);
                      })}
                      {/* Totals */}
                      {(() => {
                        const tRent=g.totalRent||0, tDel=g.totalDeliveryCharges||0, tComm=g.totalCommission||0, tGiven=g.totalVehicleRent||0;
                        const tLabor=g.totalLabor||0, tTT=g.totalTt||0, tBB=g.totalBiltyCharges||0, tAdv=g.totalAdvance||0;
                        const tPaid=(g.vouchers||[]).reduce((s,v) => s+(v.bilties||[]).filter(b=>b.isPaid).reduce((ss,b) => ss+(b.rent||0)+(b.labor||0)+(b.biltyCharges||0)+(b.tt||0)+(b.advance||0),0),0);
                        const tRentWPaid=tRent+tPaid;
                        const tAfterDel=tRentWPaid-tDel, tAfterComm=tAfterDel-tComm;
                        const tProfit=tRentWPaid-tDel-tComm-tGiven;
                        const tNet=tRent+tLabor+tBB+tTT+tAdv;
                        const tRemaining=tNet-tDel-tComm-tGiven;
                        return (
                      <tr style={{ fontWeight: 700, background: 'rgba(99,102,241,0.04)', borderTop: '2px solid var(--border)' }}>
                        <td colSpan="2">TOTAL</td>
                        <td>{g.biltyCount}</td>
                        <td style={{ color: '#a5b4fc' }}>₨{tRentWPaid.toLocaleString()}</td>
                        <td style={{ color: '#ef4444' }}>₨{tDel.toLocaleString()}</td>
                        <td style={{ color: '#a5b4fc' }}>₨{tAfterDel.toLocaleString()}</td>
                        <td style={{ color: '#f87171' }}>₨{tComm.toLocaleString()}</td>
                        <td style={{ color: '#a5b4fc' }}>₨{tAfterComm.toLocaleString()}</td>
                        <td style={{ color: '#ef4444' }}>₨{tGiven.toLocaleString()}</td>
                        <td style={{ fontWeight: 700, color: '#fbbf24' }}>₨{tProfit.toLocaleString()}</td>
                        <td style={{ color: '#7dd3fc' }}>₨{tLabor.toLocaleString()}</td>
                        <td style={{ color: '#86efac' }}>₨{tTT.toLocaleString()}</td>
                        <td style={{ color: '#fcd34d' }}>₨{tBB.toLocaleString()}</td>
                        <td style={{ color: '#4ade80' }}>₨{tAdv.toLocaleString()}</td>
                        <td style={{ color: '#22c55e' }}>₨{tNet.toLocaleString()}</td>
                        <td style={{ color: '#4ade80' }}>₨{tRemaining.toLocaleString()}</td>
                        <td></td>
                      </tr>);
                      })()}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ))}

          {/* ═══ Day-wise Report — Sum of all vehicles ═══ */}
          {adminGroups.length > 0 && (() => {
            let dR=0,dD=0,dC=0,dG=0,dL=0,dTT=0,dBB=0,dA=0,dPaid=0;
            const paidBiltyList = [];
            adminGroups.forEach(g => {
              dR+=g.totalRent||0; dD+=g.totalDeliveryCharges||0; dC+=g.totalCommission||0;
              dG+=g.totalVehicleRent||0; dL+=g.totalLabor||0; dTT+=g.totalTt||0;
              dBB+=g.totalBiltyCharges||0; dA+=g.totalAdvance||0;
              (g.vouchers||[]).forEach(v => (v.bilties||[]).forEach(b => {
                if (b.isPaid) { dPaid += (b.rent||0)+(b.labor||0)+(b.biltyCharges||0)+(b.tt||0)+(b.advance||0); paidBiltyList.push(b); }
              }));
            });
            const profitByRent = dR - dD - dC - dG;
            const totalProfit = profitByRent + dBB + dTT;
            const totalNet = dR + dL + dBB + dTT + dA;
            const remaining = totalNet - dD - dC - dG;

            return (
              <div style={{ marginTop: 24, borderRadius: 14, border: '2px solid var(--primary)', background: 'var(--bg-card)', overflow: 'hidden' }}>
                <div style={{ padding: '16px 20px', background: 'rgba(99,102,241,0.06)', borderBottom: '1px solid var(--border)' }}>
                  <h3 style={{ margin: 0, fontSize: 18, color: 'var(--text-primary)' }}>Daily Report — {adminDate || 'All Dates'}</h3>
                  <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--text-muted)' }}>Combined data of all {adminGroups.length} vehicles</p>
                </div>

                <div style={{ padding: '16px 20px' }}>
                  {/* Paid amount — clickable */}
                  {dPaid > 0 && (
                    <div onClick={() => setDetailPaidModal(paidBiltyList)} style={{ cursor: 'pointer', marginBottom: 12, padding: '10px 16px', borderRadius: 8, background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 13, color: '#4ade80' }}>Total Paid Amount <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>(click for details)</span></span>
                      <span style={{ fontSize: 18, fontWeight: 800, color: '#22c55e' }}>₨ {dPaid.toLocaleString()}</span>
                    </div>
                  )}

                  {/* Summary grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 10, marginBottom: 16 }}>
                    {[
                      { l: 'Total Rent (w/ Paid)', v: dR, c: '#a5b4fc', highlight: true },
                      { l: 'Profit by Rent', v: profitByRent, c: '#fbbf24', highlight: true },
                      { l: 'Total Company Profit', v: totalProfit, c: '#22c55e', highlight: true },
                      { l: 'Total Delivery', v: dD, c: '#ef4444' },
                      { l: 'Commission', v: dC, c: '#f87171' },
                      { l: 'Labor', v: dL, c: '#7dd3fc' },
                      { l: 'BB', v: dBB, c: '#fcd34d' },
                      { l: 'TT', v: dTT, c: '#86efac' },
                      { l: 'Advance', v: dA, c: '#4ade80' },
                      { l: 'Remaining Net', v: remaining, c: '#22c55e', highlight: true },
                    ].map((s, i) => (
                      <div key={i} style={{
                        padding: '10px 12px', borderRadius: 10, textAlign: 'center',
                        background: s.highlight ? `${s.c}12` : 'rgba(0,0,0,0.06)',
                        border: s.highlight ? `1px solid ${s.c}30` : '1px solid var(--border)',
                      }}>
                        <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 4 }}>{s.l}</div>
                        <div style={{ fontSize: s.highlight ? 18 : 15, fontWeight: 700, color: s.c }}>₨ {(s.v||0).toLocaleString()}</div>
                      </div>
                    ))}
                  </div>

                  {/* Profit formula */}
                  <div style={{ padding: '10px 14px', borderRadius: 8, background: 'rgba(34,197,94,0.04)', border: '1px dashed rgba(34,197,94,0.2)', fontSize: 12, color: 'var(--text-muted)' }}>
                    <b style={{ color: 'var(--text-primary)' }}>Profit Formula:</b>{' '}
                    Rent ₨{dR.toLocaleString()} − Delivery ₨{dD.toLocaleString()} − Commission ₨{dC.toLocaleString()} − Given ₨{dG.toLocaleString()} = <b style={{ color: '#fbbf24' }}>₨{profitByRent.toLocaleString()}</b> (Rent Profit) + BB ₨{dBB.toLocaleString()} + TT ₨{dTT.toLocaleString()} = <b style={{ color: '#22c55e', fontSize: 14 }}>₨{totalProfit.toLocaleString()} Total Profit</b>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Paid bilties detail modal */}
      {detailPaidModal && (
        <div className="modal-overlay" onClick={() => setDetailPaidModal(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 750, maxHeight: '80vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16 }}>Paid Bilties Detail ({detailPaidModal.length})</h3>
              <button className="btn-secondary btn-sm" onClick={() => setDetailPaidModal(null)}>✕</button>
            </div>
            <div className="table-wrapper">
              <table>
                <thead><tr><th>Bilty#</th><th>Party</th><th>Item</th><th>Rent</th><th>Labor</th><th>BB</th><th>TT</th><th>Adv</th><th style={{ color: '#22c55e' }}>Net</th></tr></thead>
                <tbody>
                  {detailPaidModal.map(b => {
                    const net = (b.rent||0)+(b.labor||0)+(b.biltyCharges||0)+(b.tt||0)+(b.advance||0);
                    return (
                      <tr key={b.id}>
                        <td style={{ fontWeight: 600 }}>{b.biltyNumber}</td>
                        <td>{b.party?.name}</td>
                        <td>{b.item?.name}</td>
                        <td>₨{(b.rent||0).toLocaleString()}</td>
                        <td>₨{(b.labor||0).toLocaleString()}</td>
                        <td>₨{(b.biltyCharges||0).toLocaleString()}</td>
                        <td>₨{(b.tt||0).toLocaleString()}</td>
                        <td>₨{(b.advance||0).toLocaleString()}</td>
                        <td style={{ fontWeight: 700, color: '#22c55e' }}>₨{net.toLocaleString()}</td>
                      </tr>
                    );
                  })}
                  <tr style={{ fontWeight: 700, borderTop: '2px solid var(--border)' }}>
                    <td colSpan="3">TOTAL</td>
                    <td>₨{detailPaidModal.reduce((s,b)=>s+(b.rent||0),0).toLocaleString()}</td>
                    <td>₨{detailPaidModal.reduce((s,b)=>s+(b.labor||0),0).toLocaleString()}</td>
                    <td>₨{detailPaidModal.reduce((s,b)=>s+(b.biltyCharges||0),0).toLocaleString()}</td>
                    <td>₨{detailPaidModal.reduce((s,b)=>s+(b.tt||0),0).toLocaleString()}</td>
                    <td>₨{detailPaidModal.reduce((s,b)=>s+(b.advance||0),0).toLocaleString()}</td>
                    <td style={{ color: '#22c55e' }}>₨{detailPaidModal.reduce((s,b)=>s+(b.rent||0)+(b.labor||0)+(b.biltyCharges||0)+(b.tt||0)+(b.advance||0),0).toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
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
