#!/usr/bin/env node
import { parseArgs } from "node:util";
import { stdout, stderr } from "node:process";
import { createApp } from "./create.js";

const flag = { type: "boolean" };
const string = { type: "string" };
const options = {
  help: { ...flag, short: "h" },
  defaults: flag,
  docker: flag,
  yarn: flag,
  "skip-install": flag,
  "api-root": string,
  "api-version": string,
  description: string,
  template: string,
  linter: string,
};
const usage = `npm create express-no-stress@latest [appname] -- [options]
  --template LANGUAGE    typescript (default) or javascript
  --defaults             Use defaults without asking questions
  --description TEXT     App description
  --api-root PATH        Base path (default /api/v1)
  --api-version VERSION  Initial API version (default 1.0.0)
  --linter PRESET        prettier or airbnb
  --docker               Include Docker files
  --yarn                 Use Yarn Classic instead of npm
  --skip-install         Only generate files`;

async function main() {
  const { values, positionals } = parseArgs({
    options,
    allowPositionals: true,
  });
  if (values.help) {
    stdout.write(usage + "\n");
    return;
  }
  if (positionals.length > 1) {
    throw new Error(usage);
  }
  const app = {
    name: positionals[0],
    template: values.template,
    description: values.description,
    apiRoot: values["api-root"],
    version: values["api-version"],
    linter: values.linter,
    docker: values.docker,
    yarn: values.yarn,
  };
  await createApp(app, { defaults: values.defaults, skipInstall: values["skip-install"] });
}

main().catch((error) => {
  stderr.write(error.message + "\n");
  process.exitCode = 1;
});
