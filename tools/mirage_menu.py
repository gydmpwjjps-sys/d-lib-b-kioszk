#!/usr/bin/env python3
"""A Mirage étlapja és havi séfajánlata a mirage-etterem.hu-ról -> data/mirage.json

A magyar és az angol oldalt párhuzamosan olvassa, a többi nyelvet a tools/mirage_forditas.tsv adja.
Ha az oldal szerkezete változik, vagy a két nyelv nem fedi egymást, HIBÁVAL megáll, és a régi fájl marad.
Az új, még le nem fordított tételeket kiírja: azok angolul jelennek meg, amíg nem kerülnek be a .tsv-be."""
import datetime, html, json, pathlib, re, subprocess, sys

GYOKER = pathlib.Path(__file__).resolve().parent.parent
KI = GYOKER/"data/mirage.json"
NY = ["de", "pl", "sk", "ro", "uk"]
AR = re.compile(r"^(\d[\d ]*) ?Ft(?: ?/ ?dkg)?$")

# szakasz: (azonosító, magyar címsor az oldalon, angol címsor)
SZAKASZ = [("eloetel", "ELŐÉTELEK", "STARTERS"), ("leves", "LEVESEK", "SOUPS"), ("steak", "ÉRLELT MARHAHÚSOK", "AGED BEEFS"),
           ("koret", "KÖRETEK", "SIDE DISHES"), ("foetel", "FŐÉTELEK", "MAIN COURSES"), ("pizza", "PIZZA", "PIZZA"),
           ("desszert", "DESSZERT", "DESSERTS"), ("gyerek", "LURKÓ MENÜ", "KIDS' MENU")]
CSOPORT = {"mirage chef ajánlás": "chef", "rib-eye": "ribeye", "bélszín": "belszin", "hátszín": "hatszin", "signature cuts": "cuts",
           "wagyu": "wagyu", "steak kóstoló": "kostolo", "josper & grill": "josper", "steak extra": "extra"}
FOGAS = {"Előétel", "Leves", "Főétel", "Desszert", "Pizza", "Köret"}
MARTAS_EN = {"Krémes zöldbors szósz": "Creamy green pepper sauce", "Füstös BBQ szósz": "Smoky BBQ sauce", "Mézes-mustáros glaze": "Honey mustard glaze",
             "Krémes cheddar szósz": "Creamy cheddar sauce", "Vörösboros jus": "Red wine jus", "Parmezán szósz": "Parmesan sauce",
             "Mirage Signature – Szarvasgombás jus": "Mirage Signature – Truffle jus", "Chimichurri szósz": "Chimichurri sauce",
             "Chili, méz, Laphroaig Whiskey +18 szósz": "Chilli, honey and Laphroaig whisky sauce (18+)"}


def hiba(s):
    sys.exit("HIBA: " + s + " A data/mirage.json nem változott.")


def sorok(url):
    r = subprocess.run(["curl", "-sSfL", "-m", "60", url], capture_output=True)
    if r.returncode:
        hiba(url + " nem érhető el: " + r.stderr.decode(errors="replace").strip())
    s = re.sub(r"(?s)<(script|style|noscript)[^>]*>.*?</\1>", "", r.stdout.decode("utf8"))
    s = re.sub(r"<img[^>]*>", "", s)
    s = html.unescape(re.sub(r"<[^>]+>", "", re.sub(r"<(br|/p|/div|/h\d|/li|/span)[^>]*>", "\n", s))).replace("\u200b", "").replace("\xad", "")
    return [x for x in (re.sub(r"\s+", " ", l).strip() for l in s.split("\n")) if x]


def tetelek(l):
    """sorok -> [(sorok az ár előtt, ár, dkg-ár-e)]"""
    ki, var = [], []
    for x in l:
        m = AR.match(x)
        if m:
            ki.append((var, int(m[1].replace(" ", "")), "dkg" in x))
            var = []
        else:
            var.append(x)
    return ki, var


def kozott(l, a, b, mi):
    try:
        i = next(k for k, x in enumerate(l) if x.lower() == a.lower())
        return l[i+1:next(k for k in range(i+1, len(l)) if l[k].lower() == b.lower())]
    except StopIteration:
        hiba(f"nem találom ezt a részt: {mi}.")


