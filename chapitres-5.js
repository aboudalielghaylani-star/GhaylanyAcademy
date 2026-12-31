// Chapitres de 5C et 5D, et leurs outils interactifs
{
const {$,$$,tx}=GH,W=432,O='#f28c28',BL='#7fd4e6',JA='#ffd166',PA='#cfe4e9',GR='#1d5567',AX='#9cc5ce';
const nb=v=>String(Math.round(v*100)/100).replace('-','−').replace('.',','),deux=(a,f)=>`<span class="sar">${a}</span><span class="sfr">${f}</span>`;
const terme=(c,l,d)=>c===0?'':(d?(c<0?'−':''):(c<0?' − ':' + '))+(Math.abs(c)===1&&l?'':nb(Math.abs(c)))+l;
const poly=C=>{let s='';C.forEach((c,i)=>{const n=C.length-1-i;s+=terme(c,n>1?'x'+'⁰¹²³⁴'[n]:n?'x':'',!s)});return s||'0'};
const carr=(H,m,ar)=>`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${ar}"${m?' style="touch-action:none"':''}></svg>`;
const dis=(x,y,t,c=PA,s=17,a='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${s}" font-weight="700" text-anchor="${a}">${t}</text>`;
const fleche=(x1,y1,x2,y2,c)=>{const d=Math.hypot(x2-x1,y2-y1);if(d<3)return'';const u=(x2-x1)/d,v=(y2-y1)/d,p=(k,l)=>`${x2-k*u+l*v} ${y2-k*v-l*u}`;return`<path d="M${x1} ${y1}L${p(8,0)}" stroke="${c}" stroke-width="3"/><path d="M${p(13,6)}L${x2} ${y2}L${p(13,-6)}Z" fill="${c}"/>`};
const pas=(n,v,k)=>`<div><button type="button" data-d="${k}" aria-label="${n} −">−</button><b>${n} = ${nb(v)}</b><button type="button" data-u="${k}" aria-label="${n} +">+</button></div>`;

// Tableau de Horner
function horner(el){
  const P=[[1,-2,-5,6],[1,-3,-4,12],[2,-3,-11,6]];let i=0,a=2;
  el.innerHTML=`<div class="qn"></div><table class="gr fr"></table><div class="res fr" aria-live="polite"></div><div class="say" aria-live="polite"></div><label class="u0"><span>${deux('اختر العدد','Choisis le nombre')}</span><input type="range" min="-4" max="4" step="1"></label><div class="pre fr">${P.map((_,k)=>`<button type="button" data-f="${k}">P${'₁₂₃'[k]}</button>`).join('')}</div>`;
  const draw=()=>{const C=P[i],B=[];C.forEach((c,k)=>B.push(k?c+a*B[k-1]:c));const r=B.at(-1),Q=B.slice(0,-1),f=a?`(x ${a<0?'+':'−'} ${Math.abs(a)})`:'x';
    $('.qn',el).innerHTML=`<span class="fr" style="font-size:.8em">P(x) = ${poly(C)}</span>`;
    $('.gr',el).innerHTML=`<tr><th></th>${C.map(c=>`<td>${nb(c)}</td>`).join('')}</tr><tr><th style="color:${JA};font-weight:700">${nb(a)}</th><td></td>${Q.map(q=>`<td style="color:${BL}">${nb(a*q)}</td>`).join('')}</tr><tr><th></th>${Q.map(q=>`<td class="c1">${nb(q)}</td>`).join('')}<td class="${r?'c2':'c3'}">${nb(r)}</td></tr>`;
    $('.res',el).innerHTML=`<b>P(x) = ${f}(${poly(Q)})${r?terme(r,''):''}</b>`;
    $('.say',el).innerHTML=r?deux(`الباقي P(${nb(a)}) = ${nb(r)}: هذا العدد ليس جذرا.`,`Le reste est P(${nb(a)}) = ${nb(r)} : ce nombre n'est pas une racine.`):deux('الباقي 0: وجدت جذرا، وتحلل كثير الحدود.','Le reste est 0 : tu as trouvé une racine, et P est factorisé.');
    $('input',el).value=a;$$('[data-f]',el).forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
  el.addEventListener('input',e=>{a=+e.target.value;draw()});el.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){i=+b.dataset.f;draw()}});draw();
}

// Signe du trinôme
function trinome(el){
  let v=[1,-2,-3];const H=290,X=x=>216+x*36,Y=y=>150-y*16,lim=[[-3,3],[-6,6],[-6,6]];
  el.innerHTML=carr(H,0,'منحنى ثلاثي الحدود وإشارته')+`<div class="res fr" aria-live="polite"></div><div class="say" aria-live="polite"></div><div class="pas fr" style="grid-template-columns:minmax(0,1fr)"></div>`;
  const draw=()=>{const[a,b,c]=v,f=x=>a*x*x+b*x+c,D=b*b-4*a*c,s=Math.sqrt(Math.max(0,D)),R=D>0?[(-b-s)/2/a,(-b+s)/2/a].sort((x,y)=>x-y):D===0?[-b/2/a]:[];
    let g='';for(let k=-6;k<=6;k++)g+=`M${X(k)} 0V${H}`;for(let k=-8;k<=8;k+=2)g+=`M0 ${Y(k)}H${W}`;
    let d='';for(let k=0;k<=240;k++){const x=-6+k/20;d+=`${k?'L':'M'}${X(x).toFixed(1)} ${Math.max(-60,Math.min(H+60,Y(f(x)))).toFixed(1)}`}
    const B=[-6,...R.filter(x=>Math.abs(x)<6),6];
    const z=B.slice(1).map((q,k)=>{const p=B[k],m=(p+q)/2,o=f(m)>0;return`<path d="M${X(p)} ${Y(0)}H${X(q)}" stroke="${o?'#7fe0c4':'#ff9d8a'}" stroke-width="6"/>${q-p>.5?dis(X(m),Y(0)+(o?-10:26),o?'+':'−',o?'#7fe0c4':'#ff9d8a',26):''}`}).join('');
    $('svg',el).innerHTML=`<path d="${g}" stroke="${GR}"/><path d="M${X(0)} 0V${H}" stroke="${AX}"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3"/>${z}${R.map(x=>`<circle cx="${X(x)}" cy="${Y(0)}" r="6" fill="${JA}"/>`).join('')}${dis(X(1),H-6,'1',PA,13)}`;
    const x=(t)=>Number.isInteger(Math.round(t*1e6)/1e4)?nb(t):'≈ '+nb(t);
    $('.res',el).innerHTML=`<span>P(x) = ${poly(v)}</span><b>Δ = ${nb(D)}</b><span>${D>0?`x₁ ${/≈/.test(x(R[0]))?'':'= '}${x(R[0])} ; x₂ ${/≈/.test(x(R[1]))?'':'= '}${x(R[1])}`:D===0?`x₀ ${/≈/.test(x(R[0]))?'':'= '}${x(R[0])}`:'S = ∅'}</span>`;
    $('.say',el).innerHTML=D>0?deux('إشارة a خارج الجذرين، والإشارة المعاكسة بينهما.','Signe de a à l\'extérieur des racines, signe contraire entre elles.'):D===0?deux('إشارة a في كل مكان، وينعدم مرة واحدة.','Signe de a partout, avec un seul zéro.'):deux('لا جذور: الإشارة هي إشارة a دائما.','Pas de racine : toujours du signe de a.');
    $('.pas',el).innerHTML=['a','b','c'].map((n,k)=>pas(n,v[k],k)).join('')};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-d],[data-u]');if(!b)return;const u='u'in b.dataset,k=+(u?b.dataset.u:b.dataset.d);let n=v[k]+(u?1:-1);if(k===0&&n===0)n=u?1:-1;v[k]=Math.max(lim[k][0],Math.min(lim[k][1],n));draw();$(`[data-${u?'u':'d'}="${k}"]`,el).focus({preventScroll:true})});draw();
}

// x² + b y² = 4
function conique(el){
  let b=2;const H=300,X=x=>216+x*36,Y=y=>150-y*36;
  el.innerHTML=carr(H,0,'منحنى المعادلة')+`<div class="res fr" aria-live="polite"></div><div class="say" aria-live="polite"></div><label class="u0"><span>b</span><input type="range" min="-3" max="4" step="0.5"></label>`;
  const draw=()=>{let g='';for(let k=-6;k<=6;k++)g+=`M${X(k)} 0V${H}`;for(let k=-4;k<=4;k++)g+=`M0 ${Y(k)}H${W}`;
    let c='',as='';if(b>0)c=`<ellipse cx="${X(0)}" cy="${Y(0)}" rx="72" ry="${72/Math.sqrt(b)}"/>`;
    else if(b===0)c=`<path d="M${X(-2)} 0V${H}M${X(2)} 0V${H}"/>`;
    else{for(const s of[1,-1]){let d='';for(let k=0;k<=80;k++){const y=-4.3+k*8.6/80;d+=`${k?'L':'M'}${X(s*Math.sqrt(4-b*y*y)).toFixed(1)} ${Y(y).toFixed(1)}`}c+=`<path d="${d}"/>`}const m=1/Math.sqrt(-b);as=`<path d="M${X(-6)} ${Y(-6*m)}L${X(6)} ${Y(6*m)}M${X(-6)} ${Y(6*m)}L${X(6)} ${Y(-6*m)}" stroke="${JA}" stroke-dasharray="7 6" stroke-width="1.8"/>`}
    $('svg',el).innerHTML=`<path d="${g}" stroke="${GR}"/><path d="M0 ${Y(0)}H${W}M${X(0)} 0V${H}" stroke="${AX}"/>${as}<g fill="none" stroke="${O}" stroke-width="3.5">${c}</g>${dis(X(1),Y(0)+17,'1',PA,13)}`;
    $('.res',el).innerHTML=`<b>x²${terme(b,'y²')} = 4</b>`;
    $('.say',el).innerHTML=b===1?deux('المعاملان متساويان: دائرة، وليست قطعا ناقصا.','Coefficients égaux : un cercle, pas une ellipse.'):b>0?deux('المعاملان من نفس الإشارة: قطع ناقص.','Coefficients de même signe : une ellipse.'):b<0?deux('إشارتان مختلفتان: قطع زائد مع مقاربيه.','Signes contraires : une hyperbole et ses asymptotes.'):deux('اختفى y²، ولا يوجد حد في y: مستقيمان.','Plus de y², et aucun terme en y : deux droites.');$('input',el).value=b};
  el.addEventListener('input',e=>{b=+e.target.value;draw()});draw();
}

