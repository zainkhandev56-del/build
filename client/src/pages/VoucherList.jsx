import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { vouchersAPI, citiesAPI } from '../services/api';
import { FolderOpen, Search, Edit } from 'lucide-react';
import Pagination from '../components/Pagination';
import ConfirmModal from '../components/ConfirmModal';
import toast from 'react-hot-toast';

export default function VoucherList({ isAdmin }) {
  const [vouchers, setVouchers] = useState([]);
  const [cities, setCities] = useState([]);
  const [filters, setFilters] = useState({ cityId: '', status: isAdmin ? '' : 'OPEN', dateFrom: '', dateTo: '', biltySearch: '' });
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [cancelTarget, setCancelTarget] = useState(null);

  function loadVouchers() {
    setLoading(true);
    const params = { page: currentPage, limit: pageSize };
    if (filters.cityId) params.cityId = filters.cityId;
    if (filters.status) params.status = filters.status;
    if (filters.dateFrom) params.dateFrom = filters.dateFrom;
    if (filters.dateTo) params.dateTo = filters.dateTo;
    if (filters.biltySearch) params.biltySearch = filters.biltySearch;

    // Operator: force OPEN only
    if (!isAdmin) params.status = 'OPEN';

    vouchersAPI.list(params).then(res => { 
      setVouchers(res.data.data); 
      setTotalPages(res.data.totalPages);
      setTotalRecords(res.data.total);
      setLoading(false); 
    }).catch(e => { console.error(e); setLoading(false); });
  }

  useEffect(() => {
    citiesAPI.list({ paginate: false }).then(res => setCities((res.data?.data || []).filter(c => c.isActive !== false)));
  }, []);

  useEffect(() => { setCurrentPage(1); }, [filters]);
  useEffect(() => {
    const timer = setTimeout(loadVouchers, 400);
    return () => clearTimeout(timer);
  }, [filters, currentPage, pageSize, isAdmin]);

  function handleFilter(e) {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  }

  async function handleCancel(reason) {
    if (!reason || !cancelTarget) return;
    try {
      await vouchersAPI.cancel(cancelTarget, reason);
      toast.success('Voucher cancelled');
      setCancelTarget(null);
      loadVouchers();
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
  }

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Vouchers</h1>
          <p className="page-subtitle">{totalRecords} voucher{totalRecords !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/voucher/new" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>+ Generate Voucher</Link>
      </div>

      <div className="filters">
        {/* Bilty Search */}
        <div className="filter-group" style={{ flex: 1.5 }}>
          <label className="filter-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Search size={12} /> Search Bilty #</label>
          <input className="filter-input" name="biltySearch" value={filters.biltySearch} onChange={handleFilter} placeholder="Find voucher by bilty number..." />
        </div>
        <div className="filter-group">
          <label className="filter-label">City</label>
          <select className="filter-input" name="cityId" value={filters.cityId} onChange={handleFilter}>
            <option value="">All</option>
            {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        {isAdmin && (
          <div className="filter-group">
            <label className="filter-label">Status</label>
            <select className="filter-input" name="status" value={filters.status} onChange={handleFilter}>
              <option value="">All</option>
              <option value="OPEN">Open</option>
              <option value="CLOSED">Closed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
        )}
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
        <div className="loading">Loading...</div>
      ) : vouchers.length === 0 ? (
        <div className="empty-state">
          <div className="icon"><FolderOpen size={48} /></div><p>No vouchers found</p>
          <Link to="/voucher/new" className="btn-primary" style={{ marginTop: 12 }}>Generate First Voucher</Link>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th><th>Date</th><th>Vehicle</th><th>Driver</th><th>City</th><th>Bilties</th><th>Total</th><th>Status</th>
                {isAdmin && <th>Recovery</th>}
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {vouchers.map(v => (
                <tr key={v.id}>
                  <td style={{ fontWeight: 500 }}>V-{v.id}</td>
                  <td>{new Date(v.voucherDate).toLocaleDateString()}</td>
                  <td>{v.vehicleNumber}</td>
                  <td>{v.driverName || '—'}</td>
                  <td>{v.city?.name}</td>
                  <td>{v.bilties?.length || 0}</td>
                  <td style={{ fontWeight: 600 }}>
                    ₨ {(v.grandTotal || 0).toLocaleString()}
                    {v.isPaid && <span style={{ marginLeft: 6, color: '#22c55e', fontSize: 11, fontWeight: 700 }}>PAID</span>}
                  </td>
                  <td>
                    <span className={`badge badge-${v.status === 'OPEN' ? 'success' : v.status === 'CANCELLED' ? 'danger' : 'info'}`}>{v.status}</span>
                  </td>
                  {isAdmin && (
                    <td>
                      {v.status === 'CANCELLED' ? '—' : v.cashRecovery ? (
                        <span className={`badge badge-${v.cashRecovery.status === 'PAID' ? 'success' : v.cashRecovery.status === 'PARTIAL' ? 'warning' : 'danger'}`}>
                          {v.cashRecovery.status}
                        </span>
                      ) : '—'}
                    </td>
                  )}
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <Link to={`/voucher/${v.id}`} className="btn-secondary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                        {v.status === 'OPEN' ? <><Edit size={13} /> Edit</> : 'View'}
                      </Link>
                      {isAdmin && v.status !== 'CANCELLED' && (
                        <button onClick={() => setCancelTarget(v.id)} className="btn-danger btn-sm">Cancel</button>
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

      {cancelTarget && (
        <ConfirmModal
          title="Cancel Voucher"
          message={`Cancel Voucher V-${cancelTarget}? This cannot be undone.`}
          showInput inputLabel="Reason" inputPlaceholder="Enter reason..."
          onConfirm={handleCancel} onCancel={() => setCancelTarget(null)}
        />
      )}
    </div>
  );
}
