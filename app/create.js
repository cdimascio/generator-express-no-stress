import { stdin, stdout } from "node:process";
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

const cancelled = new Error("Cancelled");
async function ask(prompt) {
  const answer = await prompt;
  if (isCancel(answer)) {
    throw cancelled;
  }
  return answer;
}

function input(message, fallback) {
  return ask(text({ message, placeholder: fallback, defaultValue: fallback }));
}

async function apiSettings(app) {
  app.apiRoot ??= await input("API root", "/api/v1");
  app.version ??= await input("Version", "1.0.0");
}

async function tooling(app) {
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
}

function requireTerminal() {
  if (!stdin.isTTY) {
    throw new Error("Interactive prompts require a terminal. Use --defaults for noninteractive setup.");
  }
}

async function prompts(app) {
  requireTerminal();
  intro("Express No Stress · OpenAPI 3");
  app.template ??= await ask(select({
    message: "Language",
    initialValue: "typescript",
    options: [
      { value: "typescript", label: "TypeScript" },
      { value: "javascript", label: "JavaScript" },
    ],
  }));
  app.name ??= await input("App name", "myapp");
  app.description ??= await input("App description", "My cool app");
  await apiSettings(app);
  await tooling(app);
  outro("Creating your application");
}

function instructions(name, manager, commands) {
  const remaining = commands.map((args) => [manager, ...args].join(" "));
  return ["cd ./" + name, ...remaining, manager + " run dev"].join("\n") + "\n";
}

async function setup(cwd, manager, commands) {
  while (commands.length) {
    await execa(manager, commands[0], { cwd, stdio: "inherit" });
    commands.shift();
  }
}

async function create(project, skipInstall) {
  const cwd = await generate(project);
  const manager = project.yarn ? "yarn" : "npm";
  const commands = [["install"], ["run", "lint:fix"]];
  const remaining = () => instructions(project.name, manager, commands);
  if (!skipInstall) {
    try {
      await setup(cwd, manager, commands);
    } catch (error) {
      throw new Error(error.message + "\nProject files saved. Resume with:\n" + remaining(), {
        cause: error,
      });
    }
  }
  stdout.write(remaining());
}

export async function createApp(app, { defaults, skipInstall }) {
  try {
    if (!defaults) {
      await prompts(app);
    }
    await create(normalize(app), skipInstall);
  } catch (error) {
    if (error === cancelled) {
      cancel("No files created.");
      return;
    }
    throw error;
  }
}
