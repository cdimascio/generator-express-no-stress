import dotenv from 'dotenv';

dotenv.config({ quiet: true });

export function configuration(env<%- type('NodeJS.ProcessEnv') %>) {
  const port = Number(env.PORT ?? 3000);
  const level = env.LOG_LEVEL ?? 'info';
  const limit = env.REQUEST_LIMIT ?? '100kb';
  const validate = (env.OPENAPI_ENABLE_RESPONSE_VALIDATION ?? 'false').toLowerCase();
  const specPath = env.OPENAPI_SPEC ?? '<%= apiRoot %>/spec';
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer from 1 to 65535');
  }
  if (!['trace','debug','info','warn','error','fatal','silent'].includes(level)) {
    throw new Error('Invalid LOG_LEVEL');
  }
  if (!/^[1-9]\d{0,8}(b|kb|mb)?$/i.test(limit)) {
    throw new Error('Invalid REQUEST_LIMIT');
  }
  if (!['true','false'].includes(validate)) {
    throw new Error('OPENAPI_ENABLE_RESPONSE_VALIDATION must be true or false');
  }
  if (!specPath.startsWith('/') || !specPath.slice(1).split('/').every(part => /^[\w-]+$/.test(part))) {
    throw new Error('Invalid OPENAPI_SPEC path');
  }
  return {port, level, limit, specPath, validateResponses:validate === 'true'};
}

export default configuration(process.env);
