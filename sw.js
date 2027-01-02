const C='gorayda-v2.85';
const ON=['./','app2.js','blue.html','araclar.html','rontgen.html','tema.js','pwa.js','dunya.html','sir-tarayici.html','jwt-hash.html','steganografi.html','log-avcisi.html','saha-notu.html','yakinimda.html','uzay-hava.html','katmanlar.html','brifing.html','dosya-analiz.html','eposta-analiz.html','ikili-analiz.html','redos-simulator.html','taint-analiz.html','sihir.html','tarif.html','taint-motor.js','taint-modul.js','kirmizi.css','acorn.js','redos-buyut.js','redos-saldiri.js','redos-otomata.js','ikili-dosya.js','ikili-alan.js','ikili-ek.js','ikili-agac.js','ikili-buyuk.js','ikili-lsb.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(ON.map(u=>c.add(u).catch(()=>{})))));});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const ks=await caches.keys();
 await Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
e.respondWith(fetch(q).then(r=>{if(r.status===200){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)));}return r;}).catch(()=>caches.match(q).then(r=>r||Response.error())));});
