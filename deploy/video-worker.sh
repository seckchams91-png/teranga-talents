#!/usr/bin/env bash
# ====================================================================
# Conversion des vidéos envoyées par les talents (service systemd).
# Prend chaque envoi « uploaded », le convertit en MP4 H.264 720p (3 min
# max, léger pour les forfaits mobiles) avec une miniature, l'enregistre
# dans le bucket privé « videos », puis supprime l'original.
# Efface aussi les fichiers des vidéos supprimées (ops.video_cleanup).
# Une seule conversion à la fois, en priorité basse, pour ne pas ralentir
# l'API.
# ====================================================================
set -uo pipefail

ENV_FILE="${ENV_FILE:-$HOME/supabase/.env}"
API="${API:-http://127.0.0.1:8000/storage/v1}"
MAX_SECONDS="${MAX_SECONDS:-180}"
POLL_SECONDS="${POLL_SECONDS:-15}"

KEY="$(grep -E '^SERVICE_ROLE_KEY=' "$ENV_FILE" | head -1 | cut -d= -f2-)"
[[ -n "$KEY" ]] || { echo "SERVICE_ROLE_KEY introuvable dans $ENV_FILE" >&2; exit 1; }
command -v ffmpeg >/dev/null || { echo "ffmpeg manquant : sudo apt install -y ffmpeg" >&2; exit 1; }

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

UUID_RE='^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
RAW_RE='^[0-9a-f-]{36}/[A-Za-z0-9_-]{8,64}\.(mp4|mov|webm|m4v|3gp|mkv)$'
AUTH=(-H "apikey: $KEY" -H "Authorization: Bearer $KEY")

sql() {
  docker exec -i supabase-db psql -U postgres -d postgres -qAt -F $'\t' \
    -v ON_ERROR_STOP=1 -c "$1"
}

storage_delete() { # bucket chemin
  curl -fsS -X DELETE "${AUTH[@]}" -H 'Content-Type: application/json' \
    --data "$(jq -nc --arg p "$2" '{prefixes: [$p]}')" \
    "$API/object/$1" >/dev/null
}

storage_upload() { # bucket chemin fichier type
  curl -fsS -X POST "${AUTH[@]}" -H "Content-Type: $4" -H 'x-upsert: true' \
    --data-binary @"$3" "$API/object/$1/$2" >/dev/null
}

fail() { # id message (messages internes uniquement)
  sql "UPDATE public.talent_videos SET processing_status = 'failed',
       processing_error = '${2//\'/\'\'}' WHERE id = '$1'" >/dev/null
  echo "$(date -Is) échec $1 : $2"
}

