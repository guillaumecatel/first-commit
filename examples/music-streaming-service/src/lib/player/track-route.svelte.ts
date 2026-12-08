import { navigate } from 'astro:transitions/client'

import { deLocalizeHref, localizeHref } from '#/messages/runtime'

const trackHref = (id: number) => localizeHref(`/track/${id}`)

const isTrackPage = (pathname: string) =>
  /^\/track\/\d+$/.test(deLocalizeHref(pathname))

/**
 * The player opened in full is the page of the track playing
 * (`/track/:id`). Opened over a page of the app, the page stays: the URL of
 * the track goes in a history entry of its own, out of the client router,
 * which would swap the page (and replay the drawer's animation, the island
 * moving to the new page). The router ignores the history entries without
 * state: the page's entry lends its state (`under`) until the router leaves
 * the page, so back and forward between the two entries only close and open
 * the player.
 */
export class TrackRoute {
  /** Opened in full: the prop on the server, the URL once in the browser. */
  opened = $state(false)
  /** Opened over a page of the app, not landed on the page of a track. */
  #over = false
  /** The client router's state of the page under the player. */
  #under: unknown = null

  constructor(opened: boolean) {
    this.opened = opened
  }

  /** Follows the URL and the history; returns the cleanup. */
  listen(): () => void {
    const sync = () => {
      this.#over = false
      this.#under = null
      this.opened = isTrackPage(location.pathname)
    }
    const pop = (event: PopStateEvent) => {
      if (event.state !== null || this.#under === null) return
      // Forward to the player, or back to the page.
      this.#over = isTrackPage(location.pathname)
      this.opened = this.#over
    }
    // Leaving the page for another, the router has saved its scroll in its
    // entry: the entry gets the rest of its state back.
    const restore = () => {
      if (this.#under === null || this.#over) return
      if (history.state?.index !== undefined) return
      history.replaceState({ ...(this.#under as object), ...history.state }, '')
    }
    sync()
    document.addEventListener('astro:page-load', sync)
    document.addEventListener('astro:before-preparation', restore)
    addEventListener('popstate', pop)
    return () => {
      document.removeEventListener('astro:page-load', sync)
      document.removeEventListener('astro:before-preparation', restore)
      removeEventListener('popstate', pop)
    }
  }

  /** Opened, the URL follows the track playing. */
  follow(trackId: number): void {
    if (!this.opened || !isTrackPage(location.pathname)) return
    const href = trackHref(trackId)
    if (location.pathname !== href) {
      history.replaceState(history.state, '', href)
    }
  }

  open(trackId: number): void {
    if (this.opened) return
    this.opened = true
    this.#over = true
    // Already lent when opened again from the same page.
    if (history.state !== null) this.#under = history.state
    history.replaceState(null, '')
    history.pushState(null, '', trackHref(trackId))
  }

  /** Over a page, back to it; on the page of a track, to the home page. */
  close(): void {
    if (!this.opened) return
    this.opened = false
    if (this.#over) history.back()
    else navigate(localizeHref('/'))
  }
}
