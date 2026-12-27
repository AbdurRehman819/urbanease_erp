const express = require('express');
const db = require('../../db/pool');
const { asyncHandler, badRequest, parsePositiveNumber, parseNonNegativeInt } = require('../../utils/http');
const { extractCartonFields } = require('./carton.utils');

const router = express.Router();

// --- STROBEL ---
router.post('/production/strobel', asyncHandler(async (req, res) => {
  const { log_date, direction = 'OUT', article_code, color_name, size_code, qty_pairs, sizes_map, remarks = '' } = req.body;
  if (!log_date) throw badRequest('Date is required');
  if (direction !== 'OUT' && direction !== 'IN') throw badRequest('direction must be OUT or IN');
  if (!article_code || !color_name) throw badRequest('Article and colour are required');

  const entries = sizes_map
    ? Object.entries(sizes_map).filter(([, q]) => Number(q) > 0)
    : [[size_code, qty_pairs]];

  if (!entries.length) throw badRequest('Enter at least one size quantity > 0');

  const inserted = [];
  for (const [s, q] of entries) {
    const qty = Math.round(parsePositiveNumber(q, `Size ${s} qty`));
    const { rows } = await db.query(
      `INSERT INTO upper_strobel_logs (log_date, direction, article_code, size_code, color_name, qty_pairs, remarks)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [log_date, direction, String(article_code).trim(), String(s).trim(), String(color_name).trim(), qty, String(remarks || '').trim()]
    );
    inserted.push(rows[0]);
  }
  res.status(201).json(inserted);
}));

router.delete('/production/strobel/:id', asyncHandler(async (req, res) => {
  const { rowCount } = await db.query('DELETE FROM upper_strobel_logs WHERE id = $1', [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: 'Strobel log not found' });
  res.json({ deleted: true });
}));

// --- PRODUCTION / ASSEMBLY ISSUES ---
router.post('/production/assembly', asyncHandler(async (req, res) => {
  const { issue_date, article_code, color_name, size_code, qty_pairs, sizes_map, remarks = '' } = req.body;
  if (!issue_date) throw badRequest('Date is required');
  if (!article_code || !color_name) throw badRequest('Article and colour are required');

  const entries = sizes_map
    ? Object.entries(sizes_map).filter(([, q]) => Number(q) > 0)
    : [[size_code, qty_pairs]];

  if (!entries.length) throw badRequest('Enter at least one size quantity > 0');

  const inserted = [];
  for (const [s, q] of entries) {
    const qty = Math.round(parsePositiveNumber(q, `Size ${s} qty`));
    const { rows } = await db.query(
      `INSERT INTO assembly_issues (issue_date, article_code, size_code, color_name, qty_pairs, remarks)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [issue_date, String(article_code).trim(), String(s).trim(), String(color_name).trim(), qty, String(remarks || '').trim()]
    );
    inserted.push(rows[0]);
  }
  res.status(201).json(inserted);
}));

router.delete('/production/assembly/:id', asyncHandler(async (req, res) => {
  const { rowCount } = await db.query('DELETE FROM assembly_issues WHERE id = $1', [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: 'Production issue not found' });
  res.json({ deleted: true });
}));