process_one() {
  local row id talent raw
  row="$(sql "UPDATE public.talent_videos SET processing_status = 'processing'
              WHERE id = (SELECT id FROM public.talent_videos
                          WHERE processing_status = 'uploaded'
                          ORDER BY created_at LIMIT 1
                          FOR UPDATE SKIP LOCKED)
              RETURNING id, talent_id, storage_path")" || return 1
  [[ -n "$row" ]] || return 1
  IFS=$'\t' read -r id talent raw <<<"$row"
  if ! [[ $id =~ $UUID_RE && $talent =~ $UUID_RE && $raw =~ $RAW_RE ]]; then
    [[ $id =~ $UUID_RE ]] && fail "$id" "Chemin de fichier invalide."
    return 0
  fi

  local src="$WORK/source" out="$WORK/out.mp4" thumb="$WORK/thumb.jpg"
  rm -f "$src" "$out" "$thumb"
  if ! curl -fsS "${AUTH[@]}" -o "$src" "$API/object/video-uploads/$raw"; then
    fail "$id" "Fichier envoyé introuvable."
    return 0
  fi

  # Petit côté ramené à 720 px max (paysage comme portrait), dimensions
  # paires ; la rotation du téléphone est appliquée automatiquement.
  if ! nice -n 10 ffmpeg -nostdin -loglevel error -y -i "$src" -t "$MAX_SECONDS" \
      -vf "scale='if(gt(iw,ih),-2,trunc(min(720,iw)/2)*2)':'if(gt(iw,ih),trunc(min(720,ih)/2)*2,-2)'" \
      -c:v libx264 -preset veryfast -crf 26 -profile:v main -pix_fmt yuv420p \
      -threads 2 -c:a aac -b:a 96k -ac 2 -movflags +faststart "$out"; then
    fail "$id" "Format de vidéo non pris en charge."
    storage_delete video-uploads "$raw" || true
    return 0
  fi

  nice -n 10 ffmpeg -nostdin -loglevel error -y -ss 1 -i "$out" -frames:v 1 \
    -vf scale=640:-2 "$thumb" 2>/dev/null
  [[ -s "$thumb" ]] || nice -n 10 ffmpeg -nostdin -loglevel error -y -i "$out" \
    -frames:v 1 -vf scale=640:-2 "$thumb" 2>/dev/null

  local duration
  duration="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out" | cut -d. -f1)"
  [[ $duration =~ ^[0-9]+$ ]] || duration=NULL

  local base="$talent/$id" thumb_sql=NULL
  if ! storage_upload videos "$base.mp4" "$out" video/mp4; then
    fail "$id" "Enregistrement de la vidéo convertie impossible."
    return 0
  fi
  if [[ -s "$thumb" ]] && storage_upload videos "$base.jpg" "$thumb" image/jpeg; then
    thumb_sql="'$base.jpg'"
  fi

  local updated
  updated="$(sql "UPDATE public.talent_videos SET processing_status = 'ready',
                  processing_error = NULL, storage_path = '$base.mp4',
                  thumbnail_path = $thumb_sql, duration_seconds = $duration
                  WHERE id = '$id' AND processing_status = 'processing'
                  RETURNING id")"
  storage_delete video-uploads "$raw" || true
  if [[ -z "$updated" ]]; then
    # Vidéo supprimée pendant la conversion.
    storage_delete videos "$base.mp4" || true
    storage_delete videos "$base.jpg" || true
    return 0
  fi
  echo "$(date -Is) prête : $id ($(du -h "$out" | cut -f1))"
  return 0
}

# --------------------------------------------------------------------
# E-mail récapitulatif aux administrateurs (SMTP de ~/supabase/.env)
# --------------------------------------------------------------------
env_val() {
  grep -E "^$1=" "$ENV_FILE" | head -1 | cut -d= -f2- | sed -e 's/^"//' -e 's/"$//'
}
SMTP_HOST="$(env_val SMTP_HOST)"
SMTP_PORT="$(env_val SMTP_PORT)"
SMTP_USER="$(env_val SMTP_USER)"
SMTP_PASS="$(env_val SMTP_PASS)"
SMTP_FROM="$(env_val SMTP_ADMIN_EMAIL)"
SMTP_NAME="$(env_val SMTP_SENDER_NAME)"
SITE="$(env_val SITE_URL)"
SITE="${SITE:-https://ttalent.pro}"
NEXT_NOTIFY=0

mime_word() { printf '=?UTF-8?B?%s?=' "$(printf '%s' "$1" | base64 -w0)"; }
curl_quote() { printf '%s' "$1" | sed -e 's/\\/\\\\/g' -e 's/"/\\"/g'; }

