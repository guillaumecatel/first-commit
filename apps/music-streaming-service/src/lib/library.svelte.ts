import { SvelteSet } from 'svelte/reactivity'

const STORAGE_KEY = 'tonal:library'

interface Stored {
  saved: string[]
  liked: string[]
}

/**
 * The listener's library: collections saved and tracks liked, kept in
 * `localStorage`. The server renders the defaults; `restore()` loads the
 * stored library once the islands run, so hydration matches the server.
 */
export class Library {
  readonly saved: SvelteSet<string>
  readonly liked: SvelteSet<string>
  #restored = false

  constructor(defaults: Stored) {
    this.saved = new SvelteSet(defaults.saved)
    this.liked = new SvelteSet(defaults.liked)
  }

  restore(): void {
    if (this.#restored || typeof localStorage === 'undefined') return
    this.#restored = true
    try {
      const stored = JSON.parse(
        localStorage.getItem(STORAGE_KEY) ?? 'null',
      ) as Stored | null
      if (!stored) return
      this.#replace(this.saved, stored.saved)
      this.#replace(this.liked, stored.liked)
    } catch {
      // A corrupted entry: keep the defaults.
    }
  }

  toggleSaved(id: string): void {
    this.#toggle(this.saved, id)
  }

  toggleLiked(id: string): void {
    this.#toggle(this.liked, id)
  }

  #toggle(set: SvelteSet<string>, id: string) {
    if (set.has(id)) set.delete(id)
    else set.add(id)
    this.#persist()
  }

  #replace(set: SvelteSet<string>, values: string[]) {
    set.clear()
    for (const value of values) set.add(value)
  }

  #persist() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ saved: [...this.saved], liked: [...this.liked] }),
    )
  }
}
