// Moteur des chapitres : cours, questions, exercices type Bac (données dans window.CHAPS)
(()=>{
const {$,$$,tx,envoi,remplir,corps}=GH,calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const dec=(v,k=3)=>String(+v.toFixed(k)).replace('.',',').replace('-','−');

// Escalier de U(n+1) = f(U(n))
function escalier(el){
  const F=[{n:'√(x + 2)',f:x=>Math.sqrt(x+2),l:2,u:.2},{n:'(9 − x)/2',f:x=>4.5-x/2,l:3,u:.5},{n:'2x − 2',f:x=>2*x-2,l:null,u:2.2}];
  const W=432,H=324,M=5.2,ox=34,oy=H-30,s=(H-44)/M,X=x=>ox+x*s*1.42,Y=y=>oy-y*s;
  let i=0,u0=F[0].u,n=0;
  const suite=()=>{const t=[u0];for(let k=0;k<n;k++)t.push(F[i].f(t[k]));return t};
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="رسم الحدود بين المنحنى والمستقيم y = x"></svg><div class="out fr"></div><div class="say" aria-live="polite"></div><label class="u0"><span>الحد الأول U₀</span><input type="range" min="0" max="5" step="0.1"></label><div class="pre"><button type="button" data-p>الحد التالي</button><button type="button" data-z>من البداية</button></div><div class="pre fr">${F.map((f,k)=>`<button type="button" data-f="${k}">f(x) = ${f.n}</button>`).join('')}</div>`;
  const cid='cl'+Math.random().toString(36).slice(2,7);
  const draw=()=>{
    const t=suite(),f=F[i].f;let g='';
    for(let k=1;k<=5;k++)g+=`<path d="M${X(k)} ${Y(0)}V${Y(M)}M${X(0)} ${Y(k)}H${X(M)}"/>`;
    const c=Array.from({length:53},(_,k)=>k/10).map((x,k)=>`${k?'L':'M'}${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)}`).join('');
    let e=`M${X(t[0])} ${Y(0)}`,p='';
    for(let k=0;k<n;k++)e+=`V${Y(t[k+1])}H${X(t[k+1])}`;
    t.slice(0,4).forEach((v,k)=>{if(v<=M&&v>=0&&!t.slice(0,k).some(w=>Math.abs(w-v)<.34))p+=`<text x="${X(v)}" y="${Y(0)+21}" fill="#ffb066" font-size="15" text-anchor="middle">U${'₀₁₂₃'[k]}</text>`});
    t.forEach(v=>{if(v<=M&&v>=0)p+=`<path d="M${X(v)} ${Y(v)}V${Y(0)}" stroke="#9cc5ce" stroke-dasharray="4 5"/><circle cx="${X(v)}" cy="${Y(0)}" r="4" fill="#f28c28"/>`});
    $('svg',el).innerHTML=`<clipPath id="${cid}"><rect x="${X(0)-5}" y="${Y(M)}" width="${X(M)-X(0)+5}" height="${Y(0)-Y(M)+6}"/></clipPath><g stroke="#1d5567">${g}</g><path d="M${X(0)} ${Y(M)}V${Y(0)}H${X(M)}" fill="none" stroke="#9cc5ce" stroke-width="1.6"/><g clip-path="url(#${cid})"><path d="M${X(0)} ${Y(0)}L${X(M)} ${Y(M)}" stroke="#7fb4c0" stroke-width="2"/><path d="${c}" fill="none" stroke="#fff" stroke-width="3"/><path d="${e}" fill="none" stroke="#f28c28" stroke-width="3" stroke-linejoin="round"/></g>${p}<text x="${X(4.62)}" y="${Y(4.95)}" fill="#cfe4e9" font-size="15" text-anchor="end">y = x</text>`;
    const v=[...t,...Array(4).fill(null)],d=n>3?n-3:0;
    $('.out',el).innerHTML=[0,1,2,3].map(k=>`<div><span>U${d+k===0?'₀':String(d+k).replace(/\d/g,c=>'₀₁₂₃₄₅₆₇₈₉'[c])} =</span><b>${v[d+k]==null?'…':dec(v[d+k])}</b></div>`).join('');
    const w=t[n],L=F[i].l;
    $('.say',el).textContent=n<3?'اضغط «الحد التالي» عدة مرات.':L!=null?`الحدود تقترب من ${L}: المتتالية متقاربة.`:Math.abs(u0-2)<1e-9?'كل الحدود تساوي 2: المتتالية ثابتة.':u0>2?'الحدود تكبر بلا توقف: المتتالية متباعدة.':'الحدود تصغر بلا توقف: المتتالية متباعدة.';
    $('[data-p]',el).disabled=n>=12||Math.abs(w)>1e4;$('input',el).value=u0;
    $$('[data-f]',el).forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
  };
  el.addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f){i=+f.dataset.f;u0=F[i].u;n=0}else if(e.target.closest('[data-p]'))n++;else if(e.target.closest('[data-z]'))n=0;else return;draw()});
  $('input',el).addEventListener('input',e=>{u0=+e.target.value;draw()});
  draw();
}

// Repère commun : zone tracée, axes, fonctions
const repere=(x,y,W,H)=>{const X=v=>(v-x[0])/(x[1]-x[0])*W,Y=v=>H-(v-y[0])/(y[1]-y[0])*H;return{X,Y,
  axes:(g,a)=>{let s='';for(let k=Math.ceil(x[0]);k<=x[1];k++)s+=`M${X(k).toFixed(1)} 0V${H}`;for(let k=Math.ceil(y[0]);k<=y[1];k++)s+=`M0 ${Y(k).toFixed(1)}H${W}`;return `<path d="${s}" stroke="${g}"/><path d="M0 ${Y(0)}H${W}M${X(0)} 0V${H}" stroke="${a}" stroke-width="1.6"/>`},
  trace:(f,a,b)=>{let s='',on=false;for(let k=0;k<=400;k++){const v=a+(b-a)*k/400,z=f(v);if(!isFinite(z)||Math.abs(z)>60){on=false;continue}s+=`${on?'L':'M'}${X(v).toFixed(1)} ${Y(z).toFixed(1)}`;on=true}return s}}};
// Figure d'un exercice : f = [fonction, a, b, pointillé], A = asymptotes ou tangentes, P = points
const courbe=t=>{
  const W=330,H=Math.min(400,Math.max(230,W*(t.y[1]-t.y[0])/(t.x[1]-t.x[0]))),r=repere(t.x,t.y,W,H);
  const d=t.A.map(a=>a.v!=null?`M${r.X(a.v)} 0V${H}`:r.trace(x=>a.m*x+a.p,...t.x)).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="منحنى الدالة" style="width:100%;height:auto;background:#fff;border:1px solid var(--line);border-radius:12px">${r.axes('#dfeaec','#5d7f88')}<path d="${d}" fill="none" stroke="#c05f00" stroke-width="1.8" stroke-dasharray="7 5"/>${t.f.map(([f,a,b,p])=>`<path d="${r.trace(f,a,b)}" fill="none" stroke="${p?'#4b7f8d':'#0f4454'}" stroke-width="${p?2:3}"${p?' stroke-dasharray="3 4"':''}/>`).join('')}${t.P.map(([x,y,n])=>`<circle cx="${r.X(x)}" cy="${r.Y(y)}" r="4.5" fill="#f28c28"/><text x="${r.X(x)+9}" y="${r.Y(y)+17}" fill="#0f4454" font-size="16" font-weight="700">${n}</text>`).join('')}<text x="${r.X(1)}" y="${r.Y(0)+15}" font-size="12" fill="#3d5d66" text-anchor="middle">1</text><text x="${r.X(0)-6}" y="${r.Y(1)+4}" font-size="12" fill="#3d5d66" text-anchor="end">1</text></svg>`};

// Tangente mobile
function tangente(el){
  const F=[{n:'x³ − 3x + 1',f:x=>x**3-3*x+1,d:x=>3*x*x-3,u:-1.7},{n:'x + 1/(x − 1)',f:x=>x+1/(x-1),d:x=>1-1/(x-1)**2,u:2.5,t:1}];
  const x=[-3.5,4.5],y=[-4,5.6],W=432,H=330,r=repere(x,y,W,H);let i=0,a=F[0].u;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="المنحنى ومماسه"></svg><div class="out fr"></div><div class="say" aria-live="polite"></div><label class="u0"><span>حرّك النقطة</span><input type="range" min="-3" max="4" step="0.1"></label><div class="pre fr">${F.map((f,k)=>`<button type="button" data-f="${k}">f(x) = ${f.n}</button>`).join('')}</div>`;
  const draw=()=>{
    const {f,d,t}=F[i],trou=t!=null&&Math.abs(a-t)<1e-9,m=trou?0:Math.round(d(a)*1e6)/1e6,b=trou?0:f(a),c=trou?'':m>0?'#7fe0c4':m<0?'#ff9d8a':'#ffd23f';
    $('svg',el).innerHTML=r.axes('#1d5567','#9cc5ce')+`<path d="${t!=null?r.trace(f,x[0],t-.01)+r.trace(f,t+.01,x[1]):r.trace(f,...x)}" fill="none" stroke="#fff" stroke-width="3"/>`+(trou?'':`<path d="${r.trace(v=>m*(v-a)+b,...x)}" stroke="${c}" stroke-width="3" fill="none"/><circle cx="${r.X(a)}" cy="${r.Y(b)}" r="8" fill="#f28c28"/>`)+`<text x="${r.X(1)}" y="${r.Y(0)+17}" fill="#cfe4e9" font-size="13" text-anchor="middle">1</text><text x="${r.X(0)-8}" y="${r.Y(1)+5}" fill="#cfe4e9" font-size="13" text-anchor="end">1</text>`;
    $('.out',el).innerHTML=[['x =',dec(a,1)],['f(x) =',trou?'—':dec(b,2)],['f ′(x) =',trou?'—':dec(m,2)]].map(k=>`<div><span>${k[0]}</span><b>${k[1]}</b></div>`).join('');
    $('.say',el).textContent=trou?'العدد 1 ليس في مجموعة التعريف.':m>0?'المماس يصعد: المشتقة موجبة.':m<0?'المماس ينزل: المشتقة سالبة.':'المماس أفقي: المشتقة تساوي صفرًا.';
    $('input',el).value=a;$$('[data-f]',el).forEach((q,k)=>q.setAttribute('aria-pressed',k===i));
  };
  el.addEventListener('click',e=>{const q=e.target.closest('[data-f]');if(q){i=+q.dataset.f;a=F[i].u;draw()}});
  $('input',el).addEventListener('input',e=>{a=+e.target.value;draw()});
  draw();
}

// Dichotomie : x³ + x − 1 = 0 sur [0 ; 1]
function dichotomie(el){
  const f=x=>x**3+x-1,x=[-.25,1.25],y=[-1.35,1.35],W=432,H=290,r=repere(x,y,W,H);let a=0,b=1,n=0;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="حصر حل المعادلة"></svg><div class="out fr"></div><div class="say" aria-live="polite"></div><div class="pre"><button type="button" data-p>قسّم المجال</button><button type="button" data-z>من البداية</button></div>`;
  const draw=()=>{
    $('svg',el).innerHTML=r.axes('#1d5567','#9cc5ce')+`<rect x="${r.X(a)}" y="0" width="${Math.max(2,r.X(b)-r.X(a))}" height="${H}" fill="#f28c28" opacity=".28"/><path d="${r.trace(f,...x)}" fill="none" stroke="#fff" stroke-width="3"/>${[a,b].map(v=>`<circle cx="${r.X(v)}" cy="${r.Y(f(v))}" r="5.5" fill="${f(v)<0?'#ff9d8a':'#7fe0c4'}"/>`).join('')}<text x="${r.X(1)}" y="${r.Y(0)+18}" fill="#cfe4e9" font-size="13" text-anchor="middle">1</text><text x="${r.X(1.2)}" y="${r.Y(-1.2)}" fill="#cfe4e9" font-size="15" text-anchor="end">f(x) = x³ + x − 1</text>`;
    $('.out',el).innerHTML=[['a =',dec(a,4)],['b =',dec(b,4)],['f(a) =',dec(f(a),3)],['f(b) =',dec(f(b),3)]].map(k=>`<div><span>${k[0]}</span><b>${k[1]}</b></div>`).join('');
    $('.say',el).textContent=!n?'f(a) سالب وf(b) موجب: الحل بين a وb.':`بعد ${n} ${n>2&&n<11?'مرات':'مرة'}: الحل محصور بين a وb.`;
    $('[data-p]',el).disabled=n>=8;
  };
  el.addEventListener('click',e=>{if(e.target.closest('[data-p]')){const m=(a+b)/2;f(m)<0?a=m:b=m;n++}else if(e.target.closest('[data-z]')){a=0;b=1;n=0}else return;draw()});
  draw();
}
window.CHARGE=c=>charge(c);window.FIGURES=z=>figures(z);
const ANIM={escalier,tangente,dichotomie,...OUTILS};

// Contenu des cahiers, chargé une seule fois par classe
const attente={};
const charge=async C=>{
  await(attente[C.f]??=new Promise((ok,ko)=>{const s=document.createElement('script');s.src=`lecons-${C.f}.js?v=41`;s.onload=ok;s.onerror=()=>{delete attente[C.f];s.remove();ko()};document.head.append(s)}));
  const L=LECONS[C.f],D=JSON.parse(JSON.stringify(L.ch[C.n]).replace(/\\u0002(\d+)\\u0003/g,(_,k)=>`<img class='fi' alt='رسم' data-fi='${k}'>`));
  Object.assign(C,D);if(window.TRAD)for(const x of C.cours)TRAD[x.ar.replace(/[\u2066-\u2069]/g,'')]=x.arf};
const figures=s=>$$('[data-fi]',s).forEach(i=>{const g=LECONS[i.closest('[data-f]').dataset.f].fig[i.dataset.fi];const w=parseFloat(g.match(/width="([\d.]+)/)[1])*1.5;i.width=Math.round(w);if(w>600){const d=document.createElement('div');d.className='tw';i.replaceWith(d);d.append(i);i.style.cssText='max-width:none;width:560px'}i.removeAttribute('data-fi');i.src='data:image/svg+xml,'+encodeURIComponent(g)});
for(const C of CHAPS){
  C.montre=v=>{C.v=v;if(C.cours){C.montre=batir(C);return C.montre(v)}
    if(!C.att){C.att=1;const s=$('#v-'+C.id);s.innerHTML=`<div class="top"><div class="w"><h1 class="fr">${C.fr}</h1><p>${C.ar}</p></div></div><div class="w"><p class="att">جاري فتح الدرس…</p></div>`;
      charge(C).then(()=>C.montre(C.v)).catch(()=>{C.att=0;$('.att',s).innerHTML='تعذر فتح الدرس. تأكد من الإنترنت ثم <a href="#'+C.id+'">أعد المحاولة</a>.';$('.att a',s).onclick=e=>{e.preventDefault();C.montre(C.v)}})}};
  const s=document.createElement('section');s.id='v-'+C.id;s.hidden=true;$('main').append(s);
}
// Un chapitre est construit à sa première ouverture
function batir(C){
  const {id,cours,qcm:Q,type:E}=C,KEY='ghaylani-'+id,s=$('#v-'+id);
  let st={q:0,e:[]};try{st={...st,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
  for(const b of E)if(b.tr)b.svg=courbe(b.tr);
  const T=[['cours','الدرس'],['qcm','أسئلة'],['type','تمارين']];
  s.innerHTML=`<div class="top"><div class="w"><h1 class="fr">${C.fr}</h1><p>${C.ar}</p><div class="bar"><i></i></div><p class="pgt"></p><nav class="tabs" aria-label="أقسام الفصل">${T.map(([k,t])=>`<a href="#${id}${k==='cours'?'':'-'+k}" data-o="${k}">${t}</a>`).join('')}</nav></div></div>
<div class="w cours" data-v="cours"><nav class="toc" aria-label="محتوى الدرس">${cours.map(x=>`<button type="button" data-s="${x.id}">${tx(x.fr)}</button>`).join('')}</nav><div>${cours.map(x=>`<section class="les" id="${id}-s-${x.id}"><h2>${tx(x.fr)}</h2><p class="idee"><b>الفكرة ببساطة:</b> <span>${x.ar}</span></p>${x.anim?`<div class="plan" data-anim="${x.anim}"></div>`:''}${x.b.map(b=>b.k?`<div class="c ex"><h3>Application</h3><div>${tx(b.t)}</div><details><summary>Voir la solution</summary><div>${tx(b.h)}</div></details></div>`:`<div class="c"><h3>${tx(b.t)}</h3><div>${tx(b.h)}</div></div>`).join('')}</section>`).join('')}<div class="next"><a class="btn" href="#${id}-qcm">انتهيت من الدرس، اختبر نفسك</a></div></div></div>
<div class="w qz" data-v="qcm" hidden></div>
<div class="w bac" data-v="type" hidden><h2>${C.simple?'تمارين بحلولها':'تمارين على نمط الباك'}</h2><p style="color:var(--mut)">${C.simple?'حاول وحدك أولًا، ثم افتح التلميح، ثم الحل.':'تمارين جديدة بحلولها. حاول وحدك أولًا، ثم افتح التلميح، ثم الحل.'}</p><div class="yrs t6"></div><article class="sj"></article></div>`;
  if(C.f){s.dataset.f=C.f;figures(s)}
  $$('[data-anim]',s).forEach(e=>ANIM[e.dataset.anim](e));
  const prog=()=>{const p=Math.round(50*st.q/Q.length+50*st.e.length/E.length);$('.bar i',s).style.width=p+'%';$('.pgt',s).textContent=`أنجزت ${p}% من الفصل: أفضل نتيجة ${st.q} من ${Q.length}، و${st.e.length} من ${E.length} تمارين`};
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{} prog()};
  const go=k=>document.getElementById(`${id}-s-${k}`).scrollIntoView({behavior:calme?'auto':'smooth'});
  $('.toc',s).addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)go(b.dataset.s)});

  const qz=$('.qz',s);let qi=0,res=[],dit;
  const dots=()=>`<div class="dots" aria-hidden="true">${Q.map((_,i)=>`<i class="${res[i]===undefined?'':res[i]?'g':'m'}"></i>`).join('')}</div>`;
  const quiz=()=>{
    if(qi>=Q.length){
      const n=res.filter(Boolean).length,rev=[...new Set(Q.filter((_,i)=>!res[i]).map(q=>q.s))],note=n*20/Q.length;if(dit!==res){dit=res;window.NOTER?.('quiz',id,note,{[C.fr]:[n,Q.length,id]})}if(n>st.q){st.q=n;save()}
      qz.innerHTML=dots()+`<h2>نتيجتك</h2><p class="sc">${note}/20</p><p>${n===Q.length?'ممتاز، كل الأجوبة صحيحة.':n>=.7*Q.length?'جيد. راجع ما أخطأت فيه، ثم انتقل إلى التمارين.':'راجع الدرس أولًا، ثم أعد المحاولة.'}</p>${rev.length?`<p style="margin-top:14px">للمراجعة:</p><div class="acts" style="margin-top:8px">${rev.map(k=>`<button class="btn b2" type="button" data-r="${k}">${tx(cours.find(c=>c.id===k).fr)}</button>`).join('')}</div>`:''}<div class="acts" style="margin-top:24px"><a class="btn" href="#${id}-type">التمارين</a><button class="btn b2" type="button" data-again>أعد الاختبار</button></div>${envoi(C.fr,C.cl,`${note}/20`)}`;remplir(qz);return}
    const q=Q[qi];
    qz.innerHTML=dots()+`<p class="n">السؤال ${qi+1} من ${Q.length}</p><div class="q fr">${tx(q.q)}</div><div class="a">${q.a.map((a,i)=>`<button type="button" data-a="${i}">${tx(a)}</button>`).join('')}</div><div aria-live="polite" class="fbk"></div>`;
  };
  qz.addEventListener('click',e=>{
    const a=e.target.closest('[data-a]'),r=e.target.closest('[data-r]');
    if(a&&res[qi]===undefined){const q=Q[qi],v=+a.dataset.a,ok=v===q.r;res[qi]=ok;$$('[data-a]',qz).forEach((b,i)=>{b.disabled=true;if(i===q.r)b.classList.add('ok');else if(i===v)b.classList.add('ko')});
      $('.dots',qz).outerHTML=dots();$('.fbk',qz).innerHTML=`<div class="fb"><b class="${ok?'g':'m'}">${ok?'صحيح':'غير صحيح'}</b><div class="fr">${tx(q.e)}</div><button class="btn" type="button" data-n>${qi+1<Q.length?'السؤال التالي':'أظهر النتيجة'}</button></div>`;$('[data-n]',qz).focus({preventScroll:true});$('.fb',qz).scrollIntoView({block:'nearest'})}
    else if(e.target.closest('[data-n]')){qi++;quiz()}
    else if(e.target.closest('[data-again]')){qi=0;res=[];quiz()}
    else if(r){location.hash=id;setTimeout(()=>go(r.dataset.r),60)}
  });

  let ty=0;const ch=$('.yrs',s),ar=$('.sj',s);
  const liste=()=>ch.innerHTML=E.map((_,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===ty}">${i+1}${st.e.includes(i)?'<small>أنجزته</small>':''}</button>`).join('');
  const exo=()=>{const b=E[ty];ar.innerHTML=`<header><h2>Exercice ${ty+1} : ${b.n}</h2>${b.pts?`<p class="meta">${b.pts}</p>`:''}</header>${corps(b,st.e.includes(ty),`${C.cl}، ${C.fr}، تمرين ${ty+1}`)}`};
  ch.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){ty=+b.dataset.i;liste();exo();ar.scrollIntoView({behavior:calme?'auto':'smooth'})}});
  ar.addEventListener('click',e=>{const b=e.target.closest('[data-ok]');if(b){const on=!st.e.includes(ty);st.e=on?[...st.e,ty]:st.e.filter(i=>i!==ty);save();liste();b.textContent=on?'أنجزته، ألغِ العلامة':'أنجزت هذا التمرين'}});

  const montre=b=>{const t=['qcm','type'].includes(b)?b:'cours';$$('[data-v]',s).forEach(x=>x.hidden=x.dataset.v!==t);$$('[data-o]',s).forEach(l=>l.dataset.o===t?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'))};
  quiz();liste();exo();prog();
  return montre;
}
})();
