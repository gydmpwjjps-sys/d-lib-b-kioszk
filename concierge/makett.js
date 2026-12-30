// Hotel Délibáb 3D makett – a méretek a 2008-as emeleti és a 2012-es földszinti alaprajzból származnak.
{
/* Minden méret méterben, az alaprajzok koordinátáival: x balról jobbra (Superior → konferencia), y a hátsó kerttől az utca felé. */
const OX = 80, OY = 29;                       // a modell közepe
const KREM = 0xf4f1ec, NAP = 0xf0bf42, ARANY = 0xc8a15a;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

/* ---- útvonalak a lobbytól: a folyosók töréspontjai és az ajtók, az alaprajzról ---- */
const ITT = [80.2,31.6];
const UT_CLASSIC = [ITT,[78,32.8]], UT_SUPERIOR = [...UT_CLASSIC,[56.9,32.8],[56.9,36.7]], UT_WELLNESS = [...UT_SUPERIOR,[27.9,36.7],[27.9,30.2]];
const UT_STANDARD = [ITT,[82,31.4]], UT_ETTEREM = [...UT_STANDARD,[111,31.4]];

/* ---- a Mirage terasza az utcai végen (a szélfogó kihagyva), látványkonyhája az oszlopok és a közlekedő között, előtte a pult ---- */
const TERASZ = [[86.6,46.9],[93.5,46.9],[93.5,48.6],[96,48.6],[96,46.9],[98,46.9],[98,50.5],[86.6,50.5]];
const KONYHA = rect(96.2,37.7,99.8,46.5), PULT = rect(95.7,37.8,96.15,45.6);

/* ---- szolgáltatások: id, út a lobbytól, terület(ek); kicsi: a felirata csak kiválasztva látszik; zarva: nem választható, csak a körvonala látszik (lásd nyitva()); ala: kiválasztva a felirat a hely alá kerül, hogy ne takarja a nyilat ---- */
const HELYEK = [
 {id:"recepcio",ut:[ITT,[77.3,27]],t:[rect(74.4,23,77,29.8)]},
 {id:"mirage",ala:1,ut:[...UT_STANDARD,[94.6,31.4],[94.6,37.6]],t:[rect(89.8,32.4,95.6,46.6)]},
 {id:"terasz",ala:1,zarva:1,ut:[...UT_STANDARD,[94.8,31.4],[94.8,49.8]],t:[TERASZ]},
 {id:"kavezo",ut:[...UT_STANDARD,[92,31.4],[92,29.6]],t:[rect(89.8,24.8,101.4,32.1)]},
 {id:"etterem",ut:[...UT_ETTEREM,[113,31.4]],t:[rect(109.7,23.8,122.4,35.2),rect(109.7,12.9,118.9,21.4)]},
 {id:"wellness",ut:[...UT_WELLNESS,[27.9,29]],t:[rect(23.8,12.9,38.8,31),rect(39.2,9.9,52.3,31)]},
 {id:"masszazs",ut:[...UT_WELLNESS,[34.6,30.2],[34.6,32.6]],t:[rect(33.2,31.4,38.2,33.9)]},
 {id:"medi",ut:[...UT_CLASSIC,[60.7,32.8],[60.7,29.5]],t:[rect(52.8,9.9,64.8,31)]},
 {id:"jatszohaz",ut:[ITT,[78.6,31.6],[78.6,9.7],[98,9.7]],t:[rect(96.5,4.5,110.4,10.3)]},
 {id:"retro",ut:[ITT,[78.6,31.6],[78.6,9]],t:[rect(68.4,4.5,94.3,10.3)]},
 {id:"kamilla",ut:[...UT_SUPERIOR,[27.9,36.7],[27.9,44.3],[31.2,44.3]],t:[rect(29.7,41.7,40.4,47.8)]},
 {id:"konditerem",ala:1,kicsi:1,ut:[...UT_CLASSIC,[56.9,32.8],[56.9,36.5],[55.8,36.5],[55.8,39.6]],t:[rect(53.4,38.3,57.8,45.7)]},
 {id:"fodraszat",ala:1,kicsi:1,ut:[...UT_CLASSIC,[63.4,32.8],[63.4,37]],t:[[[62.75,35.2],[64.3,35.2],[64.3,45.6],[59.8,45.6],[59.8,42.3],[62.1,42.3],[62.1,41],[60.9,41],[60.9,38.7],[62.75,38.7]]]},
 {id:"kozmetika",ala:1,kicsi:1,ut:[...UT_SUPERIOR,[27.9,36.7],[27.9,47.6]],t:[rect(26.4,46.5,29.4,50.1)]},
 {id:"pedikur",ala:1,kicsi:1,ut:[...UT_SUPERIOR,[37.7,36.7],[37.7,39.6]],t:[rect(37.3,38.7,40.5,41.4)]},
 {id:"furdo",ut:[ITT,[78.6,31.6],[78.6,18.6],[87,18.6],[87,11.6],[113,11.6],[113,7],[140,7],[140,4.9]],t:[rect(138.4,3.5,141.6,4.9)]},
 {id:"dohanyzo",kicsi:1,ut:[...UT_STANDARD,[103.7,31.4],[103.7,27.6]],t:[rect(101.7,24.9,109.3,29.5)]},
 {id:"konferencia",ut:[...UT_ETTEREM,[111,22.8],[127.5,22.8],[127.5,20.4]],t:[rect(119.6,10.3,155.4,21.9)]}
];
const LOBBY = [[77.2,23.4],[83.2,23.4],[83.2,29.6],[88,29.6],[88,34],[65.4,34],[65.4,31.4],[77.2,31.4]];

/* ---- a földszint teljes körvonala tömbönként ---- */
const TOMBOK = [
 rect(3.2,34,40.9,48), rect(26.1,48,29.7,50.2),
 [[5.4,31.2],[5.4,21.5],[11.2,21.5],[11.2,18.6],[17.3,18.6],[17.3,15.6],[23.6,15.6],[23.6,12.6],[39.1,12.6],[39.1,9.6],[52.4,9.6],[52.4,38.1],[40.9,38.1],[40.9,34],[11.2,34],[11.2,31.2]],
 rect(52.4,9.6,65.2,45.9),
 [[65.2,17],[71.3,17],[71.3,22.6],[77.1,22.6],[77.1,16.9],[73.8,16.9],[73.8,10.6],[85.1,10.6],[85.1,14.5],[83.5,14.5],[83.5,29.5],[88,29.5],[88,35],[83.5,35],[83.5,38],[77,38],[77,35],[65.2,35]],
 rect(68.2,4.2,110.6,10.6),
 [[88,16.7],[109.4,16.7],[109.4,12.6],[119,12.6],[119,21.6],[122.6,21.6],[122.6,37.6],[101.8,37.6],[101.8,46.8],[88,46.8]],
 rect(119,10,160.7,23.8),
 rect(122.6,23.8,160.7,43.9)
];
/* ---- üzemi területek: csak körvonal, felirat nélkül ---- */
const UZEMI = [
 [[5.6,31],[5.6,21.7],[11.4,21.7],[11.4,18.8],[17.5,18.8],[17.5,15.8],[23.5,15.8],[23.5,31],[20.6,31],[20.6,33.8],[11.4,33.8],[11.4,31]],
 rect(20.6,41.8,23.3,48), rect(65.3,17.2,71.2,30.8), rect(73.9,10.8,77.1,16.8), rect(80,10.8,83.4,23.3),
 rect(101.9,16.9,109.3,21.3), rect(101.9,32.3,109.4,36), rect(122.8,24,160.5,35.3), rect(122.8,37.6,160.5,43.7),
 rect(155.8,10.2,160.5,23.8), rect(115.5,40,119.5,42.4)
];
/* ---- a hátsó udvar és a telekhatár (a Retro Bár falának vonalában), benne a kapu a HungaroSpa felé ---- */
const UDVAR = [[85.1,10.6],[110.6,10.6],[110.6,4.2],[160.7,4.2],[160.7,10],[119,10],[119,12.6],[109.4,12.6],[109.4,16.7],[88,16.7],[88,29.5],[83.5,29.5],[83.5,14.5],[85.1,14.5]];
const KERITES = [[110.6,138.4],[141.6,160.7]], HATAR = 4.2;
/* ---- liftaknák: a fülkék területe és a szárny tetejénél kicsit magasabb felső szint ---- */
const LIFTEK = [
 {t:rect(21.5,36.1,23.2,37.8),m:20.9}, {t:rect(21.5,38,23.2,39.6),m:20.9},      // Superior
 {t:rect(59.7,35.1,61.2,36.9),m:23.4}, {t:rect(61.3,35.1,62.6,36.9),m:23.4},    // Classic
 {t:rect(98.2,34,100,35.9),m:14.2}                                              // Standard
];
const VIZ = [{r:[31.4,17,35.8,23.6]},{c:[33.6,25.5,2.1]},{c:[30.2,20.2,1.6]},{r:[42.1,14.4,49.4,26.7]}];

/* o: {canvas, cimkek (réteg), felirat(id) -> szöveg, valasztott(id|null)} ; visszaad: vezérlő objektum, vagy null, ha nincs WebGL */
window.Makett = {helyek:HELYEK.map(h=>h.id), indul:function(o){
const cv = o.canvas; let R = null;
try { R = new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true}); } catch(e) { return null; }
const S = new THREE.Scene(), K = new THREE.PerspectiveCamera(28,1,1,900), M = new THREE.Group();
S.add(M);
S.add(new THREE.HemisphereLight(0xfff3e0,0x5a4044,.62));
const nap = new THREE.DirectionalLight(0xffe2b0,.42); nap.position.set(-60,90,70); S.add(nap);

/* ---- segédek ---- */
const alak = p => { const s = new THREE.Shape(); p.forEach((q,i)=>i?s.lineTo(q[0]-OX,-(q[1]-OY)):s.moveTo(q[0]-OX,-(q[1]-OY))); s.closePath(); return s; };
const test = (s,h,y,mat) => { const g = new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false}); g.rotateX(-Math.PI/2); const m = new THREE.Mesh(g,mat); m.position.y = y; return m; };
const anyag = (c,o,extra) => new THREE.MeshLambertMaterial(Object.assign({color:c,transparent:o<1,opacity:o,depthWrite:o>=1,side:THREE.DoubleSide},extra));
const vonal = (pts,c,o) => { const g = new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(pts,3)); return new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false})); };
const kontur = (p,y0,y1,out) => p.forEach((a,i)=>{ const b = p[(i+1)%p.length], ax=a[0]-OX, az=a[1]-OY, bx=b[0]-OX, bz=b[1]-OY;
  out.push(ax,y0,az,bx,y0,bz, ax,y1,az,bx,y1,bz, ax,y0,az,ax,y1,az); });

