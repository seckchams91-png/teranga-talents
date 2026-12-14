# Teranga Talents — application mobile

**APK Android prêt :** [releases/Teranga-Talents-demo.apk](releases/Teranga-Talents-demo.apk). Version de test, signée avec la clé de débogage Android, à transférer sur un téléphone Android 7 ou plus récent.

**Aperçu PC :** double-cliquer sur `OUVRIR-APERCU.cmd`.

Cette application reprend les pages et les contextes métier du site depuis `../src`. Le dossier `mobile` possède sa propre entrée, ses styles, ses dépendances et ses projets natifs. Les sources du site et son déploiement public sont conservés.

## Ouvrir l’aperçu

Depuis ce dossier :

```powershell
npm install
npm run dev
```

Ouvrir l’adresse affichée, normalement `http://127.0.0.1:5175`. Le fichier `OUVRIR-APERCU.cmd` lance le serveur et ouvre automatiquement l’application dans votre navigateur par double-clic. `index.html` est une entrée Vite : il faut utiliser le serveur d’aperçu, plutôt que l’ouvrir directement.

Pour tester le paquet compilé : `npm run build`, puis `npm run preview` (`http://127.0.0.1:4175`). Ne pas copier ce paquet à la racine de ttalent.pro ; il s’agit d’une application séparée.

## Fonctionnalités

- Accueil dédié au téléphone, navigation basse, retours et menu de raccourcis.
- Fil, stories, scouting, passeports, comparaison, offres, boutiques, marketplace, agenda et espaces de compte partagés avec le site.
- Favoris, suivi et commentaires locaux ; données de démonstration clairement indiquées.
- Partage natif via Capacitor ; les liens partagés pointent vers le site public.
- Indicateur réseau et liens externes ouverts dans le navigateur système.
- Polices et médias locaux. Les pages empaquetées démarrent sans connexion ; les données serveur futures et les vidéos distantes nécessiteront Internet.
- Version web installable avec manifest et service worker. Après un premier chargement complet, les routes locales restent disponibles hors connexion. Le cache ne stocke ni API, ni requêtes POST, ni services externes. Les mises à jour sont activées au prochain redémarrage des onglets.
- Le monogramme TT existant est décliné dans les icônes Android/iOS et les écrans de démarrage.

L’impression PDF reste accessible dans l’aperçu navigateur. Dans l’application native, utiliser le partage de profil ; une impression native pourra être ajoutée séparément. Aucune notification push, connexion réelle, transaction ou candidature réelle n’est activée par cette version.

## Android

Projet : `android/` ; identifiant `pro.ttalent.mobile` ; Android 7 / API 24 minimum, compilation API 36.

```powershell
powershell -ExecutionPolicy Bypass -File scripts/setup-android.ps1
powershell -ExecutionPolicy Bypass -File scripts/build-android.ps1
```

Le premier script prépare le SDK (avec un JDK 21 ou le Java d’Android Studio déjà installé). Le second compile la partie web, synchronise les plugins et produit un APK de démonstration dans `releases/Teranga-Talents-demo.apk`.

`npm run android` ouvre le projet dans Android Studio. Le premier build télécharge Gradle et les dépendances Android. Il peut être nettement plus long que les suivants. L’APK debug est destiné aux tests sur un téléphone Android ; pour Google Play, il faudra une clé de signature de production, un AAB signé et une fiche de publication. Aucun compte store ni publication n’est créé automatiquement.

## iPhone / iPad

Projet Xcode : `ios/App/App.xcodeproj` (Swift Package Manager). Sur un Mac avec Xcode :

```sh
npm install
npm run ios
```

Choisir une équipe de signature puis un simulateur ou un iPhone dans Xcode. Les fichiers iOS peuvent être préparés sous Windows, mais leur compilation et leur signature nécessitent macOS/Xcode. Aucun IPA signé n’est annoncé depuis ce PC Windows.

## Backend

Copier `.env.example` vers `.env.local` et renseigner uniquement l’URL publique Supabase et sa clé publique `anon`. Ne jamais embarquer une clé `service_role`. Recompiler puis lancer `npx cap sync` après chaque modification d’environnement.

Les mêmes limites métier que le site s’appliquent : profils et données publics fictifs, stockage local par appareil, comptes démo temporaires, contacts des mineurs encadrés. Le stockage de l’application est distinct du stockage du navigateur du site ; les favoris ne sont pas automatiquement synchronisés entre les deux. L’intégration des vrais profils, des médias et des notifications dépend du backend.

Prévoir les origines natives autorisées côté API, et les liens de retour Auth avant d’activer la connexion réelle. Aucun lien universel Android/iOS n’est revendiqué tant que les fichiers d’association du domaine et le traitement des retours n’ont pas été configurés.

## Modifier et vérifier

- `src/MobileApp.tsx` : accueil et shell de navigation.
- `src/mobile.css` : styles limités à l’application.
- `src/native.ts` : pont de partage, navigateur externe et initialisation native.
- `scripts/build-offline.mjs` : cache web installable.
- `public/fonts/` : polices locales et licences OFL.
- `qa/` : captures et contrôles de cette application.

Après une modification : `npm run build`, puis `npx cap sync`. Les sources React du site sont réutilisées : conserver le projet parent lors du déplacement ou de la transmission du dossier `mobile`.

## Références

Capacitor : https://capacitorjs.com/docs/getting-started/environment-setup
SDK Android : https://developer.android.com/tools/sdkmanager
Les dépendances du code et leurs licences figurent dans `THIRD-PARTY-NOTICES.md` et les fichiers LICENSE des paquets npm. Les polices Outfit et Barlow Condensed sont sous SIL Open Font License.

## Outils installés sur ce PC

Android Studio 2026.2, SDK Android API 36, Build Tools 35/36, Platform Tools et Gradle 8.14.3 sont préparés pour ce projet. Java 21 est disponible dans l’espace utilisateur `AppData/Local/TerangaTools/JDK21/`. Android Studio récent embarque aussi Java 25 ; Gradle du projet doit utiliser Java 21, déjà sélectionné dans les réglages locaux et les scripts de compilation.

Les nouvelles variables d’environnement utilisateur sont visibles dans les nouveaux terminaux. Les scripts du projet recherchent également Java explicitement. Ne pas distribuer `android/local.properties` ni les caches `.gradle/`, qui sont propres à cette machine.

## Contrôles réalisés

48 vérifications de mise en page (360/390/430/768 px, dont l’espace structure), sans débordement ni erreur JavaScript. Navigation, filtres, stories, favoris, suivi après rechargement, compte de démonstration, menu clavier/focus et préférence de mouvement réduit vérifiés. Rechargement hors connexion et route du Fil chargée à la demande vérifiés dans la version web installable.

Le paquet Android est compilé et sa signature APK vérifiée. Aucun téléphone Android n’était connecté lors de la préparation : aucun test physique n’est revendiqué. Les fonctions natives de partage et de navigation devront être essayées sur téléphone avant une diffusion publique. Le projet iOS est généré et synchronisé, mais n’est pas compilé ni signé sous Windows.

L’audit npm du nouveau dossier mobile ne signale aucune vulnérabilité au moment de sa création. Il ne remplace pas un audit du futur backend ou de l’ensemble du site parent.
