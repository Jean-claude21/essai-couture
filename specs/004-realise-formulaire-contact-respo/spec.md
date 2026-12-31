# 004 — Formulaire de contact — en attente de l’adresse destinataire

Créer un formulaire responsive sur une page `/contact` : le visiteur saisit son e-mail et son message. Tant qu’aucune adresse destinataire n’est fournie, ne rien envoyer par e-mail et ne pas annoncer un envoi. Conserver les messages dans la base de données du projet et confirmer leur réception après enregistrement réussi.

## Critères

1. Sur ordinateur, le visiteur saisit son e-mail et son message puis les soumet.
2. Une adresse e-mail invalide ou un message vide affiche une erreur lisible et empêche l’enregistrement et la confirmation.
3. Sans adresse destinataire, aucun e-mail n’est envoyé; après enregistrement en base, le visiteur lit que son message a bien été reçu, sans confirmation d’envoi.
4. Sur téléphone, les champs, les erreurs et l’action restent lisibles et utilisables.