/* ---- földszint ---- */
const padlo = anyag(0x4a383a,1);
TOMBOK.forEach(p => M.add(test(alak(p),.5,-.52,padlo)));
const korv = []; TOMBOK.forEach(p => kontur(p,0,3.5,korv)); M.add(vonal(korv,KREM,.2));
const uz = []; UZEMI.forEach(p => kontur(p,.04,2.6,uz)); M.add(vonal(uz,KREM,.34));

M.add(test(alak(UDVAR),.1,-.3,anyag(0x5d6b4a,.45)));
const ker = []; KERITES.forEach(k => { const a=k[0]-OX,b=k[1]-OX,z=HATAR-OY; ker.push(a,0,z,b,0,z,a,1.6,z,b,1.6,z); for(let i=0,n=Math.round((b-a)/2.4);i<=n;i++){ const x=a+(b-a)*i/n; ker.push(x,0,z,x,1.6,z); } }); M.add(vonal(ker,KREM,.5));
{ const kapu = anyag(KREM,1); [[138.2,138.6,0,3],[141.4,141.8,0,3],[138.2,141.8,3,.4]].forEach(k => M.add(test(alak(rect(k[0],HATAR-.2,k[1],HATAR+.2)),k[3],k[2],kapu))); }

M.add(test(alak(TERASZ),.3,-.32,padlo)); M.add(test(alak(KONYHA),.05,.01,anyag(KREM,.3))); M.add(test(alak(PULT),1.1,.01,anyag(ARANY,1)));
const korlat = []; kontur(TERASZ,0,1,korlat); M.add(vonal(korlat,KREM,.55));

