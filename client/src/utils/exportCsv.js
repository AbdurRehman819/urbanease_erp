function escapeXml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizeColumns(columns) {
  return columns.map((c) => {
    if (typeof c === 'string') {
      return { label: c, get: (row) => row?.[c] };
    }
    return c;
  });
}

function isSummableColumn(label) {
  return !/^(sr|id|size|date|invoice|gate|code|month|year|#|status|type|method|ref|contact|phone|address|category|unit)/i.test(
    String(label || '').trim()
  );
}

function buildWorksheetXml(sheetName, titleText, columns, rows, today) {
  const cols = normalizeColumns(columns);
  const safeRows = Array.isArray(rows) ? rows : [];
  const safeSheetName = String(sheetName || 'Report')
    .replace(/[\\/?*[\]:]/g, ' ')
    .trim()
    .slice(0, 31) || 'Report';

  const matrix = safeRows.map((row) => cols.map((c) => c.get(row)));
  const colWidths = cols.map((c, idx) => {
    let maxLen = String(c.label || '').length;
    for (const r of matrix) {
      const len = String(r[idx] ?? '').length;
      if (len > maxLen) maxLen = len;
    }
    return Math.min(48, Math.max(11, maxLen + 4));
  });

  const totals = cols.map((c, idx) => {
    if (idx === 0) return 'TOTAL';
    if (!isSummableColumn(c.label)) return '';
    let hasNum = false;
    let sum = 0;
    for (const r of matrix) {
      const val = r[idx];
      if (typeof val === 'number' && Number.isFinite(val)) {
        sum += val;
        hasNum = true;
      } else if (typeof val === 'string' && /^-?\d+(\.\d+)?$/.test(val.trim())) {
        sum += Number(val.trim());
        hasNum = true;
      }
    }
    return hasNum ? Number(sum.toFixed(2)) : '';
  });

  const colDefs = colWidths
    .map((w) => `<Column ss:AutoFitWidth="0" ss:Width="${Math.round(w * 7.2)}"/>`)
    .join('');

  const headerCells = cols
    .map((c) => `<Cell ss:StyleID="Header"><Data ss:Type="String">${escapeXml(c.label)}</Data></Cell>`)
    .join('');

  const dataRowsXml = matrix
    .map((r, rIdx) => {
      const rowStyle = rIdx % 2 === 1 ? 'AltRow' : 'Row';
      const cells = r
        .map((val) => {
          if (typeof val === 'number' && Number.isFinite(val)) {
            return `<Cell ss:StyleID="${rowStyle}Num"><Data ss:Type="Number">${val}</Data></Cell>`;
          }
          return `<Cell ss:StyleID="${rowStyle}"><Data ss:Type="String">${escapeXml(val)}</Data></Cell>`;
        })
        .join('');
      return `<Row ss:Height="20">${cells}</Row>`;
    })
    .join('');

  const totalCells = totals
    .map((val) => {
      if (typeof val === 'number') {
        return `<Cell ss:StyleID="TotalNum"><Data ss:Type="Number">${val}</Data></Cell>`;
      }
      return `<Cell ss:StyleID="Total"><Data ss:Type="String">${escapeXml(val)}</Data></Cell>`;
    })
    .join('');

  return `<Worksheet ss:Name="${escapeXml(safeSheetName)}">
  <Table>
   ${colDefs}
   <Row ss:Height="26">
    <Cell ss:MergeAcross="${Math.max(0, cols.length - 1)}" ss:StyleID="Title"><Data ss:Type="String">URBANEASE FOOTWEAR — ${escapeXml(titleText)}</Data></Cell>
   </Row>
   <Row ss:Height="18">
    <Cell ss:MergeAcross="${Math.max(0, cols.length - 1)}" ss:StyleID="SubTitle"><Data ss:Type="String">Generated: ${today}   |   Total Records: ${safeRows.length}</Data></Cell>
   </Row>
   <Row ss:Height="24">${headerCells}</Row>
   ${dataRowsXml}
   <Row ss:Height="22">${totalCells}</Row>
  </Table>
 </Worksheet>`;
}

