// Épreuve sur mesure : sujet limité aux chapitres terminés, chronomètre, correction et note
window.EPREUVE=c=>{
const {$,$$,tx,fig,envoi,remplir}=GH,s=$('#v-'+c.id),KEY=c.cle,L=c.chx.map(x=>x[0]).filter(Boolean);
const vir=n=>String(+n.toFixed(2)).replace('.',','),feuilles=q=>q.flatMap(x=>x.q||[x]),somme=(E,f)=>E.reduce((a,b)=>a+f(b),0),fr=()=>document.documentElement.lang==='fr';
const duree=t=>Math.min(c.max||999,Math.max(5,Math.round(t*c.min/5)*5)),heures=m=>`${Math.floor(m/60)} h ${String(m%60).padStart(2,'0')}`;
let st={ch:L,best:{},en:null};try{st={...st,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}};
const qui=()=>{try{return localStorage.getItem('ghaylani-prof')?'actif':localStorage.getItem('ghaylani-eleve')}catch{}};
const libre=y=>c.libre?c.libre(y,qui()):y===c.ans[0]||qui()==='actif'||(qui()==='attente'&&y===c.ans[1]);
const tri=C=>C.slice().sort((a,b)=>L.indexOf(a)-L.indexOf(b)),cle=(y,C)=>y+tri(C).join(c.sep||'');
const reste=()=>{const e=st.en;return Math.max(0,e.fin?e.fin-Date.now():e.reste)};
const hms=ms=>{const t=Math.ceil(ms/1000);return[t/3600,t/60%60,t%60].map(x=>String(Math.floor(x)).padStart(2,'0')).join(':')};
// Note affichée sur 20, ou sur 100 (olympiades)
const sc=n=>c.cent?Math.round(n*5)+'/100':vir(n)+'/20';
let tic;
const H=(a,b)=>`<div class="top"><div class="w"><h1>${a}</h1><p>${b}</p></div></div>`,haut=()=>scrollTo(0,0),nom=y=>c.nom?.(y)??`${c.mot} <bdi>${y}</bdi>`;
function choix(){
  clearInterval(tic);if(c.accueil)return c.accueil(s,st,save);const q=qui(),en=st.en;
  s.innerHTML=H(c.titre,c.sous)+`<div class="w sec">
<ol class="b3"><li><b>حل الموضوع بالعداد</b><span>${c.jour}</span></li><li><b>افتح الحل وصحح لنفسك</b><span>سؤالا بعد سؤال، مع سلم التنقيط.</span></li><li><b>اعرف نقطتك من 20</b><span>والدرس الذي عليك مراجعته.</span></li></ol>
${en?`<div class="bq"><p><b>${c.reprise} <bdi>${en.y}</bdi></b></p><div class="acts"><button class="btn" data-x="suite">أكمل</button><button class="btn b2" data-x="quitte">ألغه</button></div></div>`:''}
<h2>ما الدروس التي أنهيتها؟</h2>${c.tout?`<p class="am">${c.tout}</p><div class="acts" style="margin-top:10px"><button class="btn b2" data-x="tout">اختر الكل</button><button class="btn b2" data-x="rien">ألغ الكل</button></div>`:''}<div class="bc">${c.chx.map(([k,n])=>k?`<button type="button" data-ch="${k}" aria-pressed="${st.ch.includes(k)}"><bdi>${n}</bdi></button>`:`<span><bdi>${n}</bdi><small>قريبا</small></span>`).join('')}</div>
<p class="am">${c.calcul}</p>
<h2 style="margin-top:36px">${c.choisis}</h2><ul class="by">${c.ans.map(y=>{const t=somme(c.exos(y,st.ch),b=>b.tot),b=st.best[cle(y,st.ch)];return`<li><button type="button" data-y="${y}"${t?'':' disabled'}>${c.carte(y)}<span>${t?heures(duree(t)):''}</span>${!t?'<i class="vr">لا أسئلة في دروسك</i>':b!=null?`<i class="bn">${vir(b)}/20</i>`:libre(y)?'<i>ابدأ</i>':'<i class="vr">للمسجلين</i>'}</button></li>`}).join('')}</ul>
<p class="am">${c.acces[q==='actif'?0:q==='attente'?1:2]}</p>
<div class="acts" style="margin-top:20px">${q==='actif'?'':'<a class="btn b2" href="eleves.html">التسجيل والدخول</a>'}${c.liens}</div></div>`;
}
const img=(k,v)=>k==null?'':v?`<details class="bf"><summary>أظهر الشكل</summary>${c.img(k)}</details>`:c.img(k);
const P=(x,k,et)=>`<div class="Q"><p><b class="n">${x.n||k}.</b>${tx(x.t||'')}${x.p?` <span class="pt">${vir(x.p)} pt</span>`:''}</p>${x.q?x.q.map((f,j)=>`<div class="sq"><p><b>${'abcdef'[f.l??j]})</b>${tx(f.t)} <span class="pt">${vir(f.p)} pt</span></p>${et?sol(f):''}</div>`).join(''):et?sol(x):''}</div>`;
const sol=f=>`<div class="bs"><div>${tx(f.s||'')}${img(f.g)}</div><div class="nt" role="group" aria-label="صحح لنفسك">${[[1,'كاملة'],[.5,'ناقصة'],[0,'خطأ']].map(([v,t])=>`<button type="button" data-n="${f.k}" data-v="${v}" aria-pressed="${st.en.n[f.k]===v}">${t}</button>`).join('')}</div></div>`;
const exos=()=>c.exos(st.en.y,st.en.ch);
const corpsE=(E,et)=>E.map((b,i)=>`<section class="be"><h2>Exercice ${b.n||i+1}${b.nom?' : '+b.nom:''} <span class="pt">${vir(b.tot)} points</span></h2>${b.src||''}<div class="bt">${b.intro?`<p>${tx(b.intro)}</p>`:''}${img(b.f)}${b.note?`<p class="avis"><b>À noter :</b> ${tx(b.note)}</p>`:''}${b.q.map((x,j)=>P(x,j+1,et)).join('')}${et&&b.fig?`<details class="bf"><summary>أظهر الشكل</summary>${fig(b.fig)}</details>`:''}</div></section>`).join('');
function sujet(){
  const e=st.en,E=exos();
  s.innerHTML=H(nom(e.y),'حل على ورقة. الحل يظهر بعد أن تنتهي.')+`<div class="bh"><div class="w"><b class="hr" role="timer">${hms(reste())}</b><button class="btn b2" data-x="pause">${e.fin?'توقف':'تابع'}</button><button class="btn" data-x="fini">انتهيت</button></div></div><div class="w sec"><p class="am">مجموع النقاط: <bdi>${vir(somme(E,b=>b.tot))}</bdi>${c.cent?'':'، ثم نحوله إلى 20'}.</p>${corpsE(E)}<div class="acts"><button class="btn" data-x="fini">انتهيت، أريد الحل</button></div></div>`;
  clearInterval(tic);tic=setInterval(()=>{const h=$('.hr',s);if(!h||s.hidden)return;const m=reste();h.textContent=hms(m);h.classList.toggle('ur',m<6e5);if(!m&&st.en?.fin){clearInterval(tic);st.en.fin=null;st.en.reste=0;save();$('[data-x=pause]',s).hidden=true;h.textContent='انتهى الوقت'}},500);
}
function porte(){
  clearInterval(tic);const a=qui()==='attente';
  s.innerHTML=H('أحسنت، أنهيت الموضوع','ورقتك جاهزة للتصحيح.')+`<div class="w sec"><div class="bq"><h2>${a?'بقيت موافقة الأستاذ':'سجل مجانا لترى الحل ونقطتك'}</h2><p>${a?'عملك محفوظ هنا. عندما يوافق الأستاذ على طلبك، ادخل إلى حسابك ثم ارجع لتكمل التصحيح.':c.offre}</p><div class="acts"><a class="btn" href="eleves.html">${a?'تحقق من حسابي':'التسجيل والدخول'}</a><button class="btn b2" data-x="choix">رجوع</button></div></div><p class="am">عملك محفوظ على هذا الهاتف، فلن تعيده من البداية.</p></div>`;
}
const fait=()=>{const F=exos().flatMap(b=>feuilles(b.q));return[F.filter(f=>f.k in st.en.n).length,F.length]};
function corrige(){
  clearInterval(tic);const[a,n]=fait();
  s.innerHTML=H('صحح لنفسك','<span>قارن ورقتك بالحل، ثم اضغط على ما يناسب كل سؤال.</span>')+`<div class="bh"><div class="w"><b class="av">${a}/${n}</b><button class="btn" data-x="note"${a<n?' disabled':''}>أظهر نقطتي</button></div></div><div class="w sec">${corpsE(exos(),1)}<div class="acts"><button class="btn" data-x="note"${a<n?' disabled':''}>أظهر نقطتي</button></div></div>`;
}
function note(){
  clearInterval(tic);const e=st.en,E=exos(),pt=b=>somme(feuilles(b.q),f=>f.p*e.n[f.k]),sur=Math.round(somme(E,pt)/somme(E,b=>b.tot)*80)/4;
  const T={};E.forEach(b=>feuilles(b.q).forEach(f=>{const x=T[f.h]??=[0,0];x[0]+=f.p*e.n[f.k];x[1]+=f.p}));
  const fa=Object.entries(T).map(([k,[a,b]])=>[k,a/b]).filter(x=>x[1]<.7).sort((a,b)=>a[1]-b[1]).slice(0,3);
  const id=cle(e.y,e.ch);if(!(st.best[id]>=sur))st.best[id]=sur;
  if(e.dit!==sur){e.dit=sur;(c.env||window.NOTER)?.(c.id,e.y,sur,Object.fromEntries(Object.entries(T).map(([k,v])=>[c.th[k][0],[...v,c.th[k][1]]])))}save();
  const suiv=c.suite?null:c.ans.find(y=>y!==e.y&&st.best[cle(y,e.ch)]==null&&c.exos(y,e.ch).length);
  s.innerHTML=H('نقطتك',nom(e.y))+`<div class="w sec qz"><p class="sc">${sc(sur)}</p><p>${sur>=16?'ممتاز. أنت جاهز في هذه الدروس.':sur>=12?c.encore:sur>=10?'فوق المعدل. المراجعة المركزة سترفع نقطتك.':'هذه بداية. راجع الدروس أدناه ثم أعد المحاولة.'}</p>
<div class="bb">${E.map(b=>`<div><span><bdi>${b.nom||'Exercice '+b.n}</bdi></span><u><i style="width:${Math.round(pt(b)/b.tot*100)}%"></i></u><b>${vir(pt(b))}/${vir(b.tot)}</b></div>`).join('')}</div>
${fa.length?`<h2>راجع هذا أولا</h2><ul class="chl">${fa.map(([k,v])=>`<li><a href="#${c.th[k][1]}"><span class="fr">${c.th[k][0]}</span><i>${Math.round(v*100)}%</i></a></li>`).join('')}</ul>`:'<p style="margin-top:20px"><b>لا توجد نقطة ضعف ظاهرة. واصل هكذا.</b></p>'}
${c.suite?.(e.y,sur)||''}<div class="acts" style="margin-top:26px">${suiv!=null?`<button class="btn" data-y="${suiv}">${c.essaie} ${suiv}</button>`:''}<button class="btn b2" data-x="corr">ارجع إلى الحل</button><button class="btn b2" data-x="quitte">${c.tous}</button></div>${envoi(c.court?.(e.y)??c.titre+' '+e.y,c.classe,sc(sur))}</div>`;remplir(s);
}
function vue(){const e=st.en;
  if(!e||!c.ans.includes(e.y))return choix();
  if(e.et==='sujet')return sujet();
  if(!libre(e.y))return porte();
  e.et==='note'&&fait()[0]===fait()[1]?note():corrige()}
