import type { Figure } from '@/platform/figures.ts';
import { problems } from '@/features/feedback/figures.ts';
import { reservationFigures, signupRate } from '@/features/reservation/figures.ts';
import { visits } from '@/features/visits/figures.ts';

/** What this application counts, in the order the person reads it. One entry is enough to show it in Pono. */
export const figures: readonly Figure[] = [...reservationFigures, visits, signupRate, problems];