// --- INSOLE MOVEMENTS ---
router.post('/production/insoles', asyncHandler(async (req, res) => {
  const { move_date, stage, size_code, qty_insoles, sizes_map, remarks = '' } = req.body;
  if (!move_date) throw badRequest('Date is required');
  if (stage !== 'TO_PRINTING' && stage !== 'TO_ASSEMBLY') throw badRequest('stage must be TO_PRINTING or TO_ASSEMBLY');

  const entries = sizes_map
    ? Object.entries(sizes_map).filter(([, q]) => Number(q) > 0)
    : [[size_code, qty_insoles]];

  if (!entries.length) throw badRequest('Enter at least one size quantity > 0');

  const inserted = [];
  for (const [s, q] of entries) {
    const qty = Math.round(parsePositiveNumber(q, `Size ${s} qty`));
    const { rows } = await db.query(
      `INSERT INTO insole_movements (move_date, stage, size_code, qty_insoles, remarks)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [move_date, stage, String(s).trim(), qty, String(remarks || '').trim()]
    );
    inserted.push(rows[0]);
  }
  res.status(201).json(inserted);
}));

router.delete('/production/insoles/:id', asyncHandler(async (req, res) => {
  const { rowCount } = await db.query('DELETE FROM insole_movements WHERE id = $1', [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: 'Insole movement not found' });
  res.json({ deleted: true });
}));

// --- FINISHED GOODS PACKING & LOOSE-TO-CARTON ---
router.post('/finished-goods', asyncHandler(async (req, res) => {
  const { pack_date, remarks = '' } = req.body;
  if (!pack_date) throw badRequest('Pack date is required');
  const f = extractCartonFields(req.body);
  const { rows } = await db.query(
    `INSERT INTO finished_goods_logs
     (pack_date, article_code, color_name, grade, cartons, packing_mode, p_36, p_37, p_38, p_39, p_40, p_41, remarks)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) RETURNING *`,
    [pack_date, f.article_code, f.color_name, f.grade, f.cartons, f.packing_mode, ...f.sizes, String(remarks || '').trim()]
  );
  res.status(201).json(rows[0]);
}));

router.post('/finished-goods/pack-loose', asyncHandler(async (req, res) => {
  const {
    convert_date,
    article_code,
    color_name,
    grade = 'A',
    p_36 = 0,
    p_37 = 0,
    p_38 = 0,
    p_39 = 0,
    p_40 = 0,
    p_41 = 0,
    remarks = '',
  } = req.body;

  if (!convert_date) throw badRequest('Conversion date is required');
  if (!article_code || !color_name) throw badRequest('Article and colour are required');
  if (!['A', 'B', 'C'].includes(grade)) throw badRequest('Grade must be A, B, or C');

  const sizes = [
    parseNonNegativeInt(p_36, 'Size 36'),
    parseNonNegativeInt(p_37, 'Size 37'),
    parseNonNegativeInt(p_38, 'Size 38'),
    parseNonNegativeInt(p_39, 'Size 39'),
    parseNonNegativeInt(p_40, 'Size 40'),
    parseNonNegativeInt(p_41, 'Size 41'),
  ];

  if (sizes.some((q) => q < 1)) {
    throw badRequest('Every size (36–41) must have at least 1 pair to form a complete carton');
  }
  const sum = sizes.reduce((a, b) => a + b, 0);
  if (sum !== 12) {
    throw badRequest(`A complete carton must total exactly 12 pairs (got ${sum})`);
  }

  const art = String(article_code).trim();
  const col = String(color_name).trim();
  const availRes = await db.query(
    `SELECT
       COALESCE(SUM(CASE WHEN src = 'fg' THEN p_36 ELSE -p_36 END), 0) AS s36,
       COALESCE(SUM(CASE WHEN src = 'fg' THEN p_37 ELSE -p_37 END), 0) AS s37,
       COALESCE(SUM(CASE WHEN src = 'fg' THEN p_38 ELSE -p_38 END), 0) AS s38,
       COALESCE(SUM(CASE WHEN src = 'fg' THEN p_39 ELSE -p_39 END), 0) AS s39,
       COALESCE(SUM(CASE WHEN src = 'fg' THEN p_40 ELSE -p_40 END), 0) AS s40,
       COALESCE(SUM(CASE WHEN src = 'fg' THEN p_41 ELSE -p_41 END), 0) AS s41
     FROM (
       SELECT 'fg' AS src, p_36, p_37, p_38, p_39, p_40, p_41 FROM finished_goods_logs
         WHERE packing_mode = 'loose' AND article_code = $1 AND LOWER(color_name) = LOWER($2) AND grade = $3
       UNION ALL
       SELECT 'dp' AS src, p_36, p_37, p_38, p_39, p_40, p_41 FROM dispatch_logs
         WHERE packing_mode = 'loose' AND article_code = $1 AND LOWER(color_name) = LOWER($2) AND grade = $3
       UNION ALL
       SELECT 'conv' AS src, p_36, p_37, p_38, p_39, p_40, p_41 FROM loose_carton_conversions
         WHERE article_code = $1 AND LOWER(color_name) = LOWER($2) AND grade = $3
     ) t`,
    [art, col, grade]
  );
  const av = availRes.rows[0];
  const availArr = [Number(av.s36), Number(av.s37), Number(av.s38), Number(av.s39), Number(av.s40), Number(av.s41)];
  const sizeLabels = ['36', '37', '38', '39', '40', '41'];
  for (let i = 0; i < 6; i++) {
    if (sizes[i] > availArr[i]) {
      throw badRequest(`Not enough loose pairs in size ${sizeLabels[i]} (available: ${availArr[i]}, requested: ${sizes[i]})`);
    }
  }

  const { rows } = await db.query(
    `INSERT INTO loose_carton_conversions
     (convert_date, article_code, color_name, grade, p_36, p_37, p_38, p_39, p_40, p_41, remarks)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
    [convert_date, art, col, grade, ...sizes, String(remarks || '').trim()]
  );
  res.status(201).json(rows[0]);
}));

router.delete('/finished-goods/pack-loose/:id', asyncHandler(async (req, res) => {
  const { rowCount } = await db.query('DELETE FROM loose_carton_conversions WHERE id = $1', [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: 'Conversion entry not found' });
  res.json({ deleted: true });
}));

router.delete('/finished-goods/:id', asyncHandler(async (req, res) => {
  const { rowCount } = await db.query('DELETE FROM finished_goods_logs WHERE id = $1', [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: 'Finished goods entry not found' });
  res.json({ deleted: true });
}));

module.exports = router;
