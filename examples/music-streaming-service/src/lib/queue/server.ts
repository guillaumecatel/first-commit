/**
 * Queues of the player, loaded on the server from the Deezer API (it sends
 * no CORS headers: the browser asks `src/pages/api/queue`).
 */
import { type Album, createClient, picture, type Track } from '#/lib/deezer'
import type { Queue, QueueTrack, QueueType } from './types'

const deezer = createClient()

/** Length of a Deezer preview, in seconds. */
const PREVIEW_DURATION = 30

/** Tracks of a list, the album a track comes from missing. */
type ListTrack = Omit<Track, 'album'> & { album?: Album }

const toQueueTrack = (track: ListTrack, album?: Album): QueueTrack | null => {
  const from = track.album ?? album
  const cover = from && picture(from, 'cover', 'big')
  const thumbnail = from && picture(from, 'cover', 'medium')
  if (!track.preview || !from || !cover || !thumbnail) return null
  return {
    id: String(track.id),
    trackId: track.id,
    duration: PREVIEW_DURATION,
    src: track.preview,
    title: track.title,
    artist: track.artist.name,
    album: from.title,
    cover,
    thumbnail,
  }
}

const playable = (tracks: (QueueTrack | null)[]) =>
  tracks.filter((track): track is QueueTrack => track !== null)

/** The tracks of an album; the API leaves their album out. */
async function albumTracks(id: number) {
  const album = (await deezer.album(id)) as Album & {
    tracks?: { data: ListTrack[] }
  }
  return playable(
    (album.tracks?.data ?? []).map((track) => toQueueTrack(track, album)),
  )
}

/**
 * The queue of a source. A track plays within its album, from it; an album
 * from its first track. Throws a `DeezerError` for an unknown id.
 */
export async function loadQueue(type: QueueType, id: number): Promise<Queue> {
  const source = `${type}-${id}`
  switch (type) {
    case 'album':
      return { source, tracks: await albumTracks(id), index: 0 }
    case 'playlist': {
      const { data } = await deezer.playlistTracks(id, { limit: 50 })
      return {
        source,
        tracks: playable(data.map((t) => toQueueTrack(t))),
        index: 0,
      }
    }
    case 'radio': {
      const { data } = await deezer.radioTracks(id, { limit: 25 })
      return {
        source,
        tracks: playable(data.map((t) => toQueueTrack(t))),
        index: 0,
      }
    }
    case 'track': {
      const track = await deezer.track(id)
      const tracks = await albumTracks(track.album.id).catch(() => [])
      const index = tracks.findIndex((item) => item.trackId === id)
      if (index >= 0) {
        return { source: `album-${track.album.id}`, tracks, index }
      }
      return { source, tracks: playable([toQueueTrack(track)]), index: 0 }
    }
  }
}
