import { defineTexts } from './i18n.ts';

/** The texts every page shares: header and footer. */
export const shellTexts = defineTexts({
  fr: {
    home: 'Accueil',
    course: 'Le cours',
    signup: 'Inscription',
    contact: 'Contact',
    mainNavigation: 'Navigation principale',
    language: 'Langue',
    legal: 'Informations légales',
    notFound: 'Cette page n’existe pas.',
    backHome: 'Revenir à l’accueil',
  },
  en: {
    home: 'Home',
    course: 'The course',
    signup: 'Sign up',
    contact: 'Contact',
    mainNavigation: 'Main navigation',
    language: 'Language',
    legal: 'Legal information',
    notFound: 'This page does not exist.',
    backHome: 'Back to the home page',
  },
});
