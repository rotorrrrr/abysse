// Garde le jeu dans le téléphone pour jouer sans Internet. assemble.cjs remplace VERSION à chaque changement :
// la nouvelle version se télécharge en fond, et s'affiche à l'accueil dès qu'elle est prête (appli.js).
const NOM="abysse-c809508f4d",FICHIERS=["./","manifest.webmanifest","icone-180.png","icone-192.png","icone-512.png","icone-512-large.png"];
addEventListener("install",e=>e.waitUntil(caches.open(NOM).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:"reload"})))).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(n=>n.startsWith("abysse-")&&n!==NOM).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;e.respondWith(caches.open(NOM).then(c=>c.match(e.request.mode==="navigate"?"./":e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
