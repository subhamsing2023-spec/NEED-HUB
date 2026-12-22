const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');

test('session endpoint returns an empty session for signed-out visitors', async () => {
  const response = await request(app).get('/api/auth/session');

  assert.equal(response.status, 200);
  assert.equal(response.body.data, null);
});

test('me endpoint still requires authentication', async () => {
  const response = await request(app).get('/api/auth/me');

  assert.equal(response.status, 401);
});
