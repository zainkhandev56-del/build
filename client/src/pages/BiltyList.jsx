import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { biltiesAPI, citiesAPI, partiesAPI } from '../services/api';
import { FileText } from 'lucide-react';
import Pagination from '../components/Pagination';
import ConfirmModal from '../components/ConfirmModal';
import toast from 'react-hot-toast';

export default function BiltyList() {
  const [bilties, setBilties] = useState([]);
  const [cities, setCities] = useState([]);
  const [parties, setParties] = useState([]);
  const [filters, setFilters] = useState({ cityId: '', partyId: '', search: '', dateFrom: '', dateTo: '' });
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [cancelTarget, setCancelTarget] = useState(null);
  const isAdmin = !!localStorage.getItem('tms_token');

  async function handleCancel(reason) {
    if (!reason || !cancelTarget) return;
    try {
      await biltiesAPI.cancel(cancelTarget, reason);
      toast.success('Bilty cancelled successfully');
      setCancelTarget(null);
      loadBilties();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to cancel');
    }
  }

  useEffect(() => {
    Promise.all([citiesAPI.list({ paginate: false }), partiesAPI.list({ paginate: false })])
      .then(([c, p]) => { 
        setCities(c.data.data ? c.data.data.filter(x => x.isActive !== false) : []); 
        setParties(p.data.data ? p.data.data.filter(x => x.isActive !== false) : []); 
      })
      .catch(console.error);
    loadBilties();
  }, []);

  async function loadBilties() {
    setLoading(true);
    try {
      const params = { page: currentPage, limit: pageSize };
      if (filters.cityId) params.cityId = filters.cityId;
      if (filters.partyId) params.partyId = filters.partyId;
      if (filters.search) params.search = filters.search;
      if (filters.dateFrom) params.dateFrom = filters.dateFrom;
      if (filters.dateTo) params.dateTo = filters.dateTo;

      const res = await biltiesAPI.list(params);
      setBilties(res.data.data);
      setTotalPages(res.data.totalPages);
      setTotalRecords(res.data.total);
    } catch (err) {
      console.error('Failed to load bilties:', err);
    } finally {
      setLoading(false);
    }
  }

  function handleFilter(e) {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  }

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(loadBilties, 500);
    return () => clearTimeout(timer);
  }, [filters, currentPage, pageSize]);

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Bilty List</h1>
          <p className="page-subtitle">{totalRecords} bilties found</p>
        </div>
        <Link to="/bilty/new" className="btn-primary">+ New Bilty</Link>
      </div>

      <div className="filters">
        <div className="filter-group">
          <label className="filter-label">Search</label>
          <input className="filter-input" name="search" value={filters.search} onChange={handleFilter} placeholder="Bilty number..." />
        </div>
        <div className="filter-group">
          <label className="filter-label">City</label>
          <select className="filter-input" name="cityId" value={filters.cityId} onChange={handleFilter}>
            <option value="">All</option>
            {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label">Party</label>
          <select className="filter-input" name="partyId" value={filters.partyId} onChange={handleFilter}>
            <option value="">All</option>
            {parties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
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
        <div className="loading">Loading bilties...</div>
      ) : bilties.length === 0 ? (
        <div className="empty-state">
          <div className="icon"><FileText size={48} /></div>
          <p>No bilties found</p>
          <Link to="/bilty/new" className="btn-primary" style={{ marginTop: 12 }}>Create First Bilty</Link>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Bilty #</th>
                <th>Date</th>
                <th>City</th>
                <th>Party</th>
                <th>Item</th>
                <th>Qty</th>
                <th>Weight</th>
                <th>Rent</th>
                <th>Labor</th>
                <th>Voucher</th>
                <th>Status</th>
                {isAdmin && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {bilties.map(b => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 500 }}>{b.biltyNumber}</td>
                  <td>{new Date(b.biltyDate).toLocaleDateString()}</td>
                  <td>{b.city?.name}</td>
                  <td>{b.party?.name}</td>
                  <td>{b.item?.name}</td>
                  <td>{b.quantity}</td>
                  <td>{b.weight || '—'}</td>
                  <td>₨ {parseFloat(b.rent).toLocaleString()}</td>
                  <td>₨ {parseFloat(b.labor).toLocaleString()}</td>
                  <td>
                    {b.voucher ? (
                      <Link to={`/voucher/${b.voucher.id}`} className="badge badge-info">V-{b.voucher.id}</Link>
                    ) : (
                      <span className="badge badge-warning">Unassigned</span>
                    )}
                  </td>
                  <td>
                    <span className={`badge badge-${b.status === 'CANCELLED' ? 'danger' : b.status === 'ASSIGNED' ? 'info' : 'success'}`}>
                      {b.status || 'OPEN'}
                    </span>
                  </td>
                  {isAdmin && (
                    <td>
                      {b.status !== 'CANCELLED' && !b.voucher && (
                        <div style={{ display: 'flex', gap: 4 }}>
                          <Link to={`/bilty/edit/${b.id}`} className="btn-secondary btn-sm" style={{ padding: '2px 6px', fontSize: 12, textDecoration: 'none' }}>Edit</Link>
                          <button onClick={() => setCancelTarget(b.id)} className="btn-danger btn-sm" style={{ padding: '2px 6px', fontSize: 12 }}>Cancel</button>
                        </div>
                      )}
                    </td>
                  )}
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
          title="Cancel Bilty"
          message={`Are you sure you want to cancel Bilty #${cancelTarget}? This action cannot be undone.`}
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
