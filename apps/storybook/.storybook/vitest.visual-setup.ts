/// <reference types="@vitest/browser-playwright" />
/**
 * Loaded by the `visual*` Vitest projects only: exposes the screenshot
 * assertion to the `afterEach` hook of the Storybook preview, which must not
 * import Vitest (it is also bundled in the Storybook UI).
 */
import { expect } from 'vitest'

declare global {
  var __matchScreenshot:
    | ((element: HTMLElement, storyId: string) => Promise<void>)
    | undefined
}

// One baseline per story and scheme: the scheme projects share the test files.
const scheme =
  (import.meta.env.STORYBOOK_SCHEME as string | undefined) ?? 'light'

globalThis.__matchScreenshot = async (element, storyId) => {
  // Screenshots are taken once the web fonts are loaded, not in a fallback.
  await document.fonts.ready
  await expect.element(element).toMatchScreenshot(`${storyId}--${scheme}`)
}
