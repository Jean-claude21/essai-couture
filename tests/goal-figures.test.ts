import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { testDb } from '../src/platform/db.ts';

// Spec 010: the three figures the goal follows, read through the address Pono asks, on a real Postgres.
const opened = vi.hoisted(() => ({ db: null as unknown }));
vi.mock('@/platform/db.ts', async (original) => ({
  ...(await original<typeof import('../src/platform/db.ts')>()),
  db: () => opened.db,
}));

const { figures } = await import('../src/figures.ts');
const { answerFigures } = await import('../src/platform/figures.ts');
const { addVisit } = await import('../src/features/visits/store.ts');
const { keepFeedback } = await import('../src/features/feedback/store.ts');

const at = (day: string) => new Date(`${day}Z`);
// Before: 8 to 15 December; now: 15 to 22 December (22 not included).
const ask = () =>
  new Request(
    'https://site.test/api/figures?from=2026-12-08T00:00:00Z&middle=2026-12-15T00:00:00Z&to=2026-12-22T00:00:00Z',
    { headers: { authorization: 'Bearer pass' } },
  );

describe('the goal’s figures, in the project’s list', () => {
  it('keeps the keys the objective and the READMEs write', () => {
    const keys = figures.map((f) => f.key);
    for (const key of ['visits', 'signup_rate', 'problems']) expect(keys).toContain(key);
    const named = Object.fromEntries(figures.map((f) => [f.key, [f.name.fr, f.unit, f.better]]));
    expect(named.visits).toEqual(['Visites', 'count', 'up']);
    expect(named.signup_rate).toEqual(['Inscriptions pour 100 visites', 'share', 'up']);
    expect(named.problems).toEqual(['Problèmes signalés', 'count', 'down']);
  });
});

describe.skipIf(!process.env.TEST_DATABASE_URL)('the goal’s figures, on a real Postgres', () => {
  let db: Awaited<ReturnType<typeof testDb>>;
  beforeAll(async () => {
    db = await testDb();
    opened.db = db;
  });
  afterAll(async () => {
    await db?.drop();
  });

  it('tells only totals: visits, sign-ups per 100 visits, problems reported', async () => {
    // Before the period: nothing counted yet, so no visit figure and no rate.
    let told = (await (await answerFigures(ask(), figures, 'pass')).json()) as {
      figures: Record<string, unknown>[];
    };
    const of = (key: string) => told.figures.find((f) => f.key === key)!;
    expect([of('visits').now, of('signup_rate').now, of('problems').now]).toEqual([null, null, 0]);

    // 4 visits in the period (one on its first instant), 1 before, 1 on its last instant (not included).
    for (const day of ['2026-12-15T00:00:00', '2026-12-16T10:05:00', '2026-12-16T10:40:00', '2026-12-21T23:59:59'])
      await addVisit(db!, at(day));
    await addVisit(db!, at('2026-12-10T09:00:00'));
    await addVisit(db!, at('2026-12-22T00:00:00'));
    // 2 reservations in the period, 1 on its last instant.
    await db!.query(
      `insert into reservations (email, created_at) values
        ('ana-010@example.test', '2026-12-16T11:00:00Z'), ('leo-010@example.test', '2026-12-20T08:00:00Z'),
        ('mia-010@example.test', '2026-12-22T00:00:00Z')`,
    );
    // Feedback: 2 problems in the period, an idea, and a problem before.
    const said = (kind: 'problem' | 'idea') => ({ kind, words: 'La vidéo s’arrête', page: '/' });
    await keepFeedback(db!, said('problem'));
    await keepFeedback(db!, said('problem'));
    await keepFeedback(db!, said('idea'));
    await keepFeedback(db!, said('problem'));
    await db!.query("update feedback set created_at = '2026-12-17T12:00:00Z'");
    await db!.query(
      "update feedback set created_at = '2026-12-09T12:00:00Z' where id = (select max(id) from feedback)",
    );

    const answer = await answerFigures(ask(), figures, 'pass');
    const raw = await answer.text();
    told = JSON.parse(raw);
    expect(of('visits')).toMatchObject({ now: 4, before: 1 });
    expect(of('signup_rate')).toMatchObject({ unit: 'share', now: 0.5, before: 0 });
    expect(of('problems')).toMatchObject({ now: 2, before: 1 });

    // Totals only: no address, no words, no row.
    expect(raw).not.toMatch(/@|example|vidéo|words|email|rows?"/i);
    for (const figure of told.figures) {
      expect(Object.keys(figure).sort()).toEqual(['before', 'better', 'key', 'name', 'now', 'unit']);
      for (const value of [figure.now, figure.before]) expect(value === null || typeof value === 'number').toBe(true);
    }
  });
});
