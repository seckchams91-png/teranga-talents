# Notifications push : mise en service

Le code est prêt (application, base de données, service du VPS). Il reste à
brancher les comptes Google et Apple. Les fichiers de clés ne vont **jamais**
dans le projet : seulement sur le VPS, dans `~/supabase/`.

## Android (Firebase Cloud Messaging, gratuit)
1. https://console.firebase.google.com → Ajouter un projet « Teranga Talents ».
2. Ajouter une application Android, nom de package `pro.ttalent.mobile`.
3. Télécharger `google-services.json` → le placer dans `mobile/android/app/`.
4. Dans `mobile/.env.production.local`, ajouter la ligne `VITE_PUSH=1`.
5. Paramètres du projet → Comptes de service → « Générer une nouvelle clé privée ».
   Envoyer ce fichier sur le VPS sous le nom `~/supabase/fcm-service-account.json`
   (`chmod 600`).

## iOS (Apple Push Notification service)
1. developer.apple.com → Certificates, IDs & Profiles → Keys → « + »,
   cocher « Apple Push Notifications service (APNs) », télécharger la clé `.p8`
   (une seule fois possible).
2. L'envoyer sur le VPS sous le nom `~/supabase/apns-key.p8` (`chmod 600`).
3. Dans `~/supabase/.env` du VPS, ajouter :
   `APNS_KEY_ID=<identifiant de la clé>` et `APNS_TEAM_ID=<Team ID du compte>`.
   (`APNS_SANDBOX=1` seulement pour une version installée depuis Xcode.)
4. Sur l'identifiant d'application `pro.ttalent.mobile`, activer « Push Notifications »
   (le projet Xcode a déjà l'autorisation `aps-environment`).

## Fonctionnement
- L'application demande l'autorisation après la connexion.
- Le service du VPS envoie une notification pour chaque message non lu depuis
  plus d'une minute (une par conversation), puis purge les jetons invalides.
- Toucher la notification ouvre la conversation.
