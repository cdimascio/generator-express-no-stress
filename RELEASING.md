# Releasing Express No Stress

Both npm packages share one version. Update the root manifest and lockfile, the version in `yeoman/package.json`, and its exact dependency on `create-express-no-stress` together. Mark the release in `CHANGE_HISTORY.md`.

## Verify the packages

From a clean checkout of the reviewed release commit, run the following commands with Node 24.15+ on 24.x. Confirm that the scaffold and Yeoman CI jobs pass and review the package contents and dependency audit results.

```sh
npm ci
npm test
bash test/yeoman.sh
npm publish --dry-run
(cd yeoman && npm publish --dry-run)
```

## Publish manually

Use an npm account with publishing rights to both package names. Check the registry and account before publishing. The following example is for 12.0.0.

```sh
npm config get registry
npm whoami
npm publish --access public
npm view create-express-no-stress@12.0.0 version
```

Wait until the registry returns `12.0.0` for the first package. The adapter requires that exact version. If the first publish succeeded, retry only the remaining steps.

```sh
(cd yeoman && npm publish --access public)
npm view generator-express-no-stress@12.0.0 dependencies
```

Test each public entry point in a fresh directory before announcing the release. Keep the GitHub release and both npm packages on the same version.
