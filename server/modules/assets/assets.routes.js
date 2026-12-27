const express = require('express');
const db = require('../../db/pool');
const { asyncHandler, badRequest } = require('../../utils/http');

const router = express.Router();

router.get('/', asyncHandler(async (req, res) => {
  const { rows } = await db.query('SELECT * FROM fixed_assets ORDER BY COALESCE(sr_no, id), id');
  res.json(rows);
}));

router.post('/', asyncHandler(async (req, res) => {
  const { asset_name, qty = 1, location = '', condition = '', purchase_date = null, cost_pkr = null } = req.body;
  if (!asset_name || !String(asset_name).trim()) throw badRequest('Asset name is required');
  const { rows: maxSr } = await db.query('SELECT COALESCE(MAX(sr_no), 0) + 1 AS next_sr FROM fixed_assets');
  const { rows } = await db.query(
    `INSERT INTO fixed_assets (sr_no, asset_name, qty, location, condition, purchase_date, cost_pkr)
     VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
    [
      maxSr[0].next_sr,
      String(asset_name).trim(),
      Number(qty) || 1,
      String(location || '').trim(),
      String(condition || '').trim(),
      purchase_date || null,
      cost_pkr === '' || cost_pkr === null || cost_pkr === undefined ? null : Number(cost_pkr),
    ]
  );
  res.status(201).json(rows[0]);
}));

router.patch('/:id', asyncHandler(async (req, res) => {
  const { asset_name, qty, location, condition, purchase_date, cost_pkr } = req.body;
  const { rows } = await db.query(
    `UPDATE fixed_assets
     SET asset_name = COALESCE($1, asset_name),
         qty = COALESCE($2, qty),
         location = COALESCE($3, location),
         condition = COALESCE($4, condition),
         purchase_date = $5,
         cost_pkr = $6
     WHERE id = $7 RETURNING *`,
    [
      asset_name ? String(asset_name).trim() : null,
      qty !== undefined ? Number(qty) : null,
      location !== undefined ? String(location).trim() : null,
      condition !== undefined ? String(condition).trim() : null,
      purchase_date || null,
      cost_pkr === '' || cost_pkr === null || cost_pkr === undefined ? null : Number(cost_pkr),
      req.params.id,
    ]
  );
  if (!rows.length) return res.status(404).json({ error: 'Asset not found' });
  res.json(rows[0]);
}));

router.delete('/:id', asyncHandler(async (req, res) => {
  const { rowCount } = await db.query('DELETE FROM fixed_assets WHERE id = $1', [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: 'Asset not found' });
  res.json({ deleted: true });
}));

module.exports = router;
