/**
 * An expected, client-facing error (validation failure, not found, conflict...).
 * Services throw it; the central errorHandler turns it into a JSON response.
 */
class AppError extends Error {
  /**
   * @param {number} statusCode HTTP status to send (e.g. 400, 404, 409)
   * @param {string} code       Stable machine-readable code (e.g. "EVENT_NOT_FOUND")
   * @param {string} message    Human-readable explanation for the client
   */
  constructor(statusCode, code, message) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
  }
}

module.exports = AppError;
