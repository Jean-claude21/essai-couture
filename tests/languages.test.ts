import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LEGAL_PAGES } from '../src/features/legal/domain.ts';
import { legalSections } from '../src/features/legal/texts.ts';
import { chooseLang } from '../src/platform/i18n.ts';
import { shellTexts } from '../src/platform/texts.ts';
import { site } from '../src/site.ts';

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

/** What a translation must not add: figures, e-mail addresses and `{values}`. */
const facts = (text: string) =>
  (text.match(/[\w.+-]+@[\w.-]+\.\w+|\{\w+\}|\d+/g) ?? []).filter(
    (fact) => !/@ex[ae]mple\./.test(fact), // a field's sample address is translated, not a fact
  );
/** Letters only French uses: an English text holding one kept a French word. */
const FRENCH = /[éèêàâùûçôîœÉÈÀÇ]|\b(le|la|les|des|une|votre|vous|aucun|aucune)\b/i;

async function textFiles() {
  const found: { path: string; fr: Record<string, string>; en: Record<string, string> }[] = [];
  for (const path of files('src').filter((p) => p.endsWith('texts.ts'))) {
    const module = (await import(`../${path.split('\\').join('/')}`)) as Record<string, unknown>;
    for (const value of Object.values(module))
      if (value && typeof value === 'object' && 'fr' in value && 'en' in value)
        found.push({ path, ...(value as { fr: Record<string, string>; en: Record<string, string> }) });
  }
  return found;
}

describe('every page in French and English (spec 007)', () => {
  it('no text key exists in one language only, and none is empty', async () => {
    const all = await textFiles();
    expect(all.length).toBeGreaterThanOrEqual(4);
    for (const { path, fr, en } of all) {
      expect(Object.keys(en).sort(), path).toEqual(Object.keys(fr).sort());
      for (const key of Object.keys(fr)) {
        expect(fr[key]?.trim(), `${path} fr.${key}`).toBeTruthy();
        expect(en[key]?.trim(), `${path} en.${key}`).toBeTruthy();
      }
    }
  });

  it('an English text adds no figure, address or value absent from the French one', async () => {
    for (const { path, fr, en } of await textFiles())
      for (const key of Object.keys(fr))
        for (const fact of facts(en[key] ?? ''))
          expect(facts(fr[key] ?? ''), `${path} en.${key}: ${fact}`).toContain(fact);
  });

  it('English texts keep no French word (the brand name aside)', async () => {
    for (const { path, en } of await textFiles())
      for (const [key, text] of Object.entries(en))
        expect(text.replace(/Essai couture/g, ''), `${path} en.${key}`).not.toMatch(FRENCH);
  });

  it('the legal pages say the same things, in English without French', () => {
    for (const page of LEGAL_PAGES) {
      const fr = legalSections(page, site, 'fr');
      const en = legalSections(page, site, 'en');
      expect(en.map((s) => s.lines.length), page).toEqual(fr.map((s) => s.lines.length));
      en.forEach((section, i) =>
        section.lines.forEach((line, j) => {
          expect(line.replace(/Essai couture/g, ''), `${page}: ${line}`).not.toMatch(FRENCH);
          for (const fact of facts(line)) expect(facts(fr[i]!.lines[j]!), `${page}: ${line}`).toContain(fact);
        }),
      );
    }
  });

  it('every fact of site.ts shown on a page is written in both languages', () => {
    const pairs: { fr: string; en: string }[] = [
      ...(site.notes ?? []),
      ...(site.publisher.status ? [site.publisher.status] : []),
      ...site.dataUses.flatMap((use) => [use.what, use.why, use.kept]),
      ...site.processors.map((p) => p.purpose),
      ...site.cookies.flatMap((c) => [c.purpose, c.duration]),
    ];
    for (const { fr, en } of pairs) {
      expect(en.trim(), fr).toBeTruthy();
      expect(en, fr).not.toBe(fr);
    }
    // A place named in one language only (« Francfort, Allemagne ») would show in French on the English page.
    for (const p of site.processors)
      if (typeof p.country === 'string') expect(p.country, p.name).toBe('');
      else expect(p.country.en, p.name).not.toBe(p.country.fr);
  });

  it('the trial notice reads in English', () => {
    expect(shellTexts.en.trialNotice).toBe(
      'Trial site: this course is not for sale and no payment will be requested.',
    );
  });
});

describe('the FR/EN choice', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('keeps the choice and opens the same page again, not the home page', () => {
    const reload = vi.fn();
    const assign = vi.fn();
    const document = { cookie: '' };
    vi.stubGlobal('document', document);
    vi.stubGlobal('window', { location: { reload, assign, href: 'http://x/legal/privacy' } });
    chooseLang('en');
    expect(document.cookie).toMatch(/^lang=en; path=\//);
    expect(reload).toHaveBeenCalledOnce();
    expect(assign).not.toHaveBeenCalled();
  });
});
