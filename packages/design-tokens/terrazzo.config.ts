import { defineConfig } from '@terrazzo/cli'
import css, { type Permutation } from '@terrazzo/plugin-css'
import js from '@terrazzo/plugin-js'

import { fluidTransform } from './lib/fluid'
import { DEFAULT_INPUT, modifiers, owners, VAR_PREFIX } from './lib/resolver'
import figmaPlugin from './plugins/figma'
import modifiersPlugin from './plugins/modifiers'
import tailwindTheme from './plugins/tailwind-theme'

/**
 * CSS output strategy
 * -------------------
 * Every token becomes a `--ds-*` custom property. Each modifier is applied with
 * its own data attribute, so they combine freely without generating every
 * permutation:
 *
 *   <html data-theme="dark" data-brand="alt" data-density="compact">
 *
 * A *theme root* is any element carrying `data-theme` (the `<html>` element by
 * default). `data-brand`, `data-density` and `data-motion` go on a theme root or
 * on one of its ancestors.
 *
 * - `:root` holds the primitives and the default brand, density and motion.
 * - `[data-<modifier>="<context>"]` overrides the tokens owned by a context.
 * - Semantic and component tokens are aliases (`var()`): they are declared
 *   again on every theme root so they resolve against the closest modifiers.
 * - Without `data-theme`, the root follows `prefers-color-scheme`,
 *   `prefers-contrast` and `prefers-reduced-motion`.
 */
const block =
  (selector: string, extra = '') =>
  (contents: string) =>
    `${selector} {\n${extra}  ${contents}\n}`

const media =
  (query: string, selector: string, extra = '') =>
  (contents: string) =>
    `${query} {\n  ${selector} {\n${extra}    ${contents}\n  }\n}`

const SCHEMES: Record<string, string> = {
  light: 'light',
  dark: 'dark',
  'high-contrast': 'light',
}

const variableName = (id: string) =>
  `--${VAR_PREFIX}-${id.replaceAll('.', '-')}`

const permutations: Permutation[] = [
  {
    input: DEFAULT_INPUT,
    include: [
      ...owners.foundation,
      ...owners.brand,
      ...owners.density,
      ...owners.motion,
    ],
    prepare: block(':root'),
  },
  // Modifier contexts. The default context is repeated so it can be restored on
  // a nested element (`data-theme="light"` inside a dark page).
  ...(['brand', 'density', 'motion'] as const).flatMap((modifier) =>
    modifiers[modifier].map((context) => ({
      input: { ...DEFAULT_INPUT, [modifier]: context },
      include: owners[modifier],
      prepare: block(`[data-${modifier}="${context}"]`),
    })),
  ),
  ...modifiers.theme.map((context) => ({
    input: { ...DEFAULT_INPUT, theme: context },
    include: owners.theme,
    prepare: block(
      context === DEFAULT_INPUT.theme
        ? `:root,\n[data-theme="${context}"]`
        : `[data-theme="${context}"]`,
      `  color-scheme: ${SCHEMES[context] ?? 'light'};\n`,
    ),
  })),
  // System preferences, when no explicit choice was made.
  {
    input: { ...DEFAULT_INPUT, theme: 'dark' },
    include: owners.theme,
    prepare: media(
      '@media (prefers-color-scheme: dark)',
      ':root:not([data-theme])',
      '    color-scheme: dark;\n',
    ),
  },
  {
    input: { ...DEFAULT_INPUT, theme: 'high-contrast' },
    include: owners.theme,
    prepare: media(
      // Light users only: the high-contrast theme is light, and the dark theme
      // already meets AA, so a dark preference is not overridden.
      '@media (prefers-contrast: more) and (not (prefers-color-scheme: dark))',
      ':root:not([data-theme])',
      '    color-scheme: light;\n',
    ),
  },
  {
    input: { ...DEFAULT_INPUT, motion: 'reduced' },
    include: owners.motion,
    prepare: media(
      '@media (prefers-reduced-motion: reduce)',
      ':root:not([data-motion])',
    ),
  },
  // Aliases, declared on every theme root.
  {
    input: DEFAULT_INPUT,
    include: [...owners.semantic, ...owners.components],
    prepare: block(':root,\n[data-theme]'),
  },
]

