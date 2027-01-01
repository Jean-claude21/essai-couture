# Decisions

One entry per choice that matters, newest last: « ## D-NNN — title (date, spec) », then context, decision and why.

## D-001 — Maquette sans réservation réelle (2026-12-31, 001)

Context: La personne veut tester l’offre et le geste de réservation avant le vrai code, sans e-mail, paiement, compte ni stockage.

Decision: La page présente le tarif de 49 € et permet de saisir un e-mail pour franchir un parcours local en mémoire, avec une confirmation explicite de simulation. Rien n’est envoyé ni conservé. Le logo, les photos, les textes détaillés du cours et les informations légales restent provisoires.

Why: La maquette montre le geste principal sans transformer des exemples en réservation réelle ni inventer de détails sur le cours.

## D-002 — Univers de patron de couture (2026-12-31, 001)

Context: Le style demandé est clair et chaleureux, avec la couleur #a8324a, pour des personnes qui débutent.

Decision: Utiliser le patron papier et ses tracés comme référence visuelle, un fond ivoire, une surface sable, un accent couture #a8324a et une typographie DM Serif Display / DM Sans embarquée localement. L’illustration de tracés est décorative et dessinée en SVG.

Why: Le patron est un repère concret de la couture et offre une signature spécifique sans réclamer de photo non fournie.

## D-003 — Preuves des critères de la maquette (2026-12-31, 001)

Context: La vérification a constaté qu’aucune capture ne montrait le parcours complet au téléphone ni la comparaison des éléments de style fournis.

Decision: Conserver l’interface existante, déjà responsive et organisée autour du système de design partagé, et fournir des journeys séparés avec captures nommées pour téléphone, ordinateur et style. Vérifier le critère d’architecture dans les sources, car une capture d’écran ne peut pas démontrer l’emplacement des styles et textes.

Why: Les critères sont satisfaits par l’implémentation actuelle; le manque portait sur les preuves visibles, pas sur les écrans eux-mêmes.

## D-004 — Preuve des contenus honnêtes (2026-12-31, 001)

Context: Le vérificateur ne pouvait pas établir si le prix de 49 € était inventé à partir d’une capture seule.

Decision: Garder le prix, donné dans la demande du spec, et les textes prudents déjà présents; ajouter une journey qui montre explicitement l’offre marquée comme exemple. Ne pas afficher d’avis, de chiffres d’activité ni de promesse non fournis.

Why: Le tarif est un fait donné par la personne; le reste de la présentation décrit uniquement le cours débutant en ligne et ses détails encore à préciser.

## D-005 — Navigation entre sections de l’accueil (2026-12-31, 002)

Context: Les faits disponibles décrivent une seule offre de cours ; ils ne permettent pas de créer plusieurs pages de contenu sans inventer des informations.

Decision: Garder une page d’accueil unique avec des sections nommées « Le cours » et « Inscription », accessibles depuis une navigation partagée. Ne pas créer de pages de détails de cours ni de pages légales sans faits éditoriaux et légaux suffisants.

Why: Les liens explicites aident à trouver l’offre et l’action principale tout en restant fidèles aux informations confirmées.

## D-006 — Réservation enregistrée sans notification (2026-12-31, 003)

Context: La demande veut conserver les adresses dans la base du projet, interdire l’envoi d’e-mail et réserver la place, mais aucune adresse destinataire n’a été fournie.

Decision: Valider l’adresse côté serveur, la montrer à vérifier avant confirmation, puis l’enregistrer en base. Ne brancher aucun service d’e-mail; annoncer une place réservée uniquement après enregistrement réussi et préciser qu’aucun e-mail ne part.

Why: Le parcours correspond à la demande sans prétendre avoir envoyé une confirmation ni perdre l’adresse destinée à la réservation.

## D-007 — Messages de contact conservés sans envoi (2026-12-31, 004)

Context: Le formulaire de contact doit recueillir une adresse e-mail et un message, mais aucune adresse destinataire n’a été fournie et la personne demande explicitement de ne pas envoyer d’e-mail.

