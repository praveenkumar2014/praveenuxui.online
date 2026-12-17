# Architecture and actual stack

## Current

- The site is a single `index.html` document with inline CSS and JavaScript. It
  renders a design-system catalog and includes client-side filtering, theme
  selection, saved items, and preview/code-generation interactions.
- Catalog entries are embedded in the page as `DESIGN_SYSTEMS`. Build scripts
  derive them from `scripts/data.cjs` plus web entries in
  `scripts/generate.cjs`.
- `server.cjs` uses Node.js built-ins (`http`, `fs`, `path`) to serve selected
  public root files and assets. `/` maps to `index.html`; it is a static file
  server, not an application API.
- `localStorage` stores the selected theme and saved system names in the
  visitor's browser. There is no shared user or server-side state.
- `scripts/parse.cjs`, `scripts/generate.cjs`, and `scripts/update_html.cjs`
  form the build pipeline. The generated catalog is also written to
  `DESIGN_SYSTEMS.md`.
- The package manifest declares no dependencies. The page references Lucide
  from `unpkg.com`; do not assume that CDN or other external resources are
  self-hosted.
- The repository includes a Dockerfile and Compose configuration, plus a
  GitHub Actions workflow for build and test. The container and workflow use
  Node.js 22; the package manifest declares a minimum of Node.js 18.

## Not established

No framework, database, application API, production monitoring, or production
product integrations are declared in the inspected files. See
[readiness](readiness.md) before treating future product capabilities as
implemented. Deployment configuration is summarized in
[deployment](deployment.md).
