// Hotel Délibáb kioszk – beállítások
// Másolja le "config.js" néven az index.html mellé, és töltse ki.
// Ha nincs config.js (vagy üres az apiKey), a program DEMÓ módban fut:
// minden működik, de a foglalás nem kerül a TeamUp naptárba.

window.KIOSK_CONFIG = {
  teamup: {
    apiKey: "",            // TeamUp API kulcs (Teamup-Token)
    calendarKey: "",       // naptár-kulcs (link), amivel olvasni és új eseményt létrehozni lehet
    tz: "Europe/Budapest"
  },

  restaurant: {
    subcalendarId: 0,      // a Mirage asztalfoglalások alnaptárának azonosítója
    capacity: 36,          // egyszerre leülthető vendégek száma
    maxParty: 10,          // ennél nagyobb társaság telefonon foglal
    days: [3, 4, 5, 6],    // nyitva: 0=vasárnap … 6=szombat (most: szerda–szombat)
    firstSeating: "12:00",
    lastSeating: "21:00",   // a mirage-etterem.hu foglalója is 21:00-ig enged
    step: 30,              // percben
    duration: 120,         // egy foglalás ennyi ideig foglalja a helyet (perc)
    seating: ["inside", "terrace"], // télen csak ["inside"]; ha egy elem van, nem kérdez rá
    defaultParty: 4        // ha egy kézzel felvitt esemény címéből nem derül ki a létszám
  },

  massage: {
    // egy alnaptár masszőrönként; a program az első szabad masszőrhöz foglal
    therapists: [ /* { id: 1234567, name: "Anna" }, { id: 1234568, name: "Péter" } */ ],
    days: [0, 1, 2, 3, 4, 5, 6],
    open: "10:00",
    close: "19:00",
    step: 15,              // időpontrács (perc)
    buffer: 10             // átállás két vendég között (perc) – a meglévő foglalások előtt és után is
  },

  bookingDaysAhead: 14,    // hány napra előre lehet foglalni
  minLeadMinutes: 60,      // mai napra legalább ennyivel előre
  idleSeconds: 90,         // ennyi érintés nélküli idő után visszaáll a főoldalra
  defaultLang: "hu"
};
