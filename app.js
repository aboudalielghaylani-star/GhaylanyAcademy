{
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const MAC={"\\ii": "\\mathrm{i}", "\\ee": "\\mathrm{e}", "\\pv": "\\,;\\,", "\\RR": "\\mathbb{R}", "\\CC": "\\mathbb{C}", "\\vv": "\\overrightarrow{#1}", "\\abs": "\\left|#1\\right|", "\\Oij": "(O\\,;\\,\\vec\\imath,\\vec\\jmath)", "\\sys": "\\left\\{\\begin{aligned}&#1\\\\&#2\\end{aligned}\\right.", "\\dd": "\\,\\mathrm{d}x", "\\limx": "\\lim\\limits_{x\\to #1}", "\\limn": "\\lim\\limits_{n\\to+\\infty}", "\\Ouv": "(O\\,;\\,\\vec u,\\vec v)", "\\NN": "\\mathbb N", "\\ZZ": "\\mathbb Z", "\\QQ": "\\mathbb Q", "\\DD": "\\mathbb D", "\\D": "\\mathbb D", "\\Cc": "\\mathcal C", "\\Pp": "\\mathcal P", "\\ang": "\\widehat{#1}", "\\arc": "\\overset{\\frown}{#1}", "\\norme": "\\lVert #1\\rVert", "\\para": "\\mathbin{/\\!/}", "\\co": "\\begin{pmatrix}#1\\\\#2\\end{pmatrix}", "\\mat": "\\begin{pmatrix}#1\\end{pmatrix}", "\\dt": "\\begin{vmatrix}#1\\end{vmatrix}", "\\syst": "\\left\\{\\begin{aligned}#1\\end{aligned}\\right.", "\\li": "\\lim\\limits_{#1}", "\\pinf": "+\\infty", "\\minf": "-\\infty", "\\Df": "\\mathcal D_f", "\\Cf": "\\mathcal C_f", "\\card": "\\operatorname{card}", "\\pgcd": "\\operatorname{PGCD}", "\\ppcm": "\\operatorname{PPCM}", "\\cotan": "\\operatorname{cotan}", "\\barr": "\\operatorname{bar}\\{#1\\pv#2\\}", "\\barrr": "\\operatorname{bar}\\{#1\\pv#2\\pv#3\\}", "\\um": "\\text{ #1}", "\\MRU": "\\text{ MRU}", "\\ssi": "\\iff", "\\imp": "\\Longrightarrow", "\\nul": "\\vec 0", "\\res": "\\boxed{#1}", "\\rep": "\\boldsymbol{#1}", "\\bari": "\\operatorname{bar}\\begin{array}{c|c|c}#1\\\\\\hline #2\\end{array}", "\\bard": "\\operatorname{bar}\\begin{array}{c|c}#1\\\\\\hline #2\\end{array}", "\\rap": "\\dfrac{#1}{#2}", "\\og": "\\text{«}", "\\fg": "\\text{»}", "\\dg": "\\,{}^\\circ\\text{C}"};
const K=(t,d)=>{try{return katex.renderToString(t,{displayMode:d,throwOnError:false,macros:{...MAC}})}catch{return `<code>${t}</code>`}};
const tx=s=>s.split(/(\$[^$]*\$|<[^>]*>)/).map((m,i)=>i%2?m:m.replace(/ (?=[?:;!])/g,'\u00a0')).join('').replace(/\$\$([\s\S]+?)\$\$/g,(_,t)=>K(t,true)).replace(/\$([^$]+)\$([.,;)]?)/g,(_,t,p)=>p&&t.length<24?`<span class="nw">${K(t,false)}${p}</span>`:K(t,false)+p);

