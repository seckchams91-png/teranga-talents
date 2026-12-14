# Déploiement backend — VPS OVH (VPS-3)

Architecture cible :

```
ttalent.pro         OVH mutualisé  → front React (contenu de dist/, envoyé par FileZilla)
api.ttalent.pro     VPS-3          → Caddy (HTTPS) → Supabase (Auth, API, Storage, Realtime)
                                      Postgres et Studio : jamais exposés sur Internet
```

Fichiers du kit :

| Fichier | Rôle |
|---|---|
| `01-bootstrap.sh` | Prépare le serveur : mises à jour, pare-feu, fail2ban, Docker, Caddy, SSH par clé |
| `02-install-supabase.sh` | Installe Supabase via l'installeur officiel (dernière version publiée, secrets générés), applique la configuration Teranga, démarre les conteneurs |
| `docker-compose.ttalent.yml` | Limite les ports Supabase publiés à `127.0.0.1` (ajouté à `COMPOSE_FILE`) |
| `Caddyfile` | HTTPS automatique pour `api.ttalent.pro`, n'expose que les API |
| `apply-migrations.sh` | Applique `supabase/migrations/*.sql` dans l'ordre, une seule fois |
| `backup.sh` | Sauvegarde quotidienne base + fichiers, rotation 14 jours |

---

## 0. Commande du VPS

- **Système** : Ubuntu 24.04 LTS (les scripts sont écrits pour cette version).
- **Localisation** : un datacenter en France si proposé (latence la plus faible depuis Dakar).
- **Clé SSH** : en créer une sur votre PC avant de commander, et la renseigner à la commande si OVH le propose.

  ```bash
  ssh-keygen -t ed25519 -C "ttalent-vps"
  ```

  La clé publique est dans `C:\Users\HP\.ssh\id_ed25519.pub`.

## 1. DNS

Dans l'espace client OVH → Noms de domaine → `ttalent.pro` → Zone DNS, ajouter :

| Type | Sous-domaine | Cible |
|---|---|---|
| A | `api` | adresse IPv4 du VPS |

Ne pas toucher aux entrées existantes de `ttalent.pro` (le front reste sur le mutualisé). La propagation prend de quelques minutes à quelques heures.

## 2. Envoyer le kit sur le VPS

Depuis le dossier du projet, sur votre PC :

```bash
scp -r deploy supabase/migrations supabase/tests ubuntu@IP_DU_VPS:~/
```

Si OVH ne vous a pas demandé de clé à la commande, l'ajouter maintenant (mot de passe reçu par e-mail) :

```bash
ssh-copy-id ubuntu@IP_DU_VPS
```

Sous Windows sans `ssh-copy-id`, copier le contenu de `id_ed25519.pub` dans `~/.ssh/authorized_keys` sur le VPS.

## 3. Préparer le serveur

```bash
ssh ubuntu@IP_DU_VPS
sudo bash ~/deploy/01-bootstrap.sh
exit
```

Avant de fermer la session, ouvrir une **deuxième** connexion SSH pour vérifier que l'accès par clé fonctionne.

## 4. Installer Supabase

```bash
ssh ubuntu@IP_DU_VPS
bash ~/deploy/02-install-supabase.sh
```

Le script lance l'installeur officiel `setup.sh` de Supabase, puis règle les URLs `ttalent.pro`, désactive l'inscription anonyme et par téléphone, et ferme les ports. Il affiche la clé `ANON_KEY` à mettre dans le front (étape 8). Tous les secrets sont dans `~/supabase/.env` (lisible par vous seul). **Les copier dans un gestionnaire de mots de passe** : sans `JWT_SECRET` et `POSTGRES_PASSWORD`, une restauration est impossible.

Vérifier que rien d'autre que SSH, HTTP et HTTPS n'écoute sur l'extérieur :

```bash
sudo ss -tlnp | grep -v '127.0.0.1'
```

Seuls les ports 22, 80 et 443 doivent apparaître (plus `::1` / `127.0.0.53`, internes).

## 5. Activer HTTPS

```bash
sudo cp ~/deploy/Caddyfile /etc/caddy/Caddyfile
sudo systemctl reload caddy
curl -i https://api.ttalent.pro/auth/v1/health
```

Le certificat est obtenu automatiquement dès que le DNS de l'étape 1 pointe vers le VPS. Une réponse JSON de `auth/v1/health` (même 401 « No API key ») confirme que la chaîne fonctionne.

## 6. Créer le schéma de la base

```bash
bash ~/deploy/apply-migrations.sh ~/migrations
```

