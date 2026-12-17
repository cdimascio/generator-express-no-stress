<% if (ts) { %>import type { Express } from 'express';
<% } %>import examplesRouter from './api/controllers/examples/router.js';

export default function routes(app<%- type('Express') %>) {
  app.use('<%= apiRoot %>/examples', examplesRouter);
}
