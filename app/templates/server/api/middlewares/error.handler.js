import { STATUS_CODES } from 'node:http';
import logger from '../../common/logger.js';

export default function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }
  const status = Number.isInteger(err?.status) ? err.status : 500;
  if (status < 400 || status >= 500) {
    logger.error({requestId:res.get('X-Request-ID')}, 'Internal server error');
    res.status(500).json({errors:[{message:'Internal server error'}]});
    return;
  }
  const errors = Array.isArray(err.errors) ? err.errors : [{message:STATUS_CODES[status] ?? 'Invalid request'}];
  res.status(status).json({errors});
}
