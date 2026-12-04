"""Programturizmus.hu programoldalak dátumozott eseménylistájának kigyűjtése.

Használat: python3 scrape.py <oldal-url> [...]
Kimenet (stdout): JSON lista {date, end, time, title, details, city, url, source}
"""
import json, re, sys, urllib.request
from bs4 import BeautifulSoup

UA = {"User-Agent": "Mozilla/5.0 (DelibabKiosk/1.0)"}
DATE = re.compile(r"(\d{4})\.(\d{2})\.(\d{2})\.(?:\s*(\d{1,2}:\d{2}))?(?:\s*-\s*(?:(\d{4})\.(\d{2})\.(\d{2})\.)?\s*(\d{1,2}:\d{2})?)?")

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40).read().decode("utf-8", "ignore")

def rows(url):
    b = BeautifulSoup(get(url), "html.parser")
    out = []
    for p in b.find_all("p", style=lambda s: s and "min-width:215px" in s):
        m = DATE.search(p.get_text(" ", strip=True))
        if not m: continue
        box = p.find_parent("div").find_next_sibling("div")
        if not box: continue
        ps = [x.get_text(" ", strip=True) for x in box.find_all("p") if x.get_text(strip=True) and x.get_text(strip=True) != "Megnézem"]
        if not ps: continue
        a = box.find("a", href=True)
        y, mo, d, t1, y2, mo2, d2, t2 = m.groups()
        out.append({
            "date": f"{y}-{mo}-{d}", "end": f"{y2}-{mo2}-{d2}" if y2 else None,
            "time": t1, "until": t2, "title": ps[0], "city": ps[-1] if len(ps) > 1 else None,
            "details": " ".join(ps[1:-1])[:600] if len(ps) > 2 else "", "url": a["href"] if a else url, "source": url})
    return out

if __name__ == "__main__":
    allr = []
    for u in sys.argv[1:]:
        try: allr += rows(u)
        except Exception as e: print("HIBA", u, e, file=sys.stderr)
    seen, res = set(), []
    for r in sorted(allr, key=lambda r: (r["date"], r["time"] or "")):
        k = (r["date"], r["title"].lower())
        if k in seen: continue
        seen.add(k); res.append(r)
    json.dump(res, sys.stdout, ensure_ascii=False, indent=1)
