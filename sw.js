const V="shuaa-v8";
const BASE="https://hassankmal52r5-crypto.github.io/clark-pos/";
const LOCAL=["./","./index.html","./manifest.webmanifest","./zones.js"];
const REMOTE=["data.js","ind.js","ph.js","rad.js","mesh.js"].map(f=>BASE+f);
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all([c.addAll(LOCAL.map(a=>new Request(a,{cache:"reload"}))),...REMOTE.map(u=>fetch(new Request(u,{mode:"cors",credentials:"omit",cache:"reload"})).then(r=>r.ok?c.put(u,r):0).catch(()=>0))])).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V&&n.startsWith("shuaa-")).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;const u=e.request.url;const remote=u.startsWith(BASE);const same=new URL(u).origin===location.origin;if(!remote&&!same)return;
e.respondWith(caches.match(remote?u:e.request,{ignoreSearch:true}).then(r=>r||fetch(remote?new Request(u,{mode:"cors",credentials:"omit"}):e.request).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(remote?u:e.request,cp))}return res}).catch(()=>e.request.mode==="navigate"?caches.match("./index.html"):Response.error())).then(res=>remote?res:inj(res,e.request)))});

function inj(res,req){if(!res||!res.ok||req.mode!=="navigate")return Promise.resolve(res);var ct=res.headers.get("content-type")||"";if(ct.indexOf("text/html")<0)return Promise.resolve(res);return res.text().then(function(t){if(t.indexOf("hk-credit")<0){var c='<div id="hk-credit" style="position:fixed;bottom:66px;left:0;right:0;text-align:center;font-size:10px;font-family:system-ui,sans-serif;opacity:.45;pointer-events:none;z-index:99999;direction:ltr;line-height:1.4">Designed by R.t:Hassan kmal</div>',i=t.lastIndexOf("</body>");t=i<0?t+c:t.slice(0,i)+c+t.slice(i)}return new Response(t,{status:res.status,statusText:res.statusText,headers:{"content-type":ct}})})}
