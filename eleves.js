(()=>{
const CL=['1AS','2AS','3AS','4AS','5C','5D','6C','6D','7D'],TR=['','الفصل الأول','الفصل الثاني','الفصل الثالث'],DOM='@aboudalielghaylani-star.github.io';
const $=(s,r=document)=>r.querySelector(s),app=$('#app');
const e=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const lat=s=>s.replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632);
const pts=n=>String(+n).replace('.',',');
const tete=(a,b)=>{$('#titre').textContent=a;$('#sous').textContent=b};
const dire=(el,t,k='')=>{el.className='msg '+k;el.textContent=t};
const RESEAU='تعذر الاتصال. تحقق من الإنترنت ثم حاول مرة أخرى.';
if(!SB_URL||!window.supabase){app.innerHTML='<p class="msg">فضاء الطلاب قيد الإعداد، وسيفتح قريبا.</p>';return}
const sb=supabase.createClient(SB_URL,SB_CLE);
const lire=async q=>{const{data,error}=await q;if(error)throw error;return data};
const NOMS={BAC:'BAC D',BACC:'BAC C',I1AS:'Informatique 1AS',I2AS:'Informatique 2AS',I3AS:'Informatique 3AS'};
const opt=(l,v)=>l.map(x=>`<option value="${x}"${x===v?' selected':''}>${NOMS[x]||x}</option>`).join('');

const marque=v=>{try{v?localStorage.setItem('ghaylani-prof','1'):localStorage.removeItem('ghaylani-prof')}catch{}};
const acces=v=>{try{v?localStorage.setItem('ghaylani-eleve',v):localStorage.removeItem('ghaylani-eleve')}catch{}};
$('#sortir').onclick=async()=>{await Promise.race([ENVOI.vide(sb),new Promise(r=>setTimeout(r,2500))]);ENVOI.efface();marque(false);acces();await sb.auth.signOut({scope:'local'});entree()};

function entree(m=''){
  $('#sortir').hidden=true;tete('فضاء الطلاب','سجل أو ادخل إلى حسابك');
  app.innerHTML=`<form class="box" id="f"><label for="lo">رقم الطالب</label><input id="lo" dir="ltr" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="2as-07" required><label for="co">الرمز السري</label><input id="co" dir="ltr" type="password" autocomplete="current-password" required><button class="btn">دخول</button><p class="msg ko" role="alert">${e(m)}</p><p class="aide" style="margin-top:18px">يعطيك الأستاذ رقمك ورمزك. نسيت الرمز؟ اطلب منه رمزا جديدا.</p><p style="margin-top:22px;border-top:1px solid var(--line);padding-top:18px">طالب جديد؟ <button type="button" class="pb" id="ins">سجل طلبك</button></p></form>`;
  $('#ins').onclick=demande;
  $('#f').onsubmit=async v=>{v.preventDefault();const b=$('#f .btn'),out=$('#f .msg'),l=lat($('#lo').value.trim().toLowerCase()),prof=l.includes('@');
    b.disabled=true;dire(out,'');
    const{error}=await sb.auth.signInWithPassword({email:prof?l:l.replace(/\s/g,'')+DOM,password:prof?$('#co').value:lat($('#co').value).toLowerCase().replace(/[\s-]/g,'')}).catch(error=>({error}));
    b.disabled=false;
    if(!error)return ouvrir();
    dire(out,error.status===429?'محاولات كثيرة. انتظر بضع دقائق ثم حاول مرة أخرى.':error.status>=400&&error.status<500?'الرقم أو الرمز غير صحيح.':RESEAU,'ko');
  };
}

// Nul si la mise à jour 36 de la base n'est pas encore faite
const ecoles=async()=>{try{return(await lire(sb.rpc('ecoles'))||[]).map(x=>x.nom)}catch{return null}};
const monEcole=v=>lire(sb.rpc('mon_ecole',{p_ecole:v}));
let V36=true;const champs=(a,b)=>V36?`${a},ecole`:a;
const joli=c=>c.slice(0,4)+'-'+c.slice(4);
function demande(){
  tete('طلب التسجيل','يراجع الأستاذ كل طلب قبل قبوله');
  app.innerHTML=`<form class="box" id="f"><label for="nm">الاسم الكامل</label><input id="nm" autocomplete="name" maxlength="80" required><label for="cs">القسم</label><select id="cs" required><option value="">اختر قسمك</option>${opt(CL)}</select><div id="ze" hidden><label for="ec">المدرسة (اختياري)</label><input id="ec" list="le" maxlength="60" autocomplete="off" placeholder="اكتب اسم مدرستك"><datalist id="le"></datalist></div><button class="btn">أرسل الطلب</button><p class="msg ko" role="alert"></p><p style="margin-top:18px"><button type="button" class="pb" id="rt">عندي رقم ورمز</button></p></form>`;
  $('#rt').onclick=()=>entree();
  ecoles().then(l=>{if(!l||!$('#ze'))return;$('#ze').hidden=false;$('#le').innerHTML=l.map(x=>`<option value="${e(x)}">`).join('')});
  $('#f').onsubmit=async v=>{v.preventDefault();const b=$('#f .btn'),out=$('#f .msg'),nom=$('#nm').value.trim(),ecole=$('#ze').hidden?'':$('#ec').value.trim();
    if(nom.length<5)return dire(out,'اكتب اسمك الكامل.','ko');
    b.disabled=true;dire(out,'');
    const{data:d,error}=await sb.functions.invoke('eleves',{body:{action:'demander',nom,classe:$('#cs').value}}).catch(error=>({error}));
    if(error){console.error(error);b.disabled=false;return dire(out,error.context?.status===429?'الطلبات كثيرة الآن. حاول بعد ساعة.':RESEAU,'ko')}
    if(ecole){const r=await sb.auth.signInWithPassword({email:d.login+DOM,password:d.code}).catch(error=>({error}));if(!r.error)await monEcole(ecole).catch(console.error)}
    tete('وصل طلبك','بقيت موافقة الأستاذ');$('#sortir').hidden=true;
    app.innerHTML=`<div class="box"><div class="co" style="margin-top:0"><h3 style="margin-top:0">${e(d.nom)}</h3><p>رقمك: <code>${e(d.login)}</code></p><p>رمزك: <code>${joli(d.code)}</code></p></div><p style="margin-block:16px"><b>صوّر هذه الشاشة الآن.</b> لن يظهر الرمز مرة أخرى، وستحتاج إليه للدخول.</p><button class="btn" id="su">حفظت الرقم والرمز</button></div>`;
    $('#su').onclick=async()=>{const{error}=await sb.auth.signInWithPassword({email:d.login+DOM,password:d.code}).catch(error=>({error}));error?entree():ouvrir()};
  };
}

async function ouvrir(){
  try{
    const{data:{session}}=await sb.auth.getSession();if(!session)return entree();
    $('#sortir').hidden=false;const id=session.user.id;
    V36=!(await sb.from('eleves').select('ecole').limit(1)).error;
    if((await lire(sb.from('profs').select('id').eq('id',id))).length)return prof();
    const[moi]=await lire(sb.from('eleves').select(champs('nom,classe,login,etat')).eq('id',id));
    if(!moi){await sb.auth.signOut({scope:'local'});return entree('هذا الحساب غير مسجل في أي قسم. راجع الأستاذ.')}
    await(moi.etat==='actif'?eleve:attente)(moi);
  }catch(x){console.error(x);app.innerHTML=`<p class="msg ko">${RESEAU}</p><div class="acts"><button class="btn" id="re">إعادة المحاولة</button></div>`;$('#re').onclick=ouvrir}
}

const pdfs=async c=>(await lire(sb.storage.from('solutions').list(c,{limit:200,sortBy:{column:'name',order:'asc'}}))).filter(f=>f.id);
const nomf=n=>n.replace(/\.pdf$/i,'').replace(/_/g,' ');
async function ouvrirPdf(b,chemin){
  b.disabled=true;const{data,error}=await sb.storage.from('solutions').createSignedUrl(chemin,300);b.disabled=false;
  if(error)alert(RESEAU);else location.assign(data.signedUrl);
}

// Épreuves sur mesure par classe : page, titre, cadeau, texte, bouton
const SM={'7D':['bac','باك على قدر ما درست','باك 2025','كل السنوات مفتوحة لك.','افتح الباك'],'3AS':['bepc3','ابريفه 3AS على قدر ما درست','الموضوع 2','كل المواضيع مفتوحة لك.','افتح المواضيع'],'4AS':['bepc4','ابريفه على قدر ما درست','ابريفه 2025','كل السنوات مفتوحة لك.','افتح ابريفه']};
SM['6C']=SM['6D']=['route6','الطريق إلى الباك','الفروض القصيرة','4 محطات لكل فصل، وفي آخرها سؤال باك.','افتح الطريق'];
const R6={poly:'Polynômes',matr:'Matrices',suit:'Suites',bary:'Barycentre',prod:'Produit scalaire'},E6={w:'إحماء',a:'تطبيق',f:'فرض',b:'سؤال الباك'};
const epr=r=>{if(r.epreuve==='quiz'&&r.sujet.startsWith('oly-'))return`<bdi>${e(PROFIL.nom(r.sujet))}</bdi>`;if(r.epreuve==='route6'){const[k,x]=r.sujet.split('-');return`${E6[x]||''} <bdi>${e(R6[k]||k)}</bdi>`}return{bac:'باك',bepc4:'ابريفه',bepc3:'ابريفه 3AS، الموضوع',quiz:'أسئلة',niveau:'اختبار المستوى'}[r.epreuve]+` <bdi>${e(r.epreuve==='quiz'?PROFIL.nom(r.sujet):r.epreuve==='niveau'?r.sujet.slice(1).toUpperCase():r.sujet)}</bdi>`};
const boiteEcole=m=>V36&&!m.ecole?`<section class="box"><form id="fe"><label for="ec">من أي مدرسة أنت؟</label><input id="ec" list="le" maxlength="60" autocomplete="off"><datalist id="le"></datalist><button class="btn">احفظ</button><p class="msg" role="status"></p></form></section>`:'';
// Progression 6C-6D retrouvée sur un nouveau téléphone
function rends6(l,cl){
  const K='ghaylani-route6';l=l.filter(r=>r.epreuve==='route6');if(!/^6/.test(cl)&&!l.length)return;
  try{const s=JSON.parse(localStorage.getItem(K)||'{}');s.best??={};s.w??={};s.a??={};if(/^6/.test(cl))s.ch??=[cl];
    for(const r of l){const[k,x]=r.sujet.split('-');if(x==='a')s.a[k]=1;else if(x==='w'){if(!(s.w[k]?.n>=r.meilleure/4))s.w[k]={f:[],...s.w[k],n:r.meilleure/4}}else{const c=r.sujet+(s.ch?.[0]||cl);if(!(s.best[c]>=r.meilleure))s.best[c]=+r.meilleure}}
    localStorage.setItem(K,JSON.stringify(s))}catch{}
}
async function attente(m){
  tete(m.nom,`قسم ${m.classe}، رقم ${m.login}`);const s=m.etat==='suspendu';acces(s?'':'attente');
  app.innerHTML=`<div class="box"><h2>${s?'حسابك متوقف':'طلبك ينتظر الموافقة'}</h2><p>${s?'راجع الأستاذ لإعادة تفعيله.':'بعد أن يوافق الأستاذ، ستجد هنا نتائجك وحلول قسمك.'}</p>${!s&&SM[m.classe]?`<p style="margin-block:14px"><b>هدية لك الآن:</b> فتحنا لك ${SM[m.classe][2]} بالعداد والحل. <a href="index.html#${SM[m.classe][0]}">جربه</a></p>`:''}<div class="acts"><button class="btn" id="re">تحقق الآن</button><a class="pb" href="https://wa.me/22227144303?text=${encodeURIComponent(`السلام عليكم أستاذ، أنا ${m.nom} من قسم ${m.classe}، رقمي ${m.login}. أطلب تفعيل حسابي في الأكاديمية.`)}">راسل الأستاذ</a></div></div>`;
  $('#re').onclick=ouvrir;
}
async function eleve(m){
  acces('actif');try{localStorage.setItem('ghaylani-classe',m.classe)}catch{}
  tete(m.nom,`قسم ${m.classe}، رقم ${m.login}`);
  await ENVOI.vide(sb);
  const[dv,no,fi,en]=await Promise.all([lire(sb.from('devoirs').select('id,titre,trimestre').order('id')),lire(sb.from('notes').select('devoir_id,note,absent')),pdfs(m.classe),V36?lire(sb.from('resultats').select('epreuve,sujet,note,meilleure,essais,themes,fait').order('fait',{ascending:false})):[]]);
  rends6(en,m.classe);
  const N=new Map(no.map(n=>[n.devoir_id,n]));
  const res=[1,2,3].map(t=>{const l=dv.filter(d=>d.trimestre===t&&N.has(d.id));return l.length?`<h3>${TR[t]}</h3><ul class="li">${l.map(d=>{const n=N.get(d.id);return`<li><span class="n"><bdi>${e(d.titre)}</bdi></span>${n.absent?'<b>غائب</b>':`<span class="pt">${pts(n.note)}<i>/20</i></span>`}</li>`}).join('')}</ul>`:''}).join('');
  app.innerHTML=`${V36?PROFIL.html(m,en):''}${SM[m.classe]?(([h,t,,p,a])=>`<section><h2>${t}</h2><p style="margin-block:8px 16px">${p} حل بالعداد، ثم صحح لنفسك واعرف نقطتك.</p><p style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="index.html#${h}">${a}</a>${h==='bepc3'?'<a class="pb" href="index.html#bepc4">ابريفه الرسمية</a>':''}</p></section>`)(SM[m.classe]):''}<section><h2>نقاط الفروض</h2>${res||'<p class="aide">لم تنشر أي نتيجة بعد.</p>'}</section>${en.length?`<section><details class="dt"><summary><span class="n">نقاط تدريبي</span><span>${en.filter(r=>r.note!=null).length}</span></summary><ul class="li">${en.filter(r=>r.note!=null).map(r=>`<li><span class="n">${epr(r)}${r.essais>1?`<small>أفضل نقطة <bdi>${pts(r.meilleure)}/20</bdi>، المحاولات ${r.essais}</small>`:''}</span><span class="pt">${pts(r.note)}<i>/20</i></span></li>`).join('')}</ul></details></section>`:''}${boiteEcole(m)}<section><h2>حلول قسم ${e(m.classe)}</h2>${fi.length?`<ul class="li">${fi.map(f=>`<li><span class="n"><bdi>${e(nomf(f.name))}</bdi></span><button class="btn" data-f="${e(f.name)}">افتح PDF</button></li>`).join('')}</ul>`:'<p class="aide">لا توجد حلول منشورة بعد.</p>'}</section>`;
  app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>ouvrirPdf(b,m.classe+'/'+b.dataset.f));
  if(V36)PROFIL.brancher(m,en);
  const fe=$('#fe');if(fe){ecoles().then(l=>$('#le')&&($('#le').innerHTML=(l||[]).map(x=>`<option value="${e(x)}">`).join('')));fe.onsubmit=async v=>{v.preventDefault();const o=$('.msg',fe),t=$('#ec').value.trim();if(t.length<2)return dire(o,'اكتب اسم المدرسة.','ko');$('.btn',fe).disabled=true;try{await monEcole(t);fe.innerHTML='<p class="msg ok">حفظ اسم مدرستك.</p>'}catch(x){console.error(x);$('.btn',fe).disabled=false;dire(o,RESEAU,'ko')}}}
}

