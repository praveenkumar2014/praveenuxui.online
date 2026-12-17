# Development, build, and test

## Requirements

The scripts use Node.js and built-in modules. `package.json` requires Node.js
18 or newer and declares no third-party package dependencies; no package
installation is needed for the declared commands. The container and CI workflow
currently use Node.js 22.

## Run locally

From the repository root:

```powershell
npm run dev
```

This invokes `node server.cjs` and serves on port `3001` by default. `PORT` can
select the initial port; if it is occupied, the server tries the next port.
`npm start` runs the same command. Open the URL printed by the server.

## Build

```powershell
npm run build
```

The build parses `scripts/data.cjs`, combines the parsed entries with entries
defined in `scripts/generate.cjs`, writes generated JSON and
`DESIGN_SYSTEMS.md`, then updates `index.html`. Review all generated diffs after
running it; it intentionally rewrites generated content.

## Test

`scripts/test.cjs` includes file/schema checks, an inline-JavaScript syntax
check, and HTTP checks against a running server. Start the server in one
terminal, then run in a second:

```powershell
npm test
```

The test defaults to `localhost:3001`; `TEST_PORT` selects another test port.
Run the server on that same port when overriding it. The suite does not claim
browser rendering, accessibility, live indexing, or production deployment
coverage. It checks selected SEO metadata and JSON-LD markup in the local HTML.
The GitHub Actions workflow builds the project and starts the server before
running this suite.
