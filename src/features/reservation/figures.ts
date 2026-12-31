import type { Figure } from '@/platform/figures.ts';
import { db } from '@/platform/db.ts';

export const reservationFigures: readonly Figure[] = [
  {
    key: 'reservations',
    name: { fr: 'Réservations', en: 'Reservations' },
    unit: 'count',
    better: 'up',
    read: async ({ from, to }) => {
      const rows = await db().query<{ count: number }>(
        'select count(*)::int as count from reservations where created_at >= $1 and created_at < $2',
        [from, to],
      );
      return rows[0]?.count ?? null;
    },
  },
];
