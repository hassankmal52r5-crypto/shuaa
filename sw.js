const V="shuaa-v5";
const BASE="https://hassankmal52r5-crypto.github.io/clark-pos/";
const LOCAL=["./","./index.html","./manifest.webmanifest","./zones.js"];
const REMOTE=["data.js","ind.js","ph.js","rad.js","mesh.js"].map(f=>BASE+f);
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all([c.addAll(LOCAL.map(a=>new Request(a,{cache:"reload"}))),...REMOTE.map(u=>fetch(new Request(u,{mode:"cors",credentials:"omit",cache:"reload"})).then(r=>r.ok?c.put(u,r):0).catch(()=>0))])).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V&&n.startsWith("shuaa-")).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;const u=e.request.url;const remote=u.startsWith(BASE);const same=new URL(u).origin===location.origin;if(!remote&&!same)return;
e.respondWith(caches.match(remote?u:e.request,{ignoreSearch:true}).then(r=>r||fetch(remote?new Request(u,{mode:"cors",credentials:"omit"}):e.request).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(remote?u:e.request,cp))}return res}).catch(()=>e.request.mode==="navigate"?caches.match("./index.html"):Response.error())))});
