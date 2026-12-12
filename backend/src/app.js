const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const config = require('./config/env');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

/**
 * Builds the Express application without starting a server or touching the
 * database. Tests import this directly and drive it with Supertest.
 */
function createApp() {
  const app = express();

  app.use(helmet()); // sensible security headers
  app.use(cors({ origin: config.clientUrl }));
  app.use(express.json({ limit: '10kb' }));

  app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  // Feature routes (auth, events, bookings) are mounted here in later phases.

  app.use(notFound);
  app.use(errorHandler);
  return app;
}

module.exports = createApp;
