import { defineTexts } from './i18n.ts';

/** The texts every page shares: header and footer. */
export const shellTexts = defineTexts({
  fr: {
    home: 'Accueil',
    trialNotice: 'Site d’essai : ce cours n’est pas en vente et aucune somme ne sera demandée.',
    course: 'Le cours',
    signup: 'Inscription',
    contact: 'Contact',
    mainNavigation: 'Navigation principale',
    language: 'Langue',
    legal: 'Informations légales',
    notFound: 'Cette page n’existe pas.',
    notFoundTitle: 'Page introuvable — Essai couture',
    backHome: 'Revenir à l’accueil',
  },
  en: {
    home: 'Home',
    trialNotice: 'Trial site: this course is not for sale and no payment will be requested.',
    course: 'The course',
    signup: 'Sign up',
    contact: 'Contact',
    mainNavigation: 'Main navigation',
    language: 'Language',
    legal: 'Legal information',
    notFound: 'This page does not exist.',
    notFoundTitle: 'Page not found — Essai couture',
    backHome: 'Back to the home page',
  },
});
