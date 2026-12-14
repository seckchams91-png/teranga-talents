#!/usr/bin/env bash
# ====================================================================
# Étape 1 — Préparation du VPS (Ubuntu 24.04 LTS, OVH)
# À lancer UNE fois, avec sudo, depuis l'utilisateur créé par OVH (ubuntu) :
#   sudo bash ~/deploy/01-bootstrap.sh
# Installe : mises à jour automatiques, pare-feu, fail2ban, Docker, Caddy.
# Durcit SSH (clé obligatoire) seulement si une clé SSH est déjà en place.
# ====================================================================
set -euo pipefail

if [[ $EUID -ne 0 ]]; then
  echo "Lancer avec sudo : sudo bash $0" >&2
  exit 1
fi

TARGET_USER="${SUDO_USER:-ubuntu}"
TARGET_HOME="$(getent passwd "$TARGET_USER" | cut -d: -f6)"
export DEBIAN_FRONTEND=noninteractive

echo "==> Mises à jour système"
apt-get update
apt-get -y upgrade
apt-get install -y ca-certificates curl gnupg git jq openssl ufw fail2ban ffmpeg \
  unattended-upgrades rclone debian-keyring debian-archive-keyring apt-transport-https
dpkg-reconfigure -f noninteractive unattended-upgrades

echo "==> Docker (dépôt officiel)"
if ! command -v docker >/dev/null; then
  install -m 0755 -d /etc/apt/keyrings
  curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
  chmod a+r /etc/apt/keyrings/docker.asc
  echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
    > /etc/apt/sources.list.d/docker.list
  apt-get update
  apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
fi
usermod -aG docker "$TARGET_USER"

echo "==> Caddy (reverse proxy + certificats HTTPS automatiques)"
if ! command -v caddy >/dev/null; then
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' \
    | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' \
    > /etc/apt/sources.list.d/caddy-stable.list
  apt-get update
  apt-get install -y caddy
fi

echo "==> Pare-feu : seuls SSH, HTTP et HTTPS sont ouverts"
# Attention : Docker contourne ufw pour les ports publiés. Tous les ports
# Supabase sont donc liés à 127.0.0.1 (voir docker-compose.ttalent.yml).
ufw default deny incoming
ufw default allow outgoing
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable

echo "==> fail2ban (protection SSH contre le bruteforce)"
systemctl enable --now fail2ban

echo "==> Durcissement SSH"
if [[ -s "$TARGET_HOME/.ssh/authorized_keys" ]]; then
  # Préfixe 00- : sshd garde la PREMIÈRE valeur lue, et l'image Ubuntu fournit
  # 50-cloud-init.conf qui peut réactiver les mots de passe.
  cat > /etc/ssh/sshd_config.d/00-hardening.conf <<'CONF'
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitRootLogin no
CONF
  sshd -t
  systemctl reload ssh
  echo "    Connexion par mot de passe désactivée (clé SSH obligatoire)."
else
  echo "    AUCUNE clé SSH trouvée dans $TARGET_HOME/.ssh/authorized_keys :"
  echo "    mots de passe laissés actifs. Ajouter une clé (ssh-copy-id) puis relancer ce script."
fi

echo
echo "Terminé. Se déconnecter puis se reconnecter pour que le groupe docker soit pris en compte."
