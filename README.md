# guillaumecatel

Hi, I'm Guillaume. I design and build interfaces, and this is the repository I
start my projects from.

I got tired of writing the same configuration for every new idea, so I keep it
here once: design tokens, accessible components, a Storybook, a Figma plugin, and
the tests and CI around them. For a new project, I change the theme and keep
the rest.

It is also where I practice what I care about: design systems, accessibility,
performance, SEO, and code that AI agents can work with.

> [!NOTE]
> This is a work in progress. The design system is usable today; starting a
> project from it still takes some manual work. The [roadmap](./ROADMAP.md)
> says what I plan next.

## What is in here

| Workspace                                                                | What it is                                                                                                       |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| [`packages/design-tokens`](./packages/design-tokens)                     | [DTCG](https://www.designtokens.org/) tokens built into CSS variables, a strict Tailwind v4 theme and JavaScript |
| [`packages/svelte`](./packages/svelte)                                   | Svelte 5 components on top of [Ark UI](https://ark-ui.com), styled only with tokens                              |
| [`packages/fonts`](./packages/fonts)                                     | Self-hosted font files, generated `@font-face` stylesheets and a typed manifest                                  |
| [`packages/tsconfigs`](./packages/tsconfigs)                             | Shared TypeScript presets                                                                                        |
| [`apps/storybook`](./apps/storybook)                                     | Documentation of the tokens and components, tested in every theme                                                |
| [`apps/figma-plugin`](./apps/figma-plugin)                               | A Figma plugin that generates the variables, styles and components from the same tokens                          |
| [`examples/music-streaming-service`](./examples/music-streaming-service) | Tonal, a music app in Astro and Svelte, built with the design system                                             |

The examples show the components in real situations. They are also a reference
for AI agents: how a page is composed here, not only what a button looks like.

## Changing the theme

Tokens have three layers: primitives, semantic roles, then components. A few
settings change the result without touching a component, each with an HTML
attribute:

| Setting  | Values                      | Attribute       |
| -------- | --------------------------- | --------------- |
| Theme    | `bauhaus`, `cherry-blossom` | `data-theme`    |
| Mode     | `light`, `dark`             | `data-mode`     |
| Contrast | `standard`, `high`, `low`   | `data-contrast` |
| Density  | `comfortable`, `compact`    | `data-density`  |
| Motion   | `no-preference`, `reduced`  | `data-motion`   |

A theme is an identity: its inks, accent color, corners and fonts, in light and
dark and in each contrast. It is one folder of
[`packages/design-tokens/src/themes`](./packages/design-tokens/src/themes). The
default one, `bauhaus`, is mostly monochrome: buttons are ink, and color only
marks a state.

## What I try to hold to

- **Accessible by default.** The target is WCAG 2.2 AA. Contrast is checked
  when the tokens are built, and every story runs an axe check in light and dark,
  in three contrasts.
- **Design decisions live in tokens.** Components accept no raw color or
  length, and a script enforces it.
- **Fast pages.** Astro renders the HTML; Svelte runs only where the page needs
  interaction.
- **Readable by agents.** [`AGENTS.md`](./AGENTS.md) and a README in each
  workspace state the conventions.

## Stack

[Bun](https://bun.sh), [Turborepo](https://turborepo.dev),
[Svelte 5](https://svelte.dev), [Astro](https://astro.build),
[Tailwind CSS v4](https://tailwindcss.com), [Storybook](https://storybook.js.org),
[Terrazzo](https://terrazzo.app), [Vitest](https://vitest.dev),
[Playwright](https://playwright.dev), [Biome](https://biomejs.dev),
[Changesets](https://github.com/changesets/changesets).

## Getting started

You need [Bun](https://bun.sh) 1.4.5 or later (npm, yarn and pnpm will not
work) and Git.

```bash
git clone https://github.com/guillaumecatel/guillaumecatel.git
cd guillaumecatel
bun install
```

Then, from the root, each in its own terminal:

```bash
cd apps/storybook && bun run dev                    # the design system, on localhost:6006
cd examples/music-streaming-service && bun run dev  # Tonal, on localhost:4321
```

The structure of the repository, its scripts, generators and tests are
described in [CONTRIBUTING.md](./CONTRIBUTING.md).

## Roadmap

1. **Foundation**: one open-source typeface, a theme that reaches every
   component, a clearer visual hierarchy
2. **Showcase**: right-to-left fixes, Storybook and Tonal online
3. **Releases**: tagged versions and automated publishing
4. **Generators**: applications and more packages
5. **CLI**: start a project from this repository with one command

Details, and what is out of scope for now: [ROADMAP.md](./ROADMAP.md).

## License

[MIT](./LICENSE) © [Guillaume Catel](https://guillaumecatel.com)
