import { modifiers } from '@guillaumecatel/design-tokens/modifiers'
import { Unstyled } from '@storybook/addon-docs/blocks'
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

import { type Token, tokensFor } from './tokens'

/**
 * Docs blocks of the Foundations pages (MDX, rendered with React). They follow
 * the toolbar like the stories: the preview sets the modifiers as data
 * attributes on <html>, and the layout global as `data-docs-layout`.
 */
type Globals = Record<string, string | undefined>

const LAYOUT_ATTRIBUTE = 'data-docs-layout'

const THEMES = modifiers.find((m) => m.name === 'theme')?.contexts ?? []

const readGlobals = (): Globals => {
  const root = document.documentElement
  return {
    ...Object.fromEntries(
      modifiers.map(({ name, attribute }) => [
        name,
        root.getAttribute(attribute) ?? undefined,
      ]),
    ),
    layout: root.getAttribute(LAYOUT_ATTRIBUTE) ?? 'single',
  }
}

/** Toolbar globals, kept in sync with the attributes of <html>. */
function useGlobals(): Globals {
  const [globals, setGlobals] = useState(readGlobals)
  useEffect(() => {
    const observer = new MutationObserver(() => setGlobals(readGlobals()))
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: [
        ...modifiers.map(({ attribute }) => attribute),
        LAYOUT_ATTRIBUTE,
      ],
    })
    return () => observer.disconnect()
  }, [])
  return globals
}

const GlobalsContext = createContext<Globals>({})

/** Resolved tokens of the theme the block is rendered in. */
export function useTokens(): Token[] {
  const globals = useContext(GlobalsContext)
  return useMemo(() => tokensFor(globals), [globals])
}

/**
 * Renders its content once, or once per theme side by side when the toolbar
 * layout is "All themes side by side". The columns wrap on narrow screens.
 * `Unstyled` keeps the MDX typography (tables, code, headings) out of the
 * blocks, which are styled with the design tokens.
 */
export function Themed({ children }: { children: ReactNode }) {
  const globals = useGlobals()

  if (globals.layout !== 'themes') {
    return (
      <Unstyled>
        <GlobalsContext.Provider value={globals}>
          <div className="text-fg">{children}</div>
        </GlobalsContext.Provider>
      </Unstyled>
    )
  }

  return (
    <Unstyled>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--ds-layout-width-xs)),1fr))] gap-lg">
        {THEMES.map((theme) => (
          <GlobalsContext.Provider
            key={theme}
            value={{ ...globals, theme }}
          >
            <section
              data-theme={theme}
              aria-label={`Theme: ${theme}`}
              className="flex min-w-0 flex-col gap-md rounded-lg border border-border bg-bg-canvas p-lg text-fg"
            >
              <p className="text-caption text-fg-muted">{theme}</p>
              {children}
            </section>
          </GlobalsContext.Provider>
        ))}
      </div>
    </Unstyled>
  )
}
