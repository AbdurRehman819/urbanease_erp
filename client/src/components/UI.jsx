import React from 'react';

export function formatNum(val, decimals = 0) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (Number.isNaN(n)) return String(val);
  return n.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatDate(d) {
  if (!d) return '—';
  return String(d).slice(0, 10);
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function StatusBadge({ status }) {
  const s = String(status || '').toUpperCase();
  let cls = 'neutral';
  if (s === 'OK' || s === 'DISPATCHED' || s === 'FINISHED IN STORE' || s === 'SETTLED') cls = 'ok';
  else if (s.includes('INFO') || s === 'AT STROBEL' || s === 'READY FOR ASSEMBLY' || s === 'AT ASSEMBLY' || s === 'READY FOR PRODUCTION' || s === 'AT PRODUCTION' || s === 'ADVANCE') cls = 'info';
  else if (s.includes('REVIEW') || s === 'LOW' || s === 'RAW STORE EMPTY' || s === 'NOT STARTED' || s === 'RECEIVABLE' || s === 'PAYABLE') cls = 'warn';
  else if (s.includes('CHECK') || s.includes('SHORT') || s.includes('OUT OF STOCK') || s.includes('MUST TOTAL') || s.includes('BELOW ZERO')) cls = 'danger';
  return <span className={`badge ${cls}`}>{status}</span>;
}

export function StatCard({ label, value, sub, highlight = false }) {
  return (
    <div className={`kpi-card ${highlight ? 'highlight' : ''}`}>
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
      {sub && <div className="kpi-sub">{sub}</div>}
    </div>
  );
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="page-header">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {actions && <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{actions}</div>}
    </div>
  );
}

export function SizeGridInput({ sizes, values, onChange, labelPrefix = 'Size' }) {
  return (
    <div className="size-box-grid">
      {sizes.map((s) => (
        <div className="field" key={s}>
          <label>{labelPrefix} {s}</label>
          <input
            type="number"
            min="0"
            value={values[s] ?? ''}
            placeholder="0"
            onChange={(e) => onChange({ ...values, [s]: e.target.value })}
          />
        </div>
      ))}
    </div>
  );
}
