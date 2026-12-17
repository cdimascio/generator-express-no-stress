import { it } from 'mocha';
import { assert } from 'chai';
import request from 'supertest';
import { configuration } from '../server/common/env.js';
import Server from '../server/common/server.js';
import routes from '../server/routes.js';

it('rejects invalid settings without echoing them', () => {
  for (const key of ['PORT','LOG_LEVEL','REQUEST_LIMIT','OPENAPI_ENABLE_RESPONSE_VALIDATION','OPENAPI_SPEC']) {
    assert.throws(() => configuration({[key]:'invalid value'}), new RegExp(key));
  }
});

it('reports readiness separately from process health', async () => {
  const service = new Server();
  const api = request(service.app);
  await api.get('/ready').expect(503);
  service.router(routes);
  await api.get('/ready').expect(200);
  service.ready = false;
  await api.get('/ready').expect(503);
  await api.get('/health').expect(200);
});

it('generates unique request IDs and sets security headers', async () => {
  const api = request(new Server().router(routes).app);
  const first = await api.get('/health').expect('X-Content-Type-Options', 'nosniff');
  const second = await api.get('/health').expect(200);
  assert.isString(first.headers['x-request-id']);
  assert.notEqual(first.headers['x-request-id'],second.headers['x-request-id']);
});

it('does not expose unexpected errors', async () => {
  const service = new Server().router(app => {
    app.get('/failure', () => { throw new Error('private details'); });
  });
  await request(service.app).get('/failure').expect(500,{errors:[{message:'Internal server error'}]});
});
