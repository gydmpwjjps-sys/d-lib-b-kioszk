# Hotel Délibáb – érintőképernyős kioszk

## Távoli frissítés (ajánlott üzemmód)
A kioszkot egy webes tárhelyről érdemes futtatni (pl. https://hoteldelibab.hu/kioszk/ vagy GitHub Pages). Így bármilyen változtatás után elég a fájlokat feltölteni, a tablethez nem kell hozzányúlni.

1. Töltse fel a mappa teljes tartalmát a tárhelyre (index.html, setup.html, sw.js, version.json, img/). A config.js-t NE töltse fel.
2. Fully Kiosk → Start URL: a feltöltött index.html címe (https).
3. A tableten egyszer nyissa meg a setup.html oldalt (ugyanazon a címen), és írja be a TeamUp adatokat. Ezek csak a tablet böngészőjében tárolódnak, a szerverre nem kerülnek fel.
4. Frissítéskor a version.json-ban növelje a verziószámot. A tablet 5 percenként ellenőrzi, és ha egy perce senki nem érintette (és nincs nyitva foglalás vagy űrlap), magától újratölt. Az aktuális verzió halványan látszik a főoldal bal alsó sarkában.
5. Ha megszakad a hálózat, a kioszk a legutóbb betöltött tartalmat mutatja tovább (a foglalás és a külső űrlapok ilyenkor nem működnek).

Opcionális: a Fully Cloud (Fully Kiosk PLUS) felületéről távolról is újraindítható, újratölthető és képernyőképpel ellenőrizhető a tablet.

## Telepítés a kijelzőre helyi fájlként (Android, 1920×1080)
1. Telepítse a **Fully Kiosk Browser** alkalmazást (Play Áruház; a PLUS licenc kell a teljes kioszk zároláshoz).
2. Másolja a teljes mappát (index.html, img/, config.js) a tabletre, például a `Download/kiosk` mappába.
3. Fully Kiosk → Settings → Web Content → Start URL: `file:///sdcard/Download/kiosk/index.html`
4. Ajánlott beállítások:
   - Kiosk Mode: be (a vendég nem tud kilépni)
   - Screen orientation: Landscape
   - Web Zoom and Scaling → Enable Zoom: ki
   - Keep screen on: be
   - Reload on network reconnect: be

A program bármilyen felbontásra arányosan méreteződik, de 1920×1080-ra készült.

## TeamUp bekötés
1. Nevezze át a `config.example.js` fájlt `config.js`-re.
2. Töltse ki:
   - `apiKey`: a TeamUp API kulcs
   - `calendarKey`: egy megosztási link kulcsa. Javaslat: külön link a kioszknak, csak a Mirage és a masszőr alnaptárakra, **„Modify from same link”** jogosultsággal. Így a kioszk látja a foglaltságot, de csak a saját maga által létrehozott eseményeket módosíthatja.
   - `restaurant.subcalendarId`: a Mirage asztalfoglalások alnaptára
   - `massage.therapists`: masszőrönként egy alnaptár azonosítója
3. Amíg nincs `config.js`, a program demó módban fut (a bal alsó sarokban jelzi).

## Hogyan számolja a szabad helyet?
- **Mirage:** egy foglalás 120 percig foglalja a helyet. Egy időpont akkor szabad, ha az átfedő foglalások létszáma és az új társaság létszáma együtt sem haladja meg a 36 főt. A létszámot az esemény címének elejéből olvassa ki („4 fő – Kovács Anna”), ezért a kézzel felvitt foglalásokat is így érdemes elnevezni. Ha a címből nem derül ki a létszám, 4 főt számol.
- **Masszázs:** egy időpont akkor szabad, ha legalább egy masszőr alnaptárában nincs átfedés (a kezelés ideje + 10 perc átállás). A foglalás az első szabad masszőrhöz kerül.
- Közvetlenül a küldés előtt újra lekérdezi a naptárt, így két egyidejű foglalás nem ütközhet.

## Létrehozott TeamUp esemény
- Cím: `4 fő – Kovács Anna (214)` vagy `Calm Harmony Ritual – Kovács Anna (214)`
- Ki: a vendég neve
- Jegyzet: szobaszám, telefonszám, a vendég nyelve, megjegyzés, „Kioszkról foglalva”

## Egyéb
- 90 másodperc érintés nélkül → visszaáll a magyar nyelvű főoldalra.
- A nyitvatartást, a masszázsok időpontjait (most 10:00–19:00) és a többi paramétert a `config.js`-ben lehet módosítani. A szövegek és az árak az `index.html` elején, a `MASSAGES` és `L` blokkban vannak. A Concierge masszázslistája (név, perc, ár, rövid leírás 7 nyelven) a `concierge/index.html` `MASSAGES` blokkjában van, forrása a hoteldelibab.hu/delibab-wellness oldal; az `ig` dátummal megadott ajánlat a határnap után magától eltűnik.

## Concierge (3D makettes kezdőképernyő) – próbaváltozat
- Cím: `…/concierge/` (a mappában: `index.html`, `makett.js`, `walls.js`, `three.min.js`). Az éles kioszk a gyökérben lévő `index.html`, ezt a próbaváltozat nem módosítja.
- A képek, a `data/` (programok, látnivalók), a `config.js`, a `setup.html`-ben megadott TeamUp adatok és a `version.json` **közösek** a kioszkkal. Ezért a napi programfrissítés itt is megjelenik, és ha a készüléken be van állítva a TeamUp, a foglalás itt is éles.
- Helyszínek helye és a lobbytól oda vezető piros útvonal: `makett.js`, `HELYEK` (`t`: terület, `ut`: az út töréspontjai, méterben, az alaprajz szerint). A liftaknák: `LIFTEK`. Nevük, helyleírásuk és nyitvatartásuk: `concierge/index.html`, `CT` és `HELY`.
- Ha a kioszk szövegein, árain vagy a foglaláson változtat, a `concierge/index.html`-ben is át kell vezetni.
- WebGL nélküli készüléken a makett helyén fotó látszik, minden más működik.
- **Mirage terasz (időjárásfüggő):** kézzel kapcsolható a `data/terasz.json` fájlban, az érték `nyitva` vagy `zarva`. A GitHubon: a fájl megnyitása → ceruza ikon → az érték átírása → „Commit changes”. A kijelző pár percen belül átveszi, a `version.json`-t nem kell módosítani. Zárva a terasz nincs a listában, a maketten csak a körvonala látszik.
- **Aloldalak:** a szállodai helyek oldala a 3D makettel és a lobbyból odavezető útvonallal kezdődik (`TERKEP` az `index.html`-ben: melyik oldalhoz melyik helyszínek tartoznak).
- **Éttermek és bárok:** a makett felül rögzítve marad, a kiválasztott hely leírása alá görget, a bal oldali képsor pedig a hely saját fotóira vált (`HELYGAL` az `index.html`-ben, képek: `img/b_*.jpg`, 720×968 arányú kivágások a hoteldelibab.hu fotóiból). Stockfotó ne kerüljön ide.
- **Concierge (kérések a szobához):** a választék és a szövegek a `concierge/keres.js` fájlban vannak. A minibár a valódi választék és ár (`minibar egyeni atiros_RENDELOLAP_2026_07_01.pdf` és `MINIBÁR 2026 JÚNIUS.xlsx`; árváltozáskor az `ar` mezőt kell átírni). A párnamenü is a valódi választék (`PARNAMENU_ONLINE_HU.pdf`, képek: `concierge/parna/`), a többi egyelőre MINTA. A küldés alapból ki van kapcsolva: a kérés sehová nem megy el, és ezt a vendég is látja. A szobaszám és a név csak a memóriában van, küldéskor, kilépéskor és 60 másodperc tétlenség után törlődik.
- **Concierge-kérések e-mailben:** a levelet a `tools/concierge-kuldes.gs` küldi a szálloda Google-fiókjából a benne megadott címre (`CIMZETT`). Bekapcsolás:
  1. script.google.com → új projekt → a `.gs` fájl tartalmának bemásolása, mentés.
  2. A `beallitas` függvény futtatása egyszer, az engedély megadása; a naplóban megjelenik a kulcs.
  3. Deploy → New deployment → Web app; Execute as: Me; Who has access: Anyone → Deploy. A kapott cím `/exec` végű.
  4. A kijelzőn a `…/concierge/bekotes.html` oldalon a cím és a kulcs megadása, majd „Mentés és próbalevél”. Csak sikeres próba után kapcsol be, és csak azon a készüléken.
  A kulcsot **soha ne tegye a GitHubra**. Kulcs nélkül a küldő semmit nem küld, naponta legfeljebb 80 levelet enged, és a címzett kívülről nem módosítható. A vendég csak visszaigazolt küldés után látja, hogy a kérése elment; hiba esetén újrapróbálhatja, vagy a recepció számát kapja.
- **Mirage séfajánlat és étlap:** a `data/mirage.json` fájlból jön, ezt a `python3 tools/mirage_menu.py` tölti a mirage-etterem.hu magyar és angol oldaláról. A német, lengyel, szlovák, román és ukrán nevek a `tools/mirage_forditas.tsv`-ben vannak; a még le nem fordított új tétel angolul jelenik meg. Ha az oldal szerkezete megváltozik, a program hibát jelez, és a régi étlap marad. Ugyanez a program olvassa be az „Ünnepi nyitvatartás” blokkot is: a kijelző kiírja, és az asztalfoglalás ezeken a napokon ehhez igazodik (az utolsó foglalható időpont zárás előtt egy órával van, mint máskor).