// WhatsApp : résultat, erreur, partage
const wa=t=>'https://wa.me/22227144303?text='+encodeURIComponent('السلام عليكم أستاذ، '+t);
const erreur=t=>`<a class="er" href="${wa('وجدت خطأ في هذا التمرين: '+t+'. الخطأ هو: ')}">بلّغ عن خطأ</a>`;
let nom='';try{nom=localStorage.getItem('ghaylani-nom')||''}catch{}
const envoi=(ch,cl,n)=>`<form class="env" data-m="${ch}|${cl}|${n}"><label for="nom-${cl}">أرسل نتيجتك إلى الأستاذ</label><div><input id="nom-${cl}" autocomplete="name" maxlength="60" placeholder="اسمك الكامل"><a class="btn" href="#">أرسل على واتساب</a></div></form>`;
const lien=f=>{const [ch,cl,n]=f.dataset.m.split('|'),v=$('input',f).value.trim();$('a',f).href=v?wa(`أنا ${v}، من قسم ${cl}. نتيجتي في اختبار ${ch}: ${n}.`):'#'};
const remplir=p=>$$('.env',p).forEach(f=>{$('input',f).value=nom;lien(f)});
document.addEventListener('input',e=>{const f=e.target.closest('.env');if(f){nom=e.target.value;try{localStorage.setItem('ghaylani-nom',nom)}catch{}lien(f)}});
document.addEventListener('submit',e=>{if(e.target.matches('.env')){e.preventDefault();$('a',e.target).click()}});
document.addEventListener('click',e=>{const l=e.target.closest('.env a');if(l&&l.getAttribute('href')==='#'){e.preventDefault();$('input',l.closest('form')).focus()}});

