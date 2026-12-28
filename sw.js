// Garde le jeu dans le téléphone pour jouer sans Internet. assemble.cjs remplace VERSION à chaque changement :
// la nouvelle version se télécharge en fond, et s'affiche dès qu'elle est prête et qu'on ne joue pas (appli.js).
const V="561a8e4461",NOM="abysse-"+V,FICHIERS=["./","manifest.webmanifest","icone-180.png","icone-192.png","icone-512.png","icone-512-large.png"];
// Juste après une mise en ligne, le site peut donner encore l'ancienne page avec le nouveau sw.js : on garde ce qu'on a, le téléphone réessaiera
addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(NOM);await c.addAll(FICHIERS.map(f=>new Request(f,{cache:"reload"})));if(!(await(await c.match("./")).text()).includes(`name="version" content="${V}"`)){await caches.delete(NOM);throw Error("ancienne page")}await skipWaiting()})()));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(n=>n.startsWith("abysse-")&&n!==NOM).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;e.respondWith(caches.open(NOM).then(c=>c.match(e.request.mode==="navigate"?"./":e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
