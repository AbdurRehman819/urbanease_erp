import React, { useMemo, useState } from 'react';
import { api } from '../api/client';
import { PageHeader, StatCard, StatusBadge, formatDate, formatNum, todayISO } from '../components/UI';
import { DownloadCsvButton, PaginationBar, usePagination } from '../components/PaginationBar';
import { downloadCsv, openPrintableReport } from '../utils/exportCsv';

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
    summary: {
      expenses_today: 0,
      expenses_month: 0,
      expenses_total: 0,
      active_employees: 0,
      monthly_payroll_base: 0,
      salaries_paid_month: 0,
      salaries_paid_total: 0,
    },
  };
  const { expenses, employees, salaries, summary } = finance;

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

  const netSalaryPreview = Math.max(
    0,
    (Number(salForm.base_salary) || 0) +
      (Number(salForm.bonus) || 0) -
      absentDeductionPreview -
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
          Salaries &amp; Payroll ({salaries.length})
        </button>
        <button className={`tab-btn ${tab === 'employees' ? 'active' : ''}`} onClick={() => setTab('employees')}>
          Staff / Employees ({employees.length})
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
                <label>Advance / Other Deduction (PKR)</label>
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
                    <th className="num">Bonus</th>
                    <th className="num">Deduction</th>
                    <th className="num">Net Paid (PKR)</th>
                    <th>Method</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {salPag.pagedRows.length === 0 ? (
                    <tr>
                      <td colSpan={11} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 20 }}>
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
    </div>
  );
}