const falak = WALLS.map(w => { const pt = a => { const r=[]; for(let i=0;i<a.length;i+=2) r.push([a[i],a[i+1]]); return r; };
  const s = alak(pt(w[0])); s.holes = w.slice(1).map(h => alak(pt(h))); return s; });
M.add(test(falak,1.3,0,anyag(0xe9dfd3,1)));

const viz = new THREE.MeshBasicMaterial({color:0x4fc3c9});
VIZ.forEach(v => { const s = v.r ? alak(rect(v.r[0],v.r[1],v.r[2],v.r[3])) : new THREE.Shape().absarc(v.c[0]-OX,-(v.c[1]-OY),v.c[2],0,7); M.add(test(s,.2,.1,viz)); });

const lobby = test(alak(LOBBY),.12,.01,new THREE.MeshBasicMaterial({color:0xb98f3c})); M.add(lobby);
const gyuru = new THREE.Mesh(new THREE.RingGeometry(.86,1,48),new THREE.MeshBasicMaterial({color:NAP,transparent:true,side:THREE.DoubleSide,depthWrite:false}));
gyuru.rotation.x = -Math.PI/2; gyuru.position.set(ITT[0]-OX,.3,ITT[1]-OY); M.add(gyuru);
const pont = new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.3,32),new THREE.MeshBasicMaterial({color:NAP})); pont.position.set(ITT[0]-OX,.25,ITT[1]-OY); M.add(pont);

