import { useLang, useT } from '@/platform/i18n.ts';
import { site } from '@/site.ts';
import { availableLegalPages, updatedOn, type Audience, type LegalPage as Page } from './domain.ts';
import { legalSections, legalTexts } from './texts.ts';

export function LegalPage({ page, audience }: { page: Page; audience: Audience | null }) {
  const lang = useLang();
  const t = useT(legalTexts);
  const available = availableLegalPages(site);
  const date = site.legalUpdated ? updatedOn(site.legalUpdated, lang) : '';
  return (
    <article className="prose legal">
      <h1>{t(page)}</h1>
      {site.legalUpdated ? <p className="muted">{t('updated', { date })}</p> : null}
      {legalSections(page, site, lang, audience).map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          {section.lines.filter(Boolean).map((line) => (
            <p key={line}>{line}</p>
          ))}
        </section>
      ))}
      {page === 'notice' && available.includes('privacy') ? (
        <p>
          <a href="/legal/privacy">{t('seePrivacy')}</a>
        </p>
      ) : null}
    </article>
  );
}
