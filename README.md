# 🚂 Express No Stress

[![v12 preview](https://img.shields.io/badge/v12-preview-8250df.svg)](#try-v12-locally)
[![Stable npm release](https://img.shields.io/npm/v/generator-express-no-stress.svg?label=npm%20%7C%20Yeoman)](https://www.npmjs.com/package/generator-express-no-stress)
[![Codacy Grade](https://api.codacy.com/project/badge/Grade/56c006ccc44c47f49d12b6b35fcf35da)](https://app.codacy.com/gh/cdimascio/generator-express-no-stress/dashboard)
[![Gitter community](https://img.shields.io/badge/chat-Gitter-eb205a.svg?logo=gitter)](https://gitter.im/cdimascio-oss/community)
[![All Contributors](https://img.shields.io/badge/all_contributors-8-orange.svg?style=flat-square)](#contributors-)
[![MIT license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Generate a REST API with OpenAPI 3 validation, Swagger UI, structured logging,
example routes and integration tests.

[![GitHub stars](https://img.shields.io/github/stars/cdimascio/generator-express-no-stress.svg?style=social&label=Star&maxAge=2592000)](https://GitHub.com/cdimascio/generator-express-no-stress/stargazers/) [![Twitter URL](https://img.shields.io/twitter/url/https/github.com/cdimascio/generator-express-no-stress.svg?style=social)](https://twitter.com/intent/tweet?text=Check%20out%20express-no-stress%20by%20%40CarmineDiMascio%20https%3A%2F%2Fgithub.com%2Fcdimascio%2Fgenerator-express-no-stress%20%F0%9F%91%8D)

<p align="center">
<img alt="Express No Stress" src="https://raw.githubusercontent.com/cdimascio/generator-express-no-stress/master/assets/express-no-stress-logo-v.png">
</p>

| Version | HTTP framework | How to start |
| --- | --- | --- |
| [v12 preview](#try-v12-locally) | Express 5 | Run the new CLI locally with `npm create` |
| [v11.1.0 stable](#use-v1110-with-yeoman) | Express 4 | Install the published Yeoman generator |

For either example, use Node 24.15 or newer on the 24.x line. The v12 CLI
also supports Node 22.22.2+ on 22.x and Node 26+.

## Try v12 locally

**Version 12 is unpublished.** The following commands install the preview
in a new directory. They leave your global npm packages unchanged.

```sh
mkdir express-no-stress-preview
cd express-no-stress-preview
git clone --depth 1 --branch codex/create-express-no-stress https://github.com/cdimascio/generator-express-no-stress.git source
npm init -y
npm install --no-save "./$(npm pack ./source --silent)"
npm create express-no-stress myapp
cd myapp
npm test
npm run dev
```

Run the create command from the preview directory. Adding `@latest` asks
the public registry for the package and returns a 404 until v12 is published.
If you already have the v12 source checked out, you can also run `npm ci`
and `node app/index.js myapp` from the repository root.

The CLI asks for the app name if omitted, description, API root, version,
lint preset, Docker support and package manager. Choose a new directory with
an unscoped npm package name. The CLI refuses to overwrite existing directories.

### After v12 is published

```sh
npm create express-no-stress@latest myapp
```

### Automate v12 generation

Pass generator options after `--`. This example runs from the preview directory
and creates a service with Docker support without asking questions.

```sh
npm create express-no-stress shop -- --defaults --api-root /shop/v2 --api-version 2.0.0 --docker
```

| Option | Default | Purpose |
| --- | --- | --- |
| `--defaults` | off | Skip prompts |
| `--description` | My cool app | Set the app description |
| `--api-root` | /api/v1 | Set the API base path |
| `--api-version` | 1.0.0 | Set the package and OpenAPI version |
| `--linter` | prettier | Select prettier or airbnb |
| `--yarn` | off | Install with Yarn Classic |
| `--docker` | off | Generate a Dockerfile and .dockerignore |
| `--skip-install` | off | Only write files. Install dependencies and run lint:fix before starting. |

## Use v11.1.0 with Yeoman

Choose [generator-express-no-stress 11.1.0](https://www.npmjs.com/package/generator-express-no-stress/v/11.1.0)
for the published Express 4 generator. Run these commands from the directory
where you want to create your app.

```sh
npm install -g yo@8 generator-express-no-stress@11.1.0
yo express-no-stress myapp
cd myapp
npm test
npm run dev
```

The `yo@8` range selects the latest 8.x CLI. If you already have yo 4.3.0,
you can keep it and install only `generator-express-no-stress@11.1.0`.

For unattended generation, pass the options directly to Yeoman.

```sh
yo express-no-stress shop --defaults --api-root /shop/v2 --api-version 2.0.0 --docker
```

See the [v11.1.0 README](https://github.com/cdimascio/generator-express-no-stress/blob/v11.1.0/README.md)
for all Yeoman options. The two commands create separate projects. Use a
different app name when trying both in the same directory.

## Run the generated v12 service

- `npm run dev` starts a reloading development server.
- `npm start` runs the server directly with Node.
- `npm test` runs Mocha, Chai and Supertest against an in-process app.
- `npm run lint` checks the project with ESLint 10 and Prettier.
- `npm run dev:debug` and `npm run test:debug` enable the Node inspector.

Open [Swagger UI](http://localhost:3000/api-explorer/) to explore the API.
The default spec is at `/api/v1/spec`. To add endpoints, edit
`server/common/api.yml` and `server/routes.js`. Set
`OPENAPI_ENABLE_RESPONSE_VALIDATION=true` in `.env` for response validation.

## Migrating from Yeoman

Existing generated projects are unchanged. Version 12 generates a new Express 5
application. Review the [Express 5 migration guide](https://expressjs.com/en/guide/migrating-5.html)
when porting custom middleware or routes. The previous generator remains available
as `generator-express-no-stress@11` for users who need Express 4.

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
