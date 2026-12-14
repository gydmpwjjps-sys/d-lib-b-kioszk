"""Hotel Délibáb kioszk – programok napi kigyűjtése.

Források:
  1. hajduszoboszlo.hu hivatalos rendezvény-API (/wp-json/hsz/v1/rendezvenyek)
  2. debreceniprogramok.com – Debrecen hivatalos programnaptára (részletes: időpont, helyszín, címkék, leírás)
  3. programturizmus.hu programoldalak (Hajdúszoboszló, Debrecen, Nyíregyháza, Hortobágy, Tisza-tó)
  4. nagyvárad.hu (Google-naptárak), nyiregyhaza.hu Programajánló, hnp.hu havi programok – lásd extra_sources.py
A cikk jellegű forrásokat (Nyíregyháza, HNP) a data/articles_raw.json tartalmazza.
Kimenet: data/events_raw.json (magyar nyelvű nyers lista, a következő DAYS napra).
A fordítást és a rövid leírásokat a napi frissítés (Claude) készíti el belőle: data/programs.json.
"""
import json, re, sys, os, datetime as dt, urllib.request
sys.path.insert(0, os.path.dirname(__file__))
from scrape import rows
import debrecen, extra_sources

DAYS = 10
UA = {"User-Agent": "Mozilla/5.0 (DelibabKiosk/1.0)"}
PT = "https://www.programturizmus.hu/"
HUBS = {
  "Hajdúszoboszló": ["ajanlat-hajduszoboszloi-programok.html", "ajanlat-advent-hajduszoboszlo.html", "ajanlat-bocskai-muzeum-programok-hajduszoboszlo.html"],
  "Debrecen": ["ajanlat-debreceni-programok-fesztivalok-rendezvenyek-esemenyek.html"],
  "Nyíregyháza": ["ajanlat-nyiregyhazi-programok.html"],
  "Hortobágy": ["ajanlat-hortobagyi-programok.html"],
  "Tisza-tó": ["ajanlat-tisza-to-programok.html"],
}
# Konkurens szállodák, éttermek, szálláshelyek – ezek ajánlatait kihagyjuk
EXCLUDE = re.compile(r"\b(hotel|szálloda|szálló|panzió|apartman\w*|vendégház|étterem|vendéglő|csárda|bisztró|cukrászd\w*|silver|barátság hotel|nelson)\b", re.I)
KM = {"Hajdúszoboszló": 0, "Debrecen": 20, "Ebes": 8, "Nádudvar": 18, "Balmazújváros": 25, "Hortobágy": 40, "Nyíregyháza": 70, "Tisza-tó": 80, "Tiszafüred": 75, "Poroszló": 85, "Nagyvárad": 70}

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40).read().decode("utf-8", "ignore")

def norm(s): return re.sub(r"[^a-z0-9áéíóöőúüű]+", "", (s or "").lower())[:40]

def main(today=None):
    today = today or dt.date.today()
    last = today + dt.timedelta(days=DAYS)
    out = []
    # 1. hajduszoboszlo.hu
    try:
        d = json.loads(get("https://hajduszoboszlo.hu/wp-json/hsz/v1/rendezvenyek"))
        for r in d.get("rendezvenyek", []):
            t = (r.get("idopont") or "").split("–")
            out.append({"date": r["kezdes"], "end": r.get("vege") if r.get("vege") != r["kezdes"] else None,
                        "time": t[0].strip() or None, "until": t[1].strip() if len(t) > 1 else None,
                        "title": r["nev"], "place": r.get("helyszin"), "city": "Hajdúszoboszló",
                        "cat": r.get("kategoria"), "free": bool(r.get("ingyenes")),
                        "details": (r.get("leiras") or "")[:1500], "url": r.get("link"), "source": "hajduszoboszlo.hu"})
    except Exception as e: print("HIBA hajduszoboszlo.hu", e, file=sys.stderr)
    # 2. debreceniprogramok.com
    try:
        for r in debrecen.events(today, DAYS):
            r["km"] = 20; out.append(r)
    except Exception as e: print("HIBA debreceniprogramok.com", e, file=sys.stderr)
    # 2b. nagyvárad.hu (Google-naptárak)
    try:
        for r in extra_sources.nagyvarad(today, DAYS): out.append(r)
        for r in extra_sources.nagyvarad_walks(today, DAYS): out.append(r)
    except Exception as e: print("HIBA nagyvárad.hu", e, file=sys.stderr)
    # 3. programturizmus.hu
    for region, pages in HUBS.items():
        for p in pages:
            try:
                for r in rows(PT + p):
                    city = r.get("city") or region
                    if city not in KM: city = region
                    url = r["url"] if r["url"].startswith("http") else PT + r["url"].lstrip("/")
                    out.append({"date": r["date"], "end": r["end"], "time": r["time"], "until": r["until"], "title": r["title"],
                                "place": None, "city": city, "cat": None, "free": "ingyenes" in (r["details"] or "").lower(),
                                "details": r["details"], "url": url, "source": "programturizmus.hu"})
            except Exception as e: print("HIBA", p, e, file=sys.stderr)
    # szűrés: időablak, konkurensek, ismétlődések, gyűjtőoldalak
    res, seen = [], set()
    prio = {"hajduszoboszlo.hu": 0, "debreceniprogramok.com": 1, "nagyvárad.hu": 1}
    for r in sorted(out, key=lambda r: (prio.get(r["source"], 2), r["date"], r["time"] or "")):
        start = dt.date.fromisoformat(r["date"]); end = dt.date.fromisoformat(r["end"]) if r["end"] else start
        if end < today or start > last: continue
        if (end - start).days > 45: continue                       # egész éves gyűjtőajánlatok
        if EXCLUDE.search(r["title"] + " " + (r["place"] or "")): continue
        if r["title"].strip() in KM or len(r["title"]) < 4: continue
        k = (r["date"], norm(r["title"]))
        if k in seen: continue
        seen.add(k); r["km"] = KM.get(r["city"]); res.append(r)
    res.sort(key=lambda r: (r["date"], r["time"] or "99"))
    os.makedirs("data", exist_ok=True)
    json.dump({"generated": dt.datetime.now().isoformat(timespec="minutes"), "from": str(today), "to": str(last), "events": res},
              open("data/events_raw.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(res), "esemény ->", "data/events_raw.json")
    # cikk jellegű források: a napi frissítés olvassa ki belőlük a dátumozott programokat
    arts = []
    for fn in (lambda: extra_sources.nyiregyhaza(today), lambda: extra_sources.hnp(today)):
        try: arts += fn()
        except Exception as e: print("HIBA cikkforrás", e, file=sys.stderr)
    arts = [a for a in arts if not EXCLUDE.search(a["title"])]
    json.dump({"generated": dt.datetime.now().isoformat(timespec="minutes"), "articles": arts},
              open("data/articles_raw.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(arts), "cikk/oldal ->", "data/articles_raw.json")

if __name__ == "__main__":
    main(dt.date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else None)
