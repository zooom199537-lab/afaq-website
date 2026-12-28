#!/usr/bin/env python3
"""Daily Live TV stream checker for موسوعة آفاق.

Fetches all 19 official iptv-org playlists, verifies each HTTPS stream
(HTTP 200 + valid HLS playlist + CORS header for browsers), and updates
data/tv/<code>.json with working channels only.

If a playlist fails to fetch or returns 0 working streams, the previous
JSON file is preserved so a temporary outage never wipes a page.
"""
import json
import pathlib
import re
import ssl
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "data" / "tv"
OUT_DIR.mkdir(parents=True, exist_ok=True)

UA = "Mozilla/5.0 (compatible; Google-Agent; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent)"
ORIGIN = "https://ffaa1.com"

PLAYLISTS = {
    "ae": "https://iptv-org.github.io/iptv/countries/ae.m3u",
    "de": "https://iptv-org.github.io/iptv/countries/de.m3u",
    "dz": "https://iptv-org.github.io/iptv/countries/dz.m3u",
    "eg": "https://iptv-org.github.io/iptv/countries/eg.m3u",
    "fr": "https://iptv-org.github.io/iptv/countries/fr.m3u",
    "gb": "https://iptv-org.github.io/iptv/countries/uk.m3u",
    "iq": "https://iptv-org.github.io/iptv/countries/iq.m3u",
    "jo": "https://iptv-org.github.io/iptv/countries/jo.m3u",
    "kids": "https://iptv-org.github.io/iptv/categories/kids.m3u",
    "kw": "https://iptv-org.github.io/iptv/countries/kw.m3u",
    "lb": "https://iptv-org.github.io/iptv/countries/lb.m3u",
    "ma": "https://iptv-org.github.io/iptv/countries/ma.m3u",
    "ps": "https://iptv-org.github.io/iptv/countries/ps.m3u",
    "qa": "https://iptv-org.github.io/iptv/countries/qa.m3u",
    "sa": "https://iptv-org.github.io/iptv/countries/sa.m3u",
    "sports": "https://iptv-org.github.io/iptv/categories/sports.m3u",
    "sy": "https://iptv-org.github.io/iptv/countries/sy.m3u",
    "tn": "https://iptv-org.github.io/iptv/countries/tn.m3u",
    "tr": "https://iptv-org.github.io/iptv/countries/tr.m3u",
    "us": "https://iptv-org.github.io/iptv/countries/us.m3u",
}

CTX = ssl.create_default_context()


def fetch_m3u(code: str, url: str) -> list[dict]:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=15, context=CTX) as r:
        text = r.read().decode("utf-8", errors="ignore")
    items, meta = [], None
    for raw in text.splitlines():
        line = raw.strip()
        if not line:
            continue
        if line.startswith("#EXTINF"):
            parts = line.split(",")
            name = (parts[-1] or "قناة").strip()
            clean = re.sub(r"\s*\([^)]*\)\s*$", "", name).strip() or name
            lm = re.search(r'tvg-logo="([^"]+)"', line, re.I)
            meta = {"name": clean, "logo": lm.group(1) if lm else ""}
        elif line.startswith("https://") and meta:
            items.append({**meta, "url": line})
            meta = None
        elif line.startswith("http://") and meta:
            meta = None
    return items


def check_stream(url: str) -> bool:
    req = urllib.request.Request(
        url,
        headers={"User-Agent": UA, "Origin": ORIGIN},
    )
    try:
        with urllib.request.urlopen(req, timeout=4, context=CTX) as r:
            if r.status != 200:
                return False
            if not r.headers.get("Access-Control-Allow-Origin"):
                return False
            head = r.read(256).decode("utf-8", errors="ignore")
            return "#EXTM3U" in head or "#EXT-X-" in head
    except Exception:
        return False


def main() -> None:
    raw_by_code: dict[str, list[dict]] = {}
    unique_urls: set[str] = set()

    for code, url in PLAYLISTS.items():
        try:
            items = fetch_m3u(code, url)
            raw_by_code[code] = items
            for it in items:
                unique_urls.add(it["url"])
            print(f"[fetch] {code:8s}: {len(items):4d} https streams")
        except Exception as e:
            print(f"[fetch] {code:8s}: FAILED ({e}) -> keeping existing JSON")
            raw_by_code[code] = []

    print(f"\nChecking {len(unique_urls)} unique stream URLs...")
    working: dict[str, bool] = {}
    with ThreadPoolExecutor(max_workers=40) as ex:
        futs = {ex.submit(check_stream, u): u for u in unique_urls}
        for fut in as_completed(futs):
            u = futs[fut]
            working[u] = fut.result()

    print("\nSummary:")
    for code, items in raw_by_code.items():
        out_path = OUT_DIR / f"{code}.json"
        if not items:
            continue
        merged: dict[str, dict] = {}
        for it in items:
            if not working.get(it["url"], False):
                continue
            k = it["name"].lower()
            if k not in merged:
                merged[k] = {"name": it["name"], "logo": it["logo"], "urls": []}
            if it["url"] not in merged[k]["urls"]:
                merged[k]["urls"].append(it["url"])
        out_list = sorted(merged.values(), key=lambda x: x["name"].lower())
        if not out_list:
            print(f"  {code:8s}: 0 working found -> keeping previous file")
            continue
        out_path.write_text(
            json.dumps(out_list, ensure_ascii=False),
            encoding="utf-8",
        )
        print(f"  {code:8s}: raw={len(items):4d} -> working={len(out_list):4d} saved")


if __name__ == "__main__":
    main()
