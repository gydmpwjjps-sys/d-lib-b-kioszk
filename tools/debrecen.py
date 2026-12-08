"""debreceniprogramok.com – Debrecen város programnaptára.

A lista JSON-ban lapozható (/hu/programok?date[]=...&page=N, X-Requested-With fejléccel),
minden eseményhez a saját oldaláról vesszük a dátumot, időt, jegyárat és a leírás elejét.
Használat: python3 debrecen.py [kezdő-nap ÉÉÉÉ-HH-NN] [napok száma]
"""
import json, re, sys, time, datetime as dt, urllib.request, urllib.parse
from bs4 import BeautifulSoup

BASE = "https://debreceniprogramok.com/hu/programok"
UA = {"User-Agent": "Mozilla/5.0 (DelibabKiosk/1.0)", "X-Requested-With": "XMLHttpRequest", "Accept": "application/json, text/html"}
HO = {m: i + 1 for i, m in enumerate("január február március április május június július augusztus szeptember október november december".split())}

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40).read().decode("utf-8", "ignore")

def parse_day(txt, today):
    """'ma', 'holnap', 'december 12.', '2027. január 1.' -> date"""
    txt = txt.strip().lower()
    if txt.startswith("ma"): return today
    if txt.startswith("holnap"): return today + dt.timedelta(days=1)
    m = re.search(r"(?:(\d{4})\.\s*)?([a-záéíóöőúüű]+)\s+(\d{1,2})\.", txt)
    if not m or m.group(2) not in HO: return None
    y = int(m.group(1)) if m.group(1) else today.year
    d = dt.date(y, HO[m.group(2)], int(m.group(3)))
    if not m.group(1) and d < today - dt.timedelta(days=60): d = d.replace(year=y + 1)
    return d

def detail(url, today):
    b = BeautifulSoup(get(url), "html.parser")
    for x in b(["script", "style", "svg", "noscript"]): x.decompose()
    lines = [l for l in b.get_text("\n", strip=True).split("\n") if l.strip()]
    out = {"dates": [], "time": None, "price": None, "desc": "", "place_addr": None}
    try:
        i = lines.index("naptárba")                       # a dátum/idő blokk a „naptárba” gomb előtt áll
        head = lines[max(0, i - 6):i]
        for l in head:
            if re.fullmatch(r"\d{1,2}:\d{2}(\s*-\s*\d{1,2}:\d{2})?", l): out["time"] = l
            else:
                for part in re.split(r"\s+-\s+", l):
                    d = parse_day(part, today)
                    if d: out["dates"].append(d)
    except ValueError: pass
    if "Leírás" in lines:
        j = lines.index("Leírás"); body = []
        for l in lines[j + 1:]:
            if l in ("Szervező", "Helyszín", "Tovább a jegyekhez"): break
            body.append(l)
        txt = " ".join(body)
        m = re.search(r"Jegyár[^:]*:\s*([^|]{2,60}?Ft)", " | ".join(body))
        if m: out["price"] = m.group(1).strip()
        out["desc"] = txt[:900]
    if "Helyszín" in lines:
        k = lines.index("Helyszín")
        for l in lines[k + 1:k + 5]:
            if re.match(r"\d{4} Debrecen", l): out["place_addr"] = l
    return out

def events(start=None, days=10, pause=0.4):
    start = start or dt.date.today(); end = start + dt.timedelta(days=days)
    q = [("date[]", f"{start} 00:00:00"), ("date[]", f"{end} 23:59:59")]
    res, page, pages = [], 1, 1
    while page <= pages:
        d = json.loads(get(BASE + "?" + urllib.parse.urlencode(q + [("page", page)])))
        pages = d.get("pages") or 1
        for c in BeautifulSoup(d.get("html", ""), "html.parser").find_all(attrs={"data-event-id": True}):
            a = c.find("a", class_="event-title");
            if not a: continue
            loc = c.find(class_="event-location"); dat = c.find(class_="event-date")
            img = c.find("img")
            res.append({"eid": c["data-event-id"], "title": a.get_text(" ", strip=True), "url": a["href"],
                        "place": loc.get_text(" ", strip=True) if loc else None,
                        "when": dat.get_text(" ", strip=True) if dat else "",
                        "tags": [t.get_text(strip=True) for t in c.find_all(class_="event-tag")],
                        "img": img.get("data-src") if img else None})
        page += 1; time.sleep(pause)
    seen, out = set(), []
    for r in res:
        if r["eid"] in seen: continue
        seen.add(r["eid"])
        try: det = detail(r["url"], start); time.sleep(pause)
        except Exception as e: det = {"dates": [], "time": None, "price": None, "desc": "", "place_addr": None}
        first = parse_day(r["when"], start)
        ds = det["dates"] or ([first] if first else [])
        if not ds: continue
        tm = det["time"] or (re.search(r"\d{1,2}:\d{2}", r["when"]) or [None])[0]
        out.append({"date": str(min(ds)), "end": str(max(ds)) if max(ds) != min(ds) else None,
                    "time": tm.split("-")[0].strip() if tm else None, "until": tm.split("-")[1].strip() if tm and "-" in tm else None,
                    "title": r["title"], "place": r["place"], "city": "Debrecen", "cat": ", ".join(r["tags"]) or None,
                    "free": "ingyenes" in [t.lower() for t in r["tags"]], "price": det["price"],
                    "details": det["desc"], "url": r["url"], "source": "debreceniprogramok.com"})
    return out

if __name__ == "__main__":
    s = dt.date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else None
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 10
    json.dump(events(s, n), sys.stdout, ensure_ascii=False, indent=1)
