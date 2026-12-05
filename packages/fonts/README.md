# @first-commit/fonts

Font files of the First Commit monorepo, in `woff2` (web) and `ttf` (desktop,
canvas, p5), with generated `@font-face` stylesheets for the variable and
static faces, and a typed manifest of the families.

| Family     | Use                                | Static weights | Variable axis  | License                                                 |
| ---------- | ---------------------------------- | -------------- | -------------- | ------------------------------------------------------- |
| Geist      | Labels and overlines               | 100–900 (7)    | `wght` 100–900 | [SIL Open Font License](./files/geist/LICENSE.txt)      |
| Geist Mono | Code and tabular data              | 100–900 (9)    | `wght` 100–900 | [SIL Open Font License](./files/geist-mono/LICENSE.txt) |
| Satoshi    | Headings, running text and buttons | 300–900 (5)    | `wght` 300–900 | [ITF Free Font License](./files/satoshi/LICENSE.txt)    |

Every family ships normal and italic faces.

## Package status

This package is private: it is only consumed inside the First Commit monorepo,
through the workspace protocol.

```json
{
  "dependencies": {
    "@first-commit/fonts": "workspace:*"
  }
}
```

> [!WARNING]
> Satoshi is licensed under the ITF Free Font License, which forbids
> redistributing the files (section 02), including through a public repository
> or package registry. Keep this repository and package private, or remove
> Satoshi before making them public. Geist and Geist Mono (OFL) can be
> redistributed.

## Stylesheets

`dist/css/` is generated from the manifest at build time (`postinstall` and
`bun run build`). Import a stylesheet once, then use the family by name, or
through the `font-family.*` design tokens.

```css
/* Every family, variable faces: one file per style covers every weight. */
@import "@first-commit/fonts/css";

/* One family. */
@import "@first-commit/fonts/css/satoshi";

/* Static faces, one file per weight and style. */
@import "@first-commit/fonts/css/all-static";
@import "@first-commit/fonts/css/geist-mono-static";
```

| Export              | Faces                                                   |
| ------------------- | ------------------------------------------------------- |
| `css`               | Every family, variable                                  |
| `css/all-static`    | Every family, static                                    |
| `css/<slug>`        | One family, variable (`geist`, `geist-mono`, `satoshi`) |
| `css/<slug>-static` | One family, static                                      |

Prefer the variable faces: two files per family instead of one per weight and
style, and any weight of the axis (`font-weight: 550`). The static faces are
for tools that do not read variable fonts.

The rules declare `woff2` only, with `font-display: swap`; the URLs are
relative to the stylesheet, so a bundler (Vite, Astro) copies the files and
rewrites them.

## Files

The files are exported as `@first-commit/fonts/files/<slug>/<file>`:

```
files/
├── geist/
│   ├── Geist-Variable.woff2 / .ttf
│   ├── Geist-VariableItalic.woff2 / .ttf
│   ├── Geist-<Weight>.woff2 / .ttf           # Thin, Light, Regular, Medium, SemiBold, Bold, Black
│   ├── Geist-<Weight>Italic.woff2 / .ttf     # Geist-Italic for the regular weight
│   └── LICENSE.txt
├── satoshi/
│   ├── Satoshi-Variable.woff2 / .ttf
│   ├── Satoshi-VariableItalic.woff2 / .ttf
│   ├── Satoshi-<Weight>.woff2 / .ttf         # Light, Regular, Medium, Bold, Black
│   ├── Satoshi-<Weight>Italic.woff2 / .ttf   # Satoshi-Italic for the regular weight
│   └── LICENSE.txt
└── geist-mono/
    └── …
```

## JavaScript

The manifest and helpers give the paths to tools that load font files
themselves. Paths are relative to the package root.

```ts
import {
  families,
  fontFaces,
  fontFile,
  fontStack,
  geistMono,
  satoshi,
} from '@first-commit/fonts'

fontFile(satoshi) // 'files/satoshi/Satoshi-Variable.woff2'
fontFile(satoshi, { weight: 700, style: 'italic', format: 'ttf' }) // 'files/satoshi/Satoshi-VariableItalic.ttf'
fontFile(geistMono, { weight: 500, variable: false }) // 'files/geist-mono/GeistMono-Medium.woff2'
fontStack(geistMono) // '"Geist Mono", monospace'
fontFaces(satoshi) // [{ family, style: 'normal', weight: [300, 900], variable: true, file: 'Satoshi-Variable' }, …]
```

`fontFaceCss(faces, { base, display })` writes the `@font-face` rules of any
faces, for a stylesheet served from another path.

### Astro

Import the stylesheet in a layout; Vite bundles the files:

```astro
---
import '@first-commit/fonts/css'
---
```

### p5.js

Load the `ttf` file through the bundler, which returns its URL:

```ts
import satoshiUrl from '@first-commit/fonts/files/satoshi/Satoshi-Variable.ttf?url'

let satoshi: p5.Font

p.setup = async () => {
  satoshi = await p.loadFont(satoshiUrl)
  p.textFont(satoshi)
}
```

## Adding a family

1. Copy its files into `files/<slug>/`, named after the convention:
   `<Prefix>-<Weight>[Italic]` (`Regular` → `<Prefix>-Italic` in italic) and
   `<Prefix>-Variable[Italic]`, each in `woff2` and `ttf`, with its license as
   `LICENSE.txt`.
2. Declare it in `src/families.ts` and add it to `families`.
3. `bun run build` writes its stylesheets; `bun test` checks that every declared
   file exists, that no file is left undeclared, and that the declared weight
   axis matches the `fvar` table of the variable files.

## Scripts

| Script              | Description                                     |
| ------------------- | ----------------------------------------------- |
| `bun run build`     | Emits `dist/` (manifest, types and stylesheets) |
| `bun run typecheck` | Type-checks the package without emitting        |
| `bun test`          | Checks the files and the stylesheet generation  |
| `bun run clean`     | Removes build artifacts                         |

## License

The package code is [MIT](./LICENSE) © First Commit. The fonts keep their own
licenses, in `files/<slug>/LICENSE.txt`.
