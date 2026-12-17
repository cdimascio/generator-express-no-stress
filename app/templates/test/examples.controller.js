import { it } from 'mocha';
import { assert } from 'chai';
import request from 'supertest';
import '../server/common/env.js';
import Server from '../server/common/server.js';
import routes from '../server/routes.js';

const api = request(new Server().router(routes).app);
const base = '<%= apiRoot %>/examples';

it('lists examples', async () => {
  const { body } = await api.get(base).expect(200);
  assert.ok(Array.isArray(body));
  assert.equal(body[0].name, 'example 0');
});

it('creates an example and follows the Location header', async () => {
  const { headers, body } = await api.post(base).send({ name: 'test' }).expect(201);
  assert.equal(body.name, 'test');
  if (!headers.location) { assert.fail('Missing Location header'); }
  assert.equal(headers.location, base + '/' + body.id);
  await api.get(headers.location).expect(200, body);
});

it('rejects a missing name', async () => {
  const { body } = await api.post(base).send({}).expect(400);
  assert.ok(body.errors.length);
});

it('returns 404 for an unknown example', async () => {
  await api.get(base + '/999').expect(404);
});

it('serves the spec and interactive documentation', async () => {
  await api.get('<%= apiRoot %>/spec').expect(200);
  const page = await api.get('/api-explorer/').expect(200);
  assert.ok(page.text.includes('./start.js'));
  assert.ok(page.headers['content-security-policy']?.includes("script-src 'self'"));
  await api.get('/api-explorer/config.json').expect(200, {url:'<%= apiRoot %>/spec'});
  await api.get('/api-explorer/swagger-ui-bundle.js').expect(200);
});