export default defineConfig({
  tokens: ['src/tokens.resolver.json'],
  outDir: './dist/',
  plugins: [
    css({
      filename: 'tokens.css',
      variableName: (token) => variableName(token.id),
      // Fluid typography: `clamp()` font sizes (lib/fluid.ts).
      transform: fluidTransform(variableName),
      permutations,
    }),
    tailwindTheme({
      template: new URL('./src/tailwind.template.css', import.meta.url)
        .pathname,
      filename: 'tokens.tailwind.css',
      input: DEFAULT_INPUT,
      namespaces: [
        { namespace: 'color', tokens: ['color.**'], strip: 'color.' },
        {
          namespace: 'spacing',
          tokens: ['space.*'],
          // `none` would shadow Tailwind keywords: `max-h-none` would be 0.
          // `m-0`, `p-0`… use the structural `--spacing-0` of the template.
          exclude: ['space.none'],
          strip: 'space.',
        },
        { namespace: 'spacing', tokens: ['size.**'], strip: 'size.' },
        { namespace: 'spacing', tokens: ['inset.*'], strip: '' },
        // `max-w-layout-md`: without the prefix, `max-w-md` would resolve to the
        // `md` spacing, which Tailwind checks first.
        {
          namespace: 'container',
          tokens: ['layout-width.*'],
          strip: 'layout-width.',
          prefix: 'layout-',
        },
        { namespace: 'radius', tokens: ['radius.*'], strip: 'radius.' },
        { namespace: 'shadow', tokens: ['shadow.*'], strip: 'shadow.' },
        { namespace: 'font', tokens: ['font-family.*'], strip: 'font-family.' },
        {
          namespace: 'font-weight',
          tokens: ['font-weight.*'],
          strip: 'font-weight.',
        },
        { namespace: 'text', tokens: ['typography.**'], strip: 'typography.' },
        {
          namespace: 'leading',
          tokens: ['line-height.*'],
          strip: 'line-height.',
        },
        {
          namespace: 'tracking',
          tokens: ['letter-spacing.*'],
          strip: 'letter-spacing.',
        },
        { namespace: 'ease', tokens: ['easing.*'], strip: 'easing.' },
        // Container queries: `@container` on a parent, `@md:` on its children.
        {
          namespace: 'container',
          tokens: ['container-query.*'],
          strip: 'container-query.',
          literal: true,
        },
        {
          namespace: 'breakpoint',
          tokens: ['breakpoint.*'],
          strip: 'breakpoint.',
          literal: true,
        },
      ],
    }),
    modifiersPlugin({ filename: 'modifiers.js' }),
    figmaPlugin({ filename: 'figma.js' }),
    js({
      filename: 'tokens.js',
      // `aliasOf` lets the documentation show which token each one references.
      properties: ['$type', '$value', '$description', '$deprecated', 'aliasOf'],
      // Every theme, brand and density; motion only changes durations.
      contexts: {
        brand: modifiers.brand,
        density: modifiers.density,
        motion: [DEFAULT_INPUT.motion],
        theme: modifiers.theme,
      },
    }),
  ],
  lint: {
    build: { enabled: true },
    rules: {
      'core/valid-color': 'error',
      'core/valid-dimension': 'error',
      'core/valid-font-family': 'error',
      'core/valid-font-weight': 'error',
      'core/valid-duration': 'error',
      'core/valid-cubic-bezier': 'error',
      'core/valid-number': 'error',
      'core/valid-link': 'error',
      'core/valid-boolean': 'error',
      'core/valid-string': 'error',
      'core/valid-stroke-style': 'error',
      'core/valid-border': 'error',
      'core/valid-transition': 'error',
      'core/valid-shadow': 'error',
      'core/valid-gradient': 'error',
      'core/valid-typography': 'error',
      'core/consistent-naming': ['error', { format: 'kebab-case' }],
      // Contrast is checked by `scripts/check-tokens.ts` for every theme and
      // brand: Terrazzo's `a11y/min-contrast` only sees the default permutation.
    },
  },
})
