import React, { useEffect, useMemo, useState } from 'react';
import { Download, ChevronLeft, ChevronRight } from 'lucide-react';

export function usePagination(rows, initialPageSize = 25) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const totalItems = rows.length;
  const effectiveSize = pageSize === 'ALL' ? Math.max(1, totalItems) : Number(pageSize);
  const totalPages = Math.max(1, Math.ceil(totalItems / effectiveSize));

  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [page, totalPages]);

  const pagedRows = useMemo(() => {
    if (pageSize === 'ALL') return rows;
    const start = (page - 1) * effectiveSize;
    return rows.slice(start, start + effectiveSize);
  }, [rows, page, pageSize, effectiveSize]);

  const startItem = totalItems === 0 ? 0 : (page - 1) * effectiveSize + 1;
  const endItem = Math.min(totalItems, page * effectiveSize);

  return {
    page,
    setPage,
    pageSize,
    setPageSize: (sz) => {
      setPageSize(sz);
      setPage(1);
    },
    totalItems,
    totalPages,
    startItem,
    endItem,
    pagedRows,
  };
}

export function PaginationBar({ pagination }) {
  const { page, setPage, pageSize, setPageSize, totalItems, totalPages, startItem, endItem } = pagination;
  return (
    <div className="pagination-bar">
      <div className="pagination-info">
        Showing <strong>{startItem}</strong>–<strong>{endItem}</strong> of <strong>{totalItems}</strong> records
      </div>
      <div className="pagination-controls">
        <label style={{ fontSize: 12.5, color: '#64748b', display: 'flex', alignItems: 'center', gap: 6 }}>
          Rows per page:
          <select
            value={pageSize}
            onChange={(e) => setPageSize(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))}
            style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid #cbd5e1', background: '#fff' }}
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
            <option value="ALL">All</option>
          </select>
        </label>
        <button
          type="button"
          className="btn btn-secondary"
          style={{ padding: '4px 10px', fontSize: 12.5 }}
          disabled={page <= 1}
          onClick={() => setPage(1)}
        >
          First
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          style={{ padding: '4px 8px', fontSize: 12.5 }}
          disabled={page <= 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        >
          <ChevronLeft size={14} /> Prev
        </button>
        <span style={{ fontSize: 12.5, fontWeight: 600, padding: '0 6px' }}>
          Page {page} / {totalPages}
        </span>
        <button
          type="button"
          className="btn btn-secondary"
          style={{ padding: '4px 8px', fontSize: 12.5 }}
          disabled={page >= totalPages}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        >
          Next <ChevronRight size={14} />
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          style={{ padding: '4px 10px', fontSize: 12.5 }}
          disabled={page >= totalPages}
          onClick={() => setPage(totalPages)}
        >
          Last
        </button>
      </div>
    </div>
  );
}

export function DownloadCsvButton({ onClick, label = 'Download CSV' }) {
  return (
    <button type="button" className="btn btn-secondary" style={{ fontSize: 12.5, padding: '6px 11px' }} onClick={onClick}>
      <Download size={14} />
      <span>{label}</span>
    </button>
  );
}
