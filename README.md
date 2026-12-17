# 🚂 Express No Stress

[![v12 preview](https://img.shields.io/badge/v12-preview-8250df.svg)](#try-v12-from-source)
[![Stable npm release](https://img.shields.io/npm/v/generator-express-no-stress.svg?label=npm%20%7C%20Yeoman)](https://www.npmjs.com/package/generator-express-no-stress)
[![Codacy Grade](https://api.codacy.com/project/badge/Grade/56c006ccc44c47f49d12b6b35fcf35da)](https://app.codacy.com/gh/cdimascio/generator-express-no-stress/dashboard)
[![Gitter community](https://img.shields.io/badge/chat-Gitter-eb205a.svg?logo=gitter)](https://gitter.im/cdimascio-oss/community)
[![All Contributors](https://img.shields.io/badge/all_contributors-8-orange.svg?style=flat-square)](#contributors-)
[![MIT license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Generate an Express 5 API in **TypeScript (default)** or **JavaScript**. Both
templates include OpenAPI 3 validation, Swagger UI, structured request logs,
health checks and integration tests.

[![GitHub stars](https://img.shields.io/github/stars/cdimascio/generator-express-no-stress.svg?style=social&label=Star&maxAge=2592000)](https://GitHub.com/cdimascio/generator-express-no-stress/stargazers/) [![Twitter URL](https://img.shields.io/twitter/url/https/github.com/cdimascio/generator-express-no-stress.svg?style=social)](https://twitter.com/intent/tweet?text=Check%20out%20express-no-stress%20by%20%40CarmineDiMascio%20https%3A%2F%2Fgithub.com%2Fcdimascio%2Fgenerator-express-no-stress%20%F0%9F%91%8D)

<p align="center">
<img alt="Express No Stress" src="https://raw.githubusercontent.com/cdimascio/generator-express-no-stress/master/assets/express-no-stress-logo-v.png">
</p>

> **v12 preview** · The unified CLI is available from source. The published
> [v11 Yeoman generators](#use-the-published-v11-generators) are still available
> for Express 4. Existing projects stay unchanged.

## Try v12 from source

Use Node 24.15+ on the 24.x line, 22.22.2+ on 22.x, or 26+. These steps
install the preview in a local directory without changing global packages.

```sh
mkdir express-no-stress-preview
cd express-no-stress-preview
git clone --depth 1 --branch codex/v12-typescript https://github.com/cdimascio/generator-express-no-stress.git source
npm init -y
npm install --no-save "./$(npm pack ./source --silent)"
npm create express-no-stress myapp
```

Press **Enter** at the language prompt for TypeScript, or select **JavaScript**.
The CLI also asks for the description, API root, API version, lint preset,
Docker support and package manager. Use a new directory with an unscoped npm
package name. The generator refuses to overwrite an existing project.

Run the preview commands from the directory where you installed the local package.
**Leave off `@latest` during the preview.** It looks up the unpublished CLI on npm.

### Skip prompts

Pick one of these examples. Put generator flags after the second `--`.

```sh
# TypeScript by default
npm create express-no-stress catalog -- --defaults

# JavaScript with Docker and a custom API root
npm create express-no-stress orders -- --template javascript --defaults --docker --api-root /orders/v2
```

### Start the generated app

```sh
cd myapp
npm test
npm run dev
```

Open [Swagger UI](http://localhost:3000/api-explorer/) or try the default
API in a second terminal.

```sh
curl http://localhost:3000/api/v1/examples
curl -i -H 'Content-Type: application/json' -d '{"name":"demo"}' http://localhost:3000/api/v1/examples
curl http://localhost:3000/ready
```

## Choose a template

| | TypeScript | JavaScript |
| --- | --- | --- |
| CLI flag | `--template typescript` | `--template javascript` |
| Entry point | `server/index.ts` | `server/index.js` |
| Register routes | `server/routes.ts` | `server/routes.js` |
| Type checking | `npm run typecheck` | — |
| Production | `npm run build` then `npm start` | `npm start` |

Both generate native ES modules. TypeScript uses strict checking and `tsx`
for development. The production build writes JavaScript and the API spec to
`dist/`. JavaScript projects run directly on Node.

### CLI options

| Option | Default | Purpose |
| --- | --- | --- |
| `--template` | `typescript` | Choose `typescript` or `javascript` |
| `--defaults` | off | Skip prompts and use supplied options or defaults |
| `--description` | My cool app | Set the app description |
| `--api-root` | `/api/v1` | Set the API base path |
| `--api-version` | `1.0.0` | Set the generated package and OpenAPI version |
| `--linter` | `prettier` | Select `prettier` or `airbnb` |
| `--yarn` | off | Install with Yarn Classic |
| `--docker` | off | Generate a Dockerfile and .dockerignore |
| `--skip-install` | off | Write files only. Run install and `lint:fix` before starting. |

## Customize your service

- Describe endpoints in `server/common/api.yml` and register the routes in
  `server/routes.ts` or `server/routes.js`. Requests are validated against
  the spec. Set `OPENAPI_ENABLE_RESPONSE_VALIDATION=true` in `.env` to validate responses.
- Run `npm run lint` or `npm run lint:fix` for ESLint and Prettier. Use
  `npm run dev:debug` or `npm run test:debug` for the Node inspector.
- Check `/health` for liveness and `/ready` for readiness. Match the
  `X-Request-ID` response header to the `requestId` field in JSON logs.
- With `--docker`, run `docker build -t myapp .` and
  `docker run --rm -p 3000:3000 myapp` from the generated project.

## Use the published v11 generators

Choose one of these for the existing Express 4 workflow. These commands install
the Yeoman tools globally. Use different app names if you try both.

### JavaScript · v11.1.0

```sh
npm install -g yo@8 generator-express-no-stress@11.1.0
yo express-no-stress my-js-app
cd my-js-app
npm run dev
```

The JavaScript generator also supports yo 4.3.0. For unattended generation,
run `yo express-no-stress shop --defaults --docker`. See the
[v11.1.0 guide](https://github.com/cdimascio/generator-express-no-stress/blob/v11.1.0/README.md).

### TypeScript · v11.2.2

```sh
npm install -g yo@4.3.0 generator-express-no-stress-typescript@11.2.2
yo express-no-stress-typescript my-ts-app
cd my-ts-app
npm run dev
```

See the [legacy TypeScript repository](https://github.com/cdimascio/generator-express-no-stress-typescript).
Review the [Express 5 migration guide](https://expressjs.com/en/guide/migrating-5.html)
when porting routes or middleware.

## Developing the generator

From the v12 checkout, run `npm ci`, `npm test` and `node app/index.js myapp`.
After the public v12 release, the standalone command will be
`npm create express-no-stress@latest myapp`.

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