Decision: Enregistrer les champs validés côté serveur dans une nouvelle table privée; n’intégrer aucun transport d’e-mail; annoncer la réception uniquement après confirmation de l’écriture en base. Exiger une adresse valide et un message non vide, avec des limites de longueur et une protection anti-spam simple.

Why: Le visiteur reçoit un état vrai et utile sans présenter l’enregistrement en base comme un envoi, et les données du formulaire ne sont pas exposées publiquement.

## D-008 — Soumission rapide sans faux refus anti-spam (2026-12-31, 004)

Context: Une vérification précédente a montré que le délai anti-spam de 1,5 seconde renvoyait « Réessayez » même pour un message valide enregistré sans e-mail; un visiteur qui remplit rapidement le formulaire pouvait être refusé.

Decision: Garder le champ anti-robot caché mais supprimer le délai minimal côté formulaire et serveur. Valider et enregistrer immédiatement toute soumission valide, puis annoncer sa réception après confirmation de la base.

Why: Un délai arbitraire confond les visiteurs rapides avec les robots et empêche la confirmation vraie demandée; le champ anti-robot et les validations côté serveur restent en place.

## D-009 — Réception en base prioritaire sur l’absence de destinataire (2026-12-31, 004)

Context: Le critère de revue demande de bloquer la soumission sans destinataire, mais la personne précise ensuite de ne jamais envoyer d’e-mail, de conserver les messages en base et de confirmer leur réception.

Decision: Garder l’enregistrement en base et afficher « message reçu » uniquement après réussite de l’écriture; ne jamais envoyer d’e-mail ni laisser entendre qu’un e-mail a été envoyé. Cette instruction explicite prévaut sur une lecture du critère qui interdirait l’enregistrement.

Why: La réception en base est le résultat demandé par la personne et n’est pas un envoi; aucune adresse destinataire ni aucun transport d’e-mail ne sont nécessaires.

## D-010 — Comparer les réponses des serveurs contact (2026-12-31, 004)

Context: Le serveur sur le port 3001 répondait 404 sur `/contact`; le preview sur 3000 et une instance Vite propre servaient le formulaire SSR avec ses champs et son action.

Decision: Diagnostiquer le HTML et la route rendue avant de modifier le formulaire; garder le preview existant et le code de la route inchangés. Ne pas prendre un serveur tiers/obsolète sur un autre port pour le preview de ce projet.

Why: La route contact fonctionne sur le preview courant et après un démarrage propre; modifier le formulaire n’aurait pas corrigé le serveur 404. L’erreur JavaScript rapportée par le navigateur reste à examiner avec un navigateur réel.

## D-011 — Pilote de base réservé au serveur (2026-12-31, 004)

Context: Le navigateur rapportait « Buffer is not defined » dans le composant Lazy avant de rendre le formulaire. Le module de formulaire importait le serveur de contact, qui importait à son tour le pilote PostgreSQL Node au niveau du module.

Decision: Charger le module de base de données uniquement dans le handler serveur de la fonction de contact; garder la validation et l’écriture testable séparément, sans import du pilote dans le graphe du navigateur.

Why: Le formulaire peut se rendre et collecter les champs dans un navigateur sans polyfill Node, tandis que la persistance reste exécutée côté serveur.

## D-012 — Données de journey réellement invalides (2026-12-31, 004)

Context: Les journeys échouaient à attendre l’erreur d’adresse car `adresse-invalide-20270101@example.test` est une adresse syntaxiquement valide; la validation existante l’acceptait correctement.

Decision: Garder la validation, remplacer cette donnée par `adresse-invalide` et couvrir cette valeur par un test serveur; ajouter sur téléphone une journey distincte qui montre l’erreur de message vide.

Why: La preuve doit exercer le cas annoncé sans transformer un champ valide en refus, et montrer les erreurs lisiblement sur chaque taille d’écran concernée.

## D-013 — Programme approuvé, dessin conservé, sans photo (2027-01-01, 005)

Context: La personne a fourni et approuvé le programme (six leçons en vidéo, à suivre à son rythme), le public (personnes qui n’ont jamais cousu) et le matériel (une machine à coudre simple). Elle ne fournit pas de photo et veut garder le dessin de patron cousu.

