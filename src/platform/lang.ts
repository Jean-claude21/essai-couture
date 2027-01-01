import { createServerFn } from '@tanstack/react-start';
import { getRequestHeader, getRequestUrl } from '@tanstack/react-start/server';
import { pickLang } from './i18n.ts';

/** Read on the server, so the first page already comes in the right language. */
export const getLang = createServerFn({ method: 'GET' }).handler(async () =>
  pickLang(
    getRequestHeader('cookie'),
    getRequestHeader('accept-language'),
    getRequestUrl().searchParams.get('lang'),
  ),
);

/**
 * The address the site is reached at (the host's own free address once online): the language links
 * for search engines are built from it, so no domain name is written in the code (D-020).
 */
export const getOrigin = createServerFn({ method: 'GET' }).handler(
  async () => getRequestUrl({ xForwardedHost: true }).origin,
);
