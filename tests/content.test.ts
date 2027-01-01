import { describe, expect, it } from 'vitest';
import { homeTexts } from '../src/features/home/texts.ts';
import { shellTexts } from '../src/platform/texts.ts';

describe('approved course content (spec 005)', () => {
  it('shows the trial notice in both languages', () => {
    expect(shellTexts.fr.trialNotice).toBe(
      'Site d’essai : ce cours n’est pas en vente et aucune somme ne sera demandée.',
    );
    expect(shellTexts.en.trialNotice).toMatch(/^Trial site/);
  });

  it('lists the six approved lessons and drops the placeholder texts', () => {
    const fr = homeTexts.fr;
    expect([fr.lesson1, fr.lesson2, fr.lesson3, fr.lesson4, fr.lesson5, fr.lesson6]).toEqual([
      'Choisir son tissu et son matériel',
      'Régler sa machine',
      'Coudre droit',
      'Les ourlets',
      'Les coutures solides',
      'Ta première housse de coussin',
    ]);
    for (const lang of ['fr', 'en'] as const) {
      const all = Object.values(homeTexts[lang]).join(' ');
      expect(all).not.toMatch(/préciser|to be confirmed|paiement plus tard|pay later|viendra plus tard/i);
    }
  });
});
