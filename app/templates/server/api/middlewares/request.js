import { randomUUID } from 'node:crypto';
<% if (ts) { %>import type { Request, Response, NextFunction } from 'express';
<% } %>import logger from '../../common/logger.js';

export default function requestLog(req<%- type('Request') %>, res<%- type('Response') %>, next<%- type('NextFunction') %>) {
  const requestId = randomUUID();
  const start = performance.now();
  res.set('X-Request-ID', requestId);
  res.once('finish', () => {
    logger.info({
      requestId, method: req.method, status: res.statusCode,
      durationMs: Math.round(performance.now() - start)
    }, 'Request complete');
  });
  next();
}