// Progression gardée sur ce téléphone
const KEY='ghaylani-v1'; let st={qcm:0,bac:[]};
try{st={...st,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{} prog()};
const prog=()=>{const p=Math.round(50*st.qcm/QCM.length+50*st.bac.length/BAC.length);$('#pg').style.width=p+'%';$('#pgt').textContent=`أنجزت ${p}% من الفصل: أفضل نتيجة ${st.qcm} من ${QCM.length}، و${st.bac.length} من ${BAC.length} تمارين باك`};

// Plan complexe interactif
const U=36,W=432,Ht=324,CX=W/2,CY=Ht/2;
const sx=x=>CX+x*U, sy=y=>CY-y*U;
const grid=()=>{let g='';for(let i=-6;i<=6;i++)g+=`<path d="M${sx(i)} 0V${Ht}"/>`;for(let i=-4;i<=4;i++)g+=`<path d="M0 ${sy(i)}H${W}"/>`;return `<g stroke="#1d5567">${g}</g><path d="M0 ${CY}H${W}M${CX} 0V${Ht}" stroke="#9cc5ce" stroke-width="1.6"/>`};
const num=v=>String(Math.round(v*100)/100).replace('.',',').replace('-','−');
// Valeurs exactes quand elles sont connues, sinon arrondies avec ≈
const EX=[[Math.sqrt(3),'√3'],[Math.sqrt(3)/2,'√3/2'],[Math.SQRT1_2,'√2/2'],[.5,'1/2']];
const val=v=>{const e=EX.find(e=>Math.abs(Math.abs(v)-e[0])<1e-9);return e?(v<0?'−':'')+e[1]:Math.abs(v*2-Math.round(v*2))<1e-9?num(v):'≈ '+num(v)};
const cart=v=>Math.abs(Math.abs(v)-Math.sqrt(3))<1e-9?(v<0?'−√3':'√3'):num(v);
const rac=m2=>{const n=Math.round(m2);if(Math.abs(m2-n)>1e-9)return '≈ '+num(Math.sqrt(m2));let k=1;for(let i=2;i*i<=n;i++)if(n%(i*i)===0)k=i;const r=n/k/k;return n===0?'0':r===1?`${k}`:(k>1?k:'')+'√'+r};
const alg=(x,y)=>{const i=Math.abs(y)===1?'i':(cart(Math.abs(y))==='√3'?'i√3':num(Math.abs(y))+'i');return !y?cart(x):!x?(y<0?'−':'')+i:cart(x)+(y<0?' − ':' + ')+i};
const ANG={0:'0',30:'π/6',45:'π/4',60:'π/3',90:'π/2',120:'2π/3',135:'3π/4',150:'5π/6',180:'π'};
function plan(el){
  const mode=el.dataset.plan, s3=Math.sqrt(3), pre=[['1+i',1,1],['−1+i√3',-1,s3],['−2−2i',-2,-2],['√3−i',s3,-1]];
  let x=-1,y=s3;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${Ht}" role="slider" tabindex="0" aria-label="النقطة M في المستوي المركب، حرّكها بالإصبع أو بالأسهم" aria-valuenow="0"></svg><div class="out fr"></div><div class="say"></div><div class="pre fr">${pre.map((p,i)=>`<button type="button" data-i="${i}">${p[0]}</button>`).join('')}</div>`;
  const svg=$('svg',el);
  const draw=()=>{
    const m=Math.hypot(x,y), d=Math.round(Math.atan2(y,x)*180/Math.PI*10)/10, a=Math.atan2(y,x), R=30;
    const arc=m?`<path d="M${sx(0)+R} ${CY}A${R} ${R} 0 0 ${y<0?1:0} ${CX+R*Math.cos(a)} ${CY-R*Math.sin(a)}" fill="none" stroke="#f28c28" stroke-width="3"/><text x="${CX+48*Math.cos(a/2)}" y="${CY-48*Math.sin(a/2)+5}" fill="#ffb066" text-anchor="middle" font-size="17" font-style="italic">θ</text>`:'';
    svg.innerHTML=grid()+`<text x="${sx(1)}" y="${CY+18}" fill="#cfe4e9" font-size="14" text-anchor="middle">1</text><text x="${CX-10}" y="${sy(1)+5}" fill="#cfe4e9" font-size="14" text-anchor="middle">i</text><text x="${CX-12}" y="${CY+18}" fill="#cfe4e9" font-size="14" text-anchor="middle">O</text>
    <path d="M${sx(x)} ${CY}V${sy(y)}H${CX}" fill="none" stroke="#9cc5ce" stroke-dasharray="5 5"/>${mode==='alg'?`<path d="M${CX} ${CY}L${sx(x)} ${sy(-y)}" stroke="#7fb4c0" stroke-width="2" stroke-dasharray="3 5"/><circle cx="${sx(x)}" cy="${sy(-y)}" r="6" fill="#7fb4c0"/><text x="${sx(x)+(x<0?-12:12)}" y="${sy(-y)+5}" fill="#cfe4e9" font-size="15" text-anchor="${x<0?'end':'start'}">M′</text>`:arc}
    <path d="M${CX} ${CY}L${sx(x)} ${sy(y)}" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><circle cx="${sx(x)}" cy="${sy(y)}" r="22" fill="#f28c28" opacity=".25"/><circle cx="${sx(x)}" cy="${sy(y)}" r="10" fill="#f28c28"/><text x="${sx(x)+(x<0?-18:18)}" y="${sy(y)-14}" fill="#fff" font-size="19" font-weight="700" text-anchor="${x<0?'end':'start'}">M</text>`;
    const n=ANG[Math.abs(Math.round(d))]&&Math.abs(d-Math.round(d))<.06?(d<0?'−':'')+ANG[Math.abs(Math.round(d))]:null;
    const cells=mode==='alg'?[['Re(z) =',cart(x)],['Im(z) =',cart(y)],['z =',alg(x,y)],['z̄ =',alg(x,-y)]]:[['z =',alg(x,y)],['|z| =',rac(x*x+y*y)],['θ =',m?(n||'≈ '+num(d)+'°'):'—'],['cos θ =',m?val(x/m):'—'],['sin θ =',m?val(y/m):'—']];
    $('.out',el).innerHTML=cells.map(c=>`<div><span>${c[0]}</span><b>${c[1]}</b></div>`).join('');
    $('.say',el).textContent=mode==='alg'?'النقطة \u2066M′\u2069 هي نقطة المرافق: متناظرة مع M بالنسبة للمحور الأفقي.':!m?'العدد 0 ليس له argument.':!y?(x>0?'z حقيقي موجب: ‎θ = 0':'z حقيقي سالب: ‎θ = π'):!x?'z تخيلي صرف: الزاوية قائمة.':x>0?(y>0?'‎cos موجب وsin موجب: ‎θ = α':'‎cos موجب وsin سالب: ‎θ = −α'):(y>0?'‎cos سالب وsin موجب: ‎θ = π − α':'‎cos سالب وsin سالب: ‎θ = α − π');
    svg.setAttribute('aria-valuetext','z = '+alg(x,y)); svg.setAttribute('aria-valuenow',num(m).replace(',','.'));
  };
  const lim=(v,m)=>Math.max(-m,Math.min(m,v));
  const mv=e=>{const b=svg.getBoundingClientRect(),k=W/b.width;x=lim(Math.round(((e.clientX-b.left)*k-CX)/U*2)/2,5);y=lim(Math.round((CY-(e.clientY-b.top)*k)/U*2)/2,4);draw()};
  let on=false;
  svg.addEventListener('pointerdown',e=>{on=true;try{svg.setPointerCapture(e.pointerId)}catch{} mv(e)});
  svg.addEventListener('pointermove',e=>on&&mv(e));
  for(const t of['pointerup','pointercancel'])svg.addEventListener(t,()=>on=false);
  svg.addEventListener('keydown',e=>{const d={ArrowLeft:[-.5,0],ArrowRight:[.5,0],ArrowUp:[0,.5],ArrowDown:[0,-.5]}[e.key];if(d){e.preventDefault();x=lim(Math.round((x+d[0])*2)/2,5);y=lim(Math.round((y+d[1])*2)/2,4);draw()}});
  el.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){[,x,y]=pre[b.dataset.i];draw()}});
  draw();
}

