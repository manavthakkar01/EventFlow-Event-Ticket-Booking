const mongoose = require('mongoose');
const os = require('os');
const { MongoMemoryReplSet } = require('mongodb-memory-server');

let replSet;

async function connect() {
  console.log('[TEST DB] Starting MongoDB replica set...');

  replSet = await MongoMemoryReplSet.create({
    replSet: { count: 1 },
  });

  console.log('[TEST DB] Connecting Mongoose...');

  await mongoose.connect(replSet.getUri(), {
    runtimeAdapters: { os },
  });

  console.log('[TEST DB] Mongoose connected successfully.');
}

async function clear() {
  const collections = Object.values(mongoose.connection.collections);

  await Promise.all(collections.map((collection) => collection.deleteMany({})));
}

async function close() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }

  if (replSet) {
    await replSet.stop();
    replSet = null;
  }
}

module.exports = { connect, clear, close };
