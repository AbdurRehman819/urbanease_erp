import React from 'react';
import { StatCard, StatusBadge, formatNum, todayISO } from '../components/UI';
import { DownloadCsvButton } from '../components/PaginationBar';
import { downloadCsv } from '../utils/exportCsv';

export default function DashboardPage({ data, onNavigate }) {
  const { dashboard, inventory, finishedGoods, dispatch } = data;
  const { uppers, finished_quality: fq, by_size: bySize } = dashboard;

  const lowOrOutItems = (inventory?.summary || []).filter((i) => i.status === 'LOW' || i.status === 'OUT' || i.status === 'OUT OF STOCK');
  const readyForCartonCount = (finishedGoods?.loose_pairs_available || []).filter((x) => x.can_make_carton).length;
  const totalLooseAvail = (finishedGoods?.loose_pairs_available || []).reduce((s, x) => s + x.total_pairs, 0);

  const flowStages = [
    { label: 'Raw Uppers Received', pairs: uppers.received_total_pairs, sub: `${formatNum(uppers.raw_in_store_pairs)} in raw store`, color: '#2563eb' },
    { label: 'Strobled (Sent to Strobel)', pairs: uppers.sent_to_strobel_pairs, sub: `${formatNum(uppers.strobel_done_in_store_pairs)} ready for production`, color: '#7c3aed' },
    { label: 'Sent to Production', pairs: uppers.sent_to_assembly_pairs, sub: `${formatNum(uppers.at_assembly_pairs)} unpacked at production`, color: '#d97706' },
    { label: 'Produced (Finished)', pairs: uppers.packed_pairs, sub: `${formatNum(fq.total_in_store_pairs)} currently in store`, color: '#059669' },
    { label: 'Dispatched (Sold)', pairs: fq.dispatched_pairs, sub: `${formatNum(fq.sample_pairs || 0)} sample pairs given`, color: '#0f766e' },
  ];

  function exportDashboardSummary() {
    const rows = [
      ...flowStages.map((s) => ({ Section: 'Production Flow', Metric: s.label, Value: s.pairs })),
      { Section: 'Finished Store', Metric: 'Finished in Store (pairs)', Value: fq.total_in_store_pairs },
      { Section: 'Finished Store', Metric: 'Loose Pairs Available (pairs)', Value: totalLooseAvail },
      { Section: 'Sales', Metric: 'Total Billed Sales (PKR)', Value: fq.total_sales_amount || 0 },
      ...bySize.map((r) => ({
        Section: `Size ${r.size}`,
        Metric: 'Ready in Store / At Production / Finished in Store',
        Value: `${r.uppers_ready_in_store} / ${r.uppers_at_assembly} / ${r.finished_in_store}`,
      })),
    ];
    downloadCsv(`urbanease-dashboard-${todayISO()}.csv`, ['Section', 'Metric', 'Value'], rows);
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Executive Factory Dashboard</h2>
          <div className="subtitle">
            {data.settings?.factory_name || 'Urbanease Footwear'} — Live Production, Store Inventory &amp; Dispatch Overview
          </div>
        </div>
        <div className="btn-row">
          <DownloadCsvButton onClick={exportDashboardSummary} label="Export Summary" />
          <button className="btn btn-secondary" onClick={() => onNavigate('production', 'finished')}>
            Pack Loose Pairs ({readyForCartonCount} ready)
          </button>
          <button className="btn btn-primary" onClick={() => onNavigate('sales')}>
            + New Party Dispatch
          </button>
        </div>
      </div>

      {/* Executive KPI Strip */}
      <div className="kpi-grid">
        <StatCard
          label="Strobled Uppers"
          value={`${formatNum(uppers.sent_to_strobel_pairs)} prs`}
          sub={`${formatNum(uppers.strobel_done_in_store_pairs)} ready for production`}
          accent="blue"
          onClick={() => onNavigate('production', 'strobel')}
        />
        <StatCard
          label="At Production (Unpacked)"
          value={`${formatNum(uppers.at_assembly_pairs)} prs`}
          sub={`Issued ${formatNum(uppers.sent_to_assembly_pairs)} · Packed ${formatNum(uppers.packed_pairs)}`}
          accent="amber"
          onClick={() => onNavigate('production', 'assembly')}
        />
        <StatCard
          label="Finished Stock in Store"
          value={`${formatNum(fq.total_in_store_cartons)} ctns + ${formatNum(totalLooseAvail)} loose`}
          sub={`${formatNum(fq.total_in_store_pairs)} total pairs in store`}
          accent="green"
          onClick={() => onNavigate('production', 'finished')}
        />
        <StatCard
          label="Dispatched & Samples"
          value={`${formatNum(fq.dispatched_pairs)} prs`}
          sub={`${formatNum(fq.dispatched_cartons)} ctns sold · ${formatNum(fq.sample_pairs || 0)} samples`}
          accent="teal"
          onClick={() => onNavigate('sales')}
        />
        <StatCard
          label="Billed Revenue"
          value={`PKR ${formatNum(fq.total_sales_amount || 0)}`}
          sub={`${(dispatch?.invoices || []).length} invoices · ${(dispatch?.by_customer || []).length} parties`}
          accent="indigo"
          onClick={() => onNavigate('sales')}
        />
      </div>

      {/* Industry Production Flow Pipeline */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-header">
          <div>
            <h3>Manufacturing &amp; Dispatch Flow</h3>
            <div className="card-sub">End-to-end pair volume across factory stages</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: 12 }}>
          {flowStages.map((st, idx) => (
            <div
              key={st.label}
              style={{
                padding: '12px 14px',
                borderRadius: 10,
                border: '1px solid var(--border)',
                background: 'var(--surface-alt)',
                borderTop: `3px solid ${st.color}`,
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                {idx + 1}. {st.label}
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, margin: '4px 0 2px' }}>{formatNum(st.pairs)}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{st.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid-2">
        {/* Finished Shoes by Grade */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3>Finished Stock by Quality Grade</h3>
              <div className="card-sub">
                Cartons + Loose pairs in store (samples &amp; dispatches deducted)
              </div>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => onNavigate('production', 'finished')}>
              Manage Stock →
            </button>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Grade</th>
                  <th className="num">Regular Ctns</th>
                  <th className="num">Cut-Size Ctns</th>
                  <th className="num">Loose Pairs</th>
                  <th className="num">Total Pairs</th>
                </tr>
              </thead>
              <tbody>
                {fq.by_grade.map((g) => (
                  <tr key={g.grade}>
                    <td><strong>Grade {g.grade}</strong></td>
                    <td className="num">{formatNum(g.regular_cartons)}</td>
                    <td className="num">{formatNum(g.cut_size_cartons)}</td>
                    <td className="num">{formatNum(g.loose_pairs)}</td>
                    <td className="num"><strong>{formatNum(g.total_pairs)}</strong></td>
                  </tr>
                ))}
                <tr className="total-row">
                  <td><strong>Total in Store</strong></td>
                  <td className="num">{formatNum(fq.by_grade.reduce((s, g) => s + g.regular_cartons, 0))}</td>
                  <td className="num">{formatNum(fq.by_grade.reduce((s, g) => s + g.cut_size_cartons, 0))}</td>
                  <td className="num">{formatNum(fq.by_grade.reduce((s, g) => s + g.loose_pairs, 0))}</td>
                  <td className="num"><strong>{formatNum(fq.total_in_store_pairs)}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Store Alerts + Top Customers */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3>Store Alerts &amp; Top Parties</h3>
              <div className="card-sub">Low/Out store items &amp; highest volume buyers</div>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => onNavigate('inventory', 'summary')}>
              Open Store →
            </button>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Item / Party</th>
                  <th className="num">Qty / Status</th>
                </tr>
              </thead>
              <tbody>
                {lowOrOutItems.slice(0, 4).map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.name}</strong>{' '}
                      <span className="muted" style={{ fontSize: 12 }}>({item.category})</span>
                    </td>
                    <td className="num">
                      <StatusBadge status={item.status} />{' '}
                      <span className="muted" style={{ fontSize: 12 }}>({formatNum(item.available, 1)} {item.unit})</span>
                    </td>
                  </tr>
                ))}
                {(dispatch?.by_customer || []).slice(0, 4).map((c) => (
                  <tr key={c.customer}>
                    <td>
                      <strong>{c.customer}</strong>{' '}
                      <span className="muted" style={{ fontSize: 12 }}>({c.shipments} lines)</span>
                    </td>
                    <td className="num">
                      <strong>{formatNum(c.pairs)} prs</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* By-Size Table */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3>Size-Wise Production &amp; Stock Matrix (36–41)</h3>
            <div className="card-sub">Strobled ready in store, at production, and finished pairs in store</div>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Size</th>
                <th className="num">Ready for Production</th>
                <th className="num">At Production</th>
                <th className="num">Finished in Store</th>
              </tr>
            </thead>
            <tbody>
              {bySize.map((r) => (
                <tr key={r.size}>
                  <td><strong>Size {r.size}</strong></td>
                  <td className="num">{formatNum(r.uppers_ready_in_store)}</td>
                  <td className="num">{formatNum(r.uppers_at_assembly)}</td>
                  <td className="num"><strong>{formatNum(r.finished_in_store)}</strong></td>
                </tr>
              ))}
              <tr className="total-row">
                <td><strong>Total</strong></td>
                <td className="num">{formatNum(bySize.reduce((s, r) => s + r.uppers_ready_in_store, 0))}</td>
                <td className="num">{formatNum(bySize.reduce((s, r) => s + r.uppers_at_assembly, 0))}</td>
                <td className="num"><strong>{formatNum(bySize.reduce((s, r) => s + r.finished_in_store, 0))}</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
