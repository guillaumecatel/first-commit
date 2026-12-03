import { modifiers } from '@first-commit/design-tokens/modifiers'
import {
  DocsContainer,
  type DocsContainerProps,
} from '@storybook/addon-docs/blocks'
import {
  createElement,
  type PropsWithChildren,
  useEffect,
  useState,
} from 'react'

import { createDocsTheme } from './docsTheme'

/*
 * Storybook renders the docs with React, once per page: re-create the docs
 * theme whenever the toolbar changes a modifier attribute on <html>, so the
 * page, the story frames and the args table follow the theme switch.
 */
export const ThemedDocsContainer = (
  props: PropsWithChildren<DocsContainerProps>,
) => {
  const [theme, setTheme] = useState(createDocsTheme)

  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(createDocsTheme()))
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: modifiers.map(({ attribute }) => attribute),
    })
    return () => observer.disconnect()
  }, [])

  return createElement(DocsContainer, { ...props, theme })
}
