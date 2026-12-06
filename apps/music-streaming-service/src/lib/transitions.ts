/**
 * View transitions between pages: an element named the same way on two pages
 * morphs from one to the other when the client router swaps them. A name must
 * be unique in a page (`unnameHidden` takes out the repeats), so only the
 * main cover of a collection is named: a card and the album page header,
 * close in size. The rows of the library and the sidebar, far smaller, are
 * not: a cover shrinking that much looks odd. Titles do not morph: two fonts
 * and line heights would wobble at the switch, so each page heading is
 * revealed instead.
 * `src/styles/global.css` animates them, by their class.
 */

/** Style of the cover of a collection, which morphs into its other covers. */
export const coverTransition = (id: string) =>
  `view-transition-name: cover-${id}; view-transition-class: cover`

/**
 * Style of the heading of a page (`home`, a collection id…), revealed when
 * the page arrives.
 */
export const headingTransition = (page: string) =>
  `view-transition-name: heading-${page}; view-transition-class: heading`

/**
 * Style of a block of a page that arrives after the covers take
 * off, one block after the other (`header` first, then `content`).
 */
export const blockTransition = (block: 'header' | 'content') =>
  `view-transition-name: page-${block}`

/**
 * Tells the styles how the pages swap, on `<html>`:
 * - `data-flight`: whether the covers grow (towards an album page, whose
 *   header shows them large) or shrink: the larger snapshot flies, crisp,
 *   since a small one scaled up looks blurred;
 * - `data-sheet`: the page of a track rises over the page like a sheet
 *   (`open`), and goes down on its way out (`close`). Nothing else moves.
 * Runs once: the client router keeps the module.
 */
export function trackFlights() {
  const isCollection = (url: URL) => url.pathname.includes('/collections/')
  const isTrack = (url: URL) => url.pathname.startsWith('/tracks/')
  let grows = true
  let sheet: 'open' | 'close' | undefined
  document.addEventListener('astro:before-preparation', (event) => {
    grows = isCollection(event.to) && !isCollection(event.from)
    const [to, from] = [isTrack(event.to), isTrack(event.from)]
    sheet = to && !from ? 'open' : from && !to ? 'close' : undefined
  })
  // The old page is captured after its preparation, the new one after swap.
  const prepare = () => {
    const root = document.documentElement
    if (sheet) root.dataset.sheet = sheet
    else delete root.dataset.sheet
    unnameHidden()
  }
  document.addEventListener('astro:after-preparation', prepare)
  document.addEventListener('astro:after-swap', () => {
    document.documentElement.dataset.flight = grows ? 'grow' : 'shrink'
    prepare()
  })
}

/**
 * Keeps the transition names valid before a page is captured: a name must be
 * unique, or the browser cancels the transition. It takes out the covers not
 * wholly shown by the row that scrolls them (a carousel), since a snapshot
 * is not clipped by it and would show over the page, and the second cover of
 * a collection shown twice (in two rows). In a sheet transition, the bar of
 * the page moves with the page, so it is not named either.
 */
function unnameHidden() {
  if (document.documentElement.dataset.sheet) {
    for (const element of document.querySelectorAll<HTMLElement>(
      '[style*="view-transition-name: page-bar"]',
    )) {
      element.style.viewTransitionName = 'none'
    }
  }
  const rowOf = (element: Element) =>
    element.closest('[data-part="item-group"]')
  const shown = (element: HTMLElement) => {
    const rect = element.getBoundingClientRect()
    const box = rowOf(element)?.getBoundingClientRect()
    if (rect.width === 0) return false
    return !box || (rect.left >= box.left - 1 && rect.right <= box.right + 1)
  }
  const named = new Set<string>()
  for (const element of document.querySelectorAll<HTMLElement>(
    '[style*="view-transition-name"]',
  )) {
    const name = element.style.viewTransitionName
    if (!name || name === 'none') continue
    if (named.has(name) || (rowOf(element) && !shown(element))) {
      element.style.viewTransitionName = 'none'
    } else named.add(name)
  }
}

/** Style of the title and the artist of the track loaded in the player bar. */
export const nowPlayingTransition = 'view-transition-name: now-playing'

/**
 * Runs `update` (a change of the track the player bar shows) in a view
 * transition, flagged on `<html data-track-change>` for its styles: the old
 * track slides out, the new one in. Without view transitions, or during
 * another one (a page swap), it runs `update` at once.
 */
export function changeTrack(update: () => void) {
  const root = document.documentElement
  const active = (document as { activeViewTransition?: unknown })
    .activeViewTransition
  if (!document.startViewTransition || active) {
    update()
    return
  }
  root.dataset.trackChange = ''
  const transition = document.startViewTransition(update)
  transition.finished.finally(() => delete root.dataset.trackChange)
}
