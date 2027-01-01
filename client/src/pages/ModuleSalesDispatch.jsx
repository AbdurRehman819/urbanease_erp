import React, { useMemo, useState } from 'react';
import { api } from '../api/client';
import { PageHeader, SizeGridInput, StatCard, StatusBadge, formatNum, formatDate, todayISO } from '../components/UI';
import { DownloadCsvButton, PaginationBar, usePagination } from '../components/PaginationBar';
import { downloadCsv } from '../utils/exportCsv';
import SaleInvoiceModal from '../components/SaleInvoiceModal';

function getArticleDefaultRate(articleCode) {
  const m = String(articleCode || '').trim().toUpperCase().match(/^UE(\d+)$/);
  if (!m) return '';
  const n = Number(m[1]);
  if (n >= 1 && n <= 10) return '950';
  if (n >= 101 && n <= 102) return '1200';
  if (n >= 103 && n <= 110) return '980';
  return '';
}

export default function ModuleSalesDispatch({ data, onRefresh, onError, initialTab = 'ledger' }) {
  const { dispatch, finishedGoods, articles, colors, sizes, settings } = data;
  const [tab, setTab] = useState(initialTab);
  const [search, setSearch] = useState('');
  const [articleFilter, setArticleFilter] = useState('ALL');
  const [colorFilter, setColorFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [saving, setSaving] = useState(false);
  const [activeInvoice, setActiveInvoice] = useState(null);
  const [ledgerViewMode, setLedgerViewMode] = useState('grouped');

  const makeBlankLine = () => {
    const defaultArt = articles[0]?.code || 'UE08';
    return {
      article_code: defaultArt,
      color_name: colors[0]?.name || 'Black',
      grade: 'A',
      cartons: '1',
      packing_mode: 'regular',
      unit_rate: getArticleDefaultRate(defaultArt),
      sizes: Object.fromEntries(sizes.map((s) => [s, String(settings.pairs_per_size_regular_carton || 2)])),
    };
  };

  const [header, setHeader] = useState({
    dispatch_date: todayISO(),
    customer_name: '',
    reference_party: '',
    customer_contact: '',
    customer_address: '',
    gate_passes: [''],
    discount_per_pair: '0',
    notes: '',
  });
  const [lines, setLines] = useState([makeBlankLine()]);

  // Sample / Gift / Waste outward form
  const [sampleForm, setSampleForm] = useState({
    dispatch_date: todayISO(),
    issue_reason: 'sample',
    customer_name: '',
    article_code: articles[0]?.code || 'UE08',
    color_name: colors[0]?.name || 'Black',
    grade: 'A',
    notes: '',
    sizes: Object.fromEntries(sizes.map((s) => [s, '0'])),
  });

  const filteredGrouped = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (dispatch.grouped_dispatch || []).filter((g) => {
      if (articleFilter !== 'ALL' && g.article_code !== articleFilter) return false;
      const d = formatDate(g.dispatch_date);
      if (dateFrom && d < dateFrom) return false;
      if (dateTo && d > dateTo) return false;
      if (q && !`${g.article_code} ${g.gate_pass_no} ${g.invoice_no} ${g.customer}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [dispatch.grouped_dispatch, search, articleFilter, dateFrom, dateTo]);

  const filteredLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return dispatch.logs.filter((r) => {
      if (r.is_sample) return false;
      if (articleFilter !== 'ALL' && r.article_code !== articleFilter) return false;
      if (colorFilter !== 'ALL' && r.color_name !== colorFilter) return false;
      if (typeFilter !== 'ALL' && r.carton_type !== typeFilter) return false;
      const d = formatDate(r.dispatch_date);
      if (dateFrom && d < dateFrom) return false;
      if (dateTo && d > dateTo) return false;
      if (
        q &&
        !`${r.article_code} ${r.color_name} ${r.carton_type} ${r.invoice_no || ''} ${r.gate_pass_no || ''} ${r.customer_remarks || ''}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [dispatch.logs, search, articleFilter, colorFilter, typeFilter, dateFrom, dateTo]);

  const filteredInvoices = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (dispatch.invoices || []).filter((inv) => {
      if (!q) return true;
      return `${inv.invoice_no} ${inv.gate_pass_no} ${inv.customer_name} ${inv.reference_party || ''} ${inv.customer_address || ''}`.toLowerCase().includes(q);
    });
  }, [dispatch.invoices, search]);

  const filteredCustomers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return dispatch.by_customer;
    return dispatch.by_customer.filter((c) => c.customer.toLowerCase().includes(q));
  }, [dispatch.by_customer, search]);

  const ledgerPag = usePagination(filteredLogs, 25);
  const groupedPag = usePagination(filteredGrouped, 25);
  const invPag = usePagination(filteredInvoices, 25);
  const samplePag = usePagination(dispatch.sample_logs || [], 25);
  const articlePag = usePagination(dispatch.by_article, 25);
  const matrixPag = usePagination(dispatch.by_article_color, 25);
  const customerPag = usePagination(filteredCustomers, 25);

  function updateLine(idx, patch) {
    setLines((prev) => prev.map((ln, i) => (i === idx ? { ...ln, ...patch } : ln)));
  }

  function handleLineModeChange(idx, mode) {
    setLines((prev) =>
      prev.map((ln, i) => {
        if (i !== idx) return ln;
        if (mode === 'loose') {
          return { ...ln, packing_mode: 'loose', cartons: '0', sizes: Object.fromEntries(sizes.map((s) => [s, '0'])) };
        }
        if (mode === 'cut_size') {
          return {
            ...ln,
            packing_mode: 'cut_size',
            cartons: ln.cartons === '0' ? '1' : ln.cartons,
            sizes: Object.fromEntries(sizes.map((s) => [s, '0'])),
          };
        }
        return {
          ...ln,
          packing_mode: 'regular',
          cartons: ln.cartons === '0' ? '1' : ln.cartons,
          sizes: Object.fromEntries(sizes.map((s) => [s, String(settings.pairs_per_size_regular_carton || 2)])),
        };
      })
    );
  }

  const batchSummary = useMemo(() => {
    let totalCartons = 0;
    let totalPairs = 0;
    let subtotal = 0;
    for (const ln of lines) {
      let linePairs = 0;
      if (ln.packing_mode === 'loose') {
        linePairs = sizes.reduce((s, sz) => s + (Number(ln.sizes[sz]) || 0), 0);
      } else {
        const c = Number(ln.cartons) || 0;
        totalCartons += c;
        linePairs = c * (settings.pairs_per_finished_carton || 12);
      }
      totalPairs += linePairs;
      subtotal += linePairs * (Number(ln.unit_rate) || 0);
    }
    const discPerPair = Number(header.discount_per_pair) || 0;
    const totalDiscount = totalPairs * discPerPair;
    const grandTotal = Math.max(0, subtotal - totalDiscount);
    return { totalCartons, totalPairs, subtotal, totalDiscount, grandTotal };
  }, [lines, sizes, settings.pairs_per_finished_carton, header.discount_per_pair]);

  async function handleSaveBatch(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const gatePassCombined = (header.gate_passes || [])
        .map((g) => String(g || '').trim())
        .filter(Boolean)
        .join(', ');
      const res = await api.post('/dispatch/batch', {
        dispatch_date: header.dispatch_date,
        customer_name: header.customer_name,
        reference_party: header.reference_party,
        customer_contact: header.customer_contact,
        customer_address: header.customer_address,
        gate_pass_no: gatePassCombined,
        discount_per_pair: Number(header.discount_per_pair || 0),
        notes: header.notes,
        is_sample: false,
        lines: lines.map((ln) => ({
          article_code: ln.article_code,
          color_name: ln.color_name,
          grade: ln.grade,
          cartons: ln.packing_mode === 'loose' ? 0 : Number(ln.cartons),
          packing_mode: ln.packing_mode,
          p_36: Number(ln.sizes['36']) || 0,
          p_37: Number(ln.sizes['37']) || 0,
          p_38: Number(ln.sizes['38']) || 0,
          p_39: Number(ln.sizes['39']) || 0,
          p_40: Number(ln.sizes['40']) || 0,
          p_41: Number(ln.sizes['41']) || 0,
          unit_rate: ln.unit_rate === '' ? 0 : Number(ln.unit_rate),
        })),
      });
      await onRefresh();
      if (res?.invoice) {
        setActiveInvoice({
          ...res.invoice,
          lines: res.rows.map((r) => ({
            ...r,
            total_pairs: r.packing_mode === 'loose'
              ? (r.p_36 + r.p_37 + r.p_38 + r.p_39 + r.p_40 + r.p_41)
              : (r.cartons * (r.p_36 + r.p_37 + r.p_38 + r.p_39 + r.p_40 + r.p_41)),
          })),
        });
      }
      setHeader((h) => ({ ...h, customer_name: '', customer_contact: '', customer_address: '', gate_passes: [''], discount_per_pair: '0', notes: '' }));
      setLines([makeBlankLine()]);
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveSample(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/dispatch/batch', {
        dispatch_date: sampleForm.dispatch_date,
        customer_name: sampleForm.customer_name,
        gate_pass_no: '',
        notes: sampleForm.notes,
        is_sample: true,
        issue_reason: sampleForm.issue_reason,
        lines: [{
          article_code: sampleForm.article_code,
          color_name: sampleForm.color_name,
          grade: sampleForm.grade,
          cartons: 0,
          packing_mode: 'loose',
          p_36: Number(sampleForm.sizes['36']) || 0,
          p_37: Number(sampleForm.sizes['37']) || 0,
          p_38: Number(sampleForm.sizes['38']) || 0,
          p_39: Number(sampleForm.sizes['39']) || 0,
          p_40: Number(sampleForm.sizes['40']) || 0,
          p_41: Number(sampleForm.sizes['41']) || 0,
          unit_rate: 0,
        }],
      });
      setSampleForm((f) => ({ ...f, customer_name: '', notes: '', sizes: Object.fromEntries(sizes.map((s) => [s, '0'])) }));
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const pctTotal = finishedGoods.total_pairs > 0 ? (dispatch.total_pairs / finishedGoods.total_pairs) * 100 : 0;

  return (
    <div>
      <PageHeader
        title="Sales, Dispatch & Billing"
        subtitle="Manage party dispatches, Gate Pass records, automated Sale Invoices, and stock adjustments"
        actions={
          <DownloadCsvButton
            label="Download Dispatch Ledger CSV"
            onClick={() =>
              downloadCsv(
                `urbanease-dispatch-${todayISO()}.csv`,
                [
                  { label: 'Date', get: (r) => formatDate(r.dispatch_date) },
                  { label: 'Invoice', get: (r) => r.invoice_no || '' },
                  { label: 'Gate Pass', get: (r) => r.gate_pass_no || '' },
                  { label: 'Customer', get: (r) => r.customer_remarks || '' },
                  { label: 'Article', get: (r) => r.article_code },
                  { label: 'Colour', get: (r) => r.color_name },
                  { label: 'Grade', get: (r) => r.grade },
                  { label: 'Mode', get: (r) => r.carton_type },
                  { label: 'Cartons', get: (r) => r.cartons },
                  { label: 'Total Pairs', get: (r) => r.total_pairs },
                  { label: 'Rate/Pair', get: (r) => r.unit_rate ?? '' },
                ],
                filteredLogs
              )
            }
          />
        }
      />

      <div className="kpi-grid">
        <StatCard label="Dispatched / Sold" value={formatNum(dispatch.total_pairs)} sub={`${formatNum(dispatch.total_cartons)} cartons + ${dispatch.loose_pairs} loose`} />
        <StatCard label="Sample Pairs Given" value={formatNum(dispatch.sample_pairs || 0)} sub="Deducted from produced stock" />
        <StatCard label="Remaining in Store" value={formatNum(finishedGoods.total_pairs - dispatch.total_pairs - (dispatch.sample_pairs || 0))} sub="Available finished pairs" />
        <StatCard label="Invoices & Billing" value={`PKR ${formatNum(dispatch.total_sales_amount)}`} sub={`${(dispatch.invoices || []).length} invoices generated`} />
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'ledger' ? 'active' : ''}`} onClick={() => setTab('ledger')}>
          Dispatch &amp; Create Invoice
        </button>
        <button className={`tab-btn ${tab === 'invoices' ? 'active' : ''}`} onClick={() => setTab('invoices')}>
          Sale Invoices ({(dispatch.invoices || []).length})
        </button>
        <button className={`tab-btn ${tab === 'samples' ? 'active' : ''}`} onClick={() => setTab('samples')}>
          Stock Adjustments &amp; Samples ({formatNum(dispatch.sample_pairs || 0)} prs)
        </button>
        <button className={`tab-btn ${tab === 'analytics' ? 'active' : ''}`} onClick={() => setTab('analytics')}>
          Dispatched vs Remaining
        </button>
        <button className={`tab-btn ${tab === 'customers' ? 'active' : ''}`} onClick={() => setTab('customers')}>
          Customer / Buyer Summary
        </button>
      </div>

      {tab === 'ledger' && (
        <>
          <div className="card">
            <div className="card-title">
              <span>Party Dispatch &amp; Sale Invoice Entry</span>
              <span className="badge ok">Invoice No: Auto-generated</span>
            </div>
            <form onSubmit={handleSaveBatch}>
              <div className="form-grid" style={{ marginBottom: 14 }}>
                <div className="field">
                  <label>Dispatch Date</label>
                  <input type="date" required value={header.dispatch_date} onChange={(e) => setHeader({ ...header, dispatch_date: e.target.value })} />
                </div>
                <div className="field">
                  <label>Party / Customer Name *</label>
                  <input required placeholder="Enter party / customer name" value={header.customer_name} onChange={(e) => setHeader({ ...header, customer_name: e.target.value })} />
                </div>
                <div className="field">
                  <label>Reference Party (opt.)</label>
                  <input placeholder="Enter reference party name" value={header.reference_party} onChange={(e) => setHeader({ ...header, reference_party: e.target.value })} />
                </div>
                <div className="field">
                  <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Gate Pass No(s). *</span>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ padding: '2px 8px', fontSize: 11 }}
                      onClick={() => setHeader((h) => ({ ...h, gate_passes: [...(h.gate_passes || ['']), ''] }))}
                    >
                      + Add Gate Pass
                    </button>
                  </label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {(header.gate_passes || ['']).map((gp, idx) => (
                      <div key={idx} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                        <input
                          required={idx === 0}
                          placeholder={`Gate pass #${idx + 1}`}
                          value={gp}
                          onChange={(e) => {
                            const next = [...(header.gate_passes || [''])];
                            next[idx] = e.target.value;
                            setHeader({ ...header, gate_passes: next });
                          }}
                        />
                        {(header.gate_passes || ['']).length > 1 && (
                          <button
                            type="button"
                            className="btn btn-danger-ghost"
                            style={{ padding: '4px 8px' }}
                            onClick={() =>
                              setHeader((h) => ({
                                ...h,
                                gate_passes: h.gate_passes.filter((_, i) => i !== idx),
                              }))
                            }
                          >
                            ×
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="field">
                  <label>Contact No (opt.)</label>
                  <input placeholder="Enter contact number" value={header.customer_contact} onChange={(e) => setHeader({ ...header, customer_contact: e.target.value })} />
                </div>
                <div className="field">
                  <label>Address (opt.)</label>
                  <input placeholder="Enter address" value={header.customer_address} onChange={(e) => setHeader({ ...header, customer_address: e.target.value })} />
                </div>
                <div className="field">
                  <label>Discount (PKR / pair)</label>
                  <input type="number" min="0" step="0.01" value={header.discount_per_pair} onChange={(e) => setHeader({ ...header, discount_per_pair: e.target.value })} />
                </div>
                <div className="field">
                  <label>Notes / Remarks (opt.)</label>
                  <input placeholder="Enter notes" value={header.notes} onChange={(e) => setHeader({ ...header, notes: e.target.value })} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
                {lines.map((ln, idx) => {
                  const rowCustomSum = sizes.reduce((s, sz) => s + (Number(ln.sizes[sz]) || 0), 0);
                  return (
                    <div key={idx} style={{ padding: 12, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface-alt)' }}>
                      <div className="form-grid" style={{ alignItems: 'end' }}>
                        <div className="field">
                          <label>#{idx + 1} Article</label>
                          <select
                            value={ln.article_code}
                            onChange={(e) => {
                              const nextArt = e.target.value;
                              const defaultRate = getArticleDefaultRate(nextArt);
                              updateLine(idx, {
                                article_code: nextArt,
                                ...(defaultRate !== '' ? { unit_rate: defaultRate } : {}),
                              });
                            }}
                          >
                            {articles.map((a) => <option key={a.code} value={a.code}>{a.code}</option>)}
                          </select>
                        </div>
                        <div className="field">
                          <label>Colour</label>
                          <select value={ln.color_name} onChange={(e) => updateLine(idx, { color_name: e.target.value })}>
                            {colors.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                          </select>
                        </div>
                        <div className="field">
                          <label>Grade</label>
                          <select value={ln.grade} onChange={(e) => updateLine(idx, { grade: e.target.value })}>
                            <option value="A">A</option>
                            <option value="B">B</option>
                            <option value="C">C</option>
                          </select>
                        </div>
                        <div className="field">
                          <label>Type</label>
                          <select value={ln.packing_mode} onChange={(e) => handleLineModeChange(idx, e.target.value)}>
                            <option value="regular">Regular Carton ({settings.pairs_per_finished_carton}/ctn)</option>
                            <option value="cut_size">Cut-Size Carton ({settings.pairs_per_finished_carton}/ctn)</option>
                            <option value="loose">Loose / Cut-Size Pairs (by size)</option>
                          </select>
                        </div>
                        {ln.packing_mode !== 'loose' && (
                          <div className="field">
                            <label>Cartons</label>
                            <input type="number" min="1" required value={ln.cartons} onChange={(e) => updateLine(idx, { cartons: e.target.value })} />
                          </div>
                        )}
                        <div className="field">
                          <label>Price / Pair (PKR)</label>
                          <input type="number" min="0" step="0.01" required placeholder="Enter price" value={ln.unit_rate} onChange={(e) => updateLine(idx, { unit_rate: e.target.value })} />
                        </div>
                        {lines.length > 1 && (
                          <div>
                            <button type="button" className="btn btn-danger-ghost" onClick={() => setLines((prev) => prev.filter((_, i) => i !== idx))}>
                              Remove
                            </button>
                          </div>
                        )}
                      </div>

                      {ln.packing_mode !== 'regular' && (
                        <div style={{ marginTop: 10 }}>
                          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6, color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                            <span>
                              {ln.packing_mode === 'loose'
                                ? `Pairs per size (Loose / Cut-Size · Grade ${ln.grade} · Total: ${rowCustomSum} pairs)`
                                : `Cut-size pairs per carton (${rowCustomSum} / ${settings.pairs_per_finished_carton || 12} pairs)`}
                            </span>
                            {(() => {
                              const looseAvail = (finishedGoods.loose_pairs_available || []).find(
                                (x) => x.article_code === ln.article_code && x.color_name.toLowerCase() === ln.color_name.toLowerCase() && x.grade === ln.grade
                              );
                              const cutAvail = (finishedGoods.cut_loose_stock || []).find(
                                (x) => x.article_code === ln.article_code && x.color_name.toLowerCase() === ln.color_name.toLowerCase()
                              );
                              return (
                                <span>
                                  Avail Loose (Gr {ln.grade}): <strong>{looseAvail ? looseAvail.total_pairs : 0} prs</strong> · Cut Ctns: <strong>{cutAvail ? cutAvail.cut_cartons_available : 0}</strong>
                                </span>
                              );
                            })()}
                          </div>
                          <SizeGridInput sizes={sizes} values={ln.sizes} onChange={(s) => updateLine(idx, { sizes: s })} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="btn-row" style={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div style={{ fontSize: 13 }}>
                  <strong>Totals:</strong> {formatNum(batchSummary.totalCartons)} ctns ·{' '}
                  <strong>{formatNum(batchSummary.totalPairs)}</strong> prs ·{' '}
                  Subtotal: <strong>PKR {formatNum(batchSummary.subtotal)}</strong> ·{' '}
                  Discount: <strong>PKR {formatNum(batchSummary.totalDiscount)}</strong> ·{' '}
                  Grand Total: <strong style={{ color: 'var(--brand)' }}>PKR {formatNum(batchSummary.grandTotal)}</strong>
                </div>
                <div className="btn-row">
                  <button type="button" className="btn btn-secondary" onClick={() => setLines((prev) => [...prev, makeBlankLine()])}>
                    + Add Article Row
                  </button>
                  <button className="btn btn-primary" disabled={saving}>
                    {saving ? 'Generating Invoice...' : 'Save Dispatch & Generate Invoice'}
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div className="card">
            <div className="tabs" style={{ marginBottom: 12 }}>
              <button className={`tab-btn ${ledgerViewMode === 'grouped' ? 'active' : ''}`} onClick={() => setLedgerViewMode('grouped')}>
                Grouped by Gate Pass &amp; Article
              </button>
              <button className={`tab-btn ${ledgerViewMode === 'detailed' ? 'active' : ''}`} onClick={() => setLedgerViewMode('detailed')}>
                All Colour Lines
              </button>
            </div>
            <div className="toolbar">
              <input placeholder="Search customer, invoice, gate pass..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ minWidth: 220 }} />
              <select value={articleFilter} onChange={(e) => setArticleFilter(e.target.value)}>
                <option value="ALL">All Articles</option>
                {articles.map((a) => <option key={a.code} value={a.code}>{a.code}</option>)}
              </select>
              {ledgerViewMode === 'detailed' && (
                <>
                  <select value={colorFilter} onChange={(e) => setColorFilter(e.target.value)}>
                    <option value="ALL">All Colours</option>
                    {colors.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                  </select>
                  <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                    <option value="ALL">All Modes</option>
                    <option value="Regular">Regular</option>
                    <option value="Single size">Single size</option>
                    <option value="Cut size">Cut size</option>
                    <option value="Loose pairs">Loose pairs</option>
                  </select>
                </>
              )}
              <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
              <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
            </div>

            {ledgerViewMode === 'grouped' ? (
              <>
                <div className="table-wrap">
                  <table className="erp-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Gate Pass</th>
                        <th>Invoice</th>
                        <th>Party / Customer</th>
                        <th>Article</th>
                        <th>Colours &amp; Qty (Details)</th>
                        <th className="num">Total Ctns</th>
                        <th className="num">Total Pairs</th>
                      </tr>
                    </thead>
                    <tbody>
                      {groupedPag.pagedRows.map((g) => (
                        <tr key={g.key}>
                          <td>{formatDate(g.dispatch_date)}</td>
                          <td>{g.gate_pass_no ? `GP ${g.gate_pass_no}` : '—'}</td>
                          <td>{g.invoice_no ? `#${g.invoice_no}` : '—'}</td>
                          <td><strong>{g.customer}</strong></td>
                          <td><strong>{g.article_code}</strong></td>
                          <td style={{ fontSize: 12.5 }}>
                            {g.colors.map((c, idx) => (
                              <span key={idx} style={{ marginRight: 8 }}>
                                {c.color_name}: <strong>{c.cartons > 0 ? `${c.cartons} ctn` : `${c.pairs} prs`}</strong>
                              </span>
                            ))}
                          </td>
                          <td className="num">{formatNum(g.total_cartons)}</td>
                          <td className="num"><strong>{formatNum(g.total_pairs)}</strong></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <PaginationBar pagination={groupedPag} />
              </>
            ) : (
              <>
                <div className="table-wrap">
                  <table className="erp-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Invoice / Gate Pass</th>
                        <th>Customer</th>
                        <th>Article</th>
                        <th>Colour</th>
                        <th>Mode</th>
                        <th className="num">Cartons</th>
                        <th className="num">Pairs</th>
                        <th className="num">Rate/Pair</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {ledgerPag.pagedRows.map((r) => (
                        <tr key={r.id}>
                          <td>{formatDate(r.dispatch_date)}</td>
                          <td>
                            {r.invoice_no ? `#${r.invoice_no}` : '—'}
                            {r.gate_pass_no ? ` · GP ${r.gate_pass_no}` : ''}
                          </td>
                          <td><strong>{r.customer_remarks || '—'}</strong></td>
                          <td><strong>{r.article_code}</strong></td>
                          <td>{r.color_name}</td>
                          <td><StatusBadge status={r.carton_type} /></td>
                          <td className="num">{r.cartons}</td>
                          <td className="num"><strong>{formatNum(r.total_pairs)}</strong></td>
                          <td className="num">{r.unit_rate ? formatNum(r.unit_rate) : '—'}</td>
                          <td className="num">
                            <button className="btn btn-danger-ghost" onClick={() => api.del(`/dispatch/${r.id}`).then(onRefresh).catch((e) => onError(e.message))}>
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <PaginationBar pagination={ledgerPag} />
              </>
            )}
          </div>
        </>
      )}

      {tab === 'invoices' && (
        <div className="card">
          <div className="card-title">
            <span>Generated Sale Invoices</span>
            <input placeholder="Search invoice, gate pass, party, reference..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ maxWidth: 280 }} />
          </div>
          <div className="table-wrap">
            <table className="erp-table">
              <thead>
                <tr>
                  <th>Invoice No</th>
                  <th>Date</th>
                  <th>Gate Pass</th>
                  <th>Party / Customer</th>
                  <th>Reference Party</th>
                  <th className="num">Subtotal</th>
                  <th className="num">Discount</th>
                  <th className="num">Grand Total (PKR)</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {invPag.pagedRows.map((inv) => (
                  <tr key={inv.id}>
                    <td><strong>#{inv.invoice_no}</strong></td>
                    <td>{formatDate(inv.dispatch_date)}</td>
                    <td>{inv.gate_pass_no || '—'}</td>
                    <td><strong>{inv.customer_name}</strong></td>
                    <td>{inv.reference_party || '—'}</td>
                    <td className="num">{formatNum(inv.subtotal)}</td>
                    <td className="num">{formatNum(inv.total_discount)}</td>
                    <td className="num"><strong>{formatNum(inv.grand_total)}</strong></td>
                    <td className="num">
                      <button className="btn btn-primary btn-sm" onClick={() => setActiveInvoice(inv)}>
                        View / Print Invoice
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <PaginationBar pagination={invPag} />
        </div>
      )}

      {tab === 'samples' && (
        <>
          <div className="card">
            <div className="card-title">Gifts, Samples &amp; Cut-Size / Loose Adjustments (Deducted from Produced Stock)</div>
            <form onSubmit={handleSaveSample}>
              <div className="form-grid" style={{ marginBottom: 12 }}>
                <div className="field">
                  <label>Date</label>
                  <input type="date" required value={sampleForm.dispatch_date} onChange={(e) => setSampleForm({ ...sampleForm, dispatch_date: e.target.value })} />
                </div>
                <div className="field">
                  <label>Adjustment Type</label>
                  <select value={sampleForm.issue_reason} onChange={(e) => setSampleForm({ ...sampleForm, issue_reason: e.target.value })}>
                    <option value="sample">Sample Issue</option>
                    <option value="gift">Promotional Gift</option>
                    <option value="waste">Damaged / Waste</option>
                    <option value="other">Other Adjustment</option>
                  </select>
                </div>
                <div className="field">
                  <label>Recipient / Reference *</label>
                  <input required placeholder="Enter recipient or reference" value={sampleForm.customer_name} onChange={(e) => setSampleForm({ ...sampleForm, customer_name: e.target.value })} />
                </div>
                <div className="field">
                  <label>Article</label>
                  <select value={sampleForm.article_code} onChange={(e) => setSampleForm({ ...sampleForm, article_code: e.target.value })}>
                    {articles.map((a) => <option key={a.code} value={a.code}>{a.code}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label>Colour</label>
                  <select value={sampleForm.color_name} onChange={(e) => setSampleForm({ ...sampleForm, color_name: e.target.value })}>
                    {colors.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label>Grade</label>
                  <select value={sampleForm.grade} onChange={(e) => setSampleForm({ ...sampleForm, grade: e.target.value })}>
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                  </select>
                </div>
                <div className="field">
                  <label>Notes (opt.)</label>
                  <input placeholder="Enter notes" value={sampleForm.notes} onChange={(e) => setSampleForm({ ...sampleForm, notes: e.target.value })} />
                </div>
              </div>
              <SizeGridInput sizes={sizes} values={sampleForm.sizes} onChange={(s) => setSampleForm({ ...sampleForm, sizes: s })} />
              <div style={{ marginTop: 12 }}>
                <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Stock Adjustment'}</button>
              </div>
            </form>
          </div>

          <div className="card">
            <div className="card-title">Stock Adjustments &amp; Samples History</div>
            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Ref</th>
                    <th>Reason</th>
                    <th>Party / Recipient</th>
                    <th>Article</th>
                    <th>Colour</th>
                    <th>Grade</th>
                    <th>Breakdown</th>
                    <th className="num">Pairs</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {samplePag.pagedRows.map((r) => (
                    <tr key={r.id}>
                      <td>{formatDate(r.dispatch_date)}</td>
                      <td>{r.invoice_no || '—'}</td>
                      <td><StatusBadge status={(r.issue_reason || 'sample').toUpperCase()} /></td>
                      <td><strong>{r.customer_remarks}</strong></td>
                      <td><strong>{r.article_code}</strong></td>
                      <td>{r.color_name}</td>
                      <td>{r.grade}</td>
                      <td>{r.meaning}</td>
                      <td className="num"><strong>{formatNum(r.total_pairs)}</strong></td>
                      <td className="num">
                        <button className="btn btn-danger-ghost" onClick={() => api.del(`/dispatch/${r.id}`).then(onRefresh).catch((e) => onError(e.message))}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <PaginationBar pagination={samplePag} />
          </div>
        </>
      )}

      {tab === 'analytics' && (
        <div className="grid-2">
          <div className="card">
            <div className="card-title">Dispatched vs Remaining by Article</div>
            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Article</th>
                    <th className="num">Packed (Prs)</th>
                    <th className="num">Dispatched (Prs)</th>
                    <th className="num">Remaining (Prs)</th>
                  </tr>
                </thead>
                <tbody>
                  {articlePag.pagedRows.map((a) => (
                    <tr key={a.article_code}>
                      <td><strong>{a.article_code}</strong></td>
                      <td className="num">{formatNum(a.packed_pairs)}</td>
                      <td className="num">{formatNum(a.dispatched_pairs)}</td>
                      <td className="num"><strong>{formatNum(a.remaining_pairs)}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <PaginationBar pagination={articlePag} />
          </div>

          <div className="card">
            <div className="card-title">Article × Colour (Dozens)</div>
            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Article</th>
                    <th>Colour</th>
                    <th className="num">Prod (Doz)</th>
                    <th className="num">Disp (Doz)</th>
                    <th className="num">Rem (Doz)</th>
                  </tr>
                </thead>
                <tbody>
                  {matrixPag.pagedRows.map((m) => (
                    <tr key={`${m.article_code}-${m.color_name}`}>
                      <td><strong>{m.article_code}</strong></td>
                      <td>{m.color_name}</td>
                      <td className="num">{formatNum(m.produced_dozens, 1)}</td>
                      <td className="num">{formatNum(m.dispatched_dozens, 1)}</td>
                      <td className="num"><strong>{formatNum(m.remaining_dozens, 1)}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <PaginationBar pagination={matrixPag} />
          </div>
        </div>
      )}

      {tab === 'customers' && (
        <div className="card">
          <div className="card-title">
            <span>Customer / Buyer Summary</span>
            <input placeholder="Filter buyer..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ maxWidth: 240 }} />
          </div>
          <div className="table-wrap">
            <table className="erp-table">
              <thead>
                <tr>
                  <th>Customer / Buyer</th>
                  <th className="num">Lines</th>
                  <th className="num">Cartons</th>
                  <th className="num">Total Pairs</th>
                  <th className="num">Loose Pairs</th>
                  <th>Last Dispatch</th>
                </tr>
              </thead>
              <tbody>
                {customerPag.pagedRows.map((c) => (
                  <tr key={c.customer}>
                    <td><strong>{c.customer}</strong></td>
                    <td className="num">{c.shipments}</td>
                    <td className="num">{formatNum(c.cartons)}</td>
                    <td className="num"><strong>{formatNum(c.pairs)}</strong></td>
                    <td className="num">{formatNum(c.loose_pairs)}</td>
                    <td>{formatDate(c.last_date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <PaginationBar pagination={customerPag} />
        </div>
      )}

      <SaleInvoiceModal
        invoice={activeInvoice}
        onClose={() => setActiveInvoice(null)}
        onSaved={onRefresh}
        onError={onError}
      />
    </div>
  );
}
