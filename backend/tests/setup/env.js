// Test-only settings. These are fake values that exist only while Jest runs;
// dotenv never overrides variables that are already set.
process.env.JWT_SECRET = 'test-only-jwt-secret-do-not-use-in-production';
process.env.JWT_EXPIRES_IN = '1h';
