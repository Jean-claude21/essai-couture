/**
 * Facts about the site, given by the person. A legal page appears only when its facts are here:
 * never invent them, never write « to be completed ». Ask the person for what is missing.
 */
export interface Site {
  name: string;
  description: { fr: string; en: string };
  /** Who publishes the site. */
  publisher: {
    name: string;
    /** Shown only when given. */
    address: string;
    email: string;
    website?: string;
    /** The legal form or status, in the person's words. */
    status?: { fr: string; en: string };
  };
  /** Where the site is hosted (known once it is online). The address is shown only when given. */
  host: { name: string; address: string };
  /** Services that handle visitors' data for the publisher (e-mail sending, payment…). */
  processors: {
    name: string;
    /** Where it handles the data: one text, or one per language when its name changes. */
    country: string | { fr: string; en: string };
    purpose: { fr: string; en: string };
  }[];
  /** What a visitor must know first (a trial site, nothing for sale…), said at the top of both pages. */
  notes?: { fr: string; en: string }[];
  /** Terms of use exist only when the person asked for them. */
  terms?: boolean;
  /** What personal data the site collects, why, and how long it is kept. */
  dataUses: {
    what: { fr: string; en: string };
    why: { fr: string; en: string };
    kept: { fr: string; en: string };
  }[];
  /** The cookies the site sets: the privacy page lists exactly these. */
  cookies: {
    name: string;
    purpose: { fr: string; en: string };
    duration: { fr: string; en: string };
  }[];
  /** The day the legal pages were last changed (YYYY-MM-DD). */
  legalUpdated: string;
}

export const site: Site = {
  name: "Essai couture",
  description: { fr: "Je veux une page qui vend mon cours de couture en ligne pour débutants. Les gens laissent leur e-mail pour réserver une place. Le prix de 49 euros doit être clair, et ça doit bien marcher sur téléphone.", en: '' },
  publisher: {
    name: 'Kete',
    address: '',
    email: 'contact@kete.digital',
    website: 'kete.digital',
    status: { fr: 'Activité exercée en indépendant.', en: 'Self-employed activity.' },
  },
  host: { name: 'Netlify, Inc.', address: '' },
  processors: [
    {
      name: 'Netlify, Inc.',
      country: '',
      purpose: { fr: 'héberge et sert les pages du site', en: 'hosts and serves the pages of the site' },
    },
    {
      name: 'Neon, Inc.',
      country: { fr: 'Francfort, Allemagne', en: 'Frankfurt, Germany' },
      purpose: {
        fr: 'héberge la base de données du projet, où sont enregistrés les réservations, les messages de contact, les avis et les totaux de visites',
        en: 'hosts the project database, where reservations, contact messages, feedback and visit totals are recorded',
      },
    },
  ],
  notes: [
    {
      fr: 'Essai couture est un site d’essai : rien n’y est en vente et aucune somme n’est demandée.',
      en: 'Essai couture is a trial site: nothing is for sale and no payment is requested.',
    },
    {
      fr: 'Aucun e-mail n’est envoyé par ce site, ni après une réservation, ni après un message.',
      en: 'This site sends no email, neither after a reservation nor after a message.',
    },
  ],
  dataUses: [
    {
      what: {
        fr: 'L’adresse e-mail donnée pour réserver une place',
        en: 'The email address given to reserve a place',
      },
      why: {
        fr: 'elle est enregistrée dans la base du projet pour noter votre réservation, avec sa date ; aucun e-mail n’est envoyé',
        en: 'it is recorded in the project database to note your reservation, with its date; no email is sent',
      },
      kept: {
        fr: 'jusqu’à la fin de l’essai du site, ou plus tôt sur simple demande à contact@kete.digital',
        en: 'until the end of the site trial, or earlier on simple request to contact@kete.digital',
      },
    },
    {
      what: {
        fr: 'L’adresse e-mail et le message du formulaire de contact',
        en: 'The email address and message of the contact form',
      },
      why: {
        fr: 'ils sont enregistrés dans la base du projet, avec leur date, pour pouvoir lire votre demande ; aucun e-mail n’est envoyé',
        en: 'they are recorded in the project database, with their date, so your request can be read; no email is sent',
      },
      kept: {
        fr: 'jusqu’à la fin de l’essai du site, ou plus tôt sur simple demande à contact@kete.digital',
        en: 'until the end of the site trial, or earlier on simple request to contact@kete.digital',
      },
    },
    {
      what: {
        fr: 'Avis laissés avec « Donner mon avis » et la page concernée',
        en: 'Feedback left with “Give feedback” and the page it is about',
      },
      why: {
        fr: 'ils sont enregistrés dans la base du projet, avec leur date, pour corriger et améliorer le site',
        en: 'they are recorded in the project database, with their date, for repairing and improving the site',
      },
      kept: { fr: 'douze mois, puis ils sont effacés', en: 'twelve months, then they are deleted' },
    },
  ],
  cookies: [
    {
      // src/platform/i18n.ts: max-age=31536000, set only when the visitor presses FR or EN.
      name: 'lang',
      purpose: {
        fr: 'garder la langue choisie avec les boutons FR / EN, déposé seulement si vous les utilisez',
        en: 'keep the language chosen with the FR / EN buttons, set only if you use them',
      },
      duration: { fr: 'un an (365 jours)', en: 'one year (365 days)' },
    },
  ],
  legalUpdated: '2027-01-01',
};