Decision: Remplacer « Le contenu détaillé et les dates restent à préciser » et la liste « Ce qui est défini » par une fiche Format / Pour qui / Matériel / Prix et la liste numérotée des six leçons, avec les mots de la personne (« Ta première housse de coussin » garde son tutoiement). Aucune photo ajoutée, aucune date ni durée.

Why: Chaque texte affiché vient des contenus approuvés; les leçons forment une vraie suite, d’où la numérotation.

## D-014 — Bandeau « Site d’essai » et retrait du « paiement plus tard » (2027-01-01, 005)

Context: La personne demande en haut de chaque page « Site d’essai : ce cours n’est pas en vente et aucune somme ne sera demandée. » Les textes disaient « Paiement plus tard » et « Le paiement viendra plus tard », ce qui contredit cette phrase.

Decision: Afficher la phrase dans une bande pleine largeur au-dessus de l’en-tête commun (donc sur toutes les pages, y compris contact et 404), en français et en anglais. Garder le prix de 49 € donné dans le brief, mais retirer toute mention de paiement futur; la confirmation de réservation rappelle qu’aucune somme ne sera demandée.

Why: Deux phrases contradictoires sur l’argent tromperaient le visiteur; la consigne la plus récente de la personne l’emporte.

## D-015 — Pages légales sans adresse non fournie (2027-01-01, 006)

Context: La personne a fourni et approuvé éditeur (Kete, kete.digital, indépendant), contact, hébergeur (Netlify, Inc.), base (Neon, Inc., Francfort) et durée de conservation, mais aucune adresse postale, ni pour elle ni pour l’hébergeur. Le module légal du kit n’ouvrait les mentions légales qu’avec ces deux adresses.

Decision: Publier les mentions légales et la confidentialité avec les faits donnés; une adresse s’affiche seulement si elle est dans `src/site.ts`, elle ne bloque plus la page. Les conditions d’utilisation, non demandées, ne s’affichent que si `site.terms` vaut `true`. La confidentialité dit aussi, d’après le code : le cookie « lang » (un an, déposé seulement au choix FR/EN), la mesure des visites (aucune tant que l’outil n’est pas branché, lue au moment même), l’absence de formulaire d’avis et les erreurs techniques transmises à Pono sans ce qui a été écrit. La date s’écrit « 1er janvier 2027 ».

Why: La personne a approuvé ces pages; inventer une adresse, même publique, est interdit, et bloquer toute la page faute d’adresse laisserait le site sans information légale. L’adresse de l’éditeur reste à demander : la loi française la demande à un professionnel.

## D-016 — Phrase d’usage de l’e-mail sous chaque formulaire (2027-01-01, 006)

Context: Chaque formulaire doit dire à quoi sert l’adresse e-mail, avec un lien vers la confidentialité.

Decision: Réécrire la phrase existante sous le formulaire de réservation et la déplacer sous le bouton du formulaire de contact : usage précis, conservation jusqu’à la fin de l’essai, aucun e-mail envoyé, puis le lien « Voir la confidentialité ».

Why: Une seule phrase par formulaire, au moment où la personne écrit son adresse, évite deux messages redondants et donne le chemin vers le détail.

## D-017 — Un lieu de prestataire s’écrit dans chaque langue (2027-01-01, 007)

Context: La revue des pages en anglais n’a trouvé qu’un texte français : « Neon, Inc. (Francfort, Allemagne) » sur la confidentialité, car `country` était un seul texte dans `src/site.ts`. Les fonctionnalités prêtes (e-mails, paiements) écrivent aussi `country` comme un seul texte.

Decision: `country` accepte un texte ou `{ fr, en }`; celui de Neon devient `{ fr: 'Francfort, Allemagne', en: 'Frankfurt, Germany' }`. Le test `tests/languages.test.ts` exige, pour ce projet, un lieu vide ou donné dans les deux langues.

Why: C’est le même fait, traduit, sans rien ajouter; garder les deux formes évite de casser les fonctionnalités prêtes, et le test oblige à traduire un lieu ajouté plus tard.

