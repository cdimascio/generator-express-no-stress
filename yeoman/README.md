# Express No Stress for Yeoman

Generate an Express 5 API with TypeScript (default) or JavaScript, OpenAPI validation, Swagger UI, tests, and optional Docker files.

Use Node.js 22.22.2+ on 22.x, 24.15+ on 24.x, or 26+. Install yo 8 and this generator.

```sh
npm install -g yo@8 generator-express-no-stress@12
yo express-no-stress myapp
cd myapp
npm run dev
```

Open [Swagger UI](http://localhost:3000/api-explorer/). For unattended generation, put the app name before flags and use a new directory.

```sh
yo express-no-stress my-ts-app --defaults
yo express-no-stress my-js-app --defaults --template javascript --docker
```

Version 12 uses the same prompts and templates as `npm create express-no-stress@latest`. See the [full guide](https://github.com/cdimascio/generator-express-no-stress#choose-your-settings) for options and scripts.

To keep the Express 4 JavaScript template, install `generator-express-no-stress@11.1.0` with yo 8.
