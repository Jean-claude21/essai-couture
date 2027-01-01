import type { Figure } from '@/platform/figures.ts';
import { reservationFigures } from '@/features/reservation/figures.ts';

/** What this application counts, in the order the person reads it. One entry is enough to show it in Pono. */
export const figures: readonly Figure[] = [...reservationFigures];
