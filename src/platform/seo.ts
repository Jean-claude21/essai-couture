import { LANGS } from './i18n.ts';

/**
 * What the pages tell search engines. This is a trial site: no page is to be indexed (D-019), and
 * there is no sitemap. Each page still has its own title and description in its language, and
 * points to its version in the other language.
 */
export const ROBOTS = 'noindex';

/** `<link rel="alternate" hreflang>` for a page: one address per language, then the default one. */
export function languageLinks(origin: string, path: string) {
  const at = (lang?: string) => {
    const url = new URL(path, origin);
    url.search = '';
    url.hash = '';
    if (lang) url.searchParams.set('lang', lang);
    return url.toString();
  };
  return [
    ...LANGS.map((lang) => ({ rel: 'alternate', hrefLang: lang, href: at(lang) })),
    { rel: 'alternate', hrefLang: 'x-default', href: at() },
  ];
}

/** A page's title and description, as the tab and a search result show them. */
export function pageHead(text: { title: string; description: string }) {
  return {
    meta: [{ title: text.title }, { name: 'description', content: text.description }],
  };
}
