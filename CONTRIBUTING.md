# Contributing

Thanks for helping improve First Commit. This guide covers the workflow; the
[README](./README.md) and the README of each workspace describe the details.

By taking part, you agree to follow the [Code of Conduct](./CODE_OF_CONDUCT.md).
Report security issues privately, as described in [SECURITY.md](./SECURITY.md).

## Setup

You need [Bun](https://bun.sh) 1.4.5 or later, Git, and Docker for the visual
tests.

```bash
git clone https://github.com/guillaumecatel/first-commit.git
cd first-commit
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
