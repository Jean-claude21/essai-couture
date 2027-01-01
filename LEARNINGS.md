# Lessons

One entry per lesson worth keeping, newest last: « ## date · spec », then what happened and what to do next time.

## 2026-12-31 · 001

A prototype form can demonstrate a conversion step without collecting data: keep its state only in the component, validate before advancing, and repeat plainly at entry and confirmation that nothing was sent or saved. Use separate button labels when a page has multiple identical actions so browser journeys can target the intended control.

## 2026-12-31 · 001 follow-up

When a verifier cannot see a responsive flow or supplied style, make separate journeys with explicit viewport labels and meaningful capture names. Browser captures can show appearance and behavior, but shared design-system ownership must be checked in source.

## 2026-12-31 · 001 follow-up

A visible price can look unsupported in a screenshot even when it was explicitly supplied in the spec. Check the source request before changing it, document its provenance, and use journeys for visible evidence while verifying architecture in source.

## 2026-12-31 · 002

Responsive checks need distinct phone and desktop journeys that capture the navigation and the action in context, not only the first viewport. Before adding sections or claims, trace every visible detail to the brief or spec; when several content pages are unsupported by the supplied facts, link to clear sections on one page instead.

## 2026-12-31 · 003

When a reservation should persist but its notification recipient is missing, keep persistence independent from email: validate on the server, show the exact address for review, save only after explicit confirmation, and say the place is reserved only after the database confirms it. Never turn a missing email integration into a fake “sent” message.

## 2026-12-31 · 004

A contact request can be honestly acknowledged without email: validate on both sides, store the message in a private project database table, and say it was received only after the write succeeds. Keep the no-email limitation explicit near the form and make empty-message and invalid-address errors independently visible and actionable.

## 2026-12-31 · 004 follow-up

Do not use an arbitrary minimum form-completion time to block valid contact messages: fast visitors can then be told to retry even when the database succeeds. Keep the honeypot and server-side field validation, and confirm receipt only after storage succeeds.

## 2026-12-31 · 004 follow-up

A journey file alone does not prove a form is reachable: request the exact route on the branch preview, confirm its labeled fields render before input, and keep separate captures for validation and successful receipt on phone and desktop. When browser tooling is unavailable, leave the visual-check task open rather than claiming it passed.

## 2026-12-31 · 004 follow-up

A 200 response can still serve a stale route tree: inspect the HTML and loaded route modules, then compare with a fresh server on a separate port before changing a working form. Keep the person's preview running; report that it needs a restart when its already-loaded router cannot see a route present in the current source.

## 2026-12-31 · 004 browser-error follow-up

A browser-only error can live in the module graph even when server-rendered HTML and unit tests pass. Trace browser console failures to static imports from visible components; Node database drivers belong behind server-function handlers, not in client-reachable modules. Recheck the rendered journey after changing the import boundary. Confirm the emitted browser chunk contains neither the driver nor Node globals.

## 2026-12-31 · 004 validation-review follow-up

A validation journey can time out because its supposedly invalid test value is actually valid; verify test inputs against the same field rules before changing application behavior. Keep the separate phone journey for every visible error state required on a phone.

## 2027-01-01 · 005

When a person approves real content, look for every existing text it contradicts, not only the placeholder they named: a new « no payment will be requested » notice made « pay later » false in three places (hero, details, confirmation). Put notices meant for every page in the shared root layout, and add a content test that fails if placeholder phrases come back.

## 2027-01-01 · 006

Legal facts come in two layers: what the person gives (publisher, host, retention) and what only the code can tell (cookie name and max-age, whether visits are measured, where errors go, which forms exist). Read the second in the source, not in the starter's defaults, and test both pages in both languages against the project's own `site.ts`. When a required-by-starter fact such as an address is missing, show the page without it rather than inventing it, and list it in the spec as still to ask.

## 2027-01-01 · 007

