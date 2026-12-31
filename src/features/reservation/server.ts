import { createServerFn } from '@tanstack/react-start';
import { db } from '@/platform/db.ts';
import { validateReservationEmail } from './domain.ts';

function reservationInput(input: unknown): { email: unknown } {
  if (typeof input !== 'object' || input === null || !('email' in input))
    return { email: undefined };
  return { email: input.email };
}

export const reservePlace = createServerFn({ method: 'POST' })
  .validator(reservationInput)
  .handler(async ({ data }) => {
    const validation = validateReservationEmail(
      typeof data === 'object' && data !== null && 'email' in data
        ? (data as { email: unknown }).email
        : undefined,
    );
    if (!validation.valid) return { ok: false as const, reason: validation.reason };

    const normalized = validation.email.toLowerCase();
    await db().query(
      'insert into reservations (email) values ($1) on conflict (email) do update set email = excluded.email',
      [normalized],
    );
    return { ok: true as const };
  });
