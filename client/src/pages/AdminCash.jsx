import { useEffect, useState } from 'react';
import { cashAPI } from '../services/api';
import { MapPin, Filter, X, DollarSign, CheckCircle } from 'lucide-react';
import Pagination from '../components/Pagination';
import toast from 'react-hot-toast';

export default function AdminCash() {
  // City-first view
  const [citySummaries, setCitySummaries] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [loading, setLoading] = useState(true);

  // Drill-down data
  const [records, setRecords] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [totalPages, setTotalPages] = useState(1);

  // Filters
  const [showFilters, setShowFilters] = useState(false);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Payment modal
  const [paymentModal, setPaymentModal] = useState(null);
  const [paymentForm, setPaymentForm] = useState({ amount: '', paymentMethod: 'CASH', remarks: '', paymentDate: new Date().toISOString().split('T')[0] });
  const [savingPayment, setSavingPayment] = useState(false);

  // Load city summaries
  useEffect(() => { loadCitySummaries(); }, [dateFrom, dateTo]);

  async function loadCitySummaries() {
    setLoading(true);
    try {
      const params = {};
      if (dateFrom) params.dateFrom = dateFrom;
      if (dateTo) params.dateTo = dateTo;
      const res = await cashAPI.byCity(params);
      setCitySummaries(res.data.data || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load cash data');
    } finally { setLoading(false); }
  }

  // Load drill-down when city selected
  useEffect(() => {
    if (!selectedCity) return;
    loadRecords();
  }, [selectedCity, currentPage, pageSize, statusFilter, dateFrom, dateTo]);

  async function loadRecords() {
    try {
      const params = { page: currentPage, limit: pageSize, cityId: selectedCity };
      if (statusFilter) params.status = statusFilter;
      if (dateFrom) params.dateFrom = dateFrom;
      if (dateTo) params.dateTo = dateTo;
      const res = await cashAPI.list(params);
      setRecords(res.data.data || []);
      setTotalPages(res.data.totalPages || 1);
    } catch {
      toast.error('Failed to load records');
    }
  }

  async function handleAddPayment() {
    if (!paymentModal) return;
    if (!paymentForm.amount || parseFloat(paymentForm.amount) <= 0) return toast.error('Please enter a valid payment amount');
    if (!paymentForm.paymentDate) return toast.error('Please select payment date');
    setSavingPayment(true);
    try {
      await cashAPI.addPayment(paymentModal.id, {
        amount: parseFloat(paymentForm.amount),
        paymentMethod: paymentForm.paymentMethod,
        remarks: paymentForm.remarks,
        paymentDate: paymentForm.paymentDate,
      });
      toast.success('Payment added!');
      setPaymentModal(null);
      setPaymentForm({ amount: '', paymentMethod: 'CASH', remarks: '', paymentDate: new Date().toISOString().split('T')[0] });
      loadRecords();
      loadCitySummaries();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed');
    } finally { setSavingPayment(false); }
  }

  function handleCityClick(cityId) {
    setSelectedCity(selectedCity === cityId ? null : cityId);
    setCurrentPage(1);
    setStatusFilter('');
  }

  const selectedCityData = citySummaries.find(c => c.cityId === selectedCity);

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Cash & Recovery</h1>
          <p className="page-subtitle">{citySummaries.length} cities</p>
        </div>
        <button className="btn-secondary" onClick={() => setShowFilters(!showFilters)} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Filter size={14} /> Filters
        </button>
      </div>

      {/* Collapsible Filters */}
      {showFilters && (
        <div className="card" style={{ marginBottom: 20, padding: 16 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap' }}>
            <div className="form-group" style={{ minWidth: 150 }}>
              <label className="form-label" style={{ fontSize: 12 }}>From</label>
              <input className="form-input" type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
            </div>
            <div className="form-group" style={{ minWidth: 150 }}>
              <label className="form-label" style={{ fontSize: 12 }}>To</label>
              <input className="form-input" type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} />
            </div>
            {(dateFrom || dateTo) && (
              <button className="btn-secondary btn-sm" onClick={() => { setDateFrom(''); setDateTo(''); }} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <X size={12} /> Clear
              </button>
            )}
          </div>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>Loading...</div>
      ) : (
        <>
          {/* City Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, marginBottom: 24 }}>
            {citySummaries.map(c => (
              <div
                key={c.cityId}
                onClick={() => handleCityClick(c.cityId)}
                style={{
                  padding: 20, borderRadius: 12, cursor: 'pointer',
                  border: selectedCity === c.cityId ? '2px solid var(--primary)' : '1px solid var(--border)',
                  background: selectedCity === c.cityId ? 'rgba(99,102,241,0.06)' : 'var(--bg-card)',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <MapPin size={20} color={selectedCity === c.cityId ? '#6366f1' : 'var(--text-muted)'} />
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{c.cityName}</div>
                  <span style={{ fontSize: 11, marginLeft: 'auto', color: 'var(--text-muted)' }}>{c.voucherCount} vouchers</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                  <div style={{ textAlign: 'center', padding: '8px 4px', background: 'rgba(99,102,241,0.06)', borderRadius: 6 }}>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Expected</div>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>₨ {(c.totalExpected || 0).toLocaleString()}</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '8px 4px', background: 'rgba(34,197,94,0.06)', borderRadius: 6 }}>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Received</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#22c55e' }}>₨ {(c.totalReceived || 0).toLocaleString()}</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '8px 4px', background: c.totalPending > 0 ? 'rgba(239,68,68,0.06)' : 'rgba(34,197,94,0.06)', borderRadius: 6 }}>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Pending</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: c.totalPending > 0 ? '#ef4444' : '#22c55e' }}>₨ {(c.totalPending || 0).toLocaleString()}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 10, justifyContent: 'center' }}>
                  {c.pendingCount > 0 && <span className="badge badge-danger" style={{ fontSize: 10 }}>{c.pendingCount} Pending</span>}
                  {c.partialCount > 0 && <span className="badge badge-warning" style={{ fontSize: 10 }}>{c.partialCount} Partial</span>}
                  {c.paidCount > 0 && <span className="badge badge-success" style={{ fontSize: 10 }}>{c.paidCount} Paid</span>}
                </div>
              </div>
            ))}
            {citySummaries.length === 0 && (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                <DollarSign size={48} style={{ opacity: 0.2, marginBottom: 8 }} />
                <p>No cash recovery records found.</p>
              </div>
            )}
          </div>

          {/* Drill-down: Vouchers for selected city */}
          {selectedCity && selectedCityData && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h3 style={{ fontSize: 16, margin: 0 }}>
                  {selectedCityData.cityName} — Recovery Details
                </h3>
                <div style={{ display: 'flex', gap: 6 }}>
                  {['', 'PENDING', 'PARTIAL', 'PAID'].map(s => (
                    <button key={s} className="btn-secondary btn-sm"
                      onClick={() => { setStatusFilter(s); setCurrentPage(1); }}
                      style={{
                        background: statusFilter === s ? 'var(--primary)' : undefined,
                        color: statusFilter === s ? '#fff' : undefined,
                      }}>
                      {s || 'All'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Voucher</th><th>Vehicle</th><th>Date</th><th>Expected</th><th>Received</th><th>Remaining</th><th>Status</th><th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.map(r => (
                      <tr key={r.id}>
                        <td style={{ fontWeight: 500 }}>#{r.voucher?.id}</td>
                        <td>{r.voucher?.vehicleNumber}</td>
                        <td style={{ fontSize: 12 }}>{r.voucher?.voucherDate ? new Date(r.voucher.voucherDate).toLocaleDateString() : '—'}</td>
                        <td>₨ {(r.expectedAmount || 0).toLocaleString()}</td>
                        <td style={{ color: '#22c55e' }}>₨ {(r.receivedAmount || 0).toLocaleString()}</td>
                        <td style={{ color: r.remaining > 0 ? '#ef4444' : '#22c55e', fontWeight: 600 }}>
                          ₨ {(r.remaining || 0).toLocaleString()}
                        </td>
                        <td>
                          <span className={`badge badge-${r.status === 'PAID' ? 'success' : r.status === 'PARTIAL' ? 'warning' : 'danger'}`}>
                            {r.status}
                          </span>
                        </td>
                        <td>
                          {r.status !== 'PAID' && r.expectedAmount > 0 && (
                            <button className="btn-primary btn-sm" onClick={() => setPaymentModal(r)}
                              style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12 }}>
                              <DollarSign size={12} /> Pay
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                    {records.length === 0 && (
                      <tr><td colSpan="8" style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No records found.</td></tr>
                    )}
                  </tbody>
                </table>
                <Pagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage} pageSize={pageSize} setPageSize={setPageSize} />
              </div>
            </>
          )}
        </>
      )}

      {/* Payment Modal */}
      {paymentModal && (
        <div className="modal-overlay" onClick={() => setPaymentModal(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 450 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16 }}>Add Payment — Voucher #{paymentModal.voucher?.id}</h3>
              <button className="btn-secondary btn-sm" onClick={() => setPaymentModal(null)}><X size={14} /></button>
            </div>

            <div style={{ padding: 12, background: 'rgba(99,102,241,0.04)', borderRadius: 8, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span>Expected: ₨ {(paymentModal.expectedAmount || 0).toLocaleString()}</span>
                <span>Received: ₨ {(paymentModal.receivedAmount || 0).toLocaleString()}</span>
                <span style={{ color: '#ef4444', fontWeight: 600 }}>Remaining: ₨ {(paymentModal.remaining || 0).toLocaleString()}</span>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 12 }}>
              <label className="form-label">Amount</label>
              <input className="form-input" type="number" min="1" value={paymentForm.amount} onChange={e => setPaymentForm({ ...paymentForm, amount: e.target.value })} autoFocus />
            </div>
            <div className="form-row" style={{ marginBottom: 12 }}>
              <div className="form-group">
                <label className="form-label">Method</label>
                <select className="form-select" value={paymentForm.paymentMethod} onChange={e => setPaymentForm({ ...paymentForm, paymentMethod: e.target.value })}>
                  <option value="CASH">Cash</option>
                  <option value="BANK">Bank Transfer</option>
                  <option value="CHEQUE">Cheque</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input className="form-input" type="date" value={paymentForm.paymentDate} onChange={e => setPaymentForm({ ...paymentForm, paymentDate: e.target.value })} />
              </div>
            </div>
            <div className="form-group" style={{ marginBottom: 16 }}>
              <label className="form-label">Remarks</label>
              <input className="form-input" value={paymentForm.remarks} onChange={e => setPaymentForm({ ...paymentForm, remarks: e.target.value })} placeholder="Optional..." />
            </div>
            <button className="btn-primary" onClick={handleAddPayment} disabled={savingPayment} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <CheckCircle size={16} /> {savingPayment ? 'Saving...' : 'Add Payment'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
