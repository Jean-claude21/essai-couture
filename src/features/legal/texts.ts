import type { Lang } from '@/platform/i18n.ts';
import { defineTexts, format } from '@/platform/i18n.ts';
import type { Site } from '@/site.ts';
import type { Audience, LegalPage } from './domain.ts';

export const legalTexts = defineTexts({
  fr: {
    notice: 'Mentions légales',
    privacy: 'Confidentialité',
    terms: 'Conditions d’utilisation',
    updated: 'Mis à jour le {date}',
    seePrivacy: 'Voir la confidentialité : les données enregistrées et vos droits',
    noticeTitle: 'Mentions légales — Essai couture',
    noticeDescription: 'Mentions légales du site d’essai Essai couture : éditeur, contact et hébergeur.',
    privacyTitle: 'Confidentialité — Essai couture',
    privacyDescription:
      'Confidentialité du site d’essai Essai couture : données enregistrées, durée de conservation, cookies, prestataires et vos droits.',
    termsTitle: 'Conditions d’utilisation — Essai couture',
    termsDescription: 'Conditions d’utilisation du site Essai couture, publié par {name}.',
  },
  en: {
    notice: 'Legal notice',
    privacy: 'Privacy',
    terms: 'Terms of use',
    updated: 'Updated on {date}',
    seePrivacy: 'See the privacy page: the data recorded and your rights',
    noticeTitle: 'Legal notice — Essai couture',
    noticeDescription: 'Legal notice of the Essai couture trial site: publisher, contact and host.',
    privacyTitle: 'Privacy — Essai couture',
    privacyDescription:
      'Privacy on the Essai couture trial site: data recorded, how long it is kept, cookies, processors and your rights.',
    termsTitle: 'Terms of use — Essai couture',
    termsDescription: 'Terms of use of the Essai couture site, published by {name}.',
  },
});

export interface Section {
  title: string;
  lines: string[];
}

