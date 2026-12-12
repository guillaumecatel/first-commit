# Contributing

Thanks for helping improve this project. This guide covers the
workflow first, then the [reference](#reference) of the repository. The README
of each workspace describes its details.

By taking part, you agree to follow the [Code of Conduct](./CODE_OF_CONDUCT.md).
Report security issues privately, as described in [SECURITY.md](./SECURITY.md).

## Setup

You need [Bun](https://bun.sh) 1.4.5 or later, Git, and Docker for the visual
tests.

```bash
git clone https://github.com/guillaumecatel/guillaumecatel.git
cd guillaumecatel
bun install
```

`bun install` builds the design tokens and the fonts, and installs the git
hooks. Bun is the only supported package manager.

## Branches

`main` is the integration branch, like `develop` in git flow: merging into it
is not a release. Work on a branch named after the change
(`feature/<topic>`, `fix/<topic>`, `chore/<topic>`) and open a pull request
against `main`. Releases are cut from a tag.

## Making a change

- **Components**: create them with `bun run gen` (`svelte-component`), then
  follow the wrapper conventions and styling rules of
  [packages/svelte](./packages/svelte/README.md). Style with design
  tokens only.
- **Design tokens**: edit the DTCG files in `packages/design-tokens/src`. The
  build checks the token architecture and WCAG 2.2 AA contrast. Removing or
  renaming a token is a breaking change.
- **Stories**: one stories file per component. Text comes from the translation
  messages in `translations/` (English, French and Arabic): see
  [apps/storybook](./apps/storybook/README.md).
- **Packages**: create them with `bun run gen` (`typescript-package`).

## Checks

Run what the CI runs before opening a pull request:

```bash
bun biome ci .
bun syncpack format --check && bun syncpack lint
bun run check:i18n
bun run typecheck
bun run test
bun run build
(cd examples/music-streaming-service && bun run test:e2e)
```

When the rendering may have changed, run the visual tests in the CI's
Playwright image, from `apps/storybook`:

```bash
bun run test:visual:docker      # compare with the baselines
bun run test:visual:docker -u   # update them after an intended change
```

Commit the updated `__screenshots__` with the change.

## Commits

The `commit-msg` hook enforces [Conventional Commits](https://www.conventionalcommits.org):

```
feat(components): add the Pagination component
fix(design-tokens): raise the contrast of the muted text in dark mode
```

The `pre-commit` hook formats the staged files with Biome and checks the
dependency versions with Syncpack when a `package.json` changes.

## Changesets

Every change to a package (`packages/*`) needs a changeset:

```bash
bun run changeset
```

Pick the packages and the bump (`major` for a breaking change, such as a
removed or renamed token), and describe the change for the changelog. Do not
run `bun run version-packages`: versions are bumped when a release is tagged.

Changes to the tooling and the workspace setup go in the root
`CHANGELOG.md`; changes to Storybook in `apps/storybook/CHANGELOG.md`.

## Pull requests

- Keep a pull request focused on one change.
- Describe what changed and why, and how you checked it.
- The CI runs the lint, type, unit, story, visual and build checks, validates
  the commit messages, and reports the design token diff.

## Reference

### Project structure

```
.
├── .agents/skills/          # Third-party agent skills, pinned in skills-lock.json
├── .claude/skills           # Link to .agents/skills for Claude Code
├── apps/
│   ├── figma-plugin/            # Figma plugin: variables, styles and components from the tokens
│   └── storybook/           # Token and component documentation, tests in every scheme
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
├── ROADMAP.md               # What comes next, in order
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

### Scaffolding with generators

Create a new workspace interactively:

```bash
bun gen
```

This runs `turbo gen` and then `bun install` so the new workspace is linked right away.

Available generators:

| Generator            | Description                                                                              |
| -------------------- | ---------------------------------------------------------------------------------------- |
| `typescript-package` | A TypeScript library with build config, `bunfig.toml` and a test setup                   |
| `svelte-component`   | An Ark UI component wrapped in `@guillaumecatel/svelte`, with a Storybook story skeleton |

Every workspace generated by `typescript-package` ships with a `README.md`, a `LICENSE` and a `CHANGELOG.md`, built from the shared templates and the values in `meta.json`.

### TypeScript

The shared presets are described in
[packages/tsconfigs](./packages/tsconfigs/README.md). TypeScript 7 (native)
checks the root; the workspaces stay on TypeScript 6, whose JavaScript API
`svelte-check` needs. Syncpack enforces both versions.

### Scripts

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

### Tests

| Command                                                | What it checks                                                           |
| ------------------------------------------------------ | ------------------------------------------------------------------------ |
| `bun run test`                                         | Unit, style and Storybook tests through Turborepo                        |
| `bun run test:root`                                    | Tests of the generator and coverage badge tooling                        |
| `packages/*`: `bun test`                               | Unit tests of the build scripts (`scripts/lib`), 90 % coverage threshold |
| `packages/design-tokens`: `bun run check`              | Terrazzo lint, token architecture and WCAG 2.2 AA contrast               |
| `packages/svelte`: `bun run check:styles`              | Classes compile against the token theme and only use tokens              |
| `packages/fonts`: `bun test`                           | Declared font files exist, weight axes match the files, CSS generation   |
| `apps/storybook`: `bun run test`                       | Play functions and axe checks of every story in every scheme, coverage   |
| `apps/storybook`: `bun run test:visual:docker`         | Screenshots against the Linux baselines, in the CI's Playwright image    |
| `examples/music-streaming-service`: `bun run test:e2e` | Production offline and clipboard journeys in Chromium (build first)      |

`bun run typecheck` checks every workspace, then the root configs and the
generators (`typecheck:root`, TypeScript 7), which belong to no workspace.

Visual baselines are generated in Docker so they match the CI whatever your OS:
run `bun run test:visual:docker -u` in `apps/storybook` after an intended
visual change and commit the updated `__screenshots__`.

### Coverage

| Workspace                                                                            | Line coverage                                                                                                                              |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| [Design tokens](packages/design-tokens) — tested build helpers                       | ![Design tokens unit coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/design-tokens.svg)   |
| [Fonts](packages/fonts) — tested code                                                | ![Fonts unit coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/fonts.svg)                   |
| [Svelte](packages/svelte) — components exercised by Storybook                        | ![Svelte component coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/svelte-components.svg) |
| [Svelte](packages/svelte) — tested scripts and utilities                             | ![Svelte unit coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/svelte-unit.svg)            |
| [Storybook](apps/storybook) — coverage of Svelte components, not of Storybook itself | ![Svelte component coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/svelte-components.svg) |
| [Tonal](examples/music-streaming-service) — loaded code in Bun unit tests            | ![Tonal unit coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/tonal.svg)                   |
| [Figma plugin](apps/figma-plugin) — loaded code in Bun unit tests                    | ![Figma plugin unit coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/figma-plugin.svg)     |
| [TypeScript configs](packages/tsconfigs) — configuration only                        | Not applicable                                                                                                                             |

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

### Dependency updates

Every version is exact and the GitHub Actions are pinned by commit SHA:
[Dependabot](.github/dependabot.yml) opens weekly, grouped update pull
requests. Two updates need a manual step, which the CI flags:

- **Storybook** (`@storybook/svelte-vite`, `@storybook/addon-svelte-csf`):
  regenerate the patches for the new version (`bun patch`).
- **Playwright**: keep Storybook's `playwright` and the example's
  `@playwright/test` versions aligned, update the image tag and
  `PLAYWRIGHT_IMAGE_VERSION` of the `visual` job, then regenerate the
  baselines with `test:visual:docker -u`.

### Patched dependencies

`patches/` holds [Bun patches](https://bun.sh/docs/install/patch), applied on
install and pinned to exact versions (Syncpack and `patchedDependencies` must
be updated together):

- `@storybook/addon-svelte-csf`: the "Show code" panel shows the story's own
  markup instead of the shared template snippet
- `@storybook/svelte-vite`: component docgen reads the default value of
  `$bindable()` props

### AI agents

[`AGENTS.md`](./AGENTS.md) gives coding agents the conventions of the
repository; `CLAUDE.md` imports it for Claude Code. Agent skills for the stack
(Svelte, Tailwind, Vite, Storybook, Vitest, Turborepo, Biome, Changesets,
Paraglide, Astro, accessibility, review) live in `.agents/skills`, pinned by
commit and hash in `skills-lock.json`. Biome ignores them; when one disagrees
with the repository conventions, the repository wins.
