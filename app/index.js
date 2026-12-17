"use strict";
const Generator = require("yeoman-generator");
const path = require("path");
const semver = require("semver");

function projectName(name, base) {
  if (path.isAbsolute(name) || name.split(/[\\/]/).includes("..")) {
    throw new Error("The app directory must be inside the current directory.");
  }
  return name === "." ? path.basename(base) : name;
}

function apiPath(root) {
  if (root === "/") {
    return "";
  }
  const segments = root.replace(/^\/|\/$/g, "").split("/");
  if (
    !segments.every(
      (part) => /^[\w.-]+$/.test(part) && part !== "." && part !== ".."
    )
  ) {
    throw new Error("Use a path like /api/v1.");
  }
  return "/" + segments.join("/");
}

function apiVersion(value) {
  const version = semver.valid(value);
  if (!version) {
    throw new Error("Use a semantic version like 1.0.0.");
  }
  return version;
}

function lintPreset(value) {
  if (!["airbnb", "prettier"].includes(value)) {
    throw new Error("Choose prettier or airbnb.");
  }
  return value;
}

module.exports = class extends Generator {
  constructor(args, opts) {
    // yo 8 exposes sharedFs only. Yeoman Generator 5.8 expects an editor too.
    const env = opts.env;
    const needsEditor = env && !env.fs && env.sharedFs;
    if (needsEditor) {
      env.fs = require("mem-fs-editor").create(env.sharedFs);
    }
    try {
      super(args, opts);
    } finally {
      if (needsEditor) {
        delete env.fs;
      }
    }
    this.choiceType = needsEditor ? "select" : "list";
    this.argument("appname", { type: String, required: false });
    this.option("yarn", {
      description: "Use Yarn as the package manager",
    });
    this.option("docker", {
      description: "Install Docker artifacts including a Dockerfile",
    });

    this.option("defaults", {
      type: Boolean,
      description: "Use default prompt answers",
    });
    this.option("api-root", { type: String, description: "Set the API root" });
    this.option("api-version", {
      type: String,
      description: "Set the initial version",
    });
    this.option("linter", {
      type: String,
      description: "Select prettier or airbnb",
    });

    this.defaultLinter = this.options.linter || "prettier";
    this.useYarn = this.options.yarn;
    this.docker = this.options.docker;
    this.name = this.options.appname || "myapp";
    this.description = "My cool app";
    this.version = this.options.apiVersion || "1.0.0";
    this.apiRoot = this.options.apiRoot || "/api/v1";
    this.specification = "openapi_3";
  }

  initializing() {}

  async prompting() {
    const prompts = [
      {
        type: "input",
        name: "description",
        message: `App description [${this.description}]`,
      },
      {
        type: "input",
        name: "apiRoot",
        message: `API Root [${this.apiRoot}]`,
      },
      {
        type: "input",
        name: "apiVersion",
        message: `Version [${this.version}]`,
      },
      {
        type: this.choiceType,
        name: "specification",
        message: `OpenAPI spec version`,
        choices: [
          { name: "OpenApi 3", value: "openapi_3" },
          // { name: 'Swagger 2', value: 'swagger_2' },
        ],
        default: "openapi_3",
      },
      {
        type: this.choiceType,
        name: "linter",
        message: `Linter`,
        choices: [
          { name: "Prettier", value: "prettier" },
          { name: "Airbnb", value: "airbnb" },
        ],
        default: this.defaultLinter,
      },
    ];

    if (!this.options.appname) {
      prompts.unshift({
        type: "input",
        name: "name",
        message: `App name [${this.name}]`,
      });
    }

    const answers = this.options.defaults ? {} : await this.prompt(prompts);
    this._applyAnswers(answers);
  }

  _applyAnswers(answers) {
    this.name = answers.name || this.name;
    this.packageName = projectName(this.name, this.destinationRoot());
    this.description = answers.description || this.description;
    this._applyApiSettings(answers);
  }

  _applyApiSettings(answers) {
    this.version = apiVersion(answers.apiVersion || this.version);
    this.apiRoot = apiPath(answers.apiRoot || this.apiRoot);
    this.linter = lintPreset(answers.linter || this.defaultLinter);
  }

  configuring() {}

  default() {}

  get writing() {
    return {
      appStaticFiles() {
        const src = this.sourceRoot() + "/**";
        const dest = this.destinationPath(this.name);

        const files = [
          "package.json",
          "README.md",
          ".env",
          "eslint.config.mjs",
          "server/routes.js",
          "test/examples.controller.js",
          "server/common/api.yml",
          "server/common/server.js",
          "server/api/middlewares/error.handler.js",
          "server/api/controllers/examples/controller.js",
          "public/api-explorer/index.html",
          "public/api-explorer/swagger-ui-standalone-preset.js",
          "public/index.html",
          "gitignore",
        ];

        const copyOpts = {
          globOptions: {
            ignore: [],
          },
        };

        if (this.specification === "openapi_3") {
          copyOpts.globOptions.ignore.push(
            this.templatePath("server/common/swagger.js")
          );
          copyOpts.globOptions.ignore.push(
            this.templatePath("server/common/api.v2.yml")
          );
        } else {
          files.push("server/common/api.v2.yml");
          copyOpts.globOptions.ignore.push(src + "/server/common/api.yml");
        }
        if (!this.docker) {
          copyOpts.globOptions.ignore.push(
            this.templatePath("Dockerfile"),
            this.templatePath(".dockerignore")
          );
        }

        this.fs.copy(src, dest, copyOpts);
        this.fs.copy(this.templatePath(".*"), dest, copyOpts);

        const opts = {
          name: this.packageName,
          title: this.packageName,
          description: this.description,
          version: this.version,
          apiRoot: this.apiRoot,
          linter: this.linter,
          specification: this.specification,
        };

        files.forEach((f) => {
          this.fs.copyTpl(
            this.templatePath(f),
            this.destinationPath(`${this.name}/${f}`),
            opts,
            copyOpts
          );
        });

        this.fs.move(
          this.destinationPath(`${this.name}`, "gitignore"),
          this.destinationPath(`${this.name}`, ".gitignore")
        );
        if (this.specification !== "openapi_3") {
          this.fs.move(
            this.destinationPath(`${this.name}`, "server/common/api.v2.yml"),
            this.destinationPath(`${this.name}`, "server/common/api.yml")
          );
        }
      },
    };
  }

  conflicts() {}

  async install() {
    if (this.options.skipInstall) {
      return;
    }
    const manager = this.useYarn ? "yarn" : "npm";
    for (const args of [["install"], ["run", "lint:fix"]]) {
      await this.spawnCommand(manager, args, {
        cwd: this.destinationPath(this.name),
      });
    }
  }
};
