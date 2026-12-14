#!/usr/bin/env python3
"""Calendrier des matchs : interroge football-data.org et écrit du SQL sur stdout.

Clé gratuite : https://www.football-data.org/client/register, à mettre dans
~/supabase/.env (FOOTBALL_DATA_TOKEN=...). video-worker.sh la transmet par
la variable d'environnement FOOTBALL_DATA_TOKEN.
Usage : FOOTBALL_DATA_TOKEN=... python3 fixtures-fetch.py [--check]
Un seul appel par lancement (matchs d'hier à J+10), bien sous la limite
gratuite de 10 appels par minute. Les matchs de plus de 3 jours sont effacés.
"""
import json
import os
import sys
import unicodedata
import urllib.request
from datetime import date, timedelta

API = "https://api.football-data.org/v4/matches"
SKIP = {"BSA"}  # championnat brésilien : non suivi sur Teranga Talents

# Derbys et grandes affiches : (équipe 1, équipe 2, nom affiché). Comparaison
# sans accents ni majuscules sur le nom complet renvoyé par l'API.
DERBIES = [
    ("real madrid", "barcelona", "El Clásico"),
    ("atletico de madrid", "real madrid", "Derby de Madrid"),
    ("paris saint-germain", "marseille", "Le Classique"),
    ("lyonnais", "saint-etienne", "Derby du Rhône"),
    ("lens", "lille", "Derby du Nord"),
    ("nice", "monaco", "Derby de la Côte d'Azur"),
    ("manchester united", "liverpool", "Le North West Derby"),
    ("manchester city", "manchester united", "Derby de Manchester"),
    ("arsenal", "tottenham", "Derby du Nord de Londres"),
    ("liverpool", "everton", "Derby de la Mersey"),
    ("chelsea", "arsenal", "Derby de Londres"),
    ("chelsea", "tottenham", "Derby de Londres"),
    ("internazionale", "ac milan", "Derby della Madonnina"),
    ("roma", "lazio", "Derby della Capitale"),
    ("juventus", "internazionale", "Derby d'Italia"),
    ("juventus", "torino", "Derby della Mole"),
    ("borussia dortmund", "bayern", "Der Klassiker"),
    ("borussia dortmund", "schalke", "Revierderby"),
    ("benfica", "porto", "O Clássico"),
    ("benfica", "sporting", "Derby de Lisbonne"),
    ("ajax", "feyenoord", "De Klassieker"),
    ("ajax", "psv", "Choc des Pays-Bas"),
]


def norm(s):
    s = unicodedata.normalize("NFKD", s or "").encode("ascii", "ignore").decode()
    return s.lower()


def derby_of(home, away):
    h, a = norm(home), norm(away)
    for t1, t2, label in DERBIES:
        if (t1 in h and t2 in a) or (t2 in h and t1 in a):
            return label
    return ""


def lit(v):
    if v is None or v == "":
        return "NULL"
    if isinstance(v, int):
        return str(v)
    return "'" + str(v).replace("'", "''") + "'"


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    token = os.environ.get("FOOTBALL_DATA_TOKEN", "").strip()
    if not token:
        print("-- FOOTBALL_DATA_TOKEN absent : calendrier non mis à jour", file=sys.stderr)
        return
    today = date.today()
    url = f"{API}?dateFrom={today - timedelta(days=1)}&dateTo={today + timedelta(days=9)}"
    req = urllib.request.Request(url, headers={"X-Auth-Token": token})
    with urllib.request.urlopen(req, timeout=25) as r:
        data = json.load(r)
    matches = data.get("matches", [])
    print(f"-- football-data.org : {len(matches)} match(s)", file=sys.stderr)

    rows = []
    for m in matches:
        comp, home, away = m.get("competition", {}), m.get("homeTeam", {}), m.get("awayTeam", {})
        if comp.get("code") in SKIP:
            continue
        ft = (m.get("score") or {}).get("fullTime") or {}
        if not m.get("id") or not home.get("name") or not away.get("name"):
            continue
        rows.append({
            "id": int(m["id"]),
            "code": comp.get("code", ""),
            "comp": comp.get("name", ""),
            "emblem": comp.get("emblem", ""),
            "matchday": m.get("matchday"),
            "date": m.get("utcDate", ""),
            "status": m.get("status", "SCHEDULED"),
            "home": home["name"], "home_crest": home.get("crest", ""),
            "away": away["name"], "away_crest": away.get("crest", ""),
            "hs": ft.get("home"), "as": ft.get("away"),
            "derby": derby_of(home["name"], away["name"]),
        })

    if "--check" in sys.argv:
        for r in rows[:30]:
            tag = f"  ★ {r['derby']}" if r["derby"] else ""
            print(f"{r['date'][:16]} [{r['code']}] {r['home']} - {r['away']} ({r['status']}){tag}")
        return
    if not rows:
        print("DELETE FROM public.fixtures WHERE competition_code IN ('BSA');")
        return
    values = ",\n".join(
        "(" + ", ".join([
            lit(r["id"]), lit(r["code"]), lit(r["comp"]), lit(r["emblem"]),
            lit(r["matchday"]), lit(r["date"]) + "::timestamptz", lit(r["status"]),
            lit(r["home"]), lit(r["home_crest"]), lit(r["away"]), lit(r["away_crest"]),
            lit(r["hs"]), lit(r["as"]), lit(r["derby"]),
        ]) + ")"
        for r in rows
    )
    print("BEGIN;")
    print(
        "INSERT INTO public.fixtures (id, competition_code, competition_name, competition_emblem,"
        " matchday, utc_date, status, home_name, home_crest, away_name, away_crest,"
        " home_score, away_score, derby) VALUES\n" + values + "\n"
        "ON CONFLICT (id) DO UPDATE SET utc_date = EXCLUDED.utc_date, status = EXCLUDED.status,"
        " home_score = EXCLUDED.home_score, away_score = EXCLUDED.away_score,"
        " derby = EXCLUDED.derby, updated_at = NOW();"
    )
    print("DELETE FROM public.fixtures WHERE utc_date < NOW() - INTERVAL '3 days' AND competition_code <> 'SEN1';")
    print("DELETE FROM public.fixtures WHERE competition_code IN ('BSA');")
    print("COMMIT;")


if __name__ == "__main__":
    main()
