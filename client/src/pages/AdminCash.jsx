import { useEffect, useState } from 'react';
import { cashAPI, citiesAPI } from '../services/api';
import { Wallet, X, Clock, Plus, Filter } from 'lucide-react';
import Pagination from '../components/Pagination';

export default function AdminCash() {
  const [records, setRecords] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [filters, setFilters] = useState({ cityId: '', dateFrom: '', dateTo: '', status: '' });
  
  // Modals
  const [addPaymentModal, setAddPaymentModal] = useState(null);
  const [historyModal, setHistoryModal] = useState(null);
  
  const [paymentForm, setPaymentForm] = useState({ amount: '', paymentMethod: 'CASH', remarks: '' });
  const [saving, setSaving] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);

  useEffect(() => {
    citiesAPI.list({ paginate: false }).then(res => setCities(res.data.data || []));
  }, []);

  useEffect(() => { loadRecords(); }, [filters, currentPage, pageSize]);

  async function loadRecords() {
    setLoading(true);
    const params = { page: currentPage, limit: pageSize, ...filters };
    try {
      const res = await cashAPI.list(params);
      setRecords(res.data.data);
      setTotalPages(res.data.totalPages);
      setTotalRecords(res.data.total);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  }

  async function handleAddPayment(e) {
    e.preventDefault();
    if (!paymentForm.amount || parseFloat(paymentForm.amount) <= 0) return alert('Invalid amount');
    setSaving(true);
    try {
      await cashAPI.addPayment(addPaymentModal.id, paymentForm);
      setAddPaymentModal(null);
      setPaymentForm({ amount: '', paymentMethod: 'CASH', remarks: '' });
      loadRecords();
    } catch { alert('Failed to add payment'); }
    finally { setSaving(false); }
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Cash & Recovery</h1>
        <p className="page-subtitle">{totalRecords} records found</p>
      </div>

      <div className="card" style={{ marginBottom: 20, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <Filter size={18} style={{ color: 'var(--text-muted)' }} />
        <select className="form-select" style={{ width: 150 }} value={filters.cityId} onChange={e => { setFilters({...filters, cityId: e.target.value}); setCurrentPage(1); }}>
          <option value="">All Cities</option>
          {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select className="form-select" style={{ width: 150 }} value={filters.status} onChange={e => setFilters({...filters, status: e.target.value})}>
          <option value="">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="PARTIAL">Partial</option>
          <option value="PAID">Paid</option>
        </select>
        <input type="date" className="form-input" style={{ width: 150 }} value={filters.dateFrom} onChange={e => setFilters({...filters, dateFrom: e.target.value})} title="From Date" />
        <input type="date" className="form-input" style={{ width: 150 }} value={filters.dateTo} onChange={e => setFilters({...filters, dateTo: e.target.value})} title="To Date" />
        <button className="btn-secondary" onClick={() => setFilters({ cityId: '', dateFrom: '', dateTo: '', status: '' })}>Clear</button>
      </div>

      {loading ? (
        <div className="loading">Loading cash recovery...</div>
      ) : records.length === 0 ? (
        <div className="empty-state"><div className="icon"><Wallet size={48} /></div><p>No recovery records</p></div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Voucher</th><th>Vehicle</th><th>City</th><th>Expected</th><th>Received</th><th>Remaining</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {records.map(r => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 500 }}>V-{r.voucherId}</td>
                  <td>{r.voucher?.vehicle?.vehicleNumber}</td>
                  <td>{r.voucher?.city?.name}</td>
                  <td>₨ {parseFloat(r.expectedAmount).toLocaleString()}</td>
                  <td>₨ {parseFloat(r.receivedAmount).toLocaleString()}</td>
                  <td style={{ fontWeight: 500, color: parseFloat(r.remaining) > 0 ? 'var(--danger)' : 'var(--success)' }}>
                    ₨ {parseFloat(r.remaining).toLocaleString()}
                  </td>
                  <td>
                    <span className={`badge badge-${r.status === 'PAID' ? 'success' : r.status === 'PARTIAL' ? 'warning' : 'danger'}`}>
                      {r.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {r.status !== 'PAID' && (
                        <button className="btn-primary btn-sm" onClick={() => { setAddPaymentModal(r); setPaymentForm({...paymentForm, amount: r.remaining}); }} title="Add Payment">
                          <Plus size={14} /> Add
                        </button>
                      )}
                      {r.payments && r.payments.length > 0 && (
                        <button className="btn-secondary btn-sm" onClick={() => setHistoryModal(r.payments)} title="View History">
                          <Clock size={14} /> History
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage} pageSize={pageSize} setPageSize={setPageSize} />
        </div>
      )}

      {addPaymentModal && (
        <div className="modal-overlay" onClick={() => setAddPaymentModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <h3 style={{ margin: 0 }}>Add Payment (V-{addPaymentModal.voucherId})</h3>
              <button className="btn-secondary" style={{ padding: 4 }} onClick={() => setAddPaymentModal(null)}><X size={16} /></button>
            </div>
            <form onSubmit={handleAddPayment}>
              <div className="form-group">
                <label className="form-label">Amount (₨)</label>
                <input type="number" step="0.01" className="form-input" value={paymentForm.amount} onChange={e => setPaymentForm({...paymentForm, amount: e.target.value})} autoFocus required />
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>Remaining balance: ₨ {parseFloat(addPaymentModal.remaining).toLocaleString()}</div>
              </div>
              <div className="form-group">
                <label className="form-label">Method</label>
                <select className="form-select" value={paymentForm.paymentMethod} onChange={e => setPaymentForm({...paymentForm, paymentMethod: e.target.value})}>
                  <option value="CASH">Cash</option>
                  <option value="BANK_TRANSFER">Bank Transfer</option>
                  <option value="CHEQUE">Cheque</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Remarks (Optional)</label>
                <input type="text" className="form-input" value={paymentForm.remarks} onChange={e => setPaymentForm({...paymentForm, remarks: e.target.value})} />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setAddPaymentModal(null)}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Payment'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {historyModal && (
        <div className="modal-overlay" onClick={() => setHistoryModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 500 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}><Clock size={18} /> Payment History</h3>
              <button className="btn-secondary" style={{ padding: 4 }} onClick={() => setHistoryModal(null)}><X size={16} /></button>
            </div>
            <div className="table-wrapper" style={{ maxHeight: 300, overflowY: 'auto' }}>
              <table style={{ fontSize: 13 }}>
                <thead>
                  <tr><th>Date</th><th>Method</th><th>Amount</th><th>Remarks</th></tr>
                </thead>
                <tbody>
                  {historyModal.map(p => (
                    <tr key={p.id}>
                      <td>{new Date(p.paymentDate).toLocaleDateString()}</td>
                      <td>{p.paymentMethod}</td>
                      <td style={{ fontWeight: 500, color: 'var(--success)' }}>₨ {parseFloat(p.amount).toLocaleString()}</td>
                      <td>{p.remarks || '-'}</td>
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
