import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { biltiesAPI, citiesAPI, partiesAPI } from '../services/api';
import { FileText, Gift, Wallet, ArrowUpDown, Search, Zap, MapPin } from 'lucide-react';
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

  // Sort & filter
  const [sortBy, setSortBy] = useState('default');
  const [filterSubCity, setFilterSubCity] = useState('');
  const [filterPartyType, setFilterPartyType] = useState(''); // sender, receiver, general, specific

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

  // Unique sub-cities for filter
  const subCities = useMemo(() => {
    const set = new Set(bilties.map(b => b.subCity).filter(Boolean));
    return [...set].sort();
  }, [bilties]);

  // Check if party has specific rates (rent/labor > 0 on party record)
  function isSpecificParty(b) {
    const p = parties.find(pp => pp.id === b.partyId);
    return p && (p.rent > 0 || p.labor > 0);
  }

  // Sort and filter bilties
  const displayBilties = useMemo(() => {
    let list = [...bilties];

    // Filter by sub city
    if (filterSubCity) {
      list = list.filter(b => (b.subCity || '') === filterSubCity);
    }

    // Filter by party type
    if (filterPartyType === 'sender') list = list.filter(b => b.senderName);
    if (filterPartyType === 'receiver') list = list.filter(b => !b.senderName);
    if (filterPartyType === 'general') list = list.filter(b => !isSpecificParty(b));
    if (filterPartyType === 'specific') list = list.filter(b => isSpecificParty(b));

    // Sort
    list.sort((a, b) => {
      switch (sortBy) {
        case 'rent-high': return (b.rent || 0) - (a.rent || 0);
        case 'rent-low': return (a.rent || 0) - (b.rent || 0);
        case 'labor-high': return (b.labor || 0) - (a.labor || 0);
        case 'labor-low': return (a.labor || 0) - (b.labor || 0);
        case 'tt-high': return (b.tt || 0) - (a.tt || 0);
        case 'net-high': {
          const netA = (a.rent || 0) + (a.labor || 0) + (a.biltyCharges || 0) + (a.tt || 0) + (a.advance || 0);
          const netB = (b.rent || 0) + (b.labor || 0) + (b.biltyCharges || 0) + (b.tt || 0) + (b.advance || 0);
          return netB - netA;
        }
        case 'net-low': {
          const netA2 = (a.rent || 0) + (a.labor || 0) + (a.biltyCharges || 0) + (a.tt || 0) + (a.advance || 0);
          const netB2 = (b.rent || 0) + (b.labor || 0) + (b.biltyCharges || 0) + (b.tt || 0) + (b.advance || 0);
          return netA2 - netB2;
        }
        default: return 0;
      }
    });

    return list;
  }, [bilties, sortBy, filterSubCity, filterPartyType, parties]);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Bilty List</h1>
        <p className="page-subtitle">{totalRecords} bilties</p>
      </div>

      {/* Filters Row 1 */}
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

      {/* Sort & Filter Row 2 */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
        {/* Sort */}
        <div style={{ position: 'relative', width: 160 }}>
          <ArrowUpDown size={14} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)', pointerEvents: 'none' }} />
          <select className="form-select" value={sortBy} onChange={e => setSortBy(e.target.value)}
            style={{ paddingLeft: 32, fontSize: 12, height: 36, appearance: 'auto' }}>
            <option value="default">Default Order</option>
            <option value="rent-high">Rent High→Low</option>
            <option value="rent-low">Rent Low→High</option>
            <option value="labor-high">Labor High→Low</option>
            <option value="labor-low">Labor Low→High</option>
            <option value="tt-high">TT High→Low</option>
            <option value="net-high">Net High→Low</option>
            <option value="net-low">Net Low→High</option>
          </select>
        </div>

        {/* Party Type Filter */}
        <select className="form-select" value={filterPartyType} onChange={e => setFilterPartyType(e.target.value)}
          style={{ fontSize: 12, height: 36, width: 155 }}>
          <option value="">All Parties</option>
          <option value="sender">Sender Only</option>
          <option value="receiver">Receiver Only</option>
          <option value="general">General Rate</option>
          <option value="specific">Specific Rate</option>
        </select>

        {/* Sub City Filter */}
        {subCities.length > 0 && (
          <div style={{ position: 'relative', width: 150 }}>
            <MapPin size={14} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)', pointerEvents: 'none' }} />
            <select className="form-select" value={filterSubCity} onChange={e => setFilterSubCity(e.target.value)}
              style={{ paddingLeft: 32, fontSize: 12, height: 36, appearance: 'auto' }}>
              <option value="">All Sub-Cities</option>
              {subCities.map(sc => <option key={sc} value={sc}>{sc}</option>)}
            </select>
          </div>
        )}

        <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 4 }}>
          Showing {displayBilties.length} of {bilties.length}
        </span>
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
                <th>Bilty #</th><th>Date</th><th>City</th><th>Party</th><th>Type</th><th>Item</th>
                <th>Qty</th><th>Rent</th><th>Labor</th><th>BB</th><th>TT</th><th>Advance</th><th>Net</th>
                <th>Voucher</th><th>Status</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {displayBilties.map(b => {
                const net = (b.rent || 0) + (b.labor || 0) + (b.biltyCharges || 0) + (b.tt || 0) + (b.advance || 0);
                const isSpecific = isSpecificParty(b);
                const nature = b.senderName ? 'S' : 'R';
                return (
                  <tr key={b.id} style={{ opacity: b.status === 'CANCELLED' ? 0.4 : 1 }}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontWeight: 700 }}>{b.biltyNumber}</span>
                        {b.isFree && (
                          <span title="Free" style={{ display: 'inline-flex', alignItems: 'center', padding: '2px 6px', borderRadius: 4, background: 'rgba(168,85,247,0.15)', color: '#c084fc' }}>
                            <Gift size={11} />
                          </span>
                        )}
                        {b.isPaid && (
                          <span title="Paid" style={{ display: 'inline-flex', alignItems: 'center', padding: '2px 6px', borderRadius: 4, background: 'rgba(34,197,94,0.15)', color: '#4ade80' }}>
                            <Wallet size={11} />
                          </span>
                        )}
                      </div>
                    </td>
                    <td style={{ fontSize: 12, whiteSpace: 'nowrap' }}>{new Date(b.biltyDate).toLocaleDateString()}</td>
                    <td>
                      <div>
                        <span style={{ fontSize: 13 }}>{b.city?.name}</span>
                        {b.subCity && <span style={{ display: 'block', fontSize: 10, color: '#38bdf8' }}>{b.subCity}</span>}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontWeight: 600, fontSize: 13 }}>{b.party?.name}</span>
                        <span style={{
                          padding: '2px 8px', borderRadius: 20, fontSize: 9, fontWeight: 700,
                          background: isSpecific ? 'rgba(245,158,11,0.15)' : 'rgba(99,102,241,0.12)',
                          color: isSpecific ? '#fbbf24' : '#818cf8',
                        }}>
                          {isSpecific ? 'Specific' : 'General'}
                        </span>
                      </div>
                    </td>
                    <td>
                      <span style={{
                        padding: '2px 8px', borderRadius: 20, fontSize: 10, fontWeight: 700,
                        background: nature === 'S' ? 'rgba(99,102,241,0.15)' : 'rgba(245,158,11,0.15)',
                        color: nature === 'S' ? '#818cf8' : '#fbbf24',
                      }}>
                        {nature === 'S' ? 'Sender' : 'Receiver'}
                      </span>
                    </td>
                    <td style={{ fontSize: 12 }}>{b.item?.name}</td>
                    <td style={{ fontWeight: 600 }}>{b.quantity}</td>
                    <td>
                      <span style={{ padding: '3px 8px', borderRadius: 6, fontSize: 12, fontWeight: 700, background: 'rgba(99,102,241,0.1)', color: '#a5b4fc' }}>
                        {(b.rent || 0).toLocaleString()}
                      </span>
                    </td>
                    <td>
                      <span style={{ padding: '3px 8px', borderRadius: 6, fontSize: 12, fontWeight: 700, background: 'rgba(14,165,233,0.1)', color: '#7dd3fc' }}>
                        {(b.labor || 0).toLocaleString()}
                      </span>
                    </td>
                    <td>
                      {(b.biltyCharges || 0) > 0 ? (
                        <span style={{ padding: '3px 8px', borderRadius: 6, fontSize: 12, fontWeight: 700, background: 'rgba(245,158,11,0.1)', color: '#fcd34d' }}>
                          {b.biltyCharges}
                        </span>
                      ) : <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>—</span>}
                    </td>
                    <td>
                      {(b.tt || 0) > 0 ? (
                        <span style={{ padding: '3px 8px', borderRadius: 6, fontSize: 12, fontWeight: 700, background: 'rgba(34,197,94,0.1)', color: '#86efac', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                          <Zap size={10} />{b.tt}
                        </span>
                      ) : <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>—</span>}
                    </td>
                    <td>
                      {(b.advance || 0) > 0 ? (
                        <span style={{ padding: '3px 8px', borderRadius: 6, fontSize: 12, fontWeight: 700, background: 'rgba(34,197,94,0.08)', color: '#4ade80' }}>
                          +{b.advance}
                        </span>
                      ) : <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>—</span>}
                    </td>
                    <td>
                      <span style={{ fontSize: 14, fontWeight: 800, color: '#22c55e' }}>
                        ₨{net.toLocaleString()}
                      </span>
                    </td>
                    <td>
                      {b.voucher ? <Link to={`/voucher/${b.voucher.id}`} className="badge badge-info">#{b.voucher.id}</Link> : <span className="badge badge-warning">—</span>}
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
                );
              })}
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