/** The content of a page, from the facts only: a fact not given is not said. */
export function legalSections(
  page: LegalPage,
  site: Site,
  lang: Lang,
  audience: Audience | null = null,
): Section[] {
  const fr = lang === 'fr';
  const p = { name: site.publisher.name, email: site.publisher.email, address: site.publisher.address };
  const { website, status } = site.publisher;
  const notes: Section[] = site.notes?.length
    ? [{ title: fr ? 'Site d’essai' : 'Trial site', lines: site.notes.map((note) => note[lang]) }]
    : [];
  if (page === 'notice')
    return [
      ...notes,
      {
        title: fr ? 'Éditeur' : 'Publisher',
        lines: [
          website ? `${p.name} (${website})` : p.name,
          status?.[lang] ?? '',
          p.address,
          format(fr ? 'Contact : {email}' : 'Contact: {email}', p),
        ],
      },
      { title: fr ? 'Hébergeur' : 'Host', lines: [site.host.name, site.host.address] },
    ];
  if (page === 'privacy')
    return [
      ...notes,
      {
        title: fr ? 'Qui traite vos données' : 'Who handles your data',
        lines: [
          format(
            fr
              ? '{name} publie ce site. Pour toute question sur vos données : {email}.'
              : '{name} publishes this site. For any question about your data: {email}.',
            p,
          ),
        ],
      },
      {
        title: fr ? 'Données collectées' : 'Data collected',
        lines: site.dataUses.length
          ? site.dataUses.map((use) =>
              format(fr ? '{what} : {why}. Durée de conservation : {kept}.' : '{what}: {why}. Kept {kept}.', {
                what: use.what[lang],
                why: use.why[lang],
                kept: use.kept[lang],
              }),
            )
          : audience
            ? []
            : [
                fr
                  ? 'Ce site ne collecte aucune donnée personnelle.'
                  : 'This site collects no personal data.',
              ],
      },
      // Said by the application itself: it counts its own visits (spec 010), and whether this version
      // also tells an audience tool is read at run time.
      {
        title: fr ? 'Mesure d’audience' : 'Audience measurement',
        lines: [
          fr
            ? 'Ce site compte lui-même ses visites, dans la base du projet : pour chaque heure, il garde un seul nombre, le total des visites commencées. Aucun cookie, aucune adresse IP, aucune page, aucun identifiant n’est gardé.'
            : 'This site counts its own visits, in the project database: for each hour it keeps one number only, the total of visits that began. No cookie, no IP address, no page and no identifier is kept.',
          fr
            ? 'Une visite est une arrivée depuis un autre site ou une adresse tapée : passer d’une page à l’autre ou recharger la page ne compte pas. Les robots qui disent leur nom ne sont pas comptés, ni les navigateurs qui demandent à ne pas être suivis.'
            : 'A visit is an arrival from another site or a typed address: going from page to page or reloading does not count. Robots that say their name are not counted, nor browsers that ask not to be tracked.',
          ...(audience
            ? [
                format(
                  fr
                    ? 'Pour savoir quelles pages sont lues, ce site envoie aussi chaque page vue à {name} ({host}), sans cookie et sans rien garder dans votre navigateur.'
                    : 'To know which pages are read, this site also tells each page seen to {name} ({host}), without a cookie and without keeping anything in your browser.',
                  { ...audience },
                ),
                fr
                  ? 'Avec la page partent le site d’où vous venez, la langue, la taille de l’écran, le type de navigateur et, comme pour toute connexion, votre adresse IP. Ce que vous écrivez n’est jamais envoyé.'
                  : 'With the page go the site you come from, the language, the size of the screen, the kind of browser and, as with any connection, your IP address. What you type is never sent.',
                fr
                  ? 'Si votre navigateur demande à ne pas être suivi, rien n’est envoyé.'
                  : 'If your browser asks not to be tracked, nothing is sent.',
              ]
            : [
                fr
                  ? 'Aucune page vue n’est transmise à un outil de mesure d’audience.'
                  : 'No page seen is passed to an audience tool.',
              ]),
        ],
      },
      {
        title: fr ? 'Avis' : 'Feedback',
        lines: [
          fr
            ? 'Le bouton « Donner mon avis », en bas de chaque page, envoie le type d’avis choisi (un problème, une idée, ce qui vous plaît), vos mots et le chemin de la page, sans ses paramètres. Ni nom ni adresse e-mail n’est demandé.'
            : 'The “Give feedback” button, at the bottom of every page, sends the kind chosen (a problem, an idea, something you like), your words and the path of the page, without its parameters. No name or email address is asked.',
          fr
            ? 'Une fois le site en ligne, l’avis est aussi transmis à Pono, l’outil qui sert à construire et réparer ce site. Il n’est montré sur aucune page du site.'
            : 'Once the site is online, the feedback is also passed to Pono, the tool used to build and repair this site. It is shown on no page of the site.',
        ],
      },
      {
        title: fr ? 'Chiffres du site' : 'Site figures',
        lines: [
          fr
            ? 'Pono lit seulement des totaux sur une période : le nombre de réservations, de visites, de réservations pour 100 visites et de problèmes signalés. Aucune adresse e-mail, aucun message, aucun avis ni aucune ligne de la base n’en fait partie.'
            : 'Pono reads only totals over a period: the number of reservations, of visits, of reservations per 100 visits and of problems reported. No email address, message, feedback or database row is part of them.',
        ],
      },
      {
        title: fr ? 'Erreurs techniques' : 'Technical errors',
        lines: [
          fr
            ? 'Quand une page rencontre une erreur, le message technique de l’erreur et le chemin de la page, sans ses paramètres, sont transmis à Pono, l’outil qui sert à construire et réparer ce site. Ni ce que vous avez écrit, ni votre adresse e-mail, ni votre adresse IP ne partent avec.'
            : 'When a page meets an error, the technical error message and the path of the page, without its parameters, are passed to Pono, the tool used to build and repair this site. Neither what you typed, nor your email address, nor your IP address goes with it.',
        ],
      },
      {
        title: fr ? 'Cookies' : 'Cookies',
        lines: site.cookies.length
          ? [
              ...site.cookies.map((cookie) =>
                format(
                  fr
                    ? '« {name} » : {purpose}, pendant {duration}.'
                    : '“{name}”: {purpose}, for {duration}.',
                  {
                    name: cookie.name,
                    purpose: cookie.purpose[lang],
                    duration: cookie.duration[lang],
                  },
                ),
              ),
              fr
                ? 'Aucun cookie de mesure d’audience ni de publicité.'
                : 'No audience measurement or advertising cookie.',
            ]
          : [fr ? 'Ce site ne dépose aucun cookie.' : 'This site sets no cookie.'],
      },
      {
        title: fr ? 'Prestataires' : 'Processors',
        lines: [
          ...site.processors.map((s) =>
            format(fr ? '{name}{where} : {purpose}.' : '{name}{where}: {purpose}.', {
              name: s.name,
              where: (() => {
                const where = typeof s.country === 'string' ? s.country : s.country[lang];
                return where ? ` (${where})` : '';
              })(),
              purpose: s.purpose[lang],
            }),
          ),
          ...(audience ? [`${audience.name} (${audience.host})`] : []),
          ...(site.processors.length || audience
            ? []
            : [
                fr
                  ? 'Aucun service tiers ne reçoit vos données.'
                  : 'No third-party service receives your data.',
              ]),
        ],
      },
      {
        title: fr ? 'Vos droits' : 'Your rights',
        lines: [
          format(
            fr
              ? 'Vous pouvez demander l’accès à vos données, leur correction ou leur effacement en écrivant à {email}.'
              : 'You can ask to see, correct or delete your data by writing to {email}.',
            p,
          ),
          fr
            ? 'Vous pouvez aussi saisir l’autorité de protection des données de votre pays.'
            : 'You can also contact the data protection authority of your country.',
        ],
      },
    ];
  return [
    {
      title: fr ? 'Objet' : 'Purpose',
      lines: [
        format(
          fr
            ? 'Ces conditions encadrent l’utilisation du site {site}, publié par {name}.'
            : 'These terms govern the use of the site {site}, published by {name}.',
          { site: site.name, name: p.name },
        ),
      ],
    },
    {
      title: fr ? 'Contenus' : 'Content',
      lines: [
        fr
          ? 'Les textes et images du site appartiennent à l’éditeur ou à leurs auteurs, sauf mention contraire.'
          : 'The texts and images of the site belong to the publisher or their authors, unless stated otherwise.',
      ],
    },
    {
      title: fr ? 'Contact' : 'Contact',
      lines: [format(fr ? 'Pour toute question : {email}.' : 'For any question: {email}.', p)],
    },
  ];
}
