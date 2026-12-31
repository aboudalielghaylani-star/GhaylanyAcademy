// Lecture d'un PDF du site dans la page (#pdf-fichier), avec pdf.js
window.LECTEUR=(()=>{
const LIB='https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/legacy/build/';
let lib=null,doc=null,obs=null,ici='',zoom=1;
const charge=()=>lib??=new Promise((ok,ko)=>{const s=document.createElement('script');s.src=LIB+'pdf.min.js';s.onload=()=>{pdfjsLib.GlobalWorkerOptions.workerSrc=LIB+'pdf.worker.min.js';ok(pdfjsLib)};s.onerror=()=>{lib=null;s.remove();ko()};document.head.append(s)});
const sur=u=>{try{if(typeof SB_URL==='string'&&SB_URL&&u.startsWith(SB_URL+'/storage/v1/object/public/cours/')&&/\.pdf$/i.test(u))return new URL(u).href;const base=new URL('./',location.href),x=new URL(u,base);return x.origin===base.origin&&x.pathname.startsWith(base.pathname)&&/\.pdf$/i.test(x.pathname)?x.href:null}catch{return null}};
function ferme(){obs?.disconnect();obs=null;doc?.destroy();doc=null;ici=''}
async function dessine(b){
  if(b.dataset.on)return;b.dataset.on=1;
  const d=doc,p=await d.getPage(+b.dataset.p);if(d!==doc||!b.dataset.on)return;
  const v1=p.getViewport({scale:1}),L=Math.min(b.clientWidth*Math.min(devicePixelRatio||1,2.5),2400),v=p.getViewport({scale:L/v1.width}),c=document.createElement('canvas');
  c.width=Math.round(v.width);c.height=Math.round(v.height);
  try{await p.render({canvasContext:c.getContext('2d'),viewport:v}).promise}catch{return}
  if(d===doc&&b.dataset.on)b.replaceChildren(c);
}
const vide=b=>{delete b.dataset.on;b.replaceChildren()};
function ouvre(el,u,titre,retour){
  const url=sur(u);if(url&&url===ici){el.querySelector('h1').textContent=titre;return}ferme();zoom=1;
  el.innerHTML=`<div class="top"><div class="w"><h1></h1><div class="acts" style="margin-top:14px"><a class="btn" download>تنزيل PDF</a><button class="btn b2" type="button" data-zm aria-pressed="false">كبّر الصفحة</button><a class="btn b2" data-rt>رجوع</a></div></div></div><div class="w sec"><p class="et" role="status">جاري فتح الملف…</p><div class="lec" dir="ltr"></div></div>`;
  const q=s=>el.querySelector(s),et=q('.et'),box=q('.lec');
  q('h1').textContent=titre;q('[download]').href=url?(url.startsWith(location.origin)?url:url+'?download='+encodeURIComponent(titre+'.pdf')):'#cahiers';q('[data-rt]').href=retour;
  const rate=()=>{et.textContent='تعذر فتح الملف هنا. تأكد من الإنترنت، أو نزّله بالزر في الأعلى.'};
  if(!url){rate();return}
  ici=url;
  q('[data-zm]').onclick=e=>{const b0=box.scrollWidth,haut=box.getBoundingClientRect().top,pos=-haut/box.offsetHeight;zoom=zoom===1?1.7:1;box.style.setProperty('--z',zoom);e.target.textContent=zoom===1?'كبّر الصفحة':'صغّر الصفحة';e.target.setAttribute('aria-pressed',zoom>1);[...box.children].forEach(b=>{const on=b.dataset.on;vide(b);if(on)dessine(b)});if(haut<0)scrollBy(0,box.getBoundingClientRect().top+pos*box.offsetHeight)};
  charge().then(l=>l.getDocument({url,isEvalSupported:false}).promise).then(async d=>{
    if(ici!==url){d.destroy();return}
    doc=d;const v=(await d.getPage(1)).getViewport({scale:1});if(doc!==d)return;
    et.textContent=`${d.numPages} ${d.numPages>2&&d.numPages<11?'صفحات':'صفحة'}`;
    box.innerHTML=Array.from({length:d.numPages},(_,i)=>`<div class="pg" data-p="${i+1}" role="img" aria-label="الصفحة ${i+1}" style="aspect-ratio:${v.width}/${v.height}"></div>`).join('');
    obs=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?dessine(e.target):vide(e.target)),{rootMargin:'120% 0px'});
    [...box.children].forEach(b=>obs.observe(b));
  }).catch(()=>{if(ici===url){rate();ici=''}});
}
return{ouvre,ferme};
})();