// Figure fixe : points, droites ax+by=c, cercles
function fig(f){
  let a=0,b=0,c=0,d=0;const inc=(x,y)=>{a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);d=Math.max(d,y)};
  Object.values(f.P).forEach(p=>inc(...p));f.C.forEach(([x,y,r])=>{inc(x-r,y-r);inc(x+r,y+r)});a-=1;b+=1;c-=1;d+=1;
  const u=40,X=x=>(x-a)*u,Y=y=>(d-y)*u,w=(b-a)*u,h=(d-c)*u;let g='';
  for(let i=Math.ceil(a);i<=b;i++)g+=`<path d="M${X(i)} 0V${h}"/>`;for(let i=Math.ceil(c);i<=d;i++)g+=`<path d="M0 ${Y(i)}H${w}"/>`;
  let s=`<g stroke="var(--line)" opacity=".7">${g}</g><path d="M0 ${Y(0)}H${w}M${X(0)} 0V${h}" stroke="var(--mut)" stroke-width="2"/><g fill="var(--mut)" font-size="16"><text x="${X(0)-14}" y="${Y(0)+18}">O</text><text x="${X(1)-4}" y="${Y(0)+18}">1</text><text x="${X(0)-14}" y="${Y(1)+6}">i</text></g>`;
  f.L.forEach(([p,q,r,n])=>{const at=q?[[a,(r-p*a)/q],[b,(r-p*b)/q]]:[[r/p,c],[r/p,d]];
    let lab=null,top=-1;const N=Math.hypot(p,q),pts=[...Object.values(f.P),...Object.values(f.P).map(v=>[v[0]+.4,v[1]+.4])];
    for(let t=.02;t<1;t+=.02)for(const k of[.45,-.45]){const x=at[1][0]+(at[0][0]-at[1][0])*t+k*p/N,y=at[1][1]+(at[0][1]-at[1][1])*t+k*q/N;if(x<a+.4||x>b-.4||y<c+.4||y>d-.4)continue;
      const g=Math.min(1,...pts.map(v=>Math.hypot(v[0]-x,v[1]-y)),...f.C.map(v=>1.6*Math.abs(Math.hypot(v[0]-x,v[1]-y)-v[2])),1.6*Math.abs(x),1.6*Math.abs(y));if(g>top+1e-6){top=g;lab=[x,y]}}
    s+=`<path d="M${X(at[0][0])} ${Y(at[0][1])}L${X(at[1][0])} ${Y(at[1][1])}" stroke="light-dark(#0f7288,#6fcbe0)" stroke-width="3"/>`;if(lab&&n)s+=`<text text-anchor="middle" x="${X(lab[0])}" y="${Y(lab[1])+7}" fill="light-dark(#0f7288,#6fcbe0)" font-size="20" font-weight="700">${n}</text>`});
  f.C.forEach(([x,y,r,n])=>{s+=`<circle cx="${X(x)}" cy="${Y(y)}" r="${r*u}" fill="none" stroke="#f28c28" stroke-width="3"/><path d="M${X(x)-5} ${Y(y)}h10M${X(x)} ${Y(y)-5}v10" stroke="#f28c28" stroke-width="2"/>`;const g=[...Array(24)].map((_,i)=>{const t=i*Math.PI/12,q=[x+(r+.45)*Math.cos(t),y+(r+.45)*Math.sin(t)],near=[...Object.values(f.P),[0,0],[1,0],[0,1]].map(p=>Math.hypot(p[0]-q[0],p[1]-q[1])),ln=f.L.map(l=>Math.abs(l[0]*q[0]+l[1]*q[1]-l[2])/Math.hypot(l[0],l[1]));return[Math.min(...near,...ln),q]}).sort((a,b)=>b[0]-a[0])[0][1];if(n)s+=`<text text-anchor="middle" x="${X(g[0])}" y="${Y(g[1])+7}" fill="var(--ort)" font-size="20" font-weight="700">${n}</text>`});
  const P=f.P;if(P.A&&P.B&&P.C)s+=`<path d="M${['A','B','C'].map(k=>X(P[k][0])+' '+Y(P[k][1])).join('L')}Z" fill="var(--ink)" opacity=".1"/>`;
  for(const[k,[x,y]]of Object.entries(P))s+=`<circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="${f.x.includes(k)?'var(--bg)':'var(--ink)'}" stroke="var(--ink)" stroke-width="2.5"/><text x="${X(x)+10}" y="${Y(y)-10}" fill="var(--ink)" font-size="20" font-weight="700" stroke="var(--bg)" stroke-width="4" paint-order="stroke">${k}</text>`;
  return `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${Math.min(w,440)}px;max-height:460px;display:block;margin-inline:auto" role="img" aria-label="Figure : points ${Object.keys(P).join(', ')} et ensembles de points"><svg width="${w}" height="${h}">${s}</svg></svg>`;
}

