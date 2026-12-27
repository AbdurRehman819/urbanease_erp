const express = require('express');
const db = require('../../db/pool');
const { asyncHandler, badRequest, parsePositiveNumber } = require('../../utils/http');

const router = express.Router();

router.post('/', asyncHandler(async (req, res) => {
  const {
    account_type,
    name,
    contact = '',
    address = '',
    opening_balance = 0,
    notes = '',
  } = req.body || {};

  const type = String(account_type || '').trim().toUpperCase();
  if (!['CUSTOMER', 'VENDOR'].includes(type)) {
    throw badRequest('account_type must be CUSTOMER or VENDOR');
  }
  const cleanName = String(name || '').trim();
  if (!cleanName) throw badRequest('Account name is required');

  const opening = Number(opening_balance) || 0;

  const { rows } = await db.query(
    `INSERT INTO accounts (account_type, name, contact, address, opening_balance, notes)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (account_type, name) DO UPDATE SET
       contact = COALESCE(NULLIF(EXCLUDED.contact, ''), accounts.contact),
       address = COALESCE(NULLIF(EXCLUDED.address, ''), accounts.address),
       opening_balance = EXCLUDED.opening_balance,
       notes = EXCLUDED.notes
     RETURNING *`,
    [type, cleanName, String(contact || '').trim(), String(address || '').trim(), opening, String(notes || '').trim()]
  );

  res.status(201).json(rows[0]);
}));

router.put('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, contact = '', address = '', opening_balance = 0, notes = '' } = req.body || {};
  const cleanName = String(name || '').trim();
  if (!cleanName) throw badRequest('Account name is required');

  const { rows } = await db.query(
    `UPDATE accounts
     SET name = $1, contact = $2, address = $3, opening_balance = $4, notes = $5
     WHERE id = $6
     RETURNING *`,
    [cleanName, String(contact || '').trim(), String(address || '').trim(), Number(opening_balance) || 0, String(notes || '').trim(), id]
  );

  if (!rows.length) {
    const err = new Error('Account not found');
    err.status = 404;
    throw err;
  }

  res.json(rows[0]);
}));

router.delete('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  await db.query('DELETE FROM accounts WHERE id = $1', [id]);
  res.json({ ok: true });
}));

router.post('/transactions', asyncHandler(async (req, res) => {
  const {
    account_id,
    account_type,
    party_name,
    tx_date,
    tx_type,
    reference_no = '',
    payment_method = 'Cash',
    amount,
    remarks = '',
  } = req.body || {};

  if (!tx_date) throw badRequest('Transaction date is required');
  const cleanTxType = String(tx_type || '').trim().toUpperCase();
  if (!['BILL', 'PAYMENT', 'ADJUSTMENT'].includes(cleanTxType)) {
    throw badRequest('tx_type must be BILL, PAYMENT, or ADJUSTMENT');
  }
  const numAmount = parsePositiveNumber(amount, 'Amount');

  let resolvedAccountId = account_id ? Number(account_id) : null;

  if (!resolvedAccountId) {
    const cleanType = String(account_type || '').trim().toUpperCase();
    const cleanParty = String(party_name || '').trim();
    if (!['CUSTOMER', 'VENDOR'].includes(cleanType) || !cleanParty) {
      throw badRequest('Select an account or provide account_type and party_name');
    }
    const existing = await db.query(
      'SELECT id FROM accounts WHERE account_type = $1 AND LOWER(TRIM(name)) = LOWER(TRIM($2)) LIMIT 1',
      [cleanType, cleanParty]
    );
    if (existing.rows.length) {
      resolvedAccountId = existing.rows[0].id;
    } else {
      const created = await db.query(
        'INSERT INTO accounts (account_type, name) VALUES ($1, $2) RETURNING id',
        [cleanType, cleanParty]
      );
      resolvedAccountId = created.rows[0].id;
    }
  }

  const { rows } = await db.query(
    `INSERT INTO account_transactions (account_id, tx_date, tx_type, reference_no, payment_method, amount, remarks)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [
      resolvedAccountId,
      tx_date,
      cleanTxType,
      String(reference_no || '').trim(),
      String(payment_method || 'Cash').trim(),
      numAmount,
      String(remarks || '').trim(),
    ]
  );

  res.status(201).json(rows[0]);
}));

router.delete('/transactions/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  await db.query('DELETE FROM account_transactions WHERE id = $1', [id]);
  res.json({ ok: true });
}));

module.exports = router;
