import React, { useEffect, useMemo, useState } from 'react';
import { api } from '../api/client';
import { formatNum } from './UI';

function formatInvoiceDate(val) {
  if (!val) return '';
  const d = new Date(val);
  if (Number.isNaN(d.getTime())) return String(val).slice(0, 10);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-');
}

function toInputDate(val) {
  if (!val) return '';
  return String(val).slice(0, 10);
}

function escapeHtml(val) {
  if (val === null || val === undefined) return '';
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function parseGatePasses(str) {
  const parts = String(str || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length ? parts : [''];
}

export default function SaleInvoiceModal({ invoice, onClose, onSaved, onError }) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(null);

  useEffect(() => {
    if (!invoice) {
      setEditing(false);
      setForm(null);
      return;
    }
    setEditing(false);
    setForm({
      dispatch_date: toInputDate(invoice.dispatch_date),
      customer_name: invoice.customer_name || '',
      reference_party: invoice.reference_party || '',
      customer_contact: invoice.customer_contact || '',
      customer_address: invoice.customer_address || '',
      gate_passes: parseGatePasses(invoice.gate_pass_no),
      discount_per_pair: String(invoice.discount_per_pair ?? 0),
      notes: invoice.notes || '',
      lines: (invoice.lines || []).map((ln) => ({
        id: ln.id,
        article_code: ln.article_code,
        color_name: ln.color_name,
        grade: ln.grade,
        packing_mode: ln.packing_mode,
        cartons: String(ln.cartons ?? 0),
        unit_rate: String(ln.unit_rate ?? 0),
        total_pairs: Number(ln.total_pairs) || 0,
      })),
    });
  }, [invoice]);

  // Group lines by Article + Per-Pair Rate for clean invoice template presentation
  const groupedLines = useMemo(() => {
    if (!invoice) return [];
    const map = new Map();
    for (const ln of invoice.lines || []) {
      const rate = Number(ln.unit_rate) || 0;
      const key = `${ln.article_code}|${rate}`;
      if (!map.has(key)) {
        map.set(key, {
          article_code: ln.article_code,
          unit_rate: rate,
          total_pairs: 0,
          colors: [],
        });
      }
      const g = map.get(key);
      const pairs = Number(ln.total_pairs) || 0;
      g.total_pairs += pairs;
      const qtyLabel = ln.packing_mode === 'loose' ? `${pairs} loose` : `${ln.cartons} ctn`;
      g.colors.push(`${ln.color_name} (${qtyLabel})`);
    }
    return Array.from(map.values());
  }, [invoice]);

  const editTotals = useMemo(() => {
    if (!form) return { subtotal: 0, totalDiscount: 0, grandTotal: 0 };
    let totalPairs = 0;
    let subtotal = 0;
    for (const ln of form.lines) {
      const pairs = ln.packing_mode === 'loose' ? ln.total_pairs : (Number(ln.cartons) || 0) * 12;
      totalPairs += pairs;
      subtotal += pairs * (Number(ln.unit_rate) || 0);
    }
    const discPerPair = Number(form.discount_per_pair) || 0;
    const totalDiscount = totalPairs * discPerPair;
    return { subtotal, totalDiscount, grandTotal: Math.max(0, subtotal - totalDiscount) };
  }, [form]);

  if (!invoice || !form) return null;

  const totalDozens = groupedLines.reduce((s, ln) => s + ln.total_pairs / 12, 0);
  const totalAmount = groupedLines.reduce((s, ln) => s + ln.total_pairs * ln.unit_rate, 0);

  function handlePrintInvoice() {
    const itemRows = groupedLines
      .map((ln, idx) => {
        const pairs = ln.total_pairs;
        const doz = pairs / 12;
        const perDozen = ln.unit_rate * 12;
        const amt = pairs * ln.unit_rate;
        return `<tr>
          <td style="text-align:center;font-weight:700;color:#173a6b;">${idx + 1}</td>
          <td><strong>${escapeHtml(ln.article_code)}</strong> — ${escapeHtml(ln.colors.join(', '))}</td>
          <td style="text-align:center;">36-41</td>
          <td style="text-align:center;">${escapeHtml(formatNum(doz, doz % 1 === 0 ? 0 : 2))}</td>
          <td style="text-align:center;">${escapeHtml(formatNum(ln.unit_rate))}</td>
          <td style="text-align:center;">${escapeHtml(formatNum(perDozen))}</td>
          <td style="text-align:right;font-weight:600;">${escapeHtml(formatNum(amt))}</td>
        </tr>`;
      })
      .join('');
    const totalRow = `<tr style="background:#f1f5f9;font-weight:800;">
      <td colspan="3" style="text-align:right;color:#173a6b;">TOTAL</td>
      <td style="text-align:center;">${escapeHtml(formatNum(totalDozens, totalDozens % 1 === 0 ? 0 : 2))}</td>
      <td style="text-align:center;">—</td>
      <td style="text-align:center;">—</td>
      <td style="text-align:right;">${escapeHtml(formatNum(totalAmount))}</td>
    </tr>`;

    const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Sale Invoice #${escapeHtml(invoice.invoice_no)} — Urbanease Footwear</title>
  <style>
    @page { size: A4 portrait; margin: 12mm; }
    * { box-sizing: border-box; }
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; margin: 0; padding: 0; background: #fff; font-size: 12.5px; }
    .page { max-width: 780px; margin: 0 auto; padding: 12px 16px; }
    .top { display: flex; justify-content: space-between; align-items: flex-start; padding-bottom: 12px; border-bottom: 2px solid #173a6b; }
    .top img { height: 58px; width: auto; display: block; }
    .title { font-size: 22px; font-weight: 800; color: #173a6b; letter-spacing: 0.02em; }
    .sub { font-size: 11px; font-weight: 700; color: #475569; margin-bottom: 6px; }
    table { width: 100%; border-collapse: collapse; }
    .bill-table { margin-top: 14px; font-size: 12px; }
    .bill-table th { background: #f8fafc; border: 1px solid #cbd5e1; padding: 6px 10px; text-align: left; color: #173a6b; width: 50%; }
    .bill-table td { border: 1px solid #cbd5e1; padding: 6px 10px; }
    .items-head { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 16px; margin-bottom: 6px; }
    .items-table th { background: #173a6b; color: #fff; padding: 7px 9px; border: 1px solid #173a6b; font-size: 12px; text-align: left; }
    .items-table td { padding: 7px 9px; border: 1px solid #cbd5e1; font-size: 12.5px; }
    .bottom { display: flex; justify-content: space-between; gap: 20px; margin-top: 18px; }
    .notes { flex: 1; }
    .notes-box { min-height: 64px; border-bottom: 1px solid #cbd5e1; padding-bottom: 6px; font-size: 12px; }
    .totals { width: 260px; font-size: 12px; }
    .totals td { border: 1px solid #cbd5e1; padding: 6px 10px; }
    .grand td { background: #f1f5f9; font-weight: 800; font-size: 13px; }
    .footer { margin-top: 28px; padding-top: 10px; border-top: 1.5px solid #173a6b; text-align: center; font-size: 11px; color: #475569; }
    .no-print { margin-bottom: 12px; display: flex; gap: 8px; }
    .btn { padding: 7px 14px; border-radius: 6px; border: none; background: #173a6b; color: #fff; font-weight: 600; cursor: pointer; }
    @media print { .no-print { display: none; } .page { padding: 0; } }
  </style>
</head>
<body>
  <div class="page">
    <div class="no-print">
      <button class="btn" onclick="window.print()">Print / Save PDF</button>
    </div>
    <div class="top">
      <div><img src="${window.location.origin}/urbanease-logo-blue.png" alt="Urbanease" /></div>
      <div style="text-align:right;">
        <div class="title">SALE INVOICE</div>
        <div class="sub">Urbanease • FOOTWEAR</div>
        <div style="line-height:1.55;">
          <div><strong>Invoice No:</strong> ${escapeHtml(invoice.invoice_no)}</div>
          <div><strong>Date:</strong> ${escapeHtml(formatInvoiceDate(invoice.dispatch_date))}</div>
        </div>
      </div>
    </div>

    <table class="bill-table">
      <thead><tr><th>BILL TO</th><th>ORDER DETAILS</th></tr></thead>
      <tbody>
        <tr>
          <td><strong>Customer Name:</strong> ${escapeHtml(invoice.customer_name)}</td>
          <td><strong>Contact No:</strong> ${escapeHtml(invoice.customer_contact || '—')}</td>
        </tr>
        <tr>
          <td><strong>Address:</strong> ${escapeHtml(invoice.customer_address || '—')}</td>
          <td><strong>Gate Pass No(s):</strong> ${escapeHtml(invoice.gate_pass_no || '—')}</td>
        </tr>
        ${invoice.reference_party ? `<tr><td colspan="2"><strong>Reference Party:</strong> ${escapeHtml(invoice.reference_party)}</td></tr>` : ''}
      </tbody>
    </table>

    <div class="items-head">
      <div style="font-size:12px;font-weight:800;color:#173a6b;">ITEM DETAILS</div>
    </div>

    <table class="items-table">
      <thead>
        <tr>
          <th style="width:36px;text-align:center;">#</th>
          <th>Item / Description</th>
          <th style="width:60px;text-align:center;">Size</th>
          <th style="width:80px;text-align:center;">Qty (Dozen)</th>
          <th style="width:95px;text-align:center;">Price / Pair</th>
          <th style="width:105px;text-align:center;">Price / Dozen</th>
          <th style="width:110px;text-align:right;">Total Amount</th>
        </tr>
      </thead>
      <tbody>${itemRows}${totalRow}</tbody>
    </table>

    <div class="bottom">
      <div class="notes">
        <div style="font-size:11.5px;font-weight:800;color:#173a6b;margin-bottom:6px;">NOTES / REMARKS</div>
        <div class="notes-box">${escapeHtml(invoice.notes || '—')}</div>
      </div>
      <table class="totals">
        <tbody>
          <tr><td>Discount (per pair)</td><td style="text-align:right;">${escapeHtml(formatNum(invoice.discount_per_pair))}</td></tr>
          <tr><td>Total Discount</td><td style="text-align:right;">${escapeHtml(formatNum(invoice.total_discount))}</td></tr>
          <tr class="grand"><td>GRAND TOTAL</td><td style="text-align:right;">${escapeHtml(formatNum(invoice.grand_total))}</td></tr>
        </tbody>
      </table>
    </div>

    <div class="footer">
      <div style="font-weight:700;color:#173a6b;font-size:12px;">Thank you for shopping with Urbanease.</div>
      <div>This is computer generated, does not required signature</div>
      <div style="margin-top:2px;">Email: urbaneasefootwear@gmail.com &nbsp;|&nbsp; Contact: 03069753334</div>
    </div>
  </div>
  <script>window.onload = function() { setTimeout(function() { window.print(); }, 250); };</script>
</body>
</html>`;

    const win = window.open('', '_blank');
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
    }
  }

  async function handleSaveEdit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const combinedGatePass = (form.gate_passes || [])
        .map((g) => String(g || '').trim())
        .filter(Boolean)
        .join(', ');
      const updatedInv = await api.put(`/dispatch/invoices/${encodeURIComponent(invoice.invoice_no)}`, {
        dispatch_date: form.dispatch_date,
        customer_name: form.customer_name,
        reference_party: form.reference_party,
        customer_contact: form.customer_contact,
        customer_address: form.customer_address,
        gate_pass_no: combinedGatePass,
        discount_per_pair: Number(form.discount_per_pair || 0),
        notes: form.notes,
        lines: form.lines.map((ln) => ({
          id: ln.id,
          packing_mode: ln.packing_mode,
          cartons: Number(ln.cartons || 0),
          unit_rate: Number(ln.unit_rate || 0),
        })),
      });
      setEditing(false);
      if (onSaved) await onSaved(updatedInv);
      onClose();
    } catch (err) {
      if (onError) onError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="invoice-backdrop" onClick={onClose}>
      <div className="invoice-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="invoice-actions">
          <strong>Sale Invoice — #{invoice.invoice_no}</strong>
          <div className="btn-row">
            {!editing && (
              <button className="btn btn-secondary" onClick={() => setEditing(true)}>
                Edit Invoice
              </button>
            )}
            {!editing && (
              <button className="btn btn-primary" onClick={handlePrintInvoice}>
                Print / Save PDF
              </button>
            )}
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>

        {editing ? (
          <form onSubmit={handleSaveEdit} className="invoice-body">
            <h3 style={{ marginTop: 0, color: '#173a6b' }}>Edit Sale Invoice #{invoice.invoice_no}</h3>
            <div className="form-grid" style={{ marginBottom: 16 }}>
              <div className="field">
                <label>Date</label>
                <input type="date" required value={form.dispatch_date} onChange={(e) => setForm({ ...form, dispatch_date: e.target.value })} />
              </div>
              <div className="field">
                <label>Customer Name *</label>
                <input required value={form.customer_name} onChange={(e) => setForm({ ...form, customer_name: e.target.value })} />
              </div>
              <div className="field">
                <label>Reference Party (opt.)</label>
                <input value={form.reference_party} onChange={(e) => setForm({ ...form, reference_party: e.target.value })} />
              </div>
              <div className="field">
                <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Gate Pass No(s) *</span>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ padding: '2px 8px', fontSize: 11 }}
                    onClick={() => setForm({ ...form, gate_passes: [...(form.gate_passes || ['']), ''] })}
                  >
                    + Add
                  </button>
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {(form.gate_passes || ['']).map((gp, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <input
                        required={idx === 0}
                        value={gp}
                        placeholder={`Gate pass #${idx + 1}`}
                        onChange={(e) => {
                          const next = [...(form.gate_passes || [''])];
                          next[idx] = e.target.value;
                          setForm({ ...form, gate_passes: next });
                        }}
                      />
                      {(form.gate_passes || ['']).length > 1 && (
                        <button
                          type="button"
                          className="btn btn-danger-ghost"
                          style={{ padding: '4px 8px' }}
                          onClick={() => setForm({ ...form, gate_passes: form.gate_passes.filter((_, i) => i !== idx) })}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="field">
                <label>Contact No</label>
                <input value={form.customer_contact} onChange={(e) => setForm({ ...form, customer_contact: e.target.value })} />
              </div>
              <div className="field">
                <label>Address</label>
                <input value={form.customer_address} onChange={(e) => setForm({ ...form, customer_address: e.target.value })} />
              </div>
              <div className="field">
                <label>Discount (PKR / pair)</label>
                <input type="number" min="0" step="0.01" value={form.discount_per_pair} onChange={(e) => setForm({ ...form, discount_per_pair: e.target.value })} />
              </div>
              <div className="field">
                <label>Notes / Remarks</label>
                <input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
              </div>
            </div>

            <table className="invoice-table">
              <thead>
                <tr>
                  <th>Article</th>
                  <th>Colour</th>
                  <th>Grade</th>
                  <th>Cartons</th>
                  <th>Price / Pair (PKR)</th>
                  <th style={{ textAlign: 'right' }}>Amount (PKR)</th>
                </tr>
              </thead>
              <tbody>
                {form.lines.map((ln, i) => {
                  const pairs = ln.packing_mode === 'loose' ? ln.total_pairs : (Number(ln.cartons) || 0) * 12;
                  const amt = pairs * (Number(ln.unit_rate) || 0);
                  return (
                    <tr key={ln.id}>
                      <td><strong>{ln.article_code}</strong></td>
                      <td>{ln.color_name}</td>
                      <td>{ln.grade}</td>
                      <td>
                        {ln.packing_mode === 'loose' ? (
                          <span>{ln.total_pairs} loose</span>
                        ) : (
                          <input
                            type="number"
                            min="0"
                            style={{ width: 76, padding: '4px 6px' }}
                            value={ln.cartons}
                            onChange={(e) => {
                              const next = [...form.lines];
                              next[i] = { ...ln, cartons: e.target.value };
                              setForm({ ...form, lines: next });
                            }}
                          />
                        )}
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          style={{ width: 100, padding: '4px 6px' }}
                          value={ln.unit_rate}
                          onChange={(e) => {
                            const next = [...form.lines];
                            next[i] = { ...ln, unit_rate: e.target.value };
                            setForm({ ...form, lines: next });
                          }}
                        />
                      </td>
                      <td style={{ textAlign: 'right', fontWeight: 700 }}>{formatNum(amt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
              <div style={{ fontSize: 13 }}>
                Subtotal: <strong>PKR {formatNum(editTotals.subtotal)}</strong> · Discount: <strong>PKR {formatNum(editTotals.totalDiscount)}</strong> · Grand Total: <strong>PKR {formatNum(editTotals.grandTotal)}</strong>
              </div>
              <div className="btn-row">
                <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button>
              </div>
            </div>
          </form>
        ) : (
          <div className="invoice-body">
            {/* Header */}
            <div className="invoice-top">
              <div>
                <img src="/urbanease-logo-blue.png" alt="Urbanease" style={{ height: 64, width: 'auto', display: 'block' }} />
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#173a6b', letterSpacing: '0.02em' }}>
                  SALE INVOICE
                </div>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#475569', marginBottom: 8 }}>
                  Urbanease • FOOTWEAR
                </div>
                <div style={{ fontSize: 12.5, lineHeight: 1.6 }}>
                  <div><strong>Invoice No:</strong> {invoice.invoice_no}</div>
                  <div><strong>Date:</strong> {formatInvoiceDate(invoice.dispatch_date)}</div>
                </div>
              </div>
            </div>

            {/* Bill To / Order Details */}
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 18, fontSize: 12.5 }}>
              <thead>
                <tr>
                  <th style={{ width: '50%', background: '#f8fafc', border: '1px solid #cbd5e1', padding: '7px 10px', textAlign: 'left', color: '#173a6b' }}>
                    BILL TO
                  </th>
                  <th style={{ width: '50%', background: '#f8fafc', border: '1px solid #cbd5e1', padding: '7px 10px', textAlign: 'left', color: '#173a6b' }}>
                    ORDER DETAILS
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ border: '1px solid #cbd5e1', padding: '7px 10px' }}>
                    <strong>Customer Name:</strong> {invoice.customer_name}
                  </td>
                  <td style={{ border: '1px solid #cbd5e1', padding: '7px 10px' }}>
                    <strong>Contact No:</strong> {invoice.customer_contact || '—'}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #cbd5e1', padding: '7px 10px' }}>
                    <strong>Address:</strong> {invoice.customer_address || '—'}
                  </td>
                  <td style={{ border: '1px solid #cbd5e1', padding: '7px 10px' }}>
                    <strong>Gate pass no:</strong> {invoice.gate_pass_no || '—'}
                  </td>
                </tr>
                {invoice.reference_party && (
                  <tr>
                    <td colSpan={2} style={{ border: '1px solid #cbd5e1', padding: '7px 10px' }}>
                      <strong>Reference Party:</strong> {invoice.reference_party}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Item Details Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 20 }}>
              <div style={{ fontSize: 12.5, fontWeight: 800, color: '#173a6b', letterSpacing: '0.03em' }}>
                ITEM DETAILS
              </div>
            </div>

            <table className="invoice-table">
              <thead>
                <tr>
                  <th style={{ width: 38, textAlign: 'center' }}>#</th>
                  <th>Item / Description</th>
                  <th style={{ width: 65, textAlign: 'center' }}>Size</th>
                  <th style={{ width: 85, textAlign: 'center' }}>Qty (Dozen)</th>
                  <th style={{ width: 105, textAlign: 'center' }}>Price / Pair</th>
                  <th style={{ width: 115, textAlign: 'center' }}>Price / Dozen</th>
                  <th style={{ width: 120, textAlign: 'right' }}>Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {groupedLines.map((ln, idx) => {
                  const pairs = ln.total_pairs;
                  const doz = pairs / 12;
                  const perDozen = ln.unit_rate * 12;
                  const amt = pairs * ln.unit_rate;
                  return (
                    <tr key={`${ln.article_code}-${idx}`}>
                      <td style={{ textAlign: 'center', fontWeight: 700, color: '#173a6b' }}>{idx + 1}</td>
                      <td>
                        <strong>{ln.article_code}</strong> — {ln.colors.join(', ')}
                      </td>
                      <td style={{ textAlign: 'center' }}>36-41</td>
                      <td style={{ textAlign: 'center' }}>{formatNum(doz, doz % 1 === 0 ? 0 : 2)}</td>
                      <td style={{ textAlign: 'center' }}>{formatNum(ln.unit_rate)}</td>
                      <td style={{ textAlign: 'center' }}>{formatNum(perDozen)}</td>
                      <td style={{ textAlign: 'right', fontWeight: 600 }}>{formatNum(amt)}</td>
                    </tr>
                  );
                })}
                <tr style={{ background: '#f1f5f9', fontWeight: 800 }}>
                  <td colSpan={3} style={{ textAlign: 'right', color: '#173a6b' }}>TOTAL</td>
                  <td style={{ textAlign: 'center' }}>{formatNum(totalDozens, totalDozens % 1 === 0 ? 0 : 2)}</td>
                  <td style={{ textAlign: 'center' }}>—</td>
                  <td style={{ textAlign: 'center' }}>—</td>
                  <td style={{ textAlign: 'right' }}>{formatNum(totalAmount)}</td>
                </tr>
              </tbody>
            </table>

            {/* Notes + Totals */}
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 24, marginTop: 22 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#173a6b', marginBottom: 8 }}>
                  NOTES / REMARKS
                </div>
                <div style={{ fontSize: 12.5, minHeight: 72, borderBottom: '1px solid #cbd5e1', paddingBottom: 6 }}>
                  {invoice.notes || '—'}
                </div>
              </div>
              <table style={{ width: 280, borderCollapse: 'collapse', fontSize: 12.5 }}>
                <tbody>
                  <tr>
                    <td style={{ border: '1px solid #cbd5e1', padding: '7px 10px' }}>Discount (per pair)</td>
                    <td style={{ border: '1px solid #cbd5e1', padding: '7px 10px', textAlign: 'right' }}>
                      {formatNum(invoice.discount_per_pair)}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #cbd5e1', padding: '7px 10px' }}>Total Discount</td>
                    <td style={{ border: '1px solid #cbd5e1', padding: '7px 10px', textAlign: 'right' }}>
                      {formatNum(invoice.total_discount)}
                    </td>
                  </tr>
                  <tr style={{ background: '#f1f5f9', fontWeight: 800 }}>
                    <td style={{ border: '1px solid #cbd5e1', padding: '8px 10px' }}>GRAND TOTAL</td>
                    <td style={{ border: '1px solid #cbd5e1', padding: '8px 10px', textAlign: 'right' }}>
                      {formatNum(invoice.grand_total)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div style={{ marginTop: 36, paddingTop: 12, borderTop: '1.5px solid #173a6b', textAlign: 'center', fontSize: 11.5, color: '#475569' }}>
              <div style={{ fontWeight: 700, color: '#173a6b', fontSize: 12.5 }}>Thank you for shopping with Urbanease.</div>
              <div>This is computer generated, does not required signature</div>
              <div style={{ marginTop: 2 }}>Email: urbaneasefootwear@gmail.com &nbsp;|&nbsp; Contact: 03069753334</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
