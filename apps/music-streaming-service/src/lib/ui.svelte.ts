const SIDEBAR_KEY = 'tonal:sidebar'

/** State of the interface shared by the islands. */
export class Ui {
  /** The queue drawer is open. */
  queueOpen = $state(false)
  /** Message for assistive technologies (`role="status"`). */
  status = $state('')
  /**
   * Width of the sidebar in rem, once resized; kept in `localStorage`. The
   * layout applies it before the first paint (`--app-shell-sidebar-size`).
   */
  sidebarSize = $state<number | undefined>()

  announce(message: string): void {
    // A new message is announced even when it repeats the last one.
    this.status = ''
    queueMicrotask(() => {
      this.status = message
    })
  }

  restoreSidebar(): void {
    const stored = Number(localStorage.getItem(SIDEBAR_KEY))
    if (stored > 0) this.sidebarSize = stored
  }

  resizeSidebar(size: number | undefined): void {
    this.sidebarSize = size
    if (size === undefined) return
    localStorage.setItem(SIDEBAR_KEY, String(size))
    // The early value of the layout follows, for the next pages.
    document.documentElement.style.setProperty(
      '--app-shell-sidebar-size',
      `${size}rem`,
    )
  }
}
