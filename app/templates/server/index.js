import Server from './common/server.js';
import routes from './routes.js';

const service = new Server().router(routes);
const server = service.listen();

function shutdown() {
  if (!service.ready) {
    return;
  }
  service.ready = false;
  const deadline = setTimeout(() => server.closeAllConnections(), 10000);
  deadline.unref();
  server.close(() => clearTimeout(deadline));
}

process.once('SIGTERM', shutdown);
process.once('SIGINT', shutdown);
