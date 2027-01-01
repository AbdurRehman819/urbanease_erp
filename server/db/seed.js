const fs = require('fs');
const path = require('path');
const { pool } = require('./pool');
const data = require('./seedData');

async function runSchema() {
  const schemaPath = path.join(__dirname, 'schema.sql');
  const sql = fs.readFileSync(schemaPath, 'utf8');
  await pool.query(sql);
}

async function seedDatabase({ reset = false } = {}) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    if (reset) {
      await client.query(`
        TRUNCATE TABLE
          inventory_transactions,
          inventory_items,
          upper_receipts,
          upper_strobel_logs,
          assembly_issues,
          insole_movements,
          finished_goods_logs,
          loose_carton_conversions,
          dispatch_logs,
          dispatch_invoices,
          account_transactions,
          accounts,
          scrap_sales,
          daily_expenses,
          employee_advances,
          salary_payments,
          employees,
          capital_entries,
          fixed_assets,
          articles,
          colors,
          sizes,
          factory_settings
        RESTART IDENTITY CASCADE;
      `);
      await client.query(`SELECT setval('invoice_no_seq', 1001, false);`);
    } else {
      const { rows } = await client.query('SELECT COUNT(*)::int AS cnt FROM inventory_items');
      if (rows[0].cnt > 0) {
        await client.query('COMMIT');
        return { seeded: false, message: 'Database already contains data. Pass --reset to re-seed.' };
      }
    }

    for (const s of data.SETTINGS) {
      await client.query(
        'INSERT INTO factory_settings (key, value, description) VALUES ($1, $2, $3) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, description = EXCLUDED.description',
        [s.key, s.value, s.description]
      );
    }

    for (let i = 0; i < data.SIZES.length; i++) {
      await client.query(
        'INSERT INTO sizes (size_code, sort_order) VALUES ($1, $2) ON CONFLICT (size_code) DO NOTHING',
        [data.SIZES[i], i + 1]
      );
    }

    for (const a of data.ARTICLES) {
      await client.query(
        'INSERT INTO articles (code, is_single_size_packed, sort_order) VALUES ($1, $2, $3) ON CONFLICT (code) DO NOTHING',
        [a.code, a.is_single_size_packed, a.sort_order]
      );
    }

    for (const c of data.COLORS) {
      await client.query(
        'INSERT INTO colors (name, is_primary_column, sort_order) VALUES ($1, $2, $3) ON CONFLICT (name) DO NOTHING',
        [c.name, c.is_primary_column, c.sort_order]
      );
    }

    const itemIdByName = new Map();
    for (const item of data.INVENTORY_ITEMS) {
      const res = await client.query(
        `INSERT INTO inventory_items (sr_no, name, category, unit, min_level, is_insole_packet)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING id, name`,
        [item.sr_no, item.name, item.category || 'General Store', item.unit, item.min_level, Boolean(item.is_insole_packet)]
      );
      itemIdByName.set(res.rows[0].name.toLowerCase(), res.rows[0].id);
    }

    for (const tx of data.INVENTORY_TRANSACTIONS) {
      const itemId = itemIdByName.get(tx.item.trim().toLowerCase());
      if (!itemId) throw new Error(`Unknown inventory item in seed: ${tx.item}`);
      await client.query(
        `INSERT INTO inventory_transactions (tx_date, item_id, tx_type, qty, party_remarks)
         VALUES ($1, $2, $3, $4, $5)`,
        [tx.tx_date, itemId, tx.tx_type, tx.qty, tx.party_remarks || '']
      );
    }

    for (const row of data.UPPER_RECEIPTS) {
      await client.query(
        `INSERT INTO upper_receipts (receipt_date, article_code, size_code, color_name, qty_pairs, supplier_remarks)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [row.receipt_date, row.article_code, row.size_code, row.color_name, row.qty_pairs, row.supplier_remarks || '']
      );
    }

    for (const row of data.UPPER_STROBEL_LOGS) {
      await client.query(
        `INSERT INTO upper_strobel_logs (log_date, direction, article_code, size_code, color_name, qty_pairs, remarks)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [row.log_date, row.direction, row.article_code, row.size_code, row.color_name, row.qty_pairs, row.remarks || '']
      );
    }

    for (const row of data.ASSEMBLY_ISSUES) {
      await client.query(
        `INSERT INTO assembly_issues (issue_date, article_code, size_code, color_name, qty_pairs, remarks)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [row.issue_date, row.article_code, row.size_code, row.color_name, row.qty_pairs, row.remarks || '']
      );
    }

    for (const row of data.INSOLE_MOVEMENTS) {
      await client.query(
        `INSERT INTO insole_movements (move_date, stage, size_code, qty_insoles, remarks)
         VALUES ($1, $2, $3, $4, $5)`,
        [row.move_date, row.stage, row.size_code, row.qty_insoles, row.remarks || '']
      );
    }

    for (const row of data.FINISHED_GOODS_LOGS) {
      await client.query(
        `INSERT INTO finished_goods_logs
         (pack_date, article_code, color_name, grade, cartons, packing_mode, p_36, p_37, p_38, p_39, p_40, p_41, remarks)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
        [
          row.pack_date, row.article_code, row.color_name, row.grade, row.cartons,
          row.packing_mode || 'regular', row.p_36, row.p_37, row.p_38, row.p_39, row.p_40, row.p_41, row.remarks || ''
        ]
      );
    }

    for (const inv of data.DISPATCH_INVOICES || []) {
      await client.query(
        `INSERT INTO dispatch_invoices
         (invoice_no, dispatch_date, customer_name, customer_contact, customer_address, gate_pass_no, discount_per_pair, notes, subtotal, total_discount, grand_total)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
        [
          inv.invoice_no,
          inv.dispatch_date,
          inv.customer_name,
          inv.customer_contact || '',
          inv.customer_address || '',
          inv.gate_pass_no || '',
          inv.discount_per_pair || 0,
          inv.notes || '',
          inv.subtotal || 0,
          inv.total_discount || 0,
          inv.grand_total || 0,
        ]
      );
    }

    for (const row of data.DISPATCH_LOGS) {
      await client.query(
        `INSERT INTO dispatch_logs
         (dispatch_date, article_code, color_name, grade, cartons, packing_mode, p_36, p_37, p_38, p_39, p_40, p_41, invoice_no, gate_pass_no, unit_rate, is_sample, issue_reason, customer_remarks)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)`,
        [
          row.dispatch_date, row.article_code, row.color_name, row.grade, row.cartons,
          row.packing_mode || 'regular', row.p_36, row.p_37, row.p_38, row.p_39, row.p_40, row.p_41,
          row.invoice_no || '', row.gate_pass_no || '', row.unit_rate ?? null, Boolean(row.is_sample), row.issue_reason || 'sale', row.customer_remarks || ''
        ]
      );
    }

    const accIdByKey = new Map();
    for (const acc of data.ACCOUNTS || []) {
      const res = await client.query(
        `INSERT INTO accounts (account_type, name, contact, address, opening_balance, notes)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (account_type, name) DO UPDATE SET
           address = COALESCE(NULLIF(EXCLUDED.address, ''), accounts.address)
         RETURNING id, account_type, name`,
        [acc.account_type, acc.name, acc.contact || '', acc.address || '', acc.opening_balance || 0, acc.notes || '']
      );
      accIdByKey.set(`${res.rows[0].account_type}:${res.rows[0].name.toLowerCase()}`, res.rows[0].id);
    }

    for (const tx of data.ACCOUNT_TRANSACTIONS || []) {
      const accId = accIdByKey.get(`${tx.account_type}:${tx.account_name.toLowerCase()}`);
      if (!accId) continue;
      await client.query(
        `INSERT INTO account_transactions (account_id, tx_date, tx_type, reference_no, payment_method, amount, remarks)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [accId, tx.tx_date, tx.tx_type, tx.reference_no || '', tx.payment_method || 'Cash', tx.amount, tx.remarks || '']
      );
    }

    if ((data.DISPATCH_INVOICES || []).length > 0) {
      const maxInv = Math.max(
        1000,
        ...data.DISPATCH_INVOICES.map((i) => parseInt(i.invoice_no, 10) || 0)
      );
      await client.query(`SELECT setval('invoice_no_seq', $1, false)`, [maxInv + 1]);
    }

    for (const asset of data.FIXED_ASSETS) {
      await client.query(
        `INSERT INTO fixed_assets (sr_no, asset_name, qty, location, condition, purchase_date, cost_pkr)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [asset.sr_no, asset.asset_name, asset.qty, asset.location, asset.condition, asset.purchase_date, asset.cost_pkr]
      );
    }

    await client.query('COMMIT');
    return { seeded: true, message: 'Urbanease Footwear ERP database seeded successfully.' };
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

module.exports = { runSchema, seedDatabase };
