## 12.0.0 (unreleased)

* Support both npm create and yo 8 with shared prompts and templates. The Yeoman adapter depends on the matching create-express-no-stress version. Use a new directory and put its name before options.

* Default to TypeScript in the prompt and unattended runs. Choose JavaScript with `--template javascript`.
* Add strict type checks, compiled production builds and a multi-stage Dockerfile for TypeScript.
* Add Helmet, request IDs, redacted 500 errors, startup checks, graceful shutdown and health endpoints in both languages.
* Introduce create-express-no-stress for npm create. Keep the existing prompts, add package manager and Docker choices, and refuse to overwrite existing projects.
* Upgrade to Express 5, body-parser 2, dotenv 18, Pino 10, ESLint 10, Mocha 12 and Chai 6. Use current Swagger UI assets from npm.
* Test generated routes, validation, documentation and static assets without binding the development port.

## 11.1.0

* Support yo 8 while retaining yo 4.3.0, Express 4 and the existing interactive workflow.
* Add unattended generation with `--defaults`, `--api-root`, `--api-version` and `--linter`. Honor `--skip-install`.
* Apply the version prompt to package.json and the OpenAPI document. Escape descriptions for JSON and YAML.
* Fix lint dependencies for both presets and use the native Node debugger.

##  (2025-03-09)

* update README ([d55c4b8](https://github.com/cdimascio/generator-express-no-stress/commit/d55c4b8))
* v10.2.9 ([122a409](https://github.com/cdimascio/generator-express-no-stress/commit/122a409))
* v10.2.9 ([b81f19d](https://github.com/cdimascio/generator-express-no-stress/commit/b81f19d))
* v10.2.9 ([634424e](https://github.com/cdimascio/generator-express-no-stress/commit/634424e))
* v11.0.1 ([cbe87f1](https://github.com/cdimascio/generator-express-no-stress/commit/cbe87f1))
* v6.0.0 - uses ESM, removes babel, and upgrades deps ([cdd4f73](https://github.com/cdimascio/generator-express-no-stress/commit/cdd4f73))



2025-03-09
===================



## <small>10.2.6 (2020-12-25)</small>

* chore: increment patch version ([c3f279b](https://github.com/cdimascio/generator-express-no-stress/commit/c3f279b))
* chore: upgrade deps ([db8f1ec](https://github.com/cdimascio/generator-express-no-stress/commit/db8f1ec))
* fix: malformed contributors ([a14d0fd](https://github.com/cdimascio/generator-express-no-stress/commit/a14d0fd))
* feat: node 14 ([78aeb63](https://github.com/cdimascio/generator-express-no-stress/commit/78aeb63))
* Removed unused app setting ([694d17f](https://github.com/cdimascio/generator-express-no-stress/commit/694d17f)), closes [#60](https://github.com/cdimascio/generator-express-no-stress/issues/60)



## <small>10.2.5 (2020-12-19)</small>

* chore: increment patch version ([c73e6b1](https://github.com/cdimascio/generator-express-no-stress/commit/c73e6b1))
* update deps ([981632d](https://github.com/cdimascio/generator-express-no-stress/commit/981632d))



## <small>10.2.4 (2020-11-29)</small>

* chore: increment patch version ([661b857](https://github.com/cdimascio/generator-express-no-stress/commit/661b857))
* update validator ([58aaa5c](https://github.com/cdimascio/generator-express-no-stress/commit/58aaa5c))



## <small>10.2.3 (2020-11-09)</small>

* chore: increment patch version ([f148ab4](https://github.com/cdimascio/generator-express-no-stress/commit/f148ab4))
* update express-openapi-validator ([5e07854](https://github.com/cdimascio/generator-express-no-stress/commit/5e07854))



## <small>10.2.2 (2020-11-07)</small>

* chore: increment minor version ([8be21b2](https://github.com/cdimascio/generator-express-no-stress/commit/8be21b2))
* chore: increment patch version ([cdbfd5a](https://github.com/cdimascio/generator-express-no-stress/commit/cdbfd5a))
* chore: lockfile ([37f7aac](https://github.com/cdimascio/generator-express-no-stress/commit/37f7aac))
* fix: node 15 openapi validation issue ([5bd2748](https://github.com/cdimascio/generator-express-no-stress/commit/5bd2748))
* feat: upgrade deps ([9c3410e](https://github.com/cdimascio/generator-express-no-stress/commit/9c3410e))
* implement support for v4 express openapi validator ([3909360](https://github.com/cdimascio/generator-express-no-stress/commit/3909360))
* increase patch version ([7f2a34b](https://github.com/cdimascio/generator-express-no-stress/commit/7f2a34b))
* increment patch version ([c56d636](https://github.com/cdimascio/generator-express-no-stress/commit/c56d636))
* update eov deps ([ace7a01](https://github.com/cdimascio/generator-express-no-stress/commit/ace7a01))
* Update Readme.md ([42c8e44](https://github.com/cdimascio/generator-express-no-stress/commit/42c8e44))
* update yeoman and increment minor version ([4f78437](https://github.com/cdimascio/generator-express-no-stress/commit/4f78437))



