import './common/env.js';
import Server from './common/server.js';
import routes from './routes.js';

new Server().router(routes).listen();
