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
    refund_to_capital = false,
    refund_amount = 0,
    remarks = '',
  } = req.body || {};

  if (!tx_date) throw badRequest('Transaction date is required');
  const cleanTxType = String(tx_type || '').trim().toUpperCase();
  if (!['BILL', 'PAYMENT', 'ADJUSTMENT', 'RETURN'].includes(cleanTxType)) {
    throw badRequest('tx_type must be BILL, PAYMENT, ADJUSTMENT, or RETURN');
  }
  const numAmount = parsePositiveNumber(amount, 'Amount');

  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    let resolvedAccountId = account_id ? Number(account_id) : null;
    let resolvedPartyName = String(party_name || '').trim();

    if (!resolvedAccountId) {
      const cleanType = String(account_type || '').trim().toUpperCase();
      if (!['CUSTOMER', 'VENDOR'].includes(cleanType) || !resolvedPartyName) {
        throw badRequest('Select an account or provide account_type and party_name');
      }
      const existing = await client.query(
        'SELECT id, name FROM accounts WHERE account_type = $1 AND LOWER(TRIM(name)) = LOWER(TRIM($2)) LIMIT 1',
        [cleanType, resolvedPartyName]
      );
      if (existing.rows.length) {
        resolvedAccountId = existing.rows[0].id;
        resolvedPartyName = existing.rows[0].name;
      } else {
        const created = await client.query(
          'INSERT INTO accounts (account_type, name) VALUES ($1, $2) RETURNING id, name',
          [cleanType, resolvedPartyName]
        );
        resolvedAccountId = created.rows[0].id;
        resolvedPartyName = created.rows[0].name;
      }
    } else if (!resolvedPartyName) {
      const accRow = await client.query('SELECT name FROM accounts WHERE id = $1', [resolvedAccountId]);
      resolvedPartyName = accRow.rows[0]?.name || 'Vendor';
    }

    const { rows } = await client.query(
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

    if (cleanTxType === 'RETURN' && Boolean(refund_to_capital)) {
      const capRefund = Number(refund_amount) > 0 ? Number(refund_amount) : numAmount;
      await client.query(
        `INSERT INTO capital_entries (entry_date, entry_type, partner_name, payment_method, amount, remarks)
         VALUES ($1, 'CAPITAL_IN', $2, $3, $4, $5)`,
        [
          tx_date,
          'Capital Refund (Vendor Return)',
          String(payment_method || 'Cash').trim(),
          capRefund,
          `Return/Exchange refund from ${resolvedPartyName}${reference_no ? ` (${reference_no})` : ''}${remarks ? ` — ${remarks}` : ''}`,
        ]
      );
    }

    await client.query('COMMIT');
    res.status(201).json(rows[0]);
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

router.delete('/transactions/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  await db.query('DELETE FROM account_transactions WHERE id = $1', [id]);
  res.json({ ok: true });
}));

// --- SCRAP SALES (Empty Drums, Broken Cartons, Misc) ---
router.post('/scrap-sales', asyncHandler(async (req, res) => {
  const {
    sale_date,
    item_type,
    qty = 1,
    unit = 'pcs',
    buyer_name = 'Scrap Buyer',
    payment_method = 'Cash',
    received_status = 'PAID',
    amount,
    remarks = '',
  } = req.body || {};

  if (!sale_date) throw badRequest('Sale date is required');
  if (!String(item_type || '').trim()) throw badRequest('Scrap item description is required');
  const numAmount = parsePositiveNumber(amount, 'Amount');
  const cleanStatus = ['PAID', 'CREDIT'].includes(String(received_status).toUpperCase())
    ? String(received_status).toUpperCase()
    : 'PAID';
  const cleanBuyer = String(buyer_name || 'Scrap Buyer').trim();

  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query(
      `INSERT INTO scrap_sales (sale_date, item_type, qty, unit, buyer_name, payment_method, received_status, amount, remarks)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
      [
        sale_date,
        String(item_type).trim(),
        Math.max(0.01, Number(qty) || 1),
        String(unit || 'pcs').trim(),
        cleanBuyer,
        String(payment_method || 'Cash').trim(),
        cleanStatus,
        numAmount,
        String(remarks || '').trim(),
      ]
    );

    if (cleanStatus === 'CREDIT') {
      const existing = await client.query(
        `SELECT id FROM accounts WHERE account_type = 'CUSTOMER' AND LOWER(TRIM(name)) = LOWER(TRIM($1)) LIMIT 1`,
        [cleanBuyer]
      );
      let accId = existing.rows[0]?.id;
      if (!accId) {
        const created = await client.query(
          `INSERT INTO accounts (account_type, name, notes) VALUES ('CUSTOMER', $1, 'Scrap Buyer') RETURNING id`,
          [cleanBuyer]
        );
        accId = created.rows[0].id;
      }
      await client.query(
        `INSERT INTO account_transactions (account_id, tx_date, tx_type, reference_no, payment_method, amount, remarks)
         VALUES ($1, $2, 'BILL', $3, $4, $5, $6)`,
        [
          accId,
          sale_date,
          `SCRAP-${rows[0].id}`,
          String(payment_method || 'Cash').trim(),
          numAmount,
          `Scrap Sale: ${String(item_type).trim()} (${qty} ${unit})`,
        ]
      );
    }

    await client.query('COMMIT');
    res.status(201).json(rows[0]);
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

router.delete('/scrap-sales/:id', asyncHandler(async (req, res) => {
  await db.query('DELETE FROM scrap_sales WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));

module.exports = router;