const celok = [];
HELYEK.forEach(h => {
  h.a = anyag(ARANY,.42); h.m = [];
  h.t.forEach(p => { const m = test(alak(p),1,.02,h.a); m.scale.y = .12; m.userData.h = h; m.visible = !h.zarva; h.m.push(m); celok.push(m); M.add(m); });
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9; h.t.forEach(p=>p.forEach(q=>{x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);}));
  h.meret = Math.max(x1-x0,y1-y0); h.bb = [x0,y0,x1,y1]; h.p = new THREE.Vector3((x0+x1)/2-OX,1,(y0+y1)/2-OY);
});

/* ---- tornyok: a fal, az ablak és az él külön halványítható ---- */
const FAL = anyag(KREM,.13), ABLAK = new THREE.MeshBasicMaterial({color:0xffd98a,transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false}), SAV = anyag(0xb39a8c,.2);
const elek = [], negy = [], EM = 2.85, torony = new THREE.Group(); M.add(torony);
const doboz = (x0,y0,x1,y1,a,b,mat) => { const m = test(alak(rect(x0,y0,x1,y1)),b-a,a,mat); torony.add(m); return m; };
const lapX = (x,y0,y1,a,b) => { const X=x-OX,A=y0-OY,B=y1-OY; negy.push(X,a,A,X,a,B,X,b,B, X,a,A,X,b,B,X,b,A); };
const lapY = (y,x0,x1,a,b) => { const Z=y-OY,A=x0-OX,B=x1-OX; negy.push(A,a,Z,B,a,Z,B,b,Z, A,a,Z,B,b,Z,A,b,Z); };
const szintek = (p,alap,n) => { for(let i=0;i<=n;i++) kontur(p,alap+i*EM,alap+Math.min(i+1,n)*EM,elek); };

