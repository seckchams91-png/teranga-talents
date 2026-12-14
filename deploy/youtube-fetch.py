#!/usr/bin/env python3
"""Vidéos sport : lit les flux publics YouTube de chaînes officielles et écrit du SQL.

Usage (video-worker.sh) :
  python3 youtube-fetch.py | docker exec -i supabase-db psql -U postgres -d postgres -q
Aucune clé ni compte : https://www.youtube.com/feeds/videos.xml?channel_id=...
On ne garde que l'identifiant, le titre, la chaîne et la date ; le site intègre
le lecteur YouTube (rien n'est copié). Les Shorts sont ignorés, les vidéos de
plus de 30 jours effacées. Contrôle : python3 youtube-fetch.py --check
Ajouter une chaîne : son identifiant « UC… » (22 caractères après UC).
"""
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET

CHANNELS = [
    ("FIFA", "UCpcTrCXblq78GZrTUTLWeBw"),
    ("NBA", "UCWJ2lWNubArHWmf3FIHbfcQ"),
    ("UEFA Champions League", "UCyGa1YEx9ST66rYrJTGIKOw"),
]
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}
UA = "Mozilla/5.0 (compatible; TerangaTalentsNews/1.0; +https://ttalent.pro)"
VIDEO_ID = re.compile(r"^[A-Za-z0-9_-]{11}$")


def lit(v):
    return "'" + str(v).replace("'", "''") + "'"


def entries(name, channel_id):
    url = f"https://www.youtube.com/feeds/videos.xml?channel_id={channel_id}"
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=20) as r:
        root = ET.fromstring(r.read())
    for e in root.findall("a:entry", NS):
        vid = (e.findtext("yt:videoId", "", NS) or "").strip()
        link = e.find("a:link", NS)
        href = link.get("href", "") if link is not None else ""
        if not VIDEO_ID.match(vid) or "/shorts/" in href:
            continue
        title = re.sub(r"\s+", " ", e.findtext("a:title", "", NS) or "").strip()[:300]
        published = (e.findtext("a:published", "", NS) or "").strip()
        if title and published:
            yield {"id": vid, "title": title, "channel": name, "channel_id": channel_id, "date": published}


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    rows = []
    for name, cid in CHANNELS:
        try:
            got = list(entries(name, cid))
            rows += got
            print(f"-- {name} : {len(got)} vidéo(s)", file=sys.stderr)
        except Exception as e:  # une chaîne en panne ne bloque pas les autres
            print(f"-- {name} : échec ({e.__class__.__name__})", file=sys.stderr)
    rows = list({r["id"]: r for r in rows}.values())
    if "--check" in sys.argv:
        for r in sorted(rows, key=lambda r: r["date"], reverse=True)[:15]:
            print(f"{r['date'][:16]} [{r['channel']}] {r['title']}")
        return
    if not rows:
        return
    values = ",\n".join(
        f"({lit(r['id'])}, {lit(r['title'])}, {lit(r['channel'])}, {lit(r['channel_id'])}, {lit(r['date'])}::timestamptz)"
        for r in rows
    )
    print("BEGIN;")
    print(
        "INSERT INTO public.sport_videos (video_id, title, channel, channel_id, published_at) VALUES\n"
        + values
        + "\nON CONFLICT (video_id) DO UPDATE SET title = EXCLUDED.title, updated_at = NOW();"
    )
    print("DELETE FROM public.sport_videos WHERE published_at < NOW() - INTERVAL '30 days';")
    print("COMMIT;")


if __name__ == "__main__":
    main()
