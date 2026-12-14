#!/usr/bin/env python3
"""Ligue 1 sénégalaise : matchs et classement (TheSportsDB) en SQL sur stdout.

Clé : THESPORTSDB_KEY dans ~/supabase/.env (par défaut la clé publique « 123 »,
limitée : derniers résultats, 15 matchs de la saison, 5 premiers du
classement). Une clé payante donne les données complètes, sans rien changer.
Usage : python3 senegal-fetch.py [--check]   (4 appels par lancement)
"""
import json
import os
import sys
import urllib.request

LEAGUE = "4754"  # Senegal Ligue 1
CODE = "SEN1"
NAME = "Ligue 1 Sénégal"
ID_OFFSET = 9_000_000_000  # évite toute collision avec les identifiants football-data.org
UA = "Mozilla/5.0 (compatible; TerangaTalentsNews/1.0; +https://ttalent.pro)"


def get(key, path):
    req = urllib.request.Request(f"https://www.thesportsdb.com/api/v1/json/{key}/{path}", headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=25) as r:
        return json.load(r)


def lit(v):
    if v is None or v == "":
        return "NULL"
    if isinstance(v, int):
        return str(v)
    return "'" + str(v).replace("'", "''") + "'"


def num(v):
    try:
        return int(v)
    except (TypeError, ValueError):
        return None


def status(e):
    s = (e.get("strStatus") or "").upper()
    if s in ("FT", "AET", "PEN", "MATCH FINISHED") or (s == "" and num(e.get("intHomeScore")) is not None):
        return "FINISHED"
    if s in ("1H", "2H", "HT", "ET", "LIVE", "IN PLAY"):
        return "IN_PLAY"
    if s in ("PST", "POSTPONED"):
        return "POSTPONED"
    return "SCHEDULED"


def when(e):
    ts = e.get("strTimestamp") or ""
    if ts:
        return ts if ts.endswith("Z") or "+" in ts[10:] else ts + "Z"
    return f"{e.get('dateEvent')}T{(e.get('strTime') or '00:00:00')[:8]}Z"


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    key = os.environ.get("THESPORTSDB_KEY", "").strip() or "123"
    league = (get(key, f"lookupleague.php?id={LEAGUE}").get("leagues") or [{}])[0]
    season = league.get("strCurrentSeason") or ""
    events = {}
    for path in (f"eventsseason.php?id={LEAGUE}&s={season}", f"eventspastleague.php?id={LEAGUE}", f"eventsnextleague.php?id={LEAGUE}"):
        for e in get(key, path).get("events") or []:
            if e.get("idEvent") and e.get("strHomeTeam") and e.get("strAwayTeam"):
                events[e["idEvent"]] = e
    table = get(key, f"lookuptable.php?l={LEAGUE}&s={season}").get("table") or []
    print(f"-- {NAME} {season} : {len(events)} match(s), classement {len(table)} équipe(s)", file=sys.stderr)

    if "--check" in sys.argv:
        for e in sorted(events.values(), key=when)[-12:]:
            print(f"{when(e)[:16]} J{e.get('intRound')} {e['strHomeTeam']} {e.get('intHomeScore') or ''}-{e.get('intAwayScore') or ''} {e['strAwayTeam']} ({status(e)})")
        for t in table:
            print(f"{t.get('intRank')}. {t.get('strTeam')} — {t.get('intPoints')} pts")
        return

    print("BEGIN;")
    if events:
        rows = ",\n".join(
            "(" + ", ".join([
                lit(ID_OFFSET + int(e["idEvent"])), lit(CODE), lit(NAME), lit(league.get("strBadge")),
                lit(num(e.get("intRound"))), lit(when(e)) + "::timestamptz", lit(status(e)),
                lit(e["strHomeTeam"]), lit(e.get("strHomeTeamBadge")), lit(e["strAwayTeam"]), lit(e.get("strAwayTeamBadge")),
                lit(num(e.get("intHomeScore"))), lit(num(e.get("intAwayScore"))), "NULL",
                lit(f"Journée {e.get('intRound')}" if e.get("intRound") else ""),
            ]) + ")"
            for e in events.values()
        )
        print(
            "INSERT INTO public.fixtures (id, competition_code, competition_name, competition_emblem, matchday,"
            " utc_date, status, home_name, home_crest, away_name, away_crest, home_score, away_score, derby, round)"
            " VALUES\n" + rows + "\nON CONFLICT (id) DO UPDATE SET utc_date = EXCLUDED.utc_date, status = EXCLUDED.status,"
            " home_score = EXCLUDED.home_score, away_score = EXCLUDED.away_score, round = EXCLUDED.round, updated_at = NOW();"
        )
    if table:
        print(f"DELETE FROM public.league_table WHERE competition_code = {lit(CODE)};")
        rows = ",\n".join(
            "(" + ", ".join([
                lit(CODE), lit(season), lit(num(t.get("intRank"))), lit(t.get("strTeam")), lit(t.get("strBadge")),
                lit(num(t.get("intPlayed"))), lit(num(t.get("intWin"))), lit(num(t.get("intDraw"))),
                lit(num(t.get("intLoss"))), lit(num(t.get("intGoalDifference"))), lit(num(t.get("intPoints"))),
            ]) + ")"
            for t in table if num(t.get("intRank")) is not None and t.get("strTeam")
        )
        print(
            "INSERT INTO public.league_table (competition_code, season, rank, team, badge, played, win, draw,"
            " loss, goal_difference, points) VALUES\n" + rows + ";"
        )
    print("DELETE FROM public.fixtures WHERE competition_code = 'SEN1' AND utc_date < NOW() - INTERVAL '45 days';")
    print("COMMIT;")


if __name__ == "__main__":
    main()
