import type { Site } from '@/site.ts';

export const LEGAL_PAGES = ['notice', 'privacy', 'terms'] as const;
export type LegalPage = (typeof LEGAL_PAGES)[number];

/** The tool that counts the visits of the live site, read from what the release was given. */
export interface Audience {
  name: string;
  host: string;
}

const given = (...values: string[]) => values.every((value) => value.trim() !== '');

/**
 * The pages whose facts are all given; the others do not exist yet. Addresses are shown when given but
 * do not hold a page back (D-015); the terms exist only when the person asked for them.
 */
export function availableLegalPages(site: Site): LegalPage[] {
  const publisher = given(site.publisher.name, site.publisher.email);
  const dated = /^\d{4}-\d{2}-\d{2}$/.test(site.legalUpdated);
  return LEGAL_PAGES.filter((page) =>
    page === 'notice'
      ? publisher && given(site.host.name)
      : page === 'terms'
        ? publisher && dated && site.terms === true
        : publisher && dated,
  );
}

/** « 1er janvier 2027 » in French, as the person writes it. */
export function updatedOn(day: string, lang: 'fr' | 'en'): string {
  const date = new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${day}T12:00:00Z`),
  );
  return lang === 'fr' ? date.replace(/^1 /, '1er ') : date;
}

export const isLegalPage = (value: string): value is LegalPage =>
  (LEGAL_PAGES as readonly string[]).includes(value);
