import pino from 'pino';
import config from './env.js';

export default pino({name:process.env.APP_ID, level:config.level});
