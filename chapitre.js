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
const ANIM={escalier};

for(const C of CHAPS){
  const {id,cours,qcm:Q,type:E}=C,KEY='ghaylani-'+id,s=document.createElement('section');
  let st={q:0,e:[]};try{st={...st,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
  s.id='v-'+id;s.hidden=true;
  const T=[['cours','الدرس'],['qcm','أسئلة'],['type','تمارين']];
  s.innerHTML=`<div class="top"><div class="w"><h1 class="fr">${C.fr}</h1><p>${C.ar}</p><div class="bar"><i></i></div><p class="pgt"></p><nav class="tabs" aria-label="أقسام الفصل">${T.map(([k,t])=>`<a href="#${id}${k==='cours'?'':'-'+k}" data-o="${k}">${t}</a>`).join('')}</nav></div></div>
<div class="w cours" data-v="cours"><nav class="toc" aria-label="محتوى الدرس">${cours.map(x=>`<button type="button" data-s="${x.id}">${tx(x.fr)}</button>`).join('')}</nav><div>${cours.map(x=>`<section class="les" id="${id}-s-${x.id}"><h2>${tx(x.fr)}</h2><p class="idee"><b>الفكرة ببساطة:</b> <span>${x.ar}</span></p>${x.anim?`<div class="plan" data-anim="${x.anim}"></div>`:''}${x.b.map(b=>b.k?`<div class="c ex"><h3>Application</h3><div>${tx(b.t)}</div><details><summary>Voir la solution</summary><div>${tx(b.h)}</div></details></div>`:`<div class="c"><h3>${tx(b.t)}</h3><div>${tx(b.h)}</div></div>`).join('')}</section>`).join('')}<div class="next"><a class="btn" href="#${id}-qcm">انتهيت من الدرس، اختبر نفسك</a></div></div></div>
<div class="w qz" data-v="qcm" hidden></div>
<div class="w bac" data-v="type" hidden><h2>تمارين على نمط الباك</h2><p style="color:var(--mut)">تمارين جديدة بحلولها. حاول وحدك أولًا، ثم افتح التلميح، ثم الحل.</p><div class="yrs t6"></div><article class="sj"></article></div>`;
  $('main').append(s);
  $$('[data-anim]',s).forEach(e=>ANIM[e.dataset.anim](e));
  const prog=()=>{const p=Math.round(50*st.q/Q.length+50*st.e.length/E.length);$('.bar i',s).style.width=p+'%';$('.pgt',s).textContent=`أنجزت ${p}% من الفصل: أفضل نتيجة ${st.q} من ${Q.length}، و${st.e.length} من ${E.length} تمارين`};
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{} prog()};
  const go=k=>document.getElementById(`${id}-s-${k}`).scrollIntoView({behavior:calme?'auto':'smooth'});
  $('.toc',s).addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)go(b.dataset.s)});

  const qz=$('.qz',s);let qi=0,res=[];
  const dots=()=>`<div class="dots" aria-hidden="true">${Q.map((_,i)=>`<i class="${res[i]===undefined?'':res[i]?'g':'m'}"></i>`).join('')}</div>`;
  const quiz=()=>{
    if(qi>=Q.length){
      const n=res.filter(Boolean).length,rev=[...new Set(Q.filter((_,i)=>!res[i]).map(q=>q.s))],note=n*20/Q.length;if(n>st.q){st.q=n;save()}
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
  const exo=()=>{const b=E[ty];ar.innerHTML=`<header><h2>Exercice ${ty+1} : ${b.n}</h2><p class="meta">${b.pts}</p></header>${corps(b,st.e.includes(ty),`${C.cl}، ${C.fr}، تمرين ${ty+1}`)}`};
  ch.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){ty=+b.dataset.i;liste();exo();ar.scrollIntoView({behavior:calme?'auto':'smooth'})}});
  ar.addEventListener('click',e=>{const b=e.target.closest('[data-ok]');if(b){const on=!st.e.includes(ty);st.e=on?[...st.e,ty]:st.e.filter(i=>i!==ty);save();liste();b.textContent=on?'أنجزته، ألغِ العلامة':'أنجزت هذا التمرين'}});

  C.montre=b=>{const t=['qcm','type'].includes(b)?b:'cours';$$('[data-v]',s).forEach(x=>x.hidden=x.dataset.v!==t);$$('[data-o]',s).forEach(l=>l.dataset.o===t?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'))};
  quiz();liste();exo();prog();
}
})();
