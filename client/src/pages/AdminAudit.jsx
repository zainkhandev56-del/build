import { useEffect, useState } from 'react';
import api from '../services/api';
import { Activity } from 'lucide-react';
import Pagination from '../components/Pagination';

export default function AdminAudit() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [totalPages, setTotalPages] = useState(1);

  function loadLogs() {
    setLoading(true);
    api.get('/audit', { params: { page: currentPage, limit: pageSize } })
      .then(res => {
        setLogs(res.data.data);
        setTotalPages(Math.ceil(res.data.total / pageSize));
      })
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadLogs();
  }, [currentPage, pageSize]);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Audit Logs</h1>
        <p className="page-subtitle">Track important actions performed by admin users</p>
      </div>

      {loading ? (
        <div className="loading">Loading audit logs...</div>
      ) : logs.length === 0 ? (
        <div className="empty-state">
          <div className="icon"><Activity size={48} /></div><p>No audit logs found</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Date & Time</th>
                <th>Admin User</th>
                <th>Action</th>
                <th>Entity</th>
                <th>Entity ID</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {logs.map(log => (
                <tr key={log.id}>
                  <td style={{ whiteSpace: 'nowrap' }}>{new Date(log.createdAt).toLocaleString()}</td>
                  <td style={{ fontWeight: 500 }}>{log.performedBy}</td>
                  <td>
                    <span className={`badge badge-${log.action === 'CANCEL' || log.action === 'DETACH_BILTIES' ? 'danger' : 'info'}`}>
                      {log.action}
                    </span>
                  </td>
                  <td>{log.entity}</td>
                  <td>{log.entityId || '—'}</td>
                  <td style={{ maxWidth: 300, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={log.details}>
                    {log.details || '—'}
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
    </div>
  );
}
