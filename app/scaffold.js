import {
  mkdir,
  readFile,
  readdir,
  realpath,
  writeFile,
} from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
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
  if (parts[0].toLowerCase() === "api-explorer") {
    throw new Error("The /api-explorer API path is reserved for documentation.");
  }
  return "/" + parts.join("/");
}

function reservedName(name) {
  return name.endsWith(".") || /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(name);
}

function packageName(name) {
  if (
    reservedName(name) ||
    !/^[a-z0-9-][a-z0-9._-]*$/.test(name) ||
    !validName(name).validForNewPackages
  ) {
    throw new Error("Use an unscoped lowercase npm package name.");
  }
  return name;
}

function apiVersion(version) {
  const parsed = semver.parse(version);
  if (!parsed) {
    throw new Error("Use a semantic version like 1.0.0.");
  }
  return parsed.build.length ? parsed.version + "+" + parsed.build.join(".") : parsed.version;
}

export function normalize({
  name = "myapp",
  template = "typescript",
  description = "My cool app",
  apiRoot = "/api/v1",
  version = "1.0.0",
  linter = "prettier",
  yarn = false,
  docker = false,
}) {
  if (!["typescript", "javascript"].includes(template)) {
    throw new Error("Choose typescript or javascript.");
  }
  if (!["prettier", "airbnb"].includes(linter)) {
    throw new Error("Choose prettier or airbnb.");
  }
  return {
    name: packageName(name),
    ts: template === "typescript",
    description,
    apiRoot: apiPath(apiRoot),
    version: apiVersion(version),
    linter,
    yarn,
    docker,
  };
}

export function childPath(root, name) {
  const target = resolve(root, name);
  const local = relative(root, target);
  if (!local || isAbsolute(local) || local.split(sep)[0] === "..") {
    throw new Error("Path outside project or template directory");
  }
  return target;
}

function enabled(name, project) {
  if (name.startsWith("tsconfig.")) {
    return project.ts;
  }
  return project.docker || !dockerFiles.has(name);
}

function include(file, project) {
  if (file.isSymbolicLink()) {
    throw new Error("Template symlinks are not supported.");
  }
  return file.isFile() && enabled(file.name, project);
}

async function render(file, project) {
  const dir = relative(templates, file.parentPath);
  const source = childPath(templates, resolve(file.parentPath, file.name));
  const ext = project.ts ? "ts" : "js";
  const name = file.name === "gitignore" ? ".gitignore" : file.name.replace(/\.ejs$/, "." + ext);
  // Only regular files in the packaged template tree may be rendered.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  const template = await readFile(source, "utf8");
  const type = (value) => project.ts ? ": " + value : "";
  return { dir, name, contents: ejs.render(template, { ...project, type, ext }) };
}

async function writeOutput(root, { dir, name, contents }) {
  const target = childPath(root, resolve(root, dir, name));
  // The root is newly created and private. Check the resolved parent before writing.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  await mkdir(dirname(target), { recursive: true });
  // Resolve the checked parent again to detect redirected output paths.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  const parent = await realpath(dirname(target));
  const output = childPath(root, resolve(parent, name));
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  await writeFile(output, contents, { flag: "wx" });
}

export async function generate(project) {
  const cwd = await realpath(".");
  const destination = childPath(cwd, packageName(project.name));
  // The template directory is constant and relative to this installed module.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  const files = await readdir(templates, {
    recursive: true,
    withFileTypes: true,
  });
  const rendered = await Promise.all(
    files
      .filter((file) => include(file, project))
      .map((file) => render(file, project))
  );
  // Atomic creation rejects existing files, directories and symlinks.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  await mkdir(destination, { mode: 0o700 });
  for (const file of rendered) {
    await writeOutput(destination, file);
  }
  return destination;
}
