/**
 * Returns the validated production site URL from NEXT_PUBLIC_SITE_URL,
 * or null if unset, malformed, or pointing to localhost.
 * Ensures canonical URLs, sitemap entries, and metadata never leak localhost.
 */
export function getSiteUrl(
  rawUrl: string | undefined = process.env.NEXT_PUBLIC_SITE_URL
): string | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    const isHttp = parsed.protocol === "https:" || parsed.protocol === "http:";
    const isLocal =
      parsed.hostname === "localhost" ||
      parsed.hostname === "127.0.0.1" ||
      parsed.hostname.endsWith(".local");

    if (!isHttp || isLocal) {
      return null;
    }

    return parsed.origin;
  } catch {
    return null;
  }
}
