import { createServerFn } from '@tanstack/react-start';
import { checkContact } from './domain.ts';

export type ContactAnswer =
  | { ok: true }
  | { ok: false; problem: 'email' | 'message' | 'unavailable' | 'spam' };

export async function saveContactMessage(
  input: unknown,
  persist: (email: string, message: string) => Promise<unknown>,
): Promise<ContactAnswer> {
  const checked = checkContact(input);
  if (!checked.ok) return { ok: false, problem: checked.problem };

  try {
    await persist(checked.value.email, checked.value.message);
    return { ok: true };
  } catch {
    return { ok: false, problem: 'unavailable' };
  }
}

export const saveContact = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<ContactAnswer> => {
    const { db } = await import('@/platform/db.ts');
    return saveContactMessage(data, (email, message) =>
      db().query('insert into contact_messages (email, message) values ($1, $2)', [email, message]),
    );
  });
