"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");

function generate(t, name, ...options) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "no-stress-"));
  const previous = process.cwd();
  t.after(() => {
    process.chdir(previous);
    fs.rmSync(cwd, { recursive: true, force: true });
  });
  process.chdir(cwd);
  fs.mkdirSync("node_modules");
  fs.symlinkSync(
    path.resolve(__dirname, ".."),
    "node_modules/generator-express-no-stress",
    "junction"
  );
  execFileSync(
    "yo",
    [
      "express-no-stress",
      name,
      "--defaults",
      "--skip-install",
      "--no-insight",
      ...options,
    ],
    {
      cwd,
      timeout: 30000,
      env: { ...process.env, CI: "true" },
      stdio: "pipe",
    }
  );
  process.chdir(name);
}

test("default app keeps Express 4 and skips install and Docker files", (t) => {
  generate(t, "demo");
  const pkg = JSON.parse(fs.readFileSync("package.json"));
  assert.match(pkg.dependencies.express, /^\^4\./);
  assert.equal(pkg.version, "1.0.0");
  assert.ok(fs.existsSync(".gitignore"));
  assert.ok(fs.existsSync(".env"));
  assert.ok(fs.existsSync("server/common/api.yml"));
  assert.ok(!fs.existsSync("Dockerfile"));
  assert.ok(!fs.existsSync(".dockerignore"));
  assert.ok(!fs.existsSync("node_modules"));
  assert.ok(!fs.existsSync("server/common/api.v2.yml"));
});

test("custom settings reach package, spec, routes and lint configuration", (t) => {
  generate(
    t,
    "shop",
    "--docker",
    "--api-root",
    "shop/v2/",
    "--api-version",
    "2.1.0",
    "--linter",
    "airbnb"
  );
  const pkg = JSON.parse(fs.readFileSync("package.json"));
  assert.equal(pkg.version, "2.1.0");
  assert.ok(pkg.devDependencies["eslint-plugin-import"]);
  assert.ok(pkg.devDependencies["eslint-plugin-prettier"]);
  assert.ok(fs.existsSync("Dockerfile"));
  const spec = fs.readFileSync("server/common/api.yml", "utf8");
  assert.match(spec, /version: 2.1.0/);
  assert.ok(spec.includes("/shop/v2"));
  assert.ok(fs.readFileSync(".env", "utf8").includes("/shop/v2"));
  assert.ok(fs.readFileSync("server/routes.js", "utf8").includes("/shop/v2"));
  assert.ok(
    fs
      .readFileSync("public/api-explorer/index.html", "utf8")
      .includes("/shop/v2")
  );
});
