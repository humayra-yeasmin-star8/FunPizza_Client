/**
 * Only allows paths on this site, so a sign-in link can't be used to send
 * people to another website.
 */
export function safeRedirect(path: unknown, fallback = "/dashboard"): string {
  if (typeof path !== "string" || !path.startsWith("/")) return fallback

  try {
    const base = "http://pizzahub.invalid"
    const url = new URL(path, base)
    const safePath = url.pathname + url.search
    return url.origin === base && !safePath.startsWith("//")
      ? safePath
      : fallback
  } catch {
    return fallback
  }
}
