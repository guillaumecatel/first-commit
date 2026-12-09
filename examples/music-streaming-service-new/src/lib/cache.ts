/**
 * A memory cache on the server, for the calls to the Deezer API: its quota
 * is 50 requests per 5 seconds, and the preview URLs it signs expire after
 * a while, so entries live a few minutes. A failed load is not kept.
 */
const entries = new Map<string, { expires: number; value: Promise<unknown> }>()

export const MINUTE = 60_000

/** The value of `key`, loaded once per `ttl` milliseconds. */
export const cached = <Value>(
  key: string,
  ttl: number,
  load: () => Promise<Value>,
): Promise<Value> => {
  const entry = entries.get(key)
  if (entry && entry.expires > Date.now()) return entry.value as Promise<Value>
  const value = load()
  entries.set(key, { expires: Date.now() + ttl, value })
  value.catch(() => entries.delete(key))
  return value
}

/** Empties the cache (tests). */
export const clearCache = () => entries.clear()
