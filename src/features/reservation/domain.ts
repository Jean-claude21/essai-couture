export type ReservationValidation =
  | { valid: true; email: string }
  | { valid: false; reason: 'required' | 'invalid' };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateReservationEmail(value: unknown): ReservationValidation {
  if (typeof value !== 'string') return { valid: false, reason: 'required' };
  const email = value.trim();
  if (!email) return { valid: false, reason: 'required' };
  if (email.length > 254 || !EMAIL.test(email)) return { valid: false, reason: 'invalid' };
  return { valid: true, email };
}
