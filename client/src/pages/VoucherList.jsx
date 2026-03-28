import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { vouchersAPI, citiesAPI } from '../services/api';
import { FolderOpen } from 'lucide-react';
import Pagination from '../components/Pagination';
import ConfirmModal from '../components/ConfirmModal';
import toast from 'react-hot-toast';

export default function VoucherList() {
  const [vouchers, setVouchers] = useState([]);
  const [cities, setCities] = useState([]);
  const [filters, setFilters] = useState({ cityId: '', status: '', dateFrom: '', dateTo: '' });
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [cancelTarget, setCancelTarget] = useState(null);
  const isAdmin = !!localStorage.getItem('tms_token');

  function loadVouchers() {
    setLoading(true);
    const params = { page: currentPage, limit: pageSize };
    if (filters.cityId) params.cityId = filters.cityId;
    if (filters.status) params.status = filters.status;
    if (filters.dateFrom) params.dateFrom = filters.dateFrom;
    if (filters.dateTo) params.dateTo = filters.dateTo;

    vouchersAPI.list(params).then(res => { 
      setVouchers(res.data.data); 
      setTotalPages(res.data.totalPages);
      setTotalRecords(res.data.total);
      setLoading(false); 
    }).catch(e => { console.error(e); setLoading(false); });
  }

  useEffect(() => {
    citiesAPI.list({ paginate: false }).then(res => setCities(res.data.data ? res.data.data.filter(c => c.isActive !== false) : [])).catch(e => console.error(e));
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(loadVouchers, 500);
    return () => clearTimeout(timer);
  }, [filters, currentPage, pageSize]);

  function handleFilter(e) {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  }

  async function handleCancel(reason) {
    if (!reason || !cancelTarget) return;
    try {
      await vouchersAPI.cancel(cancelTarget, reason);
      toast.success('Voucher cancelled successfully');
      setCancelTarget(null);
      loadVouchers();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to cancel');
    }
  }

  if (loading) return <div className="loading">Loading vouchers...</div>;



  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Vouchers</h1>
          <p className="page-subtitle">{totalRecords} vouchers</p>
        </div>
        <Link to="/voucher/new" className="btn-primary">+ New Voucher</Link>
      </div>

      <div className="filters">
        <div className="filter-group">
          <label className="filter-label">City</label>
          <select className="filter-input" name="cityId" value={filters.cityId} onChange={handleFilter}>
            <option value="">All</option>
            {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label">Status</label>
          <select className="filter-input" name="status" value={filters.status} onChange={handleFilter}>
            <option value="">All</option>
            <option value="OPEN">Open</option>
            <option value="CLOSED">Closed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label">From</label>
          <input className="filter-input" type="date" name="dateFrom" value={filters.dateFrom} onChange={handleFilter} />
        </div>
        <div className="filter-group">
          <label className="filter-label">To</label>
          <input className="filter-input" type="date" name="dateTo" value={filters.dateTo} onChange={handleFilter} />
        </div>
      </div>

      {loading ? (
        <div className="empty-state">
          <div className="icon"><FolderOpen size={48} /></div><p>No vouchers yet</p>
          <Link to="/voucher/new" className="btn-primary" style={{ marginTop: 12 }}>Create First Voucher</Link>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead><tr><th>ID</th><th>Date</th><th>Vehicle</th><th>City</th><th>Bilties</th><th>Grand Total</th><th>Status</th><th>Recovery</th><th>Action</th></tr></thead>
            <tbody>
              {vouchers.map(v => (
                <tr key={v.id}>
                  <td style={{ fontWeight: 500 }}>V-{v.id}</td>
                  <td>{new Date(v.voucherDate).toLocaleDateString()}</td>
                  <td>{v.vehicle?.vehicleNumber}</td>
                  <td>{v.city?.name}</td>
                  <td>{v.bilties?.length || 0}</td>
                  <td style={{ fontWeight: 500 }}>₨ {parseFloat(v.grandTotal).toLocaleString()}</td>
                  <td><span className={`badge badge-${v.status === 'OPEN' ? 'success' : v.status === 'CANCELLED' ? 'danger' : 'info'}`}>{v.status}</span></td>
                  <td>
                    {v.status === 'CANCELLED' ? <span className="badge badge-danger">CANCELLED</span> : v.cashRecovery ? (
                      <span className={`badge badge-${v.cashRecovery.status === 'PAID' ? 'success' : v.cashRecovery.status === 'PARTIAL' ? 'warning' : 'danger'}`}>
                        {v.cashRecovery.status}
                      </span>
                    ) : '—'}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <Link to={`/voucher/${v.id}`} className="btn-secondary btn-sm">View</Link>
                      {isAdmin && v.status !== 'CANCELLED' && (
                        <button onClick={() => setCancelTarget(v.id)} className="btn-danger btn-sm">Cancel</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination 
            currentPage={currentPage} totalPages={totalPages} 
            setCurrentPage={setCurrentPage} pageSize={pageSize} setPageSize={setPageSize} 
          />
        </div>
      )}

      {cancelTarget && (
        <ConfirmModal
          title="Cancel Voucher"
          message={`Are you sure you want to cancel Voucher V-${cancelTarget}? This action cannot be undone.`}
          showInput
          inputLabel="Cancellation Reason"
          inputPlaceholder="Enter reason for cancellation..."
          onConfirm={handleCancel}
          onCancel={() => setCancelTarget(null)}
        />
      )}
    </div>
  );
}
