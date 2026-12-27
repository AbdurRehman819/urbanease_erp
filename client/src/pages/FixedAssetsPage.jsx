import React, { useMemo, useState } from 'react';
import { api } from '../api/client';
import { PageHeader, StatCard, formatNum, formatDate, todayISO } from '../components/UI';
import { DownloadCsvButton, PaginationBar, usePagination } from '../components/PaginationBar';
import { downloadCsv } from '../utils/exportCsv';

export default function FixedAssetsPage({ data, onRefresh, onError }) {
  const { assets } = data;
  const [search, setSearch] = useState('');
  const [conditionFilter, setConditionFilter] = useState('ALL');
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    asset_name: '',
    qty: '1',
    location: '',
    condition: 'New',
    purchase_date: todayISO(),
    cost_pkr: '',
  });

  const conditions = useMemo(
    () => Array.from(new Set(assets.map((a) => a.condition).filter(Boolean))),
    [assets]
  );

  const filteredAssets = useMemo(() => {
    const q = search.trim().toLowerCase();
    return assets.filter((a) => {
      if (conditionFilter !== 'ALL' && a.condition !== conditionFilter) return false;
      if (q && !`${a.asset_name} ${a.location || ''} ${a.condition || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [assets, search, conditionFilter]);

  const pagination = usePagination(filteredAssets, 25);

  const totalCost = assets.reduce((s, a) => s + (Number(a.cost_pkr) || 0), 0);
  const totalQty = assets.reduce((s, a) => s + (Number(a.qty) || 0), 0);

  function exportAssets(rows, label) {
    downloadCsv(
      `urbanease-fixed-assets-${label}-${todayISO()}.csv`,
      [
        { label: 'Sr', get: (a) => a.sr_no || '' },
        { label: 'Asset Name', get: (a) => a.asset_name },
        { label: 'Qty', get: (a) => a.qty },
        { label: 'Location', get: (a) => a.location || '' },
        { label: 'Condition', get: (a) => a.condition || '' },
        { label: 'Purchase Date', get: (a) => formatDate(a.purchase_date) },
        { label: 'Cost (PKR)', get: (a) => a.cost_pkr ?? '' },
      ],
      rows
    );
  }

  async function handleAdd(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/assets', form);
      setForm({ asset_name: '', qty: '1', location: '', condition: 'New', purchase_date: todayISO(), cost_pkr: '' });
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdateField(asset, field, value) {
    try {
      await api.patch(`/assets/${asset.id}`, {
        purchase_date: asset.purchase_date ? String(asset.purchase_date).slice(0, 10) : null,
        cost_pkr: asset.cost_pkr,
        [field]: value,
      });
      await onRefresh();
    } catch (err) {
      onError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await api.del(`/assets/${id}`);
      await onRefresh();
    } catch (err) {
      onError(err.message);
    }
  }

  return (
    <div>
      <PageHeader
        title="Fixed Assets Register"
        subtitle="Factory machinery, moulds, racks, office equipment & cost tracking (PKR)"
        actions={
          <>
            <DownloadCsvButton label="Download Filtered CSV" onClick={() => exportAssets(filteredAssets, 'filtered')} />
            <DownloadCsvButton label="Download All Assets CSV" onClick={() => exportAssets(assets, 'all')} />
          </>
        }
      />

      <div className="kpi-grid">
        <StatCard label="Asset Types" value={assets.length} />
        <StatCard label="Total Units / Qty" value={formatNum(totalQty)} />
        <StatCard highlight label="Total Recorded Cost" value={`PKR ${formatNum(totalCost)}`} />
      </div>

      <div className="card">
        <div className="card-title">Add Fixed Asset</div>
        <form onSubmit={handleAdd} className="form-grid">
          <div className="field">
            <label>Asset Name</label>
            <input required placeholder="e.g. Strobel Machine" value={form.asset_name} onChange={(e) => setForm({ ...form, asset_name: e.target.value })} />
          </div>
          <div className="field">
            <label>Qty</label>
            <input type="number" min="1" required value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} />
          </div>
          <div className="field">
            <label>Location</label>
            <input placeholder="e.g. Assembly Hall" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>
          <div className="field">
            <label>Condition</label>
            <input placeholder="New / Good" value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })} />
          </div>
          <div className="field">
            <label>Purchase Date</label>
            <input type="date" value={form.purchase_date} onChange={(e) => setForm({ ...form, purchase_date: e.target.value })} />
          </div>
          <div className="field">
            <label>Cost (PKR)</label>
            <input type="number" placeholder="0" value={form.cost_pkr} onChange={(e) => setForm({ ...form, cost_pkr: e.target.value })} />
          </div>
          <button className="btn btn-primary" disabled={saving}>Add Asset</button>
        </form>
      </div>

      <div className="card">
        <div className="toolbar">
          <strong style={{ fontSize: 14 }}>Assets List (click Cost / Location / Condition to edit inline)</strong>
          <input placeholder="Search asset or location..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <select value={conditionFilter} onChange={(e) => setConditionFilter(e.target.value)}>
            <option value="ALL">All Conditions</option>
            {conditions.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="table-wrap">
          <table className="erp-table">
            <thead>
              <tr>
                <th>Sr</th>
                <th>Asset Name</th>
                <th className="num">Qty</th>
                <th>Location</th>
                <th>Condition</th>
                <th>Purchase Date</th>
                <th className="num">Cost (PKR)</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {pagination.pagedRows.map((a, idx) => (
                <tr key={a.id}>
                  <td>{a.sr_no || idx + 1}</td>
                  <td><strong>{a.asset_name}</strong></td>
                  <td className="num">{formatNum(a.qty)}</td>
                  <td>
                    <input
                      defaultValue={a.location || ''}
                      placeholder="—"
                      style={{ width: 120, padding: '4px 6px', borderRadius: 6, border: '1px solid #e2e8f0' }}
                      onBlur={(e) => {
                        if (e.target.value !== (a.location || '')) handleUpdateField(a, 'location', e.target.value);
                      }}
                    />
                  </td>
                  <td>
                    <input
                      defaultValue={a.condition || ''}
                      placeholder="—"
                      style={{ width: 90, padding: '4px 6px', borderRadius: 6, border: '1px solid #e2e8f0' }}
                      onBlur={(e) => {
                        if (e.target.value !== (a.condition || '')) handleUpdateField(a, 'condition', e.target.value);
                      }}
                    />
                  </td>
                  <td>{formatDate(a.purchase_date)}</td>
                  <td className="num">
                    <input
                      type="number"
                      defaultValue={a.cost_pkr ?? ''}
                      placeholder="—"
                      style={{ width: 100, padding: '4px 6px', textAlign: 'right', borderRadius: 6, border: '1px solid #e2e8f0' }}
                      onBlur={(e) => {
                        const cur = a.cost_pkr === null || a.cost_pkr === undefined ? '' : String(a.cost_pkr);
                        if (e.target.value !== cur) handleUpdateField(a, 'cost_pkr', e.target.value);
                      }}
                    />
                  </td>
                  <td className="num">
                    <button className="btn btn-danger-ghost" onClick={() => handleDelete(a.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <PaginationBar pagination={pagination} />
      </div>
    </div>
  );
}
