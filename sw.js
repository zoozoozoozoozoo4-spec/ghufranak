const V='ghufranak-v9',SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>!['qaudio','fonts',V].includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// الملفات والخطوط: من الكاش فورًا، وتُحدَّث من الشبكة عند توفرها. بيانات المصحف في IndexedDB والصوت في كاش qaudio (من الصفحة).
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.host);
  if(u.origin!==location.origin&&!font)return;
  e.respondWith(caches.open(font?'fonts':V).then(async c=>{
    const m=await c.match(r);
    const net=fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x}).catch(()=>m);
    return m||net;
  }));
});
