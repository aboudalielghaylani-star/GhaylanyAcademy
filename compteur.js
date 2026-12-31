// Statistiques anonymes (GoatCounter). ?moi=1 exclut cet appareil, ?moi=0 le réintègre
(()=>{
  const q=new URLSearchParams(location.search).get('moi');
  try{if(q==='1')localStorage.setItem('gh-moi','1');if(q==='0')localStorage.removeItem('gh-moi');if(localStorage.getItem('gh-moi'))return}catch{}
  window.goatcounter={no_onload:true};
  let der='',file=[];
  const envoi=o=>{const g=window.goatcounter;g&&g.count?g.count(o):file.length<30&&file.push(o)};
  const page=()=>{const p=location.hash.slice(1)||'accueil';if(p!==der){der=p;envoi({path:'/'+p,title:p})}};
  addEventListener('hashchange',page);
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');if(!a)return;
    const pdf=/\.pdf$/i.test(a.pathname),ext=a.closest('.ach')&&a.host!==location.host;
    if(!pdf&&!ext)return;
    let n=a.href;if(pdf)try{n=decodeURIComponent(a.pathname.split('/').pop())}catch{}
    envoi({path:(pdf?'PDF ':'Lien ')+n,title:n,event:true});
  });
  const s=document.createElement('script');
  s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter='https://ghaylany.goatcounter.com/count';
  s.onload=()=>{const f=file;file=[];f.forEach(envoi)};
  document.body.append(s);page();
})();
