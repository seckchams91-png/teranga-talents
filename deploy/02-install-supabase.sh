#!/usr/bin/env bash
# ====================================================================
# Étape 2 — Installation de Supabase auto-hébergé (Docker)
# À lancer en utilisateur normal (pas sudo), après reconnexion SSH :
#   bash ~/deploy/02-install-supabase.sh
# Variables modifiables : API_DOMAIN (défaut api.ttalent.pro),
#                         SITE_URL   (défaut https://ttalent.pro)
#
# S'appuie sur l'installeur officiel (docker/setup.sh) : il récupère la
# dernière version publiée « self-hosted » et génère tous les secrets.
# Ce script ajoute ensuite la configuration Teranga Talents.
# Ne pas relancer sur une installation existante.
# ====================================================================
set -euo pipefail

API_DOMAIN="${API_DOMAIN:-api.ttalent.pro}"
SITE_URL="${SITE_URL:-https://ttalent.pro}"
KIT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_NAME="supabase"
TARGET="$HOME/$PROJECT_NAME"
OVERRIDE="docker-compose.ttalent.yml"

if [[ -e "$TARGET" ]]; then
  echo "$TARGET existe déjà : installation interrompue pour ne pas écraser les secrets." >&2
  exit 1
fi

echo "==> Installeur officiel Supabase (version publiée la plus récente)"
SETUP="$(mktemp)"
curl -fsSL https://raw.githubusercontent.com/supabase/supabase/master/docker/setup.sh -o "$SETUP"
(cd "$HOME" && sh "$SETUP" -y --skip-deps --project-dir "$PROJECT_NAME")
rm -f "$SETUP"

cd "$TARGET"
chmod 600 .env

set_env() {
  local key="$1" value="$2"
  if grep -q "^${key}=" .env; then
    sed -i "s|^${key}=.*|${key}=${value}|" .env
  else
    printf '%s=%s\n' "$key" "$value" >> .env
  fi
}

get_env() { grep "^$1=" .env | head -1 | cut -d= -f2-; }

echo "==> URLs publiques et règles d'inscription"
set_env SUPABASE_PUBLIC_URL "https://$API_DOMAIN"
set_env API_EXTERNAL_URL "https://$API_DOMAIN/auth/v1"
set_env SITE_URL "$SITE_URL"
set_env PROXY_DOMAIN "$API_DOMAIN"
set_env POOLER_TENANT_ID "teranga"
set_env ENABLE_EMAIL_SIGNUP "true"
set_env ENABLE_EMAIL_AUTOCONFIRM "false"
set_env ENABLE_ANONYMOUS_USERS "false"
set_env ENABLE_PHONE_SIGNUP "false"

echo "==> Ports liés à 127.0.0.1 uniquement"
# COMPOSE_FILE est défini dans .env : un docker-compose.override.yml serait
# ignoré. Le fichier Teranga est donc ajouté explicitement à la liste.
cp "$KIT_DIR/$OVERRIDE" .
compose_files="$(get_env COMPOSE_FILE)"
compose_files="${compose_files:-docker-compose.yml}"
case ":$compose_files:" in
  *":$OVERRIDE:"*) ;;
  *) set_env COMPOSE_FILE "$compose_files:$OVERRIDE" ;;
esac
docker compose config -q

# Contrôle : aucun secret ne doit garder la valeur d'exemple
leftover=0
while IFS='=' read -r key example; do
  [[ "$key" =~ (PASSWORD|SECRET|_KEY|TOKEN) ]] || continue
  [[ -n "$example" ]] || continue
  if [[ "$(get_env "$key")" == "$example" ]]; then
    echo "    ATTENTION : $key garde sa valeur d'exemple, à remplacer dans $TARGET/.env"
    leftover=1
  fi
done < <(grep -E '^[A-Z_]+=' .env.example)

echo "==> Démarrage"
docker compose up -d

echo
echo "Supabase démarré dans $TARGET."
echo "Clé publique pour le front (VITE_SUPABASE_ANON_KEY) :"
echo "  $(get_env ANON_KEY)"
echo "Identifiants Studio : DASHBOARD_USERNAME / DASHBOARD_PASSWORD dans $TARGET/.env"
[[ $leftover -eq 0 ]] || echo "Des secrets d'exemple restent à remplacer (voir ci-dessus)."
