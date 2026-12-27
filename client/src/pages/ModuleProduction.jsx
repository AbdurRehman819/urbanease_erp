import React, { useMemo, useState } from 'react';
import { api } from '../api/client';
import { PageHeader, SizeGridInput, StatCard, StatusBadge, formatNum, formatDate, todayISO } from '../components/UI';
import { DownloadCsvButton, PaginationBar, usePagination } from '../components/PaginationBar';
import { downloadCsv } from '../utils/exportCsv';

function StageBatchForm({ title, articles, colors, sizes, onSubmit, saving }) {
  const [date, setDate] = useState(todayISO());
  const [article, setArticle] = useState(articles[0]?.code || 'UE08');
  const [color, setColor] = useState(colors[0]?.name || 'Black');
  const [remarks, setRemarks] = useState('');
  const [sizesMap, setSizesMap] = useState(() => Object.fromEntries(sizes.map((s) => [s, ''])));

  const fillAll = (val) => setSizesMap(Object.fromEntries(sizes.map((s) => [s, val])));

  async function handleSubmit(e) {
    e.preventDefault();
    await onSubmit({ date, article, color, sizesMap, remarks });
    setSizesMap(Object.fromEntries(sizes.map((s) => [s, ''])));
    setRemarks('');
  }

  return (
    <div className="card">
      <div className="card-title">
        <span>{title}</span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button type="button" className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => fillAll('50')}>Fill 50</button>
          <button type="button" className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => fillAll('100')}>Fill 100</button>
          <button type="button" className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => fillAll('200')}>Fill 200</button>
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-grid" style={{ marginBottom: 12 }}>
          <div className="field">
            <label>Date</label>
            <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="field">
            <label>Article</label>
            <select value={article} onChange={(e) => setArticle(e.target.value)}>
              {articles.map((a) => <option key={a.code} value={a.code}>{a.code}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Colour</label>
            <select value={color} onChange={(e) => setColor(e.target.value)}>
              {colors.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Remarks</label>
            <input placeholder="Optional note" value={remarks} onChange={(e) => setRemarks(e.target.value)} />
          </div>
        </div>
        <SizeGridInput sizes={sizes} values={sizesMap} onChange={setSizesMap} />
        <div style={{ marginTop: 12 }}>
          <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Entries'}</button>
        </div>
      </form>
    </div>
  );
}

export default function ModuleProduction({ data, onRefresh, onError, initialTab = 'pipeline' }) {
  const { pipeline, strobelLogs, strobelSummary = [], assemblyIssues, finishedGoods, dispatch, dashboard, articles, colors, sizes, settings } = data;
  const { uppers } = dashboard;

  const [initMain, initFgSub] = String(initialTab || 'pipeline').split(':');
  const [tab, setTab] = useState(initMain || 'pipeline');
  const [saving, setSaving] = useState(false);

  // Shared filters
  const [search, setSearch] = useState('');
  const [artFilter, setArtFilter] = useState('ALL');
  const [colFilter, setColFilter] = useState('ALL');
  const [sizeFilter, setSizeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Finished Goods tab
  const [fgSubTab, setFgSubTab] = useState(initFgSub || 'ledger');
  const [fgGradeFilter, setFgGradeFilter] = useState('ALL');
  const [fgTypeFilter, setFgTypeFilter] = useState('ALL');
  const [fgForm, setFgForm] = useState({
    pack_date: todayISO(),
    article_code: articles[0]?.code || 'UE08',
    color_name: colors[0]?.name || 'Black',
    grade: 'A',
    cartons: '10',
    packing_mode: 'regular',
    remarks: '',
    sizes: Object.fromEntries(sizes.map((s) => [s, String(settings.pairs_per_size_regular_carton || 2)])),
  });

  const primaryColors = useMemo(() => colors.filter((c) => c.is_primary_column).map((c) => c.name), [colors]);
  const statuses = useMemo(() => Array.from(new Set(pipeline.map((r) => r.status))), [pipeline]);

  const filteredPipeline = useMemo(() => {
    const q = search.trim().toLowerCase();
    return pipeline.filter((r) => {
      if (artFilter !== 'ALL' && r.article_code !== artFilter) return false;
      if (colFilter !== 'ALL' && r.color_name !== colFilter) return false;
      if (sizeFilter !== 'ALL' && r.size_code !== sizeFilter) return false;
      if (statusFilter !== 'ALL' && r.status !== statusFilter) return false;
      if (q && !`${r.article_code} ${r.color_name} ${r.size_code} ${r.status}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [pipeline, search, artFilter, colFilter, sizeFilter, statusFilter]);

  const filteredStrobel = useMemo(() => {
    const q = search.trim().toLowerCase();
    return strobelLogs.filter((r) => {
      if (r.direction !== 'OUT') return false;
      if (artFilter !== 'ALL' && r.article_code !== artFilter) return false;
      if (colFilter !== 'ALL' && r.color_name !== colFilter) return false;
      if (sizeFilter !== 'ALL' && r.size_code !== sizeFilter) return false;
      const d = formatDate(r.log_date);
      if (dateFrom && d < dateFrom) return false;
      if (dateTo && d > dateTo) return false;
      if (q && !`${r.article_code} ${r.color_name} ${r.size_code} ${r.remarks || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [strobelLogs, artFilter, colFilter, sizeFilter, dateFrom, dateTo, search]);

  const filteredAssembly = useMemo(() => {
    const q = search.trim().toLowerCase();
    return assemblyIssues.filter((r) => {
      if (artFilter !== 'ALL' && r.article_code !== artFilter) return false;
      if (colFilter !== 'ALL' && r.color_name !== colFilter) return false;
      if (sizeFilter !== 'ALL' && r.size_code !== sizeFilter) return false;
      const d = formatDate(r.issue_date);
      if (dateFrom && d < dateFrom) return false;
      if (dateTo && d > dateTo) return false;
      if (q && !`${r.article_code} ${r.color_name} ${r.size_code} ${r.remarks || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [assemblyIssues, artFilter, colFilter, sizeFilter, dateFrom, dateTo, search]);

  const filteredFg = useMemo(() => {
    const q = search.trim().toLowerCase();
    return finishedGoods.logs.filter((r) => {
      if (artFilter !== 'ALL' && r.article_code !== artFilter) return false;
      if (colFilter !== 'ALL' && r.color_name !== colFilter) return false;
      if (fgGradeFilter !== 'ALL' && r.grade !== fgGradeFilter) return false;
      if (fgTypeFilter !== 'ALL' && r.carton_type !== fgTypeFilter) return false;
      const d = formatDate(r.pack_date);
      if (dateFrom && d < dateFrom) return false;
      if (dateTo && d > dateTo) return false;
      if (q && !`${r.article_code} ${r.color_name} ${r.carton_type} ${r.meaning} ${r.remarks || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [finishedGoods.logs, artFilter, colFilter, fgGradeFilter, fgTypeFilter, dateFrom, dateTo, search]);

  const filteredStrobelSummary = useMemo(() => {
    const q = search.trim().toLowerCase();
    return strobelSummary.filter((r) => {
      if (artFilter !== 'ALL' && r.article_code !== artFilter) return false;
      if (colFilter !== 'ALL' && r.color_name !== colFilter) return false;
      if (sizeFilter !== 'ALL' && r.size_code !== sizeFilter) return false;
      if (q && !`${r.article_code} ${r.color_name} ${r.size_code}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [strobelSummary, artFilter, colFilter, sizeFilter, search]);

  const filteredRegularStock = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (finishedGoods.regular_stock || []).filter((r) => {
      if (artFilter !== 'ALL' && r.article_code !== artFilter) return false;
      if (colFilter !== 'ALL' && r.color_name !== colFilter) return false;
      if (q && !`${r.article_code} ${r.color_name}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [finishedGoods.regular_stock, artFilter, colFilter, search]);

  const filteredCutLooseStock = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (finishedGoods.cut_loose_stock || []).filter((r) => {
      if (artFilter !== 'ALL' && r.article_code !== artFilter) return false;
      if (colFilter !== 'ALL' && r.color_name !== colFilter) return false;
      if (q && !`${r.article_code} ${r.color_name}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [finishedGoods.cut_loose_stock, artFilter, colFilter, search]);

  const pipePag = usePagination(filteredPipeline, 25);
  const strobelPag = usePagination(filteredStrobel, 25);
  const strobelSumPag = usePagination(filteredStrobelSummary, 25);
  const asmPag = usePagination(filteredAssembly, 25);
  const fgPag = usePagination(filteredFg, 25);
  const regularPag = usePagination(filteredRegularStock, 25);
  const cutLoosePag = usePagination(filteredCutLooseStock, 25);
  const fgArtPag = usePagination(dispatch.by_article, 25);

  const customSum = sizes.reduce((sum, s) => sum + (Number(fgForm.sizes[s]) || 0), 0);
  const perCartonTarget = settings.pairs_per_finished_carton || 12;

  function handleFgModeChange(mode) {
    if (mode === 'loose') {
      setFgForm((f) => ({ ...f, packing_mode: 'loose', cartons: '0', sizes: Object.fromEntries(sizes.map((s) => [s, '0'])) }));
    } else if (mode === 'cut_size') {
      setFgForm((f) => ({ ...f, packing_mode: 'cut_size', cartons: f.cartons === '0' ? '1' : f.cartons, sizes: Object.fromEntries(sizes.map((s) => [s, '0'])) }));
    } else {
      setFgForm((f) => ({ ...f, packing_mode: 'regular', cartons: f.cartons === '0' ? '1' : f.cartons, sizes: Object.fromEntries(sizes.map((s) => [s, String(settings.pairs_per_size_regular_carton || 2)])) }));
    }
  }

  async function handleSaveStrobel({ date, article, color, sizesMap, remarks }) {
    setSaving(true);
    try {
      await api.post('/production/strobel', { log_date: date, direction: 'OUT', article_code: article, color_name: color, sizes_map: sizesMap, remarks });
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // Loose -> Complete Carton state & handler
  const [packTarget, setPackTarget] = useState(null);
  const [packForm, setPackForm] = useState({
    convert_date: todayISO(),
    sizes: { '36': '2', '37': '2', '38': '2', '39': '2', '40': '2', '41': '2' },
    remarks: '',
  });

  function openPackLooseModal(row) {
    // Smartly pre-fill 12 pairs with at least 1 in every size 36-41 up to available
    const alloc = {};
    let remaining = 12;
    for (const s of sizes) {
      alloc[s] = 1;
      remaining -= 1;
    }
    // Prefer adding +1 more to each size first (2 of each) where available
    for (const s of sizes) {
      if (remaining <= 0) break;
      if (row[`p_${s}`] >= alloc[s] + 1) {
        alloc[s] += 1;
        remaining -= 1;
      }
    }
    // If still < 12, fill from sizes with extra pairs
    while (remaining > 0) {
      let added = false;
      for (const s of sizes) {
        if (remaining <= 0) break;
        if (row[`p_${s}`] > alloc[s]) {
          alloc[s] += 1;
          remaining -= 1;
          added = true;
        }
      }
      if (!added) break;
    }
    setPackTarget(row);
    setPackForm({
      convert_date: todayISO(),
      sizes: Object.fromEntries(sizes.map((s) => [s, String(alloc[s])])),
      remarks: '',
    });
  }

  async function handlePackLooseSubmit(e) {
    e.preventDefault();
    if (!packTarget) return;
    setSaving(true);
    try {
      await api.post('/finished-goods/pack-loose', {
        convert_date: packForm.convert_date,
        article_code: packTarget.article_code,
        color_name: packTarget.color_name,
        grade: packTarget.grade,
        p_36: Number(packForm.sizes['36']) || 0,
        p_37: Number(packForm.sizes['37']) || 0,
        p_38: Number(packForm.sizes['38']) || 0,
        p_39: Number(packForm.sizes['39']) || 0,
        p_40: Number(packForm.sizes['40']) || 0,
        p_41: Number(packForm.sizes['41']) || 0,
        remarks: packForm.remarks,
      });
      setPackTarget(null);
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveAssembly({ date, article, color, sizesMap, remarks }) {
    setSaving(true);
    try {
      await api.post('/production/assembly', { issue_date: date, article_code: article, color_name: color, sizes_map: sizesMap, remarks });
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleAddFg(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/finished-goods', {
        pack_date: fgForm.pack_date,
        article_code: fgForm.article_code,
        color_name: fgForm.color_name,
        grade: fgForm.grade,
        cartons: fgForm.packing_mode === 'loose' ? 0 : Number(fgForm.cartons),
        packing_mode: fgForm.packing_mode,
        p_36: Number(fgForm.sizes['36']) || 0,
        p_37: Number(fgForm.sizes['37']) || 0,
        p_38: Number(fgForm.sizes['38']) || 0,
        p_39: Number(fgForm.sizes['39']) || 0,
        p_40: Number(fgForm.sizes['40']) || 0,
        p_41: Number(fgForm.sizes['41']) || 0,
        remarks: fgForm.remarks,
      });
      await onRefresh();
      if (fgForm.packing_mode === 'loose') {
        setFgForm((f) => ({ ...f, sizes: Object.fromEntries(sizes.map((s) => [s, '0'])), remarks: '' }));
      }
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <PageHeader
        title="Module 2: Production Floor & Packing"
        subtitle="Track Raw Uppers → Strobel → Production → Finished Goods (Regular cartons, Cut-size cartons & Loose Pairs)"
      />

      <div className="kpi-grid">
        <StatCard label="Strobled Uppers" value={formatNum(uppers.sent_to_strobel_pairs)} sub="Sent to Strobel = Strobled (no IN/OUT)" />
        <StatCard label="Strobel Ready in Store" value={formatNum(uppers.strobel_done_in_store_pairs)} sub="Ready for production" />
        <StatCard label="At Production Floor" value={formatNum(uppers.at_assembly_pairs)} sub={`Issued ${formatNum(uppers.sent_to_assembly_pairs)}`} />
        <StatCard highlight label="In Store (Cartons / Loose)" value={`${formatNum(finishedGoods.total_cartons_in_store ?? finishedGoods.total_cartons)} ctns`} sub={`${formatNum(finishedGoods.loose_pairs_in_store ?? finishedGoods.loose_pairs)} loose pairs (separate)`} />
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'pipeline' ? 'active' : ''}`} onClick={() => setTab('pipeline')}>
          Pipeline Tracker
        </button>
        <button className={`tab-btn ${tab === 'strobel' ? 'active' : ''}`} onClick={() => setTab('strobel')}>
          Strobel Stage (Upper Stock)
        </button>
        <button className={`tab-btn ${tab === 'assembly' ? 'active' : ''}`} onClick={() => setTab('assembly')}>
          Production Issue
        </button>
        <button className={`tab-btn ${tab === 'finished' ? 'active' : ''}`} onClick={() => setTab('finished')}>
          Finished Goods (Packing)
        </button>
      </div>

      {/* TAB 1: PIPELINE */}
      {tab === 'pipeline' && (
        <div className="card">
          <div className="toolbar">
            <input placeholder="Search article, colour, status..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <select value={artFilter} onChange={(e) => setArtFilter(e.target.value)}>
              <option value="ALL">All Articles</option>
              {articles.map((a) => <option key={a.code} value={a.code}>{a.code}</option>)}
            </select>
            <select value={colFilter} onChange={(e) => setColFilter(e.target.value)}>
              <option value="ALL">All Colours</option>
              {colors.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
            </select>
            <select value={sizeFilter} onChange={(e) => setSizeFilter(e.target.value)}>
              <option value="ALL">All Sizes</option>
              {sizes.map((s) => <option key={s} value={s}>Size {s}</option>)}
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="ALL">All Statuses</option>
              {statuses.map((st) => <option key={st} value={st}>{st}</option>)}
            </select>
            <DownloadCsvButton
              label="Download Pipeline CSV"
              onClick={() =>
                downloadCsv(
                  `urbanease-pipeline-${todayISO()}.csv`,
                  [
                    { label: 'Article', get: (r) => r.article_code },
                    { label: 'Colour', get: (r) => r.color_name },
                    { label: 'Size', get: (r) => r.size_code },
                    { label: 'Raw Received', get: (r) => r.received_raw },
                    { label: 'Raw in Store', get: (r) => r.raw_in_store },
                    { label: 'Strobled', get: (r) => r.sent_to_strobel },
                    { label: 'Ready Store', get: (r) => r.ready_in_store },
                    { label: 'Sent Production', get: (r) => r.sent_to_assembly },
                    { label: 'At Production', get: (r) => r.at_assembly_now },
                    { label: 'Packed', get: (r) => r.packed },
                    { label: 'Dispatched', get: (r) => r.dispatched },
                    { label: 'Finished Store', get: (r) => r.finished_in_store },
                    { label: 'Status', get: (r) => r.status },
                  ],
                  filteredPipeline
                )
              }
            />
          </div>
          <div className="table-wrap">
            <table className="erp-table">
              <thead>
                <tr>
                  <th>Article</th>
                  <th>Colour</th>
                  <th>Size</th>
                  <th className="num">Received</th>
                  <th className="num">Raw Store</th>
                  <th className="num">Strobled</th>
                  <th className="num">Ready Store</th>
                  <th className="num">Sent Prod</th>
                  <th className="num">At Prod</th>
                  <th className="num">Packed</th>
                  <th className="num">Dispatched</th>
                  <th className="num">Finished</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {pipePag.pagedRows.map((r, i) => (
                  <tr key={`${r.article_code}-${r.color_name}-${r.size_code}-${i}`}>
                    <td><strong>{r.article_code}</strong></td>
                    <td>{r.color_name}</td>
                    <td>{r.size_code}</td>
                    <td className="num">{formatNum(r.received_raw)}</td>
                    <td className="num">{formatNum(r.raw_in_store)}</td>
                    <td className="num">{formatNum(r.sent_to_strobel)}</td>
                    <td className="num">{formatNum(r.ready_in_store)}</td>
                    <td className="num">{formatNum(r.sent_to_assembly)}</td>
                    <td className="num" style={{ color: r.at_assembly_now < 0 ? '#dc2626' : undefined }}>{formatNum(r.at_assembly_now)}</td>
                    <td className="num">{formatNum(r.packed)}</td>
                    <td className="num">{formatNum(r.dispatched)}</td>
                    <td className="num"><strong>{formatNum(r.finished_in_store)}</strong></td>
                    <td><StatusBadge status={r.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <PaginationBar pagination={pipePag} />
        </div>
      )}

      {/* TAB 2: STROBEL STAGE */}
      {tab === 'strobel' && (
        <>
          <StageBatchForm title="Send Uppers to Strobel (Marked as Strobled · Sizes 36–41)" articles={articles} colors={colors} sizes={sizes} onSubmit={handleSaveStrobel} saving={saving} />

          <div className="card">
            <div className="card-title">
              <span>Strobled Uppers Summary (Sent to Strobel = Strobled · Pairs)</span>
              <DownloadCsvButton
                label="Download Strobled CSV"
                onClick={() =>
                  downloadCsv(
                    `urbanease-strobled-summary-${todayISO()}.csv`,
                    [
                      { label: 'Article', get: (r) => r.article_code },
                      { label: 'Colour', get: (r) => r.color_name },
                      { label: 'Size', get: (r) => r.size_code },
                      { label: 'Strobled (Pairs)', get: (r) => r.strobled_pairs },
                    ],
                    filteredStrobelSummary
                  )
                }
              />
            </div>
            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Article</th>
                    <th>Colour</th>
                    <th>Size</th>
                    <th className="num">Strobled (Pairs)</th>
                  </tr>
                </thead>
                <tbody>
                  {strobelSumPag.pagedRows.map((r) => (
                    <tr key={`${r.article_code}-${r.color_name}-${r.size_code}`}>
                      <td><strong>{r.article_code}</strong></td>
                      <td>{r.color_name}</td>
                      <td>{r.size_code}</td>
                      <td className="num"><strong>{formatNum(r.strobled_pairs)}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <PaginationBar pagination={strobelSumPag} />
          </div>

          <div className="card">
            <div className="card-title">Strobled Uppers Ledger</div>
            <div className="toolbar">
              <input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
              <select value={artFilter} onChange={(e) => setArtFilter(e.target.value)}>
                <option value="ALL">All Articles</option>
                {articles.map((a) => <option key={a.code} value={a.code}>{a.code}</option>)}
              </select>
              <select value={colFilter} onChange={(e) => setColFilter(e.target.value)}>
                <option value="ALL">All Colours</option>
                {colors.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
              </select>
              <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
              <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
              <DownloadCsvButton
                label="Download Strobel CSV"
                onClick={() =>
                  downloadCsv(
                    `urbanease-strobled-${todayISO()}.csv`,
                    [
                      { label: 'Date', get: (r) => formatDate(r.log_date) },
                      { label: 'Article', get: (r) => r.article_code },
                      { label: 'Size', get: (r) => r.size_code },
                      { label: 'Colour', get: (r) => r.color_name },
                      { label: 'Qty (Pairs)', get: (r) => r.qty_pairs },
                      { label: 'Remarks', get: (r) => r.remarks || '' },
                    ],
                    filteredStrobel
                  )
                }
              />
            </div>
            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr><th>Date</th><th>Article</th><th>Size</th><th>Colour</th><th className="num">Qty (Pairs)</th><th>Remarks</th><th /></tr>
                </thead>
                <tbody>
                  {strobelPag.pagedRows.map((r) => (
                    <tr key={r.id}>
                      <td>{formatDate(r.log_date)}</td>
                      <td><strong>{r.article_code}</strong></td>
                      <td>{r.size_code}</td>
                      <td>{r.color_name}</td>
                      <td className="num"><strong>{formatNum(r.qty_pairs)}</strong></td>
                      <td style={{ color: '#64748b' }}>{r.remarks || '—'}</td>
                      <td className="num">
                        <button className="btn btn-danger-ghost" onClick={() => api.del(`/production/strobel/${r.id}`).then(onRefresh).catch((e) => onError(e.message))}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <PaginationBar pagination={strobelPag} />
          </div>
        </>
      )}

      {/* TAB 3: PRODUCTION ISSUE */}
      {tab === 'assembly' && (
        <>
          <StageBatchForm title="Issue Uppers to Production (Sizes 36–41)" articles={articles} colors={colors} sizes={sizes} onSubmit={handleSaveAssembly} saving={saving} />
          <div className="card">
            <div className="toolbar">
              <input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
              <select value={artFilter} onChange={(e) => setArtFilter(e.target.value)}>
                <option value="ALL">All Articles</option>
                {articles.map((a) => <option key={a.code} value={a.code}>{a.code}</option>)}
              </select>
              <select value={colFilter} onChange={(e) => setColFilter(e.target.value)}>
                <option value="ALL">All Colours</option>
                {colors.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
              </select>
              <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
              <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
              <DownloadCsvButton
                label="Download Production CSV"
                onClick={() =>
                  downloadCsv(
                    `urbanease-production-${todayISO()}.csv`,
                    [
                      { label: 'Date', get: (r) => formatDate(r.issue_date) },
                      { label: 'Article', get: (r) => r.article_code },
                      { label: 'Size', get: (r) => r.size_code },
                      { label: 'Colour', get: (r) => r.color_name },
                      { label: 'Qty (Pairs)', get: (r) => r.qty_pairs },
                      { label: 'Remarks', get: (r) => r.remarks || '' },
                    ],
                    filteredAssembly
                  )
                }
              />
            </div>
            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr><th>Date</th><th>Article</th><th>Size</th><th>Colour</th><th className="num">Qty (Pairs)</th><th>Remarks</th><th /></tr>
                </thead>
                <tbody>
                  {asmPag.pagedRows.map((r) => (
                    <tr key={r.id}>
                      <td>{formatDate(r.issue_date)}</td>
                      <td><strong>{r.article_code}</strong></td>
                      <td>{r.size_code}</td>
                      <td>{r.color_name}</td>
                      <td className="num"><strong>{formatNum(r.qty_pairs)}</strong></td>
                      <td style={{ color: '#64748b' }}>{r.remarks || '—'}</td>
                      <td className="num">
                        <button className="btn btn-danger-ghost" onClick={() => api.del(`/production/assembly/${r.id}`).then(onRefresh).catch((e) => onError(e.message))}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <PaginationBar pagination={asmPag} />
          </div>
        </>
      )}

      {/* TAB 4: FINISHED GOODS (PACKING) */}
      {tab === 'finished' && (
        <>
          <div className="tabs">
            <button className={`tab-btn ${fgSubTab === 'ledger' ? 'active' : ''}`} onClick={() => setFgSubTab('ledger')}>Production Entry &amp; Ledger</button>
            <button className={`tab-btn ${fgSubTab === 'loose_pack' ? 'active' : ''}`} onClick={() => setFgSubTab('loose_pack')}>
              Loose Pairs &amp; Pack into Carton ({(finishedGoods.loose_pairs_available || []).filter((x) => x.can_make_carton).length} ready)
            </button>
            <button className={`tab-btn ${fgSubTab === 'regular' ? 'active' : ''}`} onClick={() => setFgSubTab('regular')}>Regular Cartons Stock</button>
            <button className={`tab-btn ${fgSubTab === 'cut_loose' ? 'active' : ''}`} onClick={() => setFgSubTab('cut_loose')}>Cut-Size &amp; Loose Pairs Stock</button>
            <button className={`tab-btn ${fgSubTab === 'quality' ? 'active' : ''}`} onClick={() => setFgSubTab('quality')}>By Quality (A/B/C) &amp; Size</button>
            <button className={`tab-btn ${fgSubTab === 'articles' ? 'active' : ''}`} onClick={() => setFgSubTab('articles')}>Remaining by Article (Dozens)</button>
          </div>

          {fgSubTab === 'ledger' && (
            <>
              <div className="card">
                <div className="card-title">Log Produced Shoes (Carton Produced or Loose Pairs Produced)</div>
                <form onSubmit={handleAddFg}>
                  <div className="form-grid" style={{ marginBottom: 12 }}>
                    <div className="field">
                      <label>Pack Date</label>
                      <input type="date" required value={fgForm.pack_date} onChange={(e) => setFgForm({ ...fgForm, pack_date: e.target.value })} />
                    </div>
                    <div className="field">
                      <label>Production Type</label>
                      <select value={fgForm.packing_mode} onChange={(e) => handleFgModeChange(e.target.value)}>
                        <option value="regular">Regular Carton (12 pairs · min 1 of each size 36–41)</option>
                        <option value="cut_size">Cut-Size Carton (12 pairs · custom breakdown)</option>
                        <option value="loose">Loose Pairs Produced (enter pairs by size 36–41)</option>
                      </select>
                    </div>
                    <div className="field">
                      <label>Article</label>
                      <select value={fgForm.article_code} onChange={(e) => setFgForm({ ...fgForm, article_code: e.target.value })}>
                        {articles.map((a) => <option key={a.code} value={a.code}>{a.code}</option>)}
                      </select>
                    </div>
                    <div className="field">
                      <label>Colour</label>
                      <select value={fgForm.color_name} onChange={(e) => setFgForm({ ...fgForm, color_name: e.target.value })}>
                        {colors.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                      </select>
                    </div>
                    <div className="field">
                      <label>Grade</label>
                      <select value={fgForm.grade} onChange={(e) => setFgForm({ ...fgForm, grade: e.target.value })}>
                        <option value="A">A (Best)</option>
                        <option value="B">B</option>
                        <option value="C">C</option>
                      </select>
                    </div>
                    {fgForm.packing_mode !== 'loose' && (
                      <div className="field">
                        <label>Cartons</label>
                        <input type="number" min="1" required value={fgForm.cartons} onChange={(e) => setFgForm({ ...fgForm, cartons: e.target.value })} />
                      </div>
                    )}
                    <div className="field">
                      <label>Remarks</label>
                      <input placeholder="Optional note" value={fgForm.remarks} onChange={(e) => setFgForm({ ...fgForm, remarks: e.target.value })} />
                    </div>
                  </div>
                  <div style={{ background: 'var(--surface-alt)', padding: 12, borderRadius: 8, marginBottom: 12, border: '1px solid var(--border)' }}>
                    <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8, display: 'flex', justifyContent: 'space-between', color: 'var(--text)' }}>
                      <span>
                        {fgForm.packing_mode === 'loose'
                          ? 'Enter exact loose pairs per size'
                          : fgForm.packing_mode === 'regular'
                            ? `Regular carton breakdown (min 1 per size · target ${perCartonTarget})`
                            : `Cut-size pairs per size in 1 carton (target ${perCartonTarget})`}
                      </span>
                      <span>{fgForm.packing_mode === 'loose' ? `Total: ${customSum} pairs` : `${customSum} / ${perCartonTarget} pairs`}</span>
                    </div>
                    <SizeGridInput sizes={sizes} values={fgForm.sizes} onChange={(s) => setFgForm({ ...fgForm, sizes: s })} />
                  </div>
                  <button className="btn btn-primary" disabled={saving}>
                    {saving ? 'Saving...' : fgForm.packing_mode === 'loose' ? 'Add Loose Pairs' : 'Add Packed Entry'}
                  </button>
                </form>
              </div>

              <div className="card">
                <div className="toolbar">
                  <input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                  <select value={artFilter} onChange={(e) => setArtFilter(e.target.value)}>
                    <option value="ALL">All Articles</option>
                    {articles.map((a) => <option key={a.code} value={a.code}>{a.code}</option>)}
                  </select>
                  <select value={colFilter} onChange={(e) => setColFilter(e.target.value)}>
                    <option value="ALL">All Colours</option>
                    {colors.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                  </select>
                  <select value={fgGradeFilter} onChange={(e) => setFgGradeFilter(e.target.value)}>
                    <option value="ALL">All Grades</option>
                    <option value="A">Grade A</option>
                    <option value="B">Grade B</option>
                    <option value="C">Grade C</option>
                  </select>
                  <select value={fgTypeFilter} onChange={(e) => setFgTypeFilter(e.target.value)}>
                    <option value="ALL">All Types</option>
                    <option value="Regular">Regular</option>
                    <option value="Cut size">Cut size</option>
                    <option value="Single size">Single size</option>
                    <option value="Loose pairs">Loose pairs</option>
                  </select>
                  <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
                  <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
                  <DownloadCsvButton
                    label="Download Packed CSV"
                    onClick={() =>
                      downloadCsv(
                        `urbanease-finished-goods-${todayISO()}.csv`,
                        [
                          { label: 'Date', get: (r) => formatDate(r.pack_date) },
                          { label: 'Article', get: (r) => r.article_code },
                          { label: 'Colour', get: (r) => r.color_name },
                          { label: 'Grade', get: (r) => r.grade },
                          { label: 'Cartons', get: (r) => r.cartons },
                          { label: 'Type', get: (r) => r.carton_type },
                          { label: 'Total Pairs', get: (r) => r.total_pairs },
                          { label: 'Check', get: (r) => r.check_status },
                          { label: 'Breakdown', get: (r) => r.meaning },
                        ],
                        filteredFg
                      )
                    }
                  />
                </div>
                <div className="table-wrap">
                  <table className="erp-table">
                    <thead>
                      <tr>
                        <th>Date</th><th>Article</th><th>Colour</th><th>Grade</th><th className="num">Cartons</th><th>Type</th><th className="num">Pairs</th><th>Check</th><th>Breakdown</th><th />
                      </tr>
                    </thead>
                    <tbody>
                      {fgPag.pagedRows.map((r) => (
                        <tr key={r.id}>
                          <td>{formatDate(r.pack_date)}</td>
                          <td><strong>{r.article_code}</strong></td>
                          <td>{r.color_name}</td>
                          <td><span className="badge neutral">{r.grade}</span></td>
                          <td className="num">{formatNum(r.cartons)}</td>
                          <td><span className={`badge ${r.carton_type === 'Loose pairs' ? 'info' : 'neutral'}`}>{r.carton_type}</span></td>
                          <td className="num"><strong>{formatNum(r.total_pairs)}</strong></td>
                          <td><StatusBadge status={r.check_status} /></td>
                          <td style={{ fontSize: 12, color: '#475569' }}>{r.meaning}</td>
                          <td className="num">
                            <button className="btn btn-danger-ghost" onClick={() => api.del(`/finished-goods/${r.id}`).then(onRefresh).catch((e) => onError(e.message))}>Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <PaginationBar pagination={fgPag} />
              </div>
            </>
          )}

          {fgSubTab === 'quality' && (
            <div className="grid-2">
              <div className="card" style={{ marginTop: 0 }}>
                <div className="card-title">Ready in Store — By Grade (A / B / C)</div>
                <div className="table-wrap">
                  <table className="erp-table">
                    <thead>
                      <tr><th>Grade</th><th className="num">Regular</th><th className="num">Cut/Single</th><th className="num">Loose</th><th className="num">Cartons</th><th className="num">Total Pairs</th><th className="num">Share</th></tr>
                    </thead>
                    <tbody>
                      {dashboard.finished_quality.by_grade.map((g) => (
                        <tr key={g.grade}>
                          <td><strong>Grade {g.grade}</strong></td>
                          <td className="num">{formatNum(g.regular_cartons)}</td>
                          <td className="num">{formatNum(g.cut_size_cartons)}</td>
                          <td className="num">{formatNum(g.loose_pairs)}</td>
                          <td className="num">{formatNum(g.total_cartons)}</td>
                          <td className="num"><strong>{formatNum(g.total_pairs)}</strong></td>
                          <td className="num">{formatNum(g.share * 100, 1)}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="card" style={{ marginTop: 0 }}>
                <div className="card-title">By Size — Pairs in Store</div>
                <div className="table-wrap">
                  <table className="erp-table">
                    <thead>
                      <tr><th>Size</th><th className="num">Grade A</th><th className="num">Grade B</th><th className="num">Grade C</th><th className="num">Total Pairs</th></tr>
                    </thead>
                    <tbody>
                      {dashboard.finished_quality.by_size.map((s) => (
                        <tr key={s.size}>
                          <td><strong>{s.size}</strong></td>
                          <td className="num">{formatNum(s.A)}</td>
                          <td className="num">{formatNum(s.B)}</td>
                          <td className="num">{formatNum(s.C)}</td>
                          <td className="num"><strong>{formatNum(s.total)}</strong></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {fgSubTab === 'articles' && (
            <div className="card">
              <div className="card-title">
                <span>Remaining in Store by Article (Dozens)</span>
                <DownloadCsvButton
                  label="Download Article Matrix CSV"
                  onClick={() =>
                    downloadCsv(
                      `urbanease-article-color-stock-${todayISO()}.csv`,
                      [
                        { label: 'Article', get: (r) => r.article_code },
                        { label: 'Colour', get: (r) => r.color_name },
                        { label: 'Produced (Doz)', get: (r) => r.produced_dozens },
                        { label: 'Dispatched (Doz)', get: (r) => r.dispatched_dozens },
                        { label: 'Remaining (Doz)', get: (r) => r.remaining_dozens },
                        { label: 'Remaining (Pairs)', get: (r) => r.remaining_pairs },
                      ],
                      dispatch.by_article_color
                    )
                  }
                />
              </div>
              <div className="table-wrap">
                <table className="erp-table">
                  <thead>
                    <tr>
                      <th>Article</th>
                      {primaryColors.map((c) => <th className="num" key={c}>{c}</th>)}
                      <th className="num">Other</th>
                      <th className="num">Total (Dozens)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fgArtPag.pagedRows.map((a) => {
                      const otherDoz = Object.entries(a.colors).filter(([col]) => !primaryColors.includes(col)).reduce((s, [, v]) => s + v.remaining_dozens, 0);
                      const totalDoz = Object.values(a.colors).reduce((s, v) => s + v.remaining_dozens, 0);
                      return (
                        <tr key={a.article_code}>
                          <td><strong>{a.article_code}</strong></td>
                          {primaryColors.map((c) => {
                            const val = a.colors[c]?.remaining_dozens ?? 0;
                            return <td className="num" key={c}>{formatNum(val, val % 1 === 0 ? 0 : 2)}</td>;
                          })}
                          <td className="num">{formatNum(otherDoz, otherDoz % 1 === 0 ? 0 : 2)}</td>
                          <td className="num"><strong>{formatNum(totalDoz, totalDoz % 1 === 0 ? 0 : 2)}</strong></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <PaginationBar pagination={fgArtPag} />
            </div>
          )}

          {fgSubTab === 'regular' && (
            <div className="card">
              <div className="card-title">
                <span>Regular Cartons Stock Available (12 pairs / carton)</span>
                <DownloadCsvButton
                  label="Download Regular Stock CSV"
                  onClick={() =>
                    downloadCsv(
                      `urbanease-regular-cartons-stock-${todayISO()}.csv`,
                      [
                        { label: 'Article', get: (r) => r.article_code },
                        { label: 'Colour', get: (r) => r.color_name },
                        { label: 'Packed Ctns', get: (r) => r.packed_cartons },
                        { label: 'Dispatched Ctns', get: (r) => r.dispatched_cartons },
                        { label: 'Available Ctns', get: (r) => r.available_cartons },
                        { label: 'Available Pairs', get: (r) => r.available_pairs },
                      ],
                      filteredRegularStock
                    )
                  }
                />
              </div>
              <div className="toolbar">
                <input placeholder="Search article or colour..." value={search} onChange={(e) => setSearch(e.target.value)} />
                <select value={artFilter} onChange={(e) => setArtFilter(e.target.value)}>
                  <option value="ALL">All Articles</option>
                  {articles.map((a) => <option key={a.code} value={a.code}>{a.code}</option>)}
                </select>
                <select value={colFilter} onChange={(e) => setColFilter(e.target.value)}>
                  <option value="ALL">All Colours</option>
                  {colors.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div className="table-wrap">
                <table className="erp-table">
                  <thead>
                    <tr>
                      <th>Article</th>
                      <th>Colour</th>
                      <th className="num">Packed Ctns</th>
                      <th className="num">Dispatched Ctns</th>
                      <th className="num">Available Ctns</th>
                      <th className="num">Available Pairs</th>
                    </tr>
                  </thead>
                  <tbody>
                    {regularPag.pagedRows.map((r) => (
                      <tr key={`${r.article_code}-${r.color_name}`}>
                        <td><strong>{r.article_code}</strong></td>
                        <td>{r.color_name}</td>
                        <td className="num">{formatNum(r.packed_cartons)}</td>
                        <td className="num">{formatNum(r.dispatched_cartons)}</td>
                        <td className="num"><strong>{formatNum(r.available_cartons)}</strong></td>
                        <td className="num"><strong>{formatNum(r.available_pairs)}</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <PaginationBar pagination={regularPag} />
            </div>
          )}

          {fgSubTab === 'cut_loose' && (
            <div className="card">
              <div className="card-title">
                <span>Cut-Size Cartons &amp; Loose Pairs Available (By Size 36–41)</span>
                <DownloadCsvButton
                  label="Download Cut-Size & Loose CSV"
                  onClick={() =>
                    downloadCsv(
                      `urbanease-cutsize-loose-stock-${todayISO()}.csv`,
                      [
                        { label: 'Article', get: (r) => r.article_code },
                        { label: 'Colour', get: (r) => r.color_name },
                        { label: 'Cut Ctns Avail', get: (r) => r.cut_cartons_available },
                        { label: 'Loose Pairs Avail', get: (r) => r.loose_pairs_available ?? 0 },
                        ...sizes.map((s) => ({ label: `Size ${s} Avail`, get: (r) => r.available_by_size[s] || 0 })),
                        { label: 'Total Available Pairs', get: (r) => r.available_pairs },
                      ],
                      filteredCutLooseStock
                    )
                  }
                />
              </div>
              <div className="toolbar">
                <input placeholder="Search article or colour..." value={search} onChange={(e) => setSearch(e.target.value)} />
                <select value={artFilter} onChange={(e) => setArtFilter(e.target.value)}>
                  <option value="ALL">All Articles</option>
                  {articles.map((a) => <option key={a.code} value={a.code}>{a.code}</option>)}
                </select>
                <select value={colFilter} onChange={(e) => setColFilter(e.target.value)}>
                  <option value="ALL">All Colours</option>
                  {colors.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div className="table-wrap">
                <table className="erp-table">
                  <thead>
                    <tr>
                      <th>Article</th>
                      <th>Colour</th>
                      <th className="num">Cut Ctns Avail</th>
                      <th className="num">Loose Pairs Avail</th>
                      {sizes.map((s) => <th className="num" key={s}>Sz {s}</th>)}
                      <th className="num">Total Avail Pairs</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cutLoosePag.pagedRows.map((r) => (
                      <tr key={`${r.article_code}-${r.color_name}`}>
                        <td><strong>{r.article_code}</strong></td>
                        <td>{r.color_name}</td>
                        <td className="num">{formatNum(r.cut_cartons_available)}</td>
                        <td className="num"><strong>{formatNum(r.loose_pairs_available ?? 0)}</strong></td>
                        {sizes.map((s) => (
                          <td className="num" key={s}>{formatNum(r.available_by_size[s] || 0)}</td>
                        ))}
                        <td className="num"><strong>{formatNum(r.available_pairs)}</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <PaginationBar pagination={cutLoosePag} />
            </div>
          )}

          {fgSubTab === 'loose_pack' && (
            <>
              {packTarget && (
                <div className="card" style={{ borderLeft: '4px solid var(--brand)' }}>
                  <div className="card-title">
                    <span>
                      Pack Loose Pairs into 1 Complete Carton (12 pairs) — {packTarget.article_code} · {packTarget.color_name} · Grade {packTarget.grade}
                    </span>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => setPackTarget(null)}>Cancel</button>
                  </div>
                  <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 0 }}>
                    Every size (36–41) must have at least 1 pair and the total must equal 12 pairs (e.g. 2,2,2,2,2,2 or 3,1,2,2,2,2).
                  </p>
                  <form onSubmit={handlePackLooseSubmit}>
                    <div className="form-grid" style={{ marginBottom: 10 }}>
                      <div className="field">
                        <label>Conversion Date</label>
                        <input type="date" required value={packForm.convert_date} onChange={(e) => setPackForm({ ...packForm, convert_date: e.target.value })} />
                      </div>
                      <div className="field">
                        <label>Remarks (opt.)</label>
                        <input placeholder="e.g. Packed from loose rack" value={packForm.remarks} onChange={(e) => setPackForm({ ...packForm, remarks: e.target.value })} />
                      </div>
                    </div>
                    <SizeGridInput sizes={sizes} values={packForm.sizes} onChange={(s) => setPackForm({ ...packForm, sizes: s })} />
                    <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 13 }}>
                        <strong>Total Selected:</strong>{' '}
                        {sizes.reduce((sum, s) => sum + (Number(packForm.sizes[s]) || 0), 0)} / 12 pairs
                      </span>
                      <button className="btn btn-primary" disabled={saving}>
                        {saving ? 'Packing...' : 'Confirm Complete Carton (12 pairs)'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="card">
                <div className="card-title">
                  <span>Available Loose Pairs by Article · Colour · Grade (Convert to Complete Cartons)</span>
                </div>
                <div className="table-wrap">
                  <table className="erp-table">
                    <thead>
                      <tr>
                        <th>Article</th>
                        <th>Colour</th>
                        <th>Grade</th>
                        {sizes.map((s) => <th className="num" key={s}>Sz {s}</th>)}
                        <th className="num">Total Loose</th>
                        <th>Carton Ready?</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {(finishedGoods.loose_pairs_available || []).map((r) => (
                        <tr key={`${r.article_code}-${r.color_name}-${r.grade}`}>
                          <td><strong>{r.article_code}</strong></td>
                          <td>{r.color_name}</td>
                          <td>{r.grade}</td>
                          {sizes.map((s) => (
                            <td className="num" key={s} style={{ color: r[`p_${s}`] <= 0 ? 'var(--text-muted)' : undefined }}>
                              {formatNum(r[`p_${s}`])}
                            </td>
                          ))}
                          <td className="num"><strong>{formatNum(r.total_pairs)}</strong></td>
                          <td>
                            {r.can_make_carton
                              ? <StatusBadge status="OK" />
                              : <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Need all 6 sizes ≥ 1 &amp; total ≥ 12</span>}
                          </td>
                          <td className="num">
                            {r.can_make_carton && (
                              <button className="btn btn-primary btn-sm" onClick={() => openPackLooseModal(r)}>
                                Pack into Carton
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {(finishedGoods.loose_conversions || []).length > 0 && (
                <div className="card">
                  <div className="card-title">Loose-to-Carton Conversion History</div>
                  <div className="table-wrap">
                    <table className="erp-table">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Article</th>
                          <th>Colour</th>
                          <th>Grade</th>
                          <th>Breakdown (36–41)</th>
                          <th>Remarks</th>
                          <th />
                        </tr>
                      </thead>
                      <tbody>
                        {finishedGoods.loose_conversions.map((c) => (
                          <tr key={c.id}>
                            <td>{formatDate(c.convert_date)}</td>
                            <td><strong>{c.article_code}</strong></td>
                            <td>{c.color_name}</td>
                            <td>{c.grade}</td>
                            <td>{sizes.map((s) => `${s}×${c[`p_${s}`]}`).join(' ')} = 12 prs (1 ctn)</td>
                            <td>{c.remarks || '—'}</td>
                            <td className="num">
                              <button
                                className="btn btn-danger-ghost"
                                onClick={() => api.del(`/finished-goods/pack-loose/${c.id}`).then(onRefresh).catch((e) => onError(e.message))}
                              >
                                Undo
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
