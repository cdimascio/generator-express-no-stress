# create-express-no-stress

Create an Express 5 service with OpenAPI 3 validation, Swagger UI, structured
logging, sample routes and integration tests. This repository also hosts the
[11.x Yeoman generator](https://github.com/cdimascio/generator-express-no-stress/tree/v11.1.0).

## Try the version 12 preview

Use Node 22.22.2+ on 22.x, 24.15+ on 24.x, or 26+. Run these commands in
the checkout to try the CLI without publishing or installing a global tool.

```sh
npm ci
npm test
node app/index.js myapp
cd myapp
npm run dev
```

After publication, start a new project with `npm create express-no-stress@latest myapp`.
The CLI asks for the project name if omitted, description, API path, API version,
lint preset, Docker support and package manager. Use a new directory named
after an unscoped npm package. The CLI refuses to overwrite an existing directory.

### Automation

```sh
node app/index.js shop --defaults --api-root /shop/v2 --api-version 2.0.0 --docker
```

With npm create, put `--` before the generator flags.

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

## Run the generated service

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