/* Superior (a rajzokon Termál): fszt. + 5, loggiákkal */
{ const n=5,a=3.4,t=a+n*EM, test0=[[3.2,34.1],[40.9,34.1],[40.9,39.4],[42,40.7],[40.9,42],[40.9,47.8],[3.2,47.8],[3.2,42],[2.1,40.7],[3.2,39.4]];
  torony.add(test(alak(test0),n*EM,a,FAL)); szintek(test0,a,n);
  doboz(17.9,34.1,26.1,47.8,t,t+2.6,FAL); kontur(rect(17.9,34.1,26.1,47.8),t,t+2.6,elek);
  [[32.8,34.1],[47.8,49.1]].forEach((y,o) => [3.4,26.4].forEach(x => {
    const kulso = o ? y[1] : y[0], belso = o ? y[0] : y[1];
    for(let e=0;e<=n;e++){ doboz(x,y[0],x+14.2,y[1],a+e*EM-.12,a+e*EM+.06,SAV); if(e<n){ const f=a+e*EM;
      const Z=kulso-OY; elek.push(x-OX,f+1,Z,x+14.2-OX,f+1,Z);
      for(let b=0;b<4;b++) lapY(belso+(o?.05:-.05),x+b*3.55+.5,x+b*3.55+3.05,f+.1,f+2.3); } }
    for(let b=0;b<=4;b++) doboz(Math.min(x+b*3.55,x+14.05),y[0],Math.min(x+b*3.55,x+14.05)+.15,y[1],a,t,SAV);
  }));
  for(let e=0;e<n;e++) lapY(47.86,18.6,20.6,a+e*EM+.6,a+e*EM+2.2),lapY(47.86,23.4,25.4,a+e*EM+.6,a+e*EM+2.2);
}
/* Classic: fszt. + 6 */
{ const n=6,a=3.1,t=a+n*EM,p=rect(52.45,9.6,65.2,45.9);
  torony.add(test(alak(p),n*EM,a,FAL)); szintek(p,a,n);
  doboz(53.3,5.4,60.4,9.6,0,t+1.5,FAL); kontur(rect(53.3,5.4,60.4,9.6),0,t+1.5,elek);
  doboz(54,31.5,64,38.5,t,t+2.8,FAL); kontur(rect(54,31.5,64,38.5),t,t+2.8,elek);
  [11.5,15,18.7,22.2,25.9,29.5,33.3,36.7,40.4,43.9].forEach((y,i) => { [52.4,65.25].forEach(x => { for(let e=0;e<n;e++) lapX(x,y-1.05,y+1.05,a+e*EM+.9,a+e*EM+2.4); });
    if(i%2) [52.36,65.29].forEach(x => { const m = doboz(x-.02,y-1.6,x+.02,y+1.6,a,t,SAV); m.renderOrder = -1; }); });
  for(let e=0;e<n;e++) lapY(45.95,58,59.6,a+e*EM+.7,a+e*EM+2.4);
}
/* Standard (a rajzokon Touring): fszt. + 3, konzolos bordákkal */
{ const n=3,a=4,t=a+n*EM,p=rect(87,17.2,102.4,48.2),B=31/11;
  torony.add(test(alak(p),n*EM,a,FAL)); szintek(p,a,n);
  doboz(94.2,13.6,98.7,17.2,0,t+1.2,FAL); kontur(rect(94.2,13.6,98.7,17.2),0,t+1.2,elek);
  for(let i=0;i<=11;i++) [[86.6,87],[102.4,102.8]].forEach(x => doboz(x[0],17.2+i*B-.12,x[1],17.2+i*B+.12,a-.7,t,SAV));
  for(let i=0;i<11;i++) [86.95,102.45].forEach(x => { for(let e=0;e<n;e++) lapX(x,17.2+i*B+.3,17.2+(i+1)*B-.3,a+e*EM+1,a+e*EM+2.5); });
  for(let e=0;e<n;e++) lapY(48.25,93.6,95.8,a+e*EM+.9,a+e*EM+2.4);
}
const elv = vonal(elek,KREM,.42); torony.add(elv);
{ const g = new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(negy,3)); torony.add(new THREE.Mesh(g,ABLAK)); }
const HALV = [[FAL,.19],[ABLAK,.6],[SAV,.28],[elv.material,.56]];

/* ---- liftaknák: a szárnyaknál erősebb, kiválasztáskor is jobban látszanak ---- */
const AKNA = anyag(KREM,.3), aknaEl = [], aknak = new THREE.Group(); M.add(aknak);
LIFTEK.forEach(l => { aknak.add(test(alak(l.t),l.m,0,AKNA)); kontur(l.t,0,l.m,aknaEl); });
const aknaVonal = vonal(aknaEl,KREM,.85); aknak.add(aknaVonal); aknak.children.forEach(m => m.renderOrder = 1);

