module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  // Runs before every test file, before any app code is loaded.
  setupFiles: ['<rootDir>/tests/setup/env.js'],
  testTimeout: 30000,
  collectCoverageFrom: ['src/**/*.js', '!src/server.js'],
  coverageDirectory: 'coverage',
};
