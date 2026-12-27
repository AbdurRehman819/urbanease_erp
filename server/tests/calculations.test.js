const assert = require('assert');
const { computeCartonRow } = require('../services/erpCalculations');
const { extractCartonFields } = require('../modules/production/carton.utils');
const seedData = require('../db/seedData');

const settings = {
  pairs_per_upper_carton: 200,
  insoles_per_packet: 200,
  insoles_per_shoe_pair: 1,
  pairs_per_finished_carton: 12,
  pairs_per_size_regular_carton: 2,
};

const singleSizeSet = new Set(['ue101', 'ue703']);

// 1. Regular carton calculation
const reg = computeCartonRow(
  { article_code: 'UE08', color_name: 'Black', grade: 'A', cartons: 32, packing_mode: 'regular' },
  settings,
  singleSizeSet
);
assert.strictEqual(reg.carton_type, 'Regular');
assert.strictEqual(reg.total_pairs, 384);
assert.strictEqual(reg.check_status, 'OK');
assert.strictEqual(reg.pairs_by_size['36'], 64);

// 1b. Regular carton with varied sizes (at least 1 of each size 36-41, total 12)
const regCustom = computeCartonRow(
  { article_code: 'UE08', color_name: 'Black', grade: 'A', cartons: 2, packing_mode: 'regular', p_36: 3, p_37: 1, p_38: 2, p_39: 2, p_40: 2, p_41: 2 },
  settings,
  singleSizeSet
);
assert.strictEqual(regCustom.carton_type, 'Regular');
assert.strictEqual(regCustom.total_pairs, 24);
assert.strictEqual(regCustom.check_status, 'OK');
assert.strictEqual(regCustom.pairs_by_size['36'], 6);
assert.strictEqual(regCustom.pairs_by_size['37'], 2);

const parsedRegCustom = extractCartonFields({
  article_code: 'UE08', color_name: 'Black', grade: 'A', cartons: 1, packing_mode: 'regular',
  p_36: 3, p_37: 1, p_38: 2, p_39: 2, p_40: 2, p_41: 2,
});
assert.deepStrictEqual(parsedRegCustom.sizes, [3, 1, 2, 2, 2, 2]);
assert.throws(() => extractCartonFields({
  article_code: 'UE08', color_name: 'Black', grade: 'A', cartons: 1, packing_mode: 'regular',
  p_36: 4, p_37: 0, p_38: 2, p_39: 2, p_40: 2, p_41: 2,
}));

// 2. Valid cut-size carton (12 pairs)
const cutOk = computeCartonRow(
  { article_code: 'UE08', color_name: 'Black', grade: 'A', cartons: 1, packing_mode: 'cut_size', p_36: 4, p_37: 4, p_38: 0, p_39: 3, p_40: 1, p_41: 0 },
  settings,
  singleSizeSet
);
assert.strictEqual(cutOk.carton_type, 'Cut size');
assert.strictEqual(cutOk.total_pairs, 12);
assert.strictEqual(cutOk.check_status, 'OK');

// 3. Invalid cut-size carton (7 pairs != 12)
const cutBad = computeCartonRow(
  { article_code: 'UE09', color_name: 'Black', grade: 'A', cartons: 1, packing_mode: 'cut_size', p_36: 0, p_37: 1, p_38: 2, p_39: 2, p_40: 2, p_41: 0 },
  settings,
  singleSizeSet
);
assert.strictEqual(cutBad.carton_type, 'Cut size');
assert.strictEqual(cutBad.total_pairs, 7);
assert.strictEqual(cutBad.check_status, 'Carton must total 12 pairs');

// 4. Single-size carton (UE703 with 12 in size 38)
const singleSize = computeCartonRow(
  { article_code: 'UE703', color_name: 'Black', grade: 'A', cartons: 5, packing_mode: 'cut_size', p_36: 0, p_37: 0, p_38: 12, p_39: 0, p_40: 0, p_41: 0 },
  settings,
  singleSizeSet
);
assert.strictEqual(singleSize.carton_type, 'Single size');
assert.strictEqual(singleSize.total_pairs, 60);
assert.strictEqual(singleSize.pairs_by_size['38'], 60);
assert.strictEqual(singleSize.check_status, 'OK');

// 5. Loose pairs (any arbitrary pair count, 0 cartons, always OK when > 0)
const loose = computeCartonRow(
  { article_code: 'UE08', color_name: 'Black', grade: 'A', cartons: 0, packing_mode: 'loose', p_36: 3, p_37: 0, p_38: 5, p_39: 1, p_40: 0, p_41: 2 },
  settings,
  singleSizeSet
);
assert.strictEqual(loose.carton_type, 'Loose pairs');
assert.strictEqual(loose.cartons, 0);
assert.strictEqual(loose.total_pairs, 11);
assert.strictEqual(loose.pairs_by_size['36'], 3);
assert.strictEqual(loose.pairs_by_size['38'], 5);
assert.strictEqual(loose.check_status, 'OK');

// 6. Verify seedData Finished Goods & Dispatch match spreadsheet totals and POs are removed
assert.strictEqual(seedData.PURCHASE_ORDERS, undefined);
const fgComputed = seedData.FINISHED_GOODS_LOGS.map((r) => computeCartonRow(r, settings, singleSizeSet));
const fgTotalPairs = fgComputed.reduce((s, r) => s + r.total_pairs, 0);
const fgBadRows = fgComputed.filter((r) => r.check_status !== 'OK').length;
assert.strictEqual(fgTotalPairs, 39910);
assert.strictEqual(fgBadRows, 4);

const dpComputed = seedData.DISPATCH_LOGS.map((r) => computeCartonRow(r, settings, singleSizeSet));
const dpTotalPairs = dpComputed.reduce((s, r) => s + r.total_pairs, 0);
assert.strictEqual(dpTotalPairs, 25620);
assert.strictEqual(seedData.DISPATCH_INVOICES.length, 55);

console.log('All UrbanEase ERP calculation tests passed!');