valid_email() { [[ $1 =~ ^[^[:space:]@\<\>,\"\']+@[^[:space:]@\<\>,\"\']+$ ]]; }
clean_sql() { printf "regexp_replace(COALESCE(%s, ''), '[[:cntrl:]]+', ' ', 'g')" "$1"; }

# send_mail "dest1,dest2" "sujet" "corps"  (retourne 1 si rien n'est parti)
send_mail() {
  [[ -n "$SMTP_HOST" && -n "$SMTP_FROM" ]] || return 1
  local rcpt=() to="" e dest
  IFS=',' read -ra dest <<<"$1"
  for e in "${dest[@]}"; do
    valid_email "$e" || continue
    rcpt+=(--mail-rcpt "$e")
    to+="${to:+, }$e"
  done
  (( ${#rcpt[@]} )) || return 1
  local msg="$WORK/mail.txt"
  {
    printf 'From: %s <%s>\r\n' "$(mime_word "${SMTP_NAME:-Teranga Talents}")" "$SMTP_FROM"
    printf 'To: %s\r\n' "$to"
    printf 'Subject: %s\r\n' "$(mime_word "$2")"
    printf 'Date: %s\r\n' "$(date -R)"
    printf 'Message-ID: <%s.%s@%s>\r\n' "$(date +%s)" "$RANDOM" "${SMTP_FROM#*@}"
    printf 'MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\n'
    printf 'Content-Transfer-Encoding: 8bit\r\n\r\n'
    printf '%s' "${3//$'\n'/$'\r\n'}"
    printf -- '\r\n\r\n-- \r\nMessage automatique de Teranga Talents · %s\r\n' "$SITE"
  } >"$msg"
  local scheme=smtp
  [[ "$SMTP_PORT" == 465 ]] && scheme=smtps
  # Identifiants passés par l'entrée standard (absents de la liste des processus).
  printf 'user = "%s:%s"\n' "$(curl_quote "$SMTP_USER")" "$(curl_quote "$SMTP_PASS")" |
    curl -sS -K - --ssl-reqd --url "$scheme://$SMTP_HOST:${SMTP_PORT:-587}" \
      --mail-from "$SMTP_FROM" "${rcpt[@]}" -T "$msg"
}

mail_failed() {
  NEXT_NOTIFY=$(( $(date +%s) + 600 ))
  echo "$(date -Is) échec d'envoi d'e-mail ($1), nouvel essai dans 10 min" >&2
}

# Nouvelles vidéos publiées -> administrateurs (modération a posteriori).
notify_admins() {
  local rows admins
  rows="$(sql "SELECT v.id, $(clean_sql v.title), $(clean_sql p.display_name)
               FROM public.talent_videos v
               JOIN public.talent_profiles t ON t.id = v.talent_id
               LEFT JOIN public.profiles p ON p.id = t.user_id
               WHERE v.moderation_status IN ('pending', 'approved')
                 AND v.processing_status = 'ready'
                 AND v.admin_notified_at IS NULL
               ORDER BY v.created_at LIMIT 50")" || return 0
  [[ -n "$rows" ]] || return 0
  admins="$(sql "SELECT string_agg(u.email, ',') FROM auth.users u
                 JOIN public.profiles p ON p.id = u.id
                 WHERE p.role = 'admin' AND u.email IS NOT NULL")" || return 0
  [[ -n "$admins" ]] || return 0

  local ids="" list="" count=0 id title who
  while IFS=$'\t' read -r id title who; do
    [[ $id =~ $UUID_RE ]] || continue
    ids+="'$id',"
    list+="- $title (${who:-Talent})"$'\n'
    count=$((count + 1))
  done <<<"$rows"
  (( count )) || return 0

  if send_mail "$admins" "$count nouvelle(s) vidéo(s) publiée(s) sur Teranga Talents" \
       "Bonjour,"$'\n\n'"$count nouvelle(s) vidéo(s) viennent d'être publiées :"$'\n\n'"$list"$'\n'"Elles sont déjà en ligne. Pour en retirer une : $SITE/admin/moderation"; then
    sql "UPDATE public.talent_videos SET admin_notified_at = NOW()
         WHERE id IN (${ids%,})" >/dev/null
    echo "$(date -Is) admins prévenus : $count vidéo(s)"
  else
    mail_failed "admins"
  fi
}

# Nouvelles candidatures -> chaque structure concernée (un récapitulatif).
notify_organizations() {
  local rows
  rows="$(sql "SELECT a.id, org.id, u.email, $(clean_sql o.title), $(clean_sql p.display_name)
               FROM public.applications a
               JOIN public.opportunities o ON o.id = a.opportunity_id
               JOIN public.organizations org ON org.id = o.organization_id
               JOIN auth.users u ON u.id = org.owner_user_id
               LEFT JOIN public.talent_profiles t ON t.id = a.talent_id
               LEFT JOIN public.profiles p ON p.id = t.user_id
               WHERE a.org_notified_at IS NULL
               ORDER BY org.id, a.submitted_at LIMIT 200")" || return 0
  [[ -n "$rows" ]] || return 0

  local -A mail ids list count
  local id org email title who
  while IFS=$'\t' read -r id org email title who; do
    [[ $id =~ $UUID_RE && $org =~ $UUID_RE ]] || continue
    mail[$org]="$email"
    ids[$org]+="'$id',"
    list[$org]+="- ${who:-Un talent} → $title"$'\n'
    count[$org]=$(( ${count[$org]:-0} + 1 ))
  done <<<"$rows"

  for org in "${!ids[@]}"; do
    if send_mail "${mail[$org]}" "${count[$org]} nouvelle(s) candidature(s) sur Teranga Talents" \
         "Bonjour,"$'\n\n'"Vous avez reçu ${count[$org]} nouvelle(s) candidature(s) :"$'\n\n'"${list[$org]}"$'\n'"Consultez les profils et répondez depuis votre espace structure : $SITE/dashboard/structure"; then
      sql "UPDATE public.applications SET org_notified_at = NOW()
           WHERE id IN (${ids[$org]%,})" >/dev/null
      echo "$(date -Is) structure prévenue : ${count[$org]} candidature(s)"
    else
      mail_failed "structure"
      return 0
    fi
  done
}

# Décision d'une structure -> talent (présélection, invitation, refus).
notify_talents() {
  local rows
  rows="$(sql "SELECT a.id, a.status, u.email, $(clean_sql o.title), $(clean_sql org.name),
                      $(clean_sql org.professional_email), $(clean_sql org.professional_phone),
                      COALESCE(public.is_talent_minor(t.date_of_birth), false)
               FROM public.applications a
               JOIN public.talent_profiles t ON t.id = a.talent_id
               JOIN auth.users u ON u.id = t.user_id
               JOIN public.opportunities o ON o.id = a.opportunity_id
               JOIN public.organizations org ON org.id = o.organization_id
               WHERE a.status IN ('shortlisted', 'invited', 'declined')
                 AND a.talent_notified_status IS DISTINCT FROM a.status
               ORDER BY a.updated_at LIMIT 50")" || return 0
  [[ -n "$rows" ]] || return 0

  local id status email title org cmail cphone minor subject body contact
  while IFS=$'\t' read -r id status email title org cmail cphone minor; do
    [[ $id =~ $UUID_RE ]] || continue
    contact=""
    if [[ -n "$cmail$cphone" && $status != declined ]]; then
      contact=$'\n\n'"Contact de la structure : $cmail"
      [[ -n $cmail && -n $cphone ]] && contact+=" · "
      contact+="$cphone"
    fi
    if [[ $minor == t && $status != declined ]]; then
      contact+=$'\n\n'"Tu es mineur : fais-toi accompagner de ton représentant légal pour toute rencontre."
    fi
    case "$status" in
      shortlisted)
        subject="Ta candidature est présélectionnée"
        body="Bonne nouvelle ! $org a présélectionné ta candidature « $title ».$contact" ;;
      invited)
        subject="Tu es invité par $org"
        body="Félicitations ! $org t'invite pour « $title ».$contact" ;;
      declined)
        subject="Réponse à ta candidature « $title »"
        body="$org n'a pas retenu ta candidature « $title » cette fois-ci. Ne lâche rien : d'autres opportunités t'attendent sur $SITE/opportunites" ;;
      *) continue ;;
    esac
    if send_mail "$email" "$subject" \
         "Bonjour,"$'\n\n'"$body"$'\n\n'"Retrouve toutes tes candidatures : $SITE/dashboard?tab=candidatures"; then
      sql "UPDATE public.applications SET talent_notified_status = '$status'
           WHERE id = '$id'" >/dev/null
      echo "$(date -Is) talent prévenu : $status"
    else
      mail_failed "talent"
      return 0
    fi
  done <<<"$rows"
}

# Nouvelles photos publiées -> administrateurs (modération a posteriori).
notify_photos() {
  local rows admins
  rows="$(sql "SELECT ph.id, $(clean_sql ph.caption), $(clean_sql p.display_name)
               FROM public.user_photos ph
               LEFT JOIN public.profiles p ON p.id = ph.user_id
               WHERE ph.moderation_status = 'approved' AND ph.admin_notified_at IS NULL
               ORDER BY ph.created_at LIMIT 100")" || return 0
  [[ -n "$rows" ]] || return 0
  admins="$(sql "SELECT string_agg(u.email, ',') FROM auth.users u
                 JOIN public.profiles p ON p.id = u.id
                 WHERE p.role = 'admin' AND u.email IS NOT NULL")" || return 0
  [[ -n "$admins" ]] || return 0
  local ids="" list="" count=0 id caption who
  while IFS=$'\t' read -r id caption who; do
    [[ $id =~ $UUID_RE ]] || continue
    ids+="'$id',"
    count=$((count + 1))
    (( count <= 20 )) && list+="- ${who:-Membre}${caption:+ : $caption}"$'\n'
  done <<<"$rows"
  (( count )) || return 0
  if send_mail "$admins" "$count nouvelle(s) photo(s) publiée(s) sur Teranga Talents" \
       "Bonjour,"$'\n\n'"$count nouvelle(s) photo(s) viennent d'être publiées :"$'\n\n'"$list"$'\n'"Elles sont déjà en ligne. Pour en retirer une : $SITE/admin/photos"; then
    sql "UPDATE public.user_photos SET admin_notified_at = NOW()
         WHERE id IN (${ids%,})" >/dev/null
    echo "$(date -Is) admins prévenus : $count photo(s)"
  else
    mail_failed "photos"
  fi
}

# Nouveaux signalements de contenu -> administrateurs.
notify_reports() {
  local rows admins
  rows="$(sql "SELECT r.id, r.target_type, $(clean_sql r.target_label), r.reason, $(clean_sql "left(r.details, 200)"), $(clean_sql p.display_name)
               FROM public.content_reports r
               LEFT JOIN public.profiles p ON p.id = r.reporter_id
               WHERE r.admin_notified_at IS NULL
               ORDER BY r.created_at LIMIT 50")" || return 0
  [[ -n "$rows" ]] || return 0
  admins="$(sql "SELECT string_agg(u.email, ',') FROM auth.users u
                 JOIN public.profiles p ON p.id = u.id
                 WHERE p.role = 'admin' AND u.email IS NOT NULL")" || return 0
  [[ -n "$admins" ]] || return 0
  local ids="" list="" count=0 id type label reason details who
  while IFS=$'\t' read -r id type label reason details who; do
    [[ $id =~ $UUID_RE ]] || continue
    ids+="'$id',"
    count=$((count + 1))
    list+="- [$type] ${label:-sans titre} — motif : $reason${details:+ — « $details »} (par ${who:-un membre})"$'\n'
  done <<<"$rows"
  (( count )) || return 0
  if send_mail "$admins" "$count signalement(s) à traiter sur Teranga Talents" \
       "Bonjour,"$'\n\n'"$count contenu(s) viennent d'être signalés :"$'\n\n'"$list"$'\n'"Traiter les signalements : $SITE/admin/signalements"$'\n'"Apple et Google demandent un traitement sous 24 h."; then
    sql "UPDATE public.content_reports SET admin_notified_at = NOW()
         WHERE id IN (${ids%,})" >/dev/null
    echo "$(date -Is) admins prévenus : $count signalement(s)"
  else
    mail_failed "signalements"
  fi
}

# Messagerie : aucun e-mail, les messages restent sur la plateforme (page Messages).

# Notifications push (application mobile) : un message non lu depuis plus
# d'une minute -> une notification par téléphone et par conversation.
# Fichiers de configuration hors du dépôt, dans ~/supabase :
#   fcm-service-account.json (Android), apns-key.p8 + APNS_KEY_ID / APNS_TEAM_ID dans .env (iOS)
PUSH_SCRIPT="$(dirname "$0")/push-send.py"
TOKEN_RE='^[A-Za-z0-9:_-]{20,4096}$'
notify_push() {
  local cutoff rows invalid list="" tok
  cutoff="$(sql "SELECT NOW() - INTERVAL '1 minute'")" || return 0
  rows="$(sql "SELECT DISTINCT ON (t.token, m.conversation_id)
                      t.platform, t.token, $(clean_sql "p.display_name"), $(clean_sql "left(m.body, 140)"), m.conversation_id
               FROM public.messages m
               JOIN public.conversations c ON c.id = m.conversation_id
               JOIN public.push_tokens t
                 ON t.user_id = CASE WHEN c.user_a = m.sender_id THEN c.user_b ELSE c.user_a END
               LEFT JOIN public.profiles p ON p.id = m.sender_id
               WHERE m.read_at IS NULL AND m.notified_at IS NULL
                 AND m.created_at > NOW() - INTERVAL '1 day' AND m.created_at <= '$cutoff'
               ORDER BY t.token, m.conversation_id, m.created_at DESC
               LIMIT 300")" || return 0
  sql "UPDATE public.messages SET notified_at = NOW()
       WHERE read_at IS NULL AND notified_at IS NULL AND created_at <= '$cutoff'" >/dev/null || return 0
  [[ -n $rows && -f $PUSH_SCRIPT ]] || return 0
  invalid="$(printf '%s\n' "$rows" |
    awk -F'\t' 'BEGIN{OFS="\t"} {if ($3=="") $3="Nouveau message"; print}' |
    FCM_SERVICE_ACCOUNT="$HOME/supabase/fcm-service-account.json" APNS_KEY="$HOME/supabase/apns-key.p8" \
    APNS_KEY_ID="$(env_val APNS_KEY_ID)" APNS_TEAM_ID="$(env_val APNS_TEAM_ID)" APNS_SANDBOX="$(env_val APNS_SANDBOX)" \
    python3 "$PUSH_SCRIPT" 2>"$WORK/push.log")"
  echo "$(date -Is) push : $(tail -1 "$WORK/push.log")"
  while read -r tok; do
    [[ $tok =~ $TOKEN_RE ]] && list+="'$tok',"
  done <<<"$invalid"
  [[ -n $list ]] && sql "DELETE FROM public.push_tokens WHERE token IN (${list%,})" >/dev/null
  return 0
}

# Demande de contact pour un talent mineur -> représentant légal, sinon admins.
notify_guardians() {
  local rows admins
  rows="$(sql "SELECT g.id, COALESCE(pc.guardian_email, ''), $(clean_sql tp.display_name),
                      $(clean_sql s.display_name), su.email, $(clean_sql s.role), $(clean_sql g.body),
                      t.slug
               FROM public.guardian_contact_requests g
               JOIN public.talent_profiles t ON t.id = g.talent_id
               LEFT JOIN public.talent_private_contacts pc ON pc.talent_id = t.id
               LEFT JOIN public.profiles tp ON tp.id = t.user_id
               JOIN public.profiles s ON s.id = g.sender_id
               JOIN auth.users su ON su.id = g.sender_id
               WHERE g.sent_at IS NULL
               ORDER BY g.created_at LIMIT 20")" || return 0
  [[ -n "$rows" ]] || return 0
  admins="$(sql "SELECT string_agg(u.email, ',') FROM auth.users u
                 JOIN public.profiles p ON p.id = u.id
                 WHERE p.role = 'admin' AND u.email IS NOT NULL")" || admins=""

  local id gmail talent who semail role body slug dest intro to
  while IFS=$'\t' read -r id gmail talent who semail role body slug; do
    [[ $id =~ $UUID_RE ]] || continue
    if valid_email "$gmail"; then
      dest="$gmail"; to=guardian
      intro="Vous êtes indiqué(e) comme représentant légal de ${talent:-ce talent} sur Teranga Talents."
    else
      dest="$admins"; to=admin
      intro="Demande pour ${talent:-un talent mineur}, qui n'a pas encore renseigné de représentant légal. Merci de faire le relais auprès de la famille."
    fi
    [[ -n "$dest" ]] || continue
    if send_mail "$dest" "Demande de contact pour ${talent:-un talent mineur}" \
         "Bonjour,"$'\n\n'"$intro"$'\n\n'"${who:-Un membre} (${role:-membre}) souhaite entrer en contact :"$'\n\n'"« $body »"$'\n\n'"Pour répondre, écrivez directement à : $semail"$'\n'"Profil du talent : $SITE/talents/$slug"$'\n\n'"Aucune coordonnée du mineur n'a été transmise. Vous restez libre de ne pas donner suite."; then
      sql "UPDATE public.guardian_contact_requests
           SET sent_at = NOW(), sent_to = '$to'
           WHERE id = '$id'" >/dev/null
      echo "$(date -Is) demande mineur transmise ($to)"
    else
      mail_failed "représentant"
      return 0
    fi
  done <<<"$rows"
}

notify_all() {
  (( $(date +%s) >= NEXT_NOTIFY )) || return 0
  notify_admins
  notify_organizations
  notify_talents
  notify_guardians
  notify_photos
  notify_reports
  notify_push
}

# Actualité sport : flux RSS des médias toutes les 30 min (deploy/news-fetch.py).
NEWS_SCRIPT="$(dirname "$0")/news-fetch.py"
NEXT_NEWS=0
NEXT_SENEGAL=0
fetch_news() {
  (( $(date +%s) >= NEXT_NEWS )) || return 0
  NEXT_NEWS=$(( $(date +%s) + 1800 ))
  command -v python3 >/dev/null && [[ -f $NEWS_SCRIPT ]] || return 0
  if python3 "$NEWS_SCRIPT" 2>"$WORK/news.log" |
       docker exec -i supabase-db psql -U postgres -d postgres -q -v ON_ERROR_STOP=1 >/dev/null; then
    echo "$(date -Is) actualité sport à jour ($(grep -c 'article' "$WORK/news.log") flux)"
  else
    echo "$(date -Is) actualité sport : échec de mise à jour" >&2
  fi
  # Vidéos sport : flux publics YouTube de chaînes officielles (deploy/youtube-fetch.py).
  if [[ -f ${NEWS_SCRIPT%/*}/youtube-fetch.py ]]; then
    if python3 "${NEWS_SCRIPT%/*}/youtube-fetch.py" 2>"$WORK/youtube.log" |
         docker exec -i supabase-db psql -U postgres -d postgres -q -v ON_ERROR_STOP=1 >/dev/null; then
      echo "$(date -Is) vidéos sport à jour ($(grep -c 'vidéo' "$WORK/youtube.log") chaîne(s))"
    else
      echo "$(date -Is) vidéos sport : échec ($(tail -1 "$WORK/youtube.log"))" >&2
    fi
  fi
  # Ligue 1 sénégalaise (TheSportsDB) : toutes les 2 h, sous la limite gratuite.
  if (( $(date +%s) >= NEXT_SENEGAL )) && [[ -f ${NEWS_SCRIPT%/*}/senegal-fetch.py ]]; then
    NEXT_SENEGAL=$(( $(date +%s) + 7200 ))
    if THESPORTSDB_KEY="$(env_val THESPORTSDB_KEY)" python3 "${NEWS_SCRIPT%/*}/senegal-fetch.py" 2>"$WORK/senegal.log" |
         docker exec -i supabase-db psql -U postgres -d postgres -q -v ON_ERROR_STOP=1 >/dev/null; then
      echo "$(date -Is) Ligue 1 Sénégal à jour ($(head -1 "$WORK/senegal.log" | cut -c4-))"
    else
      echo "$(date -Is) Ligue 1 Sénégal : échec ($(tail -1 "$WORK/senegal.log"))" >&2
    fi
  fi
  # Calendrier des matchs (football-data.org) si la clé est renseignée.
  local token
  token="$(env_val FOOTBALL_DATA_TOKEN)"
  [[ -n $token && -f ${NEWS_SCRIPT%/*}/fixtures-fetch.py ]] || return 0
  if FOOTBALL_DATA_TOKEN="$token" python3 "${NEWS_SCRIPT%/*}/fixtures-fetch.py" 2>"$WORK/fixtures.log" |
       docker exec -i supabase-db psql -U postgres -d postgres -q -v ON_ERROR_STOP=1 >/dev/null; then
    echo "$(date -Is) calendrier à jour ($(grep -o '[0-9]* match' "$WORK/fixtures.log"))"
  else
    echo "$(date -Is) calendrier : échec de mise à jour ($(tail -1 "$WORK/fixtures.log"))" >&2
  fi
}

cleanup() {
  local rows cid bucket path
  rows="$(sql "SELECT id, bucket, path FROM ops.video_cleanup ORDER BY id LIMIT 50")" || return 0
  while IFS=$'\t' read -r cid bucket path; do
    [[ $cid =~ ^[0-9]+$ ]] || continue
    if storage_delete "$bucket" "$path"; then
      sql "DELETE FROM ops.video_cleanup WHERE id = $cid" >/dev/null
    fi
  done <<<"$rows"
}

# Une conversion interrompue (redémarrage) est reprise.
sql "UPDATE public.talent_videos SET processing_status = 'uploaded'
     WHERE processing_status = 'processing'" >/dev/null || true
echo "$(date -Is) service de conversion démarré"

while true; do
  cleanup
  while process_one; do :; done
  notify_all
  fetch_news
  sleep "$POLL_SECONDS"
done