// Barycentre de deux points
function balance(el){
  let v=[3,1];const X=x=>150+x*33,y=92;
  el.innerHTML=carr(170,0,'موضع المرجح G على المستقيم')+`<div class="res fr" aria-live="polite"></div><div class="say" aria-live="polite"></div><div class="pas fr"></div>`;
  const draw=()=>{const[a,b]=v,s=a+b,t=s?b/s:0,x=4*t,ds=s!==0&&X(x)>10&&X(x)<W-10,g=(p,q)=>q?p%q?g(q,p%q):Math.abs(q):Math.abs(p),d=s?g(b,s)*(s<0?-1:1):1;
    let r='';for(let k=-4;k<=8;k++)r+=`M${X(k)} ${y-5}v10`;
    $('svg',el).innerHTML=`<path d="M6 ${y}H426" stroke="${AX}" stroke-width="2"/><path d="${r}" stroke="${AX}"/><path d="M${X(0)} ${y}H${X(4)}" stroke="#fff" stroke-width="4"/>${[[0,a,'A',BL],[4,b,'B',JA]].map(([q,c,n,h])=>`<circle cx="${X(q)}" cy="${y-(c<0?-24:24)}" r="${c?7+Math.abs(c)*2.2:0}" fill="${h}" opacity=".85"/><circle cx="${X(q)}" cy="${y}" r="5" fill="#fff"/>${dis(X(q)-17,y+26,n,h,19)}`).join('')}${ds?`<path d="M${X(x)} ${y+3}l-13 24h26Z" fill="${O}"/>${dis(X(x),y+48,'G',O,20)}`:''}`;
    $('.res',el).innerHTML=s?`<span>AG = β/(α + β) · AB <small>(vecteurs)</small></span><b>AG = ${b/d===0?'0':s/d===1?(b/d===1?'':nb(b/d)+' ')+'AB':`${nb(b/d)}/${nb(s/d)} AB`}</b>`:'<b>α + β = 0</b>';
    $('.say',el).innerHTML=!s?deux('المجموع صفر: لا يوجد مرجح.','La somme est nulle : pas de barycentre.'):!ds?deux('المرجح G بعيد، خارج الرسم.','G est loin, en dehors du dessin.'):a===b?deux('معاملان متساويان: G منتصف [AB].','Coefficients égaux : G est le milieu de [AB].'):!a||!b?deux(`المعامل صفر لا يؤثر: G هو ${a?'A':'B'}.`,`Un coefficient nul ne compte pas : G est en ${a?'A':'B'}.`):a*b>0?deux('نفس الإشارة: G داخل [AB]، أقرب إلى الأثقل.','Même signe : G est dans [AB], plus près du plus lourd.'):deux('إشارتان مختلفتان: G خارج [AB]، من جهة الأكبر بالقيمة المطلقة.','Signes contraires : G est hors de [AB], du côté du plus grand en valeur absolue.');
    $('.pas',el).innerHTML=pas('α',a,0)+pas('β',b,1)};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-d],[data-u]');if(!b)return;const u='u'in b.dataset,k=+(u?b.dataset.u:b.dataset.d);v[k]=Math.max(-5,Math.min(5,v[k]+(u?1:-1)));draw();$(`[data-${u?'u':'d'}="${k}"]`,el).focus({preventScroll:true})});draw();
}

// Barycentre de trois points et barycentre partiel
const TRI=[[110,238],[330,222],[196,62]];
function triangle(el){
  let v=[1,2,3];
  el.innerHTML=carr(300,0,'المرجح G والمثلث ABC')+`<div class="res fr" aria-live="polite"></div><div class="say" aria-live="polite"></div><div class="pas fr" style="grid-template-columns:minmax(0,1fr)"></div>`;
  const draw=()=>{const s=v[0]+v[1]+v[2],p=v[0]+v[1],[A,B,C]=TRI,c=k=>v[0]*A[k]+v[1]*B[k]+v[2]*C[k],G=s?[c(0)/s,c(1)/s]:null,I=p?[0,1].map(k=>(v[0]*A[k]+v[1]*B[k])/p):null,vu=P=>P&&P[0]>4&&P[0]<W-4&&P[1]>4&&P[1]<296,z=v.filter(x=>!x).length,m=v.every(x=>x>0)||v.every(x=>x<0);
    $('svg',el).innerHTML=`<path d="M${A}L${B}L${C}Z" fill="#17566a" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>${I&&G?`<path d="M${I}L${C}${vu(G)?`M${C}L${G}`:''}" stroke="${JA}" stroke-width="2" stroke-dasharray="7 5"/>`:''}${vu(I)?`<circle cx="${I[0]}" cy="${I[1]}" r="5.5" fill="${JA}"/>${dis(I[0]+4,I[1]+24,'I',JA)}`:''}${[[A,'A',-14,18],[B,'B',14,18],[C,'C',0,-12]].map(([P,n,x,y])=>`<circle cx="${P[0]}" cy="${P[1]}" r="4.5" fill="#fff"/>${dis(P[0]+x,P[1]+y,n,'#fff',19)}`).join('')}${vu(G)?`<circle cx="${G[0]}" cy="${G[1]}" r="8" fill="${O}"/>${dis(G[0]+18,G[1]-6,'G',O,21)}`:''}`;
    $('.res',el).innerHTML=s?p?`<span>I = bar{(A ; ${nb(v[0])}) ; (B ; ${nb(v[1])})}</span><b>G = bar{(I ; ${nb(p)}) ; (C ; ${nb(v[2])})}</b>`:'<b>α + β = 0</b>':'<b>α + β + γ = 0</b>';
    $('.say',el).innerHTML=!s?deux('المجموع صفر: لا يوجد مرجح.','La somme est nulle : pas de barycentre.'):!vu(G)?deux('المرجح G خارج الرسم.','G est en dehors du dessin.'):!p?deux('لا يوجد I: المستقيم (CG) يوازي (AB).','I n\'existe pas : (CG) est parallèle à (AB).'):v[0]===v[1]&&v[1]===v[2]?deux('معاملات متساوية: G مركز ثقل المثلث.','Coefficients égaux : G est le centre de gravité.'):z===1&&v.every(x=>x>=0)||z===1&&v.every(x=>x<=0)?deux('معامل واحد صفر: G على ضلع المثلث.','Un coefficient nul : G est sur un côté.'):z===2?deux('معاملان صفر: G هو أحد الرؤوس.','Deux coefficients nuls : G est un sommet.'):m?deux('نفس الإشارة: G داخل المثلث.','Même signe : G est à l\'intérieur du triangle.'):deux('إشارات مختلفة: G خارج المثلث.','Signes différents : G est à l\'extérieur du triangle.');
    $('.pas',el).innerHTML=['α','β','γ'].map((n,k)=>pas(n,v[k],k)).join('')};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-d],[data-u]');if(!b)return;const u='u'in b.dataset,k=+(u?b.dataset.u:b.dataset.d);v[k]=Math.max(-3,Math.min(5,v[k]+(u?1:-1)));draw();$(`[data-${u?'u':'d'}="${k}"]`,el).focus({preventScroll:true})});draw();
}

// Fonction de Leibniz : M se déplace
function leibniz(el){
  const S=[{c:[1,1,2],n:'MA + MB + 2MC'},{c:[1,1,1],n:'MA + MB + MC'},{c:[1,1,-2],n:'MA + MB − 2MC'}],U=40;let i=0,M=[330,110];
  el.innerHTML=carr(320,1,'الشعاع f(M) عند تحريك M')+`<div class="res fr" aria-live="polite"></div><div class="say" aria-live="polite"></div><label class="u0"><span>↔</span><input data-x type="range" min="20" max="412" step="4" aria-label="M ↔"></label><label class="u0"><span>↕</span><input data-y type="range" min="20" max="300" step="4" aria-label="M ↕"></label><div class="pre fr" style="flex-wrap:wrap">${S.map((s,k)=>`<button type="button" data-f="${k}">${s.n}</button>`).join('')}</div>`;
  const sv=$('svg',el),draw=()=>{const c=S[i].c,s=c[0]+c[1]+c[2],T=[[120,230],[300,240],[180,120]],G=s?[0,1].map(k=>T.reduce((t,P,j)=>t+c[j]*P[k],0)/s):null,f=[0,1].map(k=>T.reduce((t,P,j)=>t+c[j]*(P[k]-M[k]),0)),n=Math.hypot(...f)/U,e=s?1/s:.5,d=G?Math.hypot(M[0]-G[0],M[1]-G[1]):0;
    sv.innerHTML=`<path d="M${T.join('L')}Z" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/>${['A','B','C'].map((q,k)=>dis(T[k][0]+[-14,14,0][k],T[k][1]+[16,16,-10][k],q,'#fff',18)).join('')}${G?`<circle cx="${G[0]}" cy="${G[1]}" r="${d}" fill="none" stroke="${BL}" stroke-width="2.5"/><circle cx="${G[0]}" cy="${G[1]}" r="6" fill="${JA}"/>${dis(G[0]+15,G[1]+18,'G',JA,19)}`:''}${fleche(M[0],M[1],M[0]+f[0]*e,M[1]+f[1]*e,O)}<circle cx="${M[0]}" cy="${M[1]}" r="11" fill="${O}"/>${dis(M[0],M[1]-17,'M',O,20)}`;
    $('.res',el).innerHTML=`<span>f(M) = ${S[i].n}${s?` = ${s}MG`:''} <small>(vecteurs)</small></span><b>‖f(M)‖ = ${nb(n)}${s?` = ${s} × ${nb(d/U)}`:''}</b>`;
    $('.say',el).innerHTML=s?deux('كل نقط الدائرة تعطي نفس الطول، لأن ‖f(M)‖ يتعلق بالمسافة MG فقط.','Tous les points du cercle donnent la même norme : elle ne dépend que de MG.'):deux('مجموع المعاملات صفر: الشعاع لا يتغير أينما كانت M.','Somme nulle : le vecteur reste le même, où que soit M.');
    $('[data-x]',el).value=M[0];$('[data-y]',el).value=M[1];$$('[data-f]',el).forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
  const va=e=>{const r=sv.getBoundingClientRect();M=[Math.max(20,Math.min(412,(e.clientX-r.left)*W/r.width)),Math.max(20,Math.min(300,(e.clientY-r.top)*W/r.width))];draw()};
  sv.addEventListener('pointerdown',e=>{sv.setPointerCapture(e.pointerId);va(e)});sv.addEventListener('pointermove',e=>{if(sv.hasPointerCapture(e.pointerId))va(e)});
  el.addEventListener('input',e=>{M='x'in e.target.dataset?[+e.target.value,M[1]]:[M[0],+e.target.value];draw()});el.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){i=+b.dataset.f;draw()}});draw();
}
Object.assign(GH,{nb,deux,pas});
Object.assign(OUTILS,{horner,trinome,conique,balance,triangle,leibniz});

