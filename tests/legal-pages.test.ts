import { describe, expect, it } from 'vitest';
import { availableLegalPages, updatedOn } from '../src/features/legal/domain.ts';
import { legalSections, legalTexts } from '../src/features/legal/texts.ts';
import { contactTexts } from '../src/features/contact/texts.ts';
import { homeTexts } from '../src/features/home/texts.ts';
import { site } from '../src/site.ts';

// The project's own facts (spec 006): both legal pages exist, in French and in English.
const text = (page: 'notice' | 'privacy', lang: 'fr' | 'en') =>
  legalSections(page, site, lang)
    .flatMap((s) => [s.title, ...s.lines])
    .join('\n');

describe('legal pages of Essai couture (spec 006)', () => {
  it('has the legal notice and the privacy page, and no unrequested terms', () => {
    expect(availableLegalPages(site)).toEqual(['notice', 'privacy']);
  });

  for (const lang of ['fr', 'en'] as const)
    it(`writes both pages in ${lang}`, () => {
      expect(legalTexts[lang].notice).toBeTruthy();
      expect(legalTexts[lang].privacy).toBeTruthy();
      for (const page of ['notice', 'privacy'] as const) {
        expect(legalSections(page, site, lang).length).toBeGreaterThan(1);
        expect(text(page, lang)).not.toMatch(/préciser|to be confirmed|compléter|TODO|provisoire/i);
      }
    });

  it('says what the forms record and that no email is sent', () => {
    const fr = text('privacy', 'fr');
    expect(fr).toContain('L’adresse e-mail donnée pour réserver une place');
    expect(fr).toContain('L’adresse e-mail et le message du formulaire de contact');
    expect(fr).toContain('enregistrée dans la base du projet');
    expect(fr).toContain('aucun e-mail n’est envoyé');
    expect(fr).toContain('jusqu’à la fin de l’essai du site, ou plus tôt sur simple demande à contact@kete.digital');
    expect(fr).toContain('Neon, Inc. (Francfort, Allemagne)');
    expect(fr).toContain('« lang »');
    expect(fr).toContain('rien n’y est en vente');
    const en = text('privacy', 'en');
    expect(en).toContain('no email is sent');
    expect(en).toContain('nothing is for sale');
  });

  it('shows only the given facts in the legal notice', () => {
    const fr = text('notice', 'fr');
    expect(fr).toContain('Kete (kete.digital)');
    expect(fr).toContain('Activité exercée en indépendant.');
    expect(fr).toContain('Contact : contact@kete.digital');
    expect(fr).toContain('Netlify, Inc.');
    expect(site.publisher.address).toBe('');
    expect(site.host.address).toBe('');
  });

  it('is dated 1er janvier 2027', () => {
    expect(updatedOn(site.legalUpdated, 'fr')).toBe('1er janvier 2027');
    expect(updatedOn(site.legalUpdated, 'en')).toBe('January 1, 2027');
  });

  it('puts a privacy link text under each form, in both languages', () => {
    for (const lang of ['fr', 'en'] as const) {
      expect(homeTexts[lang].privacyLink).toBeTruthy();
      expect(contactTexts[lang].privacyLink).toBeTruthy();
      expect(homeTexts[lang].dataNotice).toMatch(/e-?mail/i);
      expect(contactTexts[lang].dataUse).toMatch(/e-?mail/i);
    }
  });
});
