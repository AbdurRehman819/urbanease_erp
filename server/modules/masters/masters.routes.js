const express = require('express');
const db = require('../../db/pool');
const { asyncHandler, badRequest } = require('../../utils/http');

const router = express.Router();

router.put('/settings', asyncHandler(async (req, res) => {
  const { settings } = req.body;
  if (!settings || typeof settings !== 'object') throw badRequest('settings object is required');
  for (const [key, value] of Object.entries(settings)) {
    await db.query('UPDATE factory_settings SET value = $1 WHERE key = $2', [String(value), key]);
  }
  res.json({ updated: true });
}));

router.post('/settings/articles', asyncHandler(async (req, res) => {
  const { code, is_single_size_packed = false } = req.body;
  if (!code || !String(code).trim()) throw badRequest('Article code is required');
  const { rows: maxSort } = await db.query('SELECT COALESCE(MAX(sort_order), 0) + 1 AS next_sort FROM articles');
  const { rows } = await db.query(
    `INSERT INTO articles (code, is_single_size_packed, sort_order)
     VALUES ($1, $2, $3) ON CONFLICT (code) DO UPDATE SET is_single_size_packed = EXCLUDED.is_single_size_packed RETURNING *`,
    [String(code).trim(), Boolean(is_single_size_packed), maxSort[0].next_sort]
  );
  res.status(201).json(rows[0]);
}));

router.delete('/settings/articles/:code', asyncHandler(async (req, res) => {
  await db.query('DELETE FROM articles WHERE code = $1', [req.params.code]);
  res.json({ deleted: true });
}));

router.post('/settings/colors', asyncHandler(async (req, res) => {
  const { name, is_primary_column = false } = req.body;
  if (!name || !String(name).trim()) throw badRequest('Color name is required');
  const { rows: maxSort } = await db.query('SELECT COALESCE(MAX(sort_order), 0) + 1 AS next_sort FROM colors');
  const { rows } = await db.query(
    `INSERT INTO colors (name, is_primary_column, sort_order)
     VALUES ($1, $2, $3) ON CONFLICT (name) DO UPDATE SET is_primary_column = EXCLUDED.is_primary_column RETURNING *`,
    [String(name).trim(), Boolean(is_primary_column), maxSort[0].next_sort]
  );
  res.status(201).json(rows[0]);
}));

router.delete('/settings/colors/:name', asyncHandler(async (req, res) => {
  await db.query('DELETE FROM colors WHERE name = $1', [req.params.name]);
  res.json({ deleted: true });
}));

module.exports = router;