// Accueil

// Cours
$('#toc').innerHTML=COURS.map(s=>`<button type="button" data-s="${s.id}">${tx(s.fr)}</button>`).join('');
$('#les').innerHTML=COURS.map(s=>`<section class="les" id="s-${s.id}"><h2>${tx(s.fr)}</h2><p class="idee"><b>الفكرة ببساطة:</b> ${s.ar}</p>${s.plan?`<div class="plan" data-plan="${s.plan}"></div>`:''}${s.b.map(b=>b.k==='ex'?`<div class="c ex"><h3>Application</h3><div>${tx(b.t)}</div><details><summary>Voir la solution</summary><div>${tx(b.h)}${b.fig?fig(b.fig):''}</div></details></div>`:`<div class="c"><h3>${b.k==='def'?'Définition : ':''}${tx(b.t)}</h3><div>${tx(b.h)}</div></div>`).join('')}</section>`).join('');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const goS=id=>$('#s-'+id)?.scrollIntoView({behavior:calm?'auto':'smooth'});
$('#toc').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)goS(b.dataset.s)});

// QCM
const qz=$('#t-qcm');let qi=0,res=[],ditq;
const dots=()=>`<div class="dots" aria-hidden="true">${QCM.map((_,i)=>`<i class="${res[i]===undefined?'':res[i]?'g':'m'}"></i>`).join('')}</div>`;
function quiz(){
  if(qi>=QCM.length){const n=res.filter(Boolean).length;if(ditq!==res){ditq=res;window.NOTER?.('quiz','complexes',2*n,{'Nombres complexes':[n,QCM.length,'complexes']})}if(n>st.qcm){st.qcm=n;save()}
    const rev=[...new Set(QCM.filter((_,i)=>!res[i]).map(q=>q.s))];
    qz.innerHTML=dots()+`<h2>نتيجتك</h2><p class="sc">${n}/${QCM.length}</p><p>${n===QCM.length?'ممتاز، كل الأجوبة صحيحة. انتقل إلى تمارين الباك.':n>=7?'جيد. راجع ما أخطأت فيه، ثم انتقل إلى تمارين الباك.':'راجع الدرس أولًا، ثم أعد المحاولة.'}</p>${rev.length?`<p style="margin-top:14px">للمراجعة:</p><div class="acts" style="margin-top:8px">${rev.map(s=>`<button class="btn b2" type="button" data-r="${s}">${tx(COURS.find(c=>c.id===s).fr)}</button>`).join('')}</div>`:''}<div class="acts" style="margin-top:24px"><a class="btn" href="#complexes-bac">تمارين الباك</a><button class="btn b2" type="button" data-again>أعد الاختبار</button></div>${envoi('Nombres complexes','7D',`${n}/${QCM.length}`)}`;remplir(qz);return}
  const q=QCM[qi];
  qz.innerHTML=dots()+`<p class="n">السؤال ${qi+1} من ${QCM.length}</p><div class="q fr">${tx(q.q)}</div><div class="a">${q.a.map((a,i)=>`<button type="button" data-a="${i}">${tx(a)}</button>`).join('')}</div><div aria-live="polite" id="fb"></div>`;
}
qz.addEventListener('click',e=>{
  const a=e.target.closest('[data-a]'),r=e.target.closest('[data-r]');
  if(a&&res[qi]===undefined){const q=QCM[qi],i=+a.dataset.a;res[qi]=i===q.c;$$('[data-a]',qz).forEach((b,j)=>{b.disabled=true;if(j===q.c)b.className='ok';else if(j===i)b.className='ko'});
    $('.dots',qz).outerHTML=dots();
    $('#fb').innerHTML=`<div class="fb"><b class="${res[qi]?'g':'m'}">${res[qi]?'صحيح':'خطأ، الجواب الصحيح باللون الأخضر'}</b><div class="fr">${tx(q.e)}</div><button class="btn" type="button" data-n>${qi+1<QCM.length?'السؤال التالي':'النتيجة'}</button></div>`;$('[data-n]',qz).focus({preventScroll:true})}
  else if(e.target.closest('[data-n]')){qi++;quiz()}
  else if(e.target.closest('[data-again]')){qi=0;res=[];quiz()}
  else if(r){location.hash='complexes';show();goS(r.dataset.r)}
});

