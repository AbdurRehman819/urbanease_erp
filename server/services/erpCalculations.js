const db = require('../db/pool');

const DEFAULT_SETTINGS = {
  insoles_per_packet: 200,
  insoles_per_shoe_pair: 1,
  pairs_per_finished_carton: 12,
  pairs_per_size_regular_carton: 2,
  factory_name: 'Urbanease Footwear',
};

function normKey(str) {
  return String(str || '').trim().toLowerCase();
}

function computeCartonRow(row, settings, singleSizeSet) {
  const perSizeDefault = settings.pairs_per_size_regular_carton;
  const perCartonTarget = settings.pairs_per_finished_carton;
  const mode = row.packing_mode || (row.is_custom_breakdown ? 'cut_size' : 'regular');
  const cartons = mode === 'loose' ? 0 : (Number(row.cartons) || 0);

  const parsedSizes = {
    '36': Number(row.p_36) || 0,
    '37': Number(row.p_37) || 0,
    '38': Number(row.p_38) || 0,
    '39': Number(row.p_39) || 0,
    '40': Number(row.p_40) || 0,
    '41': Number(row.p_41) || 0,
  };
  const parsedSum = Object.values(parsedSizes).reduce((a, b) => a + b, 0);

  let sizes;
  if (mode === 'regular' && parsedSum === 0) {
    sizes = {
      '36': perSizeDefault,
      '37': perSizeDefault,
      '38': perSizeDefault,
      '39': perSizeDefault,
      '40': perSizeDefault,
      '41': perSizeDefault,
    };
  } else {
    sizes = parsedSizes;
  }

  const sizeSum = Object.values(sizes).reduce((a, b) => a + b, 0);

  if (mode === 'loose') {
    const pairsBySize = { ...sizes };
    const meaningParts = Object.entries(sizes)
      .filter(([, q]) => q > 0)
      .map(([s, q]) => `${s}×${q}`);
    return {
      ...row,
      cartons: 0,
      packing_mode: 'loose',
      carton_type: 'Loose pairs',
      per_carton_pairs: 0,
      total_pairs: sizeSum,
      check_status: sizeSum > 0 ? 'OK' : 'Loose pairs must be > 0',
      meaning: `Loose pairs: ${meaningParts.join(' ')} = ${sizeSum} pairs`,
      pairs_by_size: pairsBySize,
    };
  }

  const allEqualDefault = Object.values(sizes).every((v) => v === perSizeDefault);
  const allSizesAtLeastOne = Object.values(sizes).every((v) => v >= 1);
  const isRegularBreakdown = sizeSum === perCartonTarget && allSizesAtLeastOne;
  const nonZeroSizes = Object.values(sizes).filter((v) => v > 0);
  const isSingleSize =
    !isRegularBreakdown &&
    nonZeroSizes.length === 1 &&
    nonZeroSizes[0] === perCartonTarget &&
    singleSizeSet.has(normKey(row.article_code));

  const cartonType = isRegularBreakdown
    ? 'Regular'
    : isSingleSize
      ? 'Single size'
      : mode === 'regular'
        ? 'Regular'
        : 'Cut size';
  const totalPairs = cartons * sizeSum;
  const checkStatus =
    mode === 'regular'
      ? isRegularBreakdown
        ? 'OK'
        : `Regular carton must total ${perCartonTarget} pairs with at least 1 of each size`
      : sizeSum === perCartonTarget
        ? 'OK'
        : `Carton must total ${perCartonTarget} pairs`;

  const pairsBySize = {};
  for (const s of ['36', '37', '38', '39', '40', '41']) {
    pairsBySize[s] = cartons * sizes[s];
  }

  const meaningParts = Object.entries(sizes)
    .filter(([, q]) => q > 0)
    .map(([s, q]) => `${s}×${q}`);
  const meaning =
    cartonType === 'Regular' && allEqualDefault
      ? `${cartons} carton${cartons === 1 ? '' : 's'} × ${perCartonTarget} pairs (${perSizeDefault} of each size) = ${totalPairs} pairs`
      : cartonType === 'Regular'
        ? `${cartons} regular carton${cartons === 1 ? '' : 's'} (${meaningParts.join(' ')}) = ${totalPairs} pairs`
        : `${cartons} ${cartonType.toLowerCase()} carton: ${meaningParts.join(' ')} = ${totalPairs} pairs`;

  return {
    ...row,
    cartons,
    packing_mode: mode,
    carton_type: cartonType,
    per_carton_pairs: sizeSum,
    total_pairs: totalPairs,
    check_status: checkStatus,
    meaning,
    pairs_by_size: pairsBySize,
  };
}

async function loadAllErpData() {
  const [
    settingsRes,
    sizesRes,
    articlesRes,
    colorsRes,
    invItemsRes,
    invTxRes,
    upperReceiptsRes,
    strobelRes,
    assemblyRes,
    insoleRes,
    fgRes,
    dispatchRes,
    invoicesRes,
    looseConvRes,
    accountsRes,
    accountTxRes,
    expensesRes,
    employeesRes,
    salariesRes,
    advancesRes,
    capitalRes,
    fixedAssetsRes,
    scrapSalesRes,
  ] = await Promise.all([
    db.query('SELECT key, value, description FROM factory_settings'),
    db.query('SELECT size_code, sort_order FROM sizes ORDER BY sort_order, size_code'),
    db.query('SELECT code, is_single_size_packed, sort_order FROM articles ORDER BY sort_order, code'),
    db.query('SELECT name, is_primary_column, sort_order FROM colors ORDER BY sort_order, name'),
    db.query('SELECT * FROM inventory_items ORDER BY COALESCE(sr_no, id), id'),
    db.query('SELECT t.*, i.name AS item_name, i.category AS item_category, i.unit AS item_unit FROM inventory_transactions t JOIN inventory_items i ON i.id = t.item_id ORDER BY t.tx_date DESC, t.id DESC'),
    db.query('SELECT * FROM upper_receipts ORDER BY receipt_date DESC, id DESC'),
    db.query('SELECT * FROM upper_strobel_logs ORDER BY log_date DESC, id DESC'),
    db.query('SELECT * FROM assembly_issues ORDER BY issue_date DESC, id DESC'),
    db.query('SELECT * FROM insole_movements ORDER BY move_date DESC, id DESC'),
    db.query('SELECT * FROM finished_goods_logs ORDER BY pack_date DESC, id DESC'),
    db.query('SELECT * FROM dispatch_logs ORDER BY dispatch_date DESC, id DESC'),
    db.query('SELECT * FROM dispatch_invoices ORDER BY dispatch_date DESC, id DESC'),
    db.query('SELECT * FROM loose_carton_conversions ORDER BY convert_date DESC, id DESC'),
    db.query('SELECT * FROM accounts ORDER BY account_type, name'),
    db.query('SELECT t.*, a.account_type, a.name AS account_name FROM account_transactions t JOIN accounts a ON a.id = t.account_id ORDER BY t.tx_date DESC, t.id DESC'),
    db.query('SELECT * FROM daily_expenses ORDER BY expense_date DESC, id DESC'),
    db.query('SELECT * FROM employees ORDER BY status, name'),
    db.query('SELECT s.*, e.name AS employee_name, e.designation, e.department FROM salary_payments s JOIN employees e ON e.id = s.employee_id ORDER BY s.pay_date DESC, s.id DESC'),
    db.query('SELECT a.*, e.name AS employee_name, e.designation, e.department FROM employee_advances a JOIN employees e ON e.id = a.employee_id ORDER BY a.advance_date DESC, a.id DESC'),
    db.query('SELECT * FROM capital_entries ORDER BY entry_date DESC, id DESC'),
    db.query('SELECT * FROM fixed_assets ORDER BY COALESCE(sr_no, id), id'),
    db.query('SELECT * FROM scrap_sales ORDER BY sale_date DESC, id DESC'),
  ]);

  const settings = { ...DEFAULT_SETTINGS };
  for (const row of settingsRes.rows) {
    const num = Number(row.value);
    settings[row.key] = Number.isNaN(num) || row.key === 'factory_name' ? row.value : num;
  }

  return {
    settings,
    settingsList: settingsRes.rows,
    sizes: sizesRes.rows.map((r) => r.size_code),
    articles: articlesRes.rows,
    colors: colorsRes.rows,
    inventoryItems: invItemsRes.rows,
    inventoryTransactions: invTxRes.rows,
    upperReceipts: upperReceiptsRes.rows,
    strobelLogs: strobelRes.rows,
    assemblyIssues: assemblyRes.rows,
    insoleMovements: insoleRes.rows,
    finishedGoodsLogs: fgRes.rows,
    dispatchLogs: dispatchRes.rows,
    dispatchInvoices: invoicesRes.rows,
    looseConversions: looseConvRes.rows,
    accounts: accountsRes.rows,
    accountTransactions: accountTxRes.rows,
    dailyExpenses: expensesRes.rows,
    employees: employeesRes.rows,
    salaryPayments: salariesRes.rows,
    employeeAdvances: advancesRes.rows,
    capitalEntries: capitalRes.rows,
    fixedAssets: fixedAssetsRes.rows,
    scrapSales: scrapSalesRes.rows,
  };
}