// ---------- Professeur ----------
const CC=['7C','BEPC','BAC','BACC','LMN','EXC','I1AS','I2AS','I3AS'],GE={o:'Cours, دروس',s:'Séries, سلاسل',d:'Devoirs, فروض',c:'Compositions, امتحانات',l:'Livres, كتب'};
let classe='2AS',onglet='eleves';
{const m=location.hash.match(/^#pub-(\w+)$/),s=m?.[1].toUpperCase();if(CL.includes(s)||CC.includes(s)){classe=s;onglet='pub'}}
async function prof(){
  marque(true);tete('لوحة الأستاذ','الطلاب والنتائج والحلول والدروس');const choix=()=>{if(onglet!=='pub'&&CC.includes(classe))classe='2AS';$('#cl').innerHTML=opt(onglet==='pub'?[...CL,...CC]:CL,classe)};
  app.innerHTML=`<div class="np"><label for="cl">القسم</label><select id="cl" dir="ltr"></select><div class="on">${[['eleves','الطلاب'],['notes','النتائج'],['ent','التدريب'],['sol','الحلول'],['pub','الدروس']].map(([k,t])=>`<button type="button" data-o="${k}" aria-pressed="${k===onglet}">${t}</button>`).join('')}</div></div><div id="pan"></div>`;
  choix();$('#cl').onchange=v=>{classe=v.target.value;pan()};
  app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{onglet=b.dataset.o;app.querySelectorAll('[data-o]').forEach(x=>x.setAttribute('aria-pressed',x===b));choix();pan()});
  await pan();
}
async function pan(){
  const p=$('#pan'),cle=classe+onglet;p.innerHTML='<p class="aide">جارٍ التحميل…</p>';
  try{const n=document.createElement('div');await({eleves:pEleves,notes:pNotes,ent:pEnt,sol:pSol,pub:pPub})[onglet](n);if(cle===classe+onglet){p.replaceChildren(n);if(onglet==='sol'||onglet==='pub')espace(n)}}
  catch(x){console.error(x);p.innerHTML=`<p class="msg ko">${RESEAU}</p>`}
}
// Place utilisée : somme des fichiers des deux dossiers, comparée aux 1 Go gratuits
const mo=o=>o<1048576?Math.ceil(o/1024)+' KB':(o/1048576).toFixed(o<10485760?1:0).replace('.',',')+' MB';
const poids=async(b,ds)=>(await Promise.all(ds.map(d=>lire(sb.storage.from(b).list(d,{limit:1000}))))).flat().filter(f=>f.id).reduce((s,f)=>({n:s.n+1,o:s.o+(f.metadata?.size||0)}),{n:0,o:0});
async function espace(n){
  const s=document.createElement('section');n.append(s);
  try{
    const[a,b,g]=await Promise.all([poids('solutions',CL),poids('cours',[...CL,...CC].map(x=>x.toLowerCase())),fetch('https://api.github.com/repos/aboudalielghaylani-star/GhaylanyAcademy').then(r=>r.ok?r.json():null).catch(()=>null)]);
    const G=1073741824,ligne=(nom,o,det)=>{const p=o/G*100;return`<div class="esp"><p><b>${nom}</b><span><bdi dir="ltr">${mo(o)}</bdi> من <bdi dir="ltr">1 GB</bdi></span></p><div class="jg${p>80?' plein':''}"><i style="width:${Math.min(100,Math.max(1,p))}%"></i></div><small>المتبقي <bdi dir="ltr">${mo(Math.max(0,G-o))}</bdi>${det}</small>${p>80?'<small class="al">اقتربت من الحد. احذف ملفات قديمة، أو ارفع الملفات الكبيرة في المكان الآخر.</small>':''}</div>`};
    s.innerHTML=`<h2>المساحة المستعملة</h2>${ligne('ملفات اللوحة',a.o+b.o,`، الحلول ${a.n}، الدروس ${b.n}`)}${g?.size?ligne('ملفات GitHub',g.size*1024,'، رقم تقريبي'):''}<h2 style="margin-top:34px">توقيع الأكاديمية</h2><p class="aide">يوضع تلقائيا على كل صفحة من أي ملف ترفعه من هنا. الملفات التي رفعتها من قبل توقعها بهذا الزر.</p><div class="acts"><button class="btn" data-si>وقّع الملفات القديمة</button></div><p class="msg" role="status"></p>`;$('[data-si]',s).onclick=v=>signerTout(v.target,$('.msg',s));
  }catch(x){console.error(x);s.remove()}
}
const listeEleves=()=>lire(sb.from('eleves').select(champs('id,nom,login,etat')).eq('classe',classe).neq('etat','attente').order('login'));
const appel=async corps=>{const{data,error}=await sb.functions.invoke('eleves',{body:corps});if(error)throw error;return data};
function codes(z,r,cl){
  z.innerHTML=(r.faits.length?`<div class="co"><h3 style="margin-top:0">أرقام الدخول ورموزه</h3><p class="aide np">احفظها الآن. الرموز لا تظهر مرة أخرى، لكن يمكنك تغيير رمز أي طالب.</p><ul class="li">${r.faits.map(f=>`<li><span class="n">${e(f.nom)}</span><span>الرقم <code>${e(f.login)}</code></span><span>الرمز <code>${joli(f.code)}</code></span></li>`).join('')}</ul><div class="acts np"><button class="btn" data-c>نسخ القائمة</button><button class="pb" data-i>طباعة</button></div></div>`:'')+(r.rates.length?`<p class="msg ko">لم يضف: ${r.rates.map(e).join('، ')}. حاول مرة أخرى مع هذه الأسماء فقط.</p>`:'');
  if(!r.faits.length)return;
  $('[data-c]',z).onclick=async v=>{const t=`قسم ${cl}\n${location.origin+location.pathname}\n\n`+r.faits.map(f=>`${f.nom}\nالرقم: ${f.login}\nالرمز: ${joli(f.code)}`).join('\n\n');try{await navigator.clipboard.writeText(t);v.target.textContent='تم النسخ'}catch{v.target.textContent='تعذر النسخ، استعمل الطباعة'}};
  $('[data-i]',z).onclick=()=>print();z.scrollIntoView({block:'nearest'});
}
// Filtre par école, affiché dès qu'il y en a une
const filtre=l=>{const c={};l.forEach(x=>x.ecole&&(c[x.ecole]=(c[x.ecole]||0)+1));const k=Object.keys(c).sort((a,b)=>c[b]-c[a]);return k.length?`<div class="np"><label for="fi-ec">المدرسة</label><select id="fi-ec"><option value="*">كل المدارس</option>${k.map(x=>`<option value="${e(x)}">${e(x)} (${c[x]})</option>`).join('')}<option value="">بدون مدرسة (${l.filter(x=>!x.ecole).length})</option></select></div>`:''};
const filtrer=n=>{const f=$('#fi-ec',n);if(f)f.onchange=()=>n.querySelectorAll('[data-ec]').forEach(x=>x.hidden=f.value!=='*'&&x.dataset.ec!==f.value)};
async function pEnt(n){
  if(!V36){n.innerHTML='<p class="aide">تظهر نقاط التدريب هنا بعد تحديث قاعدة البيانات.</p>';return}
  const el=await listeEleves(),l=el.length?await lire(sb.from('resultats').select('*').in('eleve_id',el.map(x=>x.id)).order('fait',{ascending:false})):[],T={};
  l.forEach(r=>Object.entries(r.themes||{}).forEach(([k,v])=>{if(Array.isArray(v)&&v[1]>0){const t=T[k]??=[0,0,new Set()];t[0]+=+v[0]||0;t[1]+=+v[1]||0;t[2].add(r.eleve_id)}}));
  const f=Object.entries(T).map(([k,[a,b,s]])=>[k,a/b,s.size]).filter(x=>x[1]<.7).sort((a,b)=>a[1]-b[1]).slice(0,5),de=id=>l.filter(r=>r.eleve_id===id&&r.note!=null),act=el.filter(x=>de(x.id).length),ce=x=>PROFIL.certificats(l.filter(r=>r.eleve_id===x.id),x.classe||classe).filter(c=>c.obtenu).at(-1)?.t;
  const jour=d=>new Date(d).toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'});
  n.innerHTML=l.length?`<section><h2>دروس تحتاج إلى شرح أكثر</h2>${f.length?`<ul class="li">${f.map(([k,v,c])=>`<li><span class="n"><bdi>${e(k)}</bdi><small>عدد الطلاب ${c}</small></span><span class="pt">${Math.round(v*100)}<i>%</i></span></li>`).join('')}</ul><p class="aide">النسبة هي ما حصل عليه الطلاب من نقاط هذا الدرس.</p>`:'<p class="aide">لا يوجد درس ضعيف الآن.</p>'}</section><section><h2>نقاط الطلاب (${act.length} من ${el.length})</h2><p class="aide">يصحح الطالب لنفسه، فالنقطة للمتابعة وليست نقطة فرض.</p>${filtre(act)}${act.map(x=>{const r=de(x.id);return`<details class="dt" data-ec="${e(x.ecole||'')}"><summary><span class="n">${e(x.nom)}${ce(x)||x.ecole?`<small>${[ce(x),e(x.ecole||'')].filter(Boolean).join('، ')}</small>`:''}</span><span>${r.length}</span></summary><ul class="li">${r.map(y=>`<li><span class="n">${epr(y)}<small><bdi>${jour(y.fait)}</bdi>${y.essais>1?`، أفضل نقطة <bdi>${pts(y.meilleure)}/20</bdi>، المحاولات ${y.essais}`:''}</small></span><span class="pt">${pts(y.note)}<i>/20</i></span></li>`).join('')}</ul></details>`}).join('')}</section>`:'<p class="aide">لا توجد نقاط تدريب في هذا القسم بعد. تظهر هنا عندما ينهي طالب مسجل موضوعا.</p>';
  filtrer(n);
}
// Copie de sauvegarde : tous les élèves et toutes les notes dans un classeur Excel
const SV='ghaylani-sauve',dernier=()=>{let d;try{d=+localStorage.getItem(SV)}catch{}if(!d)return'لم تنزل أي نسخة على هذا الجهاز بعد.';const j=Math.floor((Date.now()-d)/864e5);return`آخر نسخة على هذا الجهاز: ${j<1?'اليوم':j===1?'أمس':j===2?'منذ يومين':j<11?`منذ ${j} أيام`:`منذ ${j} يوما`}.${j>=14?' حان وقت نسخة جديدة.':''}`};
const boiteSauve=()=>`<section class="np"><h2>نسخة احتياطية</h2><p class="aide">ملف Excel فيه طلاب كل الأقسام ونقاطهم. احفظه في Google Drive، ولا ترسله إلى أحد لأن فيه أسماء الطلاب.</p><div class="acts"><button class="btn" id="sv">نزل النسخة</button></div><p class="msg" id="svm" role="status">${dernier()}</p></section>`;
// Supabase rend 1000 lignes au plus par requête
const tout=async(t,c,...o)=>{const r=[];for(let i=0;;i+=1000){let q=sb.from(t).select(c);o.forEach(k=>q=q.order(k));const l=await lire(q.range(i,i+999));r.push(...l);if(l.length<1000)return r}};
const nu=h=>h.replace(/<[^>]*>/g,'').replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(n));
async function sauver(b,m){
  b.disabled=true;dire(m,'جارٍ تجهيز الملف…');
  try{
    const[E,D,N,R]=await Promise.all([tout('eleves',champs('id,nom,login,classe,etat,cree'),'id'),tout('devoirs','id,classe,titre,trimestre,publie','id'),tout('notes','devoir_id,eleve_id,note,absent','devoir_id','eleve_id'),V36?tout('resultats','eleve_id,epreuve,sujet,note,meilleure,essais,themes,fait','eleve_id','epreuve','sujet'):[]]);
    const el=new Map(E.map(x=>[x.id,x])),dv=new Map(D.map(x=>[x.id,x])),nb=v=>v==null?'':+v,nR={},tri=(x,y)=>CL.indexOf(x[0])-CL.indexOf(y[0])||String(x[1]).localeCompare(y[1],undefined,{numeric:true});R.forEach(r=>nR[r.eleve_id]=(nR[r.eleve_id]||0)+1);
    const f=CLASSEUR([
      {nom:'الطلاب',tetes:['القسم','الرقم','الاسم','المدرسة','الحالة','تاريخ التسجيل','عدد التدريبات'],larg:[9,12,30,28,16,16,15],lignes:E.map(x=>[x.classe,x.login,x.nom,x.ecole||'',{actif:'مقبول',attente:'ينتظر الموافقة',suspendu:'متوقف'}[x.etat]||x.etat,new Date(x.cree),nR[x.id]||0]).sort(tri)},
      {nom:'نقاط الفروض',tetes:['القسم','الرقم','الاسم','الفصل الدراسي','الفرض','النقطة','غائب','منشور'],larg:[9,12,30,15,32,10,9,10],lignes:N.filter(x=>el.has(x.eleve_id)&&dv.has(x.devoir_id)).map(x=>{const a=el.get(x.eleve_id),d=dv.get(x.devoir_id);return[a.classe,a.login,a.nom,d.trimestre,d.titre,nb(x.note),x.absent?'نعم':'',d.publie?'نعم':'لا']}).sort(tri)},
      {nom:'نقاط التدريب',tetes:['القسم','الرقم','الاسم','الاختبار','آخر نقطة','أفضل نقطة','المحاولات','آخر مرة'],larg:[9,12,30,44,12,12,12,14],lignes:R.filter(r=>el.has(r.eleve_id)).map(r=>{const a=el.get(r.eleve_id);return[a.classe,a.login,a.nom,nu(epr(r)),nb(r.note),nb(r.meilleure),r.essais,new Date(r.fait)]}).sort(tri)},
      {nom:'للاسترجاع',tetes:['login','epreuve','sujet','note','meilleure','essais','fait','themes'],larg:[12,12,16,9,11,9,27,60],lignes:R.filter(r=>el.has(r.eleve_id)).map(r=>[el.get(r.eleve_id).login,r.epreuve,r.sujet,nb(r.note),nb(r.meilleure),r.essais,String(r.fait),JSON.stringify(r.themes)])}]);
    const a=document.createElement('a'),d=new Date;a.href=URL.createObjectURL(f);a.download=`Ghaylani-sauvegarde-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.xlsx`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);
    try{localStorage.setItem(SV,Date.now())}catch{}
    dire(m,`نزل الملف. الطلاب: ${E.length}، نقاط الفروض: ${N.length}، نتائج التدريب: ${R.length}.`,'ok');
  }catch(x){console.error(x);dire(m,RESEAU,'ko')}
  b.disabled=false;
}
async function pEleves(n){
  const[l,at]=await Promise.all([listeEleves(),lire(sb.from('eleves').select(champs('id,nom,login,classe')).eq('etat','attente').order('cree'))]),cl=classe;
  n.innerHTML=`${at.length?`<section class="np"><h2>طلبات تنتظر موافقتك (${at.length})</h2><ul class="li">${at.map(x=>`<li data-id="${x.id}"><span class="n">${e(x.nom)}<small>قسم ${x.classe}، <bdi>${e(x.login)}</bdi>${x.ecole?`، ${e(x.ecole)}`:''}</small></span><button class="btn" data-e="actif">قبول</button><button class="pb r" data-a="supprimer">رفض</button></li>`).join('')}</ul></section>`:''}<section class="np"><h2>إضافة طلاب إلى ${cl}</h2><label for="no">الأسماء، اسم في كل سطر</label><textarea id="no"></textarea><button class="btn" id="aj">أنشئ الحسابات</button><p class="msg" role="status"></p></section><div id="cods"></div><section><h2 class="np">طلاب ${cl} (${l.length})</h2>${filtre(l)}<ul class="li np">${l.map(x=>`<li data-id="${x.id}" data-ec="${e(x.ecole||'')}"><span class="n">${e(x.nom)}<small><bdi>${e(x.login)}</bdi>${x.etat==='suspendu'?'، متوقف':''}${x.ecole?`، ${e(x.ecole)}`:''}</small></span>${V36?'<button class="pb" data-m>المدرسة</button>':''}<button class="pb" data-e="${x.etat==='actif'?'suspendu':'actif'}">${x.etat==='actif'?'إيقاف':'تفعيل'}</button><button class="pb" data-a="code">رمز جديد</button><button class="pb r" data-a="supprimer">حذف</button></li>`).join('')||'<li class="aide">لا يوجد طلاب بعد.</li>'}</ul></section>${boiteSauve()}`;$('#sv',n).onclick=v=>sauver(v.target,$('#svm',n));
  const m=$('.msg',n),z=$('#cods',n),rafraichir=async r=>{if(classe!==cl||onglet!=='eleves')return;await pan();if(r)codes($('#cods'),r,cl)};
  $('#aj',n).onclick=async v=>{const noms=$('#no',n).value.split('\n').map(s=>s.trim()).filter(s=>s.length>1);
    if(!noms.length)return dire(m,'اكتب اسما واحدا على الأقل.','ko');if(noms.length>60)return dire(m,'الحد 60 اسما في كل مرة.','ko');
    v.target.disabled=true;dire(m,'جارٍ إنشاء الحسابات…');
    try{await rafraichir(await appel({action:'creer',classe:cl,noms}))}catch(x){console.error(x);v.target.disabled=false;dire(m,'لم تنشأ الحسابات. تحقق من الإنترنت، ثم راجع القائمة قبل إعادة المحاولة.','ko')}};
  n.querySelectorAll('[data-a]').forEach(b=>b.onclick=async()=>{const li=b.closest('li'),x=[...at,...l].find(y=>y.id===li.dataset.id),sup=b.dataset.a==='supprimer';
    if(!confirm(sup?`حذف حساب ${x.nom} وكل نتائجه نهائيا؟`:`إنشاء رمز جديد لـ ${x.nom}؟ سيتوقف رمزه القديم.`))return;
    b.disabled=true;try{const r=await appel({action:b.dataset.a,id:x.id});await rafraichir(sup?null:r)}catch(y){console.error(y);b.disabled=false;alert(RESEAU)}});
  filtrer(n);n.querySelectorAll('[data-m]').forEach(b=>b.onclick=async()=>{const x=l.find(y=>y.id===b.closest('li').dataset.id),v=prompt(`مدرسة ${x.nom}`,x.ecole||'');if(v===null)return;const t=v.replace(/\s+/g,' ').trim().slice(0,60);if(t.length===1)return;b.disabled=true;try{await lire(sb.from('eleves').update({ecole:t||null}).eq('id',x.id));await pan()}catch(y){console.error(y);b.disabled=false;alert(RESEAU)}});
  n.querySelectorAll('[data-e]').forEach(b=>b.onclick=async()=>{const x=[...at,...l].find(y=>y.id===b.closest('li').dataset.id);
    if(b.dataset.e==='suspendu'&&!confirm(`إيقاف حساب ${x.nom}؟ لن يرى شيئا حتى تفعله، وتبقى نقاطه محفوظة.`))return;
    b.disabled=true;try{await lire(sb.from('eleves').update({etat:b.dataset.e}).eq('id',x.id));await pan()}catch(y){console.error(y);b.disabled=false;alert(RESEAU)}});
}
async function pNotes(n){
  const[dv,el]=await Promise.all([lire(sb.from('devoirs').select('*').eq('classe',classe).order('trimestre').order('id')),listeEleves()]),cl=classe;
  n.innerHTML=`<section><h2>فرض جديد لقسم ${cl}</h2><div class="g2"><div><label for="ti">العنوان</label><input id="ti" dir="ltr" maxlength="80" placeholder="Devoir 1"></div><div><label for="tr">الفصل الدراسي</label><select id="tr">${[1,2,3].map(t=>`<option value="${t}">${TR[t]}</option>`).join('')}</select></div></div><button class="btn" id="dn">أضف الفرض</button><p class="msg" role="status"></p></section><section><h2>الفروض</h2><ul class="li">${dv.map(d=>`<li data-id="${d.id}"><span class="n"><bdi>${e(d.titre)}</bdi><small>${TR[d.trimestre]}، ${d.publie?'منشور للطلاب':'غير منشور'}</small></span><button class="pb" data-a="s">أدخل النقاط</button><button class="pb" data-a="p">${d.publie?'إخفاء':'نشر'}</button><button class="pb r" data-a="x">حذف</button></li>`).join('')||'<li class="aide">لا توجد فروض بعد.</li>'}</ul></section><section id="sa"></section>`;
  const m=$('.msg',n);
  $('#dn',n).onclick=async()=>{const titre=$('#ti',n).value.trim();if(titre.length<2)return dire(m,'اكتب عنوان الفرض.','ko');
    try{await lire(sb.from('devoirs').insert({classe:cl,titre,trimestre:+$('#tr',n).value}));pan()}catch(x){console.error(x);dire(m,RESEAU,'ko')}};
  n.querySelectorAll('[data-a]').forEach(b=>b.onclick=async()=>{const d=dv.find(y=>y.id==b.closest('li').dataset.id);
    try{
      if(b.dataset.a==='s')return await saisie(d,el);
      if(b.dataset.a==='x'){if(!confirm(`حذف «${d.titre}» وكل نقاطه نهائيا؟`))return;await lire(sb.from('devoirs').delete().eq('id',d.id))}
      else{if(!d.publie&&!confirm(`نشر نتائج «${d.titre}»؟ سيرى كل طالب نقطته فقط.`))return;await lire(sb.from('devoirs').update({publie:!d.publie}).eq('id',d.id))}
      pan()}catch(x){console.error(x);alert(RESEAU)}});
}
async function saisie(d,el){
  const s=$('#sa'),no=new Map((await lire(sb.from('notes').select('eleve_id,note,absent').eq('devoir_id',d.id))).map(x=>[x.eleve_id,x]));
  s.innerHTML=`<h2>نقاط <bdi>${e(d.titre)}</bdi></h2>${el.length?`<p class="aide">النقطة على 20. اترك الخانة فارغة لمن لم تصحح ورقته بعد.</p><ul class="li">${el.map(x=>{const v=no.get(x.id);return`<li data-id="${x.id}"><span class="n">${e(x.nom)}</span><input class="nt" inputmode="decimal" aria-label="نقطة ${e(x.nom)}" value="${v&&!v.absent?pts(v.note):''}"${v?.absent?' disabled':''}><label class="ab"><input type="checkbox"${v?.absent?' checked':''}>غائب</label></li>`}).join('')}</ul><div class="acts"><button class="btn">احفظ النقاط</button></div><p class="msg" role="status"></p>`:'<p class="aide">أضف طلاب القسم أولا.</p>'}`;
  s.scrollIntoView({behavior:'smooth'});if(!el.length)return;
  s.querySelectorAll('[type=checkbox]').forEach(c=>c.onchange=()=>{const i=$('.nt',c.closest('li'));i.disabled=c.checked;if(c.checked)i.value=''});
  $('.btn',s).onclick=async v=>{const m=$('.msg',s),mettre=[],oter=[];
    for(const li of s.querySelectorAll('li')){const id=li.dataset.id,i=$('.nt',li),t=lat(i.value).trim().replace(/[,٫]/,'.'),absent=$('[type=checkbox]',li).checked;
      if(!absent&&t===''){if(no.has(id))oter.push(id);continue}
      if(!absent&&!(/^\d{1,2}(\.\d{1,2})?$/.test(t)&&+t<=20)){i.focus();return dire(m,`نقطة غير صحيحة: ${el.find(x=>x.id===id).nom}. اكتب عددا من 0 إلى 20.`,'ko')}
      mettre.push({devoir_id:d.id,eleve_id:id,note:absent?null:+t,absent})}
    v.target.disabled=true;
    try{if(mettre.length)await lire(sb.from('notes').upsert(mettre));if(oter.length)await lire(sb.from('notes').delete().eq('devoir_id',d.id).in('eleve_id',oter));
      no.clear();mettre.forEach(x=>no.set(x.eleve_id,x));dire(m,d.publie?'حفظت النقاط، وهي ظاهرة للطلاب.':'حفظت النقاط. لن يراها الطلاب حتى تضغط «نشر».','ok')}
    catch(x){console.error(x);dire(m,'لم تحفظ النقاط. '+RESEAU,'ko')}
    v.target.disabled=false};
}
const signe=async f=>{try{const o=await signerPDF(await f.arrayBuffer());return o?new Blob([o],{type:'application/pdf'}):f}catch(x){if(/encrypt/i.test(x?.message))throw Error('protege');throw x}};
const refus=(x,t)=>x?.message==='protege'?'الملف محمي، فلا يمكن وضع التوقيع عليه. أزل الحماية ثم أعد رفعه.':t;
// Signe les fichiers déposés avant la mise en place de la signature
async function signerTout(b,m){
  b.disabled=true;let n=0,deja=0;const rate=[];
  try{for(const[bac,ds]of[['solutions',CL],['cours',[...CL,...CC].map(x=>x.toLowerCase())]])for(const d of ds)for(const f of(await lire(sb.storage.from(bac).list(d,{limit:1000}))).filter(f=>f.id&&/\.pdf$/i.test(f.name))){
    dire(m,`جارٍ توقيع ${nomf(f.name)}…`);const ch=`${d}/${f.name}`;
    try{const s=await lire(sb.storage.from(bac).download(ch)),o=await signe(s);if(o===s)deja++;else{await lire(sb.storage.from(bac).upload(ch,o,{contentType:'application/pdf',upsert:true}));n++}}catch(x){console.error(x);rate.push(nomf(f.name))}}
    dire(m,`وُقّع ${n}، وكان موقعا من قبل ${deja}.${rate.length?' لم يوقع: '+rate.join('، ')+'.':''}`,rate.length?'ko':'ok')
  }catch(x){console.error(x);dire(m,RESEAU,'ko')}
  b.disabled=false}
