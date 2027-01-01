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

describe('spec 014 withdrawn (spec 016)', () => {
  it('asks to check the address before saving, as before spec 014', () => {
    const html = renderToString(createElement(Home));
    expect(html).toContain('Vérifier mon e-mail');
    expect(html).not.toContain('Confirmer ma réservation');
  });
});
