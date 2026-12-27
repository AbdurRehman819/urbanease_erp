import React, { useMemo, useState } from 'react';
import { api } from '../api/client';
import { PageHeader, SizeGridInput, StatCard, StatusBadge, formatNum, formatDate, todayISO } from '../components/UI';
import { DownloadCsvButton, PaginationBar, usePagination } from '../components/PaginationBar';
import { downloadCsv } from '../utils/exportCsv';

const DEFAULT_CATEGORIES = ['Insoles', 'Packaging', 'Chemicals & Raw', 'General Store'];

export default function ModuleInventory({ data, onRefresh, onError, initialTab = 'summary' }) {
  const { inventory, dashboard, articles, colors, sizes, insoleMovements = [] } = data;
  const { summary, transactions, upperReceipts } = inventory;
  const { uppers, insoles } = dashboard;

  const [tab, setTab] = useState(initialTab);
  const [saving, setSaving] = useState(false);

  // Summary filters
  const [summarySearch, setSummarySearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Uppers receipt form & filters
  const [upperForm, setUpperForm] = useState({
    receipt_date: todayISO(),
    article_code: articles[0]?.code || 'UE01',
    color_name: colors[0]?.name || 'Black',
    supplier_remarks: '',
    sizesMap: Object.fromEntries(sizes.map((s) => [s, ''])),
  });
  const [uSearch, setUSearch] = useState('');
  const [uArt, setUArt] = useState('ALL');
  const [uCol, setUCol] = useState('ALL');
  const [uFrom, setUFrom] = useState('');
  const [uTo, setUTo] = useState('');

  // Store tx form & filters
  const [txForm, setTxForm] = useState({
    tx_date: todayISO(),
    item_id: summary[0]?.id || '',
    tx_type: 'IN',
    qty: '',
    party_remarks: '',
  });
  const [txTypeTab, setTxTypeTab] = useState('IN');
  const [txItemFilter, setTxItemFilter] = useState('ALL');
  const [txSearch, setTxSearch] = useState('');
  const [txFrom, setTxFrom] = useState('');
  const [txTo, setTxTo] = useState('');

  // New item form
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'General Store',
    unit: 'pcs',
    min_level: '',
    is_insole_packet: false,
  });

  // Insole movement form
  const [insoleForm, setInsoleForm] = useState({
    move_date: todayISO(),
    stage: 'TO_PRINTING',
    remarks: '',
    sizesMap: Object.fromEntries(sizes.map((s) => [s, ''])),
  });

  const categories = useMemo(
    () => Array.from(new Set([...DEFAULT_CATEGORIES, ...summary.map((i) => i.category || 'General Store')])),
    [summary]
  );

  const filteredSummary = useMemo(() => {
    const q = summarySearch.trim().toLowerCase();
    return summary.filter((i) => {
      if (categoryFilter !== 'ALL' && (i.category || 'General Store') !== categoryFilter) return false;
      if (statusFilter !== 'ALL' && i.status !== statusFilter) return false;
      if (q && !`${i.name} ${i.category} ${i.unit}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [summary, summarySearch, categoryFilter, statusFilter]);

  const filteredUppers = useMemo(() => {
    const q = uSearch.trim().toLowerCase();
    return upperReceipts.filter((r) => {
      if (uArt !== 'ALL' && r.article_code !== uArt) return false;
      if (uCol !== 'ALL' && r.color_name !== uCol) return false;
      const d = formatDate(r.receipt_date);
      if (uFrom && d < uFrom) return false;
      if (uTo && d > uTo) return false;
      if (q && !`${r.article_code} ${r.color_name} ${r.size_code} ${r.supplier_remarks || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [upperReceipts, uSearch, uArt, uCol, uFrom, uTo]);

  const filteredTx = useMemo(() => {
    const q = txSearch.trim().toLowerCase();
    return transactions.filter((t) => {
      if (t.tx_type !== txTypeTab) return false;
      if (txItemFilter !== 'ALL' && String(t.item_id) !== String(txItemFilter)) return false;
      const d = formatDate(t.tx_date);
      if (txFrom && d < txFrom) return false;
      if (txTo && d > txTo) return false;
      if (q && !`${t.item_name} ${t.party_remarks || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [transactions, txTypeTab, txItemFilter, txSearch, txFrom, txTo]);

  const summaryPag = usePagination(filteredSummary, 25);
  const uppersPag = usePagination(filteredUppers, 25);
  const txPag = usePagination(filteredTx, 25);
  const insolePag = usePagination(insoleMovements, 25);

  const lowOrOut = summary.filter((i) => i.status === 'LOW' || i.status === 'OUT OF STOCK').length;

  async function handleAddUppers(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/inventory/uppers', {
        receipt_date: upperForm.receipt_date,
        article_code: upperForm.article_code,
        color_name: upperForm.color_name,
        sizes_map: upperForm.sizesMap,
        supplier_remarks: upperForm.supplier_remarks,
      });
      setUpperForm((f) => ({ ...f, sizesMap: Object.fromEntries(sizes.map((s) => [s, ''])), supplier_remarks: '' }));
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleAddTx(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/inventory/transactions', {
        ...txForm,
        item_id: txForm.item_id || summary[0]?.id,
        qty: Number(txForm.qty),
      });
      setTxForm((f) => ({ ...f, qty: '', party_remarks: '' }));
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleAddItem(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/inventory/items', newItem);
      setNewItem({ name: '', category: 'General Store', unit: 'pcs', min_level: '', is_insole_packet: false });
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleMinLevelChange(item, val) {
    try {
      await api.patch(`/inventory/items/${item.id}`, { min_level: val === '' ? null : Number(val) });
      await onRefresh();
    } catch (err) {
      onError(err.message);
    }
  }

  async function handleAddInsoleMove(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/production/insoles', {
        move_date: insoleForm.move_date,
        stage: insoleForm.stage,
        sizes_map: insoleForm.sizesMap,
        remarks: insoleForm.remarks,
      });
      setInsoleForm((f) => ({
        ...f,
        sizesMap: Object.fromEntries(sizes.map((s) => [s, ''])),
        remarks: '',
      }));
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <PageHeader
        title="Module 1: Inventory Management"
        subtitle="Flexible store stock across Raw Uppers (direct pairs), Insoles, Packaging, Chemicals & General Store"
        actions={
          <>
            <DownloadCsvButton
              label="Download Store Summary CSV"
              onClick={() =>
                downloadCsv(
                  `urbanease-inventory-summary-${todayISO()}.csv`,
                  [
                    { label: 'Sr', get: (r) => r.sr_no || '' },
                    { label: 'Category', get: (r) => r.category },
                    { label: 'Item', get: (r) => r.name },
                    { label: 'Unit', get: (r) => r.unit },
                    { label: 'In', get: (r) => r.total_in },
                    { label: 'Out', get: (r) => r.out },
                    { label: 'Remaining', get: (r) => r.remaining },
                    { label: 'Min Level', get: (r) => r.min_level ?? '' },
                    { label: 'Status', get: (r) => r.status },
                  ],
                  filteredSummary
                )
              }
            />
            <DownloadCsvButton
              label="Download Uppers Received CSV"
              onClick={() =>
                downloadCsv(
                  `urbanease-uppers-received-${todayISO()}.csv`,
                  [
                    { label: 'Date', get: (r) => formatDate(r.receipt_date) },
                    { label: 'Article', get: (r) => r.article_code },
                    { label: 'Colour', get: (r) => r.color_name },
                    { label: 'Size', get: (r) => r.size_code },
                    { label: 'Qty (Pairs)', get: (r) => r.qty_pairs },
                    { label: 'Supplier / Remarks', get: (r) => r.supplier_remarks || '' },
                  ],
                  filteredUppers
                )
              }
            />
          </>
        }
      />

      <div className="kpi-grid">
        <StatCard label="Raw Uppers Received" value={formatNum(uppers.received_total_pairs)} sub={`${formatNum(uppers.raw_in_store_pairs)} pairs still in raw store`} />
        <StatCard label="Insole Packets Available" value={formatNum(summary.find((i) => i.name === 'Insole Packet' || i.is_insole_packet)?.remaining || 0)} sub={`${formatNum((insoles?.by_size || []).reduce((s, r) => s + (r.in_store_raw || 0), 0))} insoles in raw store`} />
        <StatCard label="Store Items Tracked" value={summary.length} sub={`${categories.length} categories`} />
        <StatCard highlight={lowOrOut > 0} label="Low / Out of Stock" value={lowOrOut} sub="Store alerts" />
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'summary' ? 'active' : ''}`} onClick={() => setTab('summary')}>
          Store Stock Summary
        </button>
        <button className={`tab-btn ${tab === 'uppers' ? 'active' : ''}`} onClick={() => setTab('uppers')}>
          Raw Uppers Received (Pairs)
        </button>
        <button className={`tab-btn ${tab === 'insoles' ? 'active' : ''}`} onClick={() => setTab('insoles')}>
          Insoles Inventory
        </button>
        <button className={`tab-btn ${tab === 'ledger' ? 'active' : ''}`} onClick={() => setTab('ledger')}>
          Store Stock IN / OUT
        </button>
        <button className={`tab-btn ${tab === 'manage' ? 'active' : ''}`} onClick={() => setTab('manage')}>
          + Add / Manage Items
        </button>
      </div>

      {/* TAB 1: STORE STOCK SUMMARY */}
      {tab === 'summary' && (
        <div className="card">
          <div className="toolbar">
            <input placeholder="Search item, category, unit..." value={summarySearch} onChange={(e) => setSummarySearch(e.target.value)} />
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="ALL">All Categories</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="ALL">All Statuses</option>
              <option value="OK">OK</option>
              <option value="LOW">LOW</option>
              <option value="OUT OF STOCK">OUT OF STOCK</option>
            </select>
          </div>
          <div className="table-wrap">
            <table className="erp-table">
              <thead>
                <tr>
                  <th>Sr</th>
                  <th>Category</th>
                  <th>Item</th>
                  <th>Unit</th>
                  <th className="num">Total In</th>
                  <th className="num">Out</th>
                  <th className="num">Remaining</th>
                  <th className="num">Min Level</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {summaryPag.pagedRows.map((item, idx) => (
                  <tr key={item.id}>
                    <td>{item.sr_no || idx + 1}</td>
                    <td><span className="badge neutral">{item.category}</span></td>
                    <td>
                      <strong>{item.name}</strong>
                    </td>
                    <td>{item.unit}</td>
                    <td className="num">{formatNum(item.total_in, item.total_in % 1 === 0 ? 0 : 2)}</td>
                    <td className="num">{formatNum(item.out, item.out % 1 === 0 ? 0 : 2)}</td>
                    <td className="num"><strong>{formatNum(item.remaining, item.remaining % 1 === 0 ? 0 : 2)}</strong></td>
                    <td className="num">
                      <input
                        type="number"
                        defaultValue={item.min_level ?? ''}
                        placeholder="—"
                        style={{ width: 78, padding: '4px 6px', textAlign: 'right', borderRadius: 6, border: '1px solid #cbd5e1' }}
                        onBlur={(e) => {
                          const cur = item.min_level === null ? '' : String(item.min_level);
                          if (e.target.value !== cur) handleMinLevelChange(item, e.target.value);
                        }}
                      />
                    </td>
                    <td><StatusBadge status={item.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <PaginationBar pagination={summaryPag} />
        </div>
      )}

      {/* TAB 2: DIRECT RAW UPPERS RECEIVED (PAIRS) */}
      {tab === 'uppers' && (
        <>
          <div className="card">
            <div className="card-title">
              <span>Receive Raw Uppers (Enter exact pairs directly — Sizes 36–41)</span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button type="button" className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => setUpperForm((f) => ({ ...f, sizesMap: Object.fromEntries(sizes.map((s) => [s, '100'])) }))}>Fill 100</button>
                <button type="button" className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => setUpperForm((f) => ({ ...f, sizesMap: Object.fromEntries(sizes.map((s) => [s, '200'])) }))}>Fill 200</button>
                <button type="button" className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => setUpperForm((f) => ({ ...f, sizesMap: Object.fromEntries(sizes.map((s) => [s, '400'])) }))}>Fill 400</button>
              </div>
            </div>
            <form onSubmit={handleAddUppers}>
              <div className="form-grid" style={{ marginBottom: 12 }}>
                <div className="field">
                  <label>Receipt Date</label>
                  <input type="date" required value={upperForm.receipt_date} onChange={(e) => setUpperForm({ ...upperForm, receipt_date: e.target.value })} />
                </div>
                <div className="field">
                  <label>Article</label>
                  <select value={upperForm.article_code} onChange={(e) => setUpperForm({ ...upperForm, article_code: e.target.value })}>
                    {articles.map((a) => <option key={a.code} value={a.code}>{a.code}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label>Colour</label>
                  <select value={upperForm.color_name} onChange={(e) => setUpperForm({ ...upperForm, color_name: e.target.value })}>
                    {colors.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label>Supplier / Lot Remarks</label>
                  <input placeholder="e.g. Lot #12" value={upperForm.supplier_remarks} onChange={(e) => setUpperForm({ ...upperForm, supplier_remarks: e.target.value })} />
                </div>
              </div>
              <SizeGridInput sizes={sizes} values={upperForm.sizesMap} onChange={(m) => setUpperForm({ ...upperForm, sizesMap: m })} />
              <div style={{ marginTop: 12 }}>
                <button className="btn btn-primary" disabled={saving}>Record Uppers Received (Pairs)</button>
              </div>
            </form>
          </div>

          <div className="card">
            <div className="toolbar">
              <strong style={{ fontSize: 14 }}>Raw Uppers Receipts Ledger</strong>
              <input placeholder="Search..." value={uSearch} onChange={(e) => setUSearch(e.target.value)} />
              <select value={uArt} onChange={(e) => setUArt(e.target.value)}>
                <option value="ALL">All Articles</option>
                {articles.map((a) => <option key={a.code} value={a.code}>{a.code}</option>)}
              </select>
              <select value={uCol} onChange={(e) => setUCol(e.target.value)}>
                <option value="ALL">All Colours</option>
                {colors.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
              </select>
              <input type="date" value={uFrom} onChange={(e) => setUFrom(e.target.value)} />
              <input type="date" value={uTo} onChange={(e) => setUTo(e.target.value)} />
              <span style={{ marginLeft: 'auto', fontSize: 12.5, color: '#64748b' }}>
                Filtered: <strong>{formatNum(filteredUppers.reduce((s, r) => s + r.qty_pairs, 0))}</strong> pairs
              </span>
            </div>
            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Article</th>
                    <th>Colour</th>
                    <th>Size</th>
                    <th className="num">Qty (Pairs)</th>
                    <th>Supplier / Remarks</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {uppersPag.pagedRows.map((r) => (
                    <tr key={r.id}>
                      <td>{formatDate(r.receipt_date)}</td>
                      <td><strong>{r.article_code}</strong></td>
                      <td>{r.color_name}</td>
                      <td>{r.size_code}</td>
                      <td className="num"><strong>{formatNum(r.qty_pairs)}</strong></td>
                      <td style={{ color: '#64748b' }}>{r.supplier_remarks || '—'}</td>
                      <td className="num">
                        <button className="btn btn-danger-ghost" onClick={() => api.del(`/inventory/uppers/${r.id}`).then(onRefresh).catch((e) => onError(e.message))}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <PaginationBar pagination={uppersPag} />
          </div>
        </>
      )}


      {/* TAB 4: STORE STOCK IN / OUT */}
      {tab === 'ledger' && (
        <>
          <div className="card">
            <div className="card-title">Record Store Stock IN / Stock OUT</div>
            <form onSubmit={handleAddTx} className="form-grid">
              <div className="field">
                <label>Date</label>
                <input type="date" required value={txForm.tx_date} onChange={(e) => setTxForm({ ...txForm, tx_date: e.target.value })} />
              </div>
              <div className="field">
                <label>Movement</label>
                <select value={txForm.tx_type} onChange={(e) => setTxForm({ ...txForm, tx_type: e.target.value })}>
                  <option value="IN">STOCK IN (Received)</option>
                  <option value="OUT">STOCK OUT (Issued)</option>
                </select>
              </div>
              <div className="field">
                <label>Item</label>
                <select value={txForm.item_id || summary[0]?.id || ''} onChange={(e) => setTxForm({ ...txForm, item_id: e.target.value })}>
                  {summary.map((i) => <option key={i.id} value={i.id}>{i.name} ({i.unit})</option>)}
                </select>
              </div>
              <div className="field">
                <label>Qty</label>
                <input type="number" step="0.01" min="0.01" required value={txForm.qty} onChange={(e) => setTxForm({ ...txForm, qty: e.target.value })} />
              </div>
              <div className="field">
                <label>Supplier / Issued To / Remarks</label>
                <input value={txForm.party_remarks} onChange={(e) => setTxForm({ ...txForm, party_remarks: e.target.value })} placeholder="Optional" />
              </div>
              <button className="btn btn-primary" disabled={saving}>Record Movement</button>
            </form>
          </div>

          <div className="card">
            <div className="tabs">
              <button className={`tab-btn ${txTypeTab === 'IN' ? 'active' : ''}`} onClick={() => setTxTypeTab('IN')}>
                Stock IN Ledger
              </button>
              <button className={`tab-btn ${txTypeTab === 'OUT' ? 'active' : ''}`} onClick={() => setTxTypeTab('OUT')}>
                Stock OUT Ledger
              </button>
            </div>
            <div className="toolbar">
              <input placeholder="Search item or remarks..." value={txSearch} onChange={(e) => setTxSearch(e.target.value)} />
              <select value={txItemFilter} onChange={(e) => setTxItemFilter(e.target.value)}>
                <option value="ALL">All Items</option>
                {summary.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
              </select>
              <input type="date" value={txFrom} onChange={(e) => setTxFrom(e.target.value)} />
              <input type="date" value={txTo} onChange={(e) => setTxTo(e.target.value)} />
              <DownloadCsvButton
                label="Download Filtered CSV"
                onClick={() =>
                  downloadCsv(
                    `urbanease-store-${txTypeTab.toLowerCase()}-${todayISO()}.csv`,
                    [
                      { label: 'Date', get: (r) => formatDate(r.tx_date) },
                      { label: 'Type', get: (r) => r.tx_type },
                      { label: 'Item', get: (r) => r.item_name },
                      { label: 'Category', get: (r) => r.item_category || '' },
                      { label: 'Qty', get: (r) => r.qty },
                      { label: 'Party / Remarks', get: (r) => r.party_remarks || '' },
                    ],
                    filteredTx
                  )
                }
              />
            </div>
            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Item</th>
                    <th>Category</th>
                    <th className="num">Qty</th>
                    <th>Party / Remarks</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {txPag.pagedRows.map((t) => (
                    <tr key={t.id}>
                      <td>{formatDate(t.tx_date)}</td>
                      <td><strong>{t.item_name}</strong></td>
                      <td><span className="badge neutral">{t.item_category || 'General Store'}</span></td>
                      <td className="num"><strong>{formatNum(t.qty, Number(t.qty) % 1 === 0 ? 0 : 2)}</strong></td>
                      <td style={{ color: '#64748b' }}>{t.party_remarks || '—'}</td>
                      <td className="num">
                        <button className="btn btn-danger-ghost" onClick={() => api.del(`/inventory/transactions/${t.id}`).then(onRefresh).catch((e) => onError(e.message))}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <PaginationBar pagination={txPag} />
          </div>
        </>
      )}

      {/* TAB 3: INSOLES INVENTORY */}
      {tab === 'insoles' && (
        <>
          <div className="card">
            <div className="card-title">
              <span>Size-Wise Insoles Stock (36–41)</span>
              <DownloadCsvButton
                label="Download Insoles Stock"
                onClick={() =>
                  downloadCsv(
                    `urbanease-insoles-stock-${todayISO()}.xls`,
                    [
                      { label: 'Size', get: (r) => r.size },
                      { label: 'Received (Insoles)', get: (r) => r.received },
                      { label: 'Sent to Printing', get: (r) => r.sent_to_printing },
                      { label: 'Sent to Production', get: (r) => r.sent_to_assembly },
                      { label: 'In Store (Raw)', get: (r) => r.in_store_raw },
                      { label: 'At Printing', get: (r) => r.at_printing },
                      { label: 'Status', get: (r) => r.status },
                    ],
                    insoles?.by_size || []
                  )
                }
              />
            </div>
            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Size</th>
                    <th className="num">Received</th>
                    <th className="num">Sent to Printing</th>
                    <th className="num">Sent to Production</th>
                    <th className="num">In Store (Raw)</th>
                    <th className="num">At Printing</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {(insoles?.by_size || []).map((r) => (
                    <tr key={r.size}>
                      <td><strong>Size {r.size}</strong></td>
                      <td className="num">{formatNum(r.received)}</td>
                      <td className="num">{formatNum(r.sent_to_printing)}</td>
                      <td className="num">{formatNum(r.sent_to_assembly)}</td>
                      <td className="num"><strong>{formatNum(r.in_store_raw)}</strong></td>
                      <td className="num">{formatNum(r.at_printing)}</td>
                      <td><StatusBadge status={r.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <div className="card-title">Issue Insoles (To Printing / To Production)</div>
            <form onSubmit={handleAddInsoleMove}>
              <div className="form-grid" style={{ marginBottom: 12 }}>
                <div className="field">
                  <label>Date</label>
                  <input type="date" required value={insoleForm.move_date} onChange={(e) => setInsoleForm({ ...insoleForm, move_date: e.target.value })} />
                </div>
                <div className="field">
                  <label>Stage</label>
                  <select value={insoleForm.stage} onChange={(e) => setInsoleForm({ ...insoleForm, stage: e.target.value })}>
                    <option value="TO_PRINTING">Sent to Printing</option>
                    <option value="TO_ASSEMBLY">Sent to Production</option>
                  </select>
                </div>
                <div className="field">
                  <label>Remarks (opt.)</label>
                  <input placeholder="Enter remarks" value={insoleForm.remarks} onChange={(e) => setInsoleForm({ ...insoleForm, remarks: e.target.value })} />
                </div>
              </div>
              <SizeGridInput
                sizes={sizes}
                values={insoleForm.sizesMap}
                onChange={(sizesMap) => setInsoleForm({ ...insoleForm, sizesMap })}
              />
              <div style={{ marginTop: 12 }}>
                <button className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Insole Movement'}
                </button>
              </div>
            </form>
          </div>

          <div className="card">
            <div className="card-title">Insole Movement History</div>
            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Stage</th>
                    <th>Size</th>
                    <th className="num">Qty (Insoles)</th>
                    <th>Remarks</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {insolePag.pagedRows.map((m) => (
                    <tr key={m.id}>
                      <td>{formatDate(m.move_date)}</td>
                      <td>
                        <StatusBadge status={m.stage === 'TO_PRINTING' ? 'SENT TO PRINTING' : 'SENT TO PRODUCTION'} />
                      </td>
                      <td><strong>Size {m.size_code}</strong></td>
                      <td className="num"><strong>{formatNum(m.qty_insoles)}</strong></td>
                      <td style={{ color: 'var(--text-muted)' }}>{m.remarks || '—'}</td>
                      <td className="num">
                        <button
                          className="btn btn-danger-ghost"
                          onClick={() => api.del(`/production/insoles/${m.id}`).then(onRefresh).catch((e) => onError(e.message))}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <PaginationBar pagination={insolePag} />
          </div>
        </>
      )}

      {/* TAB 5: MANAGE FLEXIBLE ITEMS */}
      {tab === 'manage' && (
        <div className="card">
          <div className="card-title">Add New Inventory Item (Flexible Category & Unit)</div>
          <form onSubmit={handleAddItem} className="form-grid" style={{ maxWidth: 820 }}>
            <div className="field">
              <label>Item Name</label>
              <input required value={newItem.name} onChange={(e) => setNewItem({ ...newItem, name: e.target.value })} placeholder="e.g. EVA Sheet / PU Glue" />
            </div>
            <div className="field">
              <label>Category</label>
              <input list="inv-categories" required value={newItem.category} onChange={(e) => setNewItem({ ...newItem, category: e.target.value })} />
              <datalist id="inv-categories">
                {categories.map((c) => <option key={c} value={c} />)}
              </datalist>
            </div>
            <div className="field">
              <label>Unit</label>
              <input required value={newItem.unit} onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })} placeholder="pairs, pcs, kg, drum, packet" />
            </div>
            <div className="field">
              <label>Min Alert Level</label>
              <input type="number" value={newItem.min_level} onChange={(e) => setNewItem({ ...newItem, min_level: e.target.value })} />
            </div>
            <button className="btn btn-primary" disabled={saving}>Create Item</button>
          </form>
        </div>
      )}
    </div>
  );
}
