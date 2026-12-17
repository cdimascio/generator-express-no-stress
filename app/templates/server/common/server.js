import path from 'node:path';
import express from 'express';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import swaggerUI from 'swagger-ui-dist';
import { middleware } from 'express-openapi-validator';
import errorHandler from '../api/middlewares/error.handler.js';
import requestLog from '../api/middlewares/request.js';
import config from './env.js';
import logger from './logger.js';

export default class ExpressServer {
  app = express();
  ready = false;

  constructor() {
    const app = this.app;
    const apiSpec = path.join(import.meta.dirname, 'api.yml');
    const { limit, validateResponses, specPath } = config;
    app.use(helmet({
      contentSecurityPolicy: {directives:{'upgrade-insecure-requests': null}}
    }));
    app.use(requestLog);
    app.get('/health', (req,res) => res.json({status:'ok'}));
    app.get('/ready', (req,res) => res.status(this.ready ? 200 : 503).json({ready:this.ready}));
    app.use(express.json({ limit }));
    app.use(express.urlencoded({ extended:true, limit }));
    app.use(express.text({ limit }));
    app.use(cookieParser(process.env.SESSION_SECRET));
    app.use(express.static(path.resolve(import.meta.dirname, '../../public')));
    app.use('/api-explorer', express.static(swaggerUI.getAbsoluteFSPath(), { index:false }));
    app.get('/api-explorer/config.json', (req,res) => res.json({url:specPath}));
    app.get(specPath, (req, res) => res.sendFile(apiSpec));
    app.use(middleware({ apiSpec, validateResponses }));
  }

  router(routes<%- type('(app: express.Express) => void') %>) {
    routes(this.app);
    this.app.use(errorHandler);
    this.ready = true;
    return this;
  }

  listen(port = config.port) {
    return this.app.listen(port, () => logger.info({port}, 'Server ready'));
  }
}
