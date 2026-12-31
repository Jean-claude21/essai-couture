import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { checkContact } from '@/features/contact/domain.ts';

const migration = readFileSync('migrations/0002_contact_messages.sql', 'utf8');
const check = (input: Record<string, unknown>) =>
  checkContact({ startedAt: Date.now() - 2000, ...input });

describe('contact message', () => {
  it('rejects an invalid email and a blank message', () => {
    expect(check({ email: 'invalid', message: 'A message' })).toEqual({
      ok: false,
      problem: 'email',
    });
    expect(check({ email: 'ana@example.test', message: '  ' })).toEqual({
      ok: false,
      problem: 'message',
    });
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

  it('rejects missing and too-fast honeypot submissions', () => {
    expect(checkContact({ email: 'ana@example.test', message: 'Hello' })).toEqual({
      ok: false,
      problem: 'spam',
    });
    expect(checkContact({
      email: 'ana@example.test',
      message: 'Hello',
      startedAt: Date.now(),
    })).toEqual({ ok: false, problem: 'spam' });
  });

  it('creates an additive private table for messages', () => {
    expect(migration).toMatch(/create table if not exists contact_messages/i);
    expect(migration).toMatch(/enable row level security/i);
    expect(migration).toMatch(/contact_messages_no_public_access/i);
  });
});
