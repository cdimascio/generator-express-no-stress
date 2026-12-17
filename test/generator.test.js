'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

function generate(t, name, ...options) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'no-stress-'));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  fs.mkdirSync(path.join(cwd, 'node_modules'));
  fs.symlinkSync(
    path.resolve(__dirname, '..'),
    path.join(cwd, 'node_modules/generator-express-no-stress'),
    'junction'
  );
  execFileSync(
    'yo',
    [
      'express-no-stress',
      name,
      '--defaults',
      '--skip-install',
      '--no-insight',
      ...options,
    ],
    {
      cwd,
      timeout: 30000,
      env: { ...process.env, CI: 'true' },
      stdio: 'pipe',
    }
  );
  return path.join(cwd, name);
}

test('default app keeps Express 4 and skips install and Docker files', (t) => {
  const dir = generate(t, 'demo');
  const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json')));
  assert.match(pkg.dependencies.express, /^\^4\./);
  assert.equal(pkg.version, '1.0.0');
  for (const file of ['.gitignore', '.env', 'server/common/api.yml']) {
    assert.ok(fs.existsSync(path.join(dir, file)), file);
  }
  for (const file of [
    'Dockerfile',
    '.dockerignore',
    'node_modules',
    'server/common/api.v2.yml',
  ]) {
    assert.ok(!fs.existsSync(path.join(dir, file)), file);
  }
});

test('custom settings reach package, spec, routes and lint configuration', (t) => {
  const dir = generate(
    t,
    'shop',
    '--docker',
    '--api-root',
    'shop/v2/',
    '--api-version',
    '2.1.0',
    '--linter',
    'airbnb'
  );
  const read = (file) => fs.readFileSync(path.join(dir, file), 'utf8');
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.version, '2.1.0');
  assert.ok(pkg.devDependencies['eslint-plugin-import']);
  assert.ok(pkg.devDependencies['eslint-plugin-prettier']);
  assert.ok(fs.existsSync(path.join(dir, 'Dockerfile')));
  assert.match(read('server/common/api.yml'), /version: 2.1.0/);
  for (const file of [
    '.env',
    'server/common/api.yml',
    'server/routes.js',
    'public/api-explorer/index.html',
  ]) {
    assert.ok(read(file).includes('/shop/v2'), file);
  }
});
