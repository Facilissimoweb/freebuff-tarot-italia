// Risposta testuale con ETag: il browser o la CDN possono chiedere di non
// riscaricare il file se non è cambiato (304 Not Modified).

type Options = {
  contentType: string
  cacheControl?: string
  status?: number
}

function hash(text: string): string {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0).toString(16)
}

export function cachedResponse(body: string, options: Options, req?: Request): Response {
  const { contentType, cacheControl, status = 200 } = options
  const etag = `"${body.length.toString(16)}-${hash(body)}"`
  const headers: Record<string, string> = { etag }
  if (cacheControl) headers['cache-control'] = cacheControl
  if (status === 200 && req?.headers.get('if-none-match') === etag) {
    return new Response(null, { status: 304, headers })
  }
  return new Response(body, { status, headers: { 'content-type': contentType, ...headers } })
}
