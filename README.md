# TERANGA TALENTS — prototype premium

`index.html` reste le point d’entrée. Il charge désormais l’application React existante, dont les sources sont éditables, au lieu de l’export JavaScript compilé.

## Audit et choix retenus

Le dossier contenait deux implémentations : un export autonome compilé et une application React / TypeScript / Vite avec routes, contextes, services Supabase et migrations SQL. La refonte réutilise cette dernière pour conserver une architecture maintenable.

Conservés : données historiques, routes de profils, fil sportif, espaces structures, édition de structure, publication locale d’offres, gestion des candidatures et listes de scouting, intégration Supabase et protections de routes. L’ancien export reste dans `assets/teranga-talents.js` et `.css` comme référence ; il n’est plus chargé.

## Organisation

- `src/premium/Home.tsx` : narration de la homepage et sections.
- `src/premium/data.ts` : jeux de données fictifs, disciplines et types multisports.
- `src/premium/ui.tsx`, `cards.tsx`, `Navigation.tsx` : composants réutilisables.
- `Search.tsx`, `Passport.tsx`, `Opportunities.tsx`, `Market.tsx`, `Other.tsx`, `Account.tsx` : pages et interactions.
- `src/premium/premium.css` : identité, responsive et préférences de mouvement réduit.
- `src/context/` : états partagés conservés et favoris locaux.
- `assets/*.webp` : médias optimisés, générés pour le prototype.

## Ouvrir et compiler

- `npm run dev` : aperçu local Vite.
- `npm run build` : vérification TypeScript puis génération de `dist/`.
- `npm run preview` : aperçu de la version compilée.

Le site emploie les routes navigateur habituelles. Un hébergement devra rediriger les routes d’application vers `index.html`. L’ouverture directe du fichier par double-clic n’exécute pas les sources TypeScript ; utiliser l’aperçu ou publier le dossier compilé.

## Limites de la démonstration

Personnes, portraits, performances, badges, structures, offres, produits et prix sont des exemples. Aucune certification réelle n’est revendiquée. Aucune commande, transaction, demande de contact ou demande partenaire n’est envoyée. Aucun partenaire réel n’est associé à la refonte.

Les favoris et candidatures démo restent dans le stockage local du navigateur, avec possibilité de suppression depuis la page Confidentialité. Les comptes et modifications de profil démo sont temporaires à la session React ; les mots de passe ne sont pas conservés dans ce stockage.

Les médias vidéo sont prêts pour des liens réels. Les profils de démonstration n’inventent pas de vidéo. Les aperçus silencieux n’existent que lorsqu’un média MP4/WebM est renseigné et ne se déclenchent que sur un appareil à survol, sans préférence de mouvement réduit.

L’authentification existante peut utiliser Supabase via les variables de `.env.example`. Un échec d’authentification distante n’ouvre plus un compte de démonstration. La mise en production devra encore relier les nouveaux modèles de données multisports, le stockage vidéo, les vérifications et les contacts autorisés à des services persistants, avec contrôle d’accès côté serveur.

## Suite recommandée

1. Valider les parcours avec sportifs, parents et recruteurs.
2. Remplacer les contenus fictifs par des profils et médias autorisés.
3. Étendre le modèle backend pour les performances multisports et les offres partenaires.
4. Mettre en place les vérifications documentées et la protection des mineurs.
5. Connecter les formulaires et la messagerie, puis préparer l’ouverture publique.

Les contrôles visuels et fonctionnels locaux produisent leurs captures et leur rapport dans `qa/`.

## Vérifications effectuées

- Compilation TypeScript et Vite réussie, sans avertissement de taille de fichiers.
- 75 contrôles de pages sur 360, 390, 430, 768 et 1440 px ; aucun débordement horizontal.
- Contrôles complémentaires du fil sportif et de l’espace structures aux mêmes cinq largeurs.
- 48 liens de la homepage vérifiés.
- Filtres multisports, états vides, favoris persistants, inscription, édition de profil, vidéo par lien et candidature démo testés.
- Édition d’une structure et publication locale d’une offre testées jusque dans leur nouvelle fiche publique.
- Navigation au clavier, focus du menu mobile et préférence de mouvement réduit vérifiés.

Les scripts de contrôle sont regroupés dans `qa/`. Ils utilisent le navigateur Playwright déjà disponible sur cette machine et nécessitent un aperçu local sur le port indiqué dans chaque script. Les captures finales sont `qa/home-final-1440.png` et `qa/home-final-390.png`.
- Version compilée vérifiée : accueil, profils, offres, marketplace et structures accessibles par leurs liens directs, sans erreur JavaScript ni média manquant. Captures de cette version dans `qa/production-desktop.png` et `qa/production-mobile.png`.

Ouverture directe : double-cliquer sur index.html à la racine. Garder le dossier assets à côté. Les sources restent dans src ; npm run build actualise aussi la version locale (npm run build:standalone pour cette version seule). En ouverture file://, les liens utilisent # pour naviguer sans serveur.

## Passe produit V2.1

La direction premium et le hero allégé sont conservés. Le Fil réutilise `/feed` et les entrées de `src/data/feed.ts`, adaptées dans `src/pages/FeedPage.tsx`. Aucun second système de publication n’est créé. Les dix types de publications et cinq stories sont des démonstrations ; aucune vidéo réelle n’est fournie pour ces nouveaux contenus.

Les likes, commentaires, publications enregistrées, suivis et sélection de comparaison sont conservés sur l’appareil. La page de confidentialité permet d’effacer ces données. Les favoris existants restent dans leur contexte initial. Le type `FutureNotification` prépare les quatre événements futurs, sans abonnement push ni transport de notifications.

Les nouvelles routes sont `/comparer`, `/boutiques`, `/boutique/:slug` et `/evenements`. La comparaison accepte au maximum quatre talents. L’agenda propose huit catégories et des filtres discipline, ville, date et type. Les boutiques utilisent les vendeurs du catalogue existant. Les contacts restent simulés.

Le passeport conserve ses vidéos, statistiques, parcours, documents, recommandations, confiance et contact. Son impression/PDF est une fiche dédiée, sans documents privés ni coordonnées directes de mineurs. Les échanges avec un mineur restent destinés au représentant légal.

Les modèles distinguent `demo`, `verified`, `source` et `verificationStatus`. Une vérification de démonstration n’est jamais une certification réelle. Les sources historiques restent adaptées sans modification de la logique métier du backend.

Les images importées par la version double-clic sont maintenant copiées dans `assets/standalone/media/` ; elles ne sont plus incorporées en base64 dans `app.js`. Le hero actif est un WebP de 333 550 octets, contre 2 329 334 octets pour le PNG. Les fichiers PNG sources sont conservés pour les futures éditions. Le bundle serveur conserve le chargement différé du Fil et du tableau de bord.

Les contrôles V2.1 et leurs résultats sont dans `qa/verify-v21*.cjs` et `qa/v21-*.json`. Les rapports distinguent tests du prototype local, données simulées et fonctions nécessitant un backend. Ne pas confondre les captures historiques avec le rendu courant.

Priorités backend : authentification réelle et rôles, stockage/modération des publications et médias, consentement du représentant légal, provenance des performances et vérifications, synchronisation des favoris/suivis/commentaires, notifications autorisées, catalogue des boutiques et agenda alimentés par des sources validées.
