import { useState, type FormEvent } from 'react';
import { useT } from '@/platform/i18n.ts';
import { homeTexts } from './texts.ts';

type Step = 'offer' | 'reservation' | 'confirmation';

export function Home() {
  const t = useT(homeTexts);
  const [step, setStep] = useState<Step>('offer');
  const [email, setEmail] = useState('');
  const [error, setError] = useState(false);

  function continueReservation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(true);
      return;
    }
    setError(false);
    setEmail('');
    setStep('confirmation');
  }

  function restart() {
    setEmail('');
    setError(false);
    setStep('offer');
  }

  return (
    <div className="home">
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="sample-label">{t('sampleLabel')}</p>
          <h1 id="home-title">{t('heroTitle')}</h1>
          <p className="hero-intro">{t('heroCopy')}</p>
          <div className="price-line">
            <div>
              <span className="price-caption">{t('priceLabel')}</span>
              <strong className="price">{t('price')}</strong>
              <span className="payment-note">{t('paymentNote')}</span>
            </div>
            <a className="button button-primary" href="#inscription">
              {t('reserveButton')}
            </a>
          </div>
        </div>
        <div className="pattern-art" role="img" aria-label={t('artworkLabel')}>
          <span className="pattern-note">{t('artworkNote')}</span>
          <svg viewBox="0 0 520 480" aria-hidden="true" focusable="false">
            <path d="M34 89 168 35l42 79 92-26 76 71-32 57 81 88-89 134-84-43-73 50-94-88 28-82-78-77z" />
            <path d="m168 35 48 111 119 13-33 57 123 88m-215-190 18 155-71 49 94 68m-94-68 161-15 80 149m-161-134 41-107" />
            <path d="M34 89h134m42 25 92-26m-98 263-94-88m213-9 81 88" />
            <circle cx="168" cy="35" r="5" />
            <circle cx="210" cy="114" r="5" />
            <circle cx="370" cy="159" r="5" />
            <circle cx="258" cy="304" r="5" />
            <circle cx="334" cy="438" r="5" />
          </svg>
        </div>
      </section>

      <section className="offer-section" id="course" aria-labelledby="offer-title">
        <div className="offer-heading">
          <h2 id="offer-title">{t('offerHeading')}</h2>
          <p>{t('offerCopy')}</p>
        </div>
        <div className="offer-details">
          <h3>{t('detailTitle')}</h3>
          <ul>
            <li>{t('detailOnline')}</li>
            <li>{t('detailBeginner')}</li>
            <li>{t('detailPrice')}</li>
          </ul>
          <p className="pending-note">{t('detailsPending')}</p>
        </div>
      </section>

      <section className="reservation-section" id="inscription" aria-labelledby="reservation-title">
        {step === 'offer' ? (
          <div className="reservation-intro">
            <p className="section-marker">{t('sampleLabel')}</p>
            <h2 id="reservation-title">{t('signupHeading')}</h2>
            <p>{t('signupCopy')}</p>
          </div>
        ) : null}
        {step === 'offer' ? (
          <button className="button button-primary reservation-start" type="button" onClick={() => setStep('reservation')}>
            {t('startSignupButton')}
          </button>
        ) : null}
        {step === 'reservation' ? (
          <form className="reservation-form" onSubmit={continueReservation} noValidate>
            <div className="form-heading">
              <p className="section-marker">{t('sampleLabel')}</p>
              <h2 id="reservation-title">{t('signupHeading')}</h2>
            </div>
            <label htmlFor="reservation-email">{t('emailLabel')}</label>
            <input
              id="reservation-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder={t('emailPlaceholder')}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError(false);
              }}
              aria-invalid={error}
              aria-describedby={error ? 'email-error data-notice' : 'data-notice'}
              required
            />
            {error ? <p className="form-error" id="email-error" role="alert">{t('emailError')}</p> : null}
            <button className="button button-primary" type="submit">{t('signupButton')}</button>
            <p className="data-notice" id="data-notice">{t('sampleDataNotice')}</p>
          </form>
        ) : null}
        {step === 'confirmation' ? (
          <div className="confirmation" role="status" aria-live="polite">
            <p className="section-marker">{t('sampleLabel')}</p>
            <h2 id="reservation-title">{t('confirmationTitle')}</h2>
            <p>{t('confirmationCopy')}</p>
            <p className="confirmation-price">{t('confirmationPrice')}</p>
            <button className="button button-secondary" type="button" onClick={restart}>{t('restartButton')}</button>
          </div>
        ) : null}
      </section>
      <p className="prototype-footer">{t('footerNote')}</p>
    </div>
  );
}
