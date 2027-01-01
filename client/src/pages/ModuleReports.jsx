import React, { useMemo, useState } from 'react';
import { FileSpreadsheet, Printer, Download } from 'lucide-react';
import { PageHeader, StatCard, formatDate, formatNum, todayISO } from '../components/UI';
import { PaginationBar, usePagination } from '../components/PaginationBar';
import {
  downloadCsv,
  downloadMultiSheetExcel,
  downloadRealCsv,
  openPrintableReport,
  openPrintableBalanceSheet,
} from '../utils/exportCsv';

const REPORT_CATALOG = [
  { id: 'executive', title: 'Executive Factory Summary', desc: 'Production flow, stock, sales & financial totals' },
  { id: 'inventory', title: 'Store Inventory & Reorder', desc: 'All store items, categories, current stock & min alerts' },
  { id: 'pipeline', title: 'Production & WIP Pipeline', desc: 'Raw, Strobel, Production, Finished & Dispatched by size' },
  { id: 'finished', title: 'Finished Goods Stock', desc: 'Available regular cartons, cut-size & loose pairs' },
  { id: 'sales', title: 'Sales & Invoice Register', desc: 'Party invoices, gate passes, discounts & net billing' },
  { id: 'accounts', title: 'Accounts Receivable & Payable', desc: 'Customer & vendor balances, invoiced vs paid' },
  { id: 'balance_sheet', title: 'Balance Sheet & Capital', desc: 'Assets, liabilities, owner capital, drawings & net profit' },
];

