import { createServerFn } from '@tanstack/react-start';
import { db } from '@/platform/db.ts';
import { checkContact } from './domain.ts';

export type ContactAnswer =
  | { ok: true }
  | { ok: false; problem: 'email' | 'message' | 'unavailable' | 'spam' };

export const saveContact = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<ContactAnswer> => {
    const checked = checkContact(data);
    if (!checked.ok) return { ok: false, problem: checked.problem };

    try {
      await db().query('insert into contact_messages (email, message) values ($1, $2)', [
        checked.value.email,
        checked.value.message,
      ]);
      return { ok: true };
    } catch {
      return { ok: false, problem: 'unavailable' };
    }
  });
