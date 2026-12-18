import Generator from "yeoman-generator";
import { createApp } from "create-express-no-stress";

export default class ExpressNoStress extends Generator {
  constructor(args, options) {
    super(args, options);
    this.argument("appname", { type: String, required: false });
    this.option("template", { type: String, description: "typescript (default) or javascript" });
    this.option("description", { type: String, description: "App description" });
    this.option("api-root", { type: String, description: "API base path" });
    this.option("api-version", { type: String, description: "Initial API version" });
    this.option("linter", { type: String, description: "prettier or airbnb" });
    this.option("docker", { type: Boolean, description: "Include Docker files" });
    this.option("yarn", { type: Boolean, description: "Use Yarn Classic" });
    this.option("defaults", { type: Boolean, description: "Skip prompts" });
  }

  async writing() {
    if (this.args.length > 1) {
      throw new Error("Use yo express-no-stress [appname] [options].");
    }
    const { appname, template, description, apiRoot, apiVersion, linter, docker, yarn,
      defaults, skipInstall } = this.options;
    const app = {
      name: appname,
      template,
      description,
      apiRoot,
      version: apiVersion,
      linter,
      docker,
      yarn,
    };
    try {
      await createApp(app, { defaults, skipInstall });
    } catch (error) {
      // yo treats error.code as a numeric exit status, even for filesystem errors.
      throw new Error(error.message, { cause: error });
    }
  }
}
