/**
 * Facts about the site, given by the person. A legal page appears only when its facts are here:
 * never invent them, never write « to be completed ». Ask the person for what is missing.
 */
export interface Site {
  name: string;
  description: { fr: string; en: string };
  /** Who publishes the site. */
  publisher: { name: string; address: string; email: string };
  /** Where the site is hosted (known once it is online). */
  host: { name: string; address: string };
  /** Services that handle visitors' data for the publisher (e-mail sending, payment…). */
  processors: { name: string; country: string; purpose: { fr: string; en: string } }[];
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
  publisher: { name: '', address: '', email: '' },
  host: { name: '', address: '' },
  processors: [],
  dataUses: [
    {
      what: {
        fr: 'Adresse e-mail fournie lors de la réservation',
        en: 'Email address provided when reserving',
      },
      why: {
        fr: 'enregistrer et gérer la réservation',
        en: 'record and manage the reservation',
      },
      kept: {
        fr: 'dans la base de données du projet, durée à préciser',
        en: 'in the project database, retention period to be confirmed',
      },
    },
    {
      what: {
        fr: 'Adresse e-mail et message du formulaire de contact',
        en: 'Email address and message from the contact form',
      },
      why: {
        fr: 'conserver la demande dans la base de données du projet',
        en: 'keep the request in the project database',
      },
      kept: {
        fr: 'dans la base de données du projet, durée à préciser',
        en: 'in the project database, retention period to be confirmed',
      },
    },
  ],
  cookies: [
    {
      name: 'lang',
      purpose: { fr: 'garder la langue choisie', en: 'keep the chosen language' },
      duration: { fr: 'un an', en: 'one year' },
    },
  ],
  legalUpdated: '',
};
