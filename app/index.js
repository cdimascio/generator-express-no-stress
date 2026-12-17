#!/usr/bin/env node
import { parseArgs } from "node:util";
import { resolve } from "node:path";
import {
  cancel,
  confirm,
  intro,
  isCancel,
  outro,
  select,
  text,
} from "@clack/prompts";
import { execa } from "execa";
import { generate, normalize } from "./scaffold.js";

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
  linter: string,
};
const usage = `npm create express-no-stress@latest [appname] -- [options]
  --defaults             Use defaults without asking questions
  --description TEXT     App description
  --api-root PATH        Base path (default /api/v1)
  --api-version VERSION  Initial API version (default 1.0.0)
  --linter PRESET        prettier or airbnb
  --docker               Include Docker files
  --yarn                 Use Yarn Classic instead of npm
  --skip-install         Only generate files`;

const cancelled = new Error("Cancelled");
async function ask(prompt) {
  const answer = await prompt;
  if (isCancel(answer)) throw cancelled;
  return answer;
}

function input(message, fallback) {
  return ask(text({ message, placeholder: fallback, defaultValue: fallback }));
}

async function prompts(app) {
  intro("Express No Stress · OpenAPI 3");
  app.name ??= await input("App name", "myapp");
  app.description ??= await input("App description", "My cool app");
  app.apiRoot ??= await input("API root", "/api/v1");
  app.version ??= await input("Version", "1.0.0");
  app.linter ??= await ask(
    select({
      message: "Lint rules",
      options: [
        { value: "prettier", label: "Prettier" },
        { value: "airbnb", label: "Airbnb-style" },
      ],
    })
  );
  app.docker ??= await ask(
    confirm({ message: "Include Docker files?", initialValue: false })
  );
  app.yarn ??=
    (await ask(
      select({
        message: "Package manager",
        options: [
          { value: "npm", label: "npm" },
          { value: "yarn", label: "Yarn Classic" },
        ],
      })
    )) === "yarn";
  outro("Creating your application");
}

async function main() {
  const { values, positionals } = parseArgs({
    options,
    allowPositionals: true,
  });
  if (values.help) return console.log(usage);
  if (positionals.length > 1) throw new Error(usage);
  const app = {
    name: positionals[0],
    description: values.description,
    apiRoot: values["api-root"],
    version: values["api-version"],
    linter: values.linter,
    docker: values.docker,
    yarn: values.yarn,
  };
  if (!values.defaults) await prompts(app);
  const project = normalize(app);
  const cwd = resolve(project.name);
  await generate(project, cwd);
  const manager = project.yarn ? "yarn" : "npm";
  const run = (args) => execa(manager, args, { cwd, stdio: "inherit" });
  if (!values["skip-install"]) {
    await run(["install"]);
    await run(["run", "lint:fix"]);
  }
  console.log("cd " + project.name);
  if (values["skip-install"])
    console.log(manager + " install && " + manager + " run lint:fix");
  console.log(manager + " run dev");
}

main().catch((error) => {
  if (error === cancelled) return cancel("No files created.");
  console.error(error.message);
  process.exitCode = 1;
});
