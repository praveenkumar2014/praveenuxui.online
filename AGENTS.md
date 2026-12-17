# Repository guide

Start with the [documentation index](docs/README.md) for verified project facts,
commands, readiness gaps, and proposed work. Keep documentation evidence-based:
describe what the checked-in code does separately from recommendations and TODOs.

The project is a small static portfolio with a Node.js built-in HTTP file server
and data-generation scripts. There is no declared framework, dependency list, or
automated release pipeline. Before changing behavior, inspect the relevant source
and existing `npm` scripts in `package.json`; generated files include
`scripts/parsed_ios.json`, `scripts/all_systems.json`, `DESIGN_SYSTEMS.md`, and
parts of `index.html`. Review generated diffs rather than hand-editing generated
content without a clear reason.

See [architecture](docs/architecture.md), [development](docs/development.md),
[readiness](docs/readiness.md), [quality and security](docs/quality-security.md),
and the [milestones/task register](docs/milestones.md).