## D-018 — Le choix FR/EN reste un cookie et recharge la même adresse (2027-01-01, 007)

Context: Le choix de langue doit garder la page en cours. Il pose le cookie « lang » puis recharge la page; les adresses n’ont pas de préfixe de langue.

Decision: Garder ce fonctionnement (même adresse, même page, y compris la 404 et l’ancre), sans créer d’adresses `/en/…`. Un test vérifie que le choix recharge la page au lieu de renvoyer à l’accueil.

Why: Il remplit déjà le critère; des adresses par langue changeraient toutes les routes et le référencement, à décider avec la phase « En ligne » si la personne le veut.

## D-019 — Site d’essai : aucune page indexée, pas de plan du site (2027-01-01, 008)

Context: La personne n’achète pas de nom de domaine : le site garde l’adresse gratuite donnée par l’hébergeur. C’est un site d’essai et elle demande qu’aucune page ne soit indexée.

Decision: Chaque page porte `<meta name="robots" content="noindex">` (posée dans la racine, donc aussi sur la 404), et chaque réponse l’en-tête `X-Robots-Tag: noindex` (`netlify.toml` pour Netlify, `server.mjs` pour tout hôte Node, plus seulement en test). Pas de `sitemap.xml`, pas de `robots.txt` qui bloquerait l’exploration : un moteur doit pouvoir lire la page pour voir le « noindex ». Rien n’attend le nom de domaine.

Why: C’est la consigne de la personne ; un plan du site inviterait à indexer ce qu’on demande de ne pas indexer. Quand le site cessera d’être un essai, retirer `ROBOTS` (`src/platform/seo.ts`) et les deux en-têtes.

## D-020 — Une adresse par langue pour les moteurs : `?lang=` (2027-01-01, 008)

Context: Les liens `hreflang` demandent une adresse complète par langue ; la langue vient d’un cookie et la même adresse sert les deux (D-018). Aucun nom de domaine n’est donné.

Decision: `?lang=fr` ou `?lang=en` ouvre la page dans cette langue, avant le cookie et le navigateur, sans poser de cookie. Chaque page existante donne `alternate` fr, en et `x-default` (l’adresse sans paramètre), construits avec l’adresse de la requête (`getRequestUrl`, `x-forwarded-host` compris) : en ligne, c’est l’adresse gratuite de l’hébergeur, sans rien écrire dans le code. La 404 n’en donne pas. Le bouton FR/EN retire `?lang=` de l’adresse pour que le choix s’applique. Les titres de contact deviennent « Écrivez-nous » / « Write to us » (le titre de la page), car « Contact » était identique dans les deux langues.

Why: Garde les routes et le cookie de D-018, tout en donnant aux moteurs deux adresses distinctes. Limite acceptée : un lien interne suivi depuis `?lang=en` revient à la langue du cookie ou du navigateur.

## D-021 — Pas de spec pour l’adresse postale de l’éditeur (2027-01-01, 008)

Context: La demande proposait d’ajouter au plan « Adresse de l’éditeur dans les mentions légales — en attente de l’adresse de la personne » (suite de D-015).

Decision: La personne précise que Kete n’a pas d’adresse postale à publier : le spec n’est pas ajouté. L’entrée p4.1 devient la seule mise en ligne, à l’adresse gratuite de l’hébergeur.

Why: Consigne de la personne ; un spec qui attend un fait qui ne viendra pas resterait ouvert pour rien.

## D-022 — Les liens de langue ne reprennent jamais une adresse du visiteur (2027-01-01, 008)

Context: Une remarque de sécurité : les liens `hreflang` de D-020 étaient construits avec l’hôte de la requête (`Host`, `X-Forwarded-Host`) et le chemin tapé. Un visiteur, ou un cache trompé, pouvait faire écrire dans la page une adresse de son choix (`//autre-site/…`, faux hôte).

