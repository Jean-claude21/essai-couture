import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { Home } from '../src/features/home/Home.tsx';

describe('reservation form open at once (spec 012)', () => {
  it('shows the e-mail field on the first render, with no start button', () => {
    const html = renderToString(createElement(Home));
    expect(html).toContain('id="reservation-email"');
    expect(html).not.toMatch(/Commencer la réservation|Start reservation/);
  });
});

describe('one button saves the reservation (spec 014)', () => {
  it('has no separate review step before saving', () => {
    const html = renderToString(createElement(Home));
    expect(html).toContain('Confirmer ma réservation');
    expect(html).not.toMatch(/Vérifier mon e-mail|Vérifiez votre adresse|Modifier l’adresse/);
  });
});
