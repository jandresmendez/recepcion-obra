const CACHE='recepcion-v14';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'];
const LIBS=['https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(async c=>{
  await c.addAll(CORE);
  // librerías de Excel y PDF: si falla una, la app igual queda instalada y se reintenta luego
  await Promise.allSettled(LIBS.map(u=>c.add(u)));
  // conservar las librerías de la versión anterior si ya estaban guardadas
  for(const k of await caches.keys())if(k!==CACHE){const o=await caches.open(k);for(const u of LIBS){if(!(await c.match(u))){const r=await o.match(u);if(r)await c.put(u,r)}}}
}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const conTiempo=(p,ms)=>new Promise((ok,ko)=>{const t=setTimeout(()=>ko(new Error('lento')),ms);p.then(r=>{clearTimeout(t);ok(r)},x=>{clearTimeout(t);ko(x)})});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // librerías y fuentes: primero la copia guardada (no cambian)
  if(u.hostname.endsWith('fonts.googleapis.com')||u.hostname.endsWith('fonts.gstatic.com')||u.hostname==='cdnjs.cloudflare.com'){
    e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreVary:true}).then(h=>h||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}))));return}
  if(u.origin!==location.origin)return;
  // app: intenta internet máximo 3 s (señal débil en obra); si no, usa la copia guardada
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const guard=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('index.html'):null);
    try{const res=await conTiempo(fetch(r),guard?3000:15000);if(res.ok){c.put(r,res.clone());return res}if(guard)return guard;return res}
    catch(x){if(guard)return guard;throw x}
  })());
});
