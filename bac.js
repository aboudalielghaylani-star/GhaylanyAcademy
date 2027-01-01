// Bac sur mesure : sujet limité aux chapitres terminés, chronomètre, correction et note
(()=>{
const {$,$$,tx,fig,envoi,remplir}=GH,r=String.raw,KEY='ghaylani-bac',s=$('#v-bac');
const CHX=[['c','Nombres complexes'],['s','Suites numériques'],['','Fonctions'],['','Intégrales'],['','Logarithme'],['','Exponentielle'],['','Équations différentielles'],['','Probabilités']];
const TH={eq:['Équations dans ℂ','complexes'],ex:['Forme exponentielle et puissances','complexes'],en:['Ensembles de points','complexes'],ge:['Triangles et parallélogrammes','complexes'],mo:['Modules et suites géométriques','complexes'],cal:['Premiers termes','suites'],rec:['Récurrence','suites'],va:['Sens de variation','suites'],ag:['Suites arithmétiques et géométriques','suites'],li:['Limites','suites'],so:['Sommes','suites'],ad:['Suites adjacentes','suites']};
const TI={horner:'eq',p3:'eq',carre:'eq',alg:'eq',exp:'ex',pui:'ex',log:'ex',axe:'ex',med:'en',cer:'en',ray:'en',tri:'ge',par:'ge',pla:'ge',geo:'mo'};
// Barème proposé quand le sujet officiel ne donne que le total
const BA={2026:[.75,.25,.75,.5,.25,.75,.5,.5,.75,.5],2023:[.25,.75,.5,.5,.25,.5,.5,.25,.5,.5,.5],2020:[.5,.5,.5,.5,.5,.25,.5,.5,.75,.75,.5,.25],2019:[.5,.75,.5,.5,.25,.5,.5,.75,.5,.25],2018:[.5,.25,.5,.5,.5,.5,.25,.5,.5,.5,.5],2017:[.25,.5,.5,.5,.5,.25,.5,.5,.5,.5,.25,.25]};
// Sans logarithme : puissances de 2
const LN={2026:r`$\left(\sqrt2\right)^{21}\approx1\,448$ et $\left(\sqrt2\right)^{22}=2^{11}=2\,048$`,2024:r`$\left(2\sqrt2\right)^7\approx1\,448$ et $\left(2\sqrt2\right)^8=2^{12}=4\,096$`,2023:r`$\left(\sqrt2\right)^{21}\approx1\,448$ et $\left(\sqrt2\right)^{22}=2^{11}=2\,048$`};LN[2020]=LN[2017]=LN[2023];
const qcm=(t,a,ok,h,e)=>({t:t+`<ul class="abc">${a.map((x,i)=>`<li><b>${'ABC'[i]}</b><span>${x}</span></li>`).join('')}</ul>`,p:.5,h,s:`<b>Réponse ${ok}.</b> ${e}`});
const AC={2026:[0,['cal','rec','va','ag','li','so','so','so']],2025:[1,['cal','va','rec','va','ag','ag','li']],2024:[3,['cal','ag','ag','ad','ad','ad','ag']],2023:[2,['rec','va','li','li','rec','li']],2018:[4,['cal','li','li','va','li','li','li']]};
const SU={
2022:{of:3,pts:3,q:[
 {t:'Quelle serait la quantité de médicament présente dans le sang du patient au bout de $2$ min ?',p:1,h:'cal',s:r`Après $1$ min : $10\times0{,}8+1=9$ ml. Après $2$ min : $9\times0{,}8+1=8{,}2$ ml.`},
 {t:r`Justifier que, pour tout entier naturel $n$, $u_{n+1}=0{,}8\,u_n+1$.`,p:.5,h:'cal',s:r`En une minute, $20\,\%$ est éliminé : il reste $0{,}8\,u_n$. La machine ajoute $1$ ml, donc $u_{n+1}=0{,}8\,u_n+1$.`},
 {t:'Pour tout entier naturel $n$, on pose $v_n=u_n-5$.',q:[
  {t:'Démontrer que $(v_n)$ est une suite géométrique et la caractériser.',p:.5,h:'ag',s:r`$v_{n+1}=0{,}8\,u_n+1-5=0{,}8(u_n-5)=0{,}8\,v_n$ : raison $0{,}8$ et $v_0=10-5=5$.`},
  {t:'Exprimer $v_n$ puis $u_n$ en fonction de $n$.',p:.5,h:'ag',s:r`$v_n=5\times0{,}8^n$ et $u_n=5+5\times0{,}8^n$.`},
  {t:r`Calculer $\limn u_n$. Quelle interprétation peut-on en donner ?`,p:.5,h:'li',s:r`$-1<0{,}8<1$, donc $\lim0{,}8^n=0$ et $\lim u_n=5$. À long terme, il reste environ $5$ ml de médicament dans le sang.`}]}]},
2021:{of:1,pts:3,q:[
 qcm('La valeur de $u_3$ est',[r`$\dfrac{17}9$`,r`$\dfrac{16}9$`,r`$\dfrac{14}9$`],'C','cal',r`$u_2=2-0=2$ et $u_3=2-\dfrac29\times2=\dfrac{14}9$.`),
 qcm('La suite $(u_n)$ est',['croissante','décroissante','non monotone'],'C','va',r`$u_0=0<u_1=2$ et $u_2=2>u_3=\dfrac{14}9$ : elle augmente puis diminue.`),
 qcm('La suite $(v_n)$ est',['arithmétique','géométrique','ni arithmétique, ni géométrique'],'B','ag',r`$v_{n+1}=u_{n+2}-\dfrac13u_{n+1}=\dfrac23u_{n+1}-\dfrac29u_n=\dfrac23\left(u_{n+1}-\dfrac13u_n\right)=\dfrac23v_n$.`),
 qcm('Le terme général de $(v_n)$ est',[r`$2\times\left(\dfrac23\right)^n$`,r`$2+\dfrac{2n}3$`,r`$2-\left(\dfrac23\right)^n$`],'A','ag',r`$v_0=u_1-\dfrac13u_0=2$ et la raison est $\dfrac23$.`),
 qcm('La valeur de $S_n$ est',[r`$6-4\times\left(\dfrac23\right)^n$`,r`$\dfrac{(n+1)(n+6)}3$`,r`$2n-1+2\left(\dfrac23\right)^n$`],'A','so',r`$S_n=2\times\dfrac{1-\left(\frac23\right)^{n+1}}{1-\frac23}=6-6\left(\dfrac23\right)^{n+1}=6-4\left(\dfrac23\right)^n$.`),
 qcm('La suite $(v_n)$',['converge vers $0$','converge vers $1$','diverge'],'A','li',r`$-1<\dfrac23<1$, donc $\lim v_n=0$.`)]},
2020:{of:1,pts:2.5,ote:1,q:[
 qcm('La valeur de $x_5$ est',['$6$','$11$','$16$'],'B','cal',r`$x_n=\dfrac{2n^2+n}n=2n+1$, donc $x_5=11$.`),
 qcm('La limite de la suite $(u_n)$ est',['$0$',r`$\frac12$`,'$1$'],'A','li',r`$u_n=\dfrac1{2n+1}$, donc $\lim u_n=0$.`),
 qcm('La suite $(v_n)$ est une suite',['croissante','décroissante','non monotone'],'B','va',r`$\dfrac{v_{n+1}}{v_n}=\dfrac13<1$ et $v_n>0$.`),
 qcm('La suite $(x_n)$ est une suite',['arithmétique','géométrique','convergente'],'A','ag',r`$x_n=2n+1$ : raison $2$.`),
 qcm(r`La somme $v_1+v_2+\cdots+v_n$ est égale à`,[r`$\frac12\left(1-\left(\frac13\right)^{n+1}\right)$`,r`$\frac12\left(1-\left(\frac13\right)^n\right)$`,r`$\frac12\left(1-\left(\frac13\right)^{-1}\right)$`],'B','so',r`$n$ termes, premier terme $\dfrac13$ : $\dfrac13\times\dfrac{1-\left(\frac13\right)^n}{1-\frac13}=\dfrac12\left(1-\left(\dfrac13\right)^n\right)$.`)],
 i:r`On considère les deux suites $(u_n)$ et $(v_n)$ définies, pour tout entier naturel non nul $n$, par $u_n=\dfrac n{2n^2+n}$ et $v_n=\left(\dfrac13\right)^n$. Pour tout entier $n\geq1$, on pose $x_n=\dfrac1{u_n}$.<br>Une seule des réponses proposées est correcte. Aucune justification n'est demandée.`},
2019:{of:1,pts:2.5,ote:1,q:[
 qcm('La suite $(u_n)$ est',['arithmétique','géométrique','ni arithmétique, ni géométrique'],'C','ag',r`$u_0=0$, $u_1=3$, $u_2=10$ : ni différence constante, ni quotient constant.`),
 qcm('La suite $(u_n)$ est',['convergente','divergente','bornée'],'B','li',r`$\lim3^n=+\infty$, donc $\lim u_n=+\infty$.`),
 qcm(r`Si $S_n=u_0+\cdots+u_n$, alors $S_n=$`,[r`$\frac{3^{n+1}-1}2+\frac{(n+1)(n-2)}2$`,r`$\frac{1-3^{n+1}}{-2}+\frac{(n+1)(n-1)}2$`,r`$\frac{1-3^{n+1}}2+\frac{(n+1)(n-2)}2$`],'A','so',r`$\sum3^k=\dfrac{3^{n+1}-1}2$ et $\sum(k-1)=\dfrac{(n+1)(-1+n-1)}2=\dfrac{(n+1)(n-2)}2$.`),
 qcm('Le terme général de $(v_n)$ est',[r`$v_n=2\times3^n+1$`,r`$v_n=2\times3^n+2n+1$`,r`$v_n=3^n+1$`],'A','cal',r`$u_{n+1}-u_n=3^{n+1}-3^n+1=2\times3^n+1$.`),
 qcm(r`Le plus petit entier naturel $n$ tel que $v_n\geq2019$ est`,['$n=6$','$n=7$','$n=8$'],'B','cal',r`Il faut $3^n\geq1009$. Or $3^6=729$ et $3^7=2187$.`)],
 i:r`Soit $(u_n)$ la suite définie par $u_n=3^n+n-1$ ; on pose $v_n=u_{n+1}-u_n$.<br>Une seule des réponses proposées est correcte. Aucune justification n'est demandée.`},
2017:{pts:5,i:r`On considère la suite $(U_n)$ définie par $U_0=0$, $U_1=1$ et, pour tout $n\in\mathbb N$, $U_{n+2}=5U_{n+1}-6U_n$.`,q:[
 {t:'Calculer $U_2$ et $U_3$.',p:.5,h:'cal',s:r`$U_2=5-0=5$ et $U_3=25-6=19$.`},
 {t:'On pose, pour tout $n$, $V_n=U_{n+1}-2U_n$ et $W_n=U_{n+1}-3U_n$.',q:[
  {t:'Montrer que $(V_n)$ est géométrique. Préciser sa raison et son premier terme.',p:1,h:'ag',s:r`$V_{n+1}=5U_{n+1}-6U_n-2U_{n+1}=3(U_{n+1}-2U_n)=3V_n$ : raison $3$ et $V_0=1$.`},
  {t:'Montrer que $(W_n)$ est géométrique. Préciser sa raison et son premier terme.',p:.75,h:'ag',s:r`$W_{n+1}=5U_{n+1}-6U_n-3U_{n+1}=2(U_{n+1}-3U_n)=2W_n$ : raison $2$ et $W_0=1$.`}]},
 {t:'Expression de $U_n$.',q:[
  {t:'Exprimer $V_n$ et $W_n$ en fonction de $n$.',p:.5,h:'ag',s:'$V_n=3^n$ et $W_n=2^n$.'},
  {t:'Calculer $V_n-W_n$ et en déduire $U_n$ en fonction de $n$.',p:.5,h:'ag',s:'$V_n-W_n=-2U_n+3U_n=U_n$, donc $U_n=3^n-2^n$.'},
  {t:r`Calculer $\limn U_n$.`,p:.75,h:'li',s:r`$U_n=3^n\left(1-\left(\dfrac23\right)^n\right)$. $\lim3^n=+\infty$ et $\lim\left(\dfrac23\right)^n=0$, donc $\lim U_n=+\infty$.`}]},
 {t:r`Exprimer $S_n=U_0+U_1+\cdots+U_n$ en fonction de $n$.`,p:1,h:'so',s:r`$S_n=\dfrac{3^{n+1}-1}2-\left(2^{n+1}-1\right)=\dfrac{3^{n+1}+1}2-2^{n+1}$.`}]}};
const num=p=>typeof p==='number'?p:+String(p).replace(',','.'),vir=n=>String(+n.toFixed(2)).replace('.',',');
const feuilles=q=>q.flatMap(x=>x.q||[x]);
const clone=q=>q.map(x=>({...x,q:x.q&&clone(x.q)}));
function exo(y,k){
  let b;
  if(k==='c'){const o=BAC.find(x=>x.y===y);b={...o,q:clone(o.q),nom:'Nombres complexes',of:o.ex,prop:!!BA[y]};feuilles(b.q).forEach((f,i)=>{f.p=num(BA[y]?BA[y][i]:f.p);f.h=TI[f.i];if(f.i==='log')f.s+=`<br><b>Sans $\\ln$ :</b> ${LN[y]}.`})}
  else if(AC[y]){const o=CHAPS.find(c=>c.id==='suites').type[AC[y][0]];b={...o,q:clone(o.q),fig:null,svg:null,nom:'Suites numériques'};feuilles(b.q).forEach((f,i)=>{f.p=num(f.p);f.h=AC[y][1][i]})}
  else{const o=SU[y];b={...o,intro:o.i,q:clone(o.q),nom:'Suites numériques'};if(!o.i){const h=SUJETS.find(x=>x.y===y).e.find(e=>e.n===o.of).h;b.intro=h.slice(0,h.search(/<(ol|div)/)).replace(/ ?<br> ?Pour chacune.*$/,'<br>Une seule des réponses proposées est correcte. Aucune justification n\'est demandée.')}}
  feuilles(b.q).forEach((f,i)=>f.k=k+i);b.tot=feuilles(b.q).reduce((a,f)=>a+f.p,0);return b}
const AN=BAC.map(b=>b.y),duree=t=>Math.round(t*12/5)*5,heures=m=>`${Math.floor(m/60)} h ${String(m%60).padStart(2,'0')}`;
let st={ch:['c','s'],best:{},en:null};try{st={...st,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}};
const qui=()=>{try{return localStorage.getItem('ghaylani-prof')?'actif':localStorage.getItem('ghaylani-eleve')}catch{}};
const libre=y=>y===AN[0]||qui()==='actif'||(qui()==='attente'&&y===AN[1]);
const reste=()=>{const e=st.en;return Math.max(0,e.fin?e.fin-Date.now():e.reste)};
const hms=ms=>{const t=Math.ceil(ms/1000);return[t/3600,t/60%60,t%60].map(x=>String(Math.floor(x)).padStart(2,'0')).join(':')};
let tic;
const H=(a,b)=>`<div class="top"><div class="w"><h1>${a}</h1><p>${b}</p></div></div>`;
const haut=()=>{scrollTo(0,0)};

function choix(){
  clearInterval(tic);const q=qui(),en=st.en;
  s.innerHTML=H('باك على قدر ما درست','لا تنتظر نهاية البرنامج. اختبر نفسك الآن في الدروس التي أنهيتها.')+`<div class="w sec">
<ol class="b3"><li><b>حل الموضوع بالعداد</b><span>على ورقة، كما في يوم الباك.</span></li><li><b>افتح الحل وصحح لنفسك</b><span>سؤالا بعد سؤال، مع سلم التنقيط.</span></li><li><b>اعرف نقطتك من 20</b><span>والدرس الذي عليك مراجعته.</span></li></ol>
${en?`<div class="bq"><p><b>عندك باك لم يكتمل: <bdi>${en.y}</bdi></b></p><div class="acts"><button class="btn" data-x="suite">أكمل</button><button class="btn b2" data-x="quitte">ألغه</button></div></div>`:''}
<h2>ما الدروس التي أنهيتها؟</h2><div class="bc">${CHX.map(([k,n])=>k?`<button type="button" data-ch="${k}" aria-pressed="${st.ch.includes(k)}"><bdi>${n}</bdi></button>`:`<span><bdi>${n}</bdi><small>قريبا</small></span>`).join('')}</div>
<p class="am">النقطة تحسب على الدروس المختارة فقط. نضيف الدروس الباقية كلما تقدمتم في القسم.</p>
<h2 style="margin-top:36px">اختر السنة</h2><ul class="by">${AN.map(y=>{const t=st.ch.reduce((a,k)=>a+exo(y,k).tot,0),b=st.best[y+st.ch.slice().sort().join('')];return`<li><button type="button" data-y="${y}"><b>${y}</b><span>${heures(duree(t))}</span>${b!=null?`<i class="bn">${vir(b)}/20</i>`:libre(y)?'<i>ابدأ</i>':'<i class="vr">للمسجلين</i>'}</button></li>`}).join('')}</ul>
<p class="am">${q==='actif'?'حسابك مفعل: كل السنوات مفتوحة لك.':q==='attente'?'طلبك عند الأستاذ. إلى أن يوافق، فتحنا لك باك 2025 هدية.':'باك 2026 مفتوح للجميع. ولبقية السنوات سجل مجانا.'}</p>
<div class="acts" style="margin-top:20px">${q==='actif'?'':'<a class="btn b2" href="eleves.html">التسجيل والدخول</a>'}<a class="btn b2" href="#sujets">المواضيع الكاملة</a></div></div>`;
}
const P=(x,k,et)=>`<div class="Q"><p><b class="n">${k}.</b>${tx(x.t||'')}${x.p?` <span class="pt">${vir(x.p)} pt</span>`:''}</p>${x.q?x.q.map((f,j)=>`<div class="sq"><p><b>${'abcdef'[j]})</b>${tx(f.t)} <span class="pt">${vir(f.p)} pt</span></p>${et?sol(f):''}</div>`).join(''):et?sol(x):''}</div>`;
const sol=f=>`<div class="bs"><div>${tx(f.s)}</div><div class="nt" role="group" aria-label="صحح لنفسك">${[[1,'كاملة'],[.5,'ناقصة'],[0,'خطأ']].map(([v,t])=>`<button type="button" data-n="${f.k}" data-v="${v}" aria-pressed="${st.en.n[f.k]===v}">${t}</button>`).join('')}</div></div>`;
const exos=()=>st.en.ch.map(k=>exo(st.en.y,k));
const corpsE=(L,et)=>L.map((b,i)=>`<section class="be"><h2>Exercice ${i+1} : ${b.nom} <span class="pt">${vir(b.tot)} points</span></h2><p class="so">${b.of?`من باك D <bdi>${st.en.y}</bdi> الرسمي`:'تمرين من الأكاديمية على نمط الباك'}</p>${b.prop?'<p class="so">توزيع النقاط على الأسئلة مقترح من الأكاديمية</p>':''}${b.ote?'<p class="so">حذفنا سؤال اللوغاريتم لأنه لم يدرس بعد</p>':''}<div class="bt">${b.intro?`<p>${tx(b.intro)}</p>`:''}${b.note?`<p class="avis"><b>À noter :</b> ${tx(b.note)}</p>`:''}${b.q.map((x,j)=>P(x,j+1,et)).join('')}${et&&b.fig?`<details class="bf"><summary>أظهر الشكل</summary>${fig(b.fig)}</details>`:''}</div></section>`).join('');
function sujet(){
  const e=st.en,L=exos(),t=L.reduce((a,b)=>a+b.tot,0);
  s.innerHTML=H(`باك <bdi>${e.y}</bdi>`,'حل على ورقة. الحل يظهر بعد أن تنتهي.')+`<div class="bh"><div class="w"><b class="hr" role="timer">${hms(reste())}</b><button class="btn b2" data-x="pause">${e.fin?'توقف':'تابع'}</button><button class="btn" data-x="fini">انتهيت</button></div></div><div class="w sec"><p class="am">مجموع النقاط: <bdi>${vir(t)}</bdi>، ثم نحوله إلى 20.</p>${corpsE(L)}<div class="acts"><button class="btn" data-x="fini">انتهيت، أريد الحل</button></div></div>`;
  clearInterval(tic);tic=setInterval(()=>{const h=$('.hr',s);if(!h||s.hidden)return;const m=reste();h.textContent=hms(m);h.classList.toggle('ur',m<6e5);if(!m&&st.en?.fin){clearInterval(tic);st.en.fin=null;st.en.reste=0;save();$('[data-x=pause]',s).hidden=true;h.textContent='انتهى الوقت'}},500);
}
function porte(){
  clearInterval(tic);const q=qui();
  s.innerHTML=H('أحسنت، أنهيت الموضوع','ورقتك جاهزة للتصحيح.')+`<div class="w sec"><div class="bq"><h2>${q==='attente'?'بقيت موافقة الأستاذ':'سجل مجانا لترى الحل ونقطتك'}</h2><p>${q==='attente'?'عملك محفوظ هنا. عندما يوافق الأستاذ على طلبك، ادخل إلى حسابك ثم ارجع لتكمل التصحيح.':'الحساب مجاني. تجد فيه حلول كل السنوات، ونتائج فروضك، وحلول الدفاتر.'}</p><div class="acts"><a class="btn" href="eleves.html">${q==='attente'?'تحقق من حسابي':'التسجيل والدخول'}</a><button class="btn b2" data-x="choix">رجوع</button></div></div><p class="am">عملك محفوظ على هذا الهاتف، فلن تعيده من البداية.</p></div>`;
}
const fait=()=>{const F=exos().flatMap(b=>feuilles(b.q));return[F.filter(f=>f.k in st.en.n).length,F.length]};
function corrige(){
  clearInterval(tic);const[a,n]=fait();
  s.innerHTML=H('صحح لنفسك',`<span>قارن ورقتك بالحل، ثم اضغط على ما يناسب كل سؤال.</span>`)+`<div class="bh"><div class="w"><b class="av">${a}/${n}</b><button class="btn" data-x="note"${a<n?' disabled':''}>أظهر نقطتي</button></div></div><div class="w sec">${corpsE(exos(),1)}<div class="acts"><button class="btn" data-x="note"${a<n?' disabled':''}>أظهر نقطتي</button></div></div>`;
}
function note(){
  clearInterval(tic);const e=st.en,L=exos(),tot=L.reduce((a,b)=>a+b.tot,0),pt=b=>feuilles(b.q).reduce((a,f)=>a+f.p*e.n[f.k],0),brut=L.reduce((a,b)=>a+pt(b),0),sur=Math.round(brut/tot*80)/4;
  const T={};L.forEach(b=>feuilles(b.q).forEach(f=>{const x=T[f.h]??=[0,0];x[0]+=f.p*e.n[f.k];x[1]+=f.p}));
  const fa=Object.entries(T).map(([k,[a,b]])=>[k,a/b]).filter(x=>x[1]<.7).sort((a,b)=>a[1]-b[1]).slice(0,3);
  const id=e.y+e.ch.slice().sort().join('');if(!(st.best[id]>=sur)){st.best[id]=sur;save()}
  const suiv=AN.find(y=>y!==e.y&&st.best[y+e.ch.slice().sort().join('')]==null);
  s.innerHTML=H('نقطتك',`باك <bdi>${e.y}</bdi>`)+`<div class="w sec qz"><p class="sc">${vir(sur)}/20</p><p>${sur>=16?'ممتاز. أنت جاهز في هذه الدروس.':sur>=12?'جيد جدا. راجع نقاط الضعف ثم جرب سنة أخرى.':sur>=10?'فوق المعدل. المراجعة المركزة سترفع نقطتك.':'هذه بداية. راجع الدروس أدناه ثم أعد المحاولة.'}</p>
<div class="bb">${L.map(b=>`<div><span><bdi>${b.nom}</bdi></span><u><i style="width:${Math.round(pt(b)/b.tot*100)}%"></i></u><b>${vir(pt(b))}/${vir(b.tot)}</b></div>`).join('')}</div>
${fa.length?`<h2>راجع هذا أولا</h2><ul class="chl">${fa.map(([k,v])=>`<li><a href="#${TH[k][1]}"><span class="fr">${TH[k][0]}</span><i>${Math.round(v*100)}%</i></a></li>`).join('')}</ul>`:'<p style="margin-top:20px"><b>لا توجد نقطة ضعف ظاهرة. واصل هكذا.</b></p>'}
<div class="acts" style="margin-top:26px">${suiv?`<button class="btn" data-y="${suiv}">جرب باك ${suiv}</button>`:''}<button class="btn b2" data-x="corr">ارجع إلى الحل</button><button class="btn b2" data-x="quitte">كل السنوات</button></div>${envoi('باك على قدر ما درست '+e.y,'7D',vir(sur)+'/20')}</div>`;remplir(s);
}
function vue(){const e=st.en;
  if(!e||!AN.includes(e.y))return choix();
  if(e.et==='sujet')return sujet();
  if(!libre(e.y))return porte();
  e.et==='note'&&fait()[0]===fait()[1]?note():corrige()}
const debut=y=>{const ch=st.ch.slice().sort(),t=ch.reduce((a,k)=>a+exo(y,k).tot,0);st.en={y,ch,et:'sujet',n:{},reste:0,fin:Date.now()+duree(t)*6e4};save();sujet();haut()};
s.addEventListener('click',ev=>{const c=x=>ev.target.closest(x),b=c('[data-ch]'),y=c('[data-y]'),n=c('[data-n]'),x=c('[data-x]')?.dataset.x,e=st.en;
  if(b){const k=b.dataset.ch,L=st.ch.includes(k)?st.ch.filter(z=>z!==k):[...st.ch,k];if(L.length){st.ch=L;save();const Y=scrollY;choix();scrollTo(0,Y)}}
  else if(y){if(e&&e.et!=='note'&&!confirm(document.documentElement.lang==='fr'?'Abandonner le sujet en cours ?':'هل تترك الباك الذي لم يكتمل؟'))return;debut(+y.dataset.y)}
  else if(n){const k=n.dataset.n;e.n[k]=+n.dataset.v;save();$$(`[data-n="${k}"]`,s).forEach(z=>z.setAttribute('aria-pressed',z===n));const[a,t]=fait();$('.av',s).textContent=`${a}/${t}`;$$('[data-x=note]',s).forEach(z=>z.disabled=a<t)}
  else if(x==='suite'){vue();haut()}
  else if(x==='quitte'){st.en=null;save();choix();haut()}
  else if(x==='choix'){choix();haut()}
  else if(x==='pause'){if(e.fin){e.reste=reste();e.fin=null}else{e.fin=Date.now()+e.reste;e.reste=0}save();sujet()}
  else if(x==='fini'||x==='corr'){if(x==='fini'&&reste()>6e5&&!confirm(document.documentElement.lang==='fr'?'As-tu vraiment terminé ? Le corrigé va s\'ouvrir.':'هل انتهيت فعلا؟ سيظهر الحل الآن.'))return;e.reste=reste();e.fin=null;e.et='corr';save();vue();haut()}
  else if(x==='note'){e.et='note';save();note();haut()}
});
window.BACM={montre:b=>{if(b==='choix'||!st.en||st.en.et==='note')choix();else vue()},exo,AN,
 t:{'باك على قدر ما درست':'Un Bac à ta mesure','لا تنتظر نهاية البرنامج. اختبر نفسك الآن في الدروس التي أنهيتها.':'N\'attends pas la fin du programme. Teste-toi maintenant sur les chapitres terminés.','حل الموضوع بالعداد':'Fais le sujet avec le chronomètre','على ورقة، كما في يوم الباك.':'Sur une feuille, comme le jour du Bac.','افتح الحل وصحح لنفسك':'Ouvre le corrigé et corrige-toi','سؤالا بعد سؤال، مع سلم التنقيط.':'Question par question, avec le barème.','اعرف نقطتك من 20':'Découvre ta note sur 20','والدرس الذي عليك مراجعته.':'Et le chapitre à revoir.','عندك باك لم يكتمل:':'Tu as un sujet non terminé :','أكمل':'Continuer','ألغه':'Annuler','ما الدروس التي أنهيتها؟':'Quels chapitres as-tu terminés ?','قريبا':'bientôt','النقطة تحسب على الدروس المختارة فقط. نضيف الدروس الباقية كلما تقدمتم في القسم.':'La note porte seulement sur les chapitres choisis. Les autres seront ajoutés au fil de l\'année.','اختر السنة':'Choisis l\'année','ابدأ':'Commencer','للمسجلين':'inscrits','حسابك مفعل: كل السنوات مفتوحة لك.':'Ton compte est actif : toutes les années te sont ouvertes.','طلبك عند الأستاذ. إلى أن يوافق، فتحنا لك باك 2025 هدية.':'Ta demande est chez le professeur. En attendant, le Bac 2025 t\'est offert.','باك 2026 مفتوح للجميع. ولبقية السنوات سجل مجانا.':'Le Bac 2026 est ouvert à tous. Pour les autres années, inscris-toi gratuitement.','المواضيع الكاملة':'Sujets complets','باك':'Bac','حل على ورقة. الحل يظهر بعد أن تنتهي.':'Travaille sur une feuille. Le corrigé apparaît à la fin.','توقف':'Pause','تابع':'Reprendre','انتهيت':'J\'ai fini','انتهيت، أريد الحل':'J\'ai fini, je veux le corrigé','مجموع النقاط:':'Total des points :','، ثم نحوله إلى 20.':', ramené ensuite sur 20.','من باك D':'Bac D','الرسمي':', sujet officiel','تمرين من الأكاديمية على نمط الباك':'Exercice de l\'Académie, type Bac','توزيع النقاط على الأسئلة مقترح من الأكاديمية':'Barème par question proposé par l\'Académie','حذفنا سؤال اللوغاريتم لأنه لم يدرس بعد':'La question sur le logarithme a été retirée : chapitre pas encore étudié','انتهى الوقت':'Temps écoulé','أحسنت، أنهيت الموضوع':'Bravo, sujet terminé','ورقتك جاهزة للتصحيح.':'Ta copie est prête à être corrigée.','بقيت موافقة الأستاذ':'En attente du professeur','سجل مجانا لترى الحل ونقطتك':'Inscris-toi gratuitement pour voir le corrigé et ta note','عملك محفوظ هنا. عندما يوافق الأستاذ على طلبك، ادخل إلى حسابك ثم ارجع لتكمل التصحيح.':'Ton travail est gardé ici. Quand le professeur aura accepté ta demande, connecte-toi puis reviens terminer la correction.','الحساب مجاني. تجد فيه حلول كل السنوات، ونتائج فروضك، وحلول الدفاتر.':'Le compte est gratuit : corrigés de toutes les années, notes de tes devoirs et solutions des cahiers.','تحقق من حسابي':'Vérifier mon compte','رجوع':'Retour','عملك محفوظ على هذا الهاتف، فلن تعيده من البداية.':'Ton travail est gardé sur ce téléphone : tu ne recommenceras pas.','صحح لنفسك':'Corrige-toi','قارن ورقتك بالحل، ثم اضغط على ما يناسب كل سؤال.':'Compare ta copie au corrigé, puis choisis pour chaque question.','كاملة':'Juste','ناقصة':'Incomplet','خطأ':'Faux','أظهر نقطتي':'Voir ma note','أظهر الشكل':'Voir la figure','نقطتك':'Ta note','ممتاز. أنت جاهز في هذه الدروس.':'Excellent. Tu es prêt sur ces chapitres.','جيد جدا. راجع نقاط الضعف ثم جرب سنة أخرى.':'Très bien. Revois tes points faibles, puis essaie une autre année.','فوق المعدل. المراجعة المركزة سترفع نقطتك.':'Au-dessus de la moyenne. Une révision ciblée fera monter ta note.','هذه بداية. راجع الدروس أدناه ثم أعد المحاولة.':'C\'est un début. Revois les points ci-dessous, puis recommence.','راجع هذا أولا':'À revoir en premier','لا توجد نقطة ضعف ظاهرة. واصل هكذا.':'Pas de point faible visible. Continue ainsi.','ارجع إلى الحل':'Revoir le corrigé','كل السنوات':'Toutes les années','ابدأ بباك 2026':'Commencer par le Bac 2026','أنهيت الأعداد المركبة والمتتاليات فقط؟ يكفي. اختبر نفسك بالعداد، واعرف نقطتك من 20.':'Tu as fini seulement les complexes et les suites ? Cela suffit. Teste-toi avec le chronomètre et découvre ta note sur 20.'},
 r:[[/^جرب باك (\d+)$/,'Essayer le Bac $1']]};
})();
