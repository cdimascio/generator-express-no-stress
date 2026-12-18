# 🚂 Express No Stress

![](https://img.shields.io/badge/status-stable-green.svg) [![npm create version](https://img.shields.io/npm/v/create-express-no-stress.svg?label=npm%20create&logo=npm)](https://www.npmjs.com/package/create-express-no-stress) [![yo version](https://img.shields.io/npm/v/generator-express-no-stress.svg?label=yo&logo=yeoman)](https://www.npmjs.com/package/generator-express-no-stress) [![Codacy Badge](https://api.codacy.com/project/badge/Grade/56c006ccc44c47f49d12b6b35fcf35da)](https://www.codacy.com/app/cdimascio/generator-express-no-stress?utm_source=github.com&utm_medium=referral&utm_content=cdimascio/generator-express-no-stress&utm_campaign=Badge_Grade) [![](https://img.shields.io/gitter/room/cdimascio-oss/community?color=%23eb205a)](https://gitter.im/cdimascio-oss/community) [![All Contributors](https://img.shields.io/badge/all_contributors-4-orange.svg?style=flat-square)](#contributors-) ![](https://img.shields.io/badge/license-MIT-blue.svg)

Create an **Express 5** REST API with **TypeScript** (the default) or **JavaScript**. Version 12 uses `npm create` and includes OpenAPI validation, interactive docs, and a working example you can test right away. No global install is required.

[Quick start](#quick-start) · [Prompts](#choose-your-settings) · [Features](#what-you-get) · [Yeoman](#use-yeoman)

[![GitHub stars](https://img.shields.io/github/stars/cdimascio/generator-express-no-stress.svg?style=social&label=Star&maxAge=2592000)](https://GitHub.com/cdimascio/generator-express-no-stress/stargazers/) [![Twitter URL](https://img.shields.io/twitter/url/https/github.com/cdimascio/generator-express-no-stress.svg?style=social)](https://twitter.com/intent/tweet?text=Check%20out%20express-no-stress%20by%20%40CarmineDiMascio%20https%3A%2F%2Fgithub.com%2Fcdimascio%2Fgenerator-express-no-stress%20%F0%9F%91%8D)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/cdimascio/generator-express-no-stress/master/assets/express-no-stress-logo-dark.png">
    <img src="https://raw.githubusercontent.com/cdimascio/generator-express-no-stress/master/assets/express-no-stress-logo-light.png" width="427" alt="Express No Stress">
  </picture>
</p>

## Quick start

Choose one command to create `myapp`. Both offer **TypeScript** (default) and **JavaScript**.

### npm create

```sh
npm create express-no-stress@latest myapp
```

### Yeoman

```sh
npm install -g yo@8 generator-express-no-stress@12
yo express-no-stress myapp
```

Both use the same [prompts](#choose-your-settings) and install dependencies in a new directory. Use Node.js 24.15+ on 24.x, 22.22.2+ on 22.x, or 26+. Only the [Yeoman generator](#use-yeoman) requires `yo`.

### Run your app

With the default npm settings, run the tests and start the development server.

```sh
cd myapp
npm test
npm run dev
```

Open [Swagger UI](http://localhost:3000/api-explorer/) or try the sample API in another terminal.

```sh
curl http://localhost:3000/api/v1/examples
curl -i -H 'Content-Type: application/json' -d '{"name":"demo"}' http://localhost:3000/api/v1/examples
```

### Skip the prompts

Use `--defaults` for TypeScript or add `--template javascript` for JavaScript.

```sh
npm create express-no-stress@latest my-ts-app -- --defaults
npm create express-no-stress@latest my-js-app -- --defaults --template javascript
```

## Choose your settings

Run without an app name to see every prompt. Press Enter to accept each default.

```sh
npm create express-no-stress@latest
```

Here’s how to create a JavaScript API for a bookshop with Docker and Yarn Classic.

| Prompt | Default | Bookshop example | CLI equivalent |
| --- | --- | --- | --- |
| Language | TypeScript | JavaScript | `--template javascript` |
| App name | `myapp` | `bookshop` | `bookshop` before `--` |
| App description | My cool app | Book catalog API | `--description "Book catalog API"` |
| API root | `/api/v1` | `/api/v2` | `--api-root /api/v2` |
| Version | `1.0.0` | `2.0.0` | `--api-version 2.0.0` |
| Lint rules | Prettier | Airbnb-style | `--linter airbnb` |
| Include Docker files? | No | Yes | `--docker` |
| Package manager | npm | Yarn Classic | `--yarn` |

The app name becomes the directory and npm package name. Choose a lowercase name for a new directory. **Version** sets the app version in both `package.json` and the OpenAPI document.

To repeat the same choices without prompts, install Yarn Classic first and run the following command.

```sh
npm create express-no-stress@latest bookshop -- --defaults \
  --template javascript \
  --description "Book catalog API" \
  --api-root /api/v2 \
  --api-version 2.0.0 \
  --linter airbnb \
  --docker --yarn
cd bookshop
yarn run dev
```

- Use `--` to pass options through npm. Supplied values skip their prompts.
- Use `--defaults` for unattended runs. Any options you supply override the defaults.
- Add `--skip-install` to write files only. Run `npm install` and `npm run lint:fix` in the app directory afterward, or use the equivalent Yarn commands.
- Run `npm create express-no-stress@latest -- --help` for all options.

## What you get

| Feature | What it does |
| --- | --- |
| [Express 5](https://expressjs.com/) | Start with a working REST API, example routes, controllers, and a service using native ES modules. |
| TypeScript or JavaScript | TypeScript uses strict checks, `tsx` in development, and `tsc` for production. JavaScript runs directly in Node.js. |
| [OpenAPI 3](https://swagger.io/specification/) | Define endpoints and validation rules in `server/common/api.yml`. Request validation is on by default. Response validation is optional. |
| [Swagger UI](https://swagger.io/tools/swagger-ui/) | Browse the API and send requests from `/api-explorer/`. |
| [Pino](https://github.com/pinojs/pino) | Read formatted logs in development and match a response’s `X-Request-ID` to its structured request log. |
| [dotenv](https://github.com/motdotla/dotenv) | Configure the port, log level, request size limit, and spec URL in `.env`. |
| HTTP security | Helmet sets response headers. Unexpected server errors return a generic message. |
| Health and shutdown | Check liveness at `/health` and readiness at `/ready`. The server gives active requests time to finish on shutdown. |
| Tests | Run Mocha, Chai, and Supertest integration tests for routes, validation, documentation, and readiness. |
| [ESLint](https://eslint.org/) | Choose Prettier or Airbnb-style rules and run automatic fixes. |
| Optional Docker files | Generate a Dockerfile and `.dockerignore`. TypeScript builds in a separate stage. |

## Work on your app

Run these commands inside the generated directory. If you selected Yarn Classic, replace `npm` with `yarn`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Restart the development server when source files change. |
| `npm test` | Run integration tests. |
| `npm run lint` / `npm run lint:fix` | Check code or apply automatic fixes. |
| `npm run dev:debug` / `npm run test:debug` | Attach a Node.js debugger to the server or tests. |
| `npm run typecheck` | Check TypeScript without writing output. |
| `npm run build` | Compile TypeScript and copy the OpenAPI document to `dist/`. |
| `npm start` | Run the production server. Build first for TypeScript. |

### Run in production

For TypeScript, check the types and compile the server before starting it.

```sh
npm run typecheck
npm run build
npm start
```

Deploy `dist/` and `public/` together with the production dependencies. JavaScript apps run directly from `server/` with `npm start`.

### Run with Docker

If you selected Docker, build from the generated app directory after installing dependencies. Stop the development server first to free port 3000.

```sh
docker build -t myapp .
docker run --rm -p 127.0.0.1:3000:3000 myapp
```

Check [readiness](http://localhost:3000/ready) before sending API requests.

### Add an endpoint

Register the route in `server/routes.ts` or `server/routes.js` and describe it in `server/common/api.yml`. Follow the examples in `server/api/` and add an integration test in `test/`.

[express-openapi-validator](https://github.com/cdimascio/express-openapi-validator) checks requests against the spec. To check responses too, set `OPENAPI_ENABLE_RESPONSE_VALIDATION=true` in `.env` and restart the server.

### Explore the API

Open [Swagger UI](http://localhost:3000/api-explorer/) to inspect the example operations. The default [OpenAPI document](http://localhost:3000/api/v1/spec) is served at `/api/v1/spec`.

![Swagger UI overview](https://raw.githubusercontent.com/cdimascio/generator-express-no-stress/master/assets/interactive-doc1.png)

Expand **POST /examples**, select **Try it out**, enter `{"name":"demo"}`, and select **Execute**. The API returns `201 Created`.

![Interactive API documentation](https://raw.githubusercontent.com/cdimascio/generator-express-no-stress/master/assets/interactive-doc.png)

### Try request validation

Send `{}` in Swagger UI or run the command below. The API returns `400 Bad Request` and identifies the missing `name` field.

```sh
curl -i -H 'Content-Type: application/json' -d '{}' http://localhost:3000/api/v1/examples
```

![Validation error for a missing name](https://raw.githubusercontent.com/cdimascio/generator-express-no-stress/master/assets/api-validation.png)

### Read the logs

Pino logs both requests as JSON. Look for the `201` and `400` status codes and the unique `requestId` for each request.

![Structured JSON logs](https://raw.githubusercontent.com/cdimascio/generator-express-no-stress/master/assets/logging-raw.png)

Development mode formats the same events for the terminal.

![Formatted development logs](https://raw.githubusercontent.com/cdimascio/generator-express-no-stress/master/assets/logging-pretty.png)

## Use Yeoman

Use yo 8 with `generator-express-no-stress` v12. Put the app name before the options. Run one of these examples after installation.

```sh
npm install -g yo@8 generator-express-no-stress@12

# Interactive setup
yo express-no-stress myapp

# TypeScript defaults
yo express-no-stress my-ts-app --defaults

# JavaScript with Docker
yo express-no-stress my-js-app --defaults --template javascript --docker
```

Use the same [prompt options](#choose-your-settings) as the npm CLI. Pass flags directly to `yo` without the npm separator. Both commands require a new project directory.

### Keep using v11.1.0

For the previous Express 4 JavaScript template, pin the generator to v11.1.0.

```sh
npm install -g yo@8 generator-express-no-stress@11.1.0
yo express-no-stress myapp
cd myapp
npm run dev
```

For a noninteractive run, use `yo express-no-stress myapp --defaults`. Existing generated apps can keep their current dependencies and scripts.

## License

[MIT](LICENSE)


<a href="https://www.buymeacoffee.com/m97tA5c" target="_blank"><img src="https://bmc-cdn.nyc3.digitaloceanspaces.com/BMC-button-images/custom_images/yellow_img.png" alt="Buy Me A Coffee" style="height: auto !important;width: auto !important;" ></a>

## Contributors ✨

Thanks goes to these wonderful people ([emoji key](https://allcontributors.org/docs/en/emoji-key)):

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tr>
    <td align="center"><a href="https://github.com/leosuncin"><img src="https://avatars1.githubusercontent.com/u/4307697?v=4" width="100px;" alt=""/><br /><sub><b>Jaime Leonardo Suncin Cruz</b></sub></a><br /><a href="https://github.com/cdimascio/generator-express-no-stress/commits?author=leosuncin" title="Code">💻</a></td>
    <td align="center"><a href="https://github.com/amygdaloideum"><img src="https://avatars2.githubusercontent.com/u/18416252?v=4" width="100px;" alt=""/><br /><sub><b>Daniel Bornstrand</b></sub></a><br /><a href="https://github.com/cdimascio/generator-express-no-stress/commits?author=amygdaloideum" title="Code">💻</a></td>
    <td align="center"><a href="http://www.about.me/jasoncorns"><img src="https://avatars2.githubusercontent.com/u/3839416?v=4" width="100px;" alt=""/><br /><sub><b>Jason Corns</b></sub></a><br /><a href="https://github.com/cdimascio/generator-express-no-stress/commits?author=JasonAllenCorns" title="Documentation">📖</a></td>
    <td align="center"><a href="http://frankcalise.com"><img src="https://avatars0.githubusercontent.com/u/374022?v=4" width="100px;" alt=""/><br /><sub><b>Frank Calise</b></sub></a><br /><a href="https://github.com/cdimascio/generator-express-no-stress/commits?author=frankcalise" title="Documentation">📖</a></td>
    <td align="center"><a href="https://blog.daskepon.com/"><img src="https://avatars0.githubusercontent.com/u/6374952?v=4" width="100px;" alt=""/><br /><sub><b>Daisuke Tsuji</b></sub></a><br /><a href="https://github.com/cdimascio/generator-express-no-stress/commits?author=daskepon" title="Documentation">📖</a></td>
    <td align="center"><a href="https://github.com/uronly14me"><img src="https://avatars2.githubusercontent.com/u/5186814?v=4" width="100px;" alt=""/><br /><sub><b>Sangbeom Han</b></sub></a><br /><a href="https://github.com/cdimascio/generator-express-no-stress/commits?author=uronly14me" title="Documentation">📖</a></td>
    <td align="center"><a href="http://mkly.io"><img src="https://avatars1.githubusercontent.com/u/965353?v=4" width="100px;" alt=""/><br /><sub><b>Mike Lay</b></sub></a><br /><a href="https://github.com/cdimascio/generator-express-no-stress/commits?author=mkly" title="Documentation">📖</a></td>
    <td align="center"><a href="https://github.com/jodejar214"><img src="https://avatars2.githubusercontent.com/u/9385902?v=4" width="100px;" alt=""/><br /><sub><b>jodejar214</b></sub></a><br /><a href="https://github.com/cdimascio/generator-express-no-stress/commits?author=jodejar214" title="Code">💻</a></td>
  </tr>
</table>

<!-- markdownlint-enable -->
<!-- prettier-ignore-end -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind welcome!