const slug=s=>s.replace(/\.pdf$/i,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60)||'fichier';
async function pPub(n){
  const cl=classe,l=await lire(sb.from('fichiers').select('id,genre,titre,chemin').eq('section',cl).order('id',{ascending:false}));
  n.innerHTML=`<section><h2>إضافة ملف عام إلى ${NOMS[cl]||cl}</h2><p class="aide" style="margin-bottom:16px">يظهر في الموقع لكل الزوار دون تسجيل.</p><label for="fi">ملف PDF</label><input id="fi" type="file" accept="application/pdf"><div class="g2"><div><label for="ti">العنوان الذي يظهر</label><input id="ti" dir="auto" maxlength="120"></div><div><label for="ge">النوع</label><select id="ge">${Object.entries(GE).map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</select></div></div><button class="btn" id="ev">انشر الملف</button><p class="msg" role="status"></p></section><section><h2>ملفات ${cl} المضافة من هنا (${l.length})</h2><ul class="li">${l.map(f=>`<li data-id="${f.id}"><span class="n"><bdi>${e(f.titre)}</bdi><small>${GE[f.genre]}</small></span><a class="pb" target="_blank" rel="noopener" href="${e(sb.storage.from('cours').getPublicUrl(f.chemin).data.publicUrl)}">افتح</a><button class="pb r" data-a="x">حذف</button></li>`).join('')||'<li class="aide">لم تضف ملفات من هنا بعد. الملفات المرفوعة في GitHub تبقى في الموقع ولا تظهر في هذه القائمة.</li>'}</ul></section>`;
  const m=$('.msg',n),fi=$('#fi',n),ti=$('#ti',n);
  fi.onchange=()=>{const f=fi.files[0];if(f&&!ti.value)ti.value=f.name.replace(/\.pdf$/i,'').replace(/_/g,' ').slice(0,120)};
  $('#ev',n).onclick=async v=>{const f=fi.files[0],titre=ti.value.trim();
    if(!f)return dire(m,'اختر ملفا أولا.','ko');if(!/\.pdf$/i.test(f.name))return dire(m,'الملف يجب أن يكون PDF.','ko');if(f.size>50*1048576)return dire(m,'الملف أكبر من 50 ميغا.','ko');if(titre.length<2)return dire(m,'اكتب عنوان الملف.','ko');
    if(/blanc|بلان|تجريبي/i.test(titre+f.name)&&!confirm('يبدو أن هذا باك أو امتحان تجريبي. سيراه كل الناس فورا. هل طرح على الطلاب فعلا؟'))return;
    v.target.disabled=true;dire(m,'جارٍ توقيع الملف ورفعه…');const chemin=`${cl.toLowerCase()}/${Date.now()}-${slug(f.name)}.pdf`;
    try{await lire(sb.storage.from('cours').upload(chemin,await signe(f),{contentType:'application/pdf'}));
      try{await lire(sb.from('fichiers').insert({section:cl,genre:$('#ge',n).value,titre,chemin}))}catch(x){await sb.storage.from('cours').remove([chemin]);throw x}
      if(classe===cl&&onglet==='pub'){await pan();dire($('.msg'),'نشر الملف، وهو ظاهر الآن في الموقع.','ok')}
    }catch(x){console.error(x);v.target.disabled=false;dire(m,refus(x,'لم ينشر الملف. '+RESEAU),'ko')}};
  n.querySelectorAll('[data-a=x]').forEach(b=>b.onclick=async()=>{const f=l.find(y=>y.id==b.closest('li').dataset.id);
    if(!confirm(`حذف «${f.titre}» من الموقع نهائيا؟`))return;b.disabled=true;
    try{await lire(sb.storage.from('cours').remove([f.chemin]));await lire(sb.from('fichiers').delete().eq('id',f.id));pan()}catch(x){console.error(x);b.disabled=false;alert(RESEAU)}});
}
// Lit les PDF d'un ZIP rangé par classe (7D/nom.pdf)
async function lireZip(f){
  const b=await f.arrayBuffer(),v=new DataView(b),u=new Uint8Array(b),L=[];let p=b.byteLength-22;
  while(p>=0&&v.getUint32(p,true)!==0x06054b50)p--;if(p<0)throw Error('zip');
  let q=v.getUint32(p+16,true);
  for(let k=v.getUint16(p+10,true);k--;){
    const m=v.getUint16(q+10,true),t=v.getUint32(q+20,true),n=v.getUint16(q+28,true),o=v.getUint32(q+42,true),ch=new TextDecoder().decode(u.subarray(q+46,q+46+n)).split('/'),nom=ch.pop(),cl=(ch.pop()||'').toUpperCase();
    q+=46+n+v.getUint16(q+30,true)+v.getUint16(q+32,true);
    if(!CL.includes(cl)||!/\.pdf$/i.test(nom)||nom[0]==='.')continue;
    const d=o+30+v.getUint16(o+26,true)+v.getUint16(o+28,true);let c=new Blob([u.subarray(d,d+t)]);
    if(m)c=await new Response(c.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob();
    L.push({cl,nom,c})}
  return L;
}
const nomSol=n=>n.replace(/\.pdf$/i,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9 ()-]+/g,'_').replace(/^[_ ]+|[_ ]+$/g,'')||'Solutions '+Date.now();
async function rangerZip(b,f,m){
  if(!f)return dire(m,'اختر ملف ZIP أولا.','ko');
  let L;b.disabled=true;try{L=await lireZip(f)}catch(x){console.error(x);b.disabled=false;return dire(m,'لم أستطع قراءة هذا الملف. اختر ملف ZIP كما أرسل إليك.','ko')}
  if(!L.length){b.disabled=false;return dire(m,'لا توجد حلول في هذا الملف. يجب أن يكون كل حل داخل مجلد باسم قسمه، مثل 5C.','ko')}
  const par=CL.filter(c=>L.some(x=>x.cl===c)).map(c=>`${c}: ${L.filter(x=>x.cl===c).length}`).join('، '),rate=[];
  if(!confirm(`رفع ${L.length} من ملفات الحلول؟ سيراها طلاب كل قسم فورا.\n${par}`)){b.disabled=false;return}
  for(const[i,x]of L.entries()){dire(m,`${i+1} من ${L.length}: ${nomf(x.nom)}، قسم ${x.cl}…`);
    try{await lire(sb.storage.from('solutions').upload(`${x.cl}/${nomSol(x.nom)}.pdf`,await signe(x.c),{contentType:'application/pdf',upsert:true}))}catch(y){console.error(y);rate.push(`${x.cl} ${nomf(x.nom)}`)}}
  const t=`رفع ${L.length-rate.length} من ${L.length} (${par}).${rate.length?' لم يرفع: '+rate.join('، ')+'. اختر الملف نفسه وأعد المحاولة.':''}`;
  if(onglet==='sol'){await pan();const z=$('#mz');if(z)return dire(z,t,rate.length?'ko':'ok')}
  b.disabled=false;dire(m,t,rate.length?'ko':'ok');
}
async function pSol(n){
  const l=await pdfs(classe),cl=classe;
  n.innerHTML=`<section><h2>إضافة حل لقسم ${cl}</h2><label for="fi">ملف PDF</label><input id="fi" type="file" accept="application/pdf" multiple><button class="btn" id="ev">ارفع الملف</button><p class="msg" role="status"></p></section><section><h2>رفع حلول كل الأقسام دفعة واحدة</h2><p class="aide" style="margin-bottom:16px">اختر ملف ZIP واحدا، فيذهب كل حل إلى قسمه. الملف الذي له الاسم نفسه يستبدل ولا يتكرر.</p><label for="zi">ملف ZIP</label><input id="zi" type="file" accept=".zip,application/zip,application/x-zip-compressed"><button class="btn" id="ez">ارفع الحلول</button><p class="msg" id="mz" role="status"></p></section><section><h2>حلول ${cl} (${l.length})</h2><ul class="li">${l.map(f=>`<li data-f="${e(f.name)}"><span class="n"><bdi>${e(nomf(f.name))}</bdi></span><button class="pb" data-a="v">افتح</button><button class="pb r" data-a="x">حذف</button></li>`).join('')||'<li class="aide">لا توجد حلول بعد.</li>'}</ul></section>`;
  $('#ez',n).onclick=v=>rangerZip(v.target,$('#zi',n).files[0],$('#mz',n));
  const m=$('.msg',n);
  $('#ev',n).onclick=async v=>{const F=[...$('#fi',n).files];if(!F.length)return dire(m,'اختر ملفا أولا.','ko');v.target.disabled=true;
    try{for(const f of F){dire(m,`جارٍ توقيع ${f.name} ورفعه…`);
        const nom=nomSol(f.name);
        await lire(sb.storage.from('solutions').upload(`${cl}/${nom}.pdf`,await signe(f),{contentType:'application/pdf',upsert:true}))}
      pan()}catch(x){console.error(x);v.target.disabled=false;dire(m,refus(x,'لم يرفع الملف. يجب أن يكون PDF وأقل من 50 ميغا.'),'ko')}};
  n.querySelectorAll('[data-a]').forEach(b=>b.onclick=async()=>{const f=b.closest('li').dataset.f;
    if(b.dataset.a==='v')return ouvrirPdf(b,cl+'/'+f);
    if(!confirm(`حذف «${nomf(f)}» نهائيا؟`))return;
    try{await lire(sb.storage.from('solutions').remove([cl+'/'+f]));pan()}catch(x){console.error(x);alert(RESEAU)}});
}
ouvrir();
})();
