import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/platform/seo.ts';
import { ContactForm } from '@/features/contact/ContactForm.tsx';
import { contactTexts } from '@/features/contact/texts.ts';

export const Route = createFileRoute('/contact')({
  head: ({ match }) => {
    const texts = contactTexts[match.context.lang];
    return pageHead({ title: texts.pageTitle, description: texts.pageDescription }, '/contact');
  },
  component: ContactForm,
});
