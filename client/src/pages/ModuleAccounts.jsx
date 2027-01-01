import React, { useMemo, useState } from 'react';
import { api } from '../api/client';
import { PageHeader, StatCard, StatusBadge, formatDate, formatNum, todayISO } from '../components/UI';
import { DownloadCsvButton, PaginationBar, usePagination } from '../components/PaginationBar';
import { downloadCsv, openPrintableReport } from '../utils/exportCsv';

const PAYMENT_METHODS = ['Cash', 'Bank Transfer', 'Cheque', 'Online / Wallet', 'Adjustment'];

export default function ModuleAccounts({ data, onRefresh, onError, initialTab = 'customers' }) {
  const [tab, setTab] = useState(initialTab);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedPartyKey, setSelectedPartyKey] = useState('');
  const [txTypeFilter, setTxTypeFilter] = useState('ALL');

  const accountsData = data.accounts || {
    customers: [],
    vendors: [],
    transactions: [],
    summary: {
      customer_count: 0,
      vendor_count: 0,
      total_customer_invoiced: 0,
      total_customer_paid: 0,
      total_receivable: 0,
      total_vendor_billed: 0,
      total_vendor_paid: 0,
      total_payable: 0,
    },
  };
  const { customers, vendors, transactions, scrap_sales = [], summary } = accountsData;
  const invoices = data.dispatch?.invoices || [];

  // Forms
  const [custForm, setCustForm] = useState({ name: '', contact: '', address: '', opening_balance: '0', notes: '' });
  const [custPayForm, setCustPayForm] = useState({
    party_name: '',
    tx_date: todayISO(),
    amount: '',
    payment_method: 'Cash',
    reference_no: '',
    remarks: '',
  });

  const [vendForm, setVendForm] = useState({ name: '', contact: '', address: '', opening_balance: '0', notes: '' });
  const [vendTxForm, setVendTxForm] = useState({
    account_id: '',
    tx_type: 'BILL',
    tx_date: todayISO(),
    amount: '',
    payment_method: 'Cash',
    reference_no: '',
    refund_to_capital: false,
    refund_amount: '',
    remarks: '',
  });
  const [scrapForm, setScrapForm] = useState({
    sale_date: todayISO(),
    item_type: 'Empty Chemical Drums',
    qty: '1',
    unit: 'pcs',
    buyer_name: 'Scrap Buyer',
    payment_method: 'Cash',
    received_status: 'PAID',
    amount: '',
    remarks: '',
  });

  const filteredCustomers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter(
      (c) => !q || c.name.toLowerCase().includes(q) || (c.contact || '').toLowerCase().includes(q)
    );
  }, [customers, search]);

  const filteredVendors = useMemo(() => {
    const q = search.trim().toLowerCase();
    return vendors.filter(
      (v) => !q || v.name.toLowerCase().includes(q) || (v.contact || '').toLowerCase().includes(q)
    );
  }, [vendors, search]);

  const filteredTransactions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return transactions.filter((t) => {
      if (txTypeFilter !== 'ALL' && t.tx_type !== txTypeFilter) return false;
      if (
        q &&
        !(t.account_name || '').toLowerCase().includes(q) &&
        !(t.reference_no || '').toLowerCase().includes(q) &&
        !(t.remarks || '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [transactions, txTypeFilter, search]);

  const custPag = usePagination(filteredCustomers, 25);
  const vendPag = usePagination(filteredVendors, 25);
  const txPag = usePagination(filteredTransactions, 25);

  const allParties = useMemo(() => {
    return [
      ...customers.map((c) => ({ ...c, key: `CUSTOMER:${c.name}` })),
      ...vendors.map((v) => ({ ...v, key: `VENDOR:${v.name}` })),
    ];
  }, [customers, vendors]);

  const activeParty = useMemo(() => {
    if (!allParties.length) return null;
    return allParties.find((p) => p.key === selectedPartyKey) || allParties[0];
  }, [allParties, selectedPartyKey]);

  const partyLedger = useMemo(() => {
    if (!activeParty) return [];
    const entries = [];
    const partyNorm = activeParty.name.trim().toLowerCase();

    if (Number(activeParty.opening_balance) !== 0) {
      entries.push({
        id: 'opening',
        date: '',
        type: 'OPENING',
        reference: 'Opening Balance',
        method: '—',
        debit: Number(activeParty.opening_balance) > 0 ? Number(activeParty.opening_balance) : 0,
        credit: Number(activeParty.opening_balance) < 0 ? Math.abs(Number(activeParty.opening_balance)) : 0,
        remarks: 'Brought forward',
        deletable: false,
      });
    }

    if (activeParty.account_type === 'CUSTOMER') {
      for (const inv of invoices) {
        if (String(inv.customer_name || '').trim().toLowerCase() === partyNorm) {
          entries.push({
            id: `inv-${inv.id}`,
            date: formatDate(inv.dispatch_date),
            type: 'SALE INVOICE',
            reference: `${inv.invoice_no}${inv.gate_pass_no ? ` / GP ${inv.gate_pass_no}` : ''}`,
            method: 'Invoice',
            debit: Number(inv.grand_total) || 0,
            credit: 0,
            remarks: inv.notes || '',
            deletable: false,
          });
        }
      }
    }

    for (const tx of transactions) {
      if (
        tx.account_type === activeParty.account_type &&
        String(tx.account_name || '').trim().toLowerCase() === partyNorm
      ) {
        const isBill = tx.tx_type === 'BILL';
        entries.push({
          id: `tx-${tx.id}`,
          txId: tx.id,
          date: formatDate(tx.tx_date),
          type: isBill ? (activeParty.account_type === 'VENDOR' ? 'VENDOR BILL' : 'MANUAL BILL') : tx.tx_type,
          reference: tx.reference_no || '—',
          method: tx.payment_method || 'Cash',
          debit: isBill ? Number(tx.amount) || 0 : 0,
          credit: !isBill ? Number(tx.amount) || 0 : 0,
          remarks: tx.remarks || '',
          deletable: true,
        });
      }
    }

    entries.sort((a, b) => {
      if (!a.date && b.date) return -1;
      if (a.date && !b.date) return 1;
      return String(a.date).localeCompare(String(b.date));
    });

    let running = 0;
    return entries.map((e) => {
      running = Number((running + e.debit - e.credit).toFixed(2));
      return { ...e, balance: running };
    });
  }, [activeParty, invoices, transactions]);

  async function handleSaveAccount(e, type) {
    e.preventDefault();
    const form = type === 'CUSTOMER' ? custForm : vendForm;
    if (!form.name.trim()) return onError('Account name is required');
    setSaving(true);
    try {
      await api.post('/accounts', { account_type: type, ...form });
      if (type === 'CUSTOMER') setCustForm({ name: '', contact: '', address: '', opening_balance: '0', notes: '' });
      else setVendForm({ name: '', contact: '', address: '', opening_balance: '0', notes: '' });
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleCustomerPayment(e) {
    e.preventDefault();
    if (!custPayForm.party_name) return onError('Select a customer');
    setSaving(true);
    try {
      await api.post('/accounts/transactions', {
        account_type: 'CUSTOMER',
        party_name: custPayForm.party_name,
        tx_type: 'PAYMENT',
        tx_date: custPayForm.tx_date,
        amount: custPayForm.amount,
        payment_method: custPayForm.payment_method,
        reference_no: custPayForm.reference_no,
        remarks: custPayForm.remarks,
      });
      setCustPayForm({ ...custPayForm, amount: '', reference_no: '', remarks: '' });
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleVendorTx(e) {
    e.preventDefault();
    if (!vendTxForm.account_id) return onError('Select a vendor');
    setSaving(true);
    try {
      await api.post('/accounts/transactions', {
        account_id: Number(vendTxForm.account_id),
        tx_type: vendTxForm.tx_type,
        tx_date: vendTxForm.tx_date,
        amount: vendTxForm.amount,
        payment_method: vendTxForm.payment_method,
        reference_no: vendTxForm.reference_no,
        refund_to_capital: vendTxForm.tx_type === 'RETURN' ? Boolean(vendTxForm.refund_to_capital) : false,
        refund_amount: vendTxForm.refund_amount ? Number(vendTxForm.refund_amount) : 0,
        remarks: vendTxForm.remarks,
      });
      setVendTxForm({
        ...vendTxForm,
        amount: '',
        reference_no: '',
        refund_to_capital: false,
        refund_amount: '',
        remarks: '',
      });
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleAddScrapSale(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/accounts/scrap-sales', {
        ...scrapForm,
        qty: Number(scrapForm.qty || 1),
        amount: Number(scrapForm.amount),
      });
      setScrapForm((f) => ({ ...f, amount: '', remarks: '' }));
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function openLedgerFor(accountType, name) {
    setSelectedPartyKey(`${accountType}:${name}`);
    setTab('ledger');
  }

  return (
    <div>
      <PageHeader
        title="Module 4: Customer & Vendor Accounts"
        subtitle="Track customer invoices, vendor bills, payments received/paid, and live outstanding balances"
      />

      <div className="kpi-grid">
        <StatCard
          label="Customer Receivables"
          value={`PKR ${formatNum(summary.total_receivable)}`}
          sub={`${summary.customer_count} customer accounts`}
          highlight
        />
        <StatCard
          label="Customer Invoiced / Paid"
          value={`PKR ${formatNum(summary.total_customer_paid)}`}
          sub={`Out of PKR ${formatNum(summary.total_customer_invoiced)} invoiced`}
        />
        <StatCard
          label="Vendor Payables"
          value={`PKR ${formatNum(summary.total_payable)}`}
          sub={`${summary.vendor_count} vendor accounts`}
        />
        <StatCard
          label="Vendor Billed / Paid"
          value={`PKR ${formatNum(summary.total_vendor_paid)}`}
          sub={`Out of PKR ${formatNum(summary.total_vendor_billed)} billed`}
        />
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'customers' ? 'active' : ''}`} onClick={() => setTab('customers')}>
          Customer Accounts ({customers.length})
        </button>
        <button className={`tab-btn ${tab === 'vendors' ? 'active' : ''}`} onClick={() => setTab('vendors')}>
          Vendor Accounts ({vendors.length})
        </button>
        <button className={`tab-btn ${tab === 'ledger' ? 'active' : ''}`} onClick={() => setTab('ledger')}>
          Party Ledger / Statement
        </button>
        <button className={`tab-btn ${tab === 'transactions' ? 'active' : ''}`} onClick={() => setTab('transactions')}>
          Payments &amp; Bills Log ({transactions.length})
        </button>
      </div>

      {/* TAB 1: CUSTOMERS */}
      {tab === 'customers' && (
        <>
          <div className="grid-2">
            <div className="card">
              <div className="card-title">Add / Update Customer Account</div>
              <form className="form-grid" onSubmit={(e) => handleSaveAccount(e, 'CUSTOMER')}>
                <div className="field">
                  <label>Customer Name *</label>
                  <input
                    placeholder="Enter customer name"
                    value={custForm.name}
                    onChange={(e) => setCustForm({ ...custForm, name: e.target.value })}
                    required
                  />
                </div>
                <div className="field">
                  <label>Contact / Phone</label>
                  <input
                    placeholder="Phone number"
                    value={custForm.contact}
                    onChange={(e) => setCustForm({ ...custForm, contact: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Opening Balance (PKR)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={custForm.opening_balance}
                    onChange={(e) => setCustForm({ ...custForm, opening_balance: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Address</label>
                  <input
                    placeholder="City / address"
                    value={custForm.address}
                    onChange={(e) => setCustForm({ ...custForm, address: e.target.value })}
                  />
                </div>
                <div className="field" style={{ gridColumn: '1 / -1' }}>
                  <label>Notes</label>
                  <input
                    placeholder="Optional notes"
                    value={custForm.notes}
                    onChange={(e) => setCustForm({ ...custForm, notes: e.target.value })}
                  />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <button className="btn btn-primary" disabled={saving}>
                    {saving ? 'Saving...' : 'Save Customer Account'}
                  </button>
                </div>
              </form>
            </div>

            <div className="card">
              <div className="card-title">Record Customer Payment Received</div>
              <form className="form-grid" onSubmit={handleCustomerPayment}>
                <div className="field">
                  <label>Customer *</label>
                  <select
                    value={custPayForm.party_name}
                    onChange={(e) => setCustPayForm({ ...custPayForm, party_name: e.target.value })}
                    required
                  >
                    <option value="">Select customer...</option>
                    {customers.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} (Bal: PKR {formatNum(c.balance)})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Payment Date *</label>
                  <input
                    type="date"
                    value={custPayForm.tx_date}
                    onChange={(e) => setCustPayForm({ ...custPayForm, tx_date: e.target.value })}
                    required
                  />
                </div>
                <div className="field">
                  <label>Amount Received (PKR) *</label>
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    placeholder="0.00"
                    value={custPayForm.amount}
                    onChange={(e) => setCustPayForm({ ...custPayForm, amount: e.target.value })}
                    required
                  />
                </div>
                <div className="field">
                  <label>Payment Method</label>
                  <select
                    value={custPayForm.payment_method}
                    onChange={(e) => setCustPayForm({ ...custPayForm, payment_method: e.target.value })}
                  >
                    {PAYMENT_METHODS.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Receipt / Cheque No</label>
                  <input
                    placeholder="Reference number"
                    value={custPayForm.reference_no}
                    onChange={(e) => setCustPayForm({ ...custPayForm, reference_no: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Remarks</label>
                  <input
                    placeholder="Optional remarks"
                    value={custPayForm.remarks}
                    onChange={(e) => setCustPayForm({ ...custPayForm, remarks: e.target.value })}
                  />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <button className="btn btn-primary" disabled={saving}>
                    {saving ? 'Recording...' : 'Record Payment Received'}
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="card">
            <div className="toolbar">
              <input
                placeholder="Search customer or contact..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <DownloadCsvButton
                label="Download Customers Excel"
                onClick={() =>
                  downloadCsv(
                    `urbanease-customer-accounts-${todayISO()}.xls`,
                    [
                      { label: 'Customer', get: (r) => r.name },
                      { label: 'Contact', get: (r) => r.contact || '' },
                      { label: 'Invoices', get: (r) => r.invoices_count },
                      { label: 'Opening (PKR)', get: (r) => r.opening_balance },
                      { label: 'Total Invoiced (PKR)', get: (r) => r.total_invoiced },
                      { label: 'Total Paid (PKR)', get: (r) => r.total_paid },
                      { label: 'Balance Due (PKR)', get: (r) => r.balance },
                      { label: 'Status', get: (r) => r.status },
                    ],
                    filteredCustomers
                  )
                }
              />
            </div>
            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Customer Name</th>
                    <th>Contact</th>
                    <th className="num">Invoices</th>
                    <th className="num">Opening</th>
                    <th className="num">Total Invoiced</th>
                    <th className="num">Total Paid</th>
                    <th className="num">Balance Due</th>
                    <th>Status</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {custPag.pagedRows.length === 0 ? (
                    <tr>
                      <td colSpan={9} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 20 }}>
                        No customer accounts yet. Add a customer above or create a Sale Invoice to auto-link.
                      </td>
                    </tr>
                  ) : (
                    custPag.pagedRows.map((c) => (
                      <tr key={c.name}>
                        <td>
                          <strong>{c.name}</strong>
                          {c.is_auto_linked && (
                            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Auto-linked from Sales</div>
                          )}
                        </td>
                        <td>{c.contact || '—'}</td>
                        <td className="num">{formatNum(c.invoices_count)}</td>
                        <td className="num">{formatNum(c.opening_balance)}</td>
                        <td className="num">{formatNum(c.total_invoiced)}</td>
                        <td className="num">{formatNum(c.total_paid)}</td>
                        <td className="num" style={{ color: c.balance > 0 ? '#dc2626' : '#059669' }}>
                          <strong>PKR {formatNum(c.balance)}</strong>
                        </td>
                        <td><StatusBadge status={c.status} /></td>
                        <td className="num" style={{ whiteSpace: 'nowrap' }}>
                          <button
                            className="btn btn-secondary"
                            style={{ padding: '4px 10px', marginRight: 6 }}
                            onClick={() => openLedgerFor('CUSTOMER', c.name)}
                          >
                            Ledger
                          </button>
                          {c.id && (
                            <button
                              className="btn btn-danger-ghost"
                              onClick={() => api.del(`/accounts/${c.id}`).then(onRefresh).catch((e) => onError(e.message))}
                            >
                              Delete
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <PaginationBar pagination={custPag} />
          </div>

          <div className="card">
            <div className="card-title">
              <span>Scrap &amp; Misc Sales (Empty Chemical Drums, Broken Cartons)</span>
              <span className="badge ok">Total Scrap: PKR {formatNum(summary.scrap_sales_total || 0)}</span>
            </div>
            <form className="form-grid" onSubmit={handleAddScrapSale} style={{ marginBottom: 14 }}>
              <div className="field">
                <label>Date *</label>
                <input type="date" required value={scrapForm.sale_date} onChange={(e) => setScrapForm({ ...scrapForm, sale_date: e.target.value })} />
              </div>
              <div className="field">
                <label>Scrap Item *</label>
                <input list="scrap-item-list" required value={scrapForm.item_type} onChange={(e) => setScrapForm({ ...scrapForm, item_type: e.target.value })} />
                <datalist id="scrap-item-list">
                  <option value="Empty Chemical Drums" />
                  <option value="Empty Broken Cartons" />
                  <option value="PVC / EVA Scrap" />
                </datalist>
              </div>
              <div className="field">
                <label>Qty</label>
                <input type="number" min="0.01" step="0.01" value={scrapForm.qty} onChange={(e) => setScrapForm({ ...scrapForm, qty: e.target.value })} />
              </div>
              <div className="field">
                <label>Unit</label>
                <input value={scrapForm.unit} onChange={(e) => setScrapForm({ ...scrapForm, unit: e.target.value })} />
              </div>
              <div className="field">
                <label>Buyer Name</label>
                <input required value={scrapForm.buyer_name} onChange={(e) => setScrapForm({ ...scrapForm, buyer_name: e.target.value })} />
              </div>
              <div className="field">
                <label>Status *</label>
                <select value={scrapForm.received_status} onChange={(e) => setScrapForm({ ...scrapForm, received_status: e.target.value })}>
                  <option value="PAID">Cash / Paid Immediately (+ Cash)</option>
                  <option value="CREDIT">Credit (+ Customer Receivable)</option>
                </select>
              </div>
              <div className="field">
                <label>Amount (PKR) *</label>
                <input type="number" min="1" step="0.01" required placeholder="0" value={scrapForm.amount} onChange={(e) => setScrapForm({ ...scrapForm, amount: e.target.value })} />
              </div>
              <div className="field">
                <label>Remarks</label>
                <input placeholder="Optional note" value={scrapForm.remarks} onChange={(e) => setScrapForm({ ...scrapForm, remarks: e.target.value })} />
              </div>
              <div className="field" style={{ alignSelf: 'end' }}>
                <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Scrap Sale'}</button>
              </div>
            </form>

            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Scrap Item</th>
                    <th className="num">Qty</th>
                    <th>Buyer</th>
                    <th>Status</th>
                    <th className="num">Amount (PKR)</th>
                    <th>Remarks</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {scrap_sales.length === 0 ? (
                    <tr>
                      <td colSpan={8} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 16 }}>
                        No scrap sales recorded yet.
                      </td>
                    </tr>
                  ) : (
                    scrap_sales.map((s) => (
                      <tr key={s.id}>
                        <td>{formatDate(s.sale_date)}</td>
                        <td><strong>{s.item_type}</strong></td>
                        <td className="num">{s.qty} {s.unit}</td>
                        <td>{s.buyer_name}</td>
                        <td><StatusBadge status={s.received_status === 'PAID' ? 'OK' : 'LOW'} /></td>
                        <td className="num"><strong>PKR {formatNum(s.amount)}</strong></td>
                        <td style={{ color: 'var(--text-muted)' }}>{s.remarks || '—'}</td>
                        <td className="num">
                          <button
                            className="btn btn-danger-ghost"
                            onClick={() => api.del(`/accounts/scrap-sales/${s.id}`).then(onRefresh).catch((e) => onError(e.message))}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* TAB 2: VENDORS */}
      {tab === 'vendors' && (
        <>
          <div className="grid-2">
            <div className="card">
              <div className="card-title">Add / Update Vendor Account</div>
              <form className="form-grid" onSubmit={(e) => handleSaveAccount(e, 'VENDOR')}>
                <div className="field">
                  <label>Vendor / Supplier Name *</label>
                  <input
                    placeholder="Enter vendor name"
                    value={vendForm.name}
                    onChange={(e) => setVendForm({ ...vendForm, name: e.target.value })}
                    required
                  />
                </div>
                <div className="field">
                  <label>Contact / Phone</label>
                  <input
                    placeholder="Phone number"
                    value={vendForm.contact}
                    onChange={(e) => setVendForm({ ...vendForm, contact: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Opening Payable (PKR)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={vendForm.opening_balance}
                    onChange={(e) => setVendForm({ ...vendForm, opening_balance: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Address</label>
                  <input
                    placeholder="City / address"
                    value={vendForm.address}
                    onChange={(e) => setVendForm({ ...vendForm, address: e.target.value })}
                  />
                </div>
                <div className="field" style={{ gridColumn: '1 / -1' }}>
                  <label>Supply Category / Notes</label>
                  <input
                    placeholder="e.g. Uppers, Chemicals, Packaging"
                    value={vendForm.notes}
                    onChange={(e) => setVendForm({ ...vendForm, notes: e.target.value })}
                  />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <button className="btn btn-primary" disabled={saving}>
                    {saving ? 'Saving...' : 'Save Vendor Account'}
                  </button>
                </div>
              </form>
            </div>

            <div className="card">
              <div className="card-title">Record Vendor Bill or Payment</div>
              <form className="form-grid" onSubmit={handleVendorTx}>
                <div className="field">
                  <label>Vendor *</label>
                  <select
                    value={vendTxForm.account_id}
                    onChange={(e) => setVendTxForm({ ...vendTxForm, account_id: e.target.value })}
                    required
                  >
                    <option value="">Select vendor...</option>
                    {vendors.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name} (Bal: PKR {formatNum(v.balance)})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Entry Type *</label>
                  <select
                    value={vendTxForm.tx_type}
                    onChange={(e) => setVendTxForm({ ...vendTxForm, tx_type: e.target.value })}
                  >
                    <option value="BILL">Vendor Purchase Bill (+ Payable)</option>
                    <option value="PAYMENT">Payment Made to Vendor (- Payable)</option>
                    <option value="RETURN">Machine / Purchase Return (- Payable)</option>
                  </select>
                </div>
                <div className="field">
                  <label>Date *</label>
                  <input
                    type="date"
                    value={vendTxForm.tx_date}
                    onChange={(e) => setVendTxForm({ ...vendTxForm, tx_date: e.target.value })}
                    required
                  />
                </div>
                <div className="field">
                  <label>Amount (PKR) *</label>
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    placeholder="0.00"
                    value={vendTxForm.amount}
                    onChange={(e) => setVendTxForm({ ...vendTxForm, amount: e.target.value })}
                    required
                  />
                </div>
                <div className="field">
                  <label>Bill / Reference No</label>
                  <input
                    placeholder="Bill or cheque no"
                    value={vendTxForm.reference_no}
                    onChange={(e) => setVendTxForm({ ...vendTxForm, reference_no: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Payment Method</label>
                  <select
                    value={vendTxForm.payment_method}
                    onChange={(e) => setVendTxForm({ ...vendTxForm, payment_method: e.target.value })}
                  >
                    {PAYMENT_METHODS.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div className="field" style={{ gridColumn: '1 / -1' }}>
                  <label>Remarks</label>
                  <input
                    placeholder="Optional details (e.g. machine exchange)"
                    value={vendTxForm.remarks}
                    onChange={(e) => setVendTxForm({ ...vendTxForm, remarks: e.target.value })}
                  />
                </div>
                {vendTxForm.tx_type === 'RETURN' && (
                  <>
                    <div className="field" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', margin: 0 }}>
                        <input
                          type="checkbox"
                          checked={vendTxForm.refund_to_capital}
                          onChange={(e) => setVendTxForm({ ...vendTxForm, refund_to_capital: e.target.checked })}
                        />
                        <span>Add remaining / refund amount back to Capital</span>
                      </label>
                    </div>
                    {vendTxForm.refund_to_capital && (
                      <div className="field">
                        <label>Refund to Capital (PKR) — leave blank for full return</label>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="e.g. 50000"
                          value={vendTxForm.refund_amount}
                          onChange={(e) => setVendTxForm({ ...vendTxForm, refund_amount: e.target.value })}
                        />
                      </div>
                    )}
                  </>
                )}
                <div style={{ gridColumn: '1 / -1' }}>
                  <button className="btn btn-primary" disabled={saving}>
                    {saving ? 'Saving...' : 'Save Vendor Entry'}
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="card">
            <div className="toolbar">
              <input
                placeholder="Search vendor or contact..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <DownloadCsvButton
                label="Download Vendors Excel"
                onClick={() =>
                  downloadCsv(
                    `urbanease-vendor-accounts-${todayISO()}.xls`,
                    [
                      { label: 'Vendor', get: (r) => r.name },
                      { label: 'Contact', get: (r) => r.contact || '' },
                      { label: 'Bills', get: (r) => r.invoices_count },
                      { label: 'Opening (PKR)', get: (r) => r.opening_balance },
                      { label: 'Total Billed (PKR)', get: (r) => r.total_invoiced },
                      { label: 'Total Paid (PKR)', get: (r) => r.total_paid },
                      { label: 'Balance Payable (PKR)', get: (r) => r.balance },
                      { label: 'Status', get: (r) => r.status },
                    ],
                    filteredVendors
                  )
                }
              />
            </div>
            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Vendor Name</th>
                    <th>Contact</th>
                    <th className="num">Bills</th>
                    <th className="num">Opening</th>
                    <th className="num">Total Billed</th>
                    <th className="num">Total Paid</th>
                    <th className="num">Balance Payable</th>
                    <th>Status</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {vendPag.pagedRows.length === 0 ? (
                    <tr>
                      <td colSpan={9} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 20 }}>
                        No vendor accounts added yet. Add a vendor above to start tracking purchase bills &amp; payments.
                      </td>
                    </tr>
                  ) : (
                    vendPag.pagedRows.map((v) => (
                      <tr key={v.id || v.name}>
                        <td>
                          <strong>{v.name}</strong>
                          {v.notes && <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{v.notes}</div>}
                        </td>
                        <td>{v.contact || '—'}</td>
                        <td className="num">{formatNum(v.invoices_count)}</td>
                        <td className="num">{formatNum(v.opening_balance)}</td>
                        <td className="num">{formatNum(v.total_invoiced)}</td>
                        <td className="num">{formatNum(v.total_paid)}</td>
                        <td className="num" style={{ color: v.balance > 0 ? '#d97706' : '#059669' }}>
                          <strong>PKR {formatNum(v.balance)}</strong>
                        </td>
                        <td><StatusBadge status={v.status} /></td>
                        <td className="num" style={{ whiteSpace: 'nowrap' }}>
                          <button
                            className="btn btn-secondary"
                            style={{ padding: '4px 10px', marginRight: 6 }}
                            onClick={() => openLedgerFor('VENDOR', v.name)}
                          >
                            Ledger
                          </button>
                          <button
                            className="btn btn-danger-ghost"
                            onClick={() => api.del(`/accounts/${v.id}`).then(onRefresh).catch((e) => onError(e.message))}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <PaginationBar pagination={vendPag} />
          </div>
        </>
      )}

      {/* TAB 3: PARTY LEDGER */}
      {tab === 'ledger' && (
        <div className="card">
          <div className="toolbar" style={{ justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <label style={{ fontWeight: 600, fontSize: 13 }}>Select Party Account:</label>
              <select
                value={activeParty ? activeParty.key : ''}
                onChange={(e) => setSelectedPartyKey(e.target.value)}
                style={{ minWidth: 260 }}
              >
                {allParties.length === 0 && <option value="">No accounts available</option>}
                {allParties.map((p) => (
                  <option key={p.key} value={p.key}>
                    [{p.account_type}] {p.name} — Bal: PKR {formatNum(p.balance)}
                  </option>
                ))}
              </select>
            </div>
            {activeParty && (
              <div style={{ display: 'flex', gap: 8 }}>
                <DownloadCsvButton
                  label="Download Statement Excel"
                  onClick={() =>
                    downloadCsv(
                      `urbanease-ledger-${activeParty.name.replace(/\s+/g, '-')}-${todayISO()}.xls`,
                      [
                        { label: 'Date', get: (r) => r.date || 'Opening' },
                        { label: 'Type', get: (r) => r.type },
                        { label: 'Reference', get: (r) => r.reference },
                        { label: 'Method', get: (r) => r.method },
                        { label: 'Debit / Billed (PKR)', get: (r) => r.debit },
                        { label: 'Credit / Paid (PKR)', get: (r) => r.credit },
                        { label: 'Running Balance (PKR)', get: (r) => r.balance },
                        { label: 'Remarks', get: (r) => r.remarks || '' },
                      ],
                      partyLedger
                    )
                  }
                />
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    openPrintableReport({
                      title: `${activeParty.account_type} ACCOUNT STATEMENT`,
                      subtitle: `${activeParty.name}${activeParty.contact ? ` · ${activeParty.contact}` : ''}`,
                      factoryName: data.settings?.factory_name || 'Urbanease Footwear',
                      kpis: [
                        { label: 'Opening Balance', value: `PKR ${formatNum(activeParty.opening_balance)}` },
                        { label: activeParty.account_type === 'CUSTOMER' ? 'Total Invoiced' : 'Total Billed', value: `PKR ${formatNum(activeParty.total_invoiced)}` },
                        { label: 'Total Paid', value: `PKR ${formatNum(activeParty.total_paid)}` },
                        { label: 'Closing Balance', value: `PKR ${formatNum(activeParty.balance)}` },
                      ],
                      columns: [
                        { label: 'Date', get: (r) => r.date || 'Opening' },
                        { label: 'Type', get: (r) => r.type },
                        { label: 'Reference', get: (r) => r.reference },
                        { label: 'Method', get: (r) => r.method },
                        { label: 'Debit (PKR)', get: (r) => r.debit },
                        { label: 'Credit (PKR)', get: (r) => r.credit },
                        { label: 'Balance (PKR)', get: (r) => r.balance },
                        { label: 'Remarks', get: (r) => r.remarks || '' },
                      ],
                      rows: partyLedger,
                      orientation: 'portrait',
                    })
                  }
                >
                  Print / PDF Statement
                </button>
              </div>
            )}
          </div>

          {activeParty && (
            <div className="kpi-grid" style={{ marginBottom: 14 }}>
              <StatCard label="Opening Balance" value={`PKR ${formatNum(activeParty.opening_balance)}`} />
              <StatCard
                label={activeParty.account_type === 'CUSTOMER' ? 'Total Invoiced' : 'Total Billed'}
                value={`PKR ${formatNum(activeParty.total_invoiced)}`}
                sub={`${activeParty.invoices_count} entries`}
              />
              <StatCard label="Total Paid" value={`PKR ${formatNum(activeParty.total_paid)}`} />
              <StatCard
                highlight
                label={activeParty.account_type === 'CUSTOMER' ? 'Balance Receivable' : 'Balance Payable'}
                value={`PKR ${formatNum(activeParty.balance)}`}
                sub={activeParty.status}
              />
            </div>
          )}

          <div className="table-wrap">
            <table className="erp-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Reference / Invoice</th>
                  <th>Method</th>
                  <th className="num">Debit / Billed</th>
                  <th className="num">Credit / Paid</th>
                  <th className="num">Running Balance</th>
                  <th>Remarks</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {partyLedger.length === 0 ? (
                  <tr>
                    <td colSpan={9} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 20 }}>
                      No ledger entries for this party yet.
                    </td>
                  </tr>
                ) : (
                  partyLedger.map((r) => (
                    <tr key={r.id}>
                      <td>{r.date || 'Opening'}</td>
                      <td><StatusBadge status={r.type} /></td>
                      <td><strong>{r.reference}</strong></td>
                      <td>{r.method}</td>
                      <td className="num">{r.debit > 0 ? formatNum(r.debit) : '—'}</td>
                      <td className="num" style={{ color: '#059669' }}>{r.credit > 0 ? formatNum(r.credit) : '—'}</td>
                      <td className="num"><strong>PKR {formatNum(r.balance)}</strong></td>
                      <td style={{ color: 'var(--text-muted)' }}>{r.remarks || '—'}</td>
                      <td className="num">
                        {r.deletable && (
                          <button
                            className="btn btn-danger-ghost"
                            onClick={() => api.del(`/accounts/transactions/${r.txId}`).then(onRefresh).catch((e) => onError(e.message))}
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: ALL TRANSACTIONS */}
      {tab === 'transactions' && (
        <div className="card">
          <div className="toolbar">
            <input
              placeholder="Search party, reference, remarks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select value={txTypeFilter} onChange={(e) => setTxTypeFilter(e.target.value)}>
              <option value="ALL">All Types</option>
              <option value="PAYMENT">Payments</option>
              <option value="BILL">Bills</option>
              <option value="ADJUSTMENT">Adjustments</option>
            </select>
            <DownloadCsvButton
              label="Download Transactions Excel"
              onClick={() =>
                downloadCsv(
                  `urbanease-account-transactions-${todayISO()}.xls`,
                  [
                    { label: 'Date', get: (r) => formatDate(r.tx_date) },
                    { label: 'Account Type', get: (r) => r.account_type },
                    { label: 'Party Name', get: (r) => r.account_name },
                    { label: 'Entry Type', get: (r) => r.tx_type },
                    { label: 'Reference No', get: (r) => r.reference_no || '' },
                    { label: 'Method', get: (r) => r.payment_method || '' },
                    { label: 'Amount (PKR)', get: (r) => Number(r.amount) },
                    { label: 'Remarks', get: (r) => r.remarks || '' },
                  ],
                  filteredTransactions
                )
              }
            />
          </div>
          <div className="table-wrap">
            <table className="erp-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Account</th>
                  <th>Party Name</th>
                  <th>Type</th>
                  <th>Ref No</th>
                  <th>Method</th>
                  <th className="num">Amount (PKR)</th>
                  <th>Remarks</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {txPag.pagedRows.map((t) => (
                  <tr key={t.id}>
                    <td>{formatDate(t.tx_date)}</td>
                    <td><StatusBadge status={t.account_type} /></td>
                    <td><strong>{t.account_name}</strong></td>
                    <td>{t.tx_type}</td>
                    <td>{t.reference_no || '—'}</td>
                    <td>{t.payment_method || 'Cash'}</td>
                    <td className="num"><strong>PKR {formatNum(t.amount)}</strong></td>
                    <td style={{ color: 'var(--text-muted)' }}>{t.remarks || '—'}</td>
                    <td className="num">
                      <button
                        className="btn btn-danger-ghost"
                        onClick={() => api.del(`/accounts/transactions/${t.id}`).then(onRefresh).catch((e) => onError(e.message))}
                      >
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
      )}
    </div>
  );
}
