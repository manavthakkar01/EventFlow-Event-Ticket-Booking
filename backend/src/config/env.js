/**
 * Central place for configuration. Every other file reads settings from here,
 * never from process.env directly, so missing values fail loudly in one spot.
 */
require('dotenv').config({ quiet: true });

function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}. See backend/.env.example`);
  }
  return value;
}

const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d',

  // Secrets are read lazily (getters) so tests can supply their own values
  // and the app only fails when a missing secret is actually needed.
  get mongodbUri() {
    return requireEnv('MONGODB_URI');
  },
  get jwtSecret() {
    return requireEnv('JWT_SECRET');
  },
};

module.exports = config;
