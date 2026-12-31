import { createFileRoute } from '@tanstack/react-router';
import { Home } from '@/features/home/Home.tsx';
import { homeTexts } from '@/features/home/texts.ts';

export const Route = createFileRoute('/')({
  head: ({ match }) => {
    const lang = match.context.lang;
    return {
      meta: [
        { title: homeTexts[lang].pageTitle },
        { name: 'description', content: homeTexts[lang].pageDescription },
      ],
    };
  },
  component: Home,
});
