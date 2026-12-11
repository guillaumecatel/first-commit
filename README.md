# First Commit

An opinionated **Bun + Turborepo** monorepo starter. It gives you a solid foundation (tooling, shared TypeScript configs, git hooks, code generators) so you can focus on building packages and apps instead of wiring infrastructure.

The goal: run one command to scaffold a new package or application, with everything already consistent across the workspace.

## Features

- **[Bun](https://bun.sh)** as runtime, package manager and test runner (unit
  tests of the build scripts)
- **[Turborepo](https://turbo.build)** for task orchestration and caching
- **[Biome](https://biomejs.dev)** for linting and formatting
- **[Lefthook](https://github.com/evilmartians/lefthook)** for fast git hooks
- **[Commitlint](https://commitlint.js.org)** to enforce Conventional Commits
- **[Syncpack](https://jamiemason.github.io/syncpack/)** to keep dependency versions aligned across the workspace
- **Shared TypeScript configs** as an internal package (`@first-commit/tsconfigs`)
- **Design tokens** (`@first-commit/design-tokens`): [DTCG](https://www.designtokens.org/)
  tokens built by [Terrazzo](https://terrazzo.app) into CSS variables, a strict
  Tailwind v4 theme and a typed resolver — primitives, semantic and component
  layers; light, dark and high-contrast themes, brands, densities and reduced
  motion; WCAG 2.2 AA contrast checked at build time
- **Fonts** (`@first-commit/fonts`): `woff2` and `ttf` files, generated
  `@font-face` stylesheets for the variable and static faces, and a typed
  manifest of the families for other tools (Astro, p5). Satoshi for headings,
  running text and buttons, Geist for labels, Geist Mono for code
- **Svelte 5 component library** (`@first-commit/svelte`, internal: consumed
  from source, not published) wrapping the [Ark UI](https://ark-ui.com)
  headless components, styled only with design tokens through
  `tailwind-variants` recipes and variants (`size`, `tone`, `variant`). It is
  icon-agnostic: bring any SVG icon set
- **[Storybook](https://storybook.js.org)** documenting the tokens and every
  component, with a theme switcher, interaction and accessibility tests run
  by Vitest in Chromium in every theme, a coverage threshold and visual
  regression tests against committed Linux baselines. Stories and examples use
  [Lucide](https://lucide.dev) icons (`@lucide/svelte`)
- **[Changesets](https://github.com/changesets/changesets)** to version the
  packages and write their changelogs
- **Turborepo generators** to scaffold new workspaces and components from templates

## Project structure

```
.
├── .agents/skills/          # Third-party agent skills, pinned in skills-lock.json
├── .claude/skills           # Link to .agents/skills for Claude Code
├── apps/
│   ├── figma-plugin/            # Figma plugin: variables, styles and components from the tokens
│   └── storybook/           # Token and component documentation, tests in every theme
├── examples/
│   └── music-streaming-service/ # Astro app built only from the design system components
├── packages/
│   ├── svelte/              # Svelte 5 component library built on Ark UI (internal)
│   ├── design-tokens/       # DTCG design tokens (CSS, Tailwind, JS)
│   ├── fonts/               # Font files, @font-face stylesheets and manifest
│   └── tsconfigs/           # Shared TypeScript configurations
├── turbo/
│   └── generators/          # Turborepo generators and Handlebars templates
│       ├── svelte-component.ts      # Ark UI component wrapper generator
│       └── templates/
│           ├── shared/              # Files common to every workspace (README, LICENSE, CHANGELOG)
│           └── typescript-package/  # TypeScript package template
├── AGENTS.md                # Instructions for AI coding agents (imported by CLAUDE.md)
├── biome.json               # Linter / formatter configuration
├── commitlint.config.ts     # Conventional Commits rules
├── lefthook.yml             # Git hooks
├── meta.json                # Project metadata (scope, author, license...) used by generators
├── patches/                 # Bun patches of third-party packages (see below)
├── syncpack.config.ts       # Dependency version consistency rules
├── tsconfig.json            # Root TypeScript configuration
└── turbo.json               # Turborepo pipeline
```

## Coverage

| Workspace                                                                            | Line coverage                                                                                                                            |
| ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| [Design tokens](packages/design-tokens) — tested build helpers                       | ![Design tokens unit coverage](https://raw.githubusercontent.com/guillaumecatel/first-commit/badges/coverage-badges/design-tokens.svg)   |
| [Fonts](packages/fonts) — tested code                                                | ![Fonts unit coverage](https://raw.githubusercontent.com/guillaumecatel/first-commit/badges/coverage-badges/fonts.svg)                   |
| [Svelte](packages/svelte) — components exercised by Storybook                        | ![Svelte component coverage](https://raw.githubusercontent.com/guillaumecatel/first-commit/badges/coverage-badges/svelte-components.svg) |
| [Svelte](packages/svelte) — tested scripts and utilities                             | ![Svelte unit coverage](https://raw.githubusercontent.com/guillaumecatel/first-commit/badges/coverage-badges/svelte-unit.svg)            |
| [Storybook](apps/storybook) — coverage of Svelte components, not of Storybook itself | ![Svelte component coverage](https://raw.githubusercontent.com/guillaumecatel/first-commit/badges/coverage-badges/svelte-components.svg) |
| [Tonal](examples/music-streaming-service) — loaded code in Bun unit tests            | ![Tonal unit coverage](https://raw.githubusercontent.com/guillaumecatel/first-commit/badges/coverage-badges/tonal.svg)                   |
| [Figma plugin](apps/figma-plugin) — loaded code in Bun unit tests                    | ![Figma plugin unit coverage](https://raw.githubusercontent.com/guillaumecatel/first-commit/badges/coverage-badges/figma-plugin.svg)     |
| [TypeScript configs](packages/tsconfigs) — configuration only                        | Not applicable                                                                                                                           |

Badges show the line coverage from the latest successful CI on `main`, and
appear after its first publication to the `badges` branch. Bun measures only
files loaded by the tests: these figures do not represent unimported files.
Badges use covered lines divided by total lines in LCOV; Bun's console summary
instead averages per-file percentages, so its number can differ.
Tonal's unit figure excludes Astro pages and browser journeys. Coverage is not
a measure of visual, accessibility or end-to-end test completeness.

The CI publishes only the generated SVGs, never the detailed reports, to the
`badges` branch. Publishing requires Actions to have permission to write that
branch. Raw badge URLs require a publicly readable repository; private
repositories need an authenticated badge host. GitHub may cache badge images.
Template users should replace the repository owner and name in badge URLs.

## Getting started

### Prerequisites

- [Bun](https://bun.sh) `1.4.5` or later
- Git

> The repository enforces Bun as its package manager: installing with npm, yarn or pnpm will fail.

### Installation

```bash
git clone https://github.com/guillaumecatel/first-commit.git
cd first-commit
bun install
```

Installing dependencies also sets up the git hooks through Lefthook.

## Scaffolding with generators

Create a new workspace interactively:

```bash
bun gen
```

This runs `turbo gen` and then `bun install` so the new workspace is linked right away.

Available generators:

| Generator            | Description                                                                            |
| -------------------- | -------------------------------------------------------------------------------------- |
| `typescript-package` | A TypeScript library with build config, `bunfig.toml` and a test setup                 |
| `svelte-component`   | An Ark UI component wrapped in `@first-commit/svelte`, with a Storybook story skeleton |

Every workspace generated by `typescript-package` ships with a `README.md`, a `LICENSE` and a `CHANGELOG.md`, built from the shared templates and the values in `meta.json`.

## Shared TypeScript configs

The `tsconfigs` package exposes reusable presets, used by every workspace and
by the root:

| Preset                                | Used by                                                         |
| ------------------------------------- | --------------------------------------------------------------- |
| `@first-commit/tsconfigs/base`        | Strict baseline extended by every other preset                  |
| `@first-commit/tsconfigs/bun`         | Bun scripts and packages (`design-tokens`)                      |
| `@first-commit/tsconfigs/bun-library` | Libraries built for the Bun runtime (`fonts`, generator)        |
| `@first-commit/tsconfigs/node`        | Node tooling: root configs, Vite config, generators             |
| `@first-commit/tsconfigs/svelte`      | Svelte code checked by `svelte-check` (`components`, Storybook) |

```json
{
  "extends": "@first-commit/tsconfigs/svelte"
}
```

TypeScript 7 (native) checks the root; the workspaces stay on TypeScript 6,
whose JavaScript API `svelte-check` needs. Syncpack enforces both versions.

## Scripts

All scripts are run from the repository root.

| Script                     | Description                                              |
| -------------------------- | -------------------------------------------------------- |
| `bun run build`            | Build all workspaces                                     |
| `bun run dev`              | Start development tasks                                  |
| `bun run test`             | Run all tests                                            |
| `bun run check:i18n`       | Check translations and message usage                     |
| `bun run typecheck`        | Type-check all workspaces                                |
| `bun run lint`             | Lint with Biome                                          |
| `bun run lint:fix`         | Lint and apply fixes                                     |
| `bun run format`           | Check formatting (Biome and Syncpack)                    |
| `bun run format:fix`       | Apply formatting (Biome and Syncpack)                    |
| `bun run gen`              | Run a generator, then install                            |
| `bun run clean`            | Remove build caches and `node_modules`                   |
| `bun run changeset`        | Describe a change for the next release                   |
| `bun run version-packages` | Apply the changesets: bump versions and write changelogs |
| `bun run nuke`             | `clean` and remove the lockfile                          |

`check:i18n` fails on missing or inconsistent translations. Its unused-message
analysis is currently incomplete where source usages cannot be resolved.

## Tests

| Command                                                | What it checks                                                           |
| ------------------------------------------------------ | ------------------------------------------------------------------------ |
| `bun run test`                                         | Unit, style and Storybook tests through Turborepo                        |
| `bun run test:root`                                    | Tests of the generator and coverage badge tooling                        |
| `packages/*`: `bun test`                               | Unit tests of the build scripts (`scripts/lib`), 90 % coverage threshold |
| `packages/design-tokens`: `bun run check`              | Terrazzo lint, token architecture and WCAG 2.2 AA contrast               |
| `packages/svelte`: `bun run check:styles`              | Classes compile against the token theme and only use tokens              |
| `packages/fonts`: `bun test`                           | Declared font files exist, weight axes match the files, CSS generation   |
| `apps/storybook`: `bun run test`                       | Play functions and axe checks of every story in every theme, coverage    |
| `apps/storybook`: `bun run test:visual:docker`         | Screenshots against the Linux baselines, in the CI's Playwright image    |
| `examples/music-streaming-service`: `bun run test:e2e` | Production offline and clipboard journeys in Chromium (build first)      |

`bun run typecheck` checks every workspace, then the root configs and the
generators (`typecheck:root`, TypeScript 7), which belong to no workspace.

Visual baselines are generated in Docker so they match the CI whatever your OS:
run `bun run test:visual:docker -u` in `apps/storybook` after an intended
visual change and commit the updated `__screenshots__`.

## Dependency updates

Every version is exact and the GitHub Actions are pinned by commit SHA:
[Dependabot](.github/dependabot.yml) opens weekly, grouped update pull
requests. Two updates need a manual step, which the CI flags:

- **Storybook** (`@storybook/svelte-vite`, `@storybook/addon-svelte-csf`):
  regenerate the patches for the new version (`bun patch`).
- **Playwright**: keep Storybook's `playwright` and the example's
  `@playwright/test` versions aligned, update the image tag and
  `PLAYWRIGHT_IMAGE_VERSION` of the `visual` job, then regenerate the
  baselines with `test:visual:docker -u`.

## Patched dependencies

`patches/` holds [Bun patches](https://bun.sh/docs/install/patch), applied on
install and pinned to exact versions (Syncpack and `patchedDependencies` must
be updated together):

- `@storybook/addon-svelte-csf`: the "Show code" panel shows the story's own
  markup instead of the shared template snippet
- `@storybook/svelte-vite`: component docgen reads the default value of
  `$bindable()` props

## Git workflow

- **`pre-commit`**: runs Biome on staged files (with auto-fix) and Syncpack (format and lint) when a `package.json` changes
- **`commit-msg`**: Commitlint enforces [Conventional Commits](https://www.conventionalcommits.org), e.g. `feat(tsconfigs): add bun-library preset`
- **Changesets**: add one with `bun run changeset` for every change to a package. Removing or renaming a design token is a breaking change (major); the CI posts a token diff on every pull request

## AI agents

[`AGENTS.md`](./AGENTS.md) gives coding agents the conventions of the
repository; `CLAUDE.md` imports it for Claude Code. Agent skills for the stack
(Svelte, Tailwind, Vite, Storybook, Vitest, Turborepo, Biome, Changesets,
Paraglide, Astro, accessibility, review) live in `.agents/skills`, pinned by
commit and hash in `skills-lock.json`. Biome ignores them; when one disagrees
with the repository conventions, the repository wins.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md), the
[Code of Conduct](./CODE_OF_CONDUCT.md) and the
[security policy](./SECURITY.md).

## Roadmap

- [ ] Application generators (with deployment configuration)
- [ ] Additional package templates
- [x] CI workflows (lint, typecheck, tests, visual regression, token diff)
- [ ] Deployment workflows
- [ ] Release automation (changesets are in place, publishing is not)
- [ ] Extract a UI kit into the design tokens

## License

[MIT](./LICENSE) © [First Commit](https://first-commit.site)
