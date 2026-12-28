const V='stamina-v11';
const ASSETS=['./','index.html','nar-foods.js','stamina-foods.js','lib/chart.umd.min.js','lib/jspdf.umd.min.js','manifest.webmanifest',
 'icons/apple-touch-icon.png','icons/icon-192.png','icons/icon-512.png',
 'fonts/inter-latin-wght-normal.woff2','fonts/inter-latin-ext-wght-normal.woff2',
 'fonts/barlow-condensed-latin-500-normal.woff2','fonts/barlow-condensed-latin-600-normal.woff2','fonts/barlow-condensed-latin-700-normal.woff2',
 'fonts/barlow-condensed-latin-ext-500-normal.woff2','fonts/barlow-condensed-latin-ext-600-normal.woff2','fonts/barlow-condensed-latin-ext-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'||u.pathname.endsWith('/index.html')){
    e.respondWith(fetch(r.url,{cache:'no-store'}).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
  if(/\.js$/.test(u.pathname)&&!u.pathname.endsWith('/sw.js')){e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r)));return}
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})))});
