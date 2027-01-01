import { createFileRoute, notFound } from '@tanstack/react-router';
import { availableLegalPages, isLegalPage } from '@/features/legal/domain.ts';
import { getAudience } from '@/features/legal/audience.ts';
import { LegalPage } from '@/features/legal/LegalPage.tsx';
import { legalTexts } from '@/features/legal/texts.ts';
import { format } from '@/platform/i18n.ts';
import { pageHead } from '@/platform/seo.ts';
import { site } from '@/site.ts';

export const Route = createFileRoute('/legal/$page')({
  beforeLoad: ({ params }) => {
    // A page without its facts does not exist yet.
    if (!isLegalPage(params.page) || !availableLegalPages(site).includes(params.page))
      throw notFound();
  },
  head: ({ match, params }) => {
    const texts = legalTexts[match.context.lang];
    if (!isLegalPage(params.page) || !availableLegalPages(site).includes(params.page)) return {};
    // The path comes from the fixed list of legal pages, not from the address typed.
    return pageHead(
      {
        title: texts[`${params.page}Title`],
        description: format(texts[`${params.page}Description`], { name: site.publisher.name }),
      },
      `/legal/${params.page}`,
    );
  },
  loader: () => getAudience(),
  component: () => {
    const { page } = Route.useParams();
    return isLegalPage(page) ? <LegalPage page={page} audience={Route.useLoaderData()} /> : null;
  },
});
