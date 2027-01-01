# Tâches — 010

- [x] Copier « visits » : table `visit_hours` (migration 0003), `/api/arrival`, compte d’une arrivée dans `src/router.tsx`.
- [x] Copier « feedback » : table `feedback` (migration 0004), bouton « Donner mon avis » en bas de chaque page, au vouvoiement du site.
- [x] Déclarer `visits`, `signup_rate` (réservations ÷ visites) et `problems` dans `src/figures.ts`.
- [x] Tester les trois chiffres par l’adresse de Pono sur une vraie Postgres (dans la période, avant, dernier instant exclu), totaux seuls.
- [x] Mettre à jour la confidentialité (visites comptées, avis gardés douze mois, totaux lus par Pono) et son test.
- [x] Appliquer les migrations sur la base de la branche, deux fois ; vérifier `/api/arrival` sur un serveur construit.
