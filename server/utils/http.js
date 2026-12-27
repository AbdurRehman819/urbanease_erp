function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

function badRequest(message) {
  const err = new Error(message);
  err.status = 400;
  return err;
}

function parsePositiveNumber(val, fieldName) {
  const n = Number(val);
  if (!Number.isFinite(n) || n <= 0) {
    throw badRequest(`${fieldName} must be a positive number`);
  }
  return n;
}

function parseNonNegativeInt(val, fieldName) {
  const n = Number(val);
  if (!Number.isInteger(n) || n < 0) {
    throw badRequest(`${fieldName} must be a non-negative integer`);
  }
  return n;
}

module.exports = {
  asyncHandler,
  badRequest,
  parsePositiveNumber,
  parseNonNegativeInt,
};
