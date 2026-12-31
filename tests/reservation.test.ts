import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { migrationsOf, overWebSocket } from '../src/platform/db.ts';
import { validateReservationEmail } from '../src/features/reservation/domain.ts';

const migration = readFileSync('migrations/0001_reservations.sql', 'utf8');

describe('reservation email', () => {
  it('requires an address', () => {
    expect(validateReservationEmail('  ')).toEqual({ valid: false, reason: 'required' });
  });

  it('rejects malformed or overlong addresses', () => {
    expect(validateReservationEmail('not-an-email')).toEqual({ valid: false, reason: 'invalid' });
    expect(validateReservationEmail(`${'a'.repeat(250)}@example.com`)).toEqual({
      valid: false,
      reason: 'invalid',
    });
  });

  it('trims a well-formed address', () => {
    expect(validateReservationEmail('  ana@example.test  ')).toEqual({ valid: true, email: 'ana@example.test' });
  });

  it('creates a private table with a repeatable migration', () => {
    expect(migration).toMatch(/create table if not exists reservations/i);
    expect(migration).toMatch(/enable row level security/i);
    expect(migration).toMatch(/create policy reservations_no_public_access/i);
    expect(migration).toMatch(/pg_policies/i);
    expect(migrationsOf({ '/migrations/0001_reservations.sql': migration })).toHaveLength(1);
  });

  it('uses the WebSocket database driver for Neon', () => {
    expect(overWebSocket('postgres://ep-x.eu-central-1.aws.neon.tech/app')).toBe(true);
    expect(overWebSocket('postgres://localhost:5432/app')).toBe(false);
  });
});
