import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { checkContact } from '@/features/contact/domain.ts';
import { saveContactMessage } from '@/features/contact/server.ts';

const migration = readFileSync('migrations/0002_contact_messages.sql', 'utf8');
const check = (input: Record<string, unknown>) => checkContact(input);

describe('contact message', () => {
  it('rejects the invalid email used by the browser journey and a blank message without attempting storage', async () => {
    const persist = vi.fn();
    expect(check({ email: 'adresse-invalide', message: 'A message' })).toEqual({
      ok: false,
      problem: 'email',
    });
    expect(check({ email: 'ana@example.test', message: '  ' })).toEqual({
      ok: false,
      problem: 'message',
    });
    await expect(saveContactMessage({ email: 'adresse-invalide', message: 'A message' }, persist)).resolves.toEqual({
      ok: false,
      problem: 'email',
    });
    expect(persist).not.toHaveBeenCalled();
  });

  it('trims validated fields and limits their length', () => {
    expect(check({ email: ' ana@example.test ', message: ' A question. ' })).toEqual({
      ok: true,
      value: { email: 'ana@example.test', message: 'A question.' },
    });
    expect(check({ email: 'a'.repeat(250) + '@example.test', message: 'Hi' })).toEqual({
      ok: false,
      problem: 'email',
    });
    expect(check({ email: 'ana@example.test', message: 'x'.repeat(5001) })).toEqual({
      ok: false,
      problem: 'message',
    });
  });

  it('accepts an immediate submission and rejects a filled honeypot', () => {
    expect(checkContact({ email: 'ana@example.test', message: 'Hello' })).toEqual({
      ok: true,
      value: { email: 'ana@example.test', message: 'Hello' },
    });
    expect(checkContact({
      email: 'ana@example.test',
      message: 'Hello',
      website: 'https://spam.example',
    })).toEqual({ ok: false, problem: 'spam' });
  });

  it('stores a valid immediate submission before confirming receipt', async () => {
    const persist = vi.fn().mockResolvedValue(undefined);

    await expect(saveContactMessage({
      email: ' ana@example.test ',
      message: ' A question. ',
    }, persist)).resolves.toEqual({ ok: true });

    expect(persist).toHaveBeenCalledWith('ana@example.test', 'A question.');
  });

  it('does not store invalid fields or confirm receipt when storage fails', async () => {
    const persist = vi.fn().mockRejectedValue(new Error('database unavailable'));

    await expect(saveContactMessage({
      email: 'invalid',
      message: 'A question.',
    }, persist)).resolves.toEqual({ ok: false, problem: 'email' });
    expect(persist).not.toHaveBeenCalled();

    await expect(saveContactMessage({
      email: 'ana@example.test',
      message: 'A question.',
    }, persist)).resolves.toEqual({ ok: false, problem: 'unavailable' });
  });

  it('creates an additive private table for messages', () => {
    expect(migration).toMatch(/create table if not exists contact_messages/i);
    expect(migration).toMatch(/enable row level security/i);
    expect(migration).toMatch(/contact_messages_no_public_access/i);
  });
});
