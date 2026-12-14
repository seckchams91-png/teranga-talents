#!/usr/bin/env bash
# ====================================================================
# Sauvegarde quotidienne : base Postgres + fichiers du stockage Supabase.
# Complète la sauvegarde OVH (qui ne garde que les dernières 24 h).
#   bash ~/deploy/backup.sh
# Cron conseillé (crontab -e) :
#   0 3 * * * $HOME/deploy/backup.sh >> $HOME/backups/backup.log 2>&1
# Copie hors du VPS si RCLONE_REMOTE est défini (ex. ovh-s3:teranga-backups).
# ====================================================================
set -euo pipefail

BACKUP_DIR="${BACKUP_DIR:-$HOME/backups}"
KEEP_DAYS="${KEEP_DAYS:-14}"
RCLONE_REMOTE="${RCLONE_REMOTE:-}"
SUPABASE_DIR="${SUPABASE_DIR:-$HOME/supabase}"
DB_CONTAINER="${DB_CONTAINER:-supabase-db}"
DB_USER="${DB_USER:-postgres}"

umask 077
mkdir -p "$BACKUP_DIR"
stamp="$(date +%F_%H%M)"

echo "[$(date -Is)] Sauvegarde $stamp"

# Écriture dans un fichier temporaire : pas de sauvegarde tronquée en cas d'échec
docker exec "$DB_CONTAINER" pg_dump -U "$DB_USER" -d postgres -Fc > "$BACKUP_DIR/db_$stamp.dump.tmp"
mv "$BACKUP_DIR/db_$stamp.dump.tmp" "$BACKUP_DIR/db_$stamp.dump"

if [[ -d "$SUPABASE_DIR/volumes/storage" ]]; then
  tar -czf "$BACKUP_DIR/storage_$stamp.tar.gz" -C "$SUPABASE_DIR/volumes" storage
fi

find "$BACKUP_DIR" -maxdepth 1 -type f \( -name 'db_*.dump' -o -name 'storage_*.tar.gz' \) \
  -mtime +"$KEEP_DAYS" -delete

if [[ -n "$RCLONE_REMOTE" ]]; then
  rclone copy "$BACKUP_DIR" "$RCLONE_REMOTE" --include 'db_*.dump' --include 'storage_*.tar.gz'
fi

echo "[$(date -Is)] OK ($(du -sh "$BACKUP_DIR" | cut -f1) au total)"
