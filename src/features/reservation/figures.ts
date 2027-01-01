import type { Figure, Period } from '@/platform/figures.ts';
import { db, type Queryable } from '@/platform/db.ts';
import { perVisit } from '@/features/visits/figures.ts';

/** The reservations of a period: one per address (the table refuses a second one). */
export async function countReservations(on: Queryable, { from, to }: Period): Promise<number> {
  const rows = await on.query<{ count: number }>(
    'select count(*)::int as count from reservations where created_at >= $1 and created_at < $2',
    [from, to],
  );
  return rows[0]?.count ?? 0;
}

export const reservationFigures: readonly Figure[] = [
  {
    key: 'reservations',
    name: { fr: 'Réservations', en: 'Reservations' },
    unit: 'count',
    better: 'up',
    read: (period) => countReservations(db(), period),
  },
];

/** The objective's measure (`.pono/objective.yaml`): a reservation is this site's sign-up. */
export const signupRate: Figure = perVisit({
  key: 'signup_rate',
  name: { fr: 'Inscriptions pour 100 visites', en: 'Sign-ups per 100 visits' },
  better: 'up',
  count: (period) => countReservations(db(), period),
});
