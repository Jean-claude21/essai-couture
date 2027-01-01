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
