const mongoose = require('mongoose');
const request = require('supertest');
const createApp = require('../src/app');
const testDb = require('./setup/testDb');

describe('Project infrastructure', () => {
  const app = createApp();

  beforeAll(testDb.connect);
  afterEach(testDb.clear);
  afterAll(testDb.close);

  it('GET /api/health responds with status ok', async () => {
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('returns a JSON 404 error for unknown routes', async () => {
    const res = await request(app).get('/api/does-not-exist');

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('ROUTE_NOT_FOUND');
  });

  it('returns a JSON 400 error for malformed JSON bodies', async () => {
    const res = await request(app)
      .post('/api/health')
      .set('Content-Type', 'application/json')
      .send('{"broken": ');

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_JSON');
  });

  it('test database supports transactions (needed for safe booking)', async () => {
    const session = await mongoose.startSession();
    await session.withTransaction(async () => {
      await mongoose.connection.db.collection('probe').insertOne({ ok: true }, { session });
    });
    await session.endSession();

    const count = await mongoose.connection.db.collection('probe').countDocuments();
    expect(count).toBe(1);
  });
});
