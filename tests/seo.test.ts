import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { contactTexts } from '../src/features/contact/texts.ts';
import { homeTexts } from '../src/features/home/texts.ts';
import { legalTexts } from '../src/features/legal/texts.ts';
import { chooseLang, pickLang } from '../src/platform/i18n.ts';
import { languageLinks, pageHead, ROBOTS } from '../src/platform/seo.ts';

/** Each page's title and description, in each language, as its route gives them. */
const pages = {
  home: (l: 'fr' | 'en') => ({ title: homeTexts[l].pageTitle, description: homeTexts[l].pageDescription }),
  contact: (l: 'fr' | 'en') => ({
    title: contactTexts[l].pageTitle,
    description: contactTexts[l].pageDescription,
  }),
  notice: (l: 'fr' | 'en') => ({
    title: legalTexts[l].noticeTitle,
    description: legalTexts[l].noticeDescription,
  }),
  privacy: (l: 'fr' | 'en') => ({
    title: legalTexts[l].privacyTitle,
    description: legalTexts[l].privacyDescription,
  }),
};

describe('search engines (spec 008)', () => {
  it('every page has a title and a description, not empty and not the same in both languages', () => {
    const seen = new Set<string>();
    for (const [page, head] of Object.entries(pages)) {
      const fr = head('fr');
      const en = head('en');
      for (const text of [fr.title, fr.description, en.title, en.description])
        expect(text.trim(), page).not.toBe('');
      expect(en.title, `${page} title`).not.toBe(fr.title);
      expect(en.description, `${page} description`).not.toBe(fr.description);
      // One page, one title: no two pages share theirs.
      for (const title of [fr.title, en.title]) {
        expect(seen.has(title), title).toBe(false);
        seen.add(title);
      }
      expect(fr.title.length, page).toBeLessThanOrEqual(65);
      expect(fr.description.length, page).toBeLessThanOrEqual(160);
    }
  });

  it('a page head holds its title and description', () => {
    expect(pageHead(pages.contact('en')).meta).toEqual([
      { title: 'Write to us — Essai couture' },
      { name: 'description', content: 'Write about the online sewing course for beginners.' },
    ]);
  });

  it('each page points to its version in the other language, at the address it is reached at', () => {
    expect(languageLinks('https://essai.netlify.app', '/legal/privacy')).toEqual([
      { rel: 'alternate', hrefLang: 'fr', href: 'https://essai.netlify.app/legal/privacy?lang=fr' },
      { rel: 'alternate', hrefLang: 'en', href: 'https://essai.netlify.app/legal/privacy?lang=en' },
      { rel: 'alternate', hrefLang: 'x-default', href: 'https://essai.netlify.app/legal/privacy' },
    ]);
    // The address in a language opens the page in that language, whatever the cookie or browser says.
    expect(pickLang('lang=fr', 'fr-FR', 'en')).toBe('en');
    expect(pickLang('lang=en', 'en-GB', 'fr')).toBe('fr');
    expect(pickLang('lang=en', 'fr-FR', 'de')).toBe('en');
  });

  it('asks search engines to index no page, the 404 included, and publishes no sitemap', () => {
    expect(ROBOTS).toBe('noindex');
    const root = readFileSync('src/routes/__root.tsx', 'utf8');
    expect(root).toContain("{ name: 'robots', content: ROBOTS }");
    expect(readFileSync('netlify.toml', 'utf8')).toMatch(/X-Robots-Tag = "noindex"/);
    expect(readFileSync('server.mjs', 'utf8')).toContain("{ 'x-robots-tag': 'noindex' }");
    for (const file of ['public/sitemap.xml', 'src/routes/sitemap[.]xml.ts'])
      expect(() => readFileSync(file), file).toThrow();
  });
});

describe('the FR/EN choice on an address in one language', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('drops ?lang= so the chosen language shows, on the same page', () => {
    const reload = vi.fn();
    const assign = vi.fn();
    vi.stubGlobal('document', { cookie: '' });
    vi.stubGlobal('window', { location: { reload, assign, href: 'http://x/contact?lang=en#form' } });
    chooseLang('fr');
    expect(assign).toHaveBeenCalledWith('http://x/contact#form');
    expect(reload).not.toHaveBeenCalled();
  });
});
