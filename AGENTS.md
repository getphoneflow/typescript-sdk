# AGENTS.md

TypeScript SDK for the Phoneflow API, published to npm as `phoneflow`.

## Structure

- `src/client/`: generated from the OpenAPI spec by `@hey-api/openapi-ts`. Never edit manually.
- `src/index.ts`: hand-written entry point (`Phoneflow` client, `PhoneflowError`).
- `openapi-ts.config.ts`: generator config.

TypeScript is pinned to 6.x: `@hey-api/openapi-ts` needs the TypeScript compiler API, which TypeScript 7 no longer ships.

## Releasing a new version

1. Regenerate if the API changed: `pnpm generate`, then review the diff in `src/client/`.

2. Add an entry at the top of `CHANGELOG.md` with the new version as heading, e.g. `## 0.2.0`.

3. Run `pnpm release` and pick the version that matches the changelog heading. While on `0.x`, use minor for new features or breaking changes and patch for fixes.

   `bumpp` updates `package.json`, commits every change as `chore: release vX.Y.Z`, creates the `vX.Y.Z` tag and pushes both.

4. The tag triggers `.github/workflows/publish.yml`, which checks that the tag matches `package.json`, builds and publishes to npm through Trusted Publishing with provenance.
