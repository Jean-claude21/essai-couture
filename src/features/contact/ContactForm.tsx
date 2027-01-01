import { useState, type FormEvent } from 'react';
import { useT } from '@/platform/i18n.ts';
import { checkContact } from './domain.ts';
import { saveContact } from './server.ts';
import { contactTexts } from './texts.ts';

export function ContactForm() {
  const t = useT(contactTexts);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [problem, setProblem] = useState<'email' | 'message' | 'unavailable' | 'spam' | null>(null);
  const [saving, setSaving] = useState(false);
  const [received, setReceived] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const checked = checkContact({ email, message, website: formData.get('website') });
    if (!checked.ok) {
      setProblem(checked.problem);
      return;
    }

    if (formData.get('website')) {
      setProblem('spam');
      return;
    }
    setProblem(null);
    setSaving(true);
    try {
      const answer = await saveContact({ data: { ...checked.value, website: formData.get('website') } });
      if (!answer.ok) {
        setProblem(answer.problem);
        return;
      }
      setEmail('');
      setMessage('');
      setReceived(true);
    } catch {
      setProblem('unavailable');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="contact-page" aria-labelledby="contact-title">
      <div className="contact-heading">
        <h1 id="contact-title">{t('title')}</h1>
        <p>{t('introduction')}</p>
      </div>
      <form className="contact-form" onSubmit={submit} noValidate>
        <label className="contact-trap-label">
          {t('websiteTrap')}
          <input className="contact-trap" name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <div className="contact-field">
          <label htmlFor="contact-email">{t('email')}</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder={t('emailPlaceholder')}
            maxLength={254}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setProblem(null);
              setReceived(false);
            }}
            aria-invalid={problem === 'email'}
            aria-describedby={problem === 'email' ? 'contact-email-error' : undefined}
            required
          />
          {problem === 'email' ? <p className="contact-error" id="contact-email-error" role="alert">{t('emailError')}</p> : null}
        </div>
        <div className="contact-field">
          <label htmlFor="contact-message">{t('message')}</label>
          <textarea
            id="contact-message"
            name="message"
            rows={7}
            maxLength={5000}
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              setProblem(null);
              setReceived(false);
            }}
            aria-invalid={problem === 'message'}
            aria-describedby={problem === 'message' ? 'contact-message-error' : undefined}
            required
          />
          {problem === 'message' ? <p className="contact-error" id="contact-message-error" role="alert">{t('messageError')}</p> : null}
        </div>
        {problem === 'unavailable' || problem === 'spam' ? <p className="contact-error" role="alert">{t(problem)}</p> : null}
        {received ? (
          <p className="contact-success" role="status" aria-live="polite" ref={(node) => node?.scrollIntoView({ block: 'center' })}>
            {t('received')}
          </p>
        ) : null}
        <button className="button button-primary contact-submit" type="submit" disabled={saving}>
          {saving ? t('saving') : t('send')}
        </button>
        <p className="contact-data-use">
          {t('dataUse')} <a href="/legal/privacy">{t('privacyLink')}</a>
        </p>
      </form>
    </section>
  );
}
