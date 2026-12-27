const C='shikkhaghor-11';
async function saveAll(){const c=await caches.open(C);try{
const r=await fetch('list.html',{cache:'no-cache'});if(!r.ok)return;const t=await r.clone().text();await c.put('list.html',r);
const f=['./','index.html','math.html',...[...t.matchAll(/href="(ex-[^"]+)"/g)].map(m=>m[1])];
await Promise.allSettled(f.map(u=>c.add(u)));}catch(e){}}
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(saveAll());});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
if(e.request.mode==='navigate'&&e.request.url.includes('index'))e.waitUntil(saveAll());
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
