const express = require('express');
const db = require('../../db/pool');
const { asyncHandler, badRequest, parsePositiveNumber } = require('../../utils/http');

const router = express.Router();

// --- DAILY EXPENSES ---
router.post('/expenses', asyncHandler(async (req, res) => {
  const {
    expense_date,
    category = 'General',
    description,
    paid_to = '',
    payment_method = 'Cash',
    amount,
    remarks = '',
  } = req.body || {};

  if (!expense_date) throw badRequest('Expense date is required');
  if (!String(description || '').trim()) throw badRequest('Description is required');
  const numAmount = parsePositiveNumber(amount, 'Amount');

  const { rows } = await db.query(
    `INSERT INTO daily_expenses (expense_date, category, description, paid_to, payment_method, amount, remarks)
     VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
    [
      expense_date,
      String(category || 'General').trim(),
      String(description).trim(),
      String(paid_to || '').trim(),
      String(payment_method || 'Cash').trim(),
      numAmount,
      String(remarks || '').trim(),
    ]
  );
  res.status(201).json(rows[0]);
}));

router.delete('/expenses/:id', asyncHandler(async (req, res) => {
  await db.query('DELETE FROM daily_expenses WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));

// --- EMPLOYEES ---
router.post('/employees', asyncHandler(async (req, res) => {
  const {
    name,
    department = 'Office & Staff',
    designation = '',
    contact = '',
    monthly_salary = 0,
    status = 'ACTIVE',
  } = req.body || {};

  if (!String(name || '').trim()) throw badRequest('Employee name is required');
  const salary = Math.max(0, Number(monthly_salary) || 0);
  const st = ['ACTIVE', 'INACTIVE'].includes(String(status).toUpperCase()) ? String(status).toUpperCase() : 'ACTIVE';

  const { rows } = await db.query(
    `INSERT INTO employees (name, department, designation, contact, monthly_salary, status)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [
      String(name).trim(),
      String(department || 'Office & Staff').trim(),
      String(designation || '').trim(),
      String(contact || '').trim(),
      salary,
      st,
    ]
  );
  res.status(201).json(rows[0]);
}));

router.put('/employees/:id', asyncHandler(async (req, res) => {
  const {
    name,
    department = 'Office & Staff',
    designation = '',
    contact = '',
    monthly_salary = 0,
    status = 'ACTIVE',
  } = req.body || {};

  if (!String(name || '').trim()) throw badRequest('Employee name is required');
  const salary = Math.max(0, Number(monthly_salary) || 0);
  const st = ['ACTIVE', 'INACTIVE'].includes(String(status).toUpperCase()) ? String(status).toUpperCase() : 'ACTIVE';

  const { rows } = await db.query(
    `UPDATE employees
     SET name = $1, department = $2, designation = $3, contact = $4, monthly_salary = $5, status = $6
     WHERE id = $7 RETURNING *`,
    [
      String(name).trim(),
      String(department || 'Office & Staff').trim(),
      String(designation || '').trim(),
      String(contact || '').trim(),
      salary,
      st,
      req.params.id,
    ]
  );
  if (!rows.length) return res.status(404).json({ error: 'Employee not found' });
  res.json(rows[0]);
}));

