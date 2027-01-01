import { createFileRoute, notFound } from '@tanstack/react-router';
import { availableLegalPages, isLegalPage } from '@/features/legal/domain.ts';
import { getAudience } from '@/features/legal/audience.ts';
import { LegalPage } from '@/features/legal/LegalPage.tsx';
import { legalTexts } from '@/features/legal/texts.ts';
import { site } from '@/site.ts';

export const Route = createFileRoute('/legal/$page')({
  beforeLoad: ({ params }) => {
    // A page without its facts does not exist yet.
    if (!isLegalPage(params.page) || !availableLegalPages(site).includes(params.page))
      throw notFound();
  },
  head: ({ match, params }) => {
    const texts = legalTexts[match.context.lang];
    return {
      meta: [{ title: isLegalPage(params.page) ? `${texts[params.page]} — ${site.name}` : site.name }],
    };
  },
  loader: () => getAudience(),
  component: () => {
    const { page } = Route.useParams();
    return isLegalPage(page) ? <LegalPage page={page} audience={Route.useLoaderData()} /> : null;
  },
});
