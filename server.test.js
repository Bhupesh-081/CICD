const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const server = require('./server');

test('serves the home and health endpoints and returns 404 for unknown paths', async (t) => {
  server.listen(0, '127.0.0.1');
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));
  await once(server, 'listening');

  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const home = await fetch(baseUrl);
  assert.equal(home.status, 200);
  assert.deepEqual(await home.json(), { message: 'Node.js server is running' });

  const health = await fetch(`${baseUrl}/health`);
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { status: 'ok' });

  const missing = await fetch(`${baseUrl}/missing`);
  assert.equal(missing.status, 404);
  assert.deepEqual(await missing.json(), { error: 'Not found' });
});
