#!/usr/bin/env bash
# ====================================================================
# Applique les migrations SQL du projet, dans l'ordre, une seule fois chacune.
#   bash ~/deploy/apply-migrations.sh ~/migrations
# Chaque fichier passe dans une transaction : en cas d'erreur, rien n'est
# appliqué pour ce fichier et le script s'arrête.
# Le suivi est stocké dans ops.applied_migrations (schéma non exposé par l'API).
# ====================================================================
set -euo pipefail

MIGRATIONS_DIR="${1:-$HOME/migrations}"
DB_CONTAINER="${DB_CONTAINER:-supabase-db}"
DB_USER="${DB_USER:-postgres}"

psql_db() {
  docker exec -i "$DB_CONTAINER" psql -v ON_ERROR_STOP=1 -U "$DB_USER" -d postgres "$@"
}

psql_db -q <<'SQL'
CREATE SCHEMA IF NOT EXISTS ops;
REVOKE ALL ON SCHEMA ops FROM PUBLIC, anon, authenticated;
CREATE TABLE IF NOT EXISTS ops.applied_migrations (
  name TEXT PRIMARY KEY,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
SQL

shopt -s nullglob
files=("$MIGRATIONS_DIR"/*.sql)
if [[ ${#files[@]} -eq 0 ]]; then
  echo "Aucune migration dans $MIGRATIONS_DIR" >&2
  exit 1
fi

for file in "${files[@]}"; do
  name="$(basename "$file")"
  if [[ "$name" =~ [^A-Za-z0-9._-] ]]; then
    echo "Nom de fichier refusé : $name" >&2
    exit 1
  fi
  already="$(psql_db -tA -c "SELECT 1 FROM ops.applied_migrations WHERE name = '$name'")"
  if [[ "$already" == "1" ]]; then
    echo "  déjà appliquée : $name"
    continue
  fi
  echo "==> $name"
  {
    echo "BEGIN;"
    # Retire l'éventuel BOM UTF-8 (fichiers enregistrés sous Windows)
    sed '1s/^\xEF\xBB\xBF//' "$file"
    echo
    echo "INSERT INTO ops.applied_migrations (name) VALUES ('$name');"
    echo "COMMIT;"
  } | psql_db -q
done

echo "Migrations à jour."
