/**
 * The browser side of the queues: a play button loads the queue of its
 * source from the server (`/api/queue/…`), then plays it.
 */
import { player } from '#/lib/app'
import type { Queue } from './types'

/** Queues loaded during the visit: a second play starts at once. */
const loaded = new Map<string, Promise<Queue>>()

const fetchQueue = (url: string) => {
  let queue = loaded.get(url)
  if (!queue) {
    queue = fetch(url).then((response) => {
      if (!response.ok) throw new Error(`${url}: ${response.status}`)
      return response.json() as Promise<Queue>
    })
    // A failure is tried again on the next click.
    queue.catch(() => loaded.delete(url))
    loaded.set(url, queue)
  }
  return queue
}

/**
 * Play button of a source (`album-302127`): pauses or resumes it when it
 * is the one loaded, plays its queue otherwise.
 */
export async function toggleSource(source: string, url: string) {
  if (player.source === source) {
    player.toggle()
    return
  }
  const queue = await fetchQueue(url)
  player.play(queue.tracks, { index: queue.index, source: queue.source })
}