const r=String.raw;
(window.CHAPS??=[]).push(
{id:'poly5',cl:'5C-5D',cahier:'5cd',rang:1,fr:'Polynômes',ar:'قسما 5C و5D، الفصل الثاني',arf:'Classes de 5C et 5D, chapitre 2',simple:1,
mots:{'منحنى ثلاثي الحدود وإشارته':'Courbe et signe du trinôme','منحنى المعادلة':'Courbe de l\'équation'},
cours:[
{id:'voc',fr:'Vocabulaire et opérations',ar:'كثير الحدود مجموع حدود من الشكل axⁿ. أكبر أس فيه هو الدرجة، والحد الذي يحمله هو الحد المسيطر.',arf:'Un polynôme est une somme de termes axⁿ. Le plus grand exposant est le degré, et son terme est le terme dominant.',b:[
 {t:'Définitions',h:r`Un <b>monôme</b> s'écrit $ax^n$ avec $a\in\RR^*$ et $n\in\mathbb N$ ; son degré est $n$.<br>Un <b>polynôme</b> est une somme de monômes :$$P(x)=a_nx^n+\dots+a_1x+a_0$$Si $a_n\neq0$, $n$ est le <b>degré</b> de $P$ et $a_nx^n$ est son <b>terme dominant</b>.<br>Un binôme a deux termes, un trinôme en a trois.`},
 {t:'Degrés',h:r`$\deg(P\times Q)=\deg P+\deg Q$<br>$\deg(P+Q)$ est inférieur ou égal au plus grand des deux degrés : les termes dominants peuvent s'annuler.`},
 {t:'Égalité',h:r`Deux polynômes réduits sont égaux si et seulement si ils ont le même degré et les mêmes coefficients.`},
 {k:1,t:r`a) $P(x)=3x^3-2x+5$ et $Q(x)=-3x^3+4x^2-1$. Calculer $P+Q$, puis donner le degré et le terme dominant de $P\times Q$.<br>b) Trouver $a$ et $b$ tels que $2x^2+x-3=(x-1)(ax+b)$.`,h:r`a) $P(x)+Q(x)=4x^2-2x+4$, de degré $2$.<br>$P\times Q$ est de degré $3+3=6$ et son terme dominant est $3x^3\times(-3x^3)=-9x^6$.<br>b) $(x-1)(ax+b)=ax^2+(b-a)x-b$.<br>Par identification : $a=2$, $b-a=1$ et $-b=-3$. Donc $a=2$ et $b=3$.`}]},
{id:'rac',fr:'Racine et factorisation',ar:'الجذر عدد يجعل P(x) يساوي صفرا. إذا كان α جذرا، فإن (x − α) عامل في P. حرّك العدد وابحث عن الجذور في جدول هورنر.',arf:'Une racine est un nombre qui annule P(x). Si α est une racine, alors (x − α) est un facteur de P. Déplace le nombre et cherche les racines dans le tableau de Horner.',anim:'horner',b:[
 {t:'Racine',h:r`$\alpha$ est une <b>racine</b> (ou un zéro) de $P$ si $P(\alpha)=0$.`},
 {t:'Théorème',h:r`Si $\deg P=n\geq1$ :$$P(\alpha)=0\iff P(x)=(x-\alpha)\,Q(x)$$avec $\deg Q=n-1$. Un polynôme de degré $n$ a au plus $n$ racines.`},
 {t:'Trouver Q avec le tableau de Horner',h:r`On écrit tous les coefficients de $P$, y compris les $0$. On abaisse le premier. Ensuite, on multiplie par $\alpha$ et on ajoute au coefficient suivant. Le dernier nombre est $P(\alpha)$.`},
 {k:1,t:r`Soit $P(x)=x^3-2x^2-5x+6$. Vérifier que $1$ est une racine, puis factoriser $P(x)$.`,h:r`$P(1)=1-2-5+6=0$, donc $1$ est une racine.$$\begin{array}{c|cccc}&1&-2&-5&6\\1&&1&-1&-6\\\hline&1&-1&-6&0\end{array}$$$P(x)=(x-1)(x^2-x-6)$.<br>$x^2-x-6$ a pour racines $-2$ et $3$.<br>Donc $P(x)=(x-1)(x+2)(x-3)$.`}]},
{id:'div',fr:'Division euclidienne',ar:'نقسم كثيرات الحدود كما نقسم الأعداد: ناتج وباق. نتوقف عندما تصير درجة الباقي أصغر من درجة المقسوم عليه.',arf:'On divise les polynômes comme les nombres : un quotient et un reste. On s\'arrête quand le degré du reste est plus petit que celui du diviseur.',b:[
 {t:'Théorème',h:r`Pour $B\neq0$, il existe un unique couple $(Q\pv R)$ tel que :$$A(x)=B(x)\,Q(x)+R(x)$$avec $R=0$ ou $\deg R<\deg B$.`},
 {t:'Cas du diviseur x − α',h:r`Le reste est une constante : $R=P(\alpha)$. Le tableau de Horner donne le quotient et le reste.`},
 {k:1,t:r`a) Diviser $x^3+2x^2-x+1$ par $x^2-1$.<br>b) Diviser $2x^3-3x^2+4x-5$ par $x-2$.<br>c) Écrire $\dfrac{3x^2-5x+1}{x-2}$ sous la forme $ax+b+\dfrac c{x-2}$.`,h:r`a) $x^3+2x^2-x+1-x(x^2-1)=2x^2+1$, puis $2x^2+1-2(x^2-1)=3$.<br>Quotient : $x+2$ ; reste : $3$.<br>b) Horner avec $2$ : $2\ ;\ 1\ ;\ 6\ ;\ 7$. Quotient : $2x^2+x+6$ ; reste : $7$.<br>c) Horner avec $2$ : $3\ ;\ 1\ ;\ 3$. Donc $\dfrac{3x^2-5x+1}{x-2}=3x+1+\dfrac3{x-2}$ pour $x\neq2$.`}]},
{id:'tri',fr:'Trinôme du second degré',ar:'العدد Δ يحسم كل شيء: موجب يعني جذرين، صفر يعني جذرا واحدا، سالب يعني لا جذور. غيّر a وb وc وانظر إلى المنحنى.',arf:'Le nombre Δ décide de tout : positif, deux racines ; nul, une seule ; négatif, aucune. Change a, b et c et regarde la courbe.',anim:'trinome',b:[
 {t:'Forme canonique',h:r`Pour $a\neq0$ et $\Delta=b^2-4ac$ :$$ax^2+bx+c=a\left[\left(x+\frac b{2a}\right)^2-\frac\Delta{4a^2}\right]$$`},
 {t:'Racines et factorisation',h:r`$\Delta>0$ : $x_1=\dfrac{-b-\sqrt\Delta}{2a}$ et $x_2=\dfrac{-b+\sqrt\Delta}{2a}$<br>$ax^2+bx+c=a(x-x_1)(x-x_2)$<br><br>$\Delta=0$ : $x_0=-\dfrac b{2a}$ et $ax^2+bx+c=a(x-x_0)^2$<br><br>$\Delta<0$ : aucune racine, pas de factorisation dans $\RR$.`},
 {t:'Trouver l\'autre racine',h:r`Si $x_1$ et $x_2$ sont les racines :$$x_1+x_2=-\frac ba\qquad x_1x_2=\frac ca$$Si $a+b+c=0$, une racine est $1$ et l'autre est $\dfrac ca$.`},
 {k:1,t:r`a) Donner la forme canonique de $2x^2-4x-6$, puis le factoriser.<br>b) Résoudre $3x^2-7x+4=0$ sans calculer $\Delta$.`,h:r`a) $2x^2-4x-6=2(x^2-2x-3)=2\left[(x-1)^2-4\right]$<br>$=2(x-1-2)(x-1+2)=2(x-3)(x+1)$.<br>b) $3-7+4=0$ : une racine est $1$, l'autre est $\dfrac ca=\dfrac43$.<br>$S=\left\{1\pv\dfrac43\right\}$.`}]},
{id:'sig',fr:'Signe d\'un polynôme',ar:'نحلل أولا، ثم نضع إشارة كل عامل في سطر من الجدول، ثم نضرب الإشارات عموديا.',arf:'On factorise d\'abord, puis on met le signe de chaque facteur sur une ligne du tableau, et on multiplie les signes en colonne.',b:[
 {t:'Règles',h:r`$ax+b$ : signe de $a$ à droite de $-\dfrac ba$, signe contraire à gauche.<br><br>$ax^2+bx+c$ avec $\Delta>0$ : signe de $a$ à l'extérieur des racines, signe contraire entre les racines.<br>Si $\Delta\leq0$ : signe de $a$ (nul en $x_0$ si $\Delta=0$).`},
 {k:1,t:r`Étudier le signe de $P(x)=x^3-2x^2-5x+6$, puis résoudre $P(x)\geq0$.`,h:r`$P(x)=(x-1)(x^2-x-6)$ et $x^2-x-6$ s'annule en $-2$ et $3$.$$\small\begin{array}{c|ccccccc}x&&-2&&1&&3&\\\hline x-1&-&&-&0&+&&+\\x^2{-}x{-}6&+&0&-&&-&0&+\\\hline P(x)&-&0&+&0&-&0&+\end{array}$$$S=[-2\pv1]\cup[3\pv+\infty[$.`}]},
{id:'bic',fr:'Polynômes particuliers de degré 4',ar:'بتغيير المتغير تصير الدرجة الرابعة درجة ثانية: X = x² إذا لم توجد أسس فردية، وX = x + 1/x إذا كانت المعاملات متناظرة.',arf:'Un changement de variable ramène au second degré : X = x² s\'il n\'y a que des exposants pairs, et X = x + 1/x si les coefficients sont symétriques.',b:[
 {t:'Bicarré',h:r`$ax^4+bx^2+c$ : on pose $X=x^2$ et on factorise $aX^2+bX+c$.`},
 {t:'Symétrique',h:r`$ax^4+bx^3+cx^2+bx+a$ : $0$ n'est pas racine. On met $x^2$ en facteur et on pose $X=x+\dfrac1x$. Alors :$$x^2+\frac1{x^2}=X^2-2$$`},
 {k:1,t:r`Factoriser $A(x)=x^4-10x^2+9$ et $B(x)=2x^4-5x^3+4x^2-5x+2$.`,h:r`$X^2-10X+9=(X-1)(X-9)$, donc<br>$A(x)=(x^2-1)(x^2-9)=(x-1)(x+1)(x-3)(x+3)$.<br><br>Pour $x\neq0$ : $\dfrac{B(x)}{x^2}=2(X^2-2)-5X+4=2X^2-5X=X(2X-5)$.<br>$x^2\left(x+\dfrac1x\right)\left(2x+\dfrac2x-5\right)=(x^2+1)(2x^2-5x+2)$.<br>Donc $B(x)=(x^2+1)(x-2)(2x-1)$.`}]},
{id:'can',fr:'Transformer ax² + by² + cx + dy + e',ar:'نجمع حدود x معا وحدود y معا، ثم نكمل كل مجموعة إلى مربع كامل. هكذا نكتشف شكل المنحنى.',arf:'On regroupe les termes en x et les termes en y, puis on complète chaque groupe en un carré. On découvre ainsi la forme de la courbe.',b:[
 {t:'Méthode',h:r`On utilise :$$x^2+2mx=(x+m)^2-m^2$$Si $a\neq1$, on met d'abord $a$ en facteur dans les termes en $x$ ; de même pour $y$.`},
 {k:1,t:r`Transformer $A=x^2+y^2-6x+2y+1$ et $B=4x^2+9y^2-8x+36y+4$.`,h:r`$A=(x-3)^2-9+(y+1)^2-1+1=(x-3)^2+(y+1)^2-9$.<br>$B=4(x^2-2x)+9(y^2+4y)+4$<br>$=4(x-1)^2-4+9(y+2)^2-36+4$<br>$=4(x-1)^2+9(y+2)^2-36$.`}]},
{id:'coni',fr:'Coniques (5C)',ar:'هذه الفقرة لقسم 5C فقط. إشارتا معاملي x² وy² تحددان المنحنى. حرّك b وانظر كيف يتغير.',arf:'Ce paragraphe est réservé à la 5C. Les signes des coefficients de x² et de y² décident de la courbe. Déplace b et regarde.',anim:'conique',b:[
 {t:'Équations réduites',h:r`Avec $X=x-x_0$, $Y=y-y_0$ et $\Omega(x_0\pv y_0)$, dans un repère orthonormé :<br><br><b>Ellipse</b> ($ab>0$, $a\neq b$) : $\dfrac{X^2}{\alpha^2}+\dfrac{Y^2}{\beta^2}=1$<br><br><b>Hyperbole</b> ($ab<0$) : $\dfrac{X^2}{\alpha^2}-\dfrac{Y^2}{\beta^2}=\pm1$, d'asymptotes $Y=\pm\dfrac\beta\alpha X$<br><br><b>Parabole</b> ($ab=0$) : $Y^2=2pX$ ou $X^2=2pY$, de sommet $\Omega$.`},
 {t:'Cas particuliers',h:r`On peut aussi obtenir un cercle ($a=b$), un point, des droites ou l'ensemble vide.`},
 {k:1,t:r`Nature et éléments des courbes :<br>a) $4x^2+9y^2-8x+36y+4=0$<br>b) $x^2-4y^2-4x-8y-4=0$<br>c) $y^2-2y-4x+9=0$`,h:r`a) $4(x-1)^2+9(y+2)^2=36$, soit $\dfrac{(x-1)^2}{3^2}+\dfrac{(y+2)^2}{2^2}=1$ : ellipse de centre $\Omega(1\pv-2)$.<br><br>b) $(x-2)^2-4(y+1)^2=4$, soit $\dfrac{(x-2)^2}{2^2}-(y+1)^2=1$ : hyperbole de centre $\Omega(2\pv-1)$, d'asymptotes $y+1=\pm\dfrac12(x-2)$.<br><br>c) $(y-1)^2=4(x-2)$ : parabole de sommet $\Omega(2\pv1)$, avec $2p=4$, donc $p=2$.`}]}],
qcm:[
{s:'voc',q:r`$P(x)=2x^3+x$ et $Q(x)=-2x^3+x^2$. Le degré de $P+Q$ est :`,a:['$3$','$2$','$6$'],r:1,e:r`$P(x)+Q(x)=x^2+x$ : les termes en $x^3$ s'annulent.`},
{s:'voc',q:r`Le terme dominant de $(2x^2-1)(-3x^3+x)$ est :`,a:['$-6x^5$','$-6x^6$','$2x^3$'],r:0,e:r`$2x^2\times(-3x^3)=-6x^5$.`},
{s:'rac',q:r`Une racine de $x^3-7x+6$ est :`,a:['$-1$','$3$','$1$'],r:2,e:r`$1-7+6=0$. Avec $-1$ et avec $3$, on trouve $12$.`},
{s:'rac',q:r`Si $P(-2)=0$, alors $P(x)$ est factorisable par :`,a:['$x-2$','$x+2$','$2x$'],r:1,e:r`On factorise par $x-\alpha$ avec $\alpha=-2$.`},
{s:'div',q:r`Le reste de la division de $x^3+2x-5$ par $x-2$ est :`,a:['$7$','$-17$','$0$'],r:0,e:r`Le reste est $P(2)=8+4-5=7$.`},
{s:'tri',q:r`Le discriminant de $2x^2-3x-5$ est :`,a:['$-31$','$49$','$19$'],r:1,e:r`$\Delta=(-3)^2-4\times2\times(-5)=9+40=49$.`},
{s:'tri',q:r`$1$ est racine de $5x^2-8x+3$. L'autre racine est :`,a:[r`$\dfrac85$`,r`$-\dfrac35$`,r`$\dfrac35$`],r:2,e:r`Le produit des racines est $\dfrac ca=\dfrac35$.`},
{s:'sig',q:r`$-x^2+4x-3>0$ pour $x$ dans :`,a:[r`$]1\pv3[$`,r`$]-\infty\pv1[\,\cup\,]3\pv+\infty[$`,r`$\RR$`],r:0,e:r`Racines $1$ et $3$, avec $a=-1$ : positif entre les racines.`},
{s:'bic',q:r`Le nombre de racines réelles de $x^4-13x^2+36$ est :`,a:['$2$','$1$','$4$'],r:2,e:r`$X=4$ ou $X=9$, donc $x\in\{-3\pv-2\pv2\pv3\}$.`},
{s:'can',q:r`$x^2+y^2+8x-2y$ est égal à :`,a:[r`$(x+4)^2+(y-1)^2$`,r`$(x+4)^2+(y-1)^2-17$`,r`$(x+8)^2+(y-2)^2$`],r:1,e:r`On retire $4^2$ et $1^2$ : $-16-1=-17$.`}],
type:[
{n:'Deux polynômes liés',intro:r`$P(x)=x^3-4x^2+x+6$ et $Q(x)=x^2-2x-3$.`,q:[
 {t:r`Calculer $P(x)-2Q(x)$ et donner son degré.`,i:['غيّر كل إشارات $2Q(x)$ عند الطرح.','Changer tous les signes de $2Q(x)$ dans la soustraction.'],s:r`$x^3-4x^2+x+6-2x^2+4x+6=x^3-6x^2+5x+12$, de degré $3$.`},
 {t:r`Montrer que $-1$ et $3$ sont des racines de $P$ et de $Q$.`,i:['عوّض $x$ في كل واحد.','Remplacer $x$ dans chacun.'],s:r`$P(-1)=-1-4-1+6=0$ ; $P(3)=27-36+3+6=0$.<br>$Q(-1)=1+2-3=0$ ; $Q(3)=9-6-3=0$.`},
 {t:r`En déduire la factorisation de $P(x)$.`,i:['$P(x)=(x+1)(x-3)(x-c)$. قارن الحد الثابت.','$P(x)=(x+1)(x-3)(x-c)$. Comparer les termes constants.'],s:r`$P(x)=(x+1)(x-3)(x-c)$ a pour terme constant $3c=6$, donc $c=2$.<br>$P(x)=(x+1)(x-3)(x-2)=(x-2)\,Q(x)$.`}]},
{n:'Factoriser, puis étudier le signe',intro:r`$P(x)=2x^3-3x^2-11x+6$.`,q:[
 {t:r`Vérifier que $3$ est une racine de $P$.`,i:['$3^3=27$.','$3^3=27$.'],s:r`$P(3)=54-27-33+6=0$.`},
 {t:r`Factoriser $P(x)$.`,i:['جدول هورنر مع 3.','Tableau de Horner avec $3$.'],s:r`Horner : $2\ ;\ 3\ ;\ -2\ ;\ 0$. $P(x)=(x-3)(2x^2+3x-2)$.<br>$\Delta=9+16=25$ : racines $-2$ et $\dfrac12$.<br>$P(x)=(x-3)(x+2)(2x-1)$.`},
 {t:r`Résoudre $P(x)<0$.`,i:['ارسم جدول الإشارة بالجذور الثلاثة مرتبة.','Dresser le tableau de signes avec les trois racines rangées.'],s:r`$$\small\begin{array}{c|ccccccc}x&&-2&&\frac12&&3&\\\hline x-3&-&&-&&-&0&+\\2x^2{+}3x{-}2&+&0&-&0&+&&+\\\hline P(x)&-&0&+&0&-&0&+\end{array}$$$S=\left]-\infty\pv-2\right[\cup\left]\dfrac12\pv3\right[$.`}]},
{n:'Trouver les coefficients',intro:r`$P(x)=x^3+ax^2+bx-6$, où $a$ et $b$ sont des réels. On sait que $1$ et $-2$ sont des racines de $P$.`,q:[
 {t:r`Déterminer $a$ et $b$.`,i:['اكتب $P(1)=0$ و$P(-2)=0$.','Écrire $P(1)=0$ et $P(-2)=0$.'],s:r`$P(1)=0$ : $a+b=5$. $P(-2)=0$ : $4a-2b=14$, soit $2a-b=7$.<br>En additionnant : $3a=12$, donc $a=4$ et $b=1$.`},
 {t:r`Trouver la troisième racine et factoriser $P(x)$.`,i:['$P(x)=(x-1)(x+2)(x-c)$.','$P(x)=(x-1)(x+2)(x-c)$.'],s:r`Terme constant : $(-1)\times2\times(-c)=2c=-6$, donc $c=-3$.<br>$P(x)=(x-1)(x+2)(x+3)$.`}]},
{n:'Une fraction rationnelle',intro:r`Pour $x\neq2$, on pose $f(x)=\dfrac{2x^2-7x+8}{x-2}$.`,q:[
 {t:r`Déterminer $a$, $b$ et $c$ tels que $f(x)=ax+b+\dfrac c{x-2}$.`,i:['اقسم البسط على $x-2$.','Diviser le numérateur par $x-2$.'],s:r`Horner avec $2$ : $2\ ;\ -3\ ;\ 2$. Donc $f(x)=2x-3+\dfrac2{x-2}$.`},
 {t:r`Trouver les entiers relatifs $x$ pour lesquels $f(x)$ est un entier.`,i:['$x-2$ يجب أن يقسم 2.','$x-2$ doit diviser $2$.'],s:r`$x-2\in\{-2\pv-1\pv1\pv2\}$, donc $x\in\{0\pv1\pv3\pv4\}$.`}]},
{n:'Degré 4',intro:r`$A(x)=x^4-2x^2-8$ et $B(x)=x^4+2x^3-x^2+2x+1$.`,q:[
 {t:r`Factoriser $A(x)$ dans $\RR$.`,i:['$X=x^2$.','$X=x^2$.'],s:r`$X^2-2X-8=(X-4)(X+2)$, donc $A(x)=(x^2-4)(x^2+2)=(x-2)(x+2)(x^2+2)$.`},
 {t:r`Étudier le signe de $A(x)$.`,i:['$x^2+2$ موجب دائما.','$x^2+2$ est toujours positif.'],s:r`$A(x)$ a le signe de $x^2-4$ : positif sur $]-\infty\pv-2[\,\cup\,]2\pv+\infty[$, négatif sur $]-2\pv2[$, nul en $-2$ et $2$.`},
 {t:r`En posant $X=x+\dfrac1x$, factoriser $B(x)$.`,i:['$\\dfrac{B(x)}{x^2}=X^2-2+2X-1$.','$\\dfrac{B(x)}{x^2}=X^2-2+2X-1$.'],s:r`$X^2+2X-3=(X-1)(X+3)$.<br>$B(x)=x\left(x+\dfrac1x-1\right)\times x\left(x+\dfrac1x+3\right)=(x^2-x+1)(x^2+3x+1)$.`},
 {t:r`Résoudre $B(x)=0$.`,i:['احسب Δ لكل ثلاثي حدود.','Calculer $\\Delta$ pour chaque trinôme.'],s:r`$x^2-x+1$ : $\Delta=-3<0$, pas de racine.<br>$x^2+3x+1$ : $\Delta=5$. $S=\left\{\dfrac{-3-\sqrt5}2\pv\dfrac{-3+\sqrt5}2\right\}$.`}]},
{n:'Le bénéfice de la coopérative',intro:r`Une coopérative de pêche vend $x$ caisses de poisson par jour, avec $0\leq x\leq60$. Son bénéfice, en centaines de MRU, est $B(x)=-x^2+50x-400$.`,q:[
 {t:r`Écrire $B(x)$ sous forme canonique.`,i:['$x^2-50x=(x-25)^2-625$.','$x^2-50x=(x-25)^2-625$.'],s:r`$B(x)=-\left[(x-25)^2-625\right]-400=-(x-25)^2+225$.`},
 {t:r`Quel est le bénéfice maximal ? Pour combien de caisses ?`,i:['$-(x-25)^2\\leq0$.','$-(x-25)^2\\leq0$.'],s:r`$B(x)\leq225$, avec égalité pour $x=25$. Le bénéfice maximal est $22\,500$ MRU, pour $25$ caisses.`},
 {t:r`Pour quels nombres de caisses la coopérative gagne-t-elle de l'argent ?`,i:['حلل $B(x)$ وادرس إشارته.','Factoriser $B(x)$ et étudier son signe.'],s:r`$B(x)=-(x-10)(x-40)$, positif entre les racines : il faut vendre plus de $10$ caisses et moins de $40$.`}]},
{n:'La plus grande boîte',intro:r`Dans une feuille carrée de $12$ dm de côté, on découpe aux quatre coins un carré de côté $x$ dm ($0<x<6$). On plie pour former une boîte sans couvercle.`,q:[
 {t:r`Montrer que le volume est $V(x)=4x^3-48x^2+144x$.`,i:['القاعدة مربع طول ضلعه $12-2x$ والارتفاع $x$.','La base est un carré de côté $12-2x$ et la hauteur est $x$.'],s:r`$V(x)=x(12-2x)^2=x(144-48x+4x^2)=4x^3-48x^2+144x$.`},
 {t:r`Vérifier que $V(x)-128=4(x-2)^2(x-8)$.`,i:['انشر الطرف الثاني.','Développer le second membre.'],s:r`$(x^2-4x+4)(x-8)=x^3-12x^2+36x-32$.<br>En multipliant par $4$ : $4x^3-48x^2+144x-128=V(x)-128$.`},
 {t:r`En déduire le volume maximal de la boîte.`,i:['ما إشارة $x-8$ عندما $0<x<6$؟','Quel est le signe de $x-8$ quand $0<x<6$ ?'],s:r`Pour $0<x<6$ : $x-8<0$ et $(x-2)^2\geq0$, donc $V(x)\leq128$, avec égalité pour $x=2$.<br>Le volume maximal est $128$ dm³.`}]},
{n:'Coniques (5C)',intro:'Déterminer la nature et les éléments de chaque courbe.',q:[
 {t:r`$x^2+4y^2-2x-16y+13=0$`,i:['أكمل المربعين: $(x-1)^2$ و$4(y-2)^2$.','Compléter les carrés : $(x-1)^2$ et $4(y-2)^2$.'],s:r`$(x-1)^2+4(y-2)^2=4$, soit $\dfrac{(x-1)^2}{2^2}+(y-2)^2=1$ : ellipse de centre $\Omega(1\pv2)$, de demi-axes $2$ et $1$.`},
 {t:r`$9x^2-y^2+18x+4y-4=0$`,i:['$9(x+1)^2-(y-2)^2$.','$9(x+1)^2-(y-2)^2$.'],s:r`$9(x+1)^2-(y-2)^2=9$, soit $(x+1)^2-\dfrac{(y-2)^2}{3^2}=1$ : hyperbole de centre $\Omega(-1\pv2)$, d'asymptotes $y-2=\pm3(x+1)$.`},
 {t:r`$x^2-4x-2y+6=0$`,i:['لا يوجد $y^2$.','Il n\'y a pas de $y^2$.'],s:r`$(x-2)^2=2(y-1)$ : parabole de sommet $\Omega(2\pv1)$, avec $p=1$.`}]}]},

{id:'bary5',cl:'5C',cls:['5c'],cahier:'5cd',rang:5,fr:'Barycentre',ar:'قسم 5C، الفصل السادس',arf:'Classe de 5C, chapitre 6',simple:1,
mots:{'موضع المرجح G على المستقيم':'Position de G sur la droite','المرجح G والمثلث ABC':'Le barycentre G et le triangle ABC','الشعاع f(M) عند تحريك M':'Le vecteur f(M) quand M se déplace'},
cours:[
{id:'poi',fr:'Barycentre de deux points',ar:'المرجح هو نقطة توازن الميزان: كلما كان المعامل أكبر، اقترب G من نقطته. غيّر α وβ وانظر إلى G.',arf:'Le barycentre est le point d\'équilibre d\'une balance : plus le coefficient est grand, plus G est proche du point. Change α et β et regarde G.',anim:'balance',b:[
 {t:'Définition',h:r`Un <b>point pondéré</b> $(A\pv\alpha)$ est un point $A$ muni d'un coefficient réel $\alpha$.<br>Si $\alpha+\beta\neq0$, il existe un unique point $G$ tel que :$$\alpha\vv{GA}+\beta\vv{GB}=\vec0$$On écrit $G=\mathrm{bar}\{(A\pv\alpha)\,;\,(B\pv\beta)\}$.<br>Si $\alpha+\beta=0$, il n'y a pas de barycentre.`},
 {t:'Position',h:r`$$\vv{AG}=\frac{\beta}{\alpha+\beta}\,\vv{AB}$$Donc $G\in(AB)$. Si $\alpha=\beta$, $G$ est l'<b>isobarycentre</b> : le milieu de $[AB]$.`},
 {k:1,t:r`a) Construire $G=\mathrm{bar}\{(A\pv3)\,;\,(B\pv1)\}$.<br>b) $C$ vérifie $\vv{AC}=\dfrac52\vv{AB}$. L'écrire comme barycentre de $A$ et $B$.`,h:r`a) $\vv{AG}=\dfrac1{3+1}\vv{AB}=\dfrac14\vv{AB}$.<br>b) $2\vv{AC}=5\vv{AB}=5(\vv{AC}+\vv{CB})$, donc $-3\vv{AC}-5\vv{CB}=\vec0$, soit $3\vv{CA}-5\vv{CB}=\vec0$.<br>$C=\mathrm{bar}\{(A\pv3)\,;\,(B\pv-5)\}$.`}]},
{id:'pro',fr:'Homogénéité et réduction',ar:'إذا ضربنا كل المعاملات في نفس العدد، لا يتحرك G. ومع أي نقطة M، نجمع الشعاعين في شعاع واحد نحو G.',arf:'Si on multiplie tous les coefficients par le même nombre, G ne bouge pas. Et pour tout point M, on réunit les vecteurs en un seul, dirigé vers G.',b:[
 {t:'Homogénéité',h:r`Pour tout réel $k\neq0$ :$$\begin{aligned}&\mathrm{bar}\{(A\pv\alpha)\,;\,(B\pv\beta)\}\\=\;&\mathrm{bar}\{(A\pv k\alpha)\,;\,(B\pv k\beta)\}\end{aligned}$$`},
 {t:'Réduction',h:r`Pour tout point $M$ :$$\alpha\vv{MA}+\beta\vv{MB}=(\alpha+\beta)\vv{MG}$$`},
 {k:1,t:r`$G=\mathrm{bar}\{(A\pv\frac12)\,;\,(B\pv\frac13)\}$.<br>a) Écrire $G$ avec des coefficients entiers.<br>b) Réduire $3\vv{MA}+2\vv{MB}$.`,h:r`a) On multiplie par $6$ : $G=\mathrm{bar}\{(A\pv3)\,;\,(B\pv2)\}$.<br>b) $3\vv{MA}+2\vv{MB}=5\vv{MG}$.`}]},
{id:'tro',fr:'Trois points et barycentre partiel',ar:'لا نبني مرجح ثلاث نقط دفعة واحدة: نعوض A وB بمرجحهما I ومعه مجموع معامليهما، ثم نكمل مع C. غيّر المعاملات.',arf:'On ne construit pas tout d\'un coup : on remplace A et B par leur barycentre I, affecté de la somme des coefficients, puis on continue avec C. Change les coefficients.',anim:'triangle',b:[
 {t:'Définition',h:r`Si $\alpha+\beta+\gamma\neq0$, $G=\mathrm{bar}\{(A\pv\alpha)\,;\,(B\pv\beta)\,;\,(C\pv\gamma)\}$ est l'unique point tel que :$$\alpha\vv{GA}+\beta\vv{GB}+\gamma\vv{GC}=\vec0$$L'isobarycentre de $A$, $B$, $C$ est le centre de gravité du triangle.`},
 {t:'Associativité',h:r`Si $\alpha+\beta\neq0$ et $I=\mathrm{bar}\{(A\pv\alpha)\,;\,(B\pv\beta)\}$, alors :$$G=\mathrm{bar}\{(I\pv\alpha+\beta)\,;\,(C\pv\gamma)\}$$`},
 {t:'Autre formule',h:r`$$\vv{AG}=\frac{\beta}{\alpha+\beta+\gamma}\vv{AB}+\frac{\gamma}{\alpha+\beta+\gamma}\vv{AC}$$La définition et ces propriétés s'étendent à quatre points.`},
 {k:1,t:r`Construire $G=\mathrm{bar}\{(A\pv1)\,;\,(B\pv2)\,;\,(C\pv3)\}$.`,h:r`Soit $I=\mathrm{bar}\{(A\pv1)\,;\,(B\pv2)\}$ : $\vv{AI}=\dfrac23\vv{AB}$.<br>Alors $G=\mathrm{bar}\{(I\pv3)\,;\,(C\pv3)\}$ : $G$ est le milieu de $[IC]$.`}]},
{id:'coo',fr:'Coordonnées',ar:'إحداثيات المرجح معدل بمعاملات، تماما مثل معدلك في الامتحانات.',arf:'Les coordonnées du barycentre sont une moyenne avec coefficients, exactement comme ta moyenne aux examens.',b:[
 {t:'Formule',h:r`$$x_G=\frac{\alpha x_A+\beta x_B+\gamma x_C}{\alpha+\beta+\gamma}$$$$y_G=\frac{\alpha y_A+\beta y_B+\gamma y_C}{\alpha+\beta+\gamma}$$`},
 {k:1,t:r`$A(1\pv2)$, $B(-3\pv4)$, $C(1\pv-2)$. Coordonnées de $G=\mathrm{bar}\{(A\pv2)\,;\,(B\pv1)\,;\,(C\pv-1)\}$.`,h:r`La somme des coefficients est $2$.<br>$x_G=\dfrac{2-3-1}2=-1$ et $y_G=\dfrac{4+4+2}2=5$ : $G(-1\pv5)$.`}]},
{id:'ali',fr:'Alignement et droites concourantes',ar:'لإثبات أن ثلاثة مستقيمات تتلاقى، نجد مرجحا واحدا G ونجمع النقط اثنتين اثنتين بثلاث طرق: كل طريقة تضع G على مستقيم.',arf:'Pour montrer que trois droites se coupent en un point, on prend un seul barycentre G et on regroupe les points de trois façons : chaque façon place G sur une droite.',b:[
 {t:'Méthodes',h:r`$G$ est barycentre de $A$ et $B$ $\Rightarrow$ $A$, $B$ et $G$ sont alignés.<br><br>Trois droites sont concourantes si un même point $G$ appartient à chacune.`},
 {k:1,t:r`$ABC$ est un triangle, $\vv{AI}=\dfrac23\vv{AB}$, $J$ est le milieu de $[BC]$ et $\vv{AK}=\dfrac23\vv{AC}$. Montrer que $(AJ)$, $(BK)$ et $(CI)$ sont concourantes.`,h:r`$I=\mathrm{bar}\{(A\pv1)\,;\,(B\pv2)\}$, $J=\mathrm{bar}\{(B\pv2)\,;\,(C\pv2)\}$ et $K=\mathrm{bar}\{(A\pv1)\,;\,(C\pv2)\}$.<br>Soit $G=\mathrm{bar}\{(A\pv1)\,;\,(B\pv2)\,;\,(C\pv2)\}$. Par associativité :<br>$G=\mathrm{bar}\{(I\pv3)\,;\,(C\pv2)\}$, donc $G\in(CI)$.<br>$G=\mathrm{bar}\{(A\pv1)\,;\,(J\pv4)\}$, donc $G\in(AJ)$.<br>$G=\mathrm{bar}\{(K\pv3)\,;\,(B\pv2)\}$, donc $G\in(BK)$.<br>Les trois droites se coupent en $G$.`}]},
{id:'par',fr:'Segment, triangle, parallélogramme, homothétie',ar:'إشارات المعاملات تكفي لمعرفة مكان G: كلها من نفس الإشارة يعني داخل القطعة أو المثلث.',arf:'Les signes des coefficients suffisent pour situer G : tous de même signe, G est à l\'intérieur du segment ou du triangle.',b:[
 {t:'Situer un point',h:r`$(AB)$ est l'ensemble des barycentres de $A$ et $B$.<br>$[AB]$ : $\alpha$ et $\beta$ de même signe (l'un peut être nul).<br>Intérieur du triangle $ABC$ : $\alpha$, $\beta$, $\gamma$ non nuls et de même signe.<br>Si $\beta+\gamma=0$ et $\alpha\neq0$, $\beta\neq0$ : $(AG)\parallel(BC)$.`},
 {t:'Parallélogramme',h:r`$$\begin{gathered}ABCD\text{ est un parallélogramme}\\\iff A=\mathrm{bar}\{(B\pv1)\,;\,(C\pv-1)\,;\,(D\pv1)\}\end{gathered}$$`},
 {t:'Homothétie',h:r`Si $G=\mathrm{bar}\{(A\pv\alpha)\,;\,(B\pv\beta)\}$ avec $\alpha\beta\neq0$, alors $\vv{GB}=-\dfrac\alpha\beta\vv{GA}$ : $B$ est l'image de $A$ par l'homothétie de centre $G$ et de rapport $-\dfrac\alpha\beta$.`},
 {k:1,t:r`a) $A$, $B$, $C$ ne sont pas alignés et $D=\mathrm{bar}\{(A\pv1)\,;\,(B\pv-1)\,;\,(C\pv1)\}$. Nature de $ABCD$ ?<br>b) $G=\mathrm{bar}\{(A\pv2)\,;\,(B\pv6)\}$. Rapport de l'homothétie de centre $G$ qui transforme $A$ en $B$ ?`,h:r`a) $\vv{DA}-\vv{DB}+\vv{DC}=\vec0$, donc $\vv{DA}=\vv{DB}-\vv{DC}=\vv{CB}$, soit $\vv{AD}=\vv{BC}$ : $ABCD$ est un parallélogramme.<br>b) $-\dfrac26=-\dfrac13$.`}]},
{id:'lei',fr:'Fonction de Leibniz et ensembles de points',ar:'نختصر المجموع في شعاع واحد نحو G، فيصير الشرط على M مسافة فقط: دائرة أو محور قطعة. حرّك M بإصبعك.',arf:'On réduit la somme à un seul vecteur dirigé vers G : la condition sur M devient une simple distance, donc un cercle ou une médiatrice. Déplace M avec le doigt.',anim:'leibniz',b:[
 {t:'Fonction de Leibniz',h:r`$$\vec f(M)=\alpha\vv{MA}+\beta\vv{MB}+\gamma\vv{MC}$$Si $\alpha+\beta+\gamma\neq0$ : $\vec f(M)=(\alpha+\beta+\gamma)\vv{MG}$.<br>Si $\alpha+\beta+\gamma=0$ : $\vec f(M)$ est un <b>vecteur constant</b>. On le calcule en remplaçant $M$ par $A$, $B$ ou $C$.`},
 {t:'Ensembles de points',h:r`$MG=r$ (avec $r>0$) : cercle de centre $G$ et de rayon $r$.<br>$MI=MJ$ (avec $I\neq J$) : médiatrice de $[IJ]$.`},
 {k:1,t:r`$ABC$ est un triangle de centre de gravité $G$, et $A'$ est le milieu de $[BC]$. Déterminer l'ensemble des points $M$ tels que :<br>a) $\|\vv{MA}+\vv{MB}+\vv{MC}\|=6$<br>b) $\|\vv{MA}+\vv{MB}+\vv{MC}\|=\dfrac32\|\vv{MB}+\vv{MC}\|$<br>c) Réduire $\vv{MA}+\vv{MB}-2\vv{MC}$.`,h:r`a) $3MG=6$, soit $MG=2$ : cercle de centre $G$ et de rayon $2$.<br>b) $3MG=\dfrac32\times2MA'$, soit $MG=MA'$ : médiatrice de $[GA']$.<br>c) La somme des coefficients est nulle : le vecteur est constant. Avec $M=C$, on trouve $\vv{CA}+\vv{CB}$.`}]}],
qcm:[
{s:'poi',q:r`Le système $\{(A\pv2)\,;\,(B\pv-2)\}$ :`,a:['a pour barycentre le milieu de $[AB]$','n\'a pas de barycentre','a pour barycentre $A$'],r:1,e:r`La somme des coefficients est nulle.`},
{s:'poi',q:r`$G=\mathrm{bar}\{(A\pv1)\,;\,(B\pv4)\}$. Alors :`,a:[r`$\vv{AG}=\dfrac45\vv{AB}$`,r`$\vv{AG}=\dfrac15\vv{AB}$`,r`$\vv{AG}=4\vv{AB}$`],r:0,e:r`$\vv{AG}=\dfrac\beta{\alpha+\beta}\vv{AB}$ avec $\beta=4$.`},
{s:'pro',q:r`$\mathrm{bar}\{(A\pv4)\,;\,(B\pv6)\}$ est égal à :`,a:[r`$\mathrm{bar}\{(A\pv5)\,;\,(B\pv7)\}$`,r`$\mathrm{bar}\{(A\pv6)\,;\,(B\pv4)\}$`,r`$\mathrm{bar}\{(A\pv2)\,;\,(B\pv3)\}$`],r:2,e:r`On divise les deux coefficients par $2$.`},
{s:'pro',q:r`$G=\mathrm{bar}\{(A\pv3)\,;\,(B\pv2)\}$. Alors $3\vv{MA}+2\vv{MB}$ est égal à :`,a:[r`$5\vv{MG}$`,r`$6\vv{MG}$`,r`$\vec0$`],r:0,e:r`$(\alpha+\beta)\vv{MG}$, et $3+2=5$.`},
{s:'tro',q:r`L'isobarycentre de $A$, $B$ et $C$ est :`,a:['l\'orthocentre du triangle','le centre du cercle circonscrit','le centre de gravité du triangle'],r:2,e:'Les trois coefficients sont égaux.'},
{s:'tro',q:r`$I$ est le milieu de $[AB]$ et $G=\mathrm{bar}\{(A\pv2)\,;\,(B\pv2)\,;\,(C\pv1)\}$. Alors $G$ est le barycentre de :`,a:[r`$(I\pv2)$ et $(C\pv1)$`,r`$(I\pv4)$ et $(C\pv1)$`,r`$(I\pv1)$ et $(C\pv1)$`],r:1,e:r`$I$ reçoit la somme $2+2=4$.`},
{s:'coo',q:r`$A(0\pv3)$ et $B(6\pv0)$. $\mathrm{bar}\{(A\pv1)\,;\,(B\pv2)\}$ a pour coordonnées :`,a:[r`$(2\pv2)$`,r`$(4\pv1)$`,r`$(3\pv1{,}5)$`],r:1,e:r`$x=\dfrac{0+12}3=4$ et $y=\dfrac{3+0}3=1$.`},
{s:'par',q:'Les coefficients de $A$, $B$ et $C$ sont tous strictement positifs. Leur barycentre est :',a:['à l\'intérieur du triangle','sur un côté du triangle','à l\'extérieur du triangle'],r:0,e:'Les coefficients sont non nuls et de même signe.'},
{s:'par',q:r`$G=\mathrm{bar}\{(A\pv1)\,;\,(B\pv3)\}$. L'homothétie de centre $G$ qui transforme $A$ en $B$ a pour rapport :`,a:['$-3$',r`$\dfrac13$`,r`$-\dfrac13$`],r:2,e:r`$\vv{GA}+3\vv{GB}=\vec0$, donc $\vv{GB}=-\dfrac13\vv{GA}$.`},
{s:'lei',q:r`Le vecteur $2\vv{MA}+\vv{MB}-3\vv{MC}$ est :`,a:[r`égal à $6\vv{MG}$`,'constant',r`égal à $\vec0$ pour tout point $M$`],r:1,e:r`$2+1-3=0$ : il est égal à $2\vv{CA}+\vv{CB}$.`}],
type:[
{n:'Deux points',intro:r`$[AB]$ est un segment de $10$ cm.`,q:[
 {t:r`Placer $G=\mathrm{bar}\{(A\pv3)\,;\,(B\pv2)\}$ et $H=\mathrm{bar}\{(A\pv3)\,;\,(B\pv-1)\}$.`,i:['$\\vv{AG}=\\dfrac\\beta{\\alpha+\\beta}\\vv{AB}$.','$\\vv{AG}=\\dfrac\\beta{\\alpha+\\beta}\\vv{AB}$.'],s:r`$\vv{AG}=\dfrac25\vv{AB}$ : $AG=4$ cm, sur $[AB]$.<br>$\vv{AH}=-\dfrac12\vv{AB}$ : $AH=5$ cm, de l'autre côté de $A$ par rapport à $B$.`},
 {t:r`Calculer $GH$.`,i:['النقطة $A$ بين $H$ و$G$.','$A$ est entre $H$ et $G$.'],s:r`$GH=5+4=9$ cm.`},
 {t:r`Écrire $B$ comme barycentre de $A$ et $H$.`,i:['ابدأ من $3\\vv{HA}-\\vv{HB}=\\vec0$ وأدخل $B$.','Partir de $3\\vv{HA}-\\vv{HB}=\\vec0$ et introduire $B$.'],s:r`$3(\vv{HB}+\vv{BA})-\vv{HB}=\vec0$, donc $3\vv{BA}+2\vv{HB}=\vec0$, soit $3\vv{BA}-2\vv{BH}=\vec0$.<br>$B=\mathrm{bar}\{(A\pv3)\,;\,(H\pv-2)\}$.`}]},
{n:'La balance',intro:r`Une tige légère $[AB]$ de $60$ cm porte une masse de $4$ kg en $A$ et une masse de $2$ kg en $B$. Elle est en équilibre sur un support placé au barycentre $G$ des deux masses.`,q:[
 {t:r`À quelle distance de $A$ faut-il placer le support ?`,i:['$G=\\mathrm{bar}\\{(A\\pv4)\\,;\\,(B\\pv2)\\}$.','$G=\\mathrm{bar}\\{(A\\pv4)\\,;\\,(B\\pv2)\\}$.'],s:r`$\vv{AG}=\dfrac26\vv{AB}$, donc $AG=20$ cm.`},
 {t:r`On garde $4$ kg en $A$. Quelle masse $m$ faut-il en $B$ pour que l'équilibre soit à $15$ cm de $A$ ?`,i:['$\\dfrac m{4+m}=\\dfrac{15}{60}$.','$\\dfrac m{4+m}=\\dfrac{15}{60}$.'],s:r`$\dfrac m{4+m}=\dfrac14$, donc $4m=4+m$ et $m=\dfrac43\approx1{,}33$ kg.`}]},
{n:'Construire et décomposer',intro:r`$ABC$ est un triangle et $G=\mathrm{bar}\{(A\pv1)\,;\,(B\pv1)\,;\,(C\pv2)\}$.`,q:[
 {t:r`Construire $G$ avec le milieu $I$ de $[AB]$.`,i:['اجمع $A$ و$B$.','Regrouper $A$ et $B$.'],s:r`$I=\mathrm{bar}\{(A\pv1)\,;\,(B\pv1)\}$, donc $G=\mathrm{bar}\{(I\pv2)\,;\,(C\pv2)\}$ : $G$ est le milieu de $[IC]$.`},
 {t:r`Exprimer $\vv{AG}$ en fonction de $\vv{AB}$ et $\vv{AC}$.`,i:['المجموع هو 4.','La somme est $4$.'],s:r`$\vv{AG}=\dfrac14\vv{AB}+\dfrac12\vv{AC}$.`},
 {t:r`$(AG)$ coupe $(BC)$ en $J$. Écrire $J$ comme barycentre de $B$ et $C$, puis exprimer $\vv{BJ}$.`,i:['اجمع $B$ و$C$.','Regrouper $B$ et $C$.'],s:r`Soit $J'=\mathrm{bar}\{(B\pv1)\,;\,(C\pv2)\}$. Alors $G=\mathrm{bar}\{(A\pv1)\,;\,(J'\pv3)\}$, donc $J'\in(AG)\cap(BC)$ : $J'=J$.<br>$\vv{BJ}=\dfrac23\vv{BC}$.`}]},
{n:'Avec des coordonnées',intro:r`$A(2\pv1)$, $B(-1\pv4)$ et $C(3\pv-2)$.`,q:[
 {t:r`Calculer les coordonnées de $G=\mathrm{bar}\{(A\pv2)\,;\,(B\pv-1)\,;\,(C\pv3)\}$.`,i:['المجموع هو 4.','La somme est $4$.'],s:r`$x_G=\dfrac{4+1+9}4=\dfrac72$ et $y_G=\dfrac{2-4-6}4=-2$ : $G\left(\dfrac72\pv-2\right)$.`},
 {t:r`Déterminer $\gamma$ pour que $\mathrm{bar}\{(A\pv1)\,;\,(B\pv1)\,;\,(C\pv\gamma)\}$ soit sur l'axe des abscisses. Donner alors son abscisse.`,i:['الترتيب يساوي 0.','L\'ordonnée est nulle.'],s:r`$1+4-2\gamma=0$, donc $\gamma=\dfrac52$. La somme vaut $\dfrac92\neq0$.<br>Abscisse : $\dfrac{2-1+\frac{15}2}{\frac92}=\dfrac{17}9$.`}]},
{n:'Trois droites concourantes',intro:r`$ABC$ est un triangle. $\vv{AI}=\dfrac34\vv{AB}$, $\vv{BJ}=\dfrac25\vv{BC}$ et $\vv{CK}=\dfrac13\vv{CA}$.`,q:[
 {t:r`Écrire $I$, $J$ et $K$ comme barycentres de deux sommets, avec les mêmes coefficients pour $A$, $B$ et $C$.`,i:['ابدأ بـ $I=\\mathrm{bar}\\{(A\\pv1)\\,;\\,(B\\pv3)\\}$.','Commencer par $I=\\mathrm{bar}\\{(A\\pv1)\\,;\\,(B\\pv3)\\}$.'],s:r`$I=\mathrm{bar}\{(A\pv1)\,;\,(B\pv3)\}$, $J=\mathrm{bar}\{(B\pv3)\,;\,(C\pv2)\}$, $K=\mathrm{bar}\{(C\pv2)\,;\,(A\pv1)\}$.`},
 {t:r`Démontrer que $(AJ)$, $(BK)$ et $(CI)$ sont concourantes.`,i:['خذ $G$ بالمعاملات 1 و3 و2.','Prendre $G$ avec les coefficients $1$, $3$ et $2$.'],s:r`Soit $G=\mathrm{bar}\{(A\pv1)\,;\,(B\pv3)\,;\,(C\pv2)\}$.<br>$G=\mathrm{bar}\{(I\pv4)\,;\,(C\pv2)\}\in(CI)$ ;<br>$G=\mathrm{bar}\{(A\pv1)\,;\,(J\pv5)\}\in(AJ)$ ;<br>$G=\mathrm{bar}\{(K\pv3)\,;\,(B\pv3)\}\in(BK)$.<br>Les droites se coupent en $G$, qui est aussi le milieu de $[BK]$.`},
 {t:r`Exprimer $\vv{AG}$ en fonction de $\vv{AB}$ et $\vv{AC}$.`,i:['المجموع هو 6.','La somme est $6$.'],s:r`$\vv{AG}=\dfrac36\vv{AB}+\dfrac26\vv{AC}=\dfrac12\vv{AB}+\dfrac13\vv{AC}$.`}]},
{n:'Ensembles de points',intro:r`$ABC$ est un triangle et $C'$ est le milieu de $[AB]$. Déterminer l'ensemble des points $M$ du plan tels que :`,q:[
 {t:r`$\|2\vv{MA}+\vv{MB}\|=\|\vv{MA}+2\vv{MC}\|$`,i:['مرجح لكل طرف، والمجموع نفسه.','Un barycentre pour chaque membre, avec la même somme.'],s:r`$I=\mathrm{bar}\{(A\pv2)\,;\,(B\pv1)\}$ et $J=\mathrm{bar}\{(A\pv1)\,;\,(C\pv2)\}$.<br>$3MI=3MJ$ : médiatrice de $[IJ]$.`},
 {t:r`$\|\vv{MA}+\vv{MB}\|=AB$`,i:['$\\vv{MA}+\\vv{MB}=2\\vv{MC\'}$.','$\\vv{MA}+\\vv{MB}=2\\vv{MC\'}$.'],s:r`$2MC'=AB$, soit $MC'=\dfrac{AB}2$ : cercle de diamètre $[AB]$.`},
 {t:r`$\|\vv{MA}+\vv{MB}+2\vv{MC}\|=\|\vv{MA}+\vv{MB}-2\vv{MC}\|$`,i:['مجموع المعاملات في الطرف الثاني صفر.','Dans le second membre, la somme des coefficients est nulle.'],s:r`Soit $K=\mathrm{bar}\{(A\pv1)\,;\,(B\pv1)\,;\,(C\pv2)\}$, milieu de $[CC']$. Le premier membre vaut $4MK$.<br>Le second est constant : $\|\vv{CA}+\vv{CB}\|=2CC'$.<br>$MK=\dfrac{CC'}2$ : cercle de diamètre $[CC']$.`}]},
{n:'La moyenne est un barycentre',intro:r`Dans une matière, le premier devoir a pour coefficient $2$, le second $3$ et la composition $5$. Brahim a eu $8$ et $14$ aux devoirs.`,q:[
 {t:r`Sur un axe, $A$, $B$ et $C$ ont pour abscisses $8$, $14$ et $x$. Écrire sa moyenne comme l'abscisse d'un barycentre.`,i:['المعاملات 2 و3 و5.','Les coefficients sont $2$, $3$ et $5$.'],s:r`C'est l'abscisse de $G=\mathrm{bar}\{(A\pv2)\,;\,(B\pv3)\,;\,(C\pv5)\}$ : $x_G=\dfrac{16+42+5x}{10}=\dfrac{58+5x}{10}$.`},
 {t:r`Quelle note minimale lui faut-il à la composition pour avoir au moins $12$ de moyenne ?`,i:['$58+5x\\geq120$.','$58+5x\\geq120$.'],s:r`$5x\geq62$, donc $x\geq12{,}4$.`}]}]});