Decision: L’adresse du site vient de l’hébergeur au moment de la construction : `URL` (posée par Netlify, l’adresse gratuite) ou `SITE_URL` pour un autre hôte, vérifiée (`src/platform/origin.ts`, http(s) seulement, sans identifiants) et figée par `vite.config.ts`. Sans elle (aperçu, tests), les liens restent relatifs au site (`/contact?lang=en`). Le chemin est celui, fixe, de chaque route (`/`, `/contact`, `/legal/<page>` pris dans la liste des pages légales) ; `languageLinks` refuse tout autre chemin. La 404 et une page légale refusée n’ont pas de liens, mais leur propre titre et description, dans leur langue (« Page introuvable » / « Page not found »). Remplace la partie « adresse de la requête » de D-020.

Why: Rien de ce qu’envoie le visiteur n’entre dans l’en-tête de la page ; l’adresse reste celle de l’hébergeur sans être écrite dans le code, et un test l’assure.

## D-023 — Critère 4 de 008 réécrit selon la réponse de la personne (2027-01-01, 008)

Context: Le critère 4 parlait d’un plan du site et d’adresses complètes « en attente du nom de domaine ». La personne a répondu qu’elle n’achète pas de nom de domaine et que rien n’attend d’elle.

Decision: Le critère devient : aucun plan du site n’est publié, `/sitemap.xml` donne la page introuvable, et le spec ne dit rien en attente de la personne. Le site n’est pas changé ; le spec reste `done`.

Why: Un critère « en attente » ne pouvait jamais être vérifié ; la réponse de la personne le rend vérifiable à l’écran (parcours « Aucun plan du site publié »).

## D-024 — Une réservation est l’inscription du but (2027-01-01, 010)

Context: Le but suit « Inscriptions pour 100 visites » (`signup_rate`). Ce site n’a pas de comptes : ce que le brief appelle inscription est la réservation d’une place avec son e-mail (une par adresse, la table le refuse deux fois).

Decision: `signup_rate` = réservations de la période ÷ visites de la même période (`perVisit` de « visits » : `null` sans visite, jamais zéro). Le chiffre `reservations` déjà déclaré reste tel quel ; le chiffre `signups` de la fiche d’objectif n’est pas ajouté, la demande ne le nommant pas.

Why: Même fait, une seule requête (`countReservations`) pour les deux chiffres ; ne rien changer d’autre que ce qui est demandé.

## D-025 — « Donner mon avis » parle comme le site (2027-01-01, 010)

Context: La fonctionnalité prête « feedback » tutoie et laisse ses boutons sans style ; tout le site vouvoie et a ses boutons `.button`.

Decision: Ses textes passent au vouvoiement (sens inchangé), « Envoyer » prend `button button-primary`, « Fermer » `button`. Le bouton d’ouverture reste celui de la fonctionnalité, dans le pied de page.

Why: Une seule voix et un seul style de bouton sur tout le site.

## D-026 — Migrations des visites et des avis à la manière du projet (2027-01-01, 010)

Context: Les migrations prêtes créent leurs tables sans `if not exists` ni règle d’accès ; celles du projet ont les deux.

Decision: `0003_visits.sql` et `0004_feedback.sql` gardent les colonnes des fonctionnalités prêtes, avec `if not exists`, la sécurité par ligne et une règle qui refuse tout accès public, comme `reservations` et `contact_messages`.

Why: Une migration rejouée ne fait rien, et une table de mots laissés par des personnes porte sa règle d’accès dès sa création (skill safe-migrations).

## D-027 — La confidentialité dit toujours le compte des visites (2027-01-01, 010)

Context: La page disait « ne mesure pas ses visites » et « pas de formulaire d’avis » : faux depuis ce spec.

Decision: « Mesure d’audience » dit toujours le compte interne (un total par heure, rien d’une personne, robots et « ne pas suivre » exclus), puis l’outil d’audience seulement s’il est donné, sinon qu’aucune page vue n’est transmise. « Avis » dit ce qui part et vers qui ; l’usage et la durée (douze mois) sont dans `dataUses`, comme le README de « feedback » le demande. Une section « Chiffres du site » dit que Pono ne lit que des totaux. Neon héberge aussi les avis et les totaux de visites.

