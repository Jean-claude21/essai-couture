# 004 — Formulaire de contact — en attente de l’adresse destinataire

Réalise un formulaire de contact responsive avec saisie et vérification des champs. Tant que l’adresse destinataire n’est pas fournie, arrête le parcours avant tout envoi et n’annonce pas qu’un message a été envoyé. Ajoute la leçon de cette revue à LEARNINGS.md.

N’envoie pas d’e-mail : garde les messages dans la base de données du projet, et dis au visiteur que son message est bien reçu.

## Critères

1. Le visiteur peut saisir son adresse e-mail et son message.
2. Une adresse e-mail invalide ou un message vide produit une erreur lisible et empêche la soumission.
3. Sans adresse destinataire, la soumission n’envoie aucun message et n’annonce pas qu’il a été envoyé.
4. Sur téléphone, les champs, les erreurs et l’action restent lisibles et utilisables.

La personne a aussi demandé de conserver les messages dans la base et de confirmer leur réception. Cette consigne explicite prévaut sur une lecture du critère 3 qui bloquerait l’enregistrement : aucun e-mail ne part et seule la réception après écriture en base est confirmée.