router.delete('/employees/:id', asyncHandler(async (req, res) => {
  await db.query('DELETE FROM employees WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));

// --- EMPLOYEE ADVANCES ---
router.post('/advances', asyncHandler(async (req, res) => {
  const {
    employee_id,
    advance_date,
    pay_month,
    amount,
    payment_method = 'Cash',
    remarks = '',
  } = req.body || {};

  if (!employee_id) throw badRequest('Employee is required');
  if (!advance_date) throw badRequest('Advance date is required');
  const month = String(pay_month || String(advance_date).slice(0, 7)).trim();
  const numAmount = parsePositiveNumber(amount, 'Advance amount');

  const { rows } = await db.query(
    `INSERT INTO employee_advances (employee_id, advance_date, pay_month, amount, payment_method, remarks)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [
      Number(employee_id),
      advance_date,
      month,
      numAmount,
      String(payment_method || 'Cash').trim(),
      String(remarks || '').trim(),
    ]
  );
  res.status(201).json(rows[0]);
}));

router.delete('/advances/:id', asyncHandler(async (req, res) => {
  await db.query('DELETE FROM employee_advances WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));

// --- SALARY PAYMENTS ---
router.post('/salaries', asyncHandler(async (req, res) => {
  const {
    employee_id,
    pay_month,
    pay_date,
    base_salary = 0,
    absent_days = 0,
    working_days = 30,
    advance_deducted,
    bonus = 0,
    deduction = 0,
    payment_method = 'Cash',
    remarks = '',
  } = req.body || {};

  if (!employee_id) throw badRequest('Employee is required');
  if (!pay_month) throw badRequest('Salary month is required');
  if (!pay_date) throw badRequest('Payment date is required');

  let advDed = advance_deducted !== undefined && advance_deducted !== null && advance_deducted !== ''
    ? Math.max(0, Number(advance_deducted) || 0)
    : null;
  if (advDed === null) {
    const advRes = await db.query(
      `SELECT COALESCE(SUM(amount), 0) AS total_adv FROM employee_advances WHERE employee_id = $1 AND pay_month = $2`,
      [Number(employee_id), String(pay_month).trim()]
    );
    advDed = Number(advRes.rows[0]?.total_adv || 0);
  }

  const base = Math.max(0, Number(base_salary) || 0);
  const absents = Math.max(0, Math.round(Number(absent_days) || 0));
  const wDays = Math.max(1, Math.round(Number(working_days) || 30));
  const absentDeduction = absents > 0 ? Math.round((base / wDays) * absents) : 0;
  const b = Math.max(0, Number(bonus) || 0);
  const otherDed = Math.max(0, Number(deduction) || 0);
  const totalDed = Number((absentDeduction + advDed + otherDed).toFixed(2));
  const net = Math.max(0, Number((base + b - totalDed).toFixed(2)));

  const { rows } = await db.query(
    `INSERT INTO salary_payments (employee_id, pay_month, pay_date, base_salary, absent_days, advance_deducted, bonus, deduction, net_paid, payment_method, remarks)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
    [
      Number(employee_id),
      String(pay_month).trim(),
      pay_date,
      base,
      absents,
      advDed,
      b,
      totalDed,
      net,
      String(payment_method || 'Cash').trim(),
      String(remarks || '').trim(),
    ]
  );
  res.status(201).json(rows[0]);
}));

router.delete('/salaries/:id', asyncHandler(async (req, res) => {
  await db.query('DELETE FROM salary_payments WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));

// --- CAPITAL & DRAWINGS ---
router.post('/capital', asyncHandler(async (req, res) => {
  const {
    entry_date,
    entry_type = 'CAPITAL_IN',
    partner_name = 'Owner',
    payment_method = 'Cash',
    amount,
    remarks = '',
  } = req.body || {};

  if (!entry_date) throw badRequest('Date is required');
  const type = String(entry_type).toUpperCase();
  if (!['CAPITAL_IN', 'DRAWINGS'].includes(type)) {
    throw badRequest('entry_type must be CAPITAL_IN or DRAWINGS');
  }
  const numAmount = parsePositiveNumber(amount, 'Amount');

  const { rows } = await db.query(
    `INSERT INTO capital_entries (entry_date, entry_type, partner_name, payment_method, amount, remarks)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [
      entry_date,
      type,
      String(partner_name || 'Owner').trim(),
      String(payment_method || 'Cash').trim(),
      numAmount,
      String(remarks || '').trim(),
    ]
  );
  res.status(201).json(rows[0]);
}));

router.delete('/capital/:id', asyncHandler(async (req, res) => {
  await db.query('DELETE FROM capital_entries WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));

module.exports = router;