// Bac
$('#fq').innerHTML=[['مجموعات النقط',10],['معادلة من الدرجة الثالثة',9],['طبيعة مثلث',9],['قوى عدد مركب',9],['متوازي أضلاع',8]].map(([t,n])=>`<div><span>${t}</span><u><i style="width:${n*10}%"></i></u><b>${n}/10</b></div>`).join('');
let yr=BAC[0].y;
const years=()=>$('#yrs').innerHTML=BAC.map(b=>`<button type="button" data-y="${b.y}" aria-pressed="${b.y===yr}">${b.y}${st.bac.includes(b.y)?'<small>أنجزته</small>':''}</button>`).join('');
const leaf=q=>`<div class="h"><details class="hi"><summary>Indice</summary><div class="in">${Array.isArray(q.i)?`<span class="sar">${tx(q.i[0])}</span><span class="sfr">${tx(q.i[1])}</span>`:tx(INDICES[q.i]||q.i)}</div></details><details><summary>Solution</summary><div class="in">${tx(q.s)}</div></details></div>`;
const pt=q=>q.p?` <span class="pt">${q.p} pt</span>`:'';
const corps=(b,ok,ou)=>`<div class="${b.fig||b.svg?'g2':'g1'}"><div>${b.intro?`<p>${tx(b.intro)}</p>`:''}${b.note?`<p class="avis"><b>À noter :</b> ${tx(b.note)}</p>`:''}${b.q.map((q,i)=>`<div class="Q"><p><b class="n">${i+1}.</b>${tx(q.t)}${pt(q)}</p>${q.q?q.q.map((s,j)=>`<div class="sq"><p><b>${'abcdef'[j]})</b>${tx(s.t)}${pt(s)}</p>${leaf(s)}</div>`).join(''):leaf(q)}</div>`).join('')}<div class="done"><button class="btn" type="button" data-ok>${ok?'أنجزته، ألغِ العلامة':'أنجزت هذا التمرين'}</button>${erreur(ou)}</div></div>${b.fig||b.svg?`<div class="fig"><details><summary>أظهر الشكل</summary>${b.svg||fig(b.fig)}</details></div>`:''}</div>`;
function sujet(){
  const b=BAC.find(x=>x.y===yr);
  $('#sj').innerHTML=`<header><h2>Bac D ${b.y}, exercice ${b.ex}</h2><p class="meta">Session normale, ${b.pts}</p></header>${corps(b,st.bac.includes(yr),`7D، Nombres complexes، Bac ${yr}`)}`;
}
// Exercices type Bac
st.type??=[];let ty=0;
const types=()=>$('#tys').innerHTML=TYPE.map((b,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===ty}">${i+1}${st.type.includes(i)?'<small>أنجزته</small>':''}</button>`).join('');
const type=()=>{const b=TYPE[ty];$('#tj').innerHTML=`<header><h2>Exercice ${ty+1} : ${b.n}</h2><p class="meta">${b.pts}</p></header>${corps(b,st.type.includes(ty),`7D، Nombres complexes، تمرين ${ty+1}`)}`};
$('#tys').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){ty=+b.dataset.i;types();type();$('#tj').scrollIntoView({behavior:calm?'auto':'smooth'})}});
$('#tj').addEventListener('click',e=>{const b=e.target.closest('[data-ok]');if(b){const on=!st.type.includes(ty);st.type=on?[...st.type,ty]:st.type.filter(i=>i!==ty);save();types();b.textContent=on?'أنجزته، ألغِ العلامة':'أنجزت هذا التمرين'}});
$('#yrs').addEventListener('click',e=>{const b=e.target.closest('[data-y]');if(b){yr=+b.dataset.y;years();sujet();$('#sj').scrollIntoView({behavior:calm?'auto':'smooth'})}});
$('#sj').addEventListener('click',e=>{if(e.target.closest('[data-ok]')){st.bac=st.bac.includes(yr)?st.bac.filter(y=>y!==yr):[...st.bac,yr];save();years();$('#sj [data-ok]').textContent=st.bac.includes(yr)?'أنجزته، ألغِ العلامة':'أنجزت هذا التمرين'}});

