import { Client as NeonClient, Pool as NeonPool } from '@neondatabase/serverless';
import pg from 'pg';

export const overWebSocket = (url: string) => new URL(url).hostname.endsWith('.neon.tech');

function newPool(url: string): pg.Pool {
  const options = { connectionString: url, max: 5, idleTimeoutMillis: 10_000 };
  return overWebSocket(url) ? (new NeonPool(options) as unknown as pg.Pool) : new pg.Pool(options);
}

async function runOnce(url: string, sql: string): Promise<void> {
  const client = overWebSocket(url)
    ? (new NeonClient({ connectionString: url }) as unknown as pg.Client)
    : new pg.Client({ connectionString: url });
  await client.connect();
  try {
    await client.query(sql);
  } finally {
    await client.end();
  }
}

export interface Queryable {
  query<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<T[]>;
}

export interface Db extends Queryable {
  transaction<T>(work: (tx: Queryable) => Promise<T>): Promise<T>;
  end(): Promise<void>;
}

const bundled = import.meta.glob('/migrations/*.sql', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export function migrationsOf(files: Record<string, string>): { name: string; sql: string }[] {
  return Object.entries(files)
    .map(([path, sql]) => ({ name: path.split('/').pop()!, sql }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

type Client = pg.PoolClient;

async function inTransaction<T>(
  pool: pg.Pool,
  schema: string | undefined,
  work: (client: Client) => Promise<T>,
): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query('begin');
    if (schema) await client.query(`set local search_path to ${schema}`);
    const result = await work(client);
    await client.query('commit');
    return result;
  } catch (error) {
    await client.query('rollback');
    throw error;
  } finally {
    client.release();
  }
}

async function migrate(client: Client, migrations: { name: string; sql: string }[]) {
  await client.query('select pg_advisory_xact_lock(724113)');
  await client.query(
    'create table if not exists app_migrations (name text primary key, applied_at timestamptz not null default now())',
  );
  const done = new Set(
    (await client.query<{ name: string }>('select name from app_migrations')).rows.map(
      (row) => row.name,
    ),
  );
  for (const migration of migrations) {
    if (done.has(migration.name)) continue;
    await client.query(migration.sql);
    await client.query('insert into app_migrations (name) values ($1)', [migration.name]);
  }
}

export function openDb(url: string, files: Record<string, string> = bundled, schema?: string): Db {
  const pool = newPool(url);
  let ready: Promise<void> | null = null;
  const prepared = () => {
    ready ??= inTransaction(pool, schema, (client) => migrate(client, migrationsOf(files))).catch(
      (error: unknown) => {
        ready = null;
        throw error;
      },
    );
    return ready;
  };
  return {
    async query<T>(sql: string, params: unknown[] = []) {
      await prepared();
      if (!schema) return (await pool.query(sql, params)).rows as T[];
      return inTransaction(
        pool,
        schema,
        async (client) => (await client.query(sql, params)).rows as T[],
      );
    },
    async transaction<T>(work: (tx: Queryable) => Promise<T>) {
      await prepared();
      return inTransaction(pool, schema, (client) =>
        work({
          query: async <R>(sql: string, params: unknown[] = []) =>
            (await client.query(sql, params)).rows as R[],
        }),
      );
    },
    end: () => pool.end(),
  };
}

let shared: Db | null = null;

export function db(): Db {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set');
  shared ??= openDb(url);
  return shared;
}

export async function testDb(): Promise<(Db & { drop(): Promise<void> }) | null> {
  const url = process.env.TEST_DATABASE_URL;
  if (!url) return null;
  const schema = `t_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  await runOnce(url, `create schema ${schema}`);
  const opened = openDb(url, bundled, schema);
  return {
    ...opened,
    async drop() {
      await opened.end();
      await runOnce(url, `drop schema ${schema} cascade`);
    },
  };
}
