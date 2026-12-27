const express = require('express');
const db = require('../../db/pool');
const { computeErpSnapshot } = require('../../services/erpCalculations');
const { asyncHandler } = require('../../utils/http');

const router = express.Router();

router.get('/health', asyncHandler(async (req, res) => {
  await db.query('SELECT 1');
  res.json({ ok: true, factory: 'UrbanEase' });
}));

router.get('/snapshot', asyncHandler(async (req, res) => {
  const [snapshot, assetsRes] = await Promise.all([
    computeErpSnapshot(),
    db.query('SELECT * FROM fixed_assets ORDER BY COALESCE(sr_no, id), id'),
  ]);
  res.json({
    ...snapshot,
    assets: assetsRes.rows,
  });
}));

module.exports = router;
