"""További programforrások a napi frissítéshez.

  nagyvarad()   – nagyvárad.hu: a programajánló három nyilvános Google-naptára (kultúra, koncert, fesztivál), iCal formában
  nyiregyhaza() – nyiregyhaza.hu „Programajánló” rovat: friss cikkek szövege (a dátumot a cikkből kell kiolvasni)
  hnp()         – Hortobágyi Nemzeti Park „…i programok” havi összesítő oldalai (szöveg)

A strukturált események (Nagyvárad) a gyűjtő eseménylistájába kerülnek, a cikkek/oldalak szövege
a data/articles_raw.json-ba, amiből a napi frissítés (Claude) olvassa ki a dátumozott programokat.
"""
import re, json, sys, datetime as dt, urllib.request, urllib.parse
from bs4 import BeautifulSoup

UA = {"User-Agent": "Mozilla/5.0 (DelibabKiosk/1.0)"}
def get(url): return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40).read().decode("utf-8", "ignore")

# ---- Nagyvárad: Google-naptárak (a widget beállításából olvassuk ki az azonosítókat) ----
NV_HOME = "https://xn--nagyvrad-dza.hu/"
NV_FALLBACK = {
  "kultur": "1aa4ba655f8af6c3b33a0c8ac5e46b4f7203ffeff5cb65bf7595fefd59a8c6a4@group.calendar.google.com",
  "koncert": "f214fb9cb88b252cfcef6d4dde0de4eef1d65b02de344edce86a81d64775b862@group.calendar.google.com",
  "fesztival": "c052a8b18096e082328fd806a3447e5fb0c11361904d6c1fcc1d3131b7edeec9@group.calendar.google.com"}

def _nv_calendars():
    try:
        import base64
        s = get(NV_HOME)
        b = re.search(r'id="new-script-js-extra" src="data:text/javascript;base64,([^"]+)"', s).group(1)
        cfg = base64.b64decode(b).decode()
        j = json.loads(cfg[cfg.index("{"):cfg.rindex("}") + 1])
        return {k: v["src"] for k, v in j["calendars"].items()}
    except Exception:
        return NV_FALLBACK

def _ics_events(text):
    text = re.sub(r"\r?\n[ \t]", "", text)                       # sorok összefűzése (RFC 5545)
    for blk in re.findall(r"BEGIN:VEVENT(.*?)END:VEVENT", text, re.S):
        ev = {}
        for line in blk.strip().splitlines():
            if ":" not in line: continue
            k, v = line.split(":", 1); key = k.split(";")[0]
            ev[key] = v.replace("\\n", "\n").replace("\\,", ",").replace("\\;", ";")
            if key in ("DTSTART", "DTEND"): ev[key + "_P"] = k
        yield ev

from zoneinfo import ZoneInfo
BUD = ZoneInfo("Europe/Budapest")
def _ics_dt(v, params=""):
    """Az időpontot magyar (budapesti) helyi időre alakítja; egész napos eseménynél csak dátum."""
    v = v.strip()
    if len(v) == 8: return dt.datetime.strptime(v, "%Y%m%d"), False
    d = dt.datetime.strptime(v.rstrip("Z")[:15], "%Y%m%dT%H%M%S")
    m = re.search(r"TZID=([^;:]+)", params or "")
    src = dt.timezone.utc if v.endswith("Z") else ZoneInfo(m.group(1)) if m else ZoneInfo("Europe/Bucharest")
    return d.replace(tzinfo=src).astimezone(BUD).replace(tzinfo=None), True

def nagyvarad(today, days):
    last = today + dt.timedelta(days=days); out = []
    for cat, cid in _nv_calendars().items():
        try: ics = get(f"https://calendar.google.com/calendar/ical/{urllib.parse.quote(cid)}/public/basic.ics")
        except Exception as e: print("HIBA nagyvárad", cat, e, file=sys.stderr); continue
        for e in _ics_events(ics):
            if "DTSTART" not in e or "RRULE" in e: continue
            s, timed = _ics_dt(e["DTSTART"], e.get("DTSTART_P")); en = _ics_dt(e["DTEND"], e.get("DTEND_P"))[0] if "DTEND" in e else s
            if not timed: en = en - dt.timedelta(days=1)                # egész napos: a DTEND kizáró
            if en.date() < today or s.date() > last: continue
            desc = re.sub(r"<[^>]+>", " ", e.get("DESCRIPTION", "")); desc = re.sub(r"\s+", " ", desc).strip()
            url = e.get("URL") or (re.search(r"https?://\S+", desc) or [NV_HOME])[0]
            hu_time = s.strftime("%H:%M") if timed else None          # magyar idő szerint
            out.append({"date": str(s.date()), "end": str(en.date()) if en.date() != s.date() else None,
                        "time": hu_time, "until": None, "title": e.get("SUMMARY", "").strip(), "place": e.get("LOCATION", "").strip() or None,
                        "city": "Nagyvárad", "cat": cat, "free": "ingyenes" in desc.lower(), "details": desc[:900],
                        "url": url, "source": "nagyvárad.hu", "note": "Románia – az időpont magyar idő szerint (helyi idő +1 óra)"})
    return out

