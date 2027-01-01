# 016 — Retirer : Inscriptions pour 100 visites : vers 3 % (essai 2/6)

La personne a choisi de revenir sur le changement de la spec 014 (« un seul bouton enregistre la réservation »). Retirer du code ce que cette spec a ajouté ou changé, et seulement cela ; garder ce que les autres specs ont fait ; n’effacer aucune donnée ni aucune migration.

Spec 014 = un seul commit (701ddb9), sans migration : la base n’a pas changé et reste telle quelle.

## Critères

1. Un visiteur retrouve l’application comme avant ce changement : sous « Votre e-mail », le bouton « Vérifier mon e-mail » mène à l’écran « Vérifiez votre adresse », avec « Modifier l’adresse » et « Confirmer ma réservation ».
2. Rien d’autre n’a changé, et aucune donnée n’est perdue : le formulaire reste ouvert d’emblée (spec 012), la réservation est toujours notée (« Votre place est réservée »), et l’anglais montre « Check my email ».
