const AppError = require('../utils/AppError');
const config = require('../config/env');

/**
 * The single place where errors become HTTP responses.
 * Every error response has the same shape: { error: { code, message } }.
 * Unexpected errors are logged but their details are never sent to the client.
 */
// Express recognises an error handler by its 4 parameters, so _next must stay.
function errorHandler(err, _req, res, _next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: { code: err.code, message: err.message } });
  }

  if (err.type === 'entity.parse.failed') {
    return res
      .status(400)
      .json({ error: { code: 'INVALID_JSON', message: 'Request body is not valid JSON' } });
  }

  if (config.nodeEnv !== 'test') {
    console.error(err);
  }
  return res
    .status(500)
    .json({ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' } });
}

module.exports = errorHandler;
