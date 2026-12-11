const send = globalThis.fetch

const artist = { id: 9, name: 'Test Artist' }
const album = { id: 42, title: 'Test Album', cover_medium: '/favicon.svg' }
const track = {
  id: 1,
  title: 'Test Track',
  artist,
  album,
  duration: 180,
  preview: '',
}

globalThis.fetch = (input, init) => {
  const url = new URL(input instanceof Request ? input.url : input)
  if (url.origin !== 'https://api.deezer.com') return send(input, init)
  if (url.pathname !== '/album/42') {
    throw new Error(`Unexpected Deezer request: ${url.pathname}`)
  }
  return Promise.resolve(
    Response.json({
      ...album,
      artist,
      cover_xl: '/favicon.svg',
      release_date: '2020-01-01',
      label: 'Test Label',
      nb_tracks: 1,
      duration: 180,
      tracks: { data: [track] },
    }),
  )
}
