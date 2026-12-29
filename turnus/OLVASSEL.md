# Étkezési turnusválasztó (Jotform-widget) – próbaváltozat

Cím: `https://gydmpwjjps-sys.github.io/d-lib-b-kioszk/turnus/`

A vendég megadja az érkezést, az éjszakákat és a létszámot, majd naponta látja a szabad helyeket, és turnust választ. A mappa a kioszktól független, annak fájljait nem használja.

## Honnan jönnek a szabad helyek?
A Google-táblázat „Szabad helyek” lapjáról. Ehhez a táblázatnak megtekinthetőnek kell lennie a link birtokában.

**Ez egy külön, nyilvános táblázat, amelyben csak ezek a számok vannak.** IMPORTRANGE képlettel veszi át őket a személyzet zárt táblázatából. A foglalásokat tartalmazó táblázatot nem szabad nyilvánossá tenni.

A vendég csak azt látja, hogy van-e hely, számot nem. A nyilvános lap legfeljebb 20-at mutat, így a valódi foglaltság onnan sem olvasható ki. A pontos számok a személyzet zárt táblázatában vannak.

Oszlopok: `Datum` (szöveg, éééé-hh-nn), `R1`, `R2`, `Rmod`, `V1`, `V2`, `Vmod`, `Megjegyzes`, és a szabad etetőszékek: `RS1`, `RS2`, `VS1`, `VS2`. A mód: `két turnus`, `közös` vagy `zárva`.

## Beállítás a Jotformban
- Típus: iFrame Widget, URL: a fenti cím.
- Nem kötelező paraméter: `TablaAzonosito` – másik táblázat azonosítója. Ha üres, a próbatáblázatot olvassa.
- Nyelv: a böngésző nyelve, vagy az URL végén `?nyelv=de` (hu, en, de, pl, es).

## Mit ad vissza?
Olvasható szöveget és egy kódsort, például:
`3 fő, érkezés: 2027-02-10, 2 éj | … | KÓD: 2027-02-10V1 2027-02-11R2 2027-02-11V1 2027-02-12R2`
Ha a vendég etetőszéket kér, a kódsor előtt ez áll: `etetőszék: 1`.
R = reggeli, V = vacsora, 1/2 = turnus, 0 = várólista. A várólista utáni szám a kért turnus: `V01` = az I., `V02` = a II. turnusra vár, `V00` = bármelyikre. A táblázat ebből számolja a foglaltságot.

## Ha valami nem működik
- Ha a táblázat nem érhető el, a widget turnusválasztást enged szabad helyek nélkül, „a recepció visszaigazolja” megjegyzéssel.
- A turnusidőpontok az `index.html` elején, az `IDO` sorban módosíthatók.

## Allergének
Csak darabszám kerül a beküldésbe, név nélkül, és csak akkor, ha a vendég hozzájárul: `allergének: Glutén 1; Tej (laktóz) 2 | hozzájárulás az allergiaadatokhoz: igen`.
