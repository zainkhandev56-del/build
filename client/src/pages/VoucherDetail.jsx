import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { vouchersAPI, printAPI, biltiesAPI } from '../services/api';
import ConfirmModal from '../components/ConfirmModal';
import toast from 'react-hot-toast';

export default function VoucherDetail() {
  const { id } = useParams();
  const [voucher, setVoucher] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detachTarget, setDetachTarget] = useState(null);
  const [showAddBilties, setShowAddBilties] = useState(false);
  const [unassignedBilties, setUnassignedBilties] = useState([]);
  const [selectedToAdd, setSelectedToAdd] = useState([]);
  const isAdmin = !!localStorage.getItem('tms_token');

  function loadVoucher() {
    vouchersAPI.get(id).then(res => { setVoucher(res.data); setLoading(false); });
  }

  useEffect(() => {
    loadVoucher();
  }, [id]);

  async function handleDetach() {
    if (!detachTarget) return;
    try {
      await vouchersAPI.detachBilties(voucher.id, [detachTarget]);
      toast.success('Bilty detached successfully');
      setDetachTarget(null);
      loadVoucher();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to detach bilty');
    }
  }

  async function handleCloseVoucher() {
    if (window.confirm('Are you sure you want to close this voucher?')) {
      try {
        await vouchersAPI.close(voucher.id);
        toast.success('Voucher closed successfully');
        loadVoucher();
      } catch (err) { toast.error('Failed to close voucher'); }
    }
  }

  function openAddBilties() {
    biltiesAPI.list({ unassigned: 'true', cityId: voucher.cityId })
      .then(res => {
        setUnassignedBilties(res.data);
        setSelectedToAdd([]);
        setShowAddBilties(true);
      });
  }

  async function handleAddBilties() {
    if (selectedToAdd.length === 0) return toast.error('Select bilties to add');
    try {
      await vouchersAPI.addBilties(voucher.id, selectedToAdd);
      toast.success('Bilties added to voucher');
      setShowAddBilties(false);
      loadVoucher();
    } catch (err) { toast.error('Failed to add bilties'); }
  }

  function toggleAdd(id) {
    setSelectedToAdd(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  }

  function handlePrint() {
    const token = localStorage.getItem('tms_token');
    if (!token) return toast.error('You must be logged in to print.');
    window.open(`http://localhost:3001/api/print/voucher/${voucher.id}?token=${token}`, '_blank');
  }

  if (loading) return <div className="loading">Loading voucher...</div>;
  if (!voucher) return <div className="empty-state"><p>Voucher not found</p></div>;

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Voucher #{voucher.id}</h1>
          <p className="page-subtitle">
            {voucher.vehicle?.vehicleNumber} — {voucher.city?.name} —&nbsp;
            <span className={`badge badge-${voucher.status === 'OPEN' ? 'success' : voucher.status === 'CANCELLED' ? 'danger' : 'info'}`}>{voucher.status}</span>
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {isAdmin && voucher.status === 'OPEN' && (
            <>
              <button className="btn-secondary" onClick={openAddBilties}>+ Add Bilties</button>
              <button className="btn-success" onClick={handleCloseVoucher}>Close Voucher</button>
            </>
          )}
          <button className="btn-primary" onClick={handlePrint}>🖨️ Print</button>
          <Link to="/vouchers" className="btn-secondary">← Back</Link>
        </div>
      </div>

      <div className="calc-display" style={{ marginBottom: 20 }}>
        <div className="calc-item"><div className="calc-label">Rent</div><div className="calc-value">₨ {parseFloat(voucher.totalRent).toLocaleString()}</div></div>
        <div className="calc-item"><div className="calc-label">Labor</div><div className="calc-value">₨ {parseFloat(voucher.totalLabor).toLocaleString()}</div></div>
        <div className="calc-item"><div className="calc-label">Bilty Charges</div><div className="calc-value">₨ {parseFloat(voucher.totalBiltyCharges).toLocaleString()}</div></div>
        <div className="calc-item"><div className="calc-label">TT</div><div className="calc-value">₨ {parseFloat(voucher.totalTt).toLocaleString()}</div></div>
        <div className="calc-item"><div className="calc-label">Advance</div><div className="calc-value">₨ {parseFloat(voucher.totalAdvance).toLocaleString()}</div></div>
        <div className="calc-item"><div className="calc-label">Grand Total</div><div className="calc-value" style={{ fontSize: 24 }}>₨ {parseFloat(voucher.grandTotal).toLocaleString()}</div></div>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Sr</th><th>Bilty #</th><th>Date</th><th>Party</th><th>Item</th><th>Qty</th><th>Weight</th><th>Rent</th><th>Labor</th><th>B.Charges</th><th>TT</th><th>Advance</th>
              {isAdmin && voucher.status !== 'CANCELLED' && voucher.status !== 'CLOSED' && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {voucher.bilties.map((b, i) => (
              <tr key={b.id}>
                <td>{i + 1}</td>
                <td style={{ fontWeight: 500 }}>{b.biltyNumber}</td>
                <td>{new Date(b.biltyDate).toLocaleDateString()}</td>
                <td>{b.party?.name}</td>
                <td>{b.item?.name}</td>
                <td>{b.quantity}</td>
                <td>{b.weight || '—'}</td>
                <td>₨ {parseFloat(b.rent).toLocaleString()}</td>
                <td>₨ {parseFloat(b.labor).toLocaleString()}</td>
                <td>₨ {parseFloat(b.biltyCharges).toLocaleString()}</td>
                <td>₨ {parseFloat(b.tt).toLocaleString()}</td>
                <td>₨ {parseFloat(b.advance).toLocaleString()}</td>
                {isAdmin && voucher.status !== 'CANCELLED' && voucher.status !== 'CLOSED' && (
                  <td>
                    <button onClick={() => setDetachTarget(b.id)} className="btn-danger btn-sm" style={{ padding: '2px 6px', fontSize: 12 }}>Detach</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {detachTarget && (
        <ConfirmModal
          title="Detach Bilty"
          message="Are you sure you want to detach this bilty from the voucher? The bilty will become unassigned."
          onConfirm={handleDetach}
          onCancel={() => setDetachTarget(null)}
        />
      )}

      {showAddBilties && (
        <div className="modal-overlay" onClick={() => setShowAddBilties(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 800 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0 }}>Add Bilties to Voucher #{voucher.id}</h3>
              <button className="btn-secondary" style={{ padding: 4 }} onClick={() => setShowAddBilties(false)}>✕</button>
            </div>
            {unassignedBilties.length === 0 ? (
              <div className="empty-state" style={{ padding: 30 }}>No unassigned bilties for this city.</div>
            ) : (
              <div className="table-wrapper" style={{ maxHeight: 400, overflowY: 'auto' }}>
                <table>
                  <thead>
                    <tr><th>✓</th><th>Bilty #</th><th>Date</th><th>Party</th><th>Item</th><th>Qty</th></tr>
                  </thead>
                  <tbody>
                    {unassignedBilties.map(b => (
                      <tr key={b.id} onClick={() => toggleAdd(b.id)} style={{ cursor: 'pointer', background: selectedToAdd.includes(b.id) ? 'rgba(48,43,99,.15)' : undefined }}>
                        <td><input type="checkbox" checked={selectedToAdd.includes(b.id)} readOnly /></td>
                        <td style={{ fontWeight: 500 }}>{b.biltyNumber}</td>
                        <td>{new Date(b.biltyDate).toLocaleDateString()}</td>
                        <td>{b.party?.name}</td>
                        <td>{b.item?.name}</td>
                        <td>{b.quantity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <div className="modal-actions" style={{ marginTop: 16 }}>
              <button className="btn-secondary" onClick={() => setShowAddBilties(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleAddBilties} disabled={selectedToAdd.length === 0}>Add Selected ({selectedToAdd.length})</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
