const dns = require('node:dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);

const config = require('./config/env');
const { connectDatabase } = require('./config/db');
const createApp = require('./app');

/** Entry point: connect to MongoDB first, then start accepting requests. */
async function start() {
  await connectDatabase(config.mongodbUri);
  console.log('Connected to MongoDB');

  const app = createApp();
  app.listen(config.port, () => {
    console.log(`EventFlow API listening on http://localhost:${config.port}`);
  });
}

start().catch((error) => {
  console.error('Failed to start server:', error.message);
  process.exit(1);
});