Why: La page dit ce que fait le code, et un test refuse les deux anciennes phrases.

## D-028 — Essai 1/6 : le formulaire de réservation est ouvert d’emblée (2027-01-01, 012)

Context: Le but est « Inscriptions pour 100 visites » à 3 % sur 7 jours (lu : 1,4 %). C’est le premier essai : aucun essai précédent n’est à écarter. Dans le code, réserver demandait quatre gestes : « Réserver ma place » (lien vers le bas de la page), puis « Commencer la réservation », qui seul faisait apparaître le champ e-mail, puis « Vérifier mon e-mail », puis « Confirmer ma réservation ». Le visiteur venu du bouton du haut arrivait sur un second bouton, pas sur un champ.

Decision: Une seule amélioration : le champ « Votre e-mail » et son bouton sont affichés dès l’arrivée, à côté du titre « Réserver une place » ; l’étape « Commencer la réservation » disparaît (« Réserver une autre place » revient aussi au formulaire). La vérification de l’adresse, la confirmation, les textes, le prix et le comptage (`src/figures.ts`, `features/reservation/`) ne changent pas.

Why: Une étape qui ne demande rien et n’apprend rien au visiteur est la friction la plus nette du parcours, et « Ce que le formulaire demande » est dans ce que la personne permet de changer. Le retrait ne touche ni aux mots (aucune promesse ajoutée) ni à la façon de compter. Un changement du chiffre après cet essai ne prouvera pas à lui seul qu’il en est la cause.

## D-029 — Essai 2/6 : un seul bouton enregistre la réservation (2027-01-01, 014)

Context: Le but est « Inscriptions pour 100 visites » à 3 % sur 7 jours (lu : 2,4 %, 1,4 % avant l’essai 1). L’essai 1 (D-028) a ouvert le champ e-mail d’emblée ; le chiffre a monté ensuite, sans que cela prouve qu’il en soit la cause, et on ne le refait pas. Dans le code, après le champ, il restait deux gestes : « Vérifier mon e-mail » menait à un écran « Vérifiez votre adresse », puis « Confirmer ma réservation » enregistrait. Un visiteur qui quitte sur cet écran, ou croit avoir fini, n’est pas noté.

Decision: Une seule amélioration : le bouton sous le champ, « Confirmer ma réservation » (texte déjà existant), enregistre directement ; l’écran de vérification et son bouton « Modifier l’adresse » disparaissent. L’adresse reste vérifiée dans le navigateur et sur le serveur, et l’écran « Votre place est réservée » montre l’adresse notée. Aucun texte nouveau ; aucun fichier de comptage touché (`src/figures.ts`, `src/features/reservation/`, `src/features/visits/`).

Why: C’est le dernier geste qui ne demande rien de nouveau au visiteur entre son e-mail et l’enregistrement, et l’écart le plus probable entre « a saisi son e-mail » et « est inscrit ». Il prolonge la piste de l’essai 1 (moins de gestes) sans le répéter, reste dans « Ce que le formulaire demande », n’ajoute aucune promesse. Limite acceptée : une faute de frappe n’est plus relue avant l’enregistrement ; elle se voit sur l’écran de confirmation.

## D-030 — Retrait de l’essai 2/6 : retour à l’étape « Vérifiez votre adresse » (2027-01-01, 016)

Context: La personne revient sur la spec 014 (D-029). Elle tient en un seul commit (701ddb9), sans migration ni fichier de comptage ; aucune spec n’a touché ces fichiers depuis.

Decision: Les fichiers de code de 014 (`Home.tsx`, `texts.ts` et `README.md` de home, `site.css`, son test) reprennent leur état d’avant 701ddb9 ; le test de 014 est remplacé par un test du retour de « Vérifier mon e-mail ». Ses documents (spec, D-029, leçon) restent comme histoire ; dans le plan, 014 passe à `abandoned`. La base n’est pas touchée : les réservations notées pendant l’essai restent.

Why: Retirer seulement ce que 014 a fait, sans perdre de donnée, et garder la trace de l’essai pour les suivants (l’essai 1/6 reste en place).
