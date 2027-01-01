// Test de niveau : 10 questions tirées des chapitres terminés
(()=>{
const {$,$$,tx,envoi,remplir}=GH,s=$('#v-niveau'),CL=['1AS','2AS','3AS','4AS','5C','5D','6C','6D','7D'],KEY='ghaylani-niveau';
const lit=k=>{try{return localStorage.getItem(k)}catch{}},qui=()=>lit('ghaylani-prof')?'actif':lit('ghaylani-eleve');
let st={cl:'',ch:{}},T;try{st={...st,...JSON.parse(lit(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}};
// Chapitres d'une classe ; les deux chapitres hors modèle sont alignés sur le même format
const chaps=cl=>{const l=CHAPS.filter(c=>c.cl.split('-').includes(cl)).map(c=>({id:c.id,fr:c.fr,rang:c.rang,c}));
  if(cl==='3AS')l.push({id:'trigo',fr:'Trigonométrie',rang:9,q:()=>TRIGO.qcm});if(cl==='7D')l.push({id:'complexes',fr:'Nombres complexes',rang:0,q:()=>QCM.map(x=>({...x,r:x.c}))});
  return l.sort((a,b)=>a.rang-b.rang)};
const mele=l=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};
const H=(a,b)=>`<div class="top"><div class="w"><h1>${a}</h1><p>${b}</p></div></div>`;
function choix(){
  T=null;const l=st.cl?chaps(st.cl):[],C=(st.ch[st.cl]||[]).filter(i=>l.some(c=>c.id===i)),n=C.length;
  s.innerHTML=H('اختبر مستواك','10 أسئلة من دروسك. بعدها تعرف نقطتك، وعلى ماذا تركز.')+`<div class="w sec"><h2>قسمك</h2><div class="bc">${CL.map(c=>`<button type="button" data-cl="${c}" aria-pressed="${c===st.cl}"><bdi>${c}</bdi></button>`).join('')}</div>
${st.cl?`<h2 style="margin-top:34px">ما الدروس التي أنهيتها؟</h2><p class="am">اختر 3 دروس على الأقل.</p><div class="bc">${l.map(c=>`<button type="button" data-c="${c.id}" aria-pressed="${C.includes(c.id)}"><bdi>${c.fr}</bdi></button>`).join('')}</div><div class="acts" style="margin-top:26px"><button class="btn" type="button" data-go${n<3?' disabled':''}>ابدأ الاختبار</button></div><p class="am att" role="status"></p>`:''}</div>`;
}
async function debut(b){
  b.disabled=true;$('.att',s).textContent='جار التحميل…';
  const l=chaps(st.cl).filter(c=>st.ch[st.cl].includes(c.id));
  try{for(const c of l)if(!c.q){if(!c.c.qcm)await CHARGE(c.c);c.q=()=>c.c.qcm}}catch{b.disabled=false;$('.att',s).textContent='تعذر التحميل. تحقق من الإنترنت ثم حاول مرة أخرى.';return}
  const P=mele(l).map(c=>({c,q:mele(c.q())})),Q=[];
  for(let i=0;Q.length<10;i++){const p=P[i%P.length],q=p.q.pop();if(q)Q.push({...q,ch:p.c,o:mele(q.a.map((_,j)=>j))})}
  T={cl:st.cl,Q:mele(Q),r:[],i:0};question();scrollTo(0,0);
}
function question(){
  const q=T.Q[T.i],v=T.r[T.i];
  s.innerHTML=H('اختبر مستواك',`<bdi>${T.cl}</bdi>`)+`<div class="w qz nv"><div class="dots" aria-hidden="true">${T.Q.map((_,i)=>`<i${i<T.i?' style="background:var(--or)"':''}></i>`).join('')}</div><p class="n">السؤال ${T.i+1} من 10</p><div class="q fr"${q.ch.c?.f?` data-f="${q.ch.c.f}"`:''}>${tx(q.q)}</div><div class="a"${q.ch.c?.f?` data-f="${q.ch.c.f}"`:''}>${q.o.map(j=>`<button type="button" data-v="${j}" aria-pressed="${v===j}">${tx(q.a[j])}</button>`).join('')}</div><div class="acts" style="margin-top:20px"><button class="btn" type="button" data-nx${v===undefined?' disabled':''}>${T.i<9?'السؤال التالي':'أظهر النتيجة'}</button></div></div>`;FIGURES(s);
}
function bilan(){
  const ok=i=>T.r[i]===T.Q[i].r,n=T.Q.filter((_,i)=>ok(i)).length,S={};
  T.Q.forEach((q,i)=>{const x=S[q.ch.id]??={fr:q.ch.fr,a:0,b:0};x.b++;x.a+=ok(i)});
  if(!T.dit){T.dit=1;NOTER('niveau','n'+T.cl.toLowerCase(),2*n,Object.fromEntries(Object.entries(S).map(([id,x])=>[x.fr,[x.a,x.b,id]])))}
  const fa=Object.entries(S).filter(([,x])=>x.a<x.b).sort((a,b)=>a[1].a/a[1].b-b[1].a/b[1].b).slice(0,3),f=T.Q.map((q,i)=>[q,i]).filter(([,i])=>!ok(i)),q=qui();
  s.innerHTML=H('مستواك الآن',`<bdi>${T.cl}</bdi>`)+`<div class="w sec qz"><p class="sc">${2*n}/20</p><p>${n>=9?'ممتاز. أنت متمكن من هذه الدروس.':n>=7?'جيد جدا. بقيت تفاصيل صغيرة.':n>=5?'فوق المعدل. ركز على الدروس أدناه.':'هذه نقطة البداية. درس واحد كل يوم يغير النتيجة.'}</p>
<div class="bb">${Object.values(S).map(x=>`<div><span><bdi>${x.fr}</bdi></span><u><i style="width:${x.a/x.b*100}%"></i></u><b>${x.a}/${x.b}</b></div>`).join('')}</div>
${fa.length?`<h2>ركز على هذا</h2><ul class="chl">${fa.map(([id,x])=>`<li><a href="#${id}"><span class="fr">${x.fr}</span><i>راجع</i></a></li>`).join('')}</ul>`:''}
${q==='actif'?'<div class="bq" style="margin-top:28px"><h2>حفظت النتيجة في ملفك</h2><p>ترى هناك مستواك في كل درس، ونصائحك، وشهاداتك.</p><div class="acts"><a class="btn" href="eleves.html">افتح ملفي</a></div></div>':`<div class="bq" style="margin-top:28px"><h2>${q?'ملفك يفتح بعد موافقة الأستاذ':'احفظ مستواك واربح شهادة باسمك'}</h2><p>${q?'نتيجتك محفوظة في حسابك.':'الحساب مجاني. تجد فيه مستواك في كل درس ونصائح تناسبك.'}</p><div class="acts"><a class="btn" href="eleves.html">${q?'حسابي':'سجل مجانا'}</a></div></div>`}
${f.length?`<h2>أخطاؤك وحلها</h2>${f.map(([x,i])=>`<div class="rvq fr"${x.ch.c?.f?` data-f="${x.ch.c.f}"`:''}><p>${tx(x.q)}</p><p><b style="color:var(--ko)">${tx(x.a[T.r[i]])}</b></p><p><b style="color:var(--ok)">${tx(x.a[x.r])}</b></p><p>${tx(x.e)}</p></div>`).join('')}`:''}
<div class="acts" style="margin-top:24px"><button class="btn b2" type="button" data-re>اختبار جديد</button></div>${envoi('اختبار المستوى',T.cl,2*n+'/20')}</div>`;FIGURES(s);remplir(s);
}
s.addEventListener('click',e=>{const z=x=>e.target.closest(x),c=z('[data-cl]'),h=z('[data-c]'),v=z('[data-v]'),g=z('[data-go]');
  if(c){st.cl=c.dataset.cl;save();choix()}
  else if(h){const l=st.ch[st.cl]??=[],k=h.dataset.c,y=scrollY;st.ch[st.cl]=l.includes(k)?l.filter(x=>x!==k):[...l,k];save();choix();scrollTo(0,y)}
  else if(g)debut(g);
  else if(v){T.r[T.i]=+v.dataset.v;$$('[data-v]',s).forEach(b=>b.setAttribute('aria-pressed',b===v));$('[data-nx]',s).disabled=false}
  else if(z('[data-nx]')){if(T.r[T.i]===undefined)return;T.i++;T.i<10?question():bilan();scrollTo(0,0)}
  else if(z('[data-re]')){choix();scrollTo(0,0)}
});
// Anciens quiz faits sur ce téléphone : envoyés une fois au compte actif
const cl=lit('ghaylani-classe');
if(cl&&qui()==='actif'&&!lit('ghaylani-prof')&&!lit('ghaylani-repris')){try{localStorage.setItem('ghaylani-repris','1');for(const c of chaps(cl)){const x=JSON.parse(lit('ghaylani-'+(c.id==='trigo'?'trigo3as':c.id))||'{}').q;if(x>0&&c.id!=='complexes')NOTER('quiz',c.id,2*x,{[c.fr]:[x,10,c.id]})}}catch{}}
window.NIVEAU={chaps,montre:b=>{const c=(b||'').toUpperCase();if(T&&(!c||c===T.cl))return;if(CL.includes(c))st.cl=c;else if(!st.cl&&CL.includes(cl))st.cl=cl;choix()},
t:{'اختبر مستواك':'Teste ton niveau','10 أسئلة من دروسك. بعدها تعرف نقطتك، وعلى ماذا تركز.':'10 questions sur tes chapitres. Ensuite, tu connais ta note et tes priorités.','قسمك':'Ta classe','اختر 3 دروس على الأقل.':'Choisis au moins 3 chapitres.','ابدأ الاختبار':'Commencer le test','تعذر التحميل. تحقق من الإنترنت ثم حاول مرة أخرى.':'Chargement impossible. Vérifie la connexion puis réessaie.','مستواك الآن':'Ton niveau actuel','ممتاز. أنت متمكن من هذه الدروس.':'Excellent. Tu maîtrises ces chapitres.','جيد جدا. بقيت تفاصيل صغيرة.':'Très bien. Il reste quelques détails.','فوق المعدل. ركز على الدروس أدناه.':'Au-dessus de la moyenne. Travaille les chapitres ci-dessous.','هذه نقطة البداية. درس واحد كل يوم يغير النتيجة.':'C\'est un point de départ. Un chapitre par jour change le résultat.','ركز على هذا':'Tes priorités','راجع':'Revoir','حفظت النتيجة في ملفك':'Résultat gardé dans ton profil','ترى هناك مستواك في كل درس، ونصائحك، وشهاداتك.':'Tu y vois ton niveau par chapitre, tes conseils et tes certificats.','افتح ملفي':'Ouvrir mon profil','ملفك يفتح بعد موافقة الأستاذ':'Ton profil s\'ouvre après l\'accord du professeur','احفظ مستواك واربح شهادة باسمك':'Garde ton niveau et gagne un certificat à ton nom','نتيجتك محفوظة في حسابك.':'Ton résultat est gardé dans ton compte.','الحساب مجاني. تجد فيه مستواك في كل درس ونصائح تناسبك.':'Le compte est gratuit : ton niveau par chapitre et des conseils pour toi.','حسابي':'Mon compte','سجل مجانا':'Inscription gratuite','أخطاؤك وحلها':'Tes erreurs corrigées','اختبار جديد':'Nouveau test','اختبر مستواك، وخذ نصائح تناسبك، واربح شهادة باسمك.':'Teste ton niveau, reçois des conseils et gagne un certificat à ton nom.','10 أسئلة من الدروس التي أنهيتها، ثم تعرف على ماذا تركز.':'10 questions sur les chapitres terminés, puis tes priorités.'},
r:[[/^السؤال (\d+) من 10$/,'Question $1 sur 10']]};
})();