const WORKBOOK_STYLES = `<Styles>
  <Style ss:ID="Title">
   <Font ss:FontName="Calibri" ss:Size="14" ss:Bold="1" ss:Color="#173A6B"/>
   <Alignment ss:Vertical="Center"/>
  </Style>
  <Style ss:ID="SubTitle">
   <Font ss:FontName="Calibri" ss:Size="10" ss:Italic="1" ss:Color="#475569"/>
   <Alignment ss:Vertical="Center"/>
  </Style>
  <Style ss:ID="Header">
   <Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#FFFFFF"/>
   <Interior ss:Color="#173A6B" ss:Pattern="Solid"/>
   <Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/>
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/>
    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#28518E"/>
   </Borders>
  </Style>
  <Style ss:ID="Row">
   <Font ss:FontName="Calibri" ss:Size="10.5" ss:Color="#0F172A"/>
   <Alignment ss:Vertical="Center"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/></Borders>
  </Style>
  <Style ss:ID="RowNum">
   <Font ss:FontName="Calibri" ss:Size="10.5" ss:Color="#0F172A"/>
   <Alignment ss:Horizontal="Right" ss:Vertical="Center"/>
   <NumberFormat ss:Format="#,##0.##"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/></Borders>
  </Style>
  <Style ss:ID="AltRow">
   <Font ss:FontName="Calibri" ss:Size="10.5" ss:Color="#0F172A"/>
   <Interior ss:Color="#F8FAFC" ss:Pattern="Solid"/>
   <Alignment ss:Vertical="Center"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/></Borders>
  </Style>
  <Style ss:ID="AltRowNum">
   <Font ss:FontName="Calibri" ss:Size="10.5" ss:Color="#0F172A"/>
   <Interior ss:Color="#F8FAFC" ss:Pattern="Solid"/>
   <Alignment ss:Horizontal="Right" ss:Vertical="Center"/>
   <NumberFormat ss:Format="#,##0.##"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/></Borders>
  </Style>
  <Style ss:ID="Total">
   <Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#0F172A"/>
   <Interior ss:Color="#E2E8F0" ss:Pattern="Solid"/>
   <Alignment ss:Vertical="Center"/>
   <Borders>
    <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#173A6B"/>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#173A6B"/>
   </Borders>
  </Style>
  <Style ss:ID="TotalNum">
   <Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#0F172A"/>
   <Interior ss:Color="#E2E8F0" ss:Pattern="Solid"/>
   <Alignment ss:Horizontal="Right" ss:Vertical="Center"/>
   <NumberFormat ss:Format="#,##0.##"/>
   <Borders>
    <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#173A6B"/>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#173A6B"/>
   </Borders>
  </Style>
 </Styles>`;

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Download rows as a formatted single-sheet Excel (.xls SpreadsheetML) report.
 */
export function downloadCsv(filename, columns, rows) {
  const baseName = String(filename || 'urbanease-report').replace(/\.(csv|xls|xlsx)$/i, '');
  const titleText =
    baseName
      .replace(/^urbanease-?/i, '')
      .replace(/-\d{4}-\d{2}-\d{2}$/, '')
      .replace(/[-_]+/g, ' ')
      .toUpperCase() || 'ERP REPORT';
  const today = new Date().toISOString().slice(0, 10);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 ${WORKBOOK_STYLES}
 ${buildWorksheetXml('Urbanease Report', titleText, columns, rows, today)}
</Workbook>`;

  triggerBlobDownload(new Blob([xml], { type: 'application/vnd.ms-excel;charset=utf-8;' }), `${baseName}.xls`);
}

/**
 * Download multiple worksheets in one formatted Excel (.xls) workbook.
 */
export function downloadMultiSheetExcel(filename, sheets) {
  const baseName = String(filename || 'urbanease-erp-workbook').replace(/\.(csv|xls|xlsx)$/i, '');
  const today = new Date().toISOString().slice(0, 10);
  const sheetsXml = (sheets || [])
    .map((s) => buildWorksheetXml(s.name, s.title || s.name, s.columns, s.rows, today))
    .join('\n ');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 ${WORKBOOK_STYLES}
 ${sheetsXml}
</Workbook>`;

  triggerBlobDownload(new Blob([xml], { type: 'application/vnd.ms-excel;charset=utf-8;' }), `${baseName}.xls`);
}

