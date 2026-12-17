import bodyParser from 'body-parser';
import express from 'express';
import cookieParser from 'cookie-parser';
import path from 'node:path';
import swaggerUI from 'swagger-ui-dist';
import OpenApiValidator from 'express-openapi-validator';
import errorHandler from '../api/middlewares/error.handler.js';
import logger from './logger.js';

export default class ExpressServer {
  constructor() {
    const app = express();
    this.app = app;
    const apiSpec = path.join(import.meta.dirname, 'api.yml');
    const limit = process.env.REQUEST_LIMIT || '100kb';
    app.use(bodyParser.json({ limit }));
    app.use(bodyParser.urlencoded({ extended: true, limit }));
    app.use(bodyParser.text({ limit }));
    app.use(cookieParser(process.env.SESSION_SECRET));
    app.use(express.static(path.resolve(import.meta.dirname, '../../public')));
    app.use('/api-explorer', express.static(swaggerUI.getAbsoluteFSPath(), { index: false }));
    app.get(process.env.OPENAPI_SPEC || '<%= apiRoot %>/spec', (req, res) => res.sendFile(apiSpec));
    app.use(
      OpenApiValidator.middleware({
        apiSpec,
        validateResponses: process.env.OPENAPI_ENABLE_RESPONSE_VALIDATION?.toLowerCase() === 'true',
      })
    );
  }

  router(routes) {
    routes(this.app);
    this.app.use(errorHandler);
    return this;
  }

  listen(port = process.env.PORT || 3000) {
    return this.app.listen(port, () => logger.info({ port }, 'Server ready'));
  }
}
