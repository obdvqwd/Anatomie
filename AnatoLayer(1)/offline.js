// Nach dem ersten Besuch läuft der Atlas auch ohne Internet.
// Kleine Dateien kommen immer zuerst aus dem Netz, damit Änderungen sofort ankommen. Das große Modell kommt aus dem Speicher.
// Änderst du koerper.dat, zähl die Nummer hoch.
const SPEICHER='anatolayer-1',DATEIEN=["./", "stil.css", "symbol.svg", "figtree.woff2", "three.min.js", "OrbitControls.js", "teile.js", "themen.js", "koerper.dat", "basis.js", "lernstand.js", "buehne.js", "sichtbar.js", "antippen.js", "entdecken.js", "ueben.js", "zusammenhaenge.js", "navigation.js", "laden.js"];
addEventListener('install',e=>e.waitUntil(caches.open(SPEICHER).then(c=>c.addAll(DATEIEN)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('anatolayer-')&&k!=SPEICHER).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 const netz=()=>fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(SPEICHER).then(c=>c.put(e.request,k)))}return r}),alt=()=>caches.match(e.request,{ignoreSearch:true});
 e.respondWith(u.pathname.endsWith('koerper.dat')?alt().then(r=>r||netz()):netz().catch(()=>alt().then(r=>r||Response.error())))});
