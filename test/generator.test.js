import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  mkdtempSync,
  readFileSync,
  existsSync,
  rmSync,
  symlinkSync,
  mkdirSync,
} from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { childPath, normalize } from "../app/scaffold.js";

function fixture(t) {
  const previous = process.cwd();
  const cwd = mkdtempSync(join(tmpdir(), "express-no-stress-"));
  t.after(() => {
    process.chdir(previous);
    rmSync(cwd, { recursive: true, force: true });
  });
  process.chdir(cwd);
  return (...args) =>
    execFileSync(
      process.execPath,
      [
        join(import.meta.dirname, "../app/index.js"),
        ...args,
        "--defaults",
        "--skip-install",
      ],
      { stdio: "pipe", timeout: 15000 }
    );
}

test("defaults use TypeScript and Express 5 and exclude Docker files", (t) => {
  const run = fixture(t);
  run();
  const pkg = JSON.parse(readFileSync("myapp/package.json"));
  assert.match(pkg.dependencies.express, /^\^5\./);
  assert.equal(pkg.version, "1.0.0");
  assert.ok(readFileSync("myapp/server/index.ts", "utf8").includes("./common/server.ts"));
  assert.ok(readFileSync("myapp/test/runtime.ts", "utf8").includes("../server/routes.ts"));
  assert.ok(JSON.parse(readFileSync("myapp/tsconfig.json")).compilerOptions.rewriteRelativeImportExtensions);
  assert.ok(existsSync("myapp/test/runtime.ts"));
  assert.ok(existsSync("myapp/tsconfig.json"));
  assert.ok(existsSync("myapp/public/api-explorer/start.js"));
  assert.ok(!existsSync("myapp/server/index.js"));
  assert.ok(pkg.devDependencies.typescript);
  assert.ok(existsSync("myapp/.env"));
  assert.ok(existsSync("myapp/.gitignore"));
  assert.ok(!existsSync("myapp/Dockerfile"));
  assert.ok(!existsSync("myapp/.dockerignore"));
  assert.ok(!existsSync("myapp/node_modules"));
  assert.ok(!pkg.devDependencies["eslint-plugin-import-x"]);
  assert.throws(() => run(), /EEXIST/);
});

test("custom values survive JSON and YAML rendering", (t) => {
  const run = fixture(t);
  const description = "O'Reilly: \"hello\" #1";
  run(
    "shop",
    "--template",
    "javascript",
    "--api-root",
    "store/v2/",
    "--api-version",
    "2.1.0-beta.1+build.14",
    "--linter",
    "airbnb",
    "--docker",
    "--yarn",
    "--description",
    description
  );
  const pkg = JSON.parse(readFileSync("shop/package.json"));
  assert.equal(pkg.description, description);
  assert.ok(!existsSync("shop/tsconfig.json"));
  assert.ok(!existsSync("shop/server/index.ts"));
  assert.ok(readFileSync("shop/server/index.js", "utf8").includes("./common/server.js"));
  assert.ok(readFileSync("shop/test/runtime.js", "utf8").includes("../server/routes.js"));
  assert.ok(!pkg.devDependencies.typescript);
  assert.equal(pkg.version, "2.1.0-beta.1+build.14");
  assert.ok(pkg.devDependencies["eslint-plugin-import-x"]);
  assert.ok(readFileSync("shop/Dockerfile", "utf8").includes("yarn.lock"));
  const spec = readFileSync("shop/server/common/api.yml", "utf8");
  assert.ok(spec.includes(JSON.stringify(description)));
  assert.ok(spec.includes("version: " + JSON.stringify(pkg.version)));
  assert.ok(spec.includes("/store/v2"));
  assert.ok(
    readFileSync("shop/server/routes.js", "utf8").includes("/store/v2")
  );
  assert.ok(
    readFileSync("shop/server/common/env.js", "utf8").includes(
      "/store/v2/spec"
    )
  );
});

test("rejects invalid paths and options before writing", () => {
  assert.throws(() => normalize({ template: "unknown" }), /typescript or javascript/);
  assert.throws(() => normalize({ name: "../escape" }), /package name/);
  assert.throws(() => normalize({ name: "." }), /package name/);
  assert.throws(() => normalize({ apiRoot: "a//b" }), /API path/);
  assert.throws(() => normalize({ version: "oops" }), /semantic version/);
  assert.throws(() => normalize({ linter: "other" }), /prettier or airbnb/);
});

test("rejects traversal and existing symlink destinations without writing through them", (t) => {
  const run = fixture(t);
  mkdirSync("original");
  symlinkSync("original", "alias", "dir");
  assert.throws(() => run("alias"), /EEXIST/);
  assert.equal(existsSync("original/package.json"), false);
  assert.throws(() => run("..\\escape"), /package name/);
  assert.throws(() => childPath("app", "../application/file"), /outside/);
  assert.throws(() => childPath("app", "."), /outside/);
});

test("rejects reserved project names and explorer paths", () => {
  for (const name of ["con", "nul.txt", "aux", "prn", "com1", "lpt9.js", "app."]) {
    assert.throws(() => normalize({ name }), /package name/);
  }
  assert.equal(normalize({ name: "contact" }).name, "contact");
  assert.throws(() => normalize({ apiRoot: "/API-explorer/v1" }), /reserved/);
});

function isolatedCli(...args) {
  execFileSync(process.execPath, [join(import.meta.dirname, "../app/index.js"), ...args], {
    env: { ...process.env, PATH: process.cwd() },
    stdio: "pipe",
    timeout: 15000,
  });
}

test("noninteractive runs require explicit defaults", (t) => {
  fixture(t);
  assert.throws(() => isolatedCli("demo"), /Use --defaults/);
  assert.ok(!existsSync("demo"));
});

test("failed installation preserves files and prints recovery commands", (t) => {
  fixture(t);
  assert.throws(() => isolatedCli("demo", "--defaults", "--yarn"),
    /cd \.\/demo\nyarn install\nyarn run lint:fix\nyarn run dev/);
  assert.ok(existsSync("demo/package.json"));
});

test("the adapter pins the matching release and keeps Yeoman out of the CLI", () => {
  const cli = JSON.parse(readFileSync("package.json"));
  const adapter = JSON.parse(readFileSync("yeoman/package.json"));
  assert.equal(adapter.version, cli.version);
  assert.equal(adapter.dependencies[cli.name], cli.version);
  assert.ok(adapter.dependencies["yeoman-generator"]);
  assert.ok(!cli.dependencies["yeoman-generator"]);
});
