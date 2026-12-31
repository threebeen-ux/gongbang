// 틀은 담아 둔 것을 바로 쓰고, 뒤에서 새로 받아 다음에 열 때 쓴다. 나머지는 새로 받아 보고 안 되면 담아 둔 것을 쓴다
const C='gb-4',F=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(x=>new Request(x,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gb-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const nav=e.request.mode==='navigate',k=nav?'./':e.request;
 const net=fetch(nav?'./':e.request,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=r.clone();await(await caches.open(C)).put(k,c)}return r});
 if(nav)e.waitUntil(net.catch(()=>{}));
 e.respondWith((nav?caches.match(k).then(c=>c||net):net).catch(()=>caches.match(k)).then(r=>r||Response.error()))});
