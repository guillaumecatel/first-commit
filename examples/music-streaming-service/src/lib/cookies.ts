/**
 * Writes a cookie from the browser: through the Cookie Store API where
 * there is one, `document.cookie` elsewhere. For the cookies the server
 * reads back (the library, the preferences). Resolves once written.
 */
export const setCookie = async (
  name: string,
  value: string,
  maxAge: number,
): Promise<void> => {
  if (typeof document === 'undefined') return
  const encoded = encodeURIComponent(value)
  if ('cookieStore' in globalThis) {
    await cookieStore.set({
      name,
      value: encoded,
      path: '/',
      expires: Date.now() + maxAge * 1000,
      sameSite: 'lax',
    })
    return
  }
  // biome-ignore lint/suspicious/noDocumentCookie: the fallback of the Cookie Store API.
  document.cookie = `${name}=${encoded}; Path=/; Max-Age=${maxAge}; SameSite=Lax`
}
