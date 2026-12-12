const AppError = require('../utils/AppError');

/** Catches any request that did not match a route. */
function notFound(req, _res, next) {
  next(new AppError(404, 'ROUTE_NOT_FOUND', `Route ${req.method} ${req.originalUrl} not found`));
}

module.exports = notFound;
