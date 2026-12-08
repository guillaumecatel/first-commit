import { describe, expect, test } from 'bun:test'

import { AudiometaError, chunk, createClient } from './client'
import { formatDuration, formatKey, pickImage } from './format'
import type { Paging } from './types'

/** A fetch that answers from a list of responses and records the requests. */
function mockFetch(...responses: Response[]) {
  const requests: { url: URL; headers: Headers }[] = []
  const fetch = (async (input: URL, init?: RequestInit) => {
    requests.push({ url: new URL(input), headers: new Headers(init?.headers) })
    const response = responses.shift()
    if (!response) throw new Error('unexpected request')
    return response
  }) as typeof globalThis.fetch
  return { fetch, requests }
}

const json = (body: unknown, init: ResponseInit = {}) =>
  new Response(JSON.stringify(body), {
    headers: { 'content-type': 'application/json' },
    ...init,
  })

const page = <Item>(items: Item[], next: string | null): Paging<Item> => ({
  href: '',
  items,
  limit: items.length,
  offset: 0,
  next,
  previous: null,
  total: 0,
})

describe('createClient', () => {
  test('sends the key and the query', async () => {
    const { fetch, requests } = mockFetch(json({ artists: page([], null) }))
    const client = createClient({ apiKey: 'amsk_test', fetch })
    await client.search('drake', { types: ['artist', 'track'], limit: 5 })
    const [request] = requests
    expect(request?.url.pathname).toBe('/v1/search')
    expect(request?.url.searchParams.get('q')).toBe('drake')
    expect(request?.url.searchParams.get('type')).toBe('artist,track')
    expect(request?.url.searchParams.get('limit')).toBe('5')
    expect(request?.url.searchParams.has('offset')).toBe(false)
    expect(request?.headers.get('authorization')).toBe('Bearer amsk_test')
  })

  test('throws the error of the API', async () => {
    const { fetch } = mockFetch(
      json({ error: { status: 404, message: 'Not found.' } }, { status: 404 }),
    )
    const client = createClient({ apiKey: 'amsk_test', fetch })
    const error = await client.track('amtrk_missing').catch((e) => e)
    expect(error).toBeInstanceOf(AudiometaError)
    expect(error.status).toBe(404)
    expect(error.notFound).toBe(true)
    expect(error.message).toBe('Not found.')
  })

  test('waits out the rate limit', async () => {
    const { fetch, requests } = mockFetch(
      json(
        { error: { status: 429, message: 'Too many requests.' } },
        { status: 429, headers: { 'retry-after': '0.01' } },
      ),
      json({ id: 'amtrk_1' }),
    )
    const client = createClient({ apiKey: 'amsk_test', fetch })
    expect(await client.track('amtrk_1')).toEqual({ id: 'amtrk_1' } as never)
    expect(requests).toHaveLength(2)
  })

  test('asks for 50 objects per request', async () => {
    const ids = Array.from({ length: 120 }, (_, i) => `amart_${i}` as const)
    const { fetch, requests } = mockFetch(
      json({ artists: [{ id: 'a' }] }),
      json({ artists: [{ id: 'b' }] }),
      json({ artists: [{ id: 'c' }] }),
    )
    const client = createClient({ apiKey: 'amsk_test', fetch })
    expect(await client.artists(ids)).toHaveLength(3)
    expect(
      requests.map((r) => r.url.searchParams.get('ids')?.split(',').length),
    ).toEqual([50, 50, 20])
  })

  test('follows the pages of a list', async () => {
    const { fetch, requests } = mockFetch(json(page([3, 4], null)))
    const client = createClient({ apiKey: 'amsk_test', fetch })
    const first = Promise.resolve(
      page(
        [1, 2],
        'https://api.audiometa.io/v1/albums/amalb_1/tracks?offset=2',
      ),
    )
    const items: number[] = []
    for await (const item of client.all(first)) items.push(item)
    expect(items).toEqual([1, 2, 3, 4])
    expect(requests[0]?.url.searchParams.get('offset')).toBe('2')
  })
})

describe('helpers', () => {
  test('chunk', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]])
  })

  test('formatKey', () => {
    expect(formatKey({ key: 1, mode: 0 })).toBe('C♯ minor')
    expect(formatKey({ key: 7, mode: 1 })).toBe('G major')
    expect(formatKey({ key: null, mode: 1 })).toBeNull()
  })

  test('formatDuration', () => {
    expect(formatDuration(205_000)).toBe('3:25')
    expect(formatDuration(null)).toBeNull()
  })

  test('pickImage', () => {
    const images = [
      { url: 'l', width: 640, height: 640 },
      { url: 's', width: 64, height: 64 },
      { url: 'm', width: 300, height: 300 },
    ]
    expect(pickImage(images, 200)?.url).toBe('m')
    expect(pickImage(images, 1000)?.url).toBe('l')
    expect(pickImage([{ url: 'x', width: null, height: null }], 200)?.url).toBe(
      'x',
    )
  })
})