A language review must read the rendered pages, not only the `texts.ts` files: every key had both languages, yet a single-language fact in `site.ts` (a city name) showed in French on the English privacy page. Render each page with `Cookie: lang=en` from a built server on a spare port (the preview's Vite lock forbids a second dev server) and search for French letters and words. Guard it with a content test that compares keys, refuses empty values, checks that figures and addresses in English exist in French, and asks every shown fact of `site.ts` in both languages. Sample addresses in placeholders are translated, not facts: exclude them. Never `pkill -f` a pattern that your own shell command contains.

## 2027-01-01 · 007 journeys follow-up

A journey over 15 steps is not played at all, so its criterion shows on no capture: count the steps (a fill with its `with` is one) before committing, and split a long form journey into errors and confirmation. A capture comes after a click or a `shot`, not after a `see`: put a `shot` right after each state the verifier must read (error, review, confirmation), and `see` the lower sections of a long page so its bottom is proven too.

## 2027-01-01 · 007 verifier follow-up

A phone capture shows the viewport, not the whole page: a message put at the bottom of a form (contact confirmation) stays below the fold and the verifier never sees it. Show a form's confirmation next to its button and scroll it into view, so the capture holds the confirmation, the e-mail sentence and its link together. When a criterion compares languages, a journey opened in English can click « FR » and capture the French states as well, so both versions sit on screen.

## 2027-01-01 · 008

A root `head()` in TanStack Start runs before child matches settle: on a 404 the root is the only match, and on a child that throws `notFound()` in `beforeLoad` the root carries the error and the child is still `pending`; `status === 'notFound'` is never seen. Detect a missing page with `matches.length < 2 || matches.some(m => m.error …)`, then read the served HTML with curl on a built server (spare port) for each page, the 404 and a refused child route. `hreflang` needs one address per language: with a cookie-based language, a query parameter read before the cookie gives it without changing routes, and the request's own origin gives the absolute address without a domain name in the code.

## 2027-01-01 · 008 security follow-up

Never build an absolute address from the request (`Host`, `X-Forwarded-Host`, `location.pathname`): a forged header or a path like `//other.site/contact` ends up in the page's links. Take the origin from the host's build settings (Netlify sets `URL` at build time) through Vite `define`, and let each route pass its own fixed path. Check it with curl on a built server and forged `Host` / `X-Forwarded-Host` headers, with `--path-as-is`. A route that gives its own `links` in `head()` removes the need for the root to guess which page is missing.

## 2027-01-01 · 008 journeys follow-up

Pono's journey player and look tool take a path only: `goto: /contact?lang=en` is played as the path `/contact%3Flang=en`, so every step fell on the French 404 while the site answered correctly. Before changing the code, request that exact encoded path with curl and replay the journey in a real browser. In a journey, open the plain path and reach the other language with the site's own « EN » / « FR » button (it keeps the choice for the next `goto`). A missing sitemap is shown on screen with `goto: /sitemap.xml` on the 404, in both languages.

## 2027-01-01 · 008 re-check

When the person answers a question a criterion was waiting on, rewrite that criterion with their words so it can be checked on screen; keeping the original wording "verbatim" leaves a criterion no verifier can pass. Re-check without touching the site: tests, typecheck, build, then curl each page in both languages on a built server (spare port) for title, description, `hreflang`, `robots` and `X-Robots-Tag`.

## 2027-01-01 · 010

Real-database tests skip without `TEST_DATABASE_URL`: run them with `TEST_DATABASE_URL="$DATABASE_URL"` (each test gets its own schema, then drops it) and check the count of tests, so a skip is not mistaken for a pass. To prove the figures as Pono reads them, mock `db()` with `vi.mock('@/platform/db.ts')` onto the test database and call `answerFigures` with the project's own `src/figures.ts`: keys, totals, period limits and "totals only" are checked in one place. Check `/api/arrival` on a built server with curl: it answers 204 to everyone, so read `visit_hours` to see what was really counted, then remove the test hour.

## 2027-01-01 · 012

For a conversion goal, first count the gestures between the main button and a saved record in the code: an intermediate button that reveals a field asks nothing and is the cheapest step to remove, without touching texts or counting. Pono's look tool refuses `/#anchor`; a full-page capture of `/` already shows the bottom section. A server render test (`renderToString(createElement(Home))`) proves what a visitor sees first without a browser.

## 2027-01-01 · 014

For a second conversion trial, keep counting gestures from where the first one stopped: a review screen that only repeats what was typed is a drop-off point (visitors think they are done). Reuse an existing button label for the merged step, so no new wording and no new promise enter the page, and list the counting files in the spec to prove with `git diff --stat` that none was touched.

## 2027-01-01 · 016

To withdraw a spec, find its commits with `git log`, then restore only its code files with `git checkout <commit>~1 -- <files>` (not `git revert`, which would also remove its spec, decision and lesson). Prove the result with `git diff <commit before> -- src tests`: only the new test should differ. Check `--stat` for migrations first: none means the database stays as it is.
