import { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmModal({ title, message, showInput, inputLabel, inputPlaceholder, onConfirm, onCancel }) {
  const [inputValue, setInputValue] = useState('');

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 420 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, margin: 0, color: 'var(--danger)' }}>
            <AlertTriangle size={20} /> {title || 'Confirm Action'}
          </h3>
          <button 
            onClick={onCancel} 
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', padding: 4 }}
          >
            <X size={18} />
          </button>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13, margin: '0 0 16px' }}>{message}</p>
        {showInput && (
          <div style={{ marginBottom: 16 }}>
            <label className="form-label">{inputLabel || 'Reason'}</label>
            <input
              className="form-input"
              placeholder={inputPlaceholder || 'Enter reason...'}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              autoFocus
            />
          </div>
        )}
        <div className="modal-actions">
          <button className="btn-secondary" onClick={onCancel}>Cancel</button>
          <button 
            className="btn-primary" 
            style={{ background: 'var(--danger)' }}
            onClick={() => onConfirm(showInput ? inputValue : true)}
            disabled={showInput && !inputValue.trim()}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
