{
// Fichiers PDF gratuits en plus des cahiers : k = classes, t = titre, p = pages, f = fichier, y = type (s série, d devoir, c composition)
const DOS='', VID='';
const PDFS=[
{k:'3as 4as',t:'153 تمرين مراجعة مع الحلول، 3AS و4AS',p:37,f:'revision-3as-4as.pdf'},
...Array.from({length:7},(_,i)=>[{k:'3as',t:`الامتحان المقترح ${i+1}، 3AS`,p:1,f:`sujet-3as-${i+1}.pdf`,y:'c'}]).flat(),
{k:'7d',t:'سلسلة المتتاليات، 5 تمارين، 7D',p:2,f:'serie-7d-suites.pdf'},
{k:'7d',t:'سلسلة الدوال والمستقيمات المقاربة، 5 تمارين، 7D',p:2,f:'serie-7d-asymptotes.pdf'},
{k:'5c 5d',t:'201 تمرين، 5C-5D',p:15,f:'exercices-5cd.pdf'},
];
const {$,$$,tx,envoi,remplir,erreur}=GH, WA=t=>'https://wa.me/22227144303?text='+encodeURIComponent('السلام عليكم أستاذ، '+t);
// Cahiers : p = pages, v = pages de l'extrait, c = chapitres, o = chapitres en ligne
const NB=[
{k:'1as',n:'1AS',s:'السنة الأولى إعدادية',p:69,v:9,c:['Entiers naturels','Segments, demi-droites et droites','Nombres décimaux et fractions','Triangles et parallélogrammes','Proportionnalité et pourcentage','Angles','Cercles et disques','Statistique','Cube, pavé droit et prisme droit']},
{k:'2as',n:'2AS',s:'السنة الثانية إعدادية',p:78,v:12,c:['Entiers relatifs','Décimaux relatifs','Nombres rationnels','Calcul littéral','Repères et vecteurs','Équations et inéquations','Polygones','Projection orthogonale','Droites et cercles','Transformations','Statistiques','Cylindre, sphère et boule']},
{k:'3as',n:'3AS',s:'السنة الثالثة إعدادية',p:70,v:6,c:['Arithmétique','Nombres réels et opérations','Calcul littéral','Équations, inéquations et systèmes','Angles et cercles','Théorème de Pythagore','Repères et droites du plan','Projection dans le plan','Théorème de Thalès','Trigonométrie','Transformations dans le plan','Fonctions linéaires et affines','Dénombrement et probabilités','Pyramide et cône de révolution','Logique et raisonnement'],o:{9:'#trigo'}},
{k:'4as',n:'4AS',s:'السنة الرابعة إعدادية',p:63,v:5,c:['Nombres réels et opérations','Ordre, intervalles et valeur absolue','Racines carrées','Calcul littéral','Équations et inéquations','Vecteurs du plan','Repère du plan','Équations de droites','Systèmes d\'équations et d\'inéquations','Projection dans le plan','Théorème de Thalès','Transformations dans le plan','Trigonométrie','Fonctions affines','Probabilités','Pyramide','Cône de révolution']},
{k:'5cd',n:'5C-5D',s:'السنة الخامسة ثانوية',p:48,v:5,c:['Calcul dans ℝ','Polynômes','Calcul vectoriel','Géométrie analytique','Équations, inéquations, systèmes','Barycentre','Trigonométrie','Angles orientés','Fonctions','Produit scalaire','Applications','Calcul combinatoire','Statistiques','Transformations du plan (5C)','Arithmétique (5C)','Géométrie dans l\'espace (5C)']},
{k:'6cd',n:'6C-6D',s:'السنة السادسة ثانوية',p:53,v:5,c:['Polynômes et fractions rationnelles','Équations, inéquations et systèmes','Matrices','Suites numériques','Fonctions, limites et continuité','Dérivation, primitives et étude de fonctions','Dénombrement','Probabilités et échantillonnage','Calcul vectoriel et barycentre','Produit scalaire','Angles orientés et fonctions trigonométriques','Transformations du plan']},
{k:'7d',n:'7D',s:'قسم الباكلوريا',p:48,v:6,c:['Nombres complexes','Suites numériques','Généralités sur les fonctions','Calcul intégral','Fonction logarithme','Fonction exponentielle','Équations différentielles','Probabilités et échantillonnage'],o:{0:'#complexes'}}];
// Informatique : k = i + classe ; p présent si le cahier existe
const TC=[
{k:'i1as',n:'1AS',l:'Informatique 1AS',s:'دروس تفاعلية ودفتر',p:46,v:7,c:["L'ordinateur et ses périphériques", "Le système d'exploitation et les fichiers", "Le système d'information", "Écrire avec Word", "Mettre en forme et mettre en page", "Images, structure et impression", "Bien se conduire sur Internet", "Naviguer, chercher, télécharger"]},{k:'i2as',n:'2AS',l:'Informatique 2AS',s:'دروس تفاعلية ودفتر',p:49,v:7,c:["Les images numériques", "Retoucher une image", "Respect et sécurité sur Internet", "Découvrir Excel", "Formules et fonctions", "Graphiques, mise en page et impression", "Chercher et télécharger sur le Web", "La messagerie électronique"]},
{k:'i3as',n:'3AS',l:'Informatique 3AS',s:'دروس تفاعلية ودفتر',p:48,v:7,c:['Créer une présentation avec PowerPoint','Illustrer et projeter une présentation',"Le bon usage d'Internet",'Algorithmes et variables','Les conditions','Les boucles','Les réseaux informatiques','Le courrier électronique']}];
for(const c of CHAPS)((NB.find(x=>x.k===c.cahier)||TC.find(x=>x.k===c.cahier)).o??={})[c.rang]??='#'+c.id;
const ca=k=>NB.find(c=>c.k===k)||TC.find(c=>c.k===k&&c.p);
// Classes : d = cahier
const CL=[
{k:'1as',n:'1AS',s:'السنة الأولى إعدادية',d:'1as'},{k:'2as',n:'2AS',s:'السنة الثانية إعدادية',d:'2as'},
{k:'3as',n:'3AS',s:'السنة الثالثة إعدادية',d:'3as'},{k:'4as',n:'4AS',s:'السنة الرابعة إعدادية',d:'4as'},
{k:'5c',n:'5C',s:'الخامسة ثانوية، رياضيات',d:'5cd'},{k:'5d',n:'5D',s:'الخامسة ثانوية، علوم',d:'5cd'},
{k:'6c',n:'6C',s:'السادسة ثانوية، رياضيات',d:'6cd'},{k:'6d',n:'6D',s:'السادسة ثانوية، علوم',d:'6cd'},
{k:'7c',n:'7C',s:'الباكلوريا، رياضيات'},{k:'7d',n:'7D',s:'الباكلوريا، علوم',d:'7d'}].map(c=>{const h=ca(c.d);if(!h)return c;
  const t=h.c.filter(x=>c.k!=='5d'||!x.endsWith('(5C)')).map(x=>x.replace(' (5C)',''));const o={...h.o};for(const x of CHAPS)if(x.cls&&x.cahier===c.d){if(x.cls.includes(c.k))o[x.rang]='#'+x.id;else if(o[x.rang]==='#'+x.id)delete o[x.rang]}return{...c,p:h.p,o,c:t}});
const by=k=>CL.find(c=>c.k===k)||TC.find(c=>c.k===k);

// Accueil
$('#cls').innerHTML=CL.map(c=>`<a href="#c-${c.k}"><b>${c.n}</b><span>${c.s}</span></a>`).join('');
$('#tcls').innerHTML=TC.map(c=>`<a href="#c-${c.k}"><b>${c.n}</b><span>${c.s}</span></a>`).join('');
const TN=[...NB,...TC.filter(c=>c.p)];
const covers=TN.map(c=>`<a href="#d-${c.k}"><img src="${c.k}-c.webp" alt="غلاف دفتر ${c.l||'الرياضيات '+c.n}" width="360" height="509"><b${c.l?' style="font-size:16px;line-height:26.6px"':''}>${c.l||c.n}</b><span>${c.p} صفحة</span></a>`).join('');
$('#cov').innerHTML=covers;

// Fichiers ajoutés par le professeur : « 7D - Titre.pdf », « BAC - Titre.pdf »
const TY=[['o','Cours','دروس'],['s','Séries','سلاسل'],['d','Devoirs','فروض'],['c','Compositions','امتحانات'],['l','Livres','كتب']];
const genre=t=>/^(livre|manuel|cahier|كتاب|دفتر)/i.test(t)?'l':/compo|examen|امتحان|اختبار/i.test(t)?'c':/devoir|interro|فرض|فروض/i.test(t)?'d':/^(cours|leçon|lecon|chapitre|درس|دروس)/i.test(t)?'o':'s';
// Accents abîmés par certains outils d'extraction
const DOS8={"├⌐":"é","├®":"é","├¿":"è","├¬":"ê","├½":"ë","├á":"à","├ó":"â","├º":"ç","├«":"î","├»":"ï","├┤":"ô","├╢":"ö","├Â":"ö","├╣":"ù","├╗":"û","├╝":"ü","├ë":"É","├ê":"È","├è":"Ê","├Ç":"À","├ç":"Ç","├ö":"Ô"};
const AUTO=[], par=k=>[...PDFS.filter(x=>x.k.split(' ').includes(k)),...AUTO.filter(x=>x.k.split(' ').includes(k))].map(x=>({y:'s',...x}));
const esc=s=>s.replace(/[&<>"']/g,m=>`&#${m.charCodeAt(0)};`);
// Concours : titre arabe
// Bac D : 2016 = session normale, 2016-c = complémentaire ; tout fichier bac-d-AAAA.pdf ajouté s'affiche seul
const BD=new Set([...Array.from({length:12},(_,i)=>''+(2026-i)),'2012','2011','2010','2020-c','2019-c','2018-c','2017-c','2016-c','2013-c','2012-c','2010-c']);
const CONC={bepc:'مواضيع ابريفه',bepc3:'مواضيع ابريفه 3AS المقترحة',bac:'مواضيع الباكلوريا D',bacc:'مواضيع الباكلوريا C',lmn:'مواضيع الثانوية العسكرية LMN',exc:'مواضيع الامتياز',oly:'مواضيع أولمبياد 4AS'};
const CLE={'5C5D':'5c 5d','5CD':'5c 5d','6C6D':'6c 6d','6CD':'6c 6d',EXCELLENCE:'exc','امتياز':'exc','إمتياز':'exc','الامتياز':'exc','الإمتياز':'exc'};
// « BAC C 2024.pdf », « 7C - Titre.pdf », « INFO 3AS - Titre.pdf »
const RN=/^((?:INFORMATIQUE|INFO|معلوماتية|المعلوماتية)[\s._–-]*[1-3]AS|[1-4]AS|5C-?5D|5C-?D|5C|5D|6C-?6D|6C-?D|6C|6D|7C|7D|BEPC|BAC[\s-]*C|BAC|LMN|EXCELLENCE|EXC|(?:ال)?[اإ]متياز)(?![A-Z0-9])[\s._–-]*(.+?)(?:\s*\(\d+\))?\.(pdf|mp4)$/i;
// liens.txt : « 7D | Titre | https://… », une ligne par livre ou lien
const cle=s=>{const K=s.toUpperCase().replace(/[-\s._–]/g,'').replace(/^(INFO|معلو|المعلو)[^\d]*(?=\dAS$)/,'I');return CLE[K]||K.toLowerCase()};
fetch('liens.txt',{cache:'no-cache'}).then(r=>r.ok?r.text():'').then(t=>{
  let n=0;for(const x of t.split('\n')){const [a,b,u]=x.split('|').map(s=>s.trim());if(x.startsWith('#')||!/^https?:\/\//.test(u||''))continue;const k=cle(a);if(!by(k.split(' ')[0])&&!CONC[k])continue;AUTO.push({k,t:esc(b),u:esc(u),y:genre(b)==='s'?'l':genre(b),web:1});n++}
  if(n){tous();show()}
}).catch(()=>{});
// Corrigés réservés à l'espace élève
const RESERVE=/^(5[CD] - (Devoir|Composition) \d|7D - Je me teste.*) corrig/i;
fetch('liste.json',{cache:'no-cache'}).then(r=>r.json()).then(l=>{
  const vus=new Set();
  for(const f of l){
    const nom=f.split('/').pop().normalize('NFC').replace(/├./g,m=>DOS8[m]||m),m=nom.match(RN);
    const bd=nom.match(/^bac-d-(\d{4}(?:-c)?)\.pdf$/);if(bd)BD.add(bd[1]);
    if(!m||/^bac-d-\d{4}(-c)?\.pdf$|^bepc-\d{4}\.pdf$/.test(nom)||/blanc/i.test(nom)||RESERVE.test(nom)||nom==='6C - Série de révision.pdf')continue;
    const k=cle(m[1]),t=esc(m[2].replace(/_/g,' ').replace(/^Serie de revision$/,'Série de révision').trim()),id=k+t.toLowerCase()+m[3].toLowerCase();
    if(vus.has(id)||/^cahier de maths$/i.test(t)&&by(k)?.d||/^cahier( d.informatique)?$/i.test(t)&&by(k)?.l&&by(k).p)continue;vus.add(id);
    const u=f.replace(/^\//,'').split('/').map(encodeURIComponent).join('/');
    if(m[3].toLowerCase()==='pdf')AUTO.push({k,t,u,y:genre(m[2])});else if(by(k.split(' ')[0]))VIDEOS.push({id:'prof'+vus.size,t,ar:t,c:k.split(' '),u});
  }
  AUTO.sort((a,b)=>a.t.localeCompare(b.t,'fr',{numeric:true}));
  if(l.length){tous();accueilV();show()}
}).catch(()=>{});

// Fichiers publics ajoutés depuis l'espace professeur
const PUB=typeof SB_URL==='string'&&SB_URL?SB_URL+'/storage/v1/object/public/cours/':'';
if(PUB)fetch(SB_URL+'/rest/v1/fichiers?select=section,genre,titre,chemin&order=cree.desc',{headers:{apikey:SB_CLE}}).then(r=>r.ok?r.json():[]).then(l=>{
  for(const f of l){const u=PUB+f.chemin.split('/').map(encodeURIComponent).join('/');AUTO.unshift({k:f.section.toLowerCase(),t:esc(f.titre),u,dl:u+'?download='+encodeURIComponent(f.titre+'.pdf'),y:f.genre})}
  if(l.length){tous();show()}
}).catch(()=>{});
let PROF=false;try{PROF=localStorage.getItem('ghaylani-prof')==='1'}catch{}
const ajout=k=>PROF?`<p style="margin-top:18px"><a class="btn b2" href="eleves.html#pub-${k}">أضف ملفا هنا</a></p>`:'';

// Téléchargements gratuits
const lis=u=>'#pdf-'+u, lire=(u,cl='l')=>`<a class="${cl}" href="${lis(u)}">اقرأ</a>`;
const cah=(c,cl,t)=>`<a class="${cl}" href="${DOS}cahier-${c.k}.pdf" download="Cahier ${c.l?'informatique':'de maths'} ${c.n}.pdf">${t}</a>`;
const liste=v=>`<ul class="ach">${v.map(x=>`<li><div><b>${x.t}</b>${x.p?`<span>${x.p===2?'':x.p} ${x.p===2?'صفحتان':x.p>2&&x.p<11?'صفحات':'صفحة'}</span>`:x.n?`<span><bdi>${x.n}</bdi></span>`:''}</div>${x.web?`<a class="btn" href="${x.u}" target="_blank" rel="noopener">افتح الرابط</a>`:`${lire(x.u||DOS+x.f)}<a class="btn" href="${x.dl||x.u||DOS+x.f}" download>تنزيل PDF</a>`}</li>`).join('')}</ul>`;
$('#cov2').innerHTML=TN.map(c=>`<div><a href="#d-${c.k}"><img src="${c.k}-c.webp" alt="غلاف دفتر ${c.l||'الرياضيات '+c.n}" width="360" height="509"><b${c.l?' style="font-size:16px;line-height:26.6px"':''}>${c.l||c.n}</b><span>${c.p} صفحة</span></a><a class="btn b2" href="${lis(DOS+'cahier-'+c.k+'.pdf')}">اقرأ</a>${cah(c,'btn','تنزيل PDF')}</div>`).join('');
const tous=()=>{const boite=$('#pdfs');if(boite)boite.innerHTML=`<h2 style="margin-top:42px">التمارين والحلول</h2><p>ملفات PDF مجانية للتنزيل. الفروض والامتحانات في صفحة كل قسم.</p>${liste([...PDFS.filter(x=>x.y!=='c'),...AUTO.filter(x=>x.y==='s'&&by(x.k.split(' ')[0])).map(x=>({...x,n:x.k.split(' ').map(k=>by(k).l||by(k).n).join('-')}))])}`};tous();

// Triangle rectangle à angle variable
const f2=v=>v.toFixed(2).replace('.',',');
$$('[data-tri]').forEach((el,i)=>{
  el.innerHTML=`<svg viewBox="0 0 432 300" role="img" aria-label="مثلث قائم تتغيّر زاويته"></svg><div class="tr"><label for="tr${i}">حرّك الزاوية</label><input id="tr${i}" type="range" min="10" max="72" value="35"></div><div class="tv fr"></div>`;
  const s=$('svg',el),inp=$('input',el);
  const draw=()=>{
    const a=+inp.value,t=a*Math.PI/180,H=Math.min(330/Math.cos(t),220/Math.sin(t),340),ad=H*Math.cos(t),op=H*Math.sin(t),x=46,y=258,X=x+ad,Y=y-op,r=46;
    s.innerHTML=`<path d="M${x} ${y}H${X}V${Y}Z" fill="#17566a"/><path d="M${X-16} ${y}v-16h16" fill="none" stroke="#fff" stroke-width="2"/><path d="M${x} ${y}h${r}A${r} ${r} 0 0 0 ${x+r*Math.cos(t)} ${y-r*Math.sin(t)}Z" fill="#f28c28"/><g stroke-width="5" stroke-linecap="round"><path d="M${x} ${y}H${X}" stroke="#7fd4e6"/><path d="M${X} ${y}V${Y}" stroke="#ffd166"/><path d="M${x} ${y}L${X} ${Y}" stroke="#fff"/></g><g font-size="17" fill="#fff"><text x="${x+r+12*Math.cos(t/2)}" y="${y-8}" font-weight="700">${a}°</text><text x="${(x+X)/2}" y="${y+24}" text-anchor="middle" fill="#7fd4e6">adjacent</text><text x="${X+10}" y="${(y+Y)/2+6}" fill="#ffd166">opposé</text><text transform="translate(${(x+X)/2-12*Math.sin(t)} ${(y+Y)/2-12*Math.cos(t)}) rotate(${-a})" text-anchor="middle">hypoténuse</text></g>`;
    $('.tv',el).innerHTML=[['cos',Math.cos(t)],['sin',Math.sin(t)],['tan',Math.tan(t)]].map(([n,v])=>`<div><span>${n} ${a}°</span><b>${f2(v)}</b></div>`).join('');
  };
  inp.addEventListener('input',draw);draw();
});

// Vidéos
const card=v=>`<a href="#film-${v.id}"><span class="im" style="background-image:url('${v.p?v.p:v.y?`https://i.ytimg.com/vi/${v.y}/mqdefault.jpg`:''}')"></span><span class="tx"><b>${v.ar}</b>${v.t===v.ar?'':`<span class="fr" style="display:block">${v.t}</span>`}<i>${[v.c.map(k=>`<bdi>${by(k).l||by(k).n}</bdi>`).join('، '),v.d].filter(Boolean).join(' · ')}</i></span></a>`;
let vc='';
function videos(){
  const ks=CL.filter(c=>VIDEOS.some(v=>v.c.includes(c.k)));
  $('#vf').innerHTML=[{k:'',n:'الكل'},...ks].map(c=>`<button type="button" data-k="${c.k}" aria-pressed="${c.k===vc}">${c.n}</button>`).join('');
  $('#vl').innerHTML=VIDEOS.filter(v=>!vc||v.c.includes(vc)).map(card).join('');
}
$('#vf').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){vc=b.dataset.k;videos()}});
const accueilV=()=>$('#vh').innerHTML=[...VIDEOS].reverse().slice(0,3).map(card).join('');accueilV();
function film(id){
  const v=VIDEOS.find(x=>x.id===id);
  $('#v-film').innerHTML=`<div class="top"><div class="w"><h1>${v.ar}</h1>${v.t===v.ar?'':`<p><bdi>${v.t}</bdi></p>`}</div></div><div class="w sec"><div class="pl">${v.f||v.u?`<video controls playsinline preload="none" src="${v.u||VID+v.f}"${v.p?` poster="${v.p}"`:''}></video>`:`<iframe src="https://www.youtube-nocookie.com/embed/${v.y}" title="${v.t}" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`}<div class="acts" style="margin-top:22px;justify-content:center"><a class="btn" href="${CHAINE}" target="_blank" rel="noopener">اشترك في القناة</a>${v.y?`<a class="btn b2" href="https://www.youtube.com/watch?v=${v.y}" target="_blank" rel="noopener">شاهد على YouTube</a>`:''}<a class="btn b2" href="#videos">كل الفيديوهات</a></div></div></div>`;
}

// Concours : sujets en PDF
const AN=Array.from({length:10},(_,i)=>2026-i),AV=[2016,2015,2014,2013,2012,2011,2010,2009,2008,2006,2005,2004,2003,2002,2000,1999,1996,1994,1990,1989,1988];
const lb=y=>`<li><b>${y}</b>${lire(`${DOS}bepc-${y}.pdf`)}<a class="btn" href="${DOS}bepc-${y}.pdf" download="BEPC ${y} Maths.pdf">تنزيل PDF</a></li>`;
const boite=(t,p,h,b)=>`<div class="bq"><h2>${t}</h2><p>${p}</p><div class="acts"><a class="btn" href="${h}">${b}</a></div></div>`;
const B3=boite('ابريفه 3AS على قدر ما درست','سبعة مواضيع على برنامج 3AS، بالعداد والحل. اختر الدروس التي أنهيتها واعرف نقطتك من 20.','#bepc3','ابدأ بالموضوع 1'),B4=boite('ابريفه على قدر ما درست','لم تنه البرنامج بعد؟ اختر الدروس التي أنهيتها، وحل بالعداد، واعرف نقطتك من 20.','#bepc4','ابدأ بابريفه 2026');
const MES='<div class="bq"><h2>باك على قدر ما درست</h2><p>أنهيت الأعداد المركبة والمتتاليات فقط؟ يكفي. اختبر نفسك بالعداد، واعرف نقطتك من 20.</p><div class="acts"><a class="btn" href="#bac">ابدأ بباك 2026</a></div></div>';
const concours=k=>{$$('[data-c]').forEach(a=>a.dataset.c===k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  const L=par(k).sort((a,b)=>b.t.localeCompare(a.t,'fr',{numeric:true}));
  if(k==='bacc'){$('#conc').innerHTML=`<h2>${CONC[k]}</h2>`+(L.length?liste(L):'<p>ستُضاف مواضيع باك C هنا قريبًا.</p>')+`<div class="acts" style="margin-top:22px"><a class="btn b2" href="#c-7c">قسم 7C</a></div>`+ajout(k);return}
  if(k==='lmn'||k==='exc'){const S=[[k==='lmn'?'مسابقة الدخول إلى الخامسة':'المسابقات',L.filter(x=>x.y!=='c'&&x.y!=='d')],['فروض وامتحانات',L.filter(x=>x.y==='c'||x.y==='d')]].filter(s=>s[1].length);
    $('#conc').innerHTML=`<h2>${CONC[k]}</h2>`+(S.length?S.map(s=>`<h3 style="margin-top:26px">${s[0]}</h3>${liste(s[1])}`).join(''):'<p>ستُضاف المواضيع هنا قريبًا.</p>')+ajout(k);return}
  if(k==='oly'){$('#conc').innerHTML=boite('تدريب الأولمبياد','12 مسألة جديدة من الأكاديمية، مع تلميحين قبل كل حل.','#olymp','ابدأ التدريب')+`<div style="margin-top:16px">${boite('مواضيع الأولمبياد كاملة','تسعة مواضيع رسمية بالعداد، وبحلول الأكاديمية. اعرف نقطتك من 100.','#olymps','اختر الموضوع')}</div>`+`<h2>${CONC[k]}</h2><p>المواضيع الوطنية الرسمية. تفتح من موقع MauriMath.</p><ul class="pd">${OLYMP.sujets()}</ul>`;return}
  if(k==='bepc3'){$('#conc').innerHTML=B3+`<h2>${CONC[k]}</h2><p>اختر الموضوع، أو نزل الملف واطبعه.</p><ul class="pd">${[1,2,3,4,5,6,7].map(n=>{const f=`${DOS}sujet-3as-${n}.pdf`;return`<li><b>الموضوع ${n}</b>${lire(f)}<a class="btn" href="${f}" download="BEPC 3AS Sujet propose ${n} Maths.pdf">تنزيل PDF</a></li>`}).join('')}</ul><div style="margin-top:38px">${boite('تريد مواضيع أكثر؟','ابريفه الرسمية من 2017 إلى 2026 متاحة لك أيضا، بالطريقة نفسها.','#concours-bepc','افتح ابريفه الرسمية')}</div>`;return}
  const bac=()=>[...new Set([...BD].map(x=>x.slice(0,4)))].sort().reverse().map(y=>`<li><b>${y}</b><div>${['','-c'].filter(s=>BD.has(y+s)).map(s=>{const f=`${DOS}bac-d-${y+s}.pdf`;return `<p><span>${s?'التكميلية':'العادية'}</span>${!s&&y>2016?`<a class="l" href="#sujets-${y}">اقرأ</a>`:lire(f)}<a class="btn" href="${f}" download="Bac D ${y}${s?' complementaire':''} Maths.pdf">تنزيل PDF</a></p>`}).join('')}</div></li>`).join('');
  $('#conc').innerHTML=`${k==='bac'?MES:B4}<h2>${CONC[k]}</h2><p>${k==='bac'?'الدورة العادية والدورة التكميلية. اختر السنة.':'اختر السنة.'}</p><ul class="pd${k==='bac'?' bd':''}">${k==='bac'?bac():AN.map(lb).join('')}</ul>${k==='bac'?'':`<h2 style="margin-top:38px">من 1988 إلى 2016</h2><p>صور من الأوراق الأصلية، جمعها الأستاذ <bdi>Saleck Ahmed</bdi>. بعضها قديم وأقل وضوحا.</p><ul class="pd">${AV.map(lb).join('')}</ul>`}${par(k).length?`<h2 style="margin-top:38px">ملفات أخرى</h2>${liste(par(k))}`:''}${ajout(k)}`};

// Trois rayons d'une classe
let ray={};
const rayons=k=>{const L=par(k),n=y=>L.filter(x=>x.y===y),y=ray[k]||TY.find(t=>n(t[0]).length)?.[0]||'s';
  return `<div class="ry" role="group" aria-label="ملفات القسم">${TY.map(([a,f,r])=>`<button type="button" data-ry="${a}" aria-pressed="${a===y}"><b>${f}</b><span>${r}</span><i>${n(a).length}</i></button>`).join('')}</div><div aria-live="polite">${n(y).length?liste(n(y)):'<p class="vide">لا توجد ملفات هنا بعد.</p>'}</div>`};
$('#v-classe').addEventListener('click',e=>{const b=e.target.closest('[data-ry]');if(!b)return;const k=location.hash.split('-')[1];ray[k]=b.dataset.ry;$('#rayons').innerHTML=rayons(k);$(`[data-ry=${ray[k]}]`).focus({preventScroll:true})});

// Page d'une classe
const SRC='<p class="am">المصدر: دليل أستاذ المعلوماتية الصادر عن المعهد التربوي الوطني. الصياغة والتمارين والاختبارات من إعداد الأكاديمية، وليس إصدارا رسميا للمعهد.</p>';
function techno(c){
  $('#v-classe').innerHTML=`<div class="top"><div class="w tc"><div><h1 dir="ltr">${c.l}</h1><p>${{i1as:'السنة الأولى إعدادية',i2as:'السنة الثانية إعدادية',i3as:'السنة الثالثة إعدادية'}[c.k]}</p></div>${c.p?`<a href="#d-${c.k}"><img src="${c.k}-c.webp" alt="غلاف الدفتر" width="360" height="509"></a>`:''}</div></div><div class="w sec">${c.p?`<div class="acts">${cah(c,'btn','تنزيل الدفتر PDF')}<a class="btn b2" href="${lis(DOS+'cahier-'+c.k+'.pdf')}">اقرأ الدفتر</a></div>${SRC}<h2 style="margin-top:30px">الدروس التفاعلية</h2><p>درس، ثم أسئلة مصححة، ثم تمارين بحلولها. ${c.k==='i3as'?'وفي فصول الخوارزميات محرر ينفذ ما تكتبه.':'وفي كل فصل أدوات تجربها بيدك.'}</p><ol class="chl">${c.c.map((t,i)=>`<li class="on"><a href="${c.o[i]}"><b>${i+1}</b><span class="fr">${t}</span><i>ابدأ</i></a></li>`).join('')}</ol><p style="margin-top:14px">وفي آخر الدفتر ثلاثة فروض وثلاثة اختبارات مقترحة، ومعجم فرنسي عربي.</p>`:'<h2>الدفتر قيد الإعداد</h2><p>سيُضاف دفتر هذا القسم هنا.</p>'}<h2 style="margin:34px 0 14px">ملفات القسم</h2><div id="rayons">${rayons(c.k)}</div>${ajout(c.k)}</div>`;
}
function classe(k){
  const c=by(k);if(c.l)return techno(c);
  $('#v-classe').innerHTML=`<div class="top"><div class="w tc"><div><h1 dir="ltr">${c.n}</h1><p>${c.s}</p></div>${c.p?`<a href="#d-${c.d}"><img src="${c.d}-c.webp" alt="غلاف الدفتر" width="360" height="509"></a>`:''}</div></div><div class="w sec">${c.p?`<div class="acts">${cah(ca(c.d),'btn','تنزيل الدفتر PDF')}<a class="btn b2" href="${lis(DOS+'cahier-'+c.d+'.pdf')}">اقرأ الدفتر</a>${k==='7d'?'<a class="btn b2" href="#bac">باك على قدر ما درست</a><a class="btn b2" href="#concours-bac">مواضيع الباك</a>':k==='3as'?'<a class="btn b2" href="#bepc3">ابريفه 3AS على قدر ما درست</a><a class="btn b2" href="#concours-bepc3">مواضيع ابريفه PDF</a>':k==='4as'?'<a class="btn b2" href="#bepc4">ابريفه على قدر ما درست</a><a class="btn b2" href="#concours-bepc">مواضيع ابريفه</a><a class="btn b2" href="#concours-lmn">مواضيع LMN</a><a class="btn b2" href="#olymp">تدريب الأولمبياد</a>':''}</div>${k==='6c'||k==='6d'?`<div style="margin-top:26px">${boite('الطريق إلى الباك','4 محطات لكل فصل، وفي آخرها سؤال باك تحله وأنت في السادسة.','#route6','ابدأ الطريق')}</div>`:''}<div id="rayons" style="margin-top:28px">${rayons(k)}</div>${['3as','5c','5d','7d'].includes(k)?'<p style="margin-top:16px">تصحيح الفروض والامتحانات يُنشر <a class="l" href="eleves.html">في قسم الطلاب</a>.</p>':''}${ajout(k)}${VIDEOS.some(v=>v.c.includes(k))?`<h2 style="margin-top:34px">الفيديوهات</h2><div class="vl">${VIDEOS.filter(v=>v.c.includes(k)).map(card).join('')}</div>`:''}<div style="margin-top:34px">${boite('اختبر مستواك','10 أسئلة من الدروس التي أنهيتها، ثم تعرف على ماذا تركز.','#niveau-'+k,'ابدأ الاختبار')}</div><h2>الفصول</h2><ol class="chl">${c.c.map((t,i)=>c.o?.[i]?`<li class="on"><a href="${c.o[i]}"><b>${i+1}</b><span class="fr">${t}</span><i>ابدأ</i></a></li>`:`<li><b>${i+1}</b><span class="fr">${t}</span><i>قريبًا</i></li>`).join('')}</ol>`:`<div id="rayons">${rayons(k)}</div><h2 style="margin-top:38px">دروس هذا القسم قيد الإعداد</h2><p>ستُضاف فصول ${c.n} هنا حسب المقرر. للسؤال، راسل الأستاذ على واتساب.</p><div class="acts" style="margin-top:20px">${k==='7c'?'<a class="btn b2" href="#concours-bacc">مواضيع باك C</a>':''}<a class="btn" href="${WA('عندي سؤال عن دروس '+c.n)}">واتساب 27144303</a></div>`}</div>`;
}

// Lecture d'un cahier
function cahier(k){
  const c=ca(k);
  $('#v-lire').innerHTML=`<div class="top"><div class="w"><h1>${c.l?'دفتر':'دفتر الرياضيات'} <bdi>${c.l||c.n}</bdi></h1><p>${c.p} صفحة. اقرأ هنا الفصل الأول، أو نزّل الدفتر كاملًا مجانًا.</p></div></div><div class="w sec"><div class="acts">${cah(c,'btn','تنزيل الدفتر PDF')}<a class="btn b2" href="${lis(DOS+'cahier-'+k+'.pdf')}">اقرأه كاملًا</a>${CL.filter(x=>x.d===k).map(x=>`<a class="btn b2" href="#c-${x.k}">فصول ${x.n}</a>`).join('')}${c.l?`<a class="btn b2" href="#c-${k}">صفحة القسم</a>`:''}</div>${c.l?SRC:''}<div class="pgs">${Array.from({length:c.v},(_,i)=>`<img src="${k}-${i+1}.webp" alt="صفحة ${i+1} من المعاينة" width="900" height="1273" loading="${i<2?'eager':'lazy'}">`).join('')}</div></div>`;
}

// Chapitre trigonométrie 3AS
const Q=TRIGO.qcm,E=TRIGO.exos,KEY='ghaylani-trigo3as';let st={q:0,e:[]};
try{st={...st,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const prog=()=>{const p=Math.round(50*st.q/Q.length+50*st.e.length/E.length);$('#pg3').style.width=p+'%';$('#pgt3').textContent=`أنجزت ${p}% من الفصل: أفضل نتيجة ${st.q} من ${Q.length}، و${st.e.length} من ${E.length} تمارين`};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{} prog()};
const go=id=>$('#g-'+id).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
$('#toc3').innerHTML=TRIGO.cours.map(s=>`<button type="button" data-s="${s.id}">${s.fr}</button>`).join('');
$('#les3').innerHTML=TRIGO.cours.map(s=>`<section class="les" id="g-${s.id}"><h2>${s.fr}</h2><p class="idee"><b>الفكرة ببساطة:</b> ${s.ar}</p>${s.tri?'<div class="plan" id="tri2"></div>':''}${s.b.map(b=>b.k?`<div class="c ex"><h3>Application</h3><div>${tx(b.t)}</div><details><summary>Voir la solution</summary><div>${tx(b.h)}</div></details></div>`:`<div class="c"><h3>${b.t}</h3><div>${tx(b.h)}</div></div>`).join('')}</section>`).join('');
$('#tri2').replaceWith($('#tri1'));
$('#toc3').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)go(b.dataset.s)});
const qz=$('#g3-qcm');let qi=0,res=[],dit;
const dots=()=>`<div class="dots" aria-hidden="true">${Q.map((_,i)=>`<i class="${res[i]===undefined?'':res[i]?'g':'m'}"></i>`).join('')}</div>`;
function quiz(){
  if(qi>=Q.length){
    const n=res.filter(Boolean).length,rev=[...new Set(Q.filter((_,i)=>!res[i]).map(q=>q.s))];if(dit!==res){dit=res;window.NOTER?.('quiz','trigo',2*n,{'Trigonométrie':[n,10,'trigo']})}if(n>st.q){st.q=n;save()}
    qz.innerHTML=dots()+`<h2>نتيجتك</h2><p class="sc">${2*n}/20</p><p>${n===Q.length?'ممتاز، كل الأجوبة صحيحة.':n>=7?'جيد. راجع ما أخطأت فيه، ثم انتقل إلى التمارين.':'راجع الدرس أولًا، ثم أعد المحاولة.'}</p>${rev.length?`<p style="margin-top:14px">للمراجعة:</p><div class="acts" style="margin-top:8px">${rev.map(s=>`<button class="btn b2" type="button" data-r="${s}">${TRIGO.cours.find(c=>c.id===s).fr}</button>`).join('')}</div>`:''}<div class="acts" style="margin-top:24px"><a class="btn" href="#trigo-exos">التمارين</a><button class="btn b2" type="button" data-again>أعد الاختبار</button></div>${envoi('Trigonométrie','3AS',`${2*n}/20`)}`;remplir(qz);return}
  const q=Q[qi];
  qz.innerHTML=dots()+`<p class="n">السؤال ${qi+1} من ${Q.length}</p><div class="q fr">${tx(q.q)}</div><div class="a">${q.a.map((a,i)=>`<button type="button" data-a="${i}">${tx(a)}</button>`).join('')}</div><div aria-live="polite" class="fbk"></div>`;
}
qz.addEventListener('click',e=>{
  const a=e.target.closest('[data-a]'),r=e.target.closest('[data-r]');
  if(a){const q=Q[qi],v=+a.dataset.a,ok=v===q.r;res[qi]=ok;$$('[data-a]',qz).forEach((b,i)=>{b.disabled=true;if(i===q.r)b.classList.add('ok');else if(i===v)b.classList.add('ko')});
    $('.dots',qz).outerHTML=dots();$('.fbk',qz).innerHTML=`<div class="fb"><b class="${ok?'g':'m'}">${ok?'صحيح':'غير صحيح'}</b><div class="fr">${tx(q.e)}</div><button class="btn" type="button" data-n>${qi+1<Q.length?'السؤال التالي':'أظهر النتيجة'}</button></div>`;$('[data-n]',qz).focus({preventScroll:true});$('.fb',qz).scrollIntoView({block:'nearest'})}
  else if(e.target.closest('[data-n]')){qi++;quiz()}
  else if(e.target.closest('[data-again]')){qi=0;res=[];quiz()}
  else if(r){location.hash='trigo';show();go(r.dataset.r)}
});
const exos=()=>{$('#exl').innerHTML=E.map((x,i)=>`<article class="Q sj"><h3>Exercice ${i+1} : ${x.n}</h3><div>${tx(x.t)}</div><div class="h"><details class="hi"><summary>تلميح</summary><div class="in" dir="rtl" style="text-align:right">${tx(x.i)}</div></details><details><summary>الحل</summary><div class="in">${tx(x.h)}</div></details></div><div class="done"><button class="btn b2" type="button" data-e="${i}" aria-pressed="${st.e.includes(i)}">${st.e.includes(i)?'أنجزته ✓':'أنجزت هذا التمرين'}</button>${erreur('3AS، Trigonométrie، تمرين '+(i+1))}</div></article>`).join('')};
$('#exl').addEventListener('click',e=>{const b=e.target.closest('[data-e]');if(!b)return;const i=+b.dataset.e,on=!st.e.includes(i);st.e=on?[...st.e,i]:st.e.filter(x=>x!==i);save();b.textContent=on?'أنجزته ✓':'أنجزت هذا التمرين';b.setAttribute('aria-pressed',on)});

// Partage, installation, hors ligne
const URLS='https://aboudalielghaylani-star.github.io/GhaylanyAcademy/';
$$('[data-part]').forEach(l=>l.href='https://wa.me/?text='+encodeURIComponent('أكاديمية الغيلاني للرياضيات: دروس وتمارين ومواضيع BEPC وBAC مجانًا. '+URLS));
let inst=null;const bi=$('#bi');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e;bi.hidden=false});
addEventListener('appinstalled',()=>{bi.hidden=true;$('#biok').hidden=false});
bi.addEventListener('click',async()=>{if(!inst)return;inst.prompt();await inst.userChoice;inst=null;bi.hidden=true});
if(matchMedia('(display-mode:standalone)').matches||navigator.standalone)$('#app').hidden=true;
if(/(^|\.)github\.io$|^localhost$/.test(location.hostname)&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

// Lecteur PDF : titre et page de retour
let venu='';
function pdf(u){
  const f=u.split('/').pop();let n=f;try{n=decodeURIComponent(f)}catch{}
  const x=[...PDFS,...AUTO].find(x=>(x.u||DOS+x.f)===u),m=n.match(/^cahier-(\w+)\.pdf$/),b=n.match(/^bepc-(\d+)\.pdf$/),d=n.match(/^bac-d-(\d+)(-c)?\.pdf$/),e=document.createElement('i');e.innerHTML=x?.t||'';
  LECTEUR.ouvre($('#v-pdf'),u,m&&ca(m[1])?(ca(m[1]).l?'دفتر '+ca(m[1]).l:'دفتر الرياضيات '+ca(m[1]).n):b?'BEPC '+b[1]:d?`Bac D ${d[1]}, session ${d[2]?'complémentaire':'normale'}`:e.textContent||n.replace(/\.pdf$/i,''),'#'+(venu||(b?'concours-bepc':/^sujet-3as-/.test(n)?'concours-bepc3':d?'concours-bac':x?(CONC[x.k]?'concours-':'c-')+x.k.split(' ')[0]:'cahiers')));
}

// Navigation
let cur=null;
function show(){
  const h=location.hash.slice(1)||'accueil',[a,b]=h.split('-');
  const id=h.slice(5),v=a==='film'&&VIDEOS.some(x=>x.id===id)?'film':a==='videos'||a==='film'?'videos':a==='c'&&by(b)?'classe':a==='d'&&ca(b)?'lire':a==='trigo'?'trigo':a==='cahiers'?'cahiers':a==='concours'?'concours':a==='installer'?'installer':a==='pdf'?'pdf':a==='complexes'||a==='sujets'||a==='bac'||a==='niveau'||a==='route6'||a==='olymp'||a==='olymps'||BEPCM[a]?.call||CHAPS.some(c=>c.id===a)?a:'accueil';
  for(const k of['accueil','classe','lire','videos','film','trigo','cahiers','concours','installer','pdf','complexes','sujets','bac','bepc3','bepc4','route6','olymp','olymps','niveau',...CHAPS.map(c=>c.id)])$('#v-'+k).hidden=k!==v;
  if(v==='pdf')pdf(h.slice(4));else LECTEUR.ferme();
  if(v==='film')film(id);else $('#v-film').innerHTML='';if(v==='videos')videos();if(v==='bac')BACM.montre(b);if(v==='route6')ROUTE6.montre(b);if(v==='olymp')OLYMP.montre(b);if(v==='olymps')OLYMPS(b);if(v==='niveau')NIVEAU.montre(b);if(v==='bepc3'||v==='bepc4')BEPCM[v](b);if(v==='concours')concours(CONC[b]?b:'bepc');if(v==='classe')classe(b);if(v==='lire')cahier(b);
  const ch=CHAPS.find(c=>c.id===v);ch?.montre(b);
  if(v==='trigo'){const t=['qcm','exos'].includes(b)?b:'cours';for(const k of['cours','qcm','exos']){$('#g3-'+k).hidden=k!==t;const l=$(`[data-t3=${k}]`);k===t?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current')}}
  const tab={pdf:/cahier/.test(h)?'cahiers':/bepc|bac-d|bac(?:%20|[ -])*c(?![a-z])|cours\/bac|LMN|EXC|متياز|%D9%85%D8%AA%D9%8A%D8%A7%D8%B2/i.test(h)?'concours':'classes',classe:'classes',trigo:'classes',complexes:'classes',lire:'cahiers',film:'videos',sujets:'concours',bac:'concours',bepc3:'concours',bepc4:'concours',olymp:'concours',olymps:'concours',route6:'classes',niveau:'classes'}[v]||(ch?'classes':v);
  $$('[data-nav]').forEach(l=>l.dataset.nav===tab?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'));
  if(h==='classes'||h==='c-5cd'||h==='c-6cd')$('#classes').scrollIntoView();else if(cur!==h&&a!=='sujets'&&!(a==='concours'&&cur?.startsWith('concours')))scrollTo(0,0);cur=h;if(a!=='pdf')venu=h;
}
addEventListener('hashchange',show);quiz();exos();prog();show();
const hot=window.claude?.hot;hot?.snapshot?.(()=>({qi3:qi,res3:res,...GH.snap()}));
hot?.ready?.(d=>{if(d?.res3){qi=d.qi3;res=d.res3;quiz()}GH.back(d)});
}
