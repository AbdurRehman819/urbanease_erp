const express = require('express');
const db = require('../../db/pool');
const { asyncHandler, badRequest } = require('../../utils/http');
const { extractCartonFields } = require('../production/carton.utils');

const router = express.Router();

router.post('/', asyncHandler(async (req, res) => {
  const { dispatch_date, invoice_no = '', unit_rate = null, customer_remarks = '' } = req.body;
  if (!dispatch_date) throw badRequest('Dispatch date is required');
  const f = extractCartonFields(req.body);
  const rateVal = unit_rate === '' || unit_rate === null || unit_rate === undefined ? null : Number(unit_rate);
  const { rows } = await db.query(
    `INSERT INTO dispatch_logs
     (dispatch_date, article_code, color_name, grade, cartons, packing_mode, p_36, p_37, p_38, p_39, p_40, p_41, invoice_no, unit_rate, customer_remarks)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15) RETURNING *`,
    [
      dispatch_date, f.article_code, f.color_name, f.grade, f.cartons, f.packing_mode, ...f.sizes,
      String(invoice_no || '').trim(), rateVal, String(customer_remarks || '').trim(),
    ]
  );
  res.status(201).json(rows[0]);
}));

router.post('/batch', asyncHandler(async (req, res) => {
  const {
    dispatch_date,
    customer_remarks = '',
    customer_name,
    reference_party = '',
    customer_contact = '',
    customer_address = '',
    gate_pass_no = '',
    discount_per_pair = 0,
    notes = '',
    is_sample = false,
    issue_reason,
    lines,
  } = req.body;

  const partyName = String(customer_name || customer_remarks || '').trim();
  const gatePass = String(gate_pass_no || '').trim();
  const reason = is_sample ? String(issue_reason || 'sample').trim().toLowerCase() : 'sale';
  if (!dispatch_date) throw badRequest('Dispatch date is required');
  if (!partyName) throw badRequest('Party / Customer / Recipient name is required');
  if (!is_sample && !gatePass) throw badRequest('Gate Pass number is required');
  if (!Array.isArray(lines) || lines.length === 0) throw badRequest('Add at least one article line to dispatch');

  const discountPerPair = Number(discount_per_pair || 0);
  if (Number.isNaN(discountPerPair) || discountPerPair < 0) {
    throw badRequest('Discount per pair must be >= 0');
  }

  const parsedLines = lines.map((line) => {
    const f = extractCartonFields(line);
    const rateVal = line.unit_rate === '' || line.unit_rate === null || line.unit_rate === undefined ? 0 : Number(line.unit_rate);
    if (Number.isNaN(rateVal) || rateVal < 0) throw badRequest('Per-pair price must be >= 0');
    const linePairs = f.packing_mode === 'loose'
      ? f.sizes.reduce((a, b) => a + b, 0)
      : f.cartons * f.sizes.reduce((a, b) => a + b, 0);
    return { f, rateVal, linePairs };
  });

  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const seqRes = await client.query(`SELECT nextval('invoice_no_seq') AS seq`);
    const nextSeq = seqRes.rows[0].seq;
    const autoInvoiceNo = is_sample ? `SMP-${nextSeq}` : String(nextSeq);

    const totalPairs = parsedLines.reduce((s, x) => s + x.linePairs, 0);
    const subtotal = parsedLines.reduce((s, x) => s + x.linePairs * x.rateVal, 0);
    const totalDiscount = totalPairs * discountPerPair;
    const grandTotal = Math.max(0, subtotal - totalDiscount);

    let invoiceRow = null;
    if (!is_sample) {
      const invRes = await client.query(
        `INSERT INTO dispatch_invoices
         (invoice_no, dispatch_date, customer_name, reference_party, customer_contact, customer_address, gate_pass_no, discount_per_pair, notes, subtotal, total_discount, grand_total)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) RETURNING *`,
        [
          autoInvoiceNo,
          dispatch_date,
          partyName,
          String(reference_party || '').trim(),
          String(customer_contact || '').trim(),
          String(customer_address || '').trim(),
          gatePass,
          discountPerPair,
          String(notes || '').trim(),
          subtotal,
          totalDiscount,
          grandTotal,
        ]
      );
      invoiceRow = invRes.rows[0];
    }

    const inserted = [];
    for (const { f, rateVal } of parsedLines) {
      const { rows } = await client.query(
        `INSERT INTO dispatch_logs
         (dispatch_date, article_code, color_name, grade, cartons, packing_mode, p_36, p_37, p_38, p_39, p_40, p_41, invoice_no, gate_pass_no, unit_rate, is_sample, issue_reason, customer_remarks)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18) RETURNING *`,
        [
          dispatch_date, f.article_code, f.color_name, f.grade, f.cartons, f.packing_mode, ...f.sizes,
          autoInvoiceNo, gatePass, is_sample ? 0 : rateVal, Boolean(is_sample), reason, partyName,
        ]
      );
      inserted.push(rows[0]);
    }
    await client.query('COMMIT');
    res.status(201).json({
      count: inserted.length,
      invoice_no: autoInvoiceNo,
      gate_pass_no: gatePass,
      invoice: invoiceRow,
      rows: inserted,
    });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

router.put('/invoices/:invoice_no', asyncHandler(async (req, res) => {
  const { invoice_no } = req.params;
  const {
    dispatch_date,
    customer_name,
    reference_party = '',
    customer_contact = '',
    customer_address = '',
    gate_pass_no = '',
    discount_per_pair = 0,
    notes = '',
    lines = [],
  } = req.body;

  if (!dispatch_date) throw badRequest('Dispatch date is required');
  if (!String(customer_name || '').trim()) throw badRequest('Customer name is required');
  if (!String(gate_pass_no || '').trim()) throw badRequest('Gate Pass number is required');
  const discPerPair = Number(discount_per_pair || 0);
  if (Number.isNaN(discPerPair) || discPerPair < 0) throw badRequest('Discount per pair must be >= 0');

  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');

    let subtotal = 0;
    let totalPairs = 0;

    for (const ln of lines) {
      const rateVal = Number(ln.unit_rate || 0);
      if (Number.isNaN(rateVal) || rateVal < 0) throw badRequest('Per-pair price must be >= 0');
      const cartons = ln.packing_mode === 'loose' ? 0 : Math.max(0, Math.round(Number(ln.cartons || 0)));
      const { rows: updatedRows } = await client.query(
        `UPDATE dispatch_logs
         SET dispatch_date = $1,
             customer_remarks = $2,
             gate_pass_no = $3,
             cartons = $4,
             unit_rate = $5
         WHERE id = $6 AND invoice_no = $7
         RETURNING *`,
        [dispatch_date, String(customer_name).trim(), String(gate_pass_no).trim(), cartons, rateVal, ln.id, invoice_no]
      );
      if (updatedRows[0]) {
        const r = updatedRows[0];
        const linePairs = r.packing_mode === 'loose'
          ? (r.p_36 + r.p_37 + r.p_38 + r.p_39 + r.p_40 + r.p_41)
          : (r.cartons * (r.p_36 + r.p_37 + r.p_38 + r.p_39 + r.p_40 + r.p_41));
        totalPairs += linePairs;
        subtotal += linePairs * rateVal;
      }
    }

    const totalDiscount = totalPairs * discPerPair;
    const grandTotal = Math.max(0, subtotal - totalDiscount);

    const { rows: invRows } = await client.query(
      `UPDATE dispatch_invoices
       SET dispatch_date = $1,
           customer_name = $2,
           reference_party = $3,
           customer_contact = $4,
           customer_address = $5,
           gate_pass_no = $6,
           discount_per_pair = $7,
           notes = $8,
           subtotal = $9,
           total_discount = $10,
           grand_total = $11
       WHERE invoice_no = $12
       RETURNING *`,
      [
        dispatch_date,
        String(customer_name).trim(),
        String(reference_party || '').trim(),
        String(customer_contact || '').trim(),
        String(customer_address || '').trim(),
        String(gate_pass_no).trim(),
        discPerPair,
        String(notes || '').trim(),
        subtotal,
        totalDiscount,
        grandTotal,
        invoice_no,
      ]
    );
    if (!invRows.length) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Invoice not found' });
    }
    await client.query('COMMIT');
    res.json(invRows[0]);
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

router.delete('/:id', asyncHandler(async (req, res) => {
  const { rowCount } = await db.query('DELETE FROM dispatch_logs WHERE id = $1', [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: 'Dispatch entry not found' });
  res.json({ deleted: true });
}));

module.exports = router;