/* ---- útvonal: lekerekített sarkú szalag nyílheggyel, a falakon átlátszik ---- */
const PIROS = new THREE.MeshBasicMaterial({color:0xe5262b,transparent:true,opacity:.85,side:THREE.DoubleSide,depthTest:false,depthWrite:false});
const szalag = new THREE.Mesh(new THREE.BufferGeometry(),PIROS); szalag.renderOrder = 5; szalag.visible = false; szalag.frustumCulled = false; M.add(szalag);
let utDb = 0, utKesz = 0;
function utRajz(ut,sz){
  const p = ut.map(q => new THREE.Vector2(q[0]-OX,q[1]-OY)), n = p.length, sor = [p[0].clone()];
  for(let i=1;i<n-1;i++){ const be = p[i-1].clone().sub(p[i]), ki = p[i+1].clone().sub(p[i]), r = Math.min(sz*1.2,be.length()/2,ki.length()/2);
    const a = p[i].clone().add(be.setLength(r)), b = p[i].clone().add(ki.setLength(r));
    for(let j=0;j<=6;j++){ const t=j/6,u=1-t; sor.push(new THREE.Vector2(u*u*a.x+2*u*t*p[i].x+t*t*b.x,u*u*a.y+2*u*t*p[i].y+t*t*b.y)); } }
  const hegy = p[n-1], ir = hegy.clone().sub(p[n-2]), nyil = Math.min(sz*2.4,ir.length()*.8); ir.normalize();
  const tove = hegy.clone().addScaledVector(ir,-nyil); sor.push(tove);
  /* sűrű, egyenletes osztás, hogy a vonal egyenletesen fusson végig */
  const s = [sor[0]]; for(let i=1;i<sor.length;i++){ const a=sor[i-1], h=a.distanceTo(sor[i]); if(h<.001) continue; const db=Math.ceil(h); for(let j=1;j<=db;j++) s.push(a.clone().lerp(sor[i],j/db)); }
  const v = [], old = s.map((q,i) => { const d = s[Math.min(i+1,s.length-1)].clone().sub(s[Math.max(i-1,0)]).setLength(sz/2); return [q.x-d.y,q.y+d.x,q.x+d.y,q.y-d.x]; });
  for(let i=1;i<old.length;i++){ const a=old[i-1],b=old[i]; v.push(a[0],.5,a[1],a[2],.5,a[3],b[0],.5,b[1], a[2],.5,a[3],b[2],.5,b[3],b[0],.5,b[1]); }
  v.push(tove.x-ir.y*sz*1.2,.5,tove.y+ir.x*sz*1.2, tove.x+ir.y*sz*1.2,.5,tove.y-ir.x*sz*1.2, hegy.x,.5,hegy.y);
  szalag.geometry.dispose(); szalag.geometry = new THREE.BufferGeometry(); szalag.geometry.setAttribute("position",new THREE.Float32BufferAttribute(v,3));
  utDb = v.length/3; utKesz = 0; szalag.geometry.setDrawRange(0,0);
}

/* ---- címkék ---- */
const cd = o.cimkek, cimkek = [];
function cimke(id,p,cls,h){ const b = document.createElement("button"), i = document.createElement("i"); b.className = cls; i.className = cls; cd.insertBefore(i,cd.firstChild); b.tabIndex = -1;
  if(h) b.addEventListener("click",()=>valaszt(h)); cd.appendChild(b); const c = {id,b,i,p,cls,h,em:30}; cimkek.push(c); return c; }
cimke("itt",new THREE.Vector3(ITT[0]-OX,.6,ITT[1]-OY),"itt");
HELYEK.forEach(h => cimke(h.id,h.p,"",h));
[["Superior",22,41,22],["Classic",58.8,28,25.4],["Standard",94.7,34,14.6]].forEach(s => cimke(s[0],new THREE.Vector3(s[1]-OX,s[3],s[2]-OY),"szarny"));
const feliratok = () => cimkek.forEach(c => { c.b.textContent = c.cls==="szarny" ? c.id : o.felirat(c.id); c.w = 0; });
feliratok();

/* ---- kamera ---- */
const lassu = matchMedia("(prefers-reduced-motion: reduce)").matches;
let KARTYA = 440, koppint = true;               // ennyi helyet takar jobbról az adatlap; lehet-e a maketten helyet választani
const ALAP = () => ({x:2,y:4,z:0,th:-.3,ph:.88,d:372*H/W,o:0});
let W=1,H=1,kiv=null,emeletek=true,megy=false,utolso=performance.now(),cel,all;
function meret(){ W=cv.clientWidth; H=cv.clientHeight; const s=cv.getBoundingClientRect().width/W||1;
  R.setPixelRatio(Math.min((devicePixelRatio||1)*s,1.5)); R.setSize(W,H,false); K.aspect=W/H; nezet(0); }
