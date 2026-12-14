#!/usr/bin/env python3
"""Actualité sport : lit les flux RSS des médias et écrit du SQL sur stdout.

Usage (video-worker.sh) :
  python3 news-fetch.py | docker exec -i supabase-db psql -U postgres -d postgres -q
On ne garde que le titre, un résumé court (220 caractères), l'image du flux
et le lien vers l'article d'origine : le lecteur lit l'article chez le média.
Les articles de plus de 21 jours sont effacés.
Contrôle : python3 news-fetch.py --check (affiche les titres, n'écrit rien).
"""
import html
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

# (catégorie, nom affiché, URL du flux)
FEEDS = [
    ("senegal", "wiwsport", "https://www.wiwsport.com/feed"),
    ("senegal", "Senego Sport", "https://www.senego.com/rubrique/sport/feed"),
    ("senegal", "Sunusport", "https://www.sunusport.com/feed/"),
    ("senegal", "Senego Football", "https://www.senego.com/rubrique/sport/football/feed"),
    ("senegal", "FSF", "https://fsfoot.sn/feed/"),
    ("football", "Foot Mercato", "https://www.footmercato.net/flux-rss"),
    ("football", "RMC Sport", "https://rmcsport.bfmtv.com/rss/football/"),
    # RFI et France Télévisions refusent les serveurs (403) : non retenus.
    ("monde", "Le Monde", "https://www.lemonde.fr/sport/rss_full.xml"),
    ("monde", "Le Figaro", "https://www.lefigaro.fr/rss/figaro_sport.xml"),
    ("monde", "20 Minutes", "https://www.20minutes.fr/feeds/rss-sport.xml"),
]
PER_FEED = 25
SUMMARY = 220
UA = "Mozilla/5.0 (compatible; TerangaTalentsNews/1.0; +https://ttalent.pro)"
NS = {
    "media": "http://search.yahoo.com/mrss/",
    "content": "http://purl.org/rss/1.0/modules/content/",
}


def text(el, path):
    found = el.find(path, NS)
    return (found.text or "").strip() if found is not None and found.text else ""


def clean(raw, limit=None):
    s = html.unescape(re.sub(r"<[^>]+>", " ", html.unescape(raw or "")))
    s = re.sub(r"\s+", " ", s).strip()
    if limit and len(s) > limit:
        s = s[: limit].rsplit(" ", 1)[0].rstrip(",;:.") + "…"
    return s


def image_of(item):
    for path in ("media:content", "media:thumbnail", "enclosure"):
        for el in item.findall(path, NS):
            url = el.get("url", "")
            kind = el.get("type", "image")
            if url.startswith("https://") and kind.startswith("image"):
                return url
    body = text(item, "content:encoded") or text(item, "description")
    m = re.search(r'<img[^>]+src=["\'](https://[^"\']+)', html.unescape(body))
    return m.group(1) if m else ""


def when(item):
    raw = text(item, "pubDate")
    try:
        d = parsedate_to_datetime(raw)
        d = d if d.tzinfo else d.replace(tzinfo=timezone.utc)
        return min(d, datetime.now(timezone.utc))
    except (TypeError, ValueError):
        return datetime.now(timezone.utc)


def lit(v):
    return "NULL" if not v else "'" + v.replace("'", "''") + "'"


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read()


def items(category, source, url):
    root = ET.fromstring(fetch(url))
    for item in root.iter("item"):
        title = clean(text(item, "title"))
        link = text(item, "link")
        if not title or not link.startswith("https://"):
            continue
        yield {
            "category": category,
            "source": source,
            "title": title[:300],
            "link": link[:1000],
            "summary": clean(text(item, "description"), SUMMARY),
            "image": image_of(item)[:1000],
            "date": when(item),
        }


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    check = "--check" in sys.argv
    rows = []
    for category, source, url in FEEDS:
        try:
            got = list(items(category, source, url))[:PER_FEED]
            rows += got
            print(f"-- {source} : {len(got)} article(s)", file=sys.stderr)
        except Exception as e:  # un flux en panne ne bloque pas les autres
            print(f"-- {source} : échec ({e.__class__.__name__})", file=sys.stderr)
    if check:
        for r in sorted(rows, key=lambda r: r["date"], reverse=True)[:20]:
            print(f"{r['date']:%d/%m %H:%M} [{r['category']}] {r['source']} — {r['title']}")
        return
    rows = list({r["link"]: r for r in rows}.values())  # un lien = une ligne
    if not rows:
        return
    values = ",\n".join(
        f"({lit(r['link'])}, {lit(r['title'])}, {lit(r['summary'])}, {lit(r['image'])}, "
        f"{lit(r['source'])}, {lit(r['category'])}, {lit(r['date'].isoformat())}::timestamptz)"
        for r in rows
    )
    print("BEGIN;")
    print(
        "INSERT INTO public.news_items (link, title, summary, image_url, source, category, published_at) VALUES\n"
        + values
        + "\nON CONFLICT (link) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary,"
        " image_url = COALESCE(EXCLUDED.image_url, public.news_items.image_url);"
    )
    print("DELETE FROM public.news_items WHERE published_at < NOW() - INTERVAL '21 days';")
    print("COMMIT;")


if __name__ == "__main__":
    main()
