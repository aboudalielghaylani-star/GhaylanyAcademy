// Hors ligne : réseau d'abord, copie gardée ensuite
const C='ghaylani-3', K='https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/', G='https://fonts.googleapis.com/css2?family=Readex+Pro:wght@400;500;700&display=swap';
const SITE=['./','index.html','connexion.js','app.js','academie.js','langue.js','videos.js','trigo-3as.js','complexes-cours.js','complexes-bac.js','complexes-type.js','sujets-bac-d.js','suites-7d.js','fonctions-7d.js','chapitres-3as.js','chapitres-4as.js','chapitres-5.js','chapitres-6.js','suites-6.js','cours-7d.js','lecons.js','outils.js','info-3as.js','info-1as.js','info-2as.js','chapitre.js','resultats.js','supabase.js','epreuve.js','bac.js','bepc.js','polices.js','route6.js','olymp.js','olymp-sujets.js','niveau.js','bepc-3as.js','bepc-4as.js','lecteur.js','liste.json','manifest.webmanifest','icon-192.png'];
const EXT=[K+'katex.min.css',K+'katex.min.js',...['Main-Regular','Main-Bold','Main-Italic','Math-Italic','AMS-Regular','Size1-Regular','Size2-Regular','Size3-Regular','Size4-Regular'].map(f=>`${K}fonts/KaTeX_${f}.woff2`)];
const cors=u=>fetch(u,{mode:'cors',credentials:'omit'});
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{
  const c=await caches.open(C);
  await Promise.allSettled(SITE.map(u=>c.add(new Request(u,{cache:'no-cache'}))));
  await Promise.allSettled(EXT.map(async u=>{const r=await cors(u);if(r.ok)await c.put(u,r)}));
  try{const r=await cors(G);await c.put(G,r.clone());const t=await r.text();await Promise.allSettled([...t.matchAll(/url\((https:[^)]+)\)/g)].map(async m=>{const f=await cors(m[1]);if(f.ok)await c.put(m[1],f)}))}catch{}
})())});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||q.headers.has('range')||/\.(mp4|pdf)$/.test(u.pathname))return;
  if(u.origin===location.origin){
    e.respondWith((async()=>{const c=await caches.open(C),k=u.origin+u.pathname;
      const net=fetch(q.url,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(k,r.clone());return r});
      net.catch(()=>{});
      const vieux=async()=>await c.match(k)||(q.mode==='navigate'?await c.match('index.html'):undefined);
      try{return await Promise.race([net,new Promise((_,x)=>setTimeout(x,4000))])}catch{return await vieux()||net}
    })());
  }else if(/^(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com)$/.test(u.hostname)){
    e.respondWith((async()=>{const c=await caches.open(C),m=await c.match(q.url);if(m)return m;const r=await fetch(q);if(r.ok)c.put(q.url,r.clone());return r})());
  }
});
