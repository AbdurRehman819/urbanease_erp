import React, { useMemo, useState } from 'react';
import { api } from '../api/client';
import { PageHeader, StatCard, StatusBadge, formatDate, formatNum, todayISO } from '../components/UI';
import { DownloadCsvButton, PaginationBar, usePagination } from '../components/PaginationBar';
import { downloadCsv, openPrintableReport, openPrintableBalanceSheet } from '../utils/exportCsv';

const EXPENSE_CATEGORIES = [
  'Electricity & Generator',
  'Fuel & Transport',
  'Tea & Refreshment',
  'Machine Maintenance',
  'Stitching / Job Work',
  'Office & Misc',
  'General',
];

const PAYMENT_METHODS = ['Cash', 'Bank Transfer', 'Cheque', 'Online / Wallet'];

export default function ModuleFinance({ data, onRefresh, onError, initialTab = 'expenses' }) {
  const [tab, setTab] = useState(initialTab);
  const [saving, setSaving] = useState(false);

  const finance = data.finance || {
    expenses: [],
    employees: [],
    salaries: [],
    advances: [],
    capital: [],
    balance_sheet: null,
    summary: {
      expenses_today: 0,
      expenses_month: 0,
      expenses_total: 0,
      active_employees: 0,
      monthly_payroll_base: 0,
      salaries_paid_month: 0,
      salaries_paid_total: 0,
      advances_month: 0,
      advances_total: 0,
      capital_invested: 0,
      capital_drawings: 0,
      net_capital: 0,
    },
  };
  const { expenses, employees, salaries, advances = [], capital = [], balance_sheet: balanceSheet, summary } = finance;

  // Expense form & filters
  const [expForm, setExpForm] = useState({
    expense_date: todayISO(),
    category: 'General',
    description: '',
    paid_to: '',
    payment_method: 'Cash',
    amount: '',
    remarks: '',
  });
  const [expSearch, setExpSearch] = useState('');
  const [expCat, setExpCat] = useState('ALL');
  const [expFrom, setExpFrom] = useState('');
  const [expTo, setExpTo] = useState('');

  // Employee form
  const [empForm, setEmpForm] = useState({
    name: '',
    department: 'Office & Staff',
    designation: '',
    contact: '',
    monthly_salary: '',
  });

  // Salary payment form & filters
  const currentMonth = todayISO().slice(0, 7);
  const [salForm, setSalForm] = useState({
    employee_id: '',
    pay_month: currentMonth,
    pay_date: todayISO(),
    base_salary: '',
    working_days: '30',
    absent_days: '0',
    bonus: '0',
    deduction: '0',
    payment_method: 'Cash',
    remarks: '',
  });
  const [salMonthFilter, setSalMonthFilter] = useState('ALL');
  const [salSearch, setSalSearch] = useState('');

  // Employee Advance form
  const [advForm, setAdvForm] = useState({
    employee_id: '',
    advance_date: todayISO(),
    pay_month: currentMonth,
    amount: '',
    payment_method: 'Cash',
    remarks: '',
  });

  // Capital / Drawings form
  const [capForm, setCapForm] = useState({
    entry_date: todayISO(),
    entry_type: 'CAPITAL_IN',
    partner_name: 'Owner',
    payment_method: 'Cash',
    amount: '',
    remarks: '',
  });

  const filteredExpenses = useMemo(() => {
    const q = expSearch.trim().toLowerCase();
    return expenses.filter((e) => {
      if (expCat !== 'ALL' && e.category !== expCat) return false;
      const d = formatDate(e.expense_date);
      if (expFrom && d < expFrom) return false;
      if (expTo && d > expTo) return false;
      if (
        q &&
        !`${e.description} ${e.category} ${e.paid_to || ''} ${e.remarks || ''}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [expenses, expCat, expFrom, expTo, expSearch]);

  const filteredSalaries = useMemo(() => {
    const q = salSearch.trim().toLowerCase();
    return salaries.filter((s) => {
      if (salMonthFilter !== 'ALL' && s.pay_month !== salMonthFilter) return false;
      if (q && !`${s.employee_name} ${s.department || ''} ${s.remarks || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [salaries, salMonthFilter, salSearch]);

  const salaryMonths = useMemo(
    () => Array.from(new Set(salaries.map((s) => s.pay_month).filter(Boolean))).sort().reverse(),
    [salaries]
  );

  const expPag = usePagination(filteredExpenses, 25);
  const salPag = usePagination(filteredSalaries, 25);

  const absentDeductionPreview = useMemo(() => {
    const base = Number(salForm.base_salary) || 0;
    const absents = Math.max(0, Number(salForm.absent_days) || 0);
    const wDays = Math.max(1, Number(salForm.working_days) || 30);
    return absents > 0 ? Math.round((base / wDays) * absents) : 0;
  }, [salForm.base_salary, salForm.absent_days, salForm.working_days]);

  const advanceDeductionPreview = useMemo(() => {
    if (!salForm.employee_id || !salForm.pay_month) return 0;
    return advances
      .filter((a) => String(a.employee_id) === String(salForm.employee_id) && String(a.pay_month) === String(salForm.pay_month))
      .reduce((s, a) => s + Number(a.amount || 0), 0);
  }, [advances, salForm.employee_id, salForm.pay_month]);

  const netSalaryPreview = Math.max(
    0,
    (Number(salForm.base_salary) || 0) +
      (Number(salForm.bonus) || 0) -
      absentDeductionPreview -
      advanceDeductionPreview -
      (Number(salForm.deduction) || 0)
  );

  async function handleAddExpense(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/finance/expenses', {
        ...expForm,
        amount: Number(expForm.amount),
      });
      setExpForm((f) => ({ ...f, description: '', paid_to: '', amount: '', remarks: '' }));
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleAddEmployee(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/finance/employees', {
        ...empForm,
        monthly_salary: Number(empForm.monthly_salary || 0),
      });
      setEmpForm({ name: '', department: 'Office & Staff', designation: '', contact: '', monthly_salary: '' });
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function handleSelectEmployeeForSalary(empId) {
    const emp = employees.find((x) => String(x.id) === String(empId));
    setSalForm((f) => ({
      ...f,
      employee_id: empId,
      base_salary: emp ? String(emp.monthly_salary || 0) : '',
    }));
  }

  async function handlePaySalary(e) {
    e.preventDefault();
    if (!salForm.employee_id) return onError('Select an employee');
    setSaving(true);
    try {
      await api.post('/finance/salaries', {
        ...salForm,
        employee_id: Number(salForm.employee_id),
        base_salary: Number(salForm.base_salary || 0),
        absent_days: Number(salForm.absent_days || 0),
        working_days: Number(salForm.working_days || 30),
        advance_deducted: advanceDeductionPreview,
        bonus: Number(salForm.bonus || 0),
        deduction: Number(salForm.deduction || 0),
      });
      setSalForm((f) => ({ ...f, absent_days: '0', bonus: '0', deduction: '0', remarks: '' }));
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleAddAdvance(e) {
    e.preventDefault();
    if (!advForm.employee_id) return onError('Select an employee');
    setSaving(true);
    try {
      await api.post('/finance/advances', {
        ...advForm,
        employee_id: Number(advForm.employee_id),
        amount: Number(advForm.amount),
      });
      setAdvForm((f) => ({ ...f, amount: '', remarks: '' }));
      await onRefresh();
    } catch (err) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleAddCapital(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/finance/capital', {
        ...capForm,
        amount: Number(capForm.amount),
      });
      setCapForm((f) => ({ ...f, amount: '', remarks: '' }));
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
        title="Module 5: Daily Expenses & Salaries"
        subtitle="Record daily factory expenses, manage staff & worker payroll, and export financial logs"
      />

      <div className="kpi-grid">
        <StatCard
          label="Today's Expenses"
          value={`PKR ${formatNum(summary.expenses_today)}`}
          sub={`This month: PKR ${formatNum(summary.expenses_month)}`}
          highlight
        />
        <StatCard
          label="Total Recorded Expenses"
          value={`PKR ${formatNum(summary.expenses_total)}`}
          sub={`${expenses.length} entries`}
        />
        <StatCard
          label="Salaries Paid (This Month)"
          value={`PKR ${formatNum(summary.salaries_paid_month)}`}
          sub={`Total paid: PKR ${formatNum(summary.salaries_paid_total)}`}
        />
        <StatCard
          label="Active Staff / Payroll Base"
          value={`${formatNum(summary.active_employees)} staff`}
          sub={`Monthly base: PKR ${formatNum(summary.monthly_payroll_base)}`}
        />
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'expenses' ? 'active' : ''}`} onClick={() => setTab('expenses')}>
          Daily Expenses ({expenses.length})
        </button>
        <button className={`tab-btn ${tab === 'salaries' ? 'active' : ''}`} onClick={() => setTab('salaries')}>
          Salaries &amp; Advances ({salaries.length})
        </button>
        <button className={`tab-btn ${tab === 'employees' ? 'active' : ''}`} onClick={() => setTab('employees')}>
          Staff / Employees ({employees.length})
        </button>
        <button className={`tab-btn ${tab === 'capital' ? 'active' : ''}`} onClick={() => setTab('capital')}>
          Capital &amp; Drawings ({capital.length})
        </button>
        <button className={`tab-btn ${tab === 'balance_sheet' ? 'active' : ''}`} onClick={() => setTab('balance_sheet')}>
          Balance Sheet
        </button>
      </div>

      {/* TAB 1: DAILY EXPENSES */}
      {tab === 'expenses' && (
        <>
          <div className="card">
            <div className="card-title">Add Daily Expense</div>
            <form onSubmit={handleAddExpense} className="form-grid">
              <div className="field">
                <label>Date *</label>
                <input
                  type="date"
                  required
                  value={expForm.expense_date}
                  onChange={(e) => setExpForm({ ...expForm, expense_date: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Category *</label>
                <select value={expForm.category} onChange={(e) => setExpForm({ ...expForm, category: e.target.value })}>
                  {EXPENSE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Description *</label>
                <input
                  required
                  placeholder="What was spent on"
                  value={expForm.description}
                  onChange={(e) => setExpForm({ ...expForm, description: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Amount (PKR) *</label>
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  required
                  placeholder="0.00"
                  value={expForm.amount}
                  onChange={(e) => setExpForm({ ...expForm, amount: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Paid To (opt.)</label>
                <input
                  placeholder="Person or vendor"
                  value={expForm.paid_to}
                  onChange={(e) => setExpForm({ ...expForm, paid_to: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Payment Method</label>
                <select
                  value={expForm.payment_method}
                  onChange={(e) => setExpForm({ ...expForm, payment_method: e.target.value })}
                >
                  {PAYMENT_METHODS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Remarks (opt.)</label>
                <input
                  placeholder="Optional remarks"
                  value={expForm.remarks}
                  onChange={(e) => setExpForm({ ...expForm, remarks: e.target.value })}
                />
              </div>
              <div className="field" style={{ alignSelf: 'end' }}>
                <button className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Expense'}
                </button>
              </div>
            </form>
          </div>

          <div className="card">
            <div className="toolbar">
              <input
                placeholder="Search description, category, paid to..."
                value={expSearch}
                onChange={(e) => setExpSearch(e.target.value)}
              />
              <select value={expCat} onChange={(e) => setExpCat(e.target.value)}>
                <option value="ALL">All Categories</option>
                {EXPENSE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <input type="date" value={expFrom} onChange={(e) => setExpFrom(e.target.value)} />
              <input type="date" value={expTo} onChange={(e) => setExpTo(e.target.value)} />
              <DownloadCsvButton
                label="Download Expenses Excel"
                onClick={() =>
                  downloadCsv(
                    `urbanease-daily-expenses-${todayISO()}.xls`,
                    [
                      { label: 'Date', get: (r) => formatDate(r.expense_date) },
                      { label: 'Category', get: (r) => r.category },
                      { label: 'Description', get: (r) => r.description },
                      { label: 'Paid To', get: (r) => r.paid_to || '' },
                      { label: 'Method', get: (r) => r.payment_method || 'Cash' },
                      { label: 'Amount (PKR)', get: (r) => Number(r.amount) },
                      { label: 'Remarks', get: (r) => r.remarks || '' },
                    ],
                    filteredExpenses
                  )
                }
              />
              <button
                className="btn btn-secondary"
                onClick={() =>
                  openPrintableReport({
                    title: 'DAILY FACTORY EXPENSES REPORT',
                    factoryName: data.settings?.factory_name || 'Urbanease Footwear',
                    kpis: [
                      { label: 'Entries', value: formatNum(filteredExpenses.length) },
                      {
                        label: 'Total Filtered',
                        value: `PKR ${formatNum(filteredExpenses.reduce((s, r) => s + Number(r.amount || 0), 0))}`,
                      },
                    ],
                    columns: [
                      { label: 'Date', get: (r) => formatDate(r.expense_date) },
                      { label: 'Category', get: (r) => r.category },
                      { label: 'Description', get: (r) => r.description },
                      { label: 'Paid To', get: (r) => r.paid_to || '' },
                      { label: 'Method', get: (r) => r.payment_method || 'Cash' },
                      { label: 'Amount (PKR)', get: (r) => Number(r.amount) },
                    ],
                    rows: filteredExpenses,
                  })
                }
              >
                Print / PDF
              </button>
            </div>
            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Category</th>
                    <th>Description</th>
                    <th>Paid To</th>
                    <th>Method</th>
                    <th className="num">Amount (PKR)</th>
                    <th>Remarks</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {expPag.pagedRows.length === 0 ? (
                    <tr>
                      <td colSpan={8} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 20 }}>
                        No daily expenses recorded yet.
                      </td>
                    </tr>
                  ) : (
                    expPag.pagedRows.map((r) => (
                      <tr key={r.id}>
                        <td>{formatDate(r.expense_date)}</td>
                        <td><StatusBadge status={r.category} /></td>
                        <td><strong>{r.description}</strong></td>
                        <td>{r.paid_to || '—'}</td>
                        <td>{r.payment_method || 'Cash'}</td>
                        <td className="num"><strong>PKR {formatNum(r.amount)}</strong></td>
                        <td style={{ color: 'var(--text-muted)' }}>{r.remarks || '—'}</td>
                        <td className="num">
                          <button
                            className="btn btn-danger-ghost"
                            onClick={() => api.del(`/finance/expenses/${r.id}`).then(onRefresh).catch((e) => onError(e.message))}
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
            <PaginationBar pagination={expPag} />
          </div>
        </>
      )}

      {/* TAB 2: SALARIES */}
      {tab === 'salaries' && (
        <>
          <div className="card">
            <div className="card-title">
              <span>Pay Employee Salary</span>
              <span className="badge ok">
                {Number(salForm.absent_days) > 0
                  ? `Absent (${salForm.absent_days}d): -PKR ${formatNum(absentDeductionPreview)} · Net Payable: PKR ${formatNum(netSalaryPreview)}`
                  : `Net Payable: PKR ${formatNum(netSalaryPreview)}`}
              </span>
            </div>
            <form onSubmit={handlePaySalary} className="form-grid">
              <div className="field">
                <label>Employee *</label>
                <select
                  required
                  value={salForm.employee_id}
                  onChange={(e) => handleSelectEmployeeForSalary(e.target.value)}
                >
                  <option value="">Select employee...</option>
                  {employees
                    .filter((emp) => emp.status === 'ACTIVE')
                    .map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name}{emp.designation ? ` (${emp.designation})` : ''} — Base PKR {formatNum(emp.monthly_salary)}
                      </option>
                    ))}
                </select>
              </div>
              <div className="field">
                <label>Salary Month *</label>
                <input
                  type="month"
                  required
                  value={salForm.pay_month}
                  onChange={(e) => setSalForm({ ...salForm, pay_month: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Payment Date *</label>
                <input
                  type="date"
                  required
                  value={salForm.pay_date}
                  onChange={(e) => setSalForm({ ...salForm, pay_date: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Base Salary (PKR)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  value={salForm.base_salary}
                  onChange={(e) => setSalForm({ ...salForm, base_salary: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Absents (Days)</label>
                <input
                  type="number"
                  min="0"
                  max="31"
                  value={salForm.absent_days}
                  onChange={(e) => setSalForm({ ...salForm, absent_days: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Month Days (Divisor)</label>
                <input
                  type="number"
                  min="1"
                  max="31"
                  value={salForm.working_days}
                  onChange={(e) => setSalForm({ ...salForm, working_days: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Bonus / Overtime (PKR)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={salForm.bonus}
                  onChange={(e) => setSalForm({ ...salForm, bonus: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Month Advances (Auto-Deducted)</label>
                <input
                  type="text"
                  readOnly
                  value={`PKR ${formatNum(advanceDeductionPreview)}`}
                  style={{ opacity: 0.85, fontWeight: 600 }}
                />
              </div>
              <div className="field">
                <label>Other Deduction (PKR)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={salForm.deduction}
                  onChange={(e) => setSalForm({ ...salForm, deduction: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Payment Method</label>
                <select
                  value={salForm.payment_method}
                  onChange={(e) => setSalForm({ ...salForm, payment_method: e.target.value })}
                >
                  {PAYMENT_METHODS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Remarks (opt.)</label>
                <input
                  placeholder="Optional remarks"
                  value={salForm.remarks}
                  onChange={(e) => setSalForm({ ...salForm, remarks: e.target.value })}
                />
              </div>
              <div className="field" style={{ alignSelf: 'end' }}>
                <button className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : 'Record Salary Payment'}
                </button>
              </div>
            </form>
          </div>

          <div className="card">
            <div className="toolbar">
              <input
                placeholder="Search employee or department..."
                value={salSearch}
                onChange={(e) => setSalSearch(e.target.value)}
              />
              <select value={salMonthFilter} onChange={(e) => setSalMonthFilter(e.target.value)}>
                <option value="ALL">All Months</option>
                {salaryMonths.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <DownloadCsvButton
                label="Download Salaries Excel"
                onClick={() =>
                  downloadCsv(
                    `urbanease-salaries-${todayISO()}.xls`,
                    [
                      { label: 'Month', get: (r) => r.pay_month },
                      { label: 'Pay Date', get: (r) => formatDate(r.pay_date) },
                      { label: 'Employee', get: (r) => r.employee_name },
                      { label: 'Designation', get: (r) => r.designation || r.department || '' },
                      { label: 'Base (PKR)', get: (r) => Number(r.base_salary) },
                      { label: 'Absents (Days)', get: (r) => Number(r.absent_days || 0) },
                      { label: 'Bonus (PKR)', get: (r) => Number(r.bonus) },
                      { label: 'Total Deduction (PKR)', get: (r) => Number(r.deduction) },
                      { label: 'Net Paid (PKR)', get: (r) => Number(r.net_paid) },
                      { label: 'Method', get: (r) => r.payment_method || 'Cash' },
                    ],
                    filteredSalaries
                  )
                }
              />
              <button
                className="btn btn-secondary"
                onClick={() =>
                  openPrintableReport({
                    title: 'STAFF SALARIES & PAYROLL REPORT',
                    factoryName: data.settings?.factory_name || 'Urbanease Footwear',
                    kpis: [
                      { label: 'Payments', value: formatNum(filteredSalaries.length) },
                      {
                        label: 'Total Net Paid',
                        value: `PKR ${formatNum(filteredSalaries.reduce((s, r) => s + Number(r.net_paid || 0), 0))}`,
                      },
                    ],
                    columns: [
                      { label: 'Month', get: (r) => r.pay_month },
                      { label: 'Pay Date', get: (r) => formatDate(r.pay_date) },
                      { label: 'Employee', get: (r) => r.employee_name },
                      { label: 'Designation', get: (r) => r.designation || r.department || '' },
                      { label: 'Base', get: (r) => Number(r.base_salary) },
                      { label: 'Absents', get: (r) => Number(r.absent_days || 0) },
                      { label: 'Bonus', get: (r) => Number(r.bonus) },
                      { label: 'Deduction', get: (r) => Number(r.deduction) },
                      { label: 'Net Paid', get: (r) => Number(r.net_paid) },
                    ],
                    rows: filteredSalaries,
                  })
                }
              >
                Print / PDF
              </button>
            </div>
            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Pay Date</th>
                    <th>Employee</th>
                    <th>Designation</th>
                    <th className="num">Base</th>
                    <th className="num">Absents</th>
                    <th className="num">Advance</th>
                    <th className="num">Bonus</th>
                    <th className="num">Total Ded.</th>
                    <th className="num">Net Paid (PKR)</th>
                    <th>Method</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {salPag.pagedRows.length === 0 ? (
                    <tr>
                      <td colSpan={12} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 20 }}>
                        No salary payments recorded yet. Add employees in the Staff tab first.
                      </td>
                    </tr>
                  ) : (
                    salPag.pagedRows.map((s) => (
                      <tr key={s.id}>
                        <td><strong>{s.pay_month}</strong></td>
                        <td>{formatDate(s.pay_date)}</td>
                        <td><strong>{s.employee_name}</strong></td>
                        <td>{s.designation || s.department || '—'}</td>
                        <td className="num">{formatNum(s.base_salary)}</td>
                        <td className="num">{formatNum(s.absent_days || 0)} d</td>
                        <td className="num">{formatNum(s.advance_deducted || 0)}</td>
                        <td className="num">{formatNum(s.bonus)}</td>
                        <td className="num">{formatNum(s.deduction)}</td>
                        <td className="num"><strong>PKR {formatNum(s.net_paid)}</strong></td>
                        <td>{s.payment_method || 'Cash'}</td>
                        <td className="num">
                          <button
                            className="btn btn-danger-ghost"
                            onClick={() => api.del(`/finance/salaries/${s.id}`).then(onRefresh).catch((e) => onError(e.message))}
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
            <PaginationBar pagination={salPag} />
          </div>

          {/* EMPLOYEE ADVANCES DURING MONTH */}
          <div className="card">
            <div className="card-title">
              <span>Record Employee Advance (Auto-deducted from Month Salary)</span>
              <span className="badge info">Total Advances: PKR {formatNum(summary.advances_total || 0)}</span>
            </div>
            <form onSubmit={handleAddAdvance} className="form-grid" style={{ marginBottom: 14 }}>
              <div className="field">
                <label>Employee *</label>
                <select
                  required
                  value={advForm.employee_id}
                  onChange={(e) => setAdvForm({ ...advForm, employee_id: e.target.value })}
                >
                  <option value="">Select employee...</option>
                  {employees
                    .filter((emp) => emp.status === 'ACTIVE')
                    .map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name}{emp.designation ? ` (${emp.designation})` : ''}
                      </option>
                    ))}
                </select>
              </div>
              <div className="field">
                <label>Advance Date *</label>
                <input
                  type="date"
                  required
                  value={advForm.advance_date}
                  onChange={(e) => setAdvForm({ ...advForm, advance_date: e.target.value, pay_month: e.target.value.slice(0, 7) })}
                />
              </div>
              <div className="field">
                <label>Deduct in Month *</label>
                <input
                  type="month"
                  required
                  value={advForm.pay_month}
                  onChange={(e) => setAdvForm({ ...advForm, pay_month: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Amount (PKR) *</label>
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  required
                  placeholder="0"
                  value={advForm.amount}
                  onChange={(e) => setAdvForm({ ...advForm, amount: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Method</label>
                <select value={advForm.payment_method} onChange={(e) => setAdvForm({ ...advForm, payment_method: e.target.value })}>
                  {PAYMENT_METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div className="field">
                <label>Remarks (opt.)</label>
                <input
                  placeholder="Optional note"
                  value={advForm.remarks}
                  onChange={(e) => setAdvForm({ ...advForm, remarks: e.target.value })}
                />
              </div>
              <div className="field" style={{ alignSelf: 'end' }}>
                <button className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Advance'}
                </button>
              </div>
            </form>

            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Salary Month</th>
                    <th>Employee</th>
                    <th>Method</th>
                    <th className="num">Amount (PKR)</th>
                    <th>Remarks</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {advances.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 16 }}>
                        No employee advances recorded yet.
                      </td>
                    </tr>
                  ) : (
                    advances.map((a) => (
                      <tr key={a.id}>
                        <td>{formatDate(a.advance_date)}</td>
                        <td><strong>{a.pay_month}</strong></td>
                        <td><strong>{a.employee_name}</strong></td>
                        <td>{a.payment_method || 'Cash'}</td>
                        <td className="num"><strong>PKR {formatNum(a.amount)}</strong></td>
                        <td style={{ color: 'var(--text-muted)' }}>{a.remarks || '—'}</td>
                        <td className="num">
                          <button
                            className="btn btn-danger-ghost"
                            onClick={() => api.del(`/finance/advances/${a.id}`).then(onRefresh).catch((e) => onError(e.message))}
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

      {/* TAB 3: EMPLOYEES ROSTER */}
      {tab === 'employees' && (
        <>
          <div className="card">
            <div className="card-title">Add Staff / Factory Worker</div>
            <form onSubmit={handleAddEmployee} className="form-grid">
              <div className="field">
                <label>Employee Name *</label>
                <input
                  required
                  placeholder="Full name"
                  value={empForm.name}
                  onChange={(e) => setEmpForm({ ...empForm, name: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Designation / Role *</label>
                <input
                  required
                  placeholder="e.g. Manager, Accountant, Loader, Office Boy"
                  value={empForm.designation}
                  onChange={(e) => setEmpForm({ ...empForm, designation: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Section / Department (opt.)</label>
                <input
                  list="staff-dept-list"
                  placeholder="e.g. Office & Staff, Accounts, Store"
                  value={empForm.department}
                  onChange={(e) => setEmpForm({ ...empForm, department: e.target.value })}
                />
                <datalist id="staff-dept-list">
                  <option value="Management" />
                  <option value="Accounts" />
                  <option value="Store & Dispatch" />
                  <option value="Office & Staff" />
                </datalist>
              </div>
              <div className="field">
                <label>Contact No</label>
                <input
                  placeholder="Phone number"
                  value={empForm.contact}
                  onChange={(e) => setEmpForm({ ...empForm, contact: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Monthly Salary (PKR)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  placeholder="0"
                  value={empForm.monthly_salary}
                  onChange={(e) => setEmpForm({ ...empForm, monthly_salary: e.target.value })}
                />
              </div>
              <div className="field" style={{ alignSelf: 'end' }}>
                <button className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : 'Add Employee'}
                </button>
              </div>
            </form>
          </div>

          <div className="card">
            <div className="card-title">Staff &amp; Worker Directory</div>
            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Role</th>
                    <th>Contact</th>
                    <th className="num">Monthly Salary (PKR)</th>
                    <th>Status</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {employees.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 20 }}>
                        No employees added yet.
                      </td>
                    </tr>
                  ) : (
                    employees.map((emp) => (
                      <tr key={emp.id}>
                        <td><strong>{emp.name}</strong></td>
                        <td>{emp.department}</td>
                        <td>{emp.designation || '—'}</td>
                        <td>{emp.contact || '—'}</td>
                        <td className="num"><strong>PKR {formatNum(emp.monthly_salary)}</strong></td>
                        <td><StatusBadge status={emp.status === 'ACTIVE' ? 'OK' : 'LOW'} /></td>
                        <td className="num">
                          <button
                            className="btn btn-danger-ghost"
                            onClick={() => api.del(`/finance/employees/${emp.id}`).then(onRefresh).catch((e) => onError(e.message))}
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

      {/* TAB 4: CAPITAL & DRAWINGS (Owner Entry) */}
      {tab === 'capital' && (
        <div className="card">
            <div className="card-title">
              <span>Record Owner Capital / Drawings</span>
              <span className="badge ok">Net Capital: PKR {formatNum(summary.net_capital || 0)}</span>
            </div>
            <form onSubmit={handleAddCapital} className="form-grid" style={{ marginBottom: 14 }}>
              <div className="field">
                <label>Date *</label>
                <input type="date" required value={capForm.entry_date} onChange={(e) => setCapForm({ ...capForm, entry_date: e.target.value })} />
              </div>
              <div className="field">
                <label>Entry Type *</label>
                <select value={capForm.entry_type} onChange={(e) => setCapForm({ ...capForm, entry_type: e.target.value })}>
                  <option value="CAPITAL_IN">Capital Invested (+)</option>
                  <option value="DRAWINGS">Owner Drawings (-)</option>
                </select>
              </div>
              <div className="field">
                <label>Partner / Owner Name</label>
                <input required value={capForm.partner_name} onChange={(e) => setCapForm({ ...capForm, partner_name: e.target.value })} />
              </div>
              <div className="field">
                <label>Payment Method</label>
                <select value={capForm.payment_method} onChange={(e) => setCapForm({ ...capForm, payment_method: e.target.value })}>
                  {PAYMENT_METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div className="field">
                <label>Amount (PKR) *</label>
                <input type="number" min="1" step="0.01" required placeholder="0" value={capForm.amount} onChange={(e) => setCapForm({ ...capForm, amount: e.target.value })} />
              </div>
              <div className="field">
                <label>Remarks (opt.)</label>
                <input placeholder="Optional note" value={capForm.remarks} onChange={(e) => setCapForm({ ...capForm, remarks: e.target.value })} />
              </div>
              <div className="field" style={{ alignSelf: 'end' }}>
                <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Capital Entry'}</button>
              </div>
            </form>

            <div className="table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Partner / Owner</th>
                    <th>Method</th>
                    <th className="num">Amount (PKR)</th>
                    <th>Remarks</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {capital.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 16 }}>
                        No capital or drawings entries recorded yet.
                      </td>
                    </tr>
                  ) : (
                    capital.map((c) => (
                      <tr key={c.id}>
                        <td>{formatDate(c.entry_date)}</td>
                        <td><StatusBadge status={c.entry_type === 'CAPITAL_IN' ? 'OK' : 'LOW'} /></td>
                        <td><strong>{c.partner_name}</strong></td>
                        <td>{c.payment_method || 'Cash'}</td>
                        <td className="num"><strong>{c.entry_type === 'DRAWINGS' ? '- ' : ''}PKR {formatNum(c.amount)}</strong></td>
                        <td style={{ color: 'var(--text-muted)' }}>{c.remarks || '—'}</td>
                        <td className="num">
                          <button
                            className="btn btn-danger-ghost"
                            onClick={() => api.del(`/finance/capital/${c.id}`).then(onRefresh).catch((e) => onError(e.message))}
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
      )}

      {/* TAB 5: BALANCE SHEET */}
      {tab === 'balance_sheet' && balanceSheet && (
        <div className="grid-2" style={{ marginBottom: 16 }}>
          <div className="card" style={{ marginTop: 0 }}>
            <div className="card-title">
              <span>Balance Sheet — Assets (As of {balanceSheet.as_of})</span>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => openPrintableBalanceSheet(balanceSheet, data.settings?.factory_name || 'Urbanease Footwear')}
              >
                Print / PDF Balance Sheet
              </button>
            </div>
            <table className="erp-table">
              <tbody>
                <tr><td>Cash &amp; Bank (Net Cash Flow)</td><td className="num"><strong>PKR {formatNum(balanceSheet.assets.cash_and_bank)}</strong></td></tr>
                <tr><td>Accounts Receivable (Customers)</td><td className="num"><strong>PKR {formatNum(balanceSheet.assets.accounts_receivable)}</strong></td></tr>
                <tr><td>Fixed Assets (Cost)</td><td className="num"><strong>PKR {formatNum(balanceSheet.assets.fixed_assets_value)}</strong></td></tr>
                <tr style={{ background: 'var(--surface-alt)' }}>
                  <td><strong>TOTAL ASSETS</strong></td>
                  <td className="num"><strong style={{ color: 'var(--brand)' }}>PKR {formatNum(balanceSheet.assets.total_assets)}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="card" style={{ marginTop: 0 }}>
            <div className="card-title">Balance Sheet — Liabilities &amp; Owner&apos;s Equity</div>
            <table className="erp-table">
              <tbody>
                <tr><td>Accounts Payable (Vendors)</td><td className="num"><strong>PKR {formatNum(balanceSheet.liabilities_and_equity.accounts_payable)}</strong></td></tr>
                <tr><td>Capital Invested</td><td className="num">PKR {formatNum(balanceSheet.liabilities_and_equity.capital_invested)}</td></tr>
                <tr><td>Less: Partner Drawings</td><td className="num">- PKR {formatNum(balanceSheet.liabilities_and_equity.drawings)}</td></tr>
                <tr><td>Net Capital</td><td className="num"><strong>PKR {formatNum(balanceSheet.liabilities_and_equity.net_capital)}</strong></td></tr>
                <tr><td>Retained Earnings (Net Profit)</td><td className="num"><strong>PKR {formatNum(balanceSheet.liabilities_and_equity.retained_earnings)}</strong></td></tr>
                <tr style={{ background: 'var(--surface-alt)' }}>
                  <td><strong>TOTAL LIABILITIES &amp; EQUITY</strong></td>
                  <td className="num"><strong style={{ color: 'var(--brand)' }}>PKR {formatNum(balanceSheet.liabilities_and_equity.total_liabilities_and_equity)}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
