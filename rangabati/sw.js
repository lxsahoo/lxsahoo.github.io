/* Rangabati: offline reading. Bump V with every site update. */
const V='53', S='rangabati-shell-'+V, P='rangabati-pages-'+V, F='rangabati-fonts';
const SHELL=['./','plus.css?v='+V,'plus.js?v='+V,'cover.jpg?v='+V,'maa.jpg','manifest.webmanifest','icon-192.png'];
addEventListener('install',e=>{e.waitUntil(caches.open(S).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting()))});
addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('rangabati-')&&![S,P,F].includes(n)).map(n=>caches.delete(n)))).then(()=>clients.claim()))});
const keep=(n,q,r)=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(n).then(x=>x.put(q,c)).catch(()=>{})}return r};
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||q.headers.has('range'))return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>keep(F,q,r))));return}
  if(u.origin!==location.origin||!u.pathname.startsWith('/rangabati/')||u.pathname.endsWith('.pdf'))return;
  if(/\/(pages|anim)\//.test(u.pathname)&&u.search){e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>keep(P,q,r))));return}
  const home=u.pathname==='/rangabati/'||u.pathname==='/rangabati/index.html';
  e.respondWith(fetch(q).then(r=>keep(/\/lekha\//.test(u.pathname)?P:S,home?'./':q,r)).catch(async()=>await caches.match(home?new URL('./',registration.scope).href:q,{ignoreSearch:home})||(q.mode==='navigate'?caches.match(new URL('./',registration.scope).href):Response.error())));
});