/**
 * Download raw RFC-4180 CSV with UTF-8 BOM.
 */
export function downloadRealCsv(filename, columns, rows) {
  const cols = normalizeColumns(columns);
  const safeRows = Array.isArray(rows) ? rows : [];
  const baseName = String(filename || 'urbanease-report').replace(/\.(csv|xls|xlsx)$/i, '');

  const csvCell = (val) => {
    const s = val === null || val === undefined ? '' : String(val);
    if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };

  const lines = [
    cols.map((c) => csvCell(c.label)).join(','),
    ...safeRows.map((r) => cols.map((c) => csvCell(c.get(r))).join(',')),
  ];

  triggerBlobDownload(new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' }), `${baseName}.csv`);
}

/**
 * Open an industry-standard printable / Save-as-PDF ERP Report in a new tab.
 */
export function openPrintableReport({
  title,
  subtitle = '',
  factoryName = 'Urbanease Footwear',
  kpis = [],
  columns = [],
  rows = [],
  orientation = 'landscape',
}) {
  const cols = normalizeColumns(columns);
  const safeRows = Array.isArray(rows) ? rows : [];
  const matrix = safeRows.map((r) => cols.map((c) => c.get(r)));
  const nowStr = new Date().toLocaleString();

  const totals = cols.map((c, idx) => {
    if (idx === 0) return 'TOTAL';
    if (!isSummableColumn(c.label)) return '';
    let hasNum = false;
    let sum = 0;
    for (const r of matrix) {
      const val = r[idx];
      if (typeof val === 'number' && Number.isFinite(val)) {
        sum += val;
        hasNum = true;
      }
    }
    return hasNum ? sum : '';
  });

  const kpiHtml = kpis.length
    ? `<div class="kpi-strip">${kpis
        .map((k) => `<div class="kpi"><div class="kpi-l">${escapeHtml(k.label)}</div><div class="kpi-v">${escapeHtml(k.value)}</div></div>`)
        .join('')}</div>`
    : '';

  const thead = `<tr>${cols
    .map((c, idx) => {
      const isNum = matrix.some((r) => typeof r[idx] === 'number');
      return `<th class="${isNum ? 'num' : ''}">${escapeHtml(c.label)}</th>`;
    })
    .join('')}</tr>`;

  const tbody = matrix
    .map(
      (r) =>
        `<tr>${r
          .map((val) => {
            if (typeof val === 'number' && Number.isFinite(val)) {
              return `<td class="num">${val.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>`;
            }
            return `<td>${escapeHtml(val)}</td>`;
          })
          .join('')}</tr>`
    )
    .join('');

  const tfoot = `<tr class="total-row">${totals
    .map((val) => {
      if (typeof val === 'number') {
        return `<td class="num">${val.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>`;
      }
      return `<td>${escapeHtml(val)}</td>`;
    })
    .join('')}</tr>`;

  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(factoryName)} — ${escapeHtml(title)}</title>
  <style>
    @page { size: A4 ${orientation}; margin: 12mm; }
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; margin: 0; padding: 20px; background: #fff; }
    .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #142a4d; padding-bottom: 12px; margin-bottom: 16px; }
    .brand { display: flex; align-items: center; gap: 14px; }
    .brand img { height: 46px; width: auto; }
    .brand h1 { margin: 0; font-size: 20px; color: #142a4d; }
    .brand p { margin: 2px 0 0; font-size: 12px; color: #475569; }
    .meta { text-align: right; font-size: 12px; color: #475569; }
    .meta strong { display: block; font-size: 15px; color: #142a4d; margin-bottom: 2px; }
    .kpi-strip { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-bottom: 16px; }
    .kpi { border: 1px solid #cbd5e1; border-radius: 8px; padding: 10px 12px; background: #f8fafc; }
    .kpi-l { font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 600; }
    .kpi-v { font-size: 16px; font-weight: 700; color: #142a4d; margin-top: 2px; }
    table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
    th { background: #142a4d; color: #fff; padding: 7px 8px; text-align: left; font-weight: 600; border: 1px solid #142a4d; }
    td { padding: 6px 8px; border-bottom: 1px solid #e2e8f0; border-left: 1px solid #f1f5f9; border-right: 1px solid #f1f5f9; }
    tr:nth-child(even) td { background: #f8fafc; }
    .num { text-align: right; font-variant-numeric: tabular-nums; }
    .total-row td { background: #e2e8f0 !important; font-weight: 700; border-top: 2px solid #142a4d; border-bottom: 2px solid #142a4d; }
    .footer { margin-top: 28px; display: flex; justify-content: space-between; font-size: 11px; color: #64748b; border-top: 1px solid #cbd5e1; padding-top: 10px; }
    .sig { width: 180px; border-top: 1px solid #94a3b8; padding-top: 4px; text-align: center; margin-top: 26px; }
    .no-print { margin-bottom: 14px; display: flex; gap: 10px; }
    .btn { padding: 8px 16px; border-radius: 6px; border: none; background: #142a4d; color: #fff; font-weight: 600; cursor: pointer; }
    @media print { .no-print { display: none; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="no-print">
    <button class="btn" onclick="window.print()">Print / Save as PDF</button>
  </div>
  <div class="header">
    <div class="brand">
      <img src="${window.location.origin}/urbanease-logo-blue.png" alt="Urbanease" />
      <div>
        <h1>${escapeHtml(factoryName)}</h1>
        <p>${escapeHtml(subtitle || 'Footwear Manufacturing ERP — Official Report')}</p>
      </div>
    </div>
    <div class="meta">
      <strong>${escapeHtml(title)}</strong>
      Generated: ${escapeHtml(nowStr)}<br/>
      Records: ${safeRows.length}
    </div>
  </div>
  ${kpiHtml}
  <table>
    <thead>${thead}</thead>
    <tbody>${tbody}</tbody>
    <tfoot>${tfoot}</tfoot>
  </table>
  <div class="footer">
    <div>${escapeHtml(factoryName)} · ERP System Report</div>
    <div style="display:flex; gap:30px;">
      <div class="sig">Prepared By</div>
      <div class="sig">Approved By</div>
    </div>
  </div>
</body>
</html>`;

  const win = window.open('', '_blank');
  if (win) {
    win.document.open();
    win.document.write(html);
    win.document.close();
  }
}

/**
 * Open a proper two-column T-Account Balance Sheet (Assets vs Liabilities & Owner's Equity).
 */
export function openPrintableBalanceSheet(balanceSheet, factoryName = 'Urbanease Footwear') {
  if (!balanceSheet) return;
  const { as_of, assets = {}, liabilities_and_equity: le = {} } = balanceSheet;
  const fmt = (n) => Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: 2 });
  const nowStr = new Date().toLocaleString();

  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(factoryName)} — Balance Sheet (${escapeHtml(as_of)})</title>
  <style>
    @page { size: A4 landscape; margin: 12mm; }
    * { box-sizing: border-box; }
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; margin: 0; padding: 20px; background: #fff; font-size: 12.5px; }
    .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #142a4d; padding-bottom: 12px; margin-bottom: 18px; }
    .brand { display: flex; align-items: center; gap: 14px; }
    .brand img { height: 46px; width: auto; }
    .brand h1 { margin: 0; font-size: 20px; color: #142a4d; }
    .brand p { margin: 2px 0 0; font-size: 12px; color: #475569; }
    .meta { text-align: right; font-size: 12px; color: #475569; }
    .meta strong { font-size: 15px; color: #142a4d; display: block; }
    .bs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; align-items: stretch; }
    .bs-panel { border: 1px solid #cbd5e1; border-radius: 8px; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; }
    table { width: 100%; border-collapse: collapse; }
    th { background: #142a4d; color: #fff; padding: 9px 12px; text-align: left; font-size: 12.5px; letter-spacing: 0.03em; }
    th.num, td.num { text-align: right; font-variant-numeric: tabular-nums; }
    td { padding: 8px 12px; border-bottom: 1px solid #e2e8f0; }
    .sec td { background: #f8fafc; font-weight: 700; color: #142a4d; font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.04em; }
    .indent td:first-child { padding-left: 22px; }
    .total-row td { background: #eef2f7; font-weight: 800; color: #142a4d; border-top: 2px solid #142a4d; border-bottom: none; font-size: 13px; }
    .footer { margin-top: 26px; display: flex; justify-content: space-between; font-size: 11px; color: #64748b; }
    .sig { border-top: 1px solid #94a3b8; width: 170px; text-align: center; padding-top: 4px; margin-top: 26px; }
    .no-print { margin-bottom: 14px; }
    .btn { padding: 7px 14px; border-radius: 6px; border: none; background: #142a4d; color: #fff; font-weight: 600; cursor: pointer; }
    @media print { .no-print { display: none; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="no-print">
    <button class="btn" onclick="window.print()">Print / Save PDF</button>
  </div>
  <div class="header">
    <div class="brand">
      <img src="${window.location.origin}/urbanease-logo-blue.png" alt="Logo" />
      <div>
        <h1>${escapeHtml(factoryName)}</h1>
        <p>Statement of Financial Position (Balance Sheet)</p>
      </div>
    </div>
    <div class="meta">
      <strong>BALANCE SHEET</strong>
      <div>As of: ${escapeHtml(as_of)}</div>
      <div>Generated: ${escapeHtml(nowStr)}</div>
    </div>
  </div>

  <div class="bs-grid">
    <div class="bs-panel">
      <table>
        <thead>
          <tr><th>ASSETS</th><th class="num">Amount (PKR)</th></tr>
        </thead>
        <tbody>
          <tr class="sec"><td colspan="2">Current Assets</td></tr>
          <tr class="indent"><td>Cash &amp; Bank (Net Cash Flow)</td><td class="num">${fmt(assets.cash_and_bank)}</td></tr>
          <tr class="indent"><td>Accounts Receivable (Customers)</td><td class="num">${fmt(assets.accounts_receivable)}</td></tr>
          <tr class="sec"><td colspan="2">Non-Current Assets</td></tr>
          <tr class="indent"><td>Fixed Assets (Cost)</td><td class="num">${fmt(assets.fixed_assets_value)}</td></tr>
        </tbody>
      </table>
      <table>
        <tbody>
          <tr class="total-row"><td>TOTAL ASSETS</td><td class="num">PKR ${fmt(assets.total_assets)}</td></tr>
        </tbody>
      </table>
    </div>

    <div class="bs-panel">
      <table>
        <thead>
          <tr><th>LIABILITIES &amp; OWNER'S EQUITY</th><th class="num">Amount (PKR)</th></tr>
        </thead>
        <tbody>
          <tr class="sec"><td colspan="2">Current Liabilities</td></tr>
          <tr class="indent"><td>Accounts Payable (Vendors)</td><td class="num">${fmt(le.accounts_payable)}</td></tr>
          <tr class="sec"><td colspan="2">Owner's Equity &amp; Capital</td></tr>
          <tr class="indent"><td>Capital Invested</td><td class="num">${fmt(le.capital_invested)}</td></tr>
          <tr class="indent"><td>Less: Owner Drawings</td><td class="num">(${fmt(le.drawings)})</td></tr>
          <tr class="indent"><td><strong>Net Capital</strong></td><td class="num"><strong>${fmt(le.net_capital)}</strong></td></tr>
          <tr class="indent"><td>Retained Earnings (Net Profit)</td><td class="num">${fmt(le.retained_earnings)}</td></tr>
        </tbody>
      </table>
      <table>
        <tbody>
          <tr class="total-row"><td>TOTAL LIABILITIES &amp; EQUITY</td><td class="num">PKR ${fmt(le.total_liabilities_and_equity)}</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="footer">
    <div>${escapeHtml(factoryName)} · Financial Statement</div>
    <div style="display:flex; gap:30px;">
      <div class="sig">Prepared By</div>
      <div class="sig">Approved By</div>
    </div>
  </div>
</body>
</html>`;

  const win = window.open('', '_blank');
  if (win) {
    win.document.open();
    win.document.write(html);
    win.document.close();
  }
}
