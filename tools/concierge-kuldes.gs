/* Hotel Délibáb – a kijelző Concierge-kéréseinek továbbítása e-mailben (Google Apps Script).
   A saját Google-fiókjában fut (script.google.com). A kulcsot a beallitas() készíti, és csak a
   fiókjában, illetve a kijelző böngészőjében tárolódik: a nyilvános GitHub-mappába soha ne kerüljön. */

const CIMZETT = "";       // ide jön a kéréseket fogadó e-mail-cím (a nyilvános mappában üresen marad)
const NAPI_MAX = 80;      // legfeljebb ennyi levél naponta
const TIZPERCES_MAX = 15; // legfeljebb ennyi levél 10 percenként
const KATEGORIAK = ["Minibár-bekészítés","Párnamenü","Takarítás kérése","Műszaki hiba bejelentése","Egyéb kérés","PRÓBA"];

/* Egyszer kell lefuttatni a szerkesztőből: engedélyt kér a levélküldésre, és kiírja a kulcsot. */
function beallitas() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty("KULCS")) p.setProperty("KULCS", (Utilities.getUuid()+Utilities.getUuid()).replace(/-/g,""));
  console.log("Ma még küldhető levelek száma: " + MailApp.getRemainingDailyQuota());
  console.log("A KULCS (ezt kell a kijelző bekötés oldalára beírni): " + p.getProperty("KULCS"));
}

function doPost(e) {
  let v;
  try { v = kuld_(JSON.parse(e.postData.contents)); }
  catch (err) { console.error(err); v = {ok:false, hiba:"hiba"}; }
  return ContentService.createTextOutput(JSON.stringify(v)).setMimeType(ContentService.MimeType.JSON);
}

const sor_ = (x,n) => String(x==null?"":x).replace(/[\u0000-\u001f\u007f]+/g," ").trim().slice(0,n);

function kuld_(d) {
  const p = PropertiesService.getScriptProperties(), kulcs = p.getProperty("KULCS");
  if (!kulcs || d.kulcs !== kulcs) return {ok:false, hiba:"kulcs"};
  const kat = sor_(d.kat,40), szoba = sor_(d.szoba,4), nev = sor_(d.nev,60), id = sor_(d.id,40);
  if (KATEGORIAK.indexOf(kat)<0 || !/^\d{1,4}$/.test(szoba) || nev.length<2 || !/^[\w-]{8,40}$/.test(id)) return {ok:false, hiba:"adat"};

  const zar = LockService.getScriptLock(); zar.waitLock(10000);
  try {
    const c = CacheService.getScriptCache();
    if (c.get("id"+id)) return {ok:true};                       // ugyanaz a kérés újraküldve: nem megy ki kétszer
    const nap = Utilities.formatDate(new Date(),"Europe/Budapest","yyyy-MM-dd"), [n0,db0] = (p.getProperty("NAPI")||"").split("|");
    const db = n0===nap ? +db0 : 0, tk = "t"+Math.floor(Date.now()/600000), tiz = +(c.get(tk)||0);
    if (db>=NAPI_MAX || tiz>=TIZPERCES_MAX) return {ok:false, hiba:"sok"};

    const ft = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g," ")+" Ft";
    let ossz = 0;
    const tetelek = (Array.isArray(d.tetelek)?d.tetelek:[]).slice(0,30).map(x=>{
      const m = Math.max(1,Math.min(20,Math.round(+x.db)||1)), ar = Math.max(0,Math.min(100000,+x.ar||0)); ossz += m*ar;
      return "  • "+(d.darabos?m+" × ":"")+sor_(x.nev,100)+(ar?" – "+ft(m*ar):"");
    });
    const ido = Utilities.formatDate(new Date(),"Europe/Budapest","yyyy.MM.dd. HH:mm"), megj = sor_(d.megj,300);
    const s = ["Kérés: "+kat, "Szoba: "+szoba, "Név: "+nev, "Beérkezett: "+ido, "A vendég nyelve: "+sor_(d.nyelv,20), ""];
    if (tetelek.length) s.push("Részletek:", tetelek.join("\n"));
    if (ossz) s.push("Összesen: "+ft(ossz));
    if (megj) s.push("", "A vendég megjegyzése: "+megj);
    s.push("", "Teljesítés előtt: a szobaszámot és a nevet egyeztetni kell a vendéglistával."+(ossz?" Fizetős tétel van benne, ezért a szobát is fel kell hívni.":""),
           "", "Ezt a levelet a lobbyban lévő kijelző küldte.");
    MailApp.sendEmail({to:CIMZETT, subject:"Concierge: "+kat+" – "+szoba+". szoba", body:s.join("\n"), name:"Hotel Délibáb Concierge"});
    c.put("id"+id,"1",21600); c.put(tk,String(tiz+1),900); p.setProperty("NAPI",nap+"|"+(db+1));
    return {ok:true};
  } finally { zar.releaseLock(); }
}
