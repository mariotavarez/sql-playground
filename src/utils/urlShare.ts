interface SharePayload {
  schema: string
  query: string
}

export function encodeShare(payload: SharePayload): string {
  const json = JSON.stringify(payload)
  const encoded = btoa(unescape(encodeURIComponent(json)))
  return encoded
}

export function decodeShare(hash: string): SharePayload | null {
  try {
    const clean = hash.startsWith('#') ? hash.slice(1) : hash
    const json = decodeURIComponent(escape(atob(clean)))
    const parsed = JSON.parse(json) as unknown
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'schema' in parsed &&
      'query' in parsed &&
      typeof (parsed as SharePayload).schema === 'string' &&
      typeof (parsed as SharePayload).query === 'string'
    ) {
      return parsed as SharePayload
    }
    return null
  } catch {
    return null
  }
}

export function getShareUrl(schema: string, query: string): string {
  const encoded = encodeShare({ schema, query })
  const url = new URL(window.location.href)
  url.hash = encoded
  return url.toString()
}
