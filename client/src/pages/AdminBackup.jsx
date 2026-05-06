import { useEffect, useState } from 'react';
import { backupAPI } from '../services/api';
import { CheckCircle, XCircle, HardDrive, RefreshCw } from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';

export default function AdminBackup() {
  const [history, setHistory] = useState([]);
  const [backupPath, setBackupPath] = useState('');
  const [restorePath, setRestorePath] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => { loadHistory(); }, []);

  async function loadHistory() {
    try {
      const res = await backupAPI.history();
      setHistory(res.data);
    } catch (err) { console.error(err); }
  }

  async function handleBackup() {
    if (!backupPath) return setMessage('Please enter backup path');
    setLoading(true); setMessage('');
    try {
      const res = await backupAPI.create(backupPath);
      setMessage(`Backup saved: ${res.data.log.backupPath}`);
      loadHistory();
    } catch (err) {
      setMessage(`Backup failed: ${err.response?.data?.error || err.message}`);
    } finally { setLoading(false); }
  }

  const [showRestoreConfirm, setShowRestoreConfirm] = useState(false);

  async function handleRestore() {
    if (!restorePath) return setMessage('Please enter restore file path');
    setShowRestoreConfirm(true);
  }

  async function executeRestore() {
    setLoading(true); setMessage('');
    setShowRestoreConfirm(false);
    try {
      await backupAPI.restore(restorePath);
      setMessage('Database restored successfully');
      loadHistory();
    } catch (err) {
      setMessage(`Restore failed: ${err.response?.data?.error || err.message}`);
    } finally { setLoading(false); }
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Backup & Restore</h1>
        <p className="page-subtitle">Create database backups and restore from file</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        <div className="card">
          <h3 style={{ fontSize: 15, marginBottom: 12, display: 'flex', alignItems: 'center', gap: '6px' }}><HardDrive size={18} /> Create Backup</h3>
          <div className="form-group">
            <label className="form-label">Save to path</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input className="form-input" style={{ flex: 1 }} value={backupPath} onChange={e => setBackupPath(e.target.value)} placeholder="e.g. /Users/backup or D:\backups" />
              <button
                className="btn-secondary"
                onClick={async () => {
                  try {
                    if (window.electronAPI?.selectDirectory) {
                      const p = await Promise.race([
                        window.electronAPI.selectDirectory(),
                        new Promise((_, reject) => setTimeout(() => reject('timeout'), 2000))
                      ]);
                      if (p) { setBackupPath(p); return; }
                    }
                  } catch {}
                  const p = prompt('Enter backup folder path:', backupPath || './backups');
                  if (p) setBackupPath(p);
                }}
              >
                Browse...
              </button>
            </div>
          </div>
          <button className="btn-primary" onClick={handleBackup} disabled={loading}>
            {loading ? 'Creating...' : 'Take Backup'}
          </button>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 15, marginBottom: 12, display: 'flex', alignItems: 'center', gap: '6px' }}><RefreshCw size={18} /> Restore</h3>
          <div className="form-group">
            <label className="form-label">File path (.db)</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input className="form-input" style={{ flex: 1 }} value={restorePath} onChange={e => setRestorePath(e.target.value)} placeholder="e.g. /path/to/tms_backup.db" />
              <button
                className="btn-secondary"
                onClick={async () => {
                  try {
                    if (window.electronAPI?.selectFile) {
                      const p = await Promise.race([
                        window.electronAPI.selectFile(),
                        new Promise((_, reject) => setTimeout(() => reject('timeout'), 2000))
                      ]);
                      if (p) { setRestorePath(p); return; }
                    }
                  } catch {}
                  const p = prompt('Enter backup file path (.db):', restorePath || '');
                  if (p) setRestorePath(p);
                }}
              >
                Browse...
              </button>
            </div>
          </div>
          <button className="btn-danger" onClick={handleRestore} disabled={loading}>
            {loading ? 'Restoring...' : 'Restore Database'}
          </button>
        </div>
      </div>

      {message && (
        <div className="card" style={{ marginBottom: 16, fontSize: 13 }}>{message}</div>
      )}

      <div className="page-header"><h2 style={{ fontSize: 16, fontWeight: 500 }}>Backup History</h2></div>
      {history.length === 0 ? (
        <div className="empty-state"><div className="icon"><HardDrive size={48} /></div><p>No backups taken yet</p></div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Date</th><th>Path</th><th>Size</th></tr></thead>
            <tbody>
              {history.map(h => (
                <tr key={h.id}>
                  <td>{new Date(h.takenAt).toLocaleString()}</td>
                  <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{h.backupPath}</td>
                  <td>{parseFloat(h.sizeMb).toFixed(2)} MB</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showRestoreConfirm && (
        <ConfirmModal
          title="⚠️ DANGER: Restore Database"
          message="Are you absolutely sure you want to restore the database from this file? THIS WILL OVERWRITE ALL CURRENT DATA and cannot be undone."
          onConfirm={executeRestore}
          onCancel={() => setShowRestoreConfirm(false)}
        />
      )}
    </div>
  );
}
