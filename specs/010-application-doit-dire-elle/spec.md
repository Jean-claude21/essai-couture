# Spec 010 — Compter : Visites, Inscriptions pour 100 visites, Problèmes signalés

## Demande

L’application doit dire elle-même les chiffres que le but du projet suit, et ne les compte pas encore :

- **Visites** (`visits`) : un total d’arrivées sur l’application ; aller d’une page à l’autre ne compte qu’une fois. Sans cookie, sans adresse et sans rien garder d’une personne ; les robots connus ne comptent pas. Fonctionnalité prête « visits ».
- **Inscriptions pour 100 visites** (`signup_rate`) : les inscriptions divisées par les visites de la même période ; pas de chiffre sans visite.
- **Problèmes signalés** (`problems`) : les messages envoyés par « Donner mon avis » où la personne a choisi « un problème ». Fonctionnalité prête « feedback ».

Partir des fonctionnalités prêtes (« figures », « visits », « feedback ») et suivre leur README, avec les clés telles qu’elles sont écrites. Mettre à jour la page de confidentialité : ce qui est compté et gardé, et rien qui soit devenu faux. Ne rien changer d’autre.

## Critères

1. L’application dit « Visites », juste sur une vraie base, et un test le montre.
2. L’application dit « Inscriptions pour 100 visites », juste sur une vraie base, et un test le montre.
3. L’application dit « Problèmes signalés », juste sur une vraie base, et un test le montre.
4. Seuls des totaux sont dits : ni nom, ni e-mail, ni ligne.
5. La page de confidentialité dit vrai sur ce qui est compté et gardé.
