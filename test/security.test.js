const { test } = require('node:test');
const assert = require('node:assert/strict');
const { app } = require('../app');
async function request(method, path, headers = {}) {
  const server = app.listen(0);
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}${path}`, { method, headers, redirect: 'manual' });
    return response.status;
  } finally { await new Promise(resolve => server.close(resolve)); }
}
test('seed URL never mutates via GET', async () => assert.equal(await request('GET', '/seed/places'), 404));
test('writes require a configured secret and bearer authorization', async () => {
  const previous = process.env.WRITE_TOKEN;
  delete process.env.WRITE_TOKEN;
  try {
    assert.equal(await request('POST', '/places'), 503);
    process.env.WRITE_TOKEN = 'x'.repeat(32);
    assert.equal(await request('POST', '/places'), 403);
    assert.equal(await request('POST', '/places', { authorization: 'Bearer wrong' }), 403);
    assert.equal(await request('DELETE', '/place/000000000000000000000000'), 403);
  } finally { if (previous === undefined) delete process.env.WRITE_TOKEN; else process.env.WRITE_TOKEN = previous; }
});