// Sujets complets
const SY=SUJETS.map(s=>s.y);let sy2=SY[0];
function complet(){
  const s=SUJETS.find(x=>x.y===sy2);
  $('#yr2').innerHTML=SY.map(y=>`<a href="#sujets-${y}"${y===sy2?' aria-current="page"':''}>${y}</a>`).join('');
  $('#full').innerHTML=`<h2>Baccalauréat D ${s.y}</h2><p class="meta">Session normale. Durée : 4 h. Coefficient : 6</p>${s.e.map(e=>`<section class="exo"><h3>Exercice ${e.n}${e.p?` <span class="pt">${e.p}</span>`:''}</h3><p class="meta">${e.c.map(c=>CHAP[c]).join(', ')}</p><div>${tx(e.h)}</div>${e.c.includes(1)?`<p class="cor"><a class="btn" href="#complexes-bac" data-cy="${s.y}">الحل مع التلميحات</a></p>`:''}</section>`).join('')}`;
}
$('#full').addEventListener('click',e=>{const a=e.target.closest('[data-cy]');if(a){yr=+a.dataset.cy;years();sujet()}});

// Navigation
let cur='';
function show(){
  const h=location.hash.slice(1), su=h.startsWith('sujets'), ch=h.startsWith('complexes'), t=h.split('-')[1]||'cours';
  if(su){const y=+h.split('-')[1];sy2=SY.includes(y)?y:SY[0];complet()}
  if(ch)for(const k of['cours','qcm','type','bac']){$('#t-'+k).hidden=k!==t;const a=$(`[data-t=${k}]`);k===t?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')}
  if(cur!==h){const same=su&&cur.startsWith('sujets');cur=h;if(su||ch)same?$('#full').scrollIntoView():scrollTo(0,0)}
}
addEventListener('hashchange',show);
$$('[data-plan]').forEach(plan);quiz();years();sujet();types();type();prog();show();
window.GH={$,$$,tx,fig,corps,envoi,remplir,erreur,snap:()=>({qi,res,yr}),back:d=>{if(d?.res){qi=d.qi;res=d.res;yr=d.yr;quiz();years();sujet()}}};
}