// Barycentre pour la 5D : sans homothétie, fonction de Leibniz ni ensembles de points
const B5=CHAPS.at(-1),par=B5.cours.find(c=>c.id==='par');
CHAPS.push({...B5,id:'bary5d',cl:'5D',cls:['5d'],ar:'قسم 5D، الفصل السادس',arf:'Classe de 5D, chapitre 6',
 cours:B5.cours.filter(c=>c.id!=='lei').map(c=>c!==par?c:{...c,fr:'Segment, triangle, parallélogramme',b:[par.b[0],par.b[1],
  {k:1,t:r`$A$, $B$, $C$ ne sont pas alignés et $D=\mathrm{bar}\{(A\pv1)\,;\,(B\pv-1)\,;\,(C\pv1)\}$. Nature de $ABCD$ ?`,h:r`$\vv{DA}-\vv{DB}+\vv{DC}=\vec0$, donc $\vv{DA}=\vv{DB}-\vv{DC}=\vv{CB}$, soit $\vv{AD}=\vv{BC}$ : $ABCD$ est un parallélogramme.`}]}),
 qcm:[...B5.qcm.filter(q=>q.s!=='lei'&&!q.q.includes('homothétie')),
  {s:'par',q:r`$G=\mathrm{bar}\{(A\pv5)\,;\,(B\pv-2)\}$. Le point $G$ est :`,a:['entre $A$ et $B$','au milieu de $[AB]$','sur $(AB)$, hors de $[AB]$'],r:2,e:'Les coefficients sont de signes contraires.'},
  {s:'ali',q:r`$G=\mathrm{bar}\{(A\pv1)\,;\,(B\pv1)\,;\,(C\pv3)\}$ et $J=\mathrm{bar}\{(B\pv1)\,;\,(C\pv3)\}$. Alors $G$ appartient à la droite :`,a:['$(AJ)$','$(BJ)$','$(BC)$'],r:0,e:r`Par associativité, $G=\mathrm{bar}\{(A\pv1)\,;\,(J\pv4)\}$.`}],
 type:B5.type.filter(e=>e.n!=='Ensembles de points')});
}
