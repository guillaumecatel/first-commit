export const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms))

export const generateItems = async (
  config: { type: 'album' | 'playlist' | 'track'; count: number },
  delay = 250,
) => {
  await sleep(delay)
  return Array.from({ length: config.count }, (_, i) => ({
    id: crypto.randomUUID(),
    title: `${config.type} ${i + 1}`,
    description: `Description`,
    type: config.type,
  }))
}
