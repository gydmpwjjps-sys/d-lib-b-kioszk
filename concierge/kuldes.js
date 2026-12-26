/* Concierge-kérések küldése. A cím és a kulcs csak a készülék böngészőjében van (bekotes.html), a repóban soha. */
(function(){
  "use strict";
  var MINTA = /^https:\/\/script\.google\.com\/(a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/;
  function jo(b){ return !!b && MINTA.test(b.url||"") && /^\w{32,80}$/.test(b.kulcs||""); }
  function beallitas(){ try { var b = JSON.parse(localStorage.getItem("conciergeKuldes")||"null"); return jo(b) ? b : null; } catch(e){ return null; } }
  window.KULDES = {
    jo: jo, beallitas: beallitas,
    ujId: function(){ var a = new Uint32Array(4); crypto.getRandomValues(a); return [a[0],a[1],a[2],a[3]].map(function(x){ return x.toString(36); }).join("-"); },
    /* csak akkor teljesül, ha a küldő visszaigazolta, hogy a levél elment; minden más hiba */
    kuld: function(b, adat){
      var o = {kulcs:b.kulcs}; Object.keys(adat).forEach(function(k){ o[k] = adat[k]; });
      return Promise.race([
        fetch(b.url, {method:"POST", headers:{"Content-Type":"text/plain;charset=utf-8"}, body:JSON.stringify(o)}).then(function(r){ if (!r.ok) throw new Error("http "+r.status); return r.json(); }),
        new Promise(function(_,x){ setTimeout(function(){ x(new Error("ido")); }, 30000); })
      ]).then(function(v){ if (!v || v.ok!==true) throw new Error((v&&v.hiba)||"valasz"); });
    }
  };
})();
