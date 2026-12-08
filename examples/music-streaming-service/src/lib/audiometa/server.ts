/**
 * The app's audiometa.io client, built from the server environment. Import it
 * in pages, endpoints and middleware only: `astro:env/server` refuses to be
 * bundled for the browser, so the API key never leaves the server.
 */
import { AUDIOMETA_API_KEY } from 'astro:env/server'

import { type AudiometaClient, createClient } from './client'

let client: AudiometaClient | undefined

/** The shared client. Throws when `AUDIOMETA_API_KEY` is not set. */
export function audiometa(): AudiometaClient {
  if (!AUDIOMETA_API_KEY) {
    throw new Error(
      'AUDIOMETA_API_KEY is not set: add it to apps/music-streaming-service-2/.env (see .env.example).',
    )
  }
  client ??= createClient({ apiKey: AUDIOMETA_API_KEY })
  return client
}
