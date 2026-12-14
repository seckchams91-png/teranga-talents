#!/usr/bin/env bash
set -euo pipefail
cd "$HOME/traffic-release"
psql_db() { docker exec -i supabase-db psql -X -v ON_ERROR_STOP=1 -U postgres -d postgres "$@"; }
# All test visits and schema changes in this first transaction are rolled back.
{ printf 'BEGIN;\n'; sed '1s/^\xEF\xBB\xBF//' 20260912000022_site_traffic.sql; printf '\n'; sed '1s/^\xEF\xBB\xBF//' site_traffic.sql | tail -n +2; } | psql_db -q
printf 'Tests SQL valides. Activation du suivi.\n'
{ printf 'BEGIN;\n'; sed '1s/^\xEF\xBB\xBF//' 20260912000022_site_traffic.sql; printf '\nCOMMIT;\n'; } | psql_db -q
mkdir -p "$HOME/deploy"
cat > "$HOME/deploy/cleanup-traffic.sh" <<'CLEAN'
#!/usr/bin/env bash
set -euo pipefail
docker exec supabase-db psql -X -v ON_ERROR_STOP=1 -U postgres -d postgres -c "DELETE FROM ops.site_visits WHERE day < (now() AT TIME ZONE 'Africa/Dakar')::date - 89;" >/dev/null
CLEAN
chmod 700 "$HOME/deploy/cleanup-traffic.sh"
if command -v crontab >/dev/null; then
 existing="$(crontab -l 2>/dev/null || true)"
 if ! printf '%s\n' "$existing" | grep -Fq 'deploy/cleanup-traffic.sh'; then
 { printf '%s\n' "$existing"; printf '25 3 * * * bash %s/deploy/cleanup-traffic.sh\n' "$HOME"; } | crontab -
 fi
 printf 'Purge quotidienne active.\n'
else
 printf 'ATTENTION : cron absent, purge automatique à configurer.\n'
fi
printf 'Statistiques serveur actives.\n'
