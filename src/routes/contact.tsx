import { createFileRoute } from '@tanstack/react-router';
import { ContactForm } from '@/features/contact/ContactForm.tsx';
import { contactTexts } from '@/features/contact/texts.ts';

export const Route = createFileRoute('/contact')({
  head: ({ match }) => {
    const lang = match.context.lang;
    return {
      meta: [
        { title: contactTexts[lang].pageTitle },
        { name: 'description', content: contactTexts[lang].pageDescription },
      ],
    };
  },
  component: ContactForm,
});
