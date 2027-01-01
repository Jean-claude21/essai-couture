/**
 * The site's own address, as the host gives it when it builds the site (Netlify's `URL`, or
 * `SITE_URL` on another host): never read from a request, so a visitor cannot choose it (D-022).
 * Returns '' for anything that is not a plain http(s) address.
 */
export function originFrom(value: string | undefined): string {
  if (!value) return '';
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return '';
    if (url.username || url.password) return '';
    return url.origin;
  } catch {
    return '';
  }
}
