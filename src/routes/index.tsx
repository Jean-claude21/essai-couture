import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/platform/seo.ts';
import { Home } from '@/features/home/Home.tsx';
import { homeTexts } from '@/features/home/texts.ts';

export const Route = createFileRoute('/')({
  head: ({ match }) => {
    const texts = homeTexts[match.context.lang];
    return pageHead({ title: texts.pageTitle, description: texts.pageDescription }, '/');
  },
  component: Home,
});