def main():
    ford = {}
    for l in (GYOKER/"tools/mirage_forditas.tsv").read_text("utf8").splitlines():
        m = l.split("\t")
        if l and l[0] != "#":
            if len(m) != 6:
                hiba("rossz sor a fordítások között: " + m[0])
            ford[m[0]] = dict(zip(NY, m[1:]))
    hianyzik = []

    def nyelv(hu, en):
        if not hu:
            return None
        v = {"hu": hu, "en": en}
        if hu in ford:
            v.update(ford[hu])
        elif hu != en:
            hianyzik.append(hu)
        return v

    def tetel(h, e, ar, dkg):
        if len(h) == 1 and " | " in h[0] and " | " in e[0]:
            h, e = h[0].split(" | ", 1), e[0].split(" | ", 1)
        if len(h) > 2 or len(h) != len(e) or not h:
            hiba(f"ismeretlen felépítésű tétel: {h} / {e}.")
        t = {"nev": nyelv(h[0], e[0]), "ar": ar}
        if len(h) == 2:
            t["leiras"] = nyelv(h[1], e[1])
        if dkg:
            t["dkg"] = True
        return t

    H, E = sorok("https://mirage-etterem.hu/"), sorok("https://mirage-etterem.hu/eng/")

    # havi séfajánlat (a menüpont után a második „séfajánlat” címsor a tényleges rész)
    i = [k for k, x in enumerate(H) if x.lower() == "séfajánlat"][-1:]
    j = [k for k, x in enumerate(E) if x.lower() == "chef's offer" or x.lower() == "chef’s offer"][-1:]
    if not i or not j:
        hiba("nincs meg a séfajánlat.")
    h, _ = tetelek(kozott(H[i[0]:], H[i[0]], "válogatott marhahúsok", "séfajánlat"))
    e, _ = tetelek(kozott(E[j[0]:], E[j[0]], "select cuts of beef", "chef's offer"))
    if not h or [x[1:] for x in h] != [x[1:] for x in e]:
        hiba("a magyar és az angol séfajánlat nem egyezik.")
    h[0][0].pop(0); e[0][0].pop(0)   # bevezető mondat
    sef = []
    for (a, ar, dkg), (b, _, _) in zip(h, e):
        kat = nyelv(a.pop(0), b.pop(0)) if a[0] in FOGAS else None
        t = tetel(a, b, ar, dkg)
        if kat:
            t["fogas"] = kat
        sef.append(t)

    # étlap
    szakaszok = []
    hv = next((k for k, x in enumerate(H) if " ● " in x), None)
    ev = next((k for k, x in enumerate(E) if " ● " in x), None)
    if hv is None or ev is None:
        hiba("nincs meg a nyomtatható étlap.")
    ha = max(k for k, x in enumerate(H[:hv]) if x == "ÉTLAP")
    ea = max(k for k, x in enumerate(E[:ev]) if x == "MENU")
    kezd = lambda l, a, v, cimek: [max((k for k in range(a, v) if l[k] == c), default=None) for c in cimek]
    hk, ek = kezd(H, ha, hv, [s[1] for s in SZAKASZ]), kezd(E, ea, ev, [s[2] for s in SZAKASZ])
    # az első szakasz a címsor első nagybetűs előfordulása
    if None in hk or None in ek or hk[1:] != sorted(hk[1:]) or ek[1:] != sorted(ek[1:]):
        hiba("megváltoztak az étlap szakaszai.")
    hk[0], ek[0] = H.index("ELŐÉTELEK", ha), E.index("STARTERS", ea)
    for n, (sid, _, _) in enumerate(SZAKASZ):
        a, _ = tetelek(H[hk[n]+1:(hk+[hv])[n+1]])
        b, _ = tetelek(E[ek[n]+1:(ek+[ev])[n+1]])
        if not a or [x[1:] for x in a] != [x[1:] for x in b]:
            hiba(f"a magyar és az angol étlap nem egyezik itt: {sid}.")
        lista = []
        for (x, ar, dkg), (y, _, _) in zip(a, b):
            cs = None
            if sid == "steak" and x[0].lower() in CSOPORT:
                cs = CSOPORT[x.pop(0).lower()]; y.pop(0)
            t = tetel(x, y, ar, dkg)
            if cs:
                t["csop"] = cs
            lista.append(t)
        szakaszok.append({"id": sid, "tetelek": lista})

    # mártások: csak a nyomtatható étlapon vannak
    m = []
    for x in kozott(H[hv:], "STEAK MÁRTÁSOK", "PIZZA", "mártások"):
        if " ● " in x:
            nev, ar = x.split(" ● ")
            if nev not in MARTAS_EN:
                hiba("új mártás, add meg az angol nevét a MARTAS_EN-ben: " + nev)
            m.append(tetel([nev], [MARTAS_EN[nev]], int(re.sub(r"\D", "", ar)), "dkg" in ar))
    szakaszok.insert(4, {"id": "martas", "tetelek": m})

    uj = {"sef": sef, "etlap": szakaszok}
    regi = json.loads(KI.read_text("utf8")) if KI.exists() else {}
    if {k: regi.get(k) for k in uj} != uj:
        KI.write_text(json.dumps({"frissitve": datetime.date.today().isoformat(), **uj}, ensure_ascii=False, indent=1), "utf8")
        print("data/mirage.json frissítve")
    else:
        print("nincs változás")
    print(len(sef), "séfajánlat,", {s["id"]: len(s["tetelek"]) for s in szakaszok})
    for x in dict.fromkeys(hianyzik):
        print("FORDÍTANI KELL:", x)


main()
