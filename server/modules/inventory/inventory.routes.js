const express = require('express');
const db = require('../../db/pool');
const { asyncHandler, badRequest, parsePositiveNumber } = require('../../utils/http');

const router = express.Router();

router.post('/items', asyncHandler(async (req, res) => {
  const { name, category = 'General Store', unit = 'pcs', min_level = null, is_insole_packet = false } = req.body;
  if (!name || !String(name).trim()) throw badRequest('Item name is required');
  const minVal = min_level === '' || min_level === null || min_level === undefined ? null : Number(min_level);
  const { rows: maxSr } = await db.query('SELECT COALESCE(MAX(sr_no), 0) + 1 AS next_sr FROM inventory_items');
  const { rows } = await db.query(
    `INSERT INTO inventory_items (sr_no, name, category, unit, min_level, is_insole_packet)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [
      maxSr[0].next_sr,
      String(name).trim(),
      String(category || 'General Store').trim(),
      String(unit).trim() || 'pcs',
      minVal,
      Boolean(is_insole_packet),
    ]
  );
  res.status(201).json(rows[0]);
}));

router.patch('/items/:id', asyncHandler(async (req, res) => {
  const { name, category, unit, min_level } = req.body;
  const minVal = min_level === '' || min_level === null || min_level === undefined ? null : Number(min_level);
  const { rows } = await db.query(
    `UPDATE inventory_items
     SET name = COALESCE($1, name),
         category = COALESCE($2, category),
         unit = COALESCE($3, unit),
         min_level = $4
     WHERE id = $5 RETURNING *`,
    [
      name ? String(name).trim() : null,
      category ? String(category).trim() : null,
      unit ? String(unit).trim() : null,
      minVal,
      req.params.id,
    ]
  );
  if (!rows.length) return res.status(404).json({ error: 'Item not found' });
  res.json(rows[0]);
}));

router.post('/transactions', asyncHandler(async (req, res) => {
  const { tx_date, item_id, tx_type, qty, party_remarks = '' } = req.body;
  if (!tx_date) throw badRequest('Date is required');
  if (!item_id) throw badRequest('Item is required');
  if (tx_type !== 'IN' && tx_type !== 'OUT') throw badRequest('tx_type must be IN or OUT');
  const numQty = parsePositiveNumber(qty, 'Qty');

  const { rows } = await db.query(
    `INSERT INTO inventory_transactions (tx_date, item_id, tx_type, qty, party_remarks)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [tx_date, Number(item_id), tx_type, numQty, String(party_remarks || '').trim()]
  );
  res.status(201).json(rows[0]);
}));

router.delete('/transactions/:id', asyncHandler(async (req, res) => {
  const { rowCount } = await db.query('DELETE FROM inventory_transactions WHERE id = $1', [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: 'Transaction not found' });
  res.json({ deleted: true });
}));

router.post('/uppers', asyncHandler(async (req, res) => {
  const { receipt_date, article_code, color_name, size_code, qty_pairs, sizes_map, supplier_remarks = '' } = req.body;
  if (!receipt_date) throw badRequest('Receipt date is required');
  if (!article_code || !color_name) throw badRequest('Article and colour are required');

  const entries = sizes_map
    ? Object.entries(sizes_map).filter(([, q]) => Number(q) > 0)
    : [[size_code, qty_pairs]];

  if (!entries.length) throw badRequest('Enter at least one size quantity > 0');

  const inserted = [];
  for (const [s, q] of entries) {
    const qty = Math.round(parsePositiveNumber(q, `Size ${s} qty`));
    const { rows } = await db.query(
      `INSERT INTO upper_receipts (receipt_date, article_code, size_code, color_name, qty_pairs, supplier_remarks)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [receipt_date, String(article_code).trim(), String(s).trim(), String(color_name).trim(), qty, String(supplier_remarks || '').trim()]
    );
    inserted.push(rows[0]);
  }
  res.status(201).json(inserted);
}));

router.delete('/uppers/:id', asyncHandler(async (req, res) => {
  const { rowCount } = await db.query('DELETE FROM upper_receipts WHERE id = $1', [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: 'Upper receipt not found' });
  res.json({ deleted: true });
}));

module.exports = router;