Puis lancer la suite de tests de sécurité RLS (elle s'annule elle-même par `ROLLBACK`) :

```bash
docker exec -i supabase-db psql -v ON_ERROR_STOP=1 -U supabase_admin -d postgres < ~/tests/rls_security_tests.sql
```

Chaque test doit afficher `REUSSI`. Le fichier `supabase/seed.sql` n'est **pas** à appliquer en l'état : il crée des profils sans comptes `auth.users` et échoue.

## 7. E-mails d'inscription (SMTP)

La confirmation d'adresse e-mail est activée. Créer une adresse (ex. `noreply@ttalent.pro`) dans l'offre e-mail OVH, puis renseigner dans `~/supabase/.env` :

```
SMTP_ADMIN_EMAIL=noreply@ttalent.pro
SMTP_HOST=ssl0.ovh.net
SMTP_PORT=587
SMTP_USER=noreply@ttalent.pro
SMTP_PASS=mot_de_passe_de_la_boite
SMTP_SENDER_NAME=Teranga Talents
```

Vérifier les paramètres exacts dans l'espace client OVH (rubrique E-mails), puis :

```bash
cd ~/supabase && docker compose up -d
```

## 8. Brancher le front

Sur votre PC, créer `.env.production.local` à la racine du projet (ignoré par git) :

```
VITE_SUPABASE_URL=https://api.ttalent.pro
VITE_SUPABASE_ANON_KEY=la_clé_ANON_KEY_affichée_à_l_étape_4
```

La clé `anon` est publique par conception ; la sécurité repose sur les politiques RLS. Ne **jamais** mettre `SERVICE_ROLE_KEY` dans le front.

```bash
npx vite build
```

Envoyer ensuite le **contenu** de `dist/` (dont `.htaccess`) à la racine du mutualisé avec FileZilla, et supprimer l'ancien dossier `assets/standalone/`.

## 9. Sauvegardes

Tester une première fois à la main :

```bash
bash ~/deploy/backup.sh
ls -lh ~/backups
```

Puis planifier (`crontab -e`) :

```
0 3 * * * $HOME/deploy/backup.sh >> $HOME/backups/backup.log 2>&1
```

La sauvegarde OVH incluse ne garde que les dernières 24 h : une erreur découverte le surlendemain n'est plus récupérable. Pour une copie hors du VPS, configurer un stockage objet (OVH Object Storage, compatible S3) avec `rclone config`, puis ajouter `RCLONE_REMOTE=nom_du_remote:bucket` devant la commande du cron.

**Restaurer** (à tester au moins une fois, de préférence sur une copie) :

```bash
docker exec -i supabase-db pg_restore -U postgres -d postgres --clean --if-exists < ~/backups/db_AAAA-MM-JJ_HHMM.dump
```

## 10. Outils base de données

Studio et Postgres ne sont accessibles que par tunnel SSH :

```bash
ssh -L 8000:127.0.0.1:8000 -L 5432:127.0.0.1:5432 ubuntu@IP_DU_VPS
```

Tant que cette session est ouverte, sur votre PC :

- **Supabase Studio** : http://localhost:8000 — identifiants `DASHBOARD_USERNAME` / `DASHBOARD_PASSWORD` de `~/supabase/.env`.
- **DBeaver / pgAdmin** : hôte `localhost`, port `5432`, base `postgres`, utilisateur `postgres.teranga`, mot de passe `POSTGRES_PASSWORD`.

## 11. Vidéos des talents (envoi direct)

Les talents envoient leurs vidéos depuis leur téléphone (300 Mo max). Le service `video-worker.sh` les convertit en MP4 H.264 720p (3 min max, léger pour les forfaits mobiles), crée une miniature et supprime l'original. Les fichiers restent privés : le public ne les voit qu'après validation par un admin sur `/admin/moderation`.

Une fois (après avoir copié le dossier `deploy` et les migrations sur le VPS) :

```bash
sudo apt install -y ffmpeg
cp ~/deploy/docker-compose.ttalent.yml ~/supabase/
cd ~/supabase && docker compose up -d
docker compose config | grep FILE_SIZE_LIMIT    # doit afficher 314572800
bash ~/deploy/apply-migrations.sh ~/migrations
sudo cp ~/deploy/teranga-video-worker.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now teranga-video-worker
journalctl -u teranga-video-worker -f           # Ctrl+C pour quitter
```

Donner le rôle admin à un compte (modération) :

```bash
docker exec -i supabase-db psql -U postgres -c "UPDATE public.profiles SET role='admin' WHERE id=(SELECT id FROM auth.users WHERE email='adresse@exemple.com');"
```

Surveiller le disque : `df -h /`. Une minute de vidéo convertie pèse environ 15 à 25 Mo. Quand le disque approche de 80 %, passer le stockage sur un stockage objet (OVH Object Storage, compatible S3).

## Mises à jour

- Système : automatiques (`unattended-upgrades`).
- Supabase : `cd ~/supabase && docker compose pull && docker compose up -d`, après une sauvegarde.
- Nouvelle migration : la déposer dans `~/migrations` et relancer `apply-migrations.sh`.

## Avant le lancement public

- Retirer `<meta name="robots" content="noindex, nofollow">` de `index.html`.
- Données de mineurs : vérifier les obligations de déclaration auprès de la CDP (loi sénégalaise 2008-12 sur les données personnelles).
- Vidéos : les 100 Go du VPS se rempliront vite. Brancher le stockage Supabase sur un stockage objet S3 avant d'ouvrir l'envoi de vidéos.
