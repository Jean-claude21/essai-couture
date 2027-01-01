import type { ReactNode } from 'react';
import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/dm-serif-display/400.css';
import css from '@/design/site.css?url';
import { Feedback } from '@/features/feedback/Feedback.tsx';
import { LegalLinks } from '@/features/legal/LegalLinks.tsx';
import { chooseLang, LangContext, LANGS, useLang, useT, type Lang } from '@/platform/i18n.ts';
import { getLang } from '@/platform/lang.ts';
import { ROBOTS } from '@/platform/seo.ts';
import { shellTexts } from '@/platform/texts.ts';
import { site } from '@/site.ts';

export const Route = createRootRoute({
  beforeLoad: async () => ({ lang: await getLang() }),
  // Each page gives its own title, description and language links from its fixed path (D-022); a
  // missing page gives none, only its own title. Like every page, the 404 is not indexed (D-019).
  head: ({ match, matches }) => {
    // A missing page: no route under the root, or one that refused its address (LEARNINGS 008).
    const missing = matches.length < 2 || matches.some((m) => m.error || m.status === 'notFound');
    const t = shellTexts[match.context.lang];
    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        ...(missing
          ? [{ title: t.notFoundTitle }, { name: 'description', content: t.notFound }]
          : [{ title: site.name }]),
        { name: 'robots', content: ROBOTS },
      ],
      links: [{ rel: 'stylesheet', href: css }],
    };
  },
  component: () => (
    <Document>
      <Outlet />
    </Document>
  ),
  notFoundComponent: NotFound,
});

function Document({ children }: Readonly<{ children: ReactNode }>) {
  const { lang } = Route.useRouteContext();
  return (
    <LangContext.Provider value={lang}>
      <html lang={lang}>
        <head>
          <HeadContent />
        </head>
        <body>
          <TrialNotice />
          <Header />
          <main className="page">{children}</main>
          <Footer />
          <Scripts />
        </body>
      </html>
    </LangContext.Provider>
  );
}

function TrialNotice() {
  const t = useT(shellTexts);
  return (
    <p className="trial-notice" role="note">
      {t('trialNotice')}
    </p>
  );
}

function Header() {
  const lang = useLang();
  const t = useT(shellTexts);
  return (
    <header className="top">
      <a className="logo" href="/" aria-label={t('home')}>
        {site.name}
      </a>
      <nav className="main-nav" aria-label={t('mainNavigation')}>
        <a href="/#course">{t('course')}</a>
        <a href="/#inscription">{t('signup')}</a>
        <a href="/contact">{t('contact')}</a>
      </nav>
      <div className="langs" role="group" aria-label={t('language')}>
        {LANGS.map((value: Lang) => (
          <button
            key={value}
            type="button"
            aria-pressed={value === lang}
            onClick={() => chooseLang(value)}
          >
            {value.toUpperCase()}
          </button>
        ))}
      </div>
    </header>
  );
}

function Footer() {
  const t = useT(shellTexts);
  return (
    <footer className="foot">
      <nav aria-label={t('legal')}>
        <LegalLinks />
      </nav>
      <Feedback />
      <span>© {site.name}</span>
    </footer>
  );
}

function NotFound() {
  const t = useT(shellTexts);
  return (
    <div className="prose">
      <h1>{t('notFound')}</h1>
      <p>
        <a href="/">{t('backHome')}</a>
      </p>
    </div>
  );
}