# ---- Nyíregyháza: Programajánló cikkek ----
def nyiregyhaza(today, back_days=30):
    s = get("https://www.nyiregyhaza.hu/category/programajanlo")
    urls = sorted(set(re.findall(r"https://www\.nyiregyhaza\.hu/post/[a-z0-9-]+-\d{4}-\d{2}-\d{2}", s)))
    out = []
    for u in urls:
        pub = dt.date.fromisoformat(u[-10:])
        if (today - pub).days > back_days: continue
        try:
            b = BeautifulSoup(get(u), "html.parser")
            og = b.find("meta", property="og:title"); h1 = b.find("h1")
            title = (og.get("content") if og else None) or (h1.get_text(" ", strip=True) if h1 else u)
            for x in b(["script", "style", "svg", "noscript", "nav", "header", "footer"]): x.decompose()
            body = b.select_one(".blog-post .post-content") or b.select_one(".post-content") or b   # csak a cikk törzse (az oldalsáv ajánlói nélkül)
            ps = [p.get_text(" ", strip=True) for p in body.find_all(["p", "h3", "li"]) if len(p.get_text(strip=True)) > 20]
            out.append({"source": "nyiregyhaza.hu", "city": "Nyíregyháza", "km": 70, "published": str(pub),
                        "title": title, "url": u, "text": " ".join(ps)[:2500]})
        except Exception as e: print("HIBA nyiregyhaza", u, e, file=sys.stderr)
    return out

# ---- Hortobágyi Nemzeti Park: havi programösszesítők ----
HO = ["január", "február", "március", "április", "május", "június", "július", "augusztus", "szeptember", "október", "november", "december"]
def hnp(today):
    s = get("https://www.hnp.hu/hu/szervezeti-egyseg/turizmus")
    want = {HO[today.month - 1][:-1].lower(), HO[today.month % 12][:-1].lower()}   # pl. „decembe”, „januá”
    out, seen = [], set()
    for a in BeautifulSoup(s, "html.parser").find_all("a", href=True):
        t = a.get_text(" ", strip=True); href = urllib.parse.urljoin("https://www.hnp.hu", a["href"])
        if not re.search(r"programok$", t, re.I) or href in seen: continue
        if not any(t.lower().startswith(w[:5]) for w in want): continue
        seen.add(href)
        try:
            b = BeautifulSoup(get(href), "html.parser")
            for x in b(["script", "style", "svg", "noscript", "nav", "header", "footer"]): x.decompose()
            main = b.find("main") or b.find(class_=re.compile("content|cikk|article")) or b
            out.append({"source": "hnp.hu", "city": "Hortobágy", "km": 40, "published": None, "title": t, "url": href,
                        "text": re.sub(r"\s+", " ", main.get_text(" ", strip=True))[:6000]})
        except Exception as e: print("HIBA hnp", href, e, file=sys.stderr)
    return out

if __name__ == "__main__":
    today = dt.date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else dt.date.today()
    ev = nagyvarad(today, 10); arts = nyiregyhaza(today) + hnp(today)
    print(len(ev), "nagyváradi esemény;", len(arts), "cikk/oldal")
    for e in ev: print(" ", e["date"], e["end"] or "", e["time"] or "", "|", e["title"][:60], "|", (e["place"] or "")[:30], "|", e["cat"])
    for a in arts: print(" ", a["source"], a["published"], "|", a["title"][:70], "|", len(a["text"]))


def nagyvarad_walks(today, days):
    """Csatlakozós (nyilvános) magyar nyelvű KultúrSéták a nagyvárad.hu foglalási naptárából."""
    import datetime as dt
    d = json.loads(get("https://xn--nagyvrad-dza.hu/wp-json/nagyvarad/v1/szabad-idopontok"))
    out = []
    for day, v in sorted(d.get("days", {}).items()):
        dd = dt.date.fromisoformat(day)
        if not (today <= dd < today + dt.timedelta(days=days)): continue
        for j in v.get("joins") or []:
            m = j if isinstance(j, (int, float)) else (j[0] if isinstance(j, list) and j else (j.get("start") or j.get("t") if isinstance(j, dict) else None))
            tm = None
            if isinstance(m, (int, float)):
                m = int(m) - 60  # román idő -> magyar idő
                tm = f"{m//60:02d}:{m%60:02d}"
            out.append({"date": day, "end": None, "time": tm, "until": None,
                        "title": "Csatlakozós belvárosi KultúrSéta magyarul (1,5 óra, 3000 Ft/fő)",
                        "place": "Nagyvárad belváros (találkozó egyeztetéskor)", "city": "Nagyvárad", "cat": "kultur", "free": False,
                        "details": "Magyar nyelvű idegenvezetett séta, bárki csatlakozhat. Foglalás: +36 30 541 6447. Nyers adat: " + json.dumps(j, ensure_ascii=False),
                        "url": "https://nagyvárad.hu/setaljunk-egyutt-nagyvaradon/#idopontok", "source": "nagyvárad.hu",
                        "note": "Románia – az időpont magyar idő szerint (helyi idő -1 óra); ellenőrizd a nyers adatot"})
    return out