export default function ModuleReports({ data }) {
  const [reportId, setReportId] = useState('inventory');
  const [invCategory, setInvCategory] = useState('ALL');
  const [invStatusFilter, setInvStatusFilter] = useState('ALL');
  const [invOnlyAlerts, setInvOnlyAlerts] = useState(false);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [artFilter, setArtFilter] = useState('ALL');
  const [colFilter, setColFilter] = useState('ALL');
  const [sizeFilter, setSizeFilter] = useState('ALL');
  const [gradeFilter, setGradeFilter] = useState('ALL');
  const [stockTypeFilter, setStockTypeFilter] = useState('ALL');
  const [pipeStatusFilter, setPipeStatusFilter] = useState('ALL');
  const [partyFilter, setPartyFilter] = useState('ALL');
  const [partyTypeFilter, setPartyTypeFilter] = useState('ALL');
  const [accStatusFilter, setAccStatusFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  const factoryName = data.settings?.factory_name || 'Urbanease Footwear';
  const invSummary = data.inventory?.summary || [];
  const invTransactions = data.inventory?.transactions || [];
  const pipeline = data.pipeline || [];
  const regularStock = data.finishedGoods?.regular_stock || [];
  const cutLooseStock = data.finishedGoods?.cut_loose_stock || [];
  const invoices = data.dispatch?.invoices || [];
  const articles = data.articles || [];
  const colors = data.colors || [];
  const sizes = data.sizes || ['36', '37', '38', '39', '40', '41'];
  const customers = data.accounts?.customers || [];
  const vendors = data.accounts?.vendors || [];
  const accSummary = data.accounts?.summary || {};
  const balanceSheet = data.finance?.balance_sheet;
  const uppers = data.dashboard?.uppers || {};
  const fq = data.dashboard?.finished_quality || {};

  const categories = useMemo(
    () => Array.from(new Set(invSummary.map((i) => i.category).filter(Boolean))),
    [invSummary]
  );
  const pipeStatuses = useMemo(
    () => Array.from(new Set(pipeline.map((r) => r.status).filter(Boolean))),
    [pipeline]
  );
  const accStatuses = useMemo(
    () => Array.from(new Set([...customers, ...vendors].map((a) => a.status).filter(Boolean))),
    [customers, vendors]
  );

  const hasActiveFilters = Boolean(
    search ||
      dateFrom ||
      dateTo ||
      invCategory !== 'ALL' ||
      invStatusFilter !== 'ALL' ||
      invOnlyAlerts ||
      artFilter !== 'ALL' ||
      colFilter !== 'ALL' ||
      sizeFilter !== 'ALL' ||
      gradeFilter !== 'ALL' ||
      stockTypeFilter !== 'ALL' ||
      pipeStatusFilter !== 'ALL' ||
      partyFilter !== 'ALL' ||
      partyTypeFilter !== 'ALL' ||
      accStatusFilter !== 'ALL'
  );

  function clearAllFilters() {
    setInvCategory('ALL');
    setInvStatusFilter('ALL');
    setInvOnlyAlerts(false);
    setDateFrom('');
    setDateTo('');
    setArtFilter('ALL');
    setColFilter('ALL');
    setSizeFilter('ALL');
    setGradeFilter('ALL');
    setStockTypeFilter('ALL');
    setPipeStatusFilter('ALL');
    setPartyFilter('ALL');
    setPartyTypeFilter('ALL');
    setAccStatusFilter('ALL');
    setSearch('');
  }

  const reportConfig = useMemo(() => {
    const q = search.trim().toLowerCase();

    if (reportId === 'executive') {
      const filteredInvs = invoices.filter((inv) => {
        const d = formatDate(inv.dispatch_date);
        if (dateFrom && d < dateFrom) return false;
        if (dateTo && d > dateTo) return false;
        return true;
      });
      const salesPairsInPeriod = filteredInvs.reduce((s, r) => s + (r.total_pairs || 0), 0);
      const salesAmtInPeriod = filteredInvs.reduce((s, r) => s + Number(r.grand_total || 0), 0);
      const rows = [
        { Section: 'Uppers', Metric: 'Raw Uppers Received', Qty: uppers.received_total_pairs || 0, Unit: 'Pairs' },
        { Section: 'Uppers', Metric: 'Raw Uppers in Store', Qty: uppers.raw_in_store_pairs || 0, Unit: 'Pairs' },
        { Section: 'Uppers', Metric: 'Strobled (Sent to Strobel)', Qty: uppers.sent_to_strobel_pairs || 0, Unit: 'Pairs' },
        { Section: 'Production', Metric: 'Ready for Production', Qty: uppers.strobel_done_in_store_pairs || 0, Unit: 'Pairs' },
        { Section: 'Production', Metric: 'At Production (Unpacked)', Qty: uppers.at_assembly_pairs || 0, Unit: 'Pairs' },
        { Section: 'Finished Store', Metric: 'Total Packed Pairs', Qty: uppers.packed_pairs || 0, Unit: 'Pairs' },
        { Section: 'Finished Store', Metric: 'Finished Stock in Store', Qty: fq.total_in_store_pairs || 0, Unit: 'Pairs' },
        { Section: 'Sales & Dispatch', Metric: dateFrom || dateTo ? 'Dispatched (Filtered Period)' : 'Dispatched / Sold', Qty: dateFrom || dateTo ? salesPairsInPeriod : (fq.dispatched_pairs || 0), Unit: 'Pairs' },
        { Section: 'Sales & Dispatch', Metric: dateFrom || dateTo ? 'Sale Billing (Filtered Period)' : 'Total Sale Invoices Billing', Qty: dateFrom || dateTo ? salesAmtInPeriod : (fq.total_sales_amount || 0), Unit: 'PKR' },
        { Section: 'Accounts', Metric: 'Customer Receivables (Due)', Qty: accSummary.total_receivable || 0, Unit: 'PKR' },
        { Section: 'Accounts', Metric: 'Vendor Payables (Due)', Qty: accSummary.total_payable || 0, Unit: 'PKR' },
      ].filter((r) => !q || `${r.Section} ${r.Metric}`.toLowerCase().includes(q));
      return {
        title: 'Executive Factory Summary Report',
        kpis: [
          { label: 'Finished in Store', value: `${formatNum(fq.total_in_store_pairs)} prs` },
          { label: dateFrom || dateTo ? 'Period Sales Billing' : 'Total Sales Billing', value: `PKR ${formatNum(dateFrom || dateTo ? salesAmtInPeriod : fq.total_sales_amount)}` },
          { label: 'Receivables', value: `PKR ${formatNum(accSummary.total_receivable)}` },
          { label: 'Payables', value: `PKR ${formatNum(accSummary.total_payable)}` },
        ],
        columns: [
          { label: 'Section', get: (r) => r.Section },
          { label: 'Metric', get: (r) => r.Metric },
          { label: 'Value', get: (r) => r.Qty },
          { label: 'Unit', get: (r) => r.Unit },
        ],
        rows,
      };
    }

    if (reportId === 'inventory') {
      const periodInOut = new Map();
      if (dateFrom || dateTo) {
        for (const tx of invTransactions) {
          const d = formatDate(tx.tx_date);
          if (dateFrom && d < dateFrom) continue;
          if (dateTo && d > dateTo) continue;
          const prev = periodInOut.get(tx.item_id) || { inQty: 0, outQty: 0 };
          if (tx.tx_type === 'IN') prev.inQty += Number(tx.qty) || 0;
          else prev.outQty += Number(tx.qty) || 0;
          periodInOut.set(tx.item_id, prev);
        }
      }
      const rows = invSummary
        .map((i) => {
          if (!dateFrom && !dateTo) return i;
          const p = periodInOut.get(i.id) || { inQty: 0, outQty: 0 };
          return { ...i, total_in: p.inQty, total_out: p.outQty };
        })
        .filter((i) => {
          if (invCategory !== 'ALL' && i.category !== invCategory) return false;
          if (invStatusFilter !== 'ALL' && i.status !== invStatusFilter) return false;
          if (invOnlyAlerts && i.status === 'OK') return false;
          if (q && !i.name.toLowerCase().includes(q) && !i.category.toLowerCase().includes(q)) return false;
          return true;
        });
      return {
        title: 'Store Inventory & Stock Status Report',
        kpis: [
          { label: 'Total Store Items', value: formatNum(rows.length) },
          { label: 'Low / Out Alerts', value: formatNum(rows.filter((r) => r.status !== 'OK').length) },
          { label: 'Total Closing Qty', value: formatNum(rows.reduce((s, r) => s + Number(r.remaining ?? r.current_stock ?? 0), 0)) },
        ],
        columns: [
          { label: 'Sr #', get: (r) => r.sr_no || r.id },
          { label: 'Item Name', get: (r) => r.name },
          { label: 'Category', get: (r) => r.category },
          { label: 'Unit', get: (r) => r.unit },
          { label: dateFrom || dateTo ? 'Period IN' : 'Total IN', get: (r) => Number(r.total_in || 0) },
          { label: dateFrom || dateTo ? 'Period OUT' : 'Total OUT', get: (r) => Number(r.total_out || 0) },
          { label: 'Closing Stock', get: (r) => Number(r.remaining ?? r.current_stock ?? 0) },
          { label: 'Min Level', get: (r) => (r.min_level ?? '') },
          { label: 'Status', get: (r) => r.status },
        ],
        rows,
      };
    }

    if (reportId === 'pipeline') {
      const rows = pipeline.filter((r) => {
        if (artFilter !== 'ALL' && r.article_code !== artFilter) return false;
        if (colFilter !== 'ALL' && r.color_name !== colFilter) return false;
        if (sizeFilter !== 'ALL' && String(r.size_code) !== String(sizeFilter)) return false;
        if (pipeStatusFilter !== 'ALL' && r.status !== pipeStatusFilter) return false;
        if (
          q &&
          !r.article_code.toLowerCase().includes(q) &&
          !r.color_name.toLowerCase().includes(q) &&
          !r.status.toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      });
      return {
        title: 'Production & WIP Pipeline Report',
        kpis: [
          { label: 'SKU-Size Rows', value: formatNum(rows.length) },
          { label: 'Raw Received', value: `${formatNum(rows.reduce((s, r) => s + r.received_raw, 0))} prs` },
          { label: 'Packed', value: `${formatNum(rows.reduce((s, r) => s + r.packed, 0))} prs` },
          { label: 'Finished in Store', value: `${formatNum(rows.reduce((s, r) => s + r.finished_in_store, 0))} prs` },
        ],
        columns: [
          { label: 'Article', get: (r) => r.article_code },
          { label: 'Colour', get: (r) => r.color_name },
          { label: 'Size', get: (r) => r.size_code },
          { label: 'Received', get: (r) => r.received_raw },
          { label: 'Raw Store', get: (r) => r.raw_in_store },
          { label: 'Strobled', get: (r) => r.sent_to_strobel },
          { label: 'Sent Prod', get: (r) => r.sent_to_assembly },
          { label: 'At Prod', get: (r) => r.at_assembly_now },
          { label: 'Packed', get: (r) => r.packed },
          { label: 'Dispatched', get: (r) => r.dispatched },
          { label: 'Finished Store', get: (r) => r.finished_in_store },
          { label: 'Status', get: (r) => r.status },
        ],
        rows,
      };
    }

    if (reportId === 'finished') {
      const combined = [
        ...regularStock.map((r) => ({ ...r, type: 'Regular Carton', avail_cartons: r.available_cartons, avail_loose: 0, avail_pairs: r.available_pairs })),
        ...cutLooseStock.map((r) => ({ ...r, type: 'Cut-Size / Loose', avail_cartons: r.cut_cartons_available, avail_loose: r.loose_pairs_available ?? 0, avail_pairs: r.available_pairs })),
      ].filter((r) => {
        if (r.avail_pairs === 0 && r.packed_pairs <= 0) return false;
        if (stockTypeFilter !== 'ALL' && r.type !== stockTypeFilter) return false;
        if (artFilter !== 'ALL' && r.article_code !== artFilter) return false;
        if (colFilter !== 'ALL' && r.color_name !== colFilter) return false;
        if (gradeFilter !== 'ALL' && (r.grade || 'A') !== gradeFilter) return false;
        if (q && !r.article_code.toLowerCase().includes(q) && !r.color_name.toLowerCase().includes(q)) return false;
        return true;
      });
      return {
        title: 'Finished Goods Stock Balance Report',
        kpis: [
          { label: 'Available Cartons', value: formatNum(combined.reduce((s, r) => s + r.avail_cartons, 0)) },
          { label: 'Available Loose Pairs', value: formatNum(combined.reduce((s, r) => s + r.avail_loose, 0)) },
          { label: 'Total Available Pairs', value: `${formatNum(combined.reduce((s, r) => s + r.avail_pairs, 0))} prs` },
        ],
        columns: [
          { label: 'Stock Type', get: (r) => r.type },
          { label: 'Article', get: (r) => r.article_code },
          { label: 'Colour', get: (r) => r.color_name },
          { label: 'Grade', get: (r) => r.grade || 'A' },
          { label: 'Packed Pairs', get: (r) => r.packed_pairs },
          { label: 'Dispatched Pairs', get: (r) => r.dispatched_pairs },
          { label: 'Available Cartons', get: (r) => r.avail_cartons },
          { label: 'Loose Pairs', get: (r) => r.avail_loose },
          { label: 'Available Pairs', get: (r) => r.avail_pairs },
        ],
        rows: combined,
      };
    }

    if (reportId === 'sales') {
      const rows = invoices.filter((inv) => {
        const d = formatDate(inv.dispatch_date);
        if (dateFrom && d < dateFrom) return false;
        if (dateTo && d > dateTo) return false;
        if (partyFilter !== 'ALL' && inv.customer_name !== partyFilter) return false;
        if (artFilter !== 'ALL' && !(inv.lines || []).some((l) => l.article_code === artFilter)) return false;
        if (colFilter !== 'ALL' && !(inv.lines || []).some((l) => l.color_name === colFilter)) return false;
        if (gradeFilter !== 'ALL' && !(inv.lines || []).some((l) => l.grade === gradeFilter)) return false;
        if (
          q &&
          !inv.invoice_no.toLowerCase().includes(q) &&
          !inv.customer_name.toLowerCase().includes(q) &&
          !(inv.reference_party || '').toLowerCase().includes(q) &&
          !(inv.gate_pass_no || '').toLowerCase().includes(q) &&
          !(inv.lines || []).some((l) => l.article_code.toLowerCase().includes(q))
        ) {
          return false;
        }
        return true;
      });
      return {
        title: 'Sales & Invoice Register',
        kpis: [
          { label: 'Invoices', value: formatNum(rows.length) },
          { label: 'Total Pairs', value: formatNum(rows.reduce((s, r) => s + (r.total_pairs || 0), 0)) },
          { label: 'Gross Billing', value: `PKR ${formatNum(rows.reduce((s, r) => s + Number(r.subtotal || 0), 0))}` },
          { label: 'Net Billing', value: `PKR ${formatNum(rows.reduce((s, r) => s + Number(r.grand_total || 0), 0))}` },
        ],
        columns: [
          { label: 'Date', get: (r) => formatDate(r.dispatch_date) },
          { label: 'Invoice No', get: (r) => r.invoice_no },
          { label: 'Gate Pass', get: (r) => r.gate_pass_no || '' },
          { label: 'Customer', get: (r) => r.customer_name },
          { label: 'Reference Party', get: (r) => r.reference_party || '' },
          { label: 'Cartons', get: (r) => r.total_cartons || 0 },
          { label: 'Pairs', get: (r) => r.total_pairs || 0 },
          { label: 'Subtotal (PKR)', get: (r) => Number(r.subtotal || 0) },
          { label: 'Discount (PKR)', get: (r) => Number(r.total_discount || 0) },
          { label: 'Net Total (PKR)', get: (r) => Number(r.grand_total || 0) },
        ],
        rows,
      };
    }

    if (reportId === 'balance_sheet') {
      const bs = balanceSheet || {
        as_of: todayISO(),
        assets: { cash_and_bank: 0, accounts_receivable: 0, fixed_assets_value: 0, total_assets: 0 },
        liabilities_and_equity: {
          accounts_payable: 0,
          capital_invested: 0,
          drawings: 0,
          net_capital: 0,
          retained_earnings: 0,
          total_equity: 0,
          total_liabilities_and_equity: 0,
        },
      };
      const rows = [
        { Section: 'Assets', Account: 'Cash & Bank (Net Cash Flow)', Amount: bs.assets.cash_and_bank },
        { Section: 'Assets', Account: 'Accounts Receivable (Customers)', Amount: bs.assets.accounts_receivable },
        { Section: 'Assets', Account: 'Fixed Assets (Cost)', Amount: bs.assets.fixed_assets_value },
        { Section: 'Assets', Account: 'TOTAL ASSETS', Amount: bs.assets.total_assets },
        { Section: 'Liabilities', Account: 'Accounts Payable (Vendors)', Amount: bs.liabilities_and_equity.accounts_payable },
        { Section: 'Equity', Account: 'Capital Invested', Amount: bs.liabilities_and_equity.capital_invested },
        { Section: 'Equity', Account: 'Less: Owner Drawings', Amount: -bs.liabilities_and_equity.drawings },
        { Section: 'Equity', Account: 'Net Capital', Amount: bs.liabilities_and_equity.net_capital },
        { Section: 'Equity', Account: 'Retained Earnings (Net Profit)', Amount: bs.liabilities_and_equity.retained_earnings },
        { Section: 'Liabilities & Equity', Account: 'TOTAL LIABILITIES & EQUITY', Amount: bs.liabilities_and_equity.total_liabilities_and_equity },
      ].filter((r) => !q || `${r.Section} ${r.Account}`.toLowerCase().includes(q));
      return {
        title: `Balance Sheet & Capital Statement (As of ${bs.as_of})`,
        kpis: [
          { label: 'Total Assets', value: `PKR ${formatNum(bs.assets.total_assets)}` },
          { label: 'Accounts Payable', value: `PKR ${formatNum(bs.liabilities_and_equity.accounts_payable)}` },
          { label: 'Net Capital', value: `PKR ${formatNum(bs.liabilities_and_equity.net_capital)}` },
          { label: 'Retained Profit', value: `PKR ${formatNum(bs.liabilities_and_equity.retained_earnings)}` },
        ],
        columns: [
          { label: 'Section', get: (r) => r.Section },
          { label: 'Account', get: (r) => r.Account },
          { label: 'Amount (PKR)', get: (r) => r.Amount },
        ],
        rows,
      };
    }

    // accounts
    const rows = [
      ...customers.map((c) => ({ ...c, kind: 'Customer (Receivable)' })),
      ...vendors.map((v) => ({ ...v, kind: 'Vendor (Payable)' })),
    ].filter((a) => {
      if (partyTypeFilter !== 'ALL' && a.account_type !== partyTypeFilter) return false;
      if (accStatusFilter !== 'ALL' && a.status !== accStatusFilter) return false;
      if (partyFilter !== 'ALL' && a.name !== partyFilter) return false;
      if (q && !a.name.toLowerCase().includes(q) && !(a.contact || '').toLowerCase().includes(q)) return false;
      return true;
    });
    return {
      title: 'Customer & Vendor Accounts Balance Report',
      kpis: [
        { label: 'Customer Receivable', value: `PKR ${formatNum(accSummary.total_receivable)}` },
        { label: 'Vendor Payable', value: `PKR ${formatNum(accSummary.total_payable)}` },
        { label: 'Filtered Parties', value: formatNum(rows.length) },
      ],
      columns: [
        { label: 'Account Type', get: (r) => r.kind },
        { label: 'Party Name', get: (r) => r.name },
        { label: 'Contact', get: (r) => r.contact || '' },
        { label: 'Invoices / Bills', get: (r) => r.invoices_count },
        { label: 'Opening (PKR)', get: (r) => r.opening_balance },
        { label: 'Total Invoiced/Billed (PKR)', get: (r) => r.total_invoiced },
        { label: 'Total Paid (PKR)', get: (r) => r.total_paid },
        { label: 'Balance (PKR)', get: (r) => r.balance },
        { label: 'Status', get: (r) => r.status },
      ],
      rows,
    };
  }, [
    reportId,
    invSummary,
    invTransactions,
    pipeline,
    regularStock,
    cutLooseStock,
    invoices,
    customers,
    vendors,
    accSummary,
    balanceSheet,
    uppers,
    fq,
    invCategory,
    invStatusFilter,
    invOnlyAlerts,
    dateFrom,
    dateTo,
    artFilter,
    colFilter,
    sizeFilter,
    gradeFilter,
    stockTypeFilter,
    pipeStatusFilter,
    partyFilter,
    partyTypeFilter,
    accStatusFilter,
    search,
  ]);

  const pag = usePagination(reportConfig.rows, 25);

  function handleDownloadCompleteWorkbook() {
    downloadMultiSheetExcel(`urbanease-complete-erp-workbook-${todayISO()}.xls`, [
      {
        name: 'Executive Summary',
        title: 'EXECUTIVE FACTORY SUMMARY',
        columns: ['Section', 'Metric', 'Value', 'Unit'],
        rows: [
          { Section: 'Uppers', Metric: 'Raw Uppers Received', Value: uppers.received_total_pairs || 0, Unit: 'Pairs' },
          { Section: 'Uppers', Metric: 'Strobled Uppers', Value: uppers.sent_to_strobel_pairs || 0, Unit: 'Pairs' },
          { Section: 'Production', Metric: 'At Production (Unpacked)', Value: uppers.at_assembly_pairs || 0, Unit: 'Pairs' },
          { Section: 'Finished Store', Metric: 'Finished in Store', Value: fq.total_in_store_pairs || 0, Unit: 'Pairs' },
          { Section: 'Sales', Metric: 'Total Billed Sales', Value: fq.total_sales_amount || 0, Unit: 'PKR' },
          { Section: 'Accounts', Metric: 'Customer Receivables', Value: accSummary.total_receivable || 0, Unit: 'PKR' },
          { Section: 'Accounts', Metric: 'Vendor Payables', Value: accSummary.total_payable || 0, Unit: 'PKR' },
        ],
      },
      {
        name: 'Store Inventory',
        title: 'STORE INVENTORY & REORDER REPORT',
        columns: [
          { label: 'Sr #', get: (r) => r.sr_no || r.id },
          { label: 'Item Name', get: (r) => r.name },
          { label: 'Category', get: (r) => r.category },
          { label: 'Unit', get: (r) => r.unit },
          { label: 'Total IN', get: (r) => Number(r.total_in || 0) },
          { label: 'Total OUT', get: (r) => Number(r.total_out || 0) },
          { label: 'Closing Stock', get: (r) => Number(r.current_stock || 0) },
          { label: 'Status', get: (r) => r.status },
        ],
        rows: invSummary,
      },
      {
        name: 'Production Pipeline',
        title: 'PRODUCTION & WIP PIPELINE',
        columns: [
          { label: 'Article', get: (r) => r.article_code },
          { label: 'Colour', get: (r) => r.color_name },
          { label: 'Size', get: (r) => r.size_code },
          { label: 'Received', get: (r) => r.received_raw },
          { label: 'Strobled', get: (r) => r.sent_to_strobel },
          { label: 'Sent Prod', get: (r) => r.sent_to_assembly },
          { label: 'Packed', get: (r) => r.packed },
          { label: 'Dispatched', get: (r) => r.dispatched },
          { label: 'Finished Store', get: (r) => r.finished_in_store },
          { label: 'Status', get: (r) => r.status },
        ],
        rows: pipeline,
      },
      {
        name: 'Finished Stock',
        title: 'FINISHED GOODS STOCK',
        columns: [
          { label: 'Article', get: (r) => r.article_code },
          { label: 'Colour', get: (r) => r.color_name },
          { label: 'Grade', get: (r) => r.grade },
          { label: 'Available Cartons', get: (r) => r.available_cartons },
          { label: 'Available Pairs', get: (r) => r.available_pairs },
        ],
        rows: regularStock,
      },
      {
        name: 'Sales Register',
        title: 'SALES & INVOICE REGISTER',
        columns: [
          { label: 'Date', get: (r) => formatDate(r.dispatch_date) },
          { label: 'Invoice No', get: (r) => r.invoice_no },
          { label: 'Gate Pass', get: (r) => r.gate_pass_no || '' },
          { label: 'Customer', get: (r) => r.customer_name },
          { label: 'Pairs', get: (r) => r.total_pairs || 0 },
          { label: 'Net Total (PKR)', get: (r) => Number(r.grand_total || 0) },
        ],
        rows: invoices,
      },
      {
        name: 'Accounts Balances',
        title: 'CUSTOMER & VENDOR BALANCES',
        columns: [
          { label: 'Type', get: (r) => r.account_type },
          { label: 'Party Name', get: (r) => r.name },
          { label: 'Opening (PKR)', get: (r) => r.opening_balance },
          { label: 'Total Invoiced/Billed (PKR)', get: (r) => r.total_invoiced },
          { label: 'Total Paid (PKR)', get: (r) => r.total_paid },
          { label: 'Balance (PKR)', get: (r) => r.balance },
          { label: 'Status', get: (r) => r.status },
        ],
        rows: [...customers, ...vendors],
      },
    ]);
  }

  return (
    <div>
      <PageHeader
        title="ERP Reports Center"
        subtitle="Industry-level multi-sheet Excel workbooks, CSV extracts, and printable PDF management reports"
        actions={
          <button className="btn btn-primary" onClick={handleDownloadCompleteWorkbook}>
            <FileSpreadsheet size={15} />
            <span>Download Complete Factory Workbook (.xls)</span>
          </button>
        }
      />

      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}>
        {REPORT_CATALOG.map((rep) => (
          <div
            key={rep.id}
            className={`kpi-card ${reportId === rep.id ? 'highlight' : ''}`}
            style={{ cursor: 'pointer' }}
            onClick={() => {
              setReportId(rep.id);
              setSearch('');
            }}
          >
            <div className="kpi-label">{reportId === rep.id ? 'SELECTED REPORT' : 'REPORT'}</div>
            <div style={{ fontWeight: 700, fontSize: 14.5, marginTop: 4 }}>{rep.title}</div>
            <div className="kpi-sub">{rep.desc}</div>
          </div>
        ))}
      </div>

      <div className="kpi-grid">
        {reportConfig.kpis.map((k) => (
          <StatCard key={k.label} label={k.label} value={k.value} />
        ))}
      </div>

      <div className="card">
        <div className="toolbar" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              placeholder="Search report rows..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {reportId === 'inventory' && (
              <>
                <input type="date" title="From Date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
                <input type="date" title="To Date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
                <select value={invCategory} onChange={(e) => setInvCategory(e.target.value)}>
                  <option value="ALL">All Categories</option>
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <select value={invStatusFilter} onChange={(e) => setInvStatusFilter(e.target.value)}>
                  <option value="ALL">All Statuses</option>
                  <option value="OK">OK</option>
                  <option value="LOW">LOW</option>
                  <option value="OUT OF STOCK">OUT OF STOCK</option>
                </select>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
                  <input
                    type="checkbox"
                    checked={invOnlyAlerts}
                    onChange={(e) => setInvOnlyAlerts(e.target.checked)}
                  />
                  Low / Out Only
                </label>
              </>
            )}
            {reportId === 'executive' && (
              <>
                <input type="date" title="From Date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
                <input type="date" title="To Date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
              </>
            )}
            {reportId === 'pipeline' && (
              <>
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
                <select value={pipeStatusFilter} onChange={(e) => setPipeStatusFilter(e.target.value)}>
                  <option value="ALL">All Statuses</option>
                  {pipeStatuses.map((st) => <option key={st} value={st}>{st}</option>)}
                </select>
              </>
            )}
            {reportId === 'finished' && (
              <>
                <select value={stockTypeFilter} onChange={(e) => setStockTypeFilter(e.target.value)}>
                  <option value="ALL">All Stock Types</option>
                  <option value="Regular Carton">Regular Carton</option>
                  <option value="Cut-Size / Loose">Cut-Size / Loose</option>
                </select>
                <select value={artFilter} onChange={(e) => setArtFilter(e.target.value)}>
                  <option value="ALL">All Articles</option>
                  {articles.map((a) => <option key={a.code} value={a.code}>{a.code}</option>)}
                </select>
                <select value={colFilter} onChange={(e) => setColFilter(e.target.value)}>
                  <option value="ALL">All Colours</option>
                  {colors.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
                <select value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)}>
                  <option value="ALL">All Grades</option>
                  <option value="A">Grade A</option>
                  <option value="B">Grade B</option>
                  <option value="C">Grade C</option>
                </select>
              </>
            )}
            {reportId === 'sales' && (
              <>
                <input type="date" title="From Date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
                <input type="date" title="To Date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
                <select value={artFilter} onChange={(e) => setArtFilter(e.target.value)}>
                  <option value="ALL">All Articles</option>
                  {articles.map((a) => <option key={a.code} value={a.code}>{a.code}</option>)}
                </select>
                <select value={colFilter} onChange={(e) => setColFilter(e.target.value)}>
                  <option value="ALL">All Colours</option>
                  {colors.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
                <select value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)}>
                  <option value="ALL">All Grades</option>
                  <option value="A">Grade A</option>
                  <option value="B">Grade B</option>
                  <option value="C">Grade C</option>
                </select>
                <select value={partyFilter} onChange={(e) => setPartyFilter(e.target.value)}>
                  <option value="ALL">All Customers</option>
                  {customers.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
              </>
            )}
            {reportId === 'accounts' && (
              <>
                <select value={partyTypeFilter} onChange={(e) => setPartyTypeFilter(e.target.value)}>
                  <option value="ALL">Customers &amp; Vendors</option>
                  <option value="CUSTOMER">Customers Only</option>
                  <option value="VENDOR">Vendors Only</option>
                </select>
                <select value={accStatusFilter} onChange={(e) => setAccStatusFilter(e.target.value)}>
                  <option value="ALL">All Statuses</option>
                  {accStatuses.map((st) => <option key={st} value={st}>{st}</option>)}
                </select>
                <select value={partyFilter} onChange={(e) => setPartyFilter(e.target.value)}>
                  <option value="ALL">All Parties</option>
                  {[...customers, ...vendors].map((p) => (
                    <option key={`${p.account_type}-${p.name}`} value={p.name}>{p.name}</option>
                  ))}
                </select>
              </>
            )}
            {hasActiveFilters && (
              <button type="button" className="btn btn-secondary" onClick={clearAllFilters}>
                Clear Filters
              </button>
            )}
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              className="btn btn-secondary"
              onClick={() =>
                downloadCsv(
                  `urbanease-${reportId}-${todayISO()}.xls`,
                  reportConfig.columns,
                  reportConfig.rows
                )
              }
            >
              <FileSpreadsheet size={15} />
              <span>Excel (.xls)</span>
            </button>
            <button
              className="btn btn-secondary"
              onClick={() =>
                downloadRealCsv(
                  `urbanease-${reportId}-${todayISO()}.csv`,
                  reportConfig.columns,
                  reportConfig.rows
                )
              }
            >
              <Download size={15} />
              <span>CSV (.csv)</span>
            </button>
            <button
              className="btn btn-primary"
              onClick={() =>
                reportId === 'balance_sheet'
                  ? openPrintableBalanceSheet(balanceSheet, factoryName)
                  : openPrintableReport({
                      title: reportConfig.title,
                      subtitle: `${factoryName} — Official Management Report`,
                      factoryName,
                      kpis: reportConfig.kpis,
                      columns: reportConfig.columns,
                      rows: reportConfig.rows,
                    })
              }
            >
              <Printer size={15} />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>

        <div className="table-wrap">
          <table className="erp-table">
            <thead>
              <tr>
                {reportConfig.columns.map((c) => (
                  <th key={c.label}>{c.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pag.pagedRows.length === 0 ? (
                <tr>
                  <td colSpan={reportConfig.columns.length} style={{ textAlign: 'center', padding: 20, color: 'var(--text-muted)' }}>
                    No records match the selected filters.
                  </td>
                </tr>
              ) : (
                pag.pagedRows.map((row, idx) => (
                  <tr key={idx}>
                    {reportConfig.columns.map((c) => {
                      const val = c.get(row);
                      const isNum = typeof val === 'number';
                      return (
                        <td key={c.label} className={isNum ? 'num' : ''}>
                          {isNum ? formatNum(val) : (val ?? '—')}
                        </td>
                      );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <PaginationBar pagination={pag} />
      </div>
    </div>
  );
}
