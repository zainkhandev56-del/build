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

  async function handleCancel(reason) {
    if (!reason || !cancelTarget) return;
    try {
      await biltiesAPI.cancel(cancelTarget, reason);
      toast.success('Bilty cancelled');
      setCancelTarget(null);
      loadBilties();
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
  }

  useEffect(() => {
    Promise.all([citiesAPI.list({ paginate: false }), partiesAPI.list({ paginate: false })])
      .then(([c, p]) => { 
        setCities((c.data?.data || []).filter(x => x.isActive !== false)); 
        setParties(p.data?.data || []); 
      });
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
    } catch { } finally { setLoading(false); }
  }

  function handleFilter(e) { setFilters({ ...filters, [e.target.name]: e.target.value }); }
  useEffect(() => { setCurrentPage(1); }, [filters]);
  useEffect(() => {
    const timer = setTimeout(loadBilties, 400);
    return () => clearTimeout(timer);
  }, [filters, currentPage, pageSize]);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Bilty List</h1>
        <p className="page-subtitle">{totalRecords} bilties (Admin view only — bilties created inside voucher)</p>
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
      ) : bilties.length === 0 ? (
        <div className="empty-state">
          <div className="icon"><FileText size={48} /></div><p>No bilties found</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Bilty #</th><th>Date</th><th>City</th><th>Party</th><th>Item</th>
                <th>Qty</th><th>Rent</th><th>Labor</th><th>Voucher</th><th>Status</th><th>Action</th>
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
                  <td>₨ {(b.rent || 0).toLocaleString()}</td>
                  <td>₨ {(b.labor || 0).toLocaleString()}</td>
                  <td>
                    {b.voucher ? <Link to={`/voucher/${b.voucher.id}`} className="badge badge-info">V-{b.voucher.id}</Link> : <span className="badge badge-warning">Unassigned</span>}
                  </td>
                  <td>
                    <span className={`badge badge-${b.status === 'CANCELLED' ? 'danger' : 'success'}`}>{b.status || 'OPEN'}</span>
                  </td>
                  <td>
                    {b.status !== 'CANCELLED' && !b.voucher && (
                      <button onClick={() => setCancelTarget(b.id)} className="btn-danger btn-sm" style={{ padding: '2px 6px', fontSize: 12 }}>Cancel</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage} pageSize={pageSize} setPageSize={setPageSize} />
        </div>
      )}

      {cancelTarget && (
        <ConfirmModal title="Cancel Bilty" message={`Cancel bilty #${cancelTarget}?`}
          showInput inputLabel="Reason" inputPlaceholder="Reason..."
          onConfirm={handleCancel} onCancel={() => setCancelTarget(null)} />
      )}
    </div>
  );
}
