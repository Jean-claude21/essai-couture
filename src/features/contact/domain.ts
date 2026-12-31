export interface ContactMessage {
  email: string;
  message: string;
}

export type ContactProblem = 'email' | 'message' | 'spam';

export function checkContact(
  input: unknown,
): { ok: true; value: ContactMessage } | { ok: false; problem: ContactProblem } {
  if (typeof input !== 'object' || input === null) return { ok: false, problem: 'email' };
  const data = input as Record<string, unknown>;
  if (typeof data.website === 'string' && data.website.trim())
    return { ok: false, problem: 'spam' };
  if (typeof data.startedAt !== 'number' || !Number.isFinite(data.startedAt) || Date.now() - data.startedAt < 1500 || data.startedAt > Date.now() + 1000)
    return { ok: false, problem: 'spam' };
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';

  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return { ok: false, problem: 'email' };
  if (!message || message.length > 5000) return { ok: false, problem: 'message' };

  return { ok: true, value: { email, message } };
}
