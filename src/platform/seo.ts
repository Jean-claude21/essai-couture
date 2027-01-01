import { LANGS } from './i18n.ts';

/**
 * What the pages tell search engines. This is a trial site: no page is to be indexed (D-019), and
 * there is no sitemap. Each page still has its own title and description in its language, and
 * points to its version in the other language.
 */
export const ROBOTS = 'noindex';

/** The site's address, fixed when it is built (vite.config.ts); '' in the preview and the tests. */
export const SITE_ORIGIN: string = import.meta.env.SITE_ORIGIN ?? '';

/**
 * `<link rel="alternate" hreflang>` for a page: one address per language, then the default one.
 * `path` is the route's own fixed path, never the address the visitor typed; `origin` is the site's
 * address given at build time. Without one, the links stay relative to the site (D-022).
 */
export function languageLinks(path: `/${string}`, origin: string = SITE_ORIGIN) {
  if (!/^\/(?!\/)[a-z0-9/-]*$/.test(path)) throw new Error('languageLinks: not a route path');
  const at = (lang?: string) => `${origin}${path}${lang ? `?lang=${lang}` : ''}`;
  return [
    ...LANGS.map((lang) => ({ rel: 'alternate', hrefLang: lang, href: at(lang) })),
    { rel: 'alternate', hrefLang: 'x-default', href: at() },
  ];
}

/** A page's head: its title and description, and the links to its versions in each language. */
export function pageHead(text: { title: string; description: string }, path: `/${string}`) {
  return {
    meta: [{ title: text.title }, { name: 'description', content: text.description }],
    links: languageLinks(path),
  };
}
