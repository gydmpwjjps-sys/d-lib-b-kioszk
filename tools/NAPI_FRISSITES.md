# Napi programfrissítés – munkautasítás

Ezt a leírást a naponta futó ütemezett feladat követi. Cél: a kioszk „Programok és látnivalók” oldalán mindig a következő 10 nap programjai szerepeljenek, 7 nyelven.

## Lépések

1. A tároló gyökerében futtasd: `python3 tools/update_programs.py` (bs4 kell hozzá: `pip install --break-system-packages beautifulsoup4`).
   Ez létrehozza a `data/events_raw.json` fájlt (magyar nyers lista: hajduszoboszlo.hu API + programturizmus.hu).
2. Ebből állítsd össze a `data/programs.json` fájlt. A szerkezet ugyanaz, mint a jelenlegi fájlé:
   ```
   {"updated":"ÉÉÉÉ-HH-NNTÓÓ:PP","from":"ma","to":"ma+10","events":[
     {"id":"egyedi-azonosito","date":"ÉÉÉÉ-HH-NN","end":"ÉÉÉÉ-HH-NN vagy hiányzik","time":"ÓÓ:PP vagy hiányzik",
      "city":"Hajdúszoboszló|Debrecen|Nyíregyháza|Hortobágy|Nádudvar|…","km":0,"place":"helyszín",
      "ic":"zene|gyerek|naptar|info|wellness|tanya","free":true/false,"url":"forrás link",
      "t":{"hu":"cím","en":"…","de":"…","pl":"…","sk":"…","ro":"…","uk":"…"},
      "d":{"hu":"egy rövid mondat","en":"…","de":"…","pl":"…","sk":"…","ro":"…","uk":"…"}}]}
   ```
   Szabályok:
   - **Konkurens szállodák, éttermek, panziók, apartmanok, cukrászdák ajánlatait és helyszíneit hagyd ki** (pl. Hotel Silver, Barátság Hotel, Nelson Hotel bowling/étterem). A Hungarospa / Aqua-Palace fürdő nem konkurens, maradhat.
   - **Debrecen** (forrás: debreceniprogramok.com, a `tags` mezőben a címkékkel): a szállodai vendégnek érdekes programokat válogasd ki, naponta legfeljebb kb. 5-öt. Előnyben: advent és ünnepi programok, koncertek, családi és gyerekprogramok, kiállításmegnyitók és tárlatvezetések, színház, bábszínház, táncműsor, vásár. Hagyd ki: rendszeres sport- és fitneszórák (aquafitness, jóga, gerinctorna stb.), egyetemi bulik és klubestek, átlagos mozivetítések, kerekasztal-beszélgetések és szakmai előadások. Az időpontot, helyszínt és a jegyárat (ha a leírásban szerepel) a debreceniprogramok.com adataiból vedd.
   - **Nyíregyháza és Hortobágy** (cikkek: `data/articles_raw.json`): ezek hírek és havi összesítők, nem eseménylisták. Olvasd ki belőlük a következő 10 napba eső, konkrét dátummal (és ha van, időponttal, helyszínnel) megadott programokat. A dátum nélküli, már lezajlott vagy nem program jellegű cikkeket (menetrend, sporteredmény, díjátadó-beszámoló) hagyd ki. A `url` a cikk címe legyen.
   - **Nagyvárad** (forrás: nagyvárad.hu, `city: "Nagyvárad"`, `km: 70`): Romániában van: tegyél az eseményre `"abroad": true` mezőt – a kioszk ebből külön, kiemelt figyelmeztetést jelenít meg (határátlépés, személyi/útlevél, magyar idő), ezt a `d` leírásba NE írd bele. Az időpont az adatban már magyar idő szerint szerepel. Csak a vendégnek érdekes kulturális programokat, koncerteket, fesztiválokat vedd át. A „Csatlakozós belvárosi KultúrSéta” tételek (nagyvárad.hu foglalási naptár) magyar nyelvű, bárki által csatlakozható séták – ezeket mindig vedd fel `abroad: true`-val; ha az időpont a nyers adatból nem egyértelmű, időpont nélkül, „foglalás: +36 30 541 6447” megjegyzéssel. A kioszk román nyelvű nézetében a külföld-figyelmeztetés automatikusan nem jelenik meg.
   - Az ismétlődő tételeket (ugyanaz az esemény két forrásból, eltérő címmel) vond össze; a hajduszoboszlo.hu adatát részesítsd előnyben.
   - Hagyd ki az egész éves gyűjtőajánlatokat és a 45 napnál hosszabb tételeket; a többnapos vásárok (advent stb.) maradhatnak.
   - Csak valódi, dátumozott programok kerüljenek be. Ne találj ki időpontot, árat vagy részletet: ami a forrásban nincs benne, azt hagyd el.
   - A `km` a szállodától közúton: Hajdúszoboszló 0, Ebes 8, Nádudvar 18, Debrecen 20, Balmazújváros 25, Hortobágy 40, Nyíregyháza 70, Tiszafüred 75, Tisza-tó/Poroszló 85.
   - A `t` a cím fordítása (tulajdonnevek, zenekarnevek maradnak), a `d` egy rövid (legfeljebb ~15 szavas) leírás mind a 7 nyelven. Magázó, nyugodt hangnem, felkiáltójel nélkül.
   - Ha a forrás hibát ad vagy üres, tartsd meg az előző `data/programs.json` még érvényes (mai vagy későbbi) tételeit.
3. A `data/sights.json` (látnivalók) fájlhoz ne nyúlj, hacsak egy látnivaló véglegesen meg nem szűnt.
   **Mirage étlap, séfajánlat és ünnepi nyitvatartás:** futtasd: `python3 tools/mirage_menu.py`. Ha `FORDÍTANI KELL:` sorokat ír ki, vedd fel ezeket a `tools/mirage_forditas.tsv`-be (magyar, majd de, pl, sk, ro, uk, tabulátorral elválasztva), és futtasd újra. Ha `HIBA` sort ír ki, annál a résznél a régi adat marad; a hibát írd bele a futás összefoglalójába, az ünnepi nyitvatartásnál külön kiemelve, mert az asztalfoglalás is ahhoz igazodik. Ha hibával megáll vagy az oldal nem érhető el, a `data/mirage.json` maradjon a régi, és a programfrissítést ettől függetlenül fejezd be. Árat, fogást ne írj át kézzel.
4. Növeld a `version.json` verziószámát: `{"version":"ÉÉÉÉ.HH.NN-p"}` formában (p = a napi programfrissítés jele).
5. Commit üzenet: `Programok frissítése ÉÉÉÉ-HH-NN`, majd push a `main` ágra. A tablet 5 percen belül, tétlen állapotban magától újratölt.
