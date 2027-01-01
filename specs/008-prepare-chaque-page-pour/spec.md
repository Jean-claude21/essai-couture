# 008 — Moteurs de recherche, sans nom de domaine

Prépare chaque page pour les moteurs de recherche, en français et en anglais : un titre et une description propres à chaque page et à sa langue, repris des textes déjà approuvés, sans rien ajouter. Relie chaque page à sa version dans l’autre langue pour les moteurs, et empêche l’indexation de la page 404.

Précision de la personne : elle n’achète pas de nom de domaine, le site garde l’adresse gratuite de l’hébergeur, rien n’attend d’elle. C’est un site d’essai : aucune page ne doit être indexée (D-019). Kete n’a pas d’adresse postale à publier : le spec « Adresse de l’éditeur dans les mentions légales » n’est pas ajouté au plan (D-021).

## Critères

1. Chaque page (accueil, contact, mentions légales, confidentialité) a, en français et en anglais, un titre d’onglet et une description propres, écrits dans la langue de la page.
2. Les titres et descriptions anglais ne contiennent aucun fait absent de la version française.
3. Chaque page indique aux moteurs sa version dans l’autre langue, et la page 404 demande à ne pas être indexée.
4. Le plan du site et les adresses complètes ne sont pas publiés tant que le nom de domaine n’est pas donné, et le spec le dit comme étant en attente de la personne.

Lecture selon la parole de la personne : il n’y aura pas de nom de domaine, donc le plan du site et les adresses complètes ne sont jamais publiés ; rien n’attend d’elle. Les liens de langue pointent vers `?lang=fr` / `?lang=en` à l’adresse gratuite donnée par l’hébergeur à la construction, jamais à une adresse venue du visiteur (D-022) ; la page introuvable a son titre et sa description dans chaque langue, et aucune page n’est indexée (balise `robots` et en-tête `X-Robots-Tag` « noindex », D-019).
