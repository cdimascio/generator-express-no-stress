import { randomUUID } from 'node:crypto';
import logger from '../../common/logger.js';

export default function requestLog(req, res, next) {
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
