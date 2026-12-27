const { badRequest, parsePositiveNumber, parseNonNegativeInt } = require('../../utils/http');

function extractCartonFields(body) {
  const {
    article_code,
    color_name,
    grade = 'A',
    cartons,
    packing_mode = 'regular',
    p_36 = 0,
    p_37 = 0,
    p_38 = 0,
    p_39 = 0,
    p_40 = 0,
    p_41 = 0,
  } = body;

  if (!article_code || !color_name) throw badRequest('Article and colour are required');
  if (!['A', 'B', 'C'].includes(grade)) throw badRequest('Grade must be A, B, or C');
  if (!['regular', 'cut_size', 'loose'].includes(packing_mode)) {
    throw badRequest('packing_mode must be regular, cut_size, or loose');
  }

  let numCartons = 0;
  let sizes = [2, 2, 2, 2, 2, 2];

  if (packing_mode === 'loose') {
    numCartons = 0;
    sizes = [
      parseNonNegativeInt(p_36, 'Size 36'),
      parseNonNegativeInt(p_37, 'Size 37'),
      parseNonNegativeInt(p_38, 'Size 38'),
      parseNonNegativeInt(p_39, 'Size 39'),
      parseNonNegativeInt(p_40, 'Size 40'),
      parseNonNegativeInt(p_41, 'Size 41'),
    ];
    if (sizes.reduce((a, b) => a + b, 0) <= 0) {
      throw badRequest('Enter at least 1 loose pair across sizes 36–41');
    }
  } else {
    numCartons = Math.round(parsePositiveNumber(cartons, 'Cartons'));
    const parsedSizes = [
      parseNonNegativeInt(p_36, 'Size 36'),
      parseNonNegativeInt(p_37, 'Size 37'),
      parseNonNegativeInt(p_38, 'Size 38'),
      parseNonNegativeInt(p_39, 'Size 39'),
      parseNonNegativeInt(p_40, 'Size 40'),
      parseNonNegativeInt(p_41, 'Size 41'),
    ];
    const parsedSum = parsedSizes.reduce((a, b) => a + b, 0);

    if (packing_mode === 'regular') {
      if (parsedSum > 0) {
        if (parsedSum !== 12 || parsedSizes.some((v) => v < 1)) {
          throw badRequest('Regular carton must total 12 pairs with at least 1 pair of each size (36–41)');
        }
        sizes = parsedSizes;
      }
    } else if (packing_mode === 'cut_size') {
      sizes = parsedSizes;
      if (parsedSum <= 0) {
        throw badRequest('Enter pairs per size for cut-size / single-size carton');
      }
    }
  }

  return {
    article_code: String(article_code).trim(),
    color_name: String(color_name).trim(),
    grade,
    cartons: numCartons,
    packing_mode,
    sizes,
  };
}

module.exports = { extractCartonFields };