function nezet(e){ K.setViewOffset(W,H,e,-H*.045,W,H); }
meret(); cel = ALAP(); all = Object.assign({},cel); if(!lassu){ all.d*=1.25; all.th-=.5; }
addEventListener("resize",()=>{ if(cv.clientWidth) { meret(); if(!kiv) cel = ALAP(); } });

function valaszt(h){ kiv = h; utolso = performance.now();
  if(h){ const b=h.bb,ux=h.ut.map(q=>q[0]),uy=h.ut.map(q=>q[1]),x0=Math.min(b[0],...ux),x1=Math.max(b[2],...ux),y0=Math.min(b[1],...uy),y1=Math.max(b[3],...uy);   // a hely és az egész út látsszon
    cel = {x:(x0+x1)/2-OX,y:0,z:(y0+y1)/2-OY,th:-.16,ph:.74,d:Math.max(Math.max(85,12+1.9*Math.max(x1-x0,(y1-y0)*1.35))*1.36*H/(W-KARTYA),((y1-y0)*.74+16)*2.3),o:KARTYA/2};
    utRajz(h.ut,cel.d*.0055); }
  else cel = ALAP();
  szalag.visible = !!h;
  o.valasztott(h?h.id:null); }
const zoom = f => { cel.d = Math.max(35,Math.min(560,cel.d*f)); utolso = performance.now(); };
const hol = e => { const r=cv.getBoundingClientRect(), s=r.width/W||1; return [(e.clientX-r.left)/s,(e.clientY-r.top)/s]; };
const ujj = new Map(); let mozdult=0, tav=0;
cv.addEventListener("pointerdown",e=>{ cv.setPointerCapture(e.pointerId); ujj.set(e.pointerId,hol(e)); if(ujj.size===1) mozdult=0; tav=0; });
cv.addEventListener("pointermove",e=>{ const u = ujj.get(e.pointerId); if(!u) return; const q=hol(e),dx=q[0]-u[0],dy=q[1]-u[1]; u[0]=q[0]; u[1]=q[1]; mozdult+=Math.abs(dx)+Math.abs(dy); utolso=performance.now();
  if(ujj.size===1){ cel.th-=dx*.005; cel.ph=Math.max(.12,Math.min(1.42,cel.ph-dy*.004)); }
  else { const p=[...ujj.values()],t=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]); if(tav) zoom(tav/t); tav=t; } });
const fel = e => { const egy = ujj.size===1; ujj.delete(e.pointerId); tav=0;
  if(koppint && e.type==="pointerup" && egy && mozdult<12){ const r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(hol(e)[0]/W*2-1,1-hol(e)[1]/H*2),K); const t = r.intersectObjects(celok.filter(m=>m.visible))[0]; if(t) valaszt(t.object.userData.h); } };
cv.addEventListener("pointerup",fel); cv.addEventListener("pointercancel",fel);
cv.addEventListener("wheel",e=>{ if(!koppint) return; e.preventDefault(); zoom(e.deltaY>0?1.08:.93); },{passive:false});