async function computeErpSnapshot() {
  const raw = await loadAllErpData();
  const { settings, sizes } = raw;
  const activeSizes = sizes.length ? sizes : ['36', '37', '38', '39', '40', '41'];
  const singleSizeSet = new Set(raw.articles.filter((a) => a.is_single_size_packed).map((a) => normKey(a.code)));

  const canonicalColorMap = new Map();
  for (const c of raw.colors) {
    canonicalColorMap.set(normKey(c.name), c.name);
  }
  const canonColor = (c) => canonicalColorMap.get(normKey(c)) || String(c || '').trim();

  // 1. Direct Upper Receipts (pairs)
  let uppersReceivedTotal = 0;
  const uppersReceivedBySize = Object.fromEntries(activeSizes.map((s) => [s, 0]));
  for (const row of raw.upperReceipts) {
    const qty = Number(row.qty_pairs) || 0;
    uppersReceivedTotal += qty;
    if (uppersReceivedBySize[row.size_code] !== undefined) uppersReceivedBySize[row.size_code] += qty;
  }

  // 2. Strobel & Assembly totals
  let strobelOutTotal = 0;
  let strobelInTotal = 0;
  const strobelOutBySize = Object.fromEntries(activeSizes.map((s) => [s, 0]));
  const strobelInBySize = Object.fromEntries(activeSizes.map((s) => [s, 0]));

  for (const row of raw.strobelLogs) {
    const qty = Number(row.qty_pairs) || 0;
    if (row.direction === 'OUT') {
      strobelOutTotal += qty;
      if (strobelOutBySize[row.size_code] !== undefined) strobelOutBySize[row.size_code] += qty;
    } else {
      strobelInTotal += qty;
      if (strobelInBySize[row.size_code] !== undefined) strobelInBySize[row.size_code] += qty;
    }
  }

  let assemblyTotal = 0;
  const assemblyBySize = Object.fromEntries(activeSizes.map((s) => [s, 0]));
  for (const row of raw.assemblyIssues) {
    const qty = Number(row.qty_pairs) || 0;
    assemblyTotal += qty;
    if (assemblyBySize[row.size_code] !== undefined) assemblyBySize[row.size_code] += qty;
  }

  // 3. Insole movements (flexible within Inventory)
  let insoleToPrintTotal = 0;
  let insoleToAsmTotal = 0;
  const insolePrintBySize = Object.fromEntries(activeSizes.map((s) => [s, 0]));
  const insoleAsmBySize = Object.fromEntries(activeSizes.map((s) => [s, 0]));

  for (const row of raw.insoleMovements) {
    const qty = Number(row.qty_insoles) || 0;
    if (row.stage === 'TO_PRINTING') {
      insoleToPrintTotal += qty;
      if (insolePrintBySize[row.size_code] !== undefined) insolePrintBySize[row.size_code] += qty;
    } else {
      insoleToAsmTotal += qty;
      if (insoleAsmBySize[row.size_code] !== undefined) insoleAsmBySize[row.size_code] += qty;
    }
  }

  // 4. Inventory Summary (flexible categories, no upper cartons/bags!)
  const txInByItem = new Map();
  const txOutByItem = new Map();
  for (const tx of raw.inventoryTransactions) {
    const qty = Number(tx.qty) || 0;
    if (tx.tx_type === 'IN') {
      txInByItem.set(tx.item_id, (txInByItem.get(tx.item_id) || 0) + qty);
    } else {
      txOutByItem.set(tx.item_id, (txOutByItem.get(tx.item_id) || 0) + qty);
    }
  }

  let insolePacketsIn = 0;
  let insolePacketsManualOut = 0;
  let ueInnerOut = 0;
  let ueOuterOut = 0;

  const inventorySummary = raw.inventoryItems.map((item) => {
    const totalIn = Number((txInByItem.get(item.id) || 0).toFixed(2));
    const manualOut = Number((txOutByItem.get(item.id) || 0).toFixed(2));
    let effectiveOut = manualOut;

    if (item.is_insole_packet) {
      insolePacketsIn += totalIn;
      insolePacketsManualOut += manualOut;
    }

    if (normKey(item.name) === 'ue inner') ueInnerOut += manualOut;
    if (normKey(item.name) === 'ue outer') ueOuterOut += manualOut;

    const remaining = Number((totalIn - effectiveOut).toFixed(2));
    const minLvl = item.min_level !== null ? Number(item.min_level) : null;
    let status = 'OK';
    if (remaining <= 0) status = 'OUT OF STOCK';
    else if (minLvl !== null && remaining <= minLvl) status = 'LOW';

    return {
      ...item,
      category: item.category || 'General Store',
      total_in: totalIn,
      manual_out: manualOut,
      out: effectiveOut,
      remaining,
      status,
    };
  });

  // 5. Insole 3-State Summary by Size
  const insolesReceivedTotal = insolePacketsIn * settings.insoles_per_packet;
  const receivedPerSize = insolesReceivedTotal / activeSizes.length;
  const insoleBySize = activeSizes.map((size) => {
    const received = Number(receivedPerSize.toFixed(2));
    const sentToPrinting = insolePrintBySize[size] || 0;
    const sentToAssembly = insoleAsmBySize[size] || 0;
    const inStoreRaw = Number((received - sentToPrinting).toFixed(2));
    const atPrinting = Number((sentToPrinting - sentToAssembly).toFixed(2));
    const atAssembly = sentToAssembly;
    let status = 'OK';
    if (inStoreRaw < 0 || atPrinting < 0) status = 'CHECK: below zero';
    else if (inStoreRaw === 0) status = 'Raw store empty';

    return {
      size,
      received,
      sent_to_printing: sentToPrinting,
      sent_to_assembly: sentToAssembly,
      in_store_raw: inStoreRaw,
      at_printing: atPrinting,
      at_assembly: atAssembly,
      status,
    };
  });

  // 6. Finished Goods & Dispatch enriched rows
  const finishedGoodsEnriched = raw.finishedGoodsLogs.map((r) => computeCartonRow(r, settings, singleSizeSet));
  const dispatchEnriched = raw.dispatchLogs.map((r) => {
    const computed = computeCartonRow(r, settings, singleSizeSet);
    const rate = r.unit_rate !== null && r.unit_rate !== undefined ? Number(r.unit_rate) : null;
    return {
      ...computed,
      unit_rate: rate,
      sale_amount: rate !== null ? Number((rate * computed.total_pairs).toFixed(2)) : null,
    };
  });

  const packedTotalCartons = finishedGoodsEnriched.reduce((s, r) => s + Number(r.cartons), 0);
  const packedTotalPairs = finishedGoodsEnriched.reduce((s, r) => s + r.total_pairs, 0);
  const packedLoosePairs = finishedGoodsEnriched
    .filter((r) => r.packing_mode === 'loose')
    .reduce((s, r) => s + r.total_pairs, 0);

  const dispatchedSalesLogs = dispatchEnriched.filter((r) => !r.is_sample);
  const sampleLogs = dispatchEnriched.filter((r) => r.is_sample);

  const dispatchedTotalCartons = dispatchedSalesLogs.reduce((s, r) => s + Number(r.cartons), 0);
  const dispatchedTotalPairs = dispatchedSalesLogs.reduce((s, r) => s + r.total_pairs, 0);
  const dispatchedLoosePairs = dispatchedSalesLogs
    .filter((r) => r.packing_mode === 'loose')
    .reduce((s, r) => s + r.total_pairs, 0);
  const sampleTotalPairs = sampleLogs.reduce((s, r) => s + r.total_pairs, 0);
  const totalSalesAmount = raw.dispatchInvoices.length
    ? raw.dispatchInvoices.reduce((s, inv) => s + Number(inv.grand_total || 0), 0)
    : dispatchedSalesLogs.reduce((s, r) => s + (r.sale_amount || 0), 0);

  // Customer summary for Sale / Dispatch module
  const customerMap = new Map();
  for (const r of dispatchEnriched) {
    const custName = (r.customer_remarks || 'Walk-in / Unspecified').trim();
    if (!customerMap.has(custName)) {
      customerMap.set(custName, {
        customer: custName,
        shipments: 0,
        cartons: 0,
        pairs: 0,
        loose_pairs: 0,
        sale_amount: 0,
        last_date: r.dispatch_date,
      });
    }
    const c = customerMap.get(custName);
    c.shipments += 1;
    c.cartons += r.cartons;
    c.pairs += r.total_pairs;
    if (r.packing_mode === 'loose') c.loose_pairs += r.total_pairs;
    c.sale_amount += r.sale_amount || 0;
    if (String(r.dispatch_date) > String(c.last_date)) c.last_date = r.dispatch_date;
  }
  const customerSummary = Array.from(customerMap.values()).sort((a, b) => b.pairs - a.pairs);

  // Quality A/B/C & Size breakdown in store
  const grades = ['A', 'B', 'C'];
  const qualitySummary = {};
  const sizeByGrade = Object.fromEntries(activeSizes.map((s) => [s, { A: 0, B: 0, C: 0, total: 0 }]));

  for (const g of grades) {
    qualitySummary[g] = {
      grade: g,
      regular_cartons: 0,
      cut_size_cartons: 0,
      loose_pairs: 0,
      total_cartons: 0,
      total_pairs: 0,
      share: 0,
    };
  }

  for (const r of finishedGoodsEnriched) {
    const q = qualitySummary[r.grade];
    if (!q) continue;
    if (r.packing_mode === 'loose') q.loose_pairs += r.total_pairs;
    else if (r.carton_type === 'Regular') q.regular_cartons += r.cartons;
    else q.cut_size_cartons += r.cartons;
    q.total_cartons += r.cartons;
    q.total_pairs += r.total_pairs;
    for (const s of activeSizes) {
      sizeByGrade[s][r.grade] += r.pairs_by_size[s] || 0;
    }
  }

  for (const r of dispatchEnriched) {
    const q = qualitySummary[r.grade];
    if (!q) continue;
    if (r.packing_mode === 'loose') q.loose_pairs -= r.total_pairs;
    else if (r.carton_type === 'Regular') q.regular_cartons -= r.cartons;
    else q.cut_size_cartons -= r.cartons;
    q.total_cartons -= r.cartons;
    q.total_pairs -= r.total_pairs;
    for (const s of activeSizes) {
      sizeByGrade[s][r.grade] -= r.pairs_by_size[s] || 0;
    }
  }

  const totalFinishedPairsInStore = packedTotalPairs - dispatchedTotalPairs;
  for (const g of grades) {
    qualitySummary[g].share = totalFinishedPairsInStore > 0 ? qualitySummary[g].total_pairs / totalFinishedPairsInStore : 0;
  }
  for (const s of activeSizes) {
    sizeByGrade[s].total = sizeByGrade[s].A + sizeByGrade[s].B + sizeByGrade[s].C;
  }

  // 7. Pipeline built dynamically from all active Article x Color combinations across receipts & production
  const artColKeys = new Map();
  const registerArtCol = (art, col) => {
    const cName = canonColor(col);
    const k = `${normKey(art)}|${normKey(cName)}`;
    if (!artColKeys.has(k)) {
      artColKeys.set(k, { article_code: String(art).trim(), color_name: cName });
    }
  };

  const makeLedgerMap = () => new Map();
  const receivedMap = makeLedgerMap();
  const strobelOutMap = makeLedgerMap();
  const strobelInMap = makeLedgerMap();
  const assemblyMap = makeLedgerMap();
  const packedMap = makeLedgerMap();
  const dispatchedMap = makeLedgerMap();

  const addMap = (map, k, v) => map.set(k, (map.get(k) || 0) + v);
  const fullKey = (art, col, size) => `${normKey(art)}|${normKey(col)}|${size}`;

  for (const r of raw.upperReceipts) {
    registerArtCol(r.article_code, r.color_name);
    addMap(receivedMap, fullKey(r.article_code, r.color_name, r.size_code), Number(r.qty_pairs) || 0);
  }

  for (const r of raw.strobelLogs) {
    registerArtCol(r.article_code, r.color_name);
    const k = fullKey(r.article_code, r.color_name, r.size_code);
    const q = Number(r.qty_pairs) || 0;
    if (r.direction === 'OUT') addMap(strobelOutMap, k, q);
    else addMap(strobelInMap, k, q);
  }

  for (const r of raw.assemblyIssues) {
    registerArtCol(r.article_code, r.color_name);
    const k = fullKey(r.article_code, r.color_name, r.size_code);
    addMap(assemblyMap, k, Number(r.qty_pairs) || 0);
  }

  for (const r of finishedGoodsEnriched) {
    registerArtCol(r.article_code, r.color_name);
    for (const s of activeSizes) {
      const q = r.pairs_by_size[s] || 0;
      if (q > 0) addMap(packedMap, fullKey(r.article_code, r.color_name, s), q);
    }
  }

  for (const r of dispatchEnriched) {
    registerArtCol(r.article_code, r.color_name);
    for (const s of activeSizes) {
      const q = r.pairs_by_size[s] || 0;
      if (q > 0) addMap(dispatchedMap, fullKey(r.article_code, r.color_name, s), q);
    }
  }

  const sortedArtCols = Array.from(artColKeys.values()).sort(
    (a, b) => a.article_code.localeCompare(b.article_code) || a.color_name.localeCompare(b.color_name)
  );

  const pipelineRows = [];
  let stageOverPreviousCount = 0;

  for (const ac of sortedArtCols) {
    for (const s of activeSizes) {
      const k = fullKey(ac.article_code, ac.color_name, s);
      const receivedRaw = receivedMap.get(k) || 0;
      const sentToStrobel = strobelOutMap.get(k) || 0;
      const rawInStore = receivedRaw - sentToStrobel;
      // Sending to Strobel = Strobled (no separate return entry needed)
      const backFromStrobel = sentToStrobel;
      const atStrobelNow = 0;
      const sentToAssembly = assemblyMap.get(k) || 0;
      const readyInStore = backFromStrobel - sentToAssembly;
      const packed = packedMap.get(k) || 0;
      const atAssemblyNow = sentToAssembly - packed;
      const dispatched = dispatchedMap.get(k) || 0;
      const finishedInStore = packed - dispatched;

      let status = 'Raw in store';
      if (atStrobelNow < 0 || readyInStore < 0 || atAssemblyNow < 0 || finishedInStore < 0) {
        status = 'CHECK: stage > previous';
        stageOverPreviousCount++;
      } else if (sentToStrobel === 0 && packed === 0 && dispatched === 0) {
        status = receivedRaw > 0 ? 'Raw in store' : 'Not started';
      } else if (atStrobelNow > 0) {
        status = 'At Strobel';
      } else if (readyInStore > 0) {
        status = 'Ready for assembly';
      } else if (atAssemblyNow > 0) {
        status = 'At assembly';
      } else if (finishedInStore > 0) {
        status = 'Finished in store';
      } else {
        status = 'Dispatched';
      }

      pipelineRows.push({
        article_code: ac.article_code,
        color_name: ac.color_name,
        size_code: s,
        received_raw: receivedRaw,
        raw_in_store: rawInStore,
        sent_to_strobel: sentToStrobel,
        back_from_strobel: backFromStrobel,
        at_strobel_now: atStrobelNow,
        ready_in_store: readyInStore,
        sent_to_assembly: sentToAssembly,
        at_assembly_now: atAssemblyNow,
        packed,
        dispatched,
        finished_in_store: finishedInStore,
        status,
      });
    }
  }

  // 8. Article x Colour (Produced, Dispatched, Remaining in dozens & pairs)
  const artColMap = new Map();
  const ensureArtCol = (art, col) => {
    const cName = canonColor(col);
    const key = `${art}|${cName}`;
    if (!artColMap.has(key)) {
      artColMap.set(key, {
        article_code: art,
        color_name: cName,
        packed_cartons: 0,
        dispatched_cartons: 0,
        packed_pairs: 0,
        dispatched_pairs: 0,
      });
    }
    return artColMap.get(key);
  };

  for (const r of finishedGoodsEnriched) {
    const item = ensureArtCol(r.article_code, r.color_name);
    item.packed_cartons += r.cartons;
    item.packed_pairs += r.total_pairs;
  }
  for (const r of dispatchEnriched) {
    const item = ensureArtCol(r.article_code, r.color_name);
    item.dispatched_cartons += r.cartons;
    item.dispatched_pairs += r.total_pairs;
  }

  const pairsPerDozen = settings.pairs_per_finished_carton || 12;
  const articleColorMatrix = Array.from(artColMap.values())
    .map((x) => ({
      ...x,
      remaining_cartons: x.packed_cartons - x.dispatched_cartons,
      remaining_pairs: x.packed_pairs - x.dispatched_pairs,
      produced_dozens: Number((x.packed_pairs / pairsPerDozen).toFixed(2)),
      dispatched_dozens: Number((x.dispatched_pairs / pairsPerDozen).toFixed(2)),
      remaining_dozens: Number(((x.packed_pairs - x.dispatched_pairs) / pairsPerDozen).toFixed(2)),
      dispatched_pct: x.packed_pairs > 0 ? x.dispatched_pairs / x.packed_pairs : 0,
    }))
    .sort((a, b) => a.article_code.localeCompare(b.article_code) || a.color_name.localeCompare(b.color_name));

  const byArticleMap = new Map();
  for (const row of articleColorMatrix) {
    if (!byArticleMap.has(row.article_code)) {
      byArticleMap.set(row.article_code, {
        article_code: row.article_code,
        packed_cartons: 0,
        dispatched_cartons: 0,
        remaining_cartons: 0,
        packed_pairs: 0,
        dispatched_pairs: 0,
        remaining_pairs: 0,
        colors: {},
      });
    }
    const a = byArticleMap.get(row.article_code);
    a.packed_cartons += row.packed_cartons;
    a.dispatched_cartons += row.dispatched_cartons;
    a.remaining_cartons += row.remaining_cartons;
    a.packed_pairs += row.packed_pairs;
    a.dispatched_pairs += row.dispatched_pairs;
    a.remaining_pairs += row.remaining_pairs;
    a.colors[row.color_name] = {
      produced_dozens: row.produced_dozens,
      dispatched_dozens: row.dispatched_dozens,
      remaining_dozens: row.remaining_dozens,
    };
  }
  const byArticleSummary = Array.from(byArticleMap.values()).map((a) => ({
    ...a,
    dispatched_pct: a.packed_pairs > 0 ? a.dispatched_pairs / a.packed_pairs : 0,
  }));

  // 9. Dashboard Uppers stages & By-Size summary (Sending to Strobel = Strobled)
  const uppersStages = {
    received_total_pairs: uppersReceivedTotal,
    raw_in_store_pairs: uppersReceivedTotal - strobelOutTotal,
    at_strobel_pairs: 0,
    sent_to_strobel_pairs: strobelOutTotal,
    back_from_strobel_pairs: strobelOutTotal,
    strobel_done_in_store_pairs: strobelOutTotal - assemblyTotal,
    at_assembly_pairs: assemblyTotal - packedTotalPairs,
    sent_to_assembly_pairs: assemblyTotal,
    packed_pairs: packedTotalPairs,
    finished_in_store_pairs: totalFinishedPairsInStore,
    finished_cartons_eq: Number((totalFinishedPairsInStore / settings.pairs_per_finished_carton).toFixed(1)),
  };

  const packedBySizeTotal = Object.fromEntries(activeSizes.map((s) => [s, 0]));
  const dispatchedBySizeTotal = Object.fromEntries(activeSizes.map((s) => [s, 0]));
  for (const r of finishedGoodsEnriched) {
    for (const s of activeSizes) packedBySizeTotal[s] += r.pairs_by_size[s] || 0;
  }
  for (const r of dispatchEnriched) {
    for (const s of activeSizes) dispatchedBySizeTotal[s] += r.pairs_by_size[s] || 0;
  }

  const dashboardBySize = activeSizes.map((s) => {
    const uppersReceived = uppersReceivedBySize[s] || 0;
    const uppersRawInStore = uppersReceived - (strobelOutBySize[s] || 0);
    const uppersAtStrobel = 0;
    const uppersReadyInStore = (strobelOutBySize[s] || 0) - (assemblyBySize[s] || 0);
    const uppersAtAssembly = (assemblyBySize[s] || 0) - (packedBySizeTotal[s] || 0);
    const finishedInStore = (packedBySizeTotal[s] || 0) - (dispatchedBySizeTotal[s] || 0);
    const insRow = insoleBySize.find((x) => x.size === s);
    const insolesSentToAsm = insRow ? insRow.sent_to_assembly : 0;

    return {
      size: s,
      uppers_received: uppersReceived,
      uppers_raw_in_store: uppersRawInStore,
      uppers_at_strobel: uppersAtStrobel,
      uppers_ready_in_store: uppersReadyInStore,
      uppers_at_assembly: uppersAtAssembly,
      finished_in_store: finishedInStore,
      insoles_in_store: insRow ? insRow.in_store_raw : 0,
      insoles_at_printing: insRow ? insRow.at_printing : 0,
      insoles_at_assembly: insolesSentToAsm,
      status: insRow ? insRow.status : 'OK',
    };
  });

  // 10. Automated Health Checks
  const insoleBelowZeroCount = insoleBySize.filter((r) => r.in_store_raw < 0 || r.at_printing < 0).length;
  const finishedBelowZeroCount =
    Object.values(qualitySummary).filter((q) => q.total_pairs < 0).length +
    Object.values(sizeByGrade).filter((sg) => sg.total < 0).length;
  const fgOrDispatchAttention =
    finishedGoodsEnriched.filter((r) => r.check_status !== 'OK').length +
    dispatchEnriched.filter((r) => r.check_status !== 'OK').length;
  const lowOrOutCount = inventorySummary.filter((i) => i.status === 'LOW' || i.status === 'OUT OF STOCK').length;

  const checks = [
    {
      id: 'insole_packets_manual_out',
      label: 'Insole Packet out typed in Store Out (not counted)',
      value: insolePacketsManualOut,
      result: insolePacketsManualOut > 0 ? 'CHECK' : 'OK',
      what_to_do: 'Log insole stage issues inside Inventory → Insoles & Stage Tracking.',
    },
    {
      id: 'stage_gt_previous',
      label: 'Production lines where a stage exceeds the stage before',
      value: stageOverPreviousCount,
      result: stageOverPreviousCount > 0 ? 'CHECK' : 'OK',
      what_to_do: 'Filter Status on Production → Pipeline to locate them.',
    },
    {
      id: 'insole_below_zero',
      label: 'Insole states below zero',
      value: insoleBelowZeroCount,
      result: insoleBelowZeroCount > 0 ? 'CHECK' : 'OK',
      what_to_do: 'More insoles moved than available in the previous stage.',
    },
    {
      id: 'finished_below_zero',
      label: 'Finished stock below zero (grade or size)',
      value: finishedBelowZeroCount,
      result: finishedBelowZeroCount > 0 ? 'CHECK' : 'OK',
      what_to_do: 'More shoes dispatched than packed for that grade or size.',
    },
    {
      id: 'fg_dispatch_attention',
      label: 'Finished Goods / Dispatch rows needing attention',
      value: fgOrDispatchAttention,
      result: fgOrDispatchAttention > 0 ? 'CHECK' : 'OK',
      what_to_do: `Check cut-size cartons that do not total ${settings.pairs_per_finished_carton} pairs.`,
    },
    {
      id: 'ue_inner_diff',
      label: 'UE Inner issued − pairs packed',
      value: ueInnerOut - packedTotalPairs,
      result: 'INFO',
      what_to_do: 'Info: UE Inner issued to packing vs pairs packed.',
    },
    {
      id: 'ue_outer_diff',
      label: 'UE Outer issued − cartons packed',
      value: ueOuterOut - packedTotalCartons,
      result: 'INFO',
      what_to_do: 'Info: UE Outer issued vs cartons packed.',
    },
    {
      id: 'inventory_low_out',
      label: 'Inventory items LOW or OUT OF STOCK',
      value: lowOrOutCount,
      result: lowOrOutCount > 0 ? 'REVIEW' : 'OK',
      what_to_do: 'Review Store Stock Alerts in the Inventory module.',
    },
  ];

  const insolesSummary = {
    received_total: insolesReceivedTotal,
    received_packets: insolePacketsIn,
    in_store_raw: insolesReceivedTotal - insoleToPrintTotal,
    in_store_packets: Number(((insolesReceivedTotal - insoleToPrintTotal) / settings.insoles_per_packet).toFixed(2)),
    at_printing: insoleToPrintTotal - insoleToAsmTotal,
    at_printing_packets: Number(((insoleToPrintTotal - insoleToAsmTotal) / settings.insoles_per_packet).toFixed(2)),
    at_assembly: insoleToAsmTotal,
    at_assembly_packets: Number((insoleToAsmTotal / settings.insoles_per_packet).toFixed(2)),
    by_size: insoleBySize,
  };

  // Strobel summary (Sent to Strobel = Strobled) by Article x Colour x Size
  const strobelAggMap = new Map();
  for (const row of raw.strobelLogs) {
    if (row.direction !== 'OUT') continue;
    const col = canonColor(row.color_name);
    const key = `${row.article_code}|${col}|${row.size_code}`;
    if (!strobelAggMap.has(key)) {
      strobelAggMap.set(key, {
        article_code: row.article_code,
        color_name: col,
        size_code: row.size_code,
        strobled_pairs: 0,
      });
    }
    strobelAggMap.get(key).strobled_pairs += Number(row.qty_pairs) || 0;
  }
  const strobelSummary = Array.from(strobelAggMap.values()).sort(
    (a, b) => a.article_code.localeCompare(b.article_code) || a.color_name.localeCompare(b.color_name) || a.size_code.localeCompare(b.size_code)
  );

  // Regular Cartons Stock vs Cut-Size & Loose Pairs Stock (Article x Colour)
  const regularStockMap = new Map();
  const cutLooseStockMap = new Map();

  const ensureRegular = (art, col) => {
    const c = canonColor(col);
    const k = `${art}|${c}`;
    if (!regularStockMap.has(k)) {
      regularStockMap.set(k, {
        article_code: art,
        color_name: c,
        packed_cartons: 0,
        dispatched_cartons: 0,
        available_cartons: 0,
        packed_pairs: 0,
        dispatched_pairs: 0,
        available_pairs: 0,
      });
    }
    return regularStockMap.get(k);
  };

  const ensureCutLoose = (art, col) => {
    const c = canonColor(col);
    const k = `${art}|${c}`;
    if (!cutLooseStockMap.has(k)) {
      const zeroSizes = Object.fromEntries(activeSizes.map((s) => [s, 0]));
      cutLooseStockMap.set(k, {
        article_code: art,
        color_name: c,
        cut_cartons_packed: 0,
        cut_cartons_dispatched: 0,
        cut_cartons_available: 0,
        loose_pairs_packed: 0,
        loose_pairs_dispatched: 0,
        available_by_size: { ...zeroSizes },
        packed_pairs: 0,
        dispatched_pairs: 0,
        available_pairs: 0,
      });
    }
    return cutLooseStockMap.get(k);
  };

  for (const r of finishedGoodsEnriched) {
    if (r.carton_type === 'Regular') {
      const it = ensureRegular(r.article_code, r.color_name);
      it.packed_cartons += r.cartons;
      it.packed_pairs += r.total_pairs;
    } else {
      const it = ensureCutLoose(r.article_code, r.color_name);
      if (r.packing_mode === 'cut_size') it.cut_cartons_packed += r.cartons;
      else it.loose_pairs_packed += r.total_pairs;
      it.packed_pairs += r.total_pairs;
      for (const s of activeSizes) it.available_by_size[s] += r.pairs_by_size[s] || 0;
    }
  }

  for (const r of dispatchEnriched) {
    if (r.carton_type === 'Regular') {
      const it = ensureRegular(r.article_code, r.color_name);
      it.dispatched_cartons += r.cartons;
      it.dispatched_pairs += r.total_pairs;
    } else {
      const it = ensureCutLoose(r.article_code, r.color_name);
      if (r.packing_mode === 'cut_size') it.cut_cartons_dispatched += r.cartons;
      else it.loose_pairs_dispatched += r.total_pairs;
      it.dispatched_pairs += r.total_pairs;
      for (const s of activeSizes) it.available_by_size[s] -= r.pairs_by_size[s] || 0;
    }
  }

  // Apply loose -> complete carton conversions (+1 regular carton, -12 loose pairs)
  for (const conv of raw.looseConversions) {
    const regIt = ensureRegular(conv.article_code, conv.color_name);
    regIt.packed_cartons += 1;
    regIt.packed_pairs += 12;

    const clIt = ensureCutLoose(conv.article_code, conv.color_name);
    const convPairs =
      (Number(conv.p_36) || 0) + (Number(conv.p_37) || 0) + (Number(conv.p_38) || 0) +
      (Number(conv.p_39) || 0) + (Number(conv.p_40) || 0) + (Number(conv.p_41) || 0);
    clIt.loose_pairs_packed -= convPairs;
    clIt.packed_pairs -= convPairs;
    clIt.available_by_size['36'] -= Number(conv.p_36) || 0;
    clIt.available_by_size['37'] -= Number(conv.p_37) || 0;
    clIt.available_by_size['38'] -= Number(conv.p_38) || 0;
    clIt.available_by_size['39'] -= Number(conv.p_39) || 0;
    clIt.available_by_size['40'] -= Number(conv.p_40) || 0;
    clIt.available_by_size['41'] -= Number(conv.p_41) || 0;

    const q = qualitySummary[conv.grade || 'A'];
    if (q) {
      q.regular_cartons += 1;
      q.loose_pairs -= convPairs;
      q.total_cartons += 1;
    }
  }

  // Build Loose Pairs Available by Article x Colour x Grade (for converting to 12-pair complete cartons)
  const looseGradeMap = new Map();
  const ensureLooseGrade = (art, col, grade) => {
    const c = canonColor(col);
    const g = grade || 'A';
    const k = `${art}|${c}|${g}`;
    if (!looseGradeMap.has(k)) {
      looseGradeMap.set(k, {
        article_code: art,
        color_name: c,
        grade: g,
        p_36: 0, p_37: 0, p_38: 0, p_39: 0, p_40: 0, p_41: 0,
        total_pairs: 0,
      });
    }
    return looseGradeMap.get(k);
  };
  for (const r of finishedGoodsEnriched) {
    if (r.packing_mode !== 'loose') continue;
    const it = ensureLooseGrade(r.article_code, r.color_name, r.grade);
    for (const s of activeSizes) it[`p_${s}`] += r.pairs_by_size[s] || 0;
  }
  for (const r of dispatchEnriched) {
    if (r.packing_mode !== 'loose') continue;
    const it = ensureLooseGrade(r.article_code, r.color_name, r.grade);
    for (const s of activeSizes) it[`p_${s}`] -= r.pairs_by_size[s] || 0;
  }
  for (const conv of raw.looseConversions) {
    const it = ensureLooseGrade(conv.article_code, conv.color_name, conv.grade);
    for (const s of activeSizes) it[`p_${s}`] -= Number(conv[`p_${s}`]) || 0;
  }
  const loosePairsAvailable = Array.from(looseGradeMap.values())
    .map((x) => {
      const total = x.p_36 + x.p_37 + x.p_38 + x.p_39 + x.p_40 + x.p_41;
      const canMakeCarton = total >= 12 && activeSizes.every((s) => x[`p_${s}`] >= 1);
      return { ...x, total_pairs: total, can_make_carton: canMakeCarton };
    })
    .filter((x) => x.total_pairs !== 0)
    .sort((a, b) => a.article_code.localeCompare(b.article_code) || a.color_name.localeCompare(b.color_name) || a.grade.localeCompare(b.grade));

  // Build Invoices list with lines
  const linesByInv = new Map();
  for (const r of dispatchEnriched) {
    if (!r.invoice_no) continue;
    if (!linesByInv.has(r.invoice_no)) linesByInv.set(r.invoice_no, []);
    linesByInv.get(r.invoice_no).push(r);
  }
  const invoices = raw.dispatchInvoices.map((inv) => ({
    ...inv,
    discount_per_pair: Number(inv.discount_per_pair || 0),
    subtotal: Number(inv.subtotal || 0),
    total_discount: Number(inv.total_discount || 0),
    grand_total: Number(inv.grand_total || 0),
    lines: linesByInv.get(inv.invoice_no) || [],
  }));

  // Group Dispatch by Gate Pass (or Date + Party if no Gate Pass) & Article
  const gpGroupMap = new Map();
  for (const r of dispatchedSalesLogs) {
    const gp = (r.gate_pass_no || '').trim();
    const party = (r.customer_remarks || 'Unspecified').trim();
    const dateStr = String(r.dispatch_date).slice(0, 10);
    const key = `${gp || dateStr}|${r.invoice_no || ''}|${party}|${r.article_code}`;
    if (!gpGroupMap.has(key)) {
      gpGroupMap.set(key, {
        key,
        dispatch_date: r.dispatch_date,
        gate_pass_no: gp,
        invoice_no: r.invoice_no || '',
        customer: party,
        article_code: r.article_code,
        total_cartons: 0,
        total_pairs: 0,
        colors: [],
        lines: [],
      });
    }
    const grp = gpGroupMap.get(key);
    grp.total_cartons += r.cartons;
    grp.total_pairs += r.total_pairs;
    grp.colors.push({ color_name: r.color_name, grade: r.grade, cartons: r.cartons, pairs: r.total_pairs, mode: r.carton_type });
    grp.lines.push(r);
  }
  const groupedDispatch = Array.from(gpGroupMap.values());

  const regularStock = Array.from(regularStockMap.values())
    .map((x) => ({
      ...x,
      available_cartons: x.packed_cartons - x.dispatched_cartons,
      available_pairs: x.packed_pairs - x.dispatched_pairs,
    }))
    .sort((a, b) => a.article_code.localeCompare(b.article_code) || a.color_name.localeCompare(b.color_name));

  const cutLooseStock = Array.from(cutLooseStockMap.values())
    .map((x) => ({
      ...x,
      cut_cartons_available: x.cut_cartons_packed - x.cut_cartons_dispatched,
      loose_pairs_available: x.loose_pairs_packed - x.loose_pairs_dispatched,
      available_pairs: x.packed_pairs - x.dispatched_pairs,
    }))
    .sort((a, b) => a.article_code.localeCompare(b.article_code) || a.color_name.localeCompare(b.color_name));

  // 11. Accounts Module (Customers & Vendors with automatic invoice linking)
  const customerAccountsMap = new Map();
  const vendorAccountsMap = new Map();

  for (const acc of raw.accounts || []) {
    const k = normKey(acc.name);
    const base = {
      id: acc.id,
      account_type: acc.account_type,
      name: acc.name,
      contact: acc.contact || '',
      address: acc.address || '',
      opening_balance: Number(acc.opening_balance) || 0,
      notes: acc.notes || '',
      is_auto_linked: false,
      invoices_count: 0,
      total_invoiced: 0,
      total_paid: 0,
      total_adjustments: 0,
      last_activity: null,
    };
    if (acc.account_type === 'CUSTOMER') customerAccountsMap.set(k, base);
    else vendorAccountsMap.set(k, base);
  }

  for (const inv of invoices) {
    const k = normKey(inv.customer_name);
    if (!k) continue;
    if (!customerAccountsMap.has(k)) {
      customerAccountsMap.set(k, {
        id: null,
        account_type: 'CUSTOMER',
        name: inv.customer_name,
        contact: inv.customer_contact || '',
        address: inv.customer_address || '',
        opening_balance: 0,
        notes: 'Auto-linked from Sale Invoices',
        is_auto_linked: true,
        invoices_count: 0,
        total_invoiced: 0,
        total_paid: 0,
        total_adjustments: 0,
        last_activity: null,
      });
    }
    const c = customerAccountsMap.get(k);
    c.invoices_count += 1;
    c.total_invoiced += Number(inv.grand_total) || 0;
    if (!c.contact && inv.customer_contact) c.contact = inv.customer_contact;
    if (!c.address && inv.customer_address) c.address = inv.customer_address;
    if (!c.last_activity || String(inv.dispatch_date) > String(c.last_activity)) {
      c.last_activity = inv.dispatch_date;
    }
  }

  for (const tx of raw.accountTransactions || []) {
    const k = normKey(tx.account_name);
    const targetMap = tx.account_type === 'CUSTOMER' ? customerAccountsMap : vendorAccountsMap;
    const acc = targetMap.get(k);
    if (!acc) continue;
    const amt = Number(tx.amount) || 0;
    if (tx.tx_type === 'BILL') {
      acc.invoices_count += 1;
      acc.total_invoiced += amt;
    } else if (tx.tx_type === 'PAYMENT') {
      acc.total_paid += amt;
    } else if (tx.tx_type === 'ADJUSTMENT' || tx.tx_type === 'RETURN') {
      acc.total_adjustments += amt;
    }
    if (!acc.last_activity || String(tx.tx_date) > String(acc.last_activity)) {
      acc.last_activity = tx.tx_date;
    }
  }

  const customerAccounts = Array.from(customerAccountsMap.values())
    .map((c) => {
      const balance = Number((c.opening_balance + c.total_invoiced - c.total_paid - c.total_adjustments).toFixed(2));
      return {
        ...c,
        total_invoiced: Number(c.total_invoiced.toFixed(2)),
        total_paid: Number(c.total_paid.toFixed(2)),
        total_adjustments: Number(c.total_adjustments.toFixed(2)),
        balance,
        status: balance > 0 ? 'RECEIVABLE' : balance < 0 ? 'ADVANCE' : 'SETTLED',
      };
    })
    .sort((a, b) => b.balance - a.balance || a.name.localeCompare(b.name));

  const vendorAccounts = Array.from(vendorAccountsMap.values())
    .map((v) => {
      const balance = Number((v.opening_balance + v.total_invoiced - v.total_paid - v.total_adjustments).toFixed(2));
      return {
        ...v,
        total_invoiced: Number(v.total_invoiced.toFixed(2)),
        total_paid: Number(v.total_paid.toFixed(2)),
        total_adjustments: Number(v.total_adjustments.toFixed(2)),
        balance,
        status: balance > 0 ? 'PAYABLE' : balance < 0 ? 'ADVANCE' : 'SETTLED',
      };
    })
    .sort((a, b) => b.balance - a.balance || a.name.localeCompare(b.name));

  const accountsSummary = {
    customer_count: customerAccounts.length,
    vendor_count: vendorAccounts.length,
    total_customer_invoiced: Number(customerAccounts.reduce((s, c) => s + c.total_invoiced, 0).toFixed(2)),
    total_customer_paid: Number(customerAccounts.reduce((s, c) => s + c.total_paid, 0).toFixed(2)),
    total_receivable: Number(customerAccounts.reduce((s, c) => s + Math.max(0, c.balance), 0).toFixed(2)),
    total_vendor_billed: Number(vendorAccounts.reduce((s, v) => s + v.total_invoiced, 0).toFixed(2)),
    total_vendor_paid: Number(vendorAccounts.reduce((s, v) => s + v.total_paid, 0).toFixed(2)),
    total_payable: Number(vendorAccounts.reduce((s, v) => s + Math.max(0, v.balance), 0).toFixed(2)),
  };

  const todayStr = new Date().toISOString().slice(0, 10);
  const monthStr = todayStr.slice(0, 7);
  const expenses = raw.dailyExpenses || [];
  const employees = raw.employees || [];
  const salaries = raw.salaryPayments || [];
  const advances = raw.employeeAdvances || [];
  const capitalEntries = raw.capitalEntries || [];
  const fixedAssets = raw.fixedAssets || [];
  const scrapSales = raw.scrapSales || [];
  const scrapPaidTotal = Number(
    scrapSales.filter((s) => s.received_status === 'PAID').reduce((sum, s) => sum + Number(s.amount || 0), 0).toFixed(2)
  );
  const scrapSalesTotal = Number(
    scrapSales.reduce((sum, s) => sum + Number(s.amount || 0), 0).toFixed(2)
  );

  const advancesMonthTotal = Number(
    advances.filter((a) => String(a.pay_month) === monthStr).reduce((s, a) => s + Number(a.amount || 0), 0).toFixed(2)
  );
  const advancesTotal = Number(advances.reduce((s, a) => s + Number(a.amount || 0), 0).toFixed(2));
  const salariesPaidTotal = Number(salaries.reduce((s, p) => s + Number(p.net_paid || 0), 0).toFixed(2));
  const expensesTotal = Number(expenses.reduce((s, e) => s + Number(e.amount || 0), 0).toFixed(2));

  const capitalInvested = Number(
    capitalEntries.filter((c) => c.entry_type === 'CAPITAL_IN').reduce((s, c) => s + Number(c.amount || 0), 0).toFixed(2)
  );
  const capitalDrawings = Number(
    capitalEntries.filter((c) => c.entry_type === 'DRAWINGS').reduce((s, c) => s + Number(c.amount || 0), 0).toFixed(2)
  );
  const netCapital = Number((capitalInvested - capitalDrawings).toFixed(2));

  const fixedAssetsValue = Number(
    fixedAssets.reduce((s, a) => s + Number(a.cost_pkr || 0) * (Number(a.qty) || 1), 0).toFixed(2)
  );
  const cashInflows = Number((capitalInvested + accountsSummary.total_customer_paid + scrapPaidTotal).toFixed(2));
  const cashOutflows = Number(
    (capitalDrawings + accountsSummary.total_vendor_paid + expensesTotal + salariesPaidTotal + advancesTotal + fixedAssetsValue).toFixed(2)
  );
  const cashAndBank = Number((cashInflows - cashOutflows).toFixed(2));
  const accountsReceivable = accountsSummary.total_receivable;
  const totalAssets = Number((cashAndBank + accountsReceivable + fixedAssetsValue).toFixed(2));

  const accountsPayable = accountsSummary.total_payable;
  const totalStaffCost = Number((salariesPaidTotal + advancesTotal).toFixed(2));
  const netProfitRetained = Number((totalSalesAmount + scrapSalesTotal - expensesTotal - totalStaffCost - accountsSummary.total_vendor_billed).toFixed(2));
  const totalEquity = Number((netCapital + netProfitRetained).toFixed(2));
  const totalLiabilitiesAndEquity = Number((accountsPayable + totalEquity).toFixed(2));

  const balanceSheet = {
    as_of: todayStr,
    assets: {
      cash_and_bank: cashAndBank,
      accounts_receivable: accountsReceivable,
      fixed_assets_value: fixedAssetsValue,
      total_assets: totalAssets,
    },
    liabilities_and_equity: {
      accounts_payable: accountsPayable,
      capital_invested: capitalInvested,
      drawings: capitalDrawings,
      net_capital: netCapital,
      retained_earnings: netProfitRetained,
      total_equity: totalEquity,
      total_liabilities_and_equity: totalLiabilitiesAndEquity,
    },
    pnl_snapshot: {
      gross_sales: totalSalesAmount,
      vendor_purchases: accountsSummary.total_vendor_billed,
      daily_expenses: expensesTotal,
      salaries_and_advances: totalStaffCost,
      net_profit: netProfitRetained,
    },
  };

  const financeSummary = {
    expenses_today: Number(
      expenses.filter((e) => String(e.expense_date).slice(0, 10) === todayStr).reduce((s, e) => s + Number(e.amount || 0), 0).toFixed(2)
    ),
    expenses_month: Number(
      expenses.filter((e) => String(e.expense_date).slice(0, 7) === monthStr).reduce((s, e) => s + Number(e.amount || 0), 0).toFixed(2)
    ),
    expenses_total: expensesTotal,
    active_employees: employees.filter((e) => e.status === 'ACTIVE').length,
    monthly_payroll_base: Number(
      employees.filter((e) => e.status === 'ACTIVE').reduce((s, e) => s + Number(e.monthly_salary || 0), 0).toFixed(2)
    ),
    salaries_paid_month: Number(
      salaries.filter((p) => String(p.pay_month) === monthStr).reduce((s, p) => s + Number(p.net_paid || 0), 0).toFixed(2)
    ),
    salaries_paid_total: salariesPaidTotal,
    advances_month: advancesMonthTotal,
    advances_total: advancesTotal,
    capital_invested: capitalInvested,
    capital_drawings: capitalDrawings,
    net_capital: netCapital,
  };

  return {
    settings,
    settingsList: raw.settingsList,
    sizes: activeSizes,
    articles: raw.articles,
    colors: raw.colors,
    dashboard: {
      uppers: uppersStages,
      insoles: insolesSummary,
      finished_quality: {
        by_grade: Object.values(qualitySummary),
        by_size: activeSizes.map((s) => ({ size: s, ...sizeByGrade[s] })),
        total_in_store_pairs: totalFinishedPairsInStore,
        total_in_store_cartons: packedTotalCartons - dispatchedTotalCartons,
        total_in_store_loose_pairs: packedLoosePairs - dispatchedLoosePairs,
        total_in_store_cartons_eq: Number((totalFinishedPairsInStore / settings.pairs_per_finished_carton).toFixed(1)),
        dispatched_pairs: dispatchedTotalPairs,
        dispatched_cartons: dispatchedTotalCartons,
        dispatched_loose_pairs: dispatchedLoosePairs,
        sample_pairs: sampleTotalPairs,
        total_sales_amount: totalSalesAmount,
      },
      by_size: dashboardBySize,
      workings: {
        upper_pairs_received: uppersReceivedTotal,
        pairs_sent_to_strobel: strobelOutTotal,
        pairs_back_from_strobel: strobelInTotal,
        pairs_sent_to_assembly: assemblyTotal,
        pairs_packed: packedTotalPairs,
        pairs_packed_cartons_eq: Number((packedTotalPairs / settings.pairs_per_finished_carton).toFixed(2)),
        pairs_dispatched: dispatchedTotalPairs,
      },
      checks,
    },
    inventory: {
      summary: inventorySummary,
      transactions: raw.inventoryTransactions,
      upperReceipts: raw.upperReceipts,
    },
    strobelLogs: raw.strobelLogs,
    strobelSummary,
    assemblyIssues: raw.assemblyIssues,
    insoleMovements: raw.insoleMovements,
    finishedGoods: {
      logs: finishedGoodsEnriched,
      total_cartons: packedTotalCartons,
      total_pairs: packedTotalPairs,
      loose_pairs: packedLoosePairs,
      regular_cartons: finishedGoodsEnriched.filter((r) => r.carton_type === 'Regular').reduce((s, r) => s + r.cartons, 0),
      cut_size_cartons: finishedGoodsEnriched.filter((r) => r.carton_type === 'Cut size' || r.carton_type === 'Single size').reduce((s, r) => s + r.cartons, 0),
      regular_cartons_in_store: Object.values(qualitySummary).reduce((s, q) => s + q.regular_cartons, 0),
      cut_size_cartons_in_store: Object.values(qualitySummary).reduce((s, q) => s + q.cut_size_cartons, 0),
      total_cartons_in_store: Object.values(qualitySummary).reduce((s, q) => s + q.total_cartons, 0),
      loose_pairs_in_store: Object.values(qualitySummary).reduce((s, q) => s + q.loose_pairs, 0),
      regular_stock: regularStock,
      cut_loose_stock: cutLooseStock,
      loose_pairs_available: loosePairsAvailable,
      loose_conversions: raw.looseConversions,
    },
    dispatch: {
      logs: dispatchEnriched,
      grouped_dispatch: groupedDispatch,
      sample_logs: sampleLogs,
      sample_pairs: sampleTotalPairs,
      invoices,
      total_cartons: dispatchedTotalCartons,
      total_pairs: dispatchedTotalPairs,
      loose_pairs: dispatchedLoosePairs,
      total_sales_amount: totalSalesAmount,
      by_article: byArticleSummary,
      by_article_color: articleColorMatrix,
      by_customer: customerSummary,
    },
    accounts: {
      customers: customerAccounts,
      vendors: vendorAccounts,
      transactions: raw.accountTransactions || [],
      scrap_sales: scrapSales,
      summary: {
        ...accountsSummary,
        scrap_sales_total: scrapSalesTotal,
        scrap_paid_total: scrapPaidTotal,
      },
    },
    finance: {
      expenses,
      employees,
      salaries,
      advances,
      capital: capitalEntries,
      balance_sheet: balanceSheet,
      summary: financeSummary,
    },
    pipeline: pipelineRows,
  };
}

module.exports = {
  computeErpSnapshot,
  computeCartonRow,
};
