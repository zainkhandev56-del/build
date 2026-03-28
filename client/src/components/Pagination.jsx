export default function Pagination({ currentPage, totalPages, setCurrentPage, pageSize, setPageSize }) {
  if (totalPages <= 0 && (!pageSize || !setPageSize)) return null;

  const renderPageNumbers = () => {
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = start + maxVisible - 1;

    if (end > totalPages) {
      end = totalPages;
      start = Math.max(1, end - maxVisible + 1);
    }

    const pageButtons = [];
    if (start > 1) {
      pageButtons.push(<button key={1} type="button" className="btn-secondary btn-sm" onClick={() => setCurrentPage(1)}>1</button>);
      if (start > 2) pageButtons.push(<span key="ellipsis1" style={{ padding: '0 4px', color: 'var(--text-muted)' }}>...</span>);
    }

    for (let p = start; p <= end; p++) {
      pageButtons.push(
        <button
          key={p}
          type="button"
          className={p === currentPage ? "btn-primary btn-sm" : "btn-secondary btn-sm"}
          onClick={() => setCurrentPage(p)}
          style={{ minWidth: '32px' }}
        >
          {p}
        </button>
      );
    }

    if (end < totalPages) {
      if (end < totalPages - 1) pageButtons.push(<span key="ellipsis2" style={{ padding: '0 4px', color: 'var(--text-muted)' }}>...</span>);
      pageButtons.push(<button key={totalPages} type="button" className="btn-secondary btn-sm" onClick={() => setCurrentPage(totalPages)}>{totalPages}</button>);
    }

    return pageButtons;
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderTop: '1px solid var(--border)', flexWrap: 'wrap', gap: '12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Rows per page:</span>
        <select 
          className="form-select" 
          value={pageSize} 
          onChange={(e) => {
            setPageSize(parseInt(e.target.value, 10));
            setCurrentPage(1);
          }}
          style={{ width: '65px', padding: '4px', fontSize: '13px' }}
        >
          {[5, 10, 15, 20, 50].map(size => (
            <option key={size} value={size}>{size}</option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <button 
          type="button" 
          className="btn-secondary btn-sm" 
          disabled={currentPage <= 1} 
          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
        >
          &laquo; Prev
        </button>
        
        {renderPageNumbers()}

        <button 
          type="button" 
          className="btn-secondary btn-sm" 
          disabled={currentPage >= totalPages || totalPages === 0} 
          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
        >
          Next &raquo;
        </button>
      </div>
    </div>
  );
}