const debut=y=>{const ch=tri(st.ch),t=somme(c.exos(y,ch),b=>b.tot);st.en={y,ch,et:'sujet',n:{},reste:0,fin:Date.now()+(c.mn?.(y,ch)??duree(t))*6e4};save();sujet();haut()};
const chs=C=>{st.ch=C;save();const Y=scrollY;choix();scrollTo(0,Y)};
s.addEventListener('click',ev=>{const z=x=>ev.target.closest(x),b=z('[data-ch]'),y=z('[data-y]'),n=z('[data-n]'),x=z('[data-x]')?.dataset.x,e=st.en;
  if(b){const k=b.dataset.ch,C=st.ch.includes(k)?st.ch.filter(v=>v!==k):[...st.ch,k];if(c.un)chs([k]);else if(C.length||c.tout)chs(C)}
  else if(x==='tout')chs(L);else if(x==='rien')chs([]);
  else if(y){if(e&&e.et!=='note'&&!confirm(fr()?'Abandonner le sujet en cours ?':'هل تترك الموضوع الذي لم يكتمل؟'))return;debut(c.ans.find(a=>String(a)===y.dataset.y))}
  else if(n){const k=n.dataset.n;e.n[k]=+n.dataset.v;save();$$(`[data-n="${k}"]`,s).forEach(v=>v.setAttribute('aria-pressed',v===n));const[a,t]=fait();$('.av',s).textContent=`${a}/${t}`;$$('[data-x=note]',s).forEach(v=>v.disabled=a<t)}
  else if(x==='suite'){vue();haut()}
  else if(x==='quitte'){st.en=null;save();choix();haut()}
  else if(x==='choix'){choix();haut()}
  else if(x==='pause'){if(e.fin){e.reste=reste();e.fin=null}else{e.fin=Date.now()+e.reste;e.reste=0}save();sujet()}
  else if(x==='fini'||x==='corr'){if(x==='fini'&&reste()>6e5&&!confirm(fr()?'As-tu vraiment terminé ? Le corrigé va s\'ouvrir.':'هل انتهيت فعلا؟ سيظهر الحل الآن.'))return;e.reste=reste();e.fin=null;e.et='corr';save();vue();haut()}
  else if(x==='note'){e.et='note';save();note();haut()}
});
return async b=>{
  if(c.charge&&!c.pret){s.innerHTML=H(c.titre,c.sous)+'<div class="w sec"><p>جار التحميل…</p></div>';
    try{await c.charge();c.pret=1}catch{s.innerHTML=H(c.titre,c.sous)+'<div class="w sec"><p>تعذر التحميل. تحقق من الإنترنت ثم أعد فتح الصفحة.</p></div>';return}
    if(s.hidden)return}
  if(b==='choix'||!st.en||st.en.et==='note')choix();else vue()};
};
