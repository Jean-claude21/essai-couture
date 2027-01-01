# 008 — Moteurs de recherche, sans nom de domaine

Prépare chaque page pour les moteurs de recherche, en français et en anglais : un titre et une description propres à chaque page et à sa langue, repris des textes déjà approuvés, sans rien ajouter. Relie chaque page à sa version dans l’autre langue pour les moteurs, et empêche l’indexation de la page 404.

Précision de la personne : elle n’achète pas de nom de domaine, le site garde l’adresse gratuite de l’hébergeur, rien n’attend d’elle. C’est un site d’essai : aucune page ne doit être indexée (D-019). Kete n’a pas d’adresse postale à publier : le spec « Adresse de l’éditeur dans les mentions légales » n’est pas ajouté au plan (D-021).

## Critères

1. Chaque page (accueil, contact, mentions légales, confidentialité) a, en français et en anglais, un titre d’onglet et une description propres, écrits dans la langue de la page.
2. Les titres et descriptions anglais ne contiennent aucun fait absent de la version française.
3. Chaque page indique aux moteurs sa version dans l’autre langue (`?lang=fr` / `?lang=en`, à l’adresse où le site est servi), et la page 404 demande à ne pas être indexée.
4. Aucune page n’est indexable (balise `robots` et en-tête `X-Robots-Tag` « noindex »), aucun plan du site n’est publié, et ce choix est écrit dans DECISIONS.md : rien n’attend le nom de domaine.
