import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import validName from "validate-npm-package-name";
import semver from "semver";
import ejs from "ejs";

const templates = fileURLToPath(new URL("./templates/", import.meta.url));
const dockerFiles = new Set(["Dockerfile", ".dockerignore"]);

function apiPath(root) {
  const parts = root.replace(/^\/|\/$/g, "").split("/");
  if (!parts.every((part) => /^[\w-]+$/.test(part))) {
    throw new Error("Use an API path like /api/v1.");
  }
  return "/" + parts.join("/");
}

export function normalize({
  name = "myapp",
  description = "My cool app",
  apiRoot = "/api/v1",
  version = "1.0.0",
  linter = "prettier",
  yarn = false,
  docker = false,
}) {
  if (name.includes("/") || !validName(name).validForNewPackages) {
    throw new Error("Use an unscoped lowercase npm package name.");
  }
  if (!semver.valid(version))
    throw new Error("Use a semantic version like 1.0.0.");
  if (!["prettier", "airbnb"].includes(linter))
    throw new Error("Choose prettier or airbnb.");
  return {
    name,
    description,
    apiRoot: apiPath(apiRoot),
    version: semver.valid(version),
    linter,
    yarn,
    docker,
  };
}

export async function generate(project, destination) {
  const files = await readdir(templates, {
    recursive: true,
    withFileTypes: true,
  });
  const rendered = [];
  for (const file of files) {
    if (!file.isFile()) continue;
    if (!project.docker && dockerFiles.has(file.name)) continue;
    const source = join(file.parentPath, file.name);
    const filename = file.name === "gitignore" ? ".gitignore" : file.name;
    const target = join(
      destination,
      relative(templates, file.parentPath),
      filename
    );
    const contents = ejs.render(await readFile(source, "utf8"), project);
    rendered.push({ target, contents });
  }
  // Claim a new directory before writing anything. Never overwrite a project.
  await mkdir(destination);
  for (const { target, contents } of rendered) {
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, contents, { flag: "wx" });
  }
}