/* ---- képkocka ---- */
const v = new THREE.Vector3(); let elozo = performance.now(), halvany = 1, akna = 1, raf = 0;
function kep(most){
  if(!megy) return;
  const dt = Math.min(.05,(most-elozo)/1000), k = lassu?1:1-Math.exp(-dt*3.2); elozo = most;
  for(const q in cel) all[q] += (cel[q]-all[q])*k;
  nezet(all.o);
  const pihen = !lassu && !kiv && most-utolso>4000, th = all.th+(lassu||kiv?0:Math.sin(most/9000)*.22*(pihen?1:.25));
  M.position.y = lassu?0:Math.sin(most/1700)*.45;
  K.position.set(all.x+all.d*Math.sin(all.ph)*Math.sin(th),all.y+all.d*Math.cos(all.ph),all.z+all.d*Math.sin(all.ph)*Math.cos(th)); K.lookAt(all.x,all.y,all.z);
  const cf = !emeletek?0:kiv?.22:1, ca = !emeletek?0:kiv?.5:1; halvany += (cf-halvany)*k; torony.visible = halvany>.01; HALV.forEach(a=>a[0].opacity=a[1]*halvany);
  akna += (ca-akna)*k; aknak.visible = akna>.01; AKNA.opacity = .3*akna; aknaVonal.material.opacity = .85*akna;
  if(kiv && utKesz<1){ utKesz = lassu?1:Math.min(1,utKesz+dt/1.4); szalag.geometry.setDrawRange(0,utKesz<1?Math.floor((utDb-3)*utKesz/6)*6:utDb); }
  const lu = lassu?.4:(most/1600)%1; gyuru.scale.setScalar(1+lu*3); gyuru.material.opacity = lassu?.6:1-lu;
  HELYEK.forEach(h=>{ const on=h===kiv; h.a.color.setHex(on?NAP:ARANY); h.a.opacity+=((on?.78:kiv?.16:.42)-h.a.opacity)*k; h.m.forEach(m=>m.scale.y+=((on?.7:.12)-m.scale.y)*k); });
  R.render(S,K); cimkeRajz(k);
  raf = requestAnimationFrame(kep);
}
function cimkeRajz(k){
  const latszik = [];
  cimkek.forEach(c => { const ki = c.cls==="szarny" ? (!!kiv||!emeletek) : c.h ? !!c.h.zarva||((!!kiv||!!c.h.kicsi)&&c.h!==kiv) : false;
    v.copy(c.p); const ala = !!kiv&&c.h===kiv&&!!kiv.ala; if(c.h===kiv&&kiv) v.y=1.2; if(ala) v.z=kiv.bb[3]-OY; v.y+=M.position.y; v.project(K); c.x=(v.x+1)/2*W; c.y=(1-v.y)/2*H;
    const cl = (c.cls+(ki?" ki":"")+(c.h&&c.h===kiv?" on":"")).trim(); if(c.b.className!==cl) c.b.className=c.i.className=cl;
    if(!c.w){ c.w=c.b.offsetWidth; c.mg=c.b.offsetHeight; } c.ala=ala; if(!ki) latszik.push(c); });
  /* az elöl lévő címke marad alul, a mögötte lévő feljebb kerül */
  latszik.sort((a,b)=>b.y-a.y); const kesz=[];
  latszik.forEach(c => { let e = c.ala?-c.mg-14:c.cls==="szarny"?4:c.mg*.8, ujra=true, n=0;
    while(ujra&&n++<30){ ujra=false; for(const d of kesz) if(Math.abs(c.x-d.x)<(c.w+d.w)/2+6 && Math.abs((c.y-e)-(d.y-d.cel))<c.mg+5){ e=c.y-(d.y-d.cel)+c.mg+6; ujra=true; } }
    c.cel=e; kesz.push(c); c.em+=(e-c.em)*Math.min(1,k*3); });
  cimkek.forEach(c => { const e=Math.round(c.em); c.b.style.transform="translate("+Math.round(c.x-c.w/2)+"px,"+Math.round(c.y-e-c.mg)+"px)"; c.i.style.transform="translate("+Math.round(c.x-1)+"px,"+Math.round(c.y-e)+"px)"; c.i.style.height=Math.max(0,e)+"px"; });
}
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>cimkek.forEach(c=>c.w=0));
return {
  valaszt:id=>valaszt(HELYEK.find(h=>h.id===id&&!h.zarva)||null),
  nyitva:(id,v)=>{ const h=HELYEK.find(h=>h.id===id); h.zarva=!v; h.m.forEach(m=>m.visible=!!v); if(!v&&kiv===h) valaszt(null); },
  feliratok, zoom,
  keret:(kartya,valaszthato)=>{ KARTYA=kartya; koppint=valaszthato; },
  emeletek:v=>{ emeletek=v; utolso=performance.now(); },
  alap:()=>{ emeletek=true; valaszt(null); },
  fut:v=>{ if(v===megy) return; megy=v; cancelAnimationFrame(raf); if(v){ elozo=performance.now(); if(cv.clientWidth!==W||cv.clientHeight!==H) meret(); raf = requestAnimationFrame(kep); } }
};
}};
}
