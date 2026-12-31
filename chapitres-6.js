// Chapitres de 6C et 6D : fonctions, limites, dérivation
{
const {$,$$,nb,deux,pas}=GH,W=432,O='#f28c28',BL='#7fd4e6',JA='#ffd166',PA='#cfe4e9';
const rep=(x,y,H)=>{const X=v=>(v-x[0])/(x[1]-x[0])*W,Y=v=>H-(v-y[0])/(y[1]-y[0])*H;let g='';for(let k=Math.ceil(x[0]);k<=x[1];k++)g+=`M${X(k)} 0V${H}`;for(let k=Math.ceil(y[0]);k<=y[1];k++)g+=`M0 ${Y(k)}H${W}`;
  return{X,Y,fond:`<path d="${g}" stroke="#1d5567"/><path d="M0 ${Y(0)}H${W}M${X(0)} 0V${H}" stroke="#9cc5ce" stroke-width="1.6"/><text x="${X(1)}" y="${Y(0)+16}" fill="${PA}" font-size="13" text-anchor="middle">1</text><text x="${X(0)-6}" y="${Y(1)+5}" fill="${PA}" font-size="13" text-anchor="end">1</text>`,
  c:(f,a=x[0],b=x[1],s='#fff',w=3,p='')=>{let d='',on=0;for(let k=0;k<=300;k++){const t=a+(b-a)*k/300,z=f(t);if(!isFinite(z)||Math.abs(Y(z))>4*H){on=0;continue}d+=`${on?'L':'M'}${X(t).toFixed(1)} ${Y(z).toFixed(1)}`;on=1}return`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}"${p?` stroke-dasharray="${p}"`:''}/>`},
  p:(a,b,s=O,q=7)=>`<circle cx="${X(a)}" cy="${Y(b)}" r="${q}" fill="${s}"/>`}};
const cadre=(H,l,s='')=>`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${l}"></svg><div class="out fr"></div><div class="say" aria-live="polite"></div>${s}`;
const cases=L=>L.map(k=>`<div><span>${k[0]}</span><b>${k[1]}</b></div>`).join('');
const boutons=L=>`<div class="pre fr" style="flex-wrap:wrap">${L.map((n,k)=>`<button type="button" data-f="${k}">${n}</button>`).join('')}</div>`;
const presse=(el,i)=>$$('[data-f]',el).forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
const curs=(n,a,b,s,l)=>`<label class="u0"><span>${l}</span><input data-${n} type="range" min="${a}" max="${b}" step="${s}"></label>`;
const vir=(v,k=4)=>String(+v.toFixed(k)).replace('.',',').replace('-','−');

// x se rapproche de a = 1
function limite(el){
  const F=[{n:'(x² − 1)/(x − 1)',f:x=>x+1,l:['2','2']},{n:'x + 1, puis x² + 2',f:x=>x<1?x+1:x*x+2,l:['2','3']},{n:'1/(x − 1)²',f:x=>1/(x-1)**2,l:['+∞','+∞']}],D=[1,.5,.2,.1,.01,.001],R=rep([-1.6,3.4],[-1,6],300);let i=0,t=-5.5;
  el.innerHTML=cadre(300,'سلوك الدالة قرب العدد 1',curs('t',-5.5,5.5,1,deux('قرّب x من 1','Approche x de 1')))+boutons(F.map(f=>f.n));
  const S=v=>v<0?-1:1,draw=()=>{const f=F[i].f,g=t<0,k=5-Math.floor(Math.abs(t)),x=1+S(t)*D[k],l=F[i].l[g?0:1];
    $('svg',el).innerHTML=R.fond+R.c(f,-1.6,.999)+R.c(f,1.001,3.4)+(i===0?`<circle cx="${R.X(1)}" cy="${R.Y(2)}" r="6" fill="#0a3341" stroke="#fff" stroke-width="2.5"/>`:i===1?`<circle cx="${R.X(1)}" cy="${R.Y(2)}" r="6" fill="#0a3341" stroke="#fff" stroke-width="2.5"/>${R.p(1,3,'#fff',6)}`:`<path d="M${R.X(1)} 0V300" stroke="${JA}" stroke-dasharray="7 5" stroke-width="2"/>`)+(R.Y(f(x))>0?`<path d="M${R.X(x)} ${R.Y(0)}V${R.Y(f(x))}H${R.X(0)}" stroke="${O}" stroke-dasharray="4 4" fill="none"/>${R.p(x,f(x))}`:'');
    $('.out',el).innerHTML=cases([['x =',vir(x)],['f(x) =',vir(f(x))]]);
    $('.say',el).innerHTML=(g?deux(`من اليسار: f(x) يؤول إلى ${l==='+∞'?'<bdi dir="ltr">+∞</bdi>':l}.`,`À gauche de 1, f(x) tend vers ${l}.`):deux(`من اليمين: f(x) يؤول إلى ${l==='+∞'?'<bdi dir="ltr">+∞</bdi>':l}.`,`À droite de 1, f(x) tend vers ${l}.`))+' '+(i===1?deux('النهايتان مختلفتان، فلا نهاية عند 1.','Les deux limites sont différentes : pas de limite en 1.'):i===0?deux('العدد 1 خارج المجال، ومع ذلك النهاية موجودة.','1 n\'est pas dans le domaine, et pourtant la limite existe.'):deux('المستقيم x = 1 مقارب عمودي.','La droite x = 1 est une asymptote verticale.'));
    $('input',el).value=t;presse(el,i)};
  el.addEventListener('input',e=>{t=+e.target.value;draw()});
  el.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){i=+b.dataset.f;draw()}});draw();
}

// Écart entre la courbe et son asymptote oblique
function asymptote(el){
  const f=x=>x+1+2/(x-1),R=rep([-9,11],[-8,12],340);let x=2.5;
  el.innerHTML=cadre(340,'المنحنى ومقاربه المائل',curs('x',-8.5,10.5,.5,deux('حرّك M','Déplace M')));
  const draw=()=>{const t=x===1,e=t?0:f(x)-x-1;
    $('svg',el).innerHTML=R.fond+`<path d="M${R.X(1)} 0V340" stroke="${JA}" stroke-width="2" stroke-dasharray="7 5"/>`+R.c(x=>x+1,-9,11,JA,2,'7 5')+R.c(f,-9,.99)+R.c(f,1.01,11)+(t?'':`<path d="M${R.X(x)} ${R.Y(f(x))}V${R.Y(x+1)}" stroke="${O}" stroke-width="4"/>${R.p(x,f(x))}${R.p(x,x+1,JA,5)}`);
    $('.out',el).innerHTML=cases([['x =',vir(x,1)],['f(x) =',t?'—':vir(f(x),2)],['f(x) − (x + 1) =',t?'—':vir(e,2)]]);
    $('.say',el).innerHTML=t?deux('العدد 1 خارج المجال: هنا المقارب العمودي.','1 n\'est pas dans le domaine : c\'est l\'asymptote verticale.'):e>0?deux('الفرق موجب: المنحنى فوق المقارب. كلما كبر x، صغر الفرق.','Écart positif : la courbe est au-dessus. Plus x est grand, plus l\'écart est petit.'):deux('الفرق سالب: المنحنى تحت المقارب، ويقترب منه نحو اليسار.','Écart négatif : la courbe est au-dessous et s\'en approche vers la gauche.');$('input',el).value=x};
  el.addEventListener('input',e=>{x=+e.target.value;draw()});draw();
}

// La sécante devient tangente
function secante(el){
  const f=x=>x*x/2,R=rep([-2.6,4],[-1.6,5.4],320);let h=2;
  el.innerHTML=cadre(320,'القاطع يصير مماسا',curs('h',-2,2,.1,'h'));
  const draw=()=>{const m=1+h/2,z=h===0;
    $('svg',el).innerHTML=R.fond+R.c(f)+R.c(x=>m*(x-1)+.5,-2.6,4,z?'#7fe0c4':JA,3)+(z?'':`<path d="M${R.X(1)} ${R.Y(.5)}H${R.X(1+h)}V${R.Y(f(1+h))}" stroke="${BL}" stroke-width="2" stroke-dasharray="5 4" fill="none"/>${R.p(1+h,f(1+h),BL)}`)+R.p(1,.5);
    $('.out',el).innerHTML=cases([['f(x) =','x²/2'],['h =',vir(h,1)],[z?'f ′(1) =':'[f(1 + h) − f(1)]/h =',vir(m,2)]]);
    $('.say',el).innerHTML=z?deux('اندمجت النقطتان: صار القاطع مماسا، وميله هو العدد المشتق 1.','Les deux points sont confondus : la sécante est devenue la tangente, de pente 1.'):deux('هذا ميل القاطع. قرّب h من 0 وانظر إليه.','C\'est la pente de la sécante. Rapproche h de 0 et regarde-la.');$('input',el).value=h};
  el.addEventListener('input',e=>{h=Math.round(e.target.value*10)/10;draw()});draw();
}

// Primitives : même pente, hauteurs différentes
function primitives(el){
  const F=x=>x**3/3-x,R=rep([-3.2,3.2],[-4.4,4.4],340);let c=1,x=-1.5;
  el.innerHTML=cadre(340,'منحنيات الدوال الأصلية',curs('c',-3,3,.5,'c')+curs('x',-2.4,2.4,.1,'x'));
  const draw=()=>{const m=x*x-1,s=.75/Math.sqrt(1+m*m),seg=(k,t,w)=>`<path d="M${R.X(x-s)} ${R.Y(F(x)+k-m*s)}L${R.X(x+s)} ${R.Y(F(x)+k+m*s)}" stroke="${t}" stroke-width="${w}"/>`;
    $('svg',el).innerHTML=R.fond+[-2,0,2].filter(k=>k!==c).map(k=>R.c(t=>F(t)+k,-3.2,3.2,'#4f8797',2)+seg(k,JA,2.5)).join('')+R.c(t=>F(t)+c)+seg(c,O,5)+R.p(x,F(x)+c,O,5.5);
    $('.out',el).innerHTML=cases([['F(x) =','x³/3 − x'+(c?(c<0?' − ':' + ')+vir(Math.abs(c),1):'')],['f(x) =','x² − 1'],[`f(${vir(x,1)}) =`,vir(m,2)]]);
    $('.say',el).innerHTML=deux('تغيير c يرفع المنحنى أو ينزله، لكن ميل المماس عند x يبقى نفسه: f(x).','Changer c monte ou descend la courbe, mais la pente de la tangente en x reste la même : f(x).');$('[data-c]',el).value=c;$('[data-x]',el).value=x};
  el.addEventListener('input',e=>{'c'in e.target.dataset?c=+e.target.value:x=Math.round(e.target.value*10)/10;draw()});draw();
}

// Courbes déduites de celle de f(x) = x² − 2
function associee(el){
  const f=x=>x*x-2,G=[['f(x)',f],['−f(x)',x=>-f(x)],['|f(x)|',x=>Math.abs(f(x))]],R=rep([-5.4,5.4],[-4.4,5.4],340);let i=0,v=[2,1];
  el.innerHTML=cadre(340,'منحنى دالة مرفقة',boutons(G.map(g=>g[0]))+'<div class="pas fr"></div>');
  const draw=()=>{const[a,b]=v,g=G[i][1],s=(t,n)=>n?`${n<0?' + ':' − '}${Math.abs(n)}`:'',X=a?`x${s('',a)}`:'x',B=b?(b<0?' − ':' + ')+Math.abs(b):'';
    $('svg',el).innerHTML=R.fond+R.c(f,-5.4,5.4,BL,2,'6 5')+(a||b?`<path d="M${R.X(0)} ${R.Y(g(0))}L${R.X(a)} ${R.Y(g(0)+b)}" stroke="${JA}" stroke-width="3"/>`:'')+R.c(x=>g(x-a)+b,-5.4,5.4,O,3.5)+R.p(a,g(0)+b,JA,6);
    $('.out',el).innerHTML=cases([['f(x) =','x² − 2'],['g(x) =',(i===1?`−f(${X})`:i===2?`|f(${X})|`:`f(${X})`)+B]]);
    const A=['','تماثل بالنسبة إلى (Ox)','ما تحت (Ox) ينعكس إلى الأعلى'][i],E=['','Symétrie par rapport à (Ox)','La partie sous (Ox) est retournée vers le haut'][i],w=`(${nb(a)} ; ${nb(b)})`,m=a||b;
    $('.say',el).innerHTML=deux(m?`${i?A+'، ثم ':''}إزاحة بالشعاع <bdi dir="ltr" style="white-space:nowrap">${w}</bdi>.`:(A||'نفس المنحنى')+'.',m?`${i?E+', puis t':'T'}ranslation de vecteur ${w}.`:(E||'Même courbe')+'.');
    $('.pas',el).innerHTML=pas('a',a,0)+pas('b',b,1);presse(el,i)};
  el.addEventListener('click',e=>{const q=e.target.closest('[data-f]'),b=e.target.closest('[data-d],[data-u]');if(q){i=+q.dataset.f;draw()}else if(b){const u='u'in b.dataset,k=+(u?b.dataset.u:b.dataset.d);v[k]=Math.max(-3,Math.min(3,v[k]+(u?1:-1)));draw();$(`[data-${u?'u':'d'}="${k}"]`,el).focus({preventScroll:true})}});draw();
}
Object.assign(OUTILS,{limite,asymptote,secante,primitives,associee});

// Tableau de variation, comme en 7D
const TV=(n,x,s,v)=>{
  const c=(t,p)=>t?`<span class="${p}">$${t}$</span>`:'',al=i=>i%2?`<td class="g">${s[i]==='+'?'↗':'↘'}</td>`:v[i/2].l?`<td class="dd"><i>${c(...v[i/2].l)}</i><i>${c(...v[i/2].r)}</i></td>`:`<td>${v[i/2][0]?c(...v[i/2]):''}</td>`;
  return `<div class="tvw"><table class="tva"><tr><th>$x$</th>${s.map((_,i)=>`<td>${i%2?'':`$${x[i/2]}$`}</td>`).join('')}</tr><tr><th>$${n}'(x)$</th>${s.map(k=>`<td${k==='||'?' class="dd"':''}>${k==='||'||!k?'':`$${k}$`}</td>`).join('')}</tr><tr class="v"><th>$${n}(x)$</th>${s.map((_,i)=>al(i)).join('')}</tr></table></div>`};
const r=String.raw,I='\\infty',MI=['-'+I,'b'],PI=['+'+I,'h'],tab=(a,L)=>`<table><tr>${a.map(x=>`<th>${x}</th>`).join('')}</tr>${L.map(l=>`<tr>${l.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

window.CHAPS.push(
{id:'fonc6',cl:'6C-6D',cahier:'6cd',rang:4,fr:'Fonctions, limites et continuité',ar:'قسما 6C و6D، الفصل الخامس',arf:'Classes de 6C et 6D, chapitre 5',simple:1,
mots:{'سلوك الدالة قرب العدد 1':'Comportement de la fonction près de 1','المنحنى ومقاربه المائل':'La courbe et son asymptote oblique'},
cours:[
{id:'dom',fr:'Ensemble de définition',ar:'قبل أي حساب نسأل: ما هي الأعداد التي لها صورة؟ لا نقسم على صفر، ولا نأخذ جذر عدد سالب.',arf:'Avant tout calcul, on se demande quels nombres ont une image : on ne divise pas par zéro, et on ne prend pas la racine d\'un nombre négatif.',b:[
 {t:'Définition',h:r`L'<b>ensemble de définition</b> $D_f$ est l'ensemble des réels $x$ pour lesquels $f(x)$ existe.`},
 {t:'Règles',h:tab(['Expression','Condition'],[['polynôme',r`aucune : $D_f=\RR$`],[r`$\dfrac{u(x)}{v(x)}$`,r`$v(x)\neq0$`],[r`$\sqrt{u(x)}$`,r`$u(x)\geq0$`],[r`$\dfrac{u(x)}{\sqrt{v(x)}}$`,r`$v(x)>0$`]])},
 {t:'Fonction composée',h:r`$(g\circ f)(x)=g(f(x))$. Il faut $x\in D_f$ et $f(x)\in D_g$.`},
 {k:1,t:r`Déterminer l'ensemble de définition :<br>a) $f(x)=\dfrac{x+4}{x^2-x-2}$<br>b) $g(x)=\sqrt{\dfrac{x-1}{x+2}}$<br>c) $h=v\circ u$ avec $u(x)=2x-3$ et $v(x)=\sqrt x$`,h:r`a) $x^2-x-2=(x+1)(x-2)$, donc $D_f=\RR\setminus\{-1\pv2\}$.<br>b) $$\begin{array}{c|ccccc}x&&-2&&1&\\\hline x-1&-&&-&0&+\\x+2&-&0&+&&+\\\hline \frac{x-1}{x+2}&+&||&-&0&+\end{array}$$$D_g=\,]-\infty\pv-2[\,\cup\,[1\pv+\infty[$.<br>c) $h(x)=\sqrt{2x-3}$, donc $D_h=\left[\dfrac32\pv+\infty\right[$.`}]},
{id:'sym',fr:'Parité, périodicité et symétries',ar:'إذا كان المنحنى متناظرا، ندرس نصفه فقط ثم نكمله. وإذا كانت الدالة دورية، ندرس دورة واحدة ونكررها.',arf:'Si la courbe est symétrique, on en étudie seulement la moitié, puis on la complète. Si la fonction est périodique, on étudie une seule période et on la répète.',b:[
 {t:'Parité et symétries',h:r`$D_f$ doit être symétrique. Pour tout $x\in D_f$ :`+tab(['Condition','Courbe'],[[r`$f(-x)=f(x)$<br>$f$ est paire`,'axe $(Oy)$'],[r`$f(-x)=-f(x)$<br>$f$ est impaire`,'centre $O$'],[r`$f(2a-x)=f(x)$`,'axe $x=a$'],[r`$f(2a-x)+f(x)=2b$`,r`centre $A(a\pv b)$`]])},
 {t:'Périodicité',h:r`$f$ est périodique de période $T>0$ si, pour tout $x\in D_f$, $x+T$ et $x-T$ sont dans $D_f$ et $f(x+T)=f(x)$.<br>$\cos(ax+b)$ et $\sin(ax+b)$ ont pour période $\dfrac{2\pi}{|a|}$.`},
 {k:1,t:r`a) Montrer que $x=2$ est un axe de symétrie de la courbe de $f(x)=x^2-4x+1$.<br>b) Montrer que $A(1\pv3)$ est un centre de symétrie de la courbe de $g(x)=\dfrac{3x+1}{x-1}$.`,h:r`a) $D_f=\RR$ et $f(4-x)=(4-x)^2-4(4-x)+1$<br>$=16-8x+x^2-16+4x+1=x^2-4x+1=f(x)$.<br>b) $D_g=\RR\setminus\{1\}$. $g(2-x)=\dfrac{3(2-x)+1}{2-x-1}=\dfrac{7-3x}{1-x}=\dfrac{3x-7}{x-1}$.<br>$g(2-x)+g(x)=\dfrac{6x-6}{x-1}=6=2\times3$.`}]},
{id:'lim',fr:'Limite en un point',ar:'النهاية تجيب عن سؤال واحد: إلى أين يذهب f(x) عندما يقترب x من a؟ لا يهم هل f(a) موجودة. قرّب x من 1 من الجهتين.',arf:'La limite répond à une seule question : où va f(x) quand x se rapproche de a ? Peu importe que f(a) existe. Approche x de 1 des deux côtés.',anim:'limite',b:[
 {t:'Définition',h:r`$\limx a f(x)=\ell$ signifie que $f(x)$ est aussi proche que l'on veut de $\ell$ dès que $x$ est assez proche de $a$.`},
 {t:'Limites à gauche et à droite',h:r`$x\to a^-$ : $x$ tend vers $a$ avec $x<a$.<br>$x\to a^+$ : $x$ tend vers $a$ avec $x>a$.<br>Si les deux limites sont égales à $\ell$, alors $\limx a f(x)=\ell$. Si elles sont différentes, $f$ n'a pas de limite en $a$.`},
 {k:1,t:r`$f(x)=3x-1$ si $x<2$ et $f(x)=x^2+1$ si $x\geq2$. $f$ a-t-elle une limite en $2$ ?`,h:r`$\limx{2^-}f(x)=3\times2-1=5$ et $\limx{2^+}f(x)=2^2+1=5$.<br>Les limites sont égales : $\limx2f(x)=5$.`}]},
{id:'inf',fr:'Limites et infini',ar:'عند ما لا نهاية، الحد ذو الدرجة الأكبر يحكم وحده، والباقي يصبح صغيرا أمامه.',arf:'À l\'infini, le terme de plus haut degré commande : les autres deviennent négligeables devant lui.',b:[
 {t:'Limites de référence',h:r`Pour $n\in\mathbb N^*$ :$$\limx{+\infty}x^n=+\infty\qquad\limx{+\infty}\sqrt x=+\infty$$$$\limx{\pm\infty}\frac1{x^n}=0$$$$\limx{0^+}\frac1x=+\infty\qquad\limx{0^-}\frac1x=-\infty$$$\limx{-\infty}x^n=+\infty$ si $n$ est pair, $-\infty$ si $n$ est impair.`},
 {t:'Polynômes et fractions en ± ∞',h:r`Un <b>polynôme</b> a la même limite que son terme de plus haut degré.<br>Une <b>fraction rationnelle</b> a la même limite que le quotient des termes de plus haut degré.`},
 {t:'Quotient par 0',h:r`Si $\ell>0$ : $\dfrac\ell{0^+}\to+\infty$ et $\dfrac\ell{0^-}\to-\infty$. Si $\ell<0$, c'est le contraire.<br>On cherche donc le signe du dénominateur.`},
 {k:1,t:r`Calculer :<br>a) $\limx{-\infty}(-2x^3+x^2+7)$<br>b) $\limx{+\infty}\dfrac{5x-1}{2x+3}$<br>c) $\limx{3^-}\dfrac{2x+1}{x-3}$ et $\limx{3^+}\dfrac{2x+1}{x-3}$`,h:r`a) $\limx{-\infty}(-2x^3)=+\infty$.<br>b) $\limx{+\infty}\dfrac{5x}{2x}=\dfrac52$.<br>c) Le numérateur tend vers $7>0$. À gauche de $3$, $x-3<0$ : la limite est $-\infty$. À droite, $x-3>0$ : la limite est $+\infty$.`}]},
{id:'ind',fr:'Formes indéterminées',ar:'عند شكل غير محدد لا نستنتج شيئا: نغيّر كتابة العبارة حتى يختفي المشكل، ثم نحسب.',arf:'Devant une forme indéterminée, on ne conclut rien : on transforme l\'écriture jusqu\'à ce que le problème disparaisse, puis on calcule.',b:[
 {t:'Les quatre formes',h:r`$$\frac00\qquad\frac\infty\infty\qquad0\times\infty\qquad+\infty-\infty$$`},
 {t:'Que faire ?',h:tab(['Situation','Méthode'],[[r`$\frac00$ avec des polynômes`,r`factoriser par $(x-a)$ et simplifier`],['racine carrée','multiplier par l\'expression conjuguée'],[r`polynômes en $\pm\infty$`,'garder les termes de plus haut degré'],['sinus, cosinus','utiliser les limites usuelles']])},
 {t:'Limites trigonométriques',h:r`$$\limx0\frac{\sin x}x=1\qquad\limx0\frac{\tan x}x=1$$$$\limx0\frac{1-\cos x}{x^2}=\frac12\qquad\limx0\frac{1-\cos x}x=0$$`},
 {k:1,t:r`Calculer :<br>a) $\limx2\dfrac{x^2+x-6}{x-2}$<br>b) $\limx4\dfrac{\sqrt{x+5}-3}{x-4}$<br>c) $\limx{+\infty}\left(\sqrt{x^2+6x}-x\right)$<br>d) $\limx0\dfrac{\sin3x}x$`,h:r`a) $\dfrac{(x-2)(x+3)}{x-2}=x+3\to5$.<br>b) $\dfrac{x+5-9}{(x-4)(\sqrt{x+5}+3)}=\dfrac1{\sqrt{x+5}+3}\to\dfrac16$.<br>c) $\dfrac{6x}{\sqrt{x^2+6x}+x}=\dfrac6{\sqrt{1+\frac6x}+1}\to3$.<br>d) $3\times\dfrac{\sin3x}{3x}\to3\times1=3$.`}]},
{id:'com',fr:'Théorèmes de comparaison',ar:'إذا كانت الدالة محصورة بين دالتين تذهبان إلى نفس العدد، فهي مجبرة على الذهاب معهما. نستعملها كثيرا مع sin وcos.',arf:'Si une fonction est coincée entre deux autres qui vont vers le même nombre, elle est obligée d\'y aller aussi. C\'est très utile avec sin et cos.',b:[
 {t:'Gendarmes',h:r`Si $u(x)\leq f(x)\leq v(x)$ et $\lim u=\lim v=\ell$, alors $\lim f=\ell$.<br>Cas utile : si $|f(x)-\ell|\leq u(x)$ et $\lim u=0$, alors $\lim f=\ell$.`},
 {t:'Comparaison à l\'infini',h:r`Si $f(x)\geq u(x)$ et $\lim u=+\infty$, alors $\lim f=+\infty$.<br>Si $f(x)\leq u(x)$ et $\lim u=-\infty$, alors $\lim f=-\infty$.`},
 {k:1,t:r`Calculer : a) $\limx{+\infty}\dfrac{2x+\cos x}x$ ; b) $\limx0x^2\sin\dfrac1x$.`,h:r`a) $\left|\dfrac{2x+\cos x}x-2\right|=\dfrac{|\cos x|}x\leq\dfrac1x\to0$ : la limite est $2$.<br>b) $\left|x^2\sin\dfrac1x\right|\leq x^2\to0$ : la limite est $0$.`}]},
{id:'con',fr:'Continuité',ar:'دالة مستمرة: نرسم منحناها دون رفع القلم. الشرط بسيط: النهاية تساوي الصورة.',arf:'Une fonction continue se trace sans lever le crayon. La condition est simple : la limite est égale à l\'image.',b:[
 {t:'Définition',h:r`$f$ est continue en $a\in D_f$ si$$\limx{a^-}f(x)=\limx{a^+}f(x)=f(a)$$$f$ est continue sur un intervalle $I$ si elle est continue en tout point de $I$.`},
 {t:'Fonctions continues',h:r`Les polynômes, $\sin$ et $\cos$ sont continus sur $\RR$. Les fractions rationnelles et $\tan$ sont continues sur chaque intervalle de leur ensemble de définition.<br>Somme, produit, quotient (dénominateur non nul), racine et composée de fonctions continues sont continus là où ils existent.`},
 {t:'Prolongement par continuité',h:r`Si $a\notin D_f$ et si $\limx a f(x)=\ell$ est <b>finie</b>, on pose $g(x)=f(x)$ pour $x\neq a$ et $g(a)=\ell$. La fonction $g$ est continue en $a$.`},
 {k:1,t:r`$f(x)=\dfrac{x^2+2x-3}{x-1}$ si $x\neq1$ et $f(1)=k$. Pour quelle valeur de $k$ la fonction $f$ est-elle continue en $1$ ?`,h:r`Pour $x\neq1$ : $f(x)=\dfrac{(x-1)(x+3)}{x-1}=x+3$, donc $\limx1f(x)=4$.<br>$f$ est continue en $1$ si et seulement si $k=4$.`}]},
{id:'asy',fr:'Asymptotes et branches infinies',ar:'المقارب مستقيم يقترب منه المنحنى أكثر فأكثر. حرّك M وراقب الفرق بين المنحنى والمستقيم: يصغر نحو الصفر.',arf:'Une asymptote est une droite dont la courbe s\'approche de plus en plus. Déplace M et regarde l\'écart avec la droite : il tend vers zéro.',anim:'asymptote',b:[
 {t:'Asymptotes',h:tab(['Limite','Asymptote'],[[r`$\limx a f(x)=\pm\infty$`,'verticale $x=a$'],[r`$\limx{\pm\infty}f(x)=b$`,'horizontale $y=b$'],[r`$\limx{\pm\infty}[f(x)-(ax+b)]=0$`,'oblique $y=ax+b$']])+r`Le signe de $f(x)-(ax+b)$ donne la position de la courbe par rapport à la droite.`},
 {t:'Quand f(x) tend vers ± ∞ à l\'infini',h:r`On calcule $\lim\dfrac{f(x)}x$ :<br>$0$ : branche parabolique de direction $(Ox)$ ;<br>$\pm\infty$ : branche parabolique de direction $(Oy)$ ;<br>$a\neq0$ : on calcule $\lim[f(x)-ax]$. Si elle est égale à $b$, asymptote $y=ax+b$ ; si elle est infinie, branche parabolique de direction $y=ax$.`},
 {k:1,t:r`$f(x)=\dfrac{x^2+3x+1}{x+1}$. Déterminer les asymptotes de $\mathcal C_f$.`,h:r`$x^2+3x+1=(x+1)(x+2)-1$, donc $f(x)=x+2-\dfrac1{x+1}$.<br>En $-1$, la limite est infinie : $x=-1$ est asymptote verticale.<br>$f(x)-(x+2)=-\dfrac1{x+1}\to0$ en $\pm\infty$ : $y=x+2$ est asymptote oblique.`}]}],
qcm:[
{s:'dom',q:r`L'ensemble de définition de $f(x)=\dfrac1{\sqrt{x-4}}$ est :`,a:[r`$[4\pv+\infty[$`,r`$]4\pv+\infty[$`,r`$\RR\setminus\{4\}$`],r:1,e:r`La racine est au dénominateur : il faut $x-4>0$.`},
{s:'dom',q:r`$u(x)=x^2$ et $v(x)=x+3$. Alors $(v\circ u)(x)$ est égal à :`,a:[r`$(x+3)^2$`,r`$x^2(x+3)$`,r`$x^2+3$`],r:2,e:r`$v(u(x))=v(x^2)=x^2+3$.`},
{s:'sym',q:r`La fonction $f(x)=x^3-\dfrac2x$ est :`,a:['impaire','paire','ni paire, ni impaire'],r:0,e:r`$f(-x)=-x^3+\dfrac2x=-f(x)$.`},
{s:'sym',q:r`La période de $f(x)=\sin(4x)$ est :`,a:[r`$2\pi$`,r`$8\pi$`,r`$\dfrac\pi2$`],r:2,e:r`$\dfrac{2\pi}4=\dfrac\pi2$.`},
{s:'inf',q:r`$\limx{+\infty}\dfrac{3x^2-x}{6x^2+1}$ est égale à :`,a:[r`$\dfrac12$`,r`$+\infty$`,'$0$'],r:0,e:r`$\dfrac{3x^2}{6x^2}=\dfrac12$.`},
{s:'inf',q:r`$\limx{2^-}\dfrac{-3}{x-2}$ est égale à :`,a:[r`$-\infty$`,r`$+\infty$`,'$0$'],r:1,e:r`À gauche de $2$, $x-2<0$. Le quotient de deux nombres négatifs est positif.`},
{s:'ind',q:r`$\limx3\dfrac{x^2-9}{x-3}$ est égale à :`,a:['$0$','$6$','elle n\'existe pas'],r:1,e:r`Pour $x\neq3$, le quotient est égal à $x+3$, qui tend vers $6$.`},
{s:'com',q:r`$\limx{+\infty}\dfrac{\sin x}{x}$ est égale à :`,a:['$1$','$0$','elle n\'existe pas'],r:1,e:r`$\left|\dfrac{\sin x}x\right|\leq\dfrac1x\to0$. La limite $1$ est celle en $0$.`},
{s:'con',q:r`$f(x)=2x+1$ si $x<1$ et $f(x)=x^2+k$ si $x\geq1$. $f$ est continue en $1$ pour :`,a:['$k=1$','$k=3$','$k=2$'],r:2,e:r`À gauche, la limite est $3$ ; $f(1)=1+k$. Donc $k=2$.`},
{s:'asy',q:r`$f(x)=-x+4+\dfrac5{x^2}$. La courbe a pour asymptotes :`,a:[r`$x=0$ et $y=-x+4$`,r`$x=0$ et $y=4$`,r`$y=-x+4$ seulement`],r:0,e:r`$f(x)-(-x+4)=\dfrac5{x^2}\to0$ en $\pm\infty$, et $f(x)\to+\infty$ en $0$.`}],
type:[
{n:'Ensembles de définition',intro:'Déterminer l\'ensemble de définition de chaque fonction.',q:[
 {t:r`$f(x)=\dfrac{x+2}{x^2-4x+3}$`,i:['متى ينعدم المقام؟','Quand le dénominateur est-il nul ?'],s:r`$x^2-4x+3=(x-1)(x-3)$, donc $D_f=\RR\setminus\{1\pv3\}$.`},
 {t:r`$g(x)=\sqrt{5-2x}$`,i:['$5-2x\\geq0$.','$5-2x\\geq0$.'],s:r`$x\leq\dfrac52$, donc $D_g=\left]-\infty\pv\dfrac52\right]$.`},
 {t:r`$h(x)=\sqrt{\dfrac{x+3}{x-1}}$`,i:['ادرس إشارة الكسر في جدول.','Étudier le signe du quotient dans un tableau.'],s:r`Le quotient est positif à l'extérieur de $-3$ et $1$. Il est nul en $-3$ et n'existe pas en $1$.<br>$D_h=\,]-\infty\pv-3]\,\cup\,]1\pv+\infty[$.`}]},
{n:'Symétries',q:[
 {t:r`Étudier la parité de $f(x)=\dfrac{x^2}{x^4+1}$ et de $g(x)=x|x|$.`,i:['احسب $f(-x)$ و$g(-x)$.','Calculer $f(-x)$ et $g(-x)$.'],s:r`$D_f=\RR$ et $f(-x)=f(x)$ : $f$ est paire.<br>$D_g=\RR$ et $g(-x)=-x|-x|=-x|x|=-g(x)$ : $g$ est impaire.`},
 {t:r`Montrer que $A(3\pv0)$ est un centre de symétrie de la courbe de $h(x)=\dfrac{x^2-6x+10}{x-3}$.`,i:['لاحظ أن $x^2-6x+10=(x-3)^2+1$.','Remarquer que $x^2-6x+10=(x-3)^2+1$.'],s:r`$D_h=\RR\setminus\{3\}$ et $h(x)=x-3+\dfrac1{x-3}$.<br>$h(6-x)=3-x+\dfrac1{3-x}=-h(x)$, donc $h(6-x)+h(x)=0=2\times0$.`}]},
{n:'Lever une indétermination',intro:'Calculer les limites.',q:[
 {t:r`$\limx2\dfrac{2x^2-5x+2}{x-2}$`,i:['حلل البسط.','Factoriser le numérateur.'],s:r`$\dfrac{(x-2)(2x-1)}{x-2}=2x-1\to3$.`},
 {t:r`$\limx3\dfrac{x^3-27}{x-3}$`,i:['$a^3-b^3=(a-b)(a^2+ab+b^2)$.','$a^3-b^3=(a-b)(a^2+ab+b^2)$.'],s:r`$x^2+3x+9\to27$.`},
 {t:r`$\limx1\dfrac{x-1}{\sqrt{x+3}-2}$`,i:['اضرب في مرافق المقام.','Multiplier par le conjugué du dénominateur.'],s:r`$\dfrac{(x-1)(\sqrt{x+3}+2)}{x+3-4}=\sqrt{x+3}+2\to4$.`},
 {t:r`$\limx0\dfrac{1-\cos2x}{x^2}$`,i:['ضع $u=2x$.','Poser $u=2x$.'],s:r`$x^2=\dfrac{u^2}4$ : $4\times\dfrac{1-\cos u}{u^2}\to4\times\dfrac12=2$.`}]},
{n:'Limites à l\'infini',intro:'Calculer les limites.',q:[
 {t:r`$\limx{-\infty}\dfrac{4x^2-x}{1-2x^2}$`,i:['حدود الدرجة الأكبر.','Termes de plus haut degré.'],s:r`$\dfrac{4x^2}{-2x^2}=-2$.`},
 {t:r`$\limx{+\infty}\left(\sqrt{4x^2+x}-2x\right)$`,i:['المرافق.','Expression conjuguée.'],s:r`$\dfrac x{\sqrt{4x^2+x}+2x}=\dfrac1{\sqrt{4+\frac1x}+2}\to\dfrac14$.`},
 {t:r`$\limx{+\infty}(x-3\sin x)$`,i:['$-3\\sin x\\geq-3$.','$-3\\sin x\\geq-3$.'],s:r`$x-3\sin x\geq x-3$ et $x-3\to+\infty$ : la limite est $+\infty$.`},
 {t:r`$\limx{+\infty}\dfrac{\cos x}{x^2+1}$`,i:['$|\\cos x|\\leq1$.','$|\\cos x|\\leq1$.'],s:r`$\left|\dfrac{\cos x}{x^2+1}\right|\leq\dfrac1{x^2+1}\to0$ : la limite est $0$.`}]},
{n:'Continuité',q:[
 {t:r`$f(x)=x^2+a$ si $x<1$, $f(1)=3$ et $f(x)=bx+2$ si $x>1$. Déterminer $a$ et $b$ pour que $f$ soit continue en $1$.`,i:['النهايتان تساويان 3.','Les deux limites doivent valoir $3$.'],s:r`$\limx{1^-}f(x)=1+a=3$, donc $a=2$.<br>$\limx{1^+}f(x)=b+2=3$, donc $b=1$.`},
 {t:r`$g(x)=\dfrac{\sqrt{x+1}-1}x$. Déterminer $D_g$, puis montrer que $g$ admet un prolongement par continuité en $0$.`,i:['المرافق.','Expression conjuguée.'],s:r`$x+1\geq0$ et $x\neq0$ : $D_g=[-1\pv0[\,\cup\,]0\pv+\infty[$.<br>$g(x)=\dfrac{x+1-1}{x(\sqrt{x+1}+1)}=\dfrac1{\sqrt{x+1}+1}\to\dfrac12$.<br>La limite est finie : le prolongement vaut $\dfrac12$ en $0$ et $g(x)$ ailleurs.`}]},
{n:'Étudier les branches infinies',intro:r`$f(x)=\dfrac{2x^2-3x+2}{x-1}$ et $\mathcal C$ est sa courbe.`,tr:{x:[-4,6],y:[-8,10],f:[[x=>2*x-1+1/(x-1),-4,.99],[x=>2*x-1+1/(x-1),1.01,6]],A:[{v:1},{m:2,p:-1}],P:[[1,1,'A']]},q:[
 {t:r`Déterminer $a$, $b$ et $c$ tels que $f(x)=ax+b+\dfrac c{x-1}$.`,i:['القسمة على $x-1$.','Diviser par $x-1$.'],s:r`$2x^2-3x+2=(x-1)(2x-1)+1$, donc $f(x)=2x-1+\dfrac1{x-1}$.`},
 {t:r`Calculer les limites aux bornes de $D_f$.`,i:['عند 1: إشارة $x-1$.','En $1$ : signe de $x-1$.'],s:r`$D_f=\RR\setminus\{1\}$.<br>$\limx{-\infty}f(x)=-\infty$ ; $\limx{+\infty}f(x)=+\infty$ ;<br>$\limx{1^-}f(x)=-\infty$ ; $\limx{1^+}f(x)=+\infty$.`},
 {t:r`Donner les asymptotes de $\mathcal C$ et sa position par rapport à l'asymptote oblique.`,i:['إشارة $\\dfrac1{x-1}$.','Signe de $\\dfrac1{x-1}$.'],s:r`Asymptotes : $x=1$ et $D:y=2x-1$, car $f(x)-(2x-1)=\dfrac1{x-1}\to0$.<br>$\mathcal C$ est au-dessus de $D$ pour $x>1$, au-dessous pour $x<1$.`},
 {t:r`Montrer que $A(1\pv1)$ est un centre de symétrie de $\mathcal C$.`,i:['احسب $f(2-x)+f(x)$.','Calculer $f(2-x)+f(x)$.'],s:r`$f(2-x)=2(2-x)-1+\dfrac1{1-x}=3-2x-\dfrac1{x-1}$.<br>$f(2-x)+f(x)=2=2\times1$.`}]},
{n:'Le coût moyen',intro:r`Un atelier de couture fabrique $x$ tenues par semaine ($x>0$). Le coût total, en dizaines de MRU, est $C(x)=x^2+20x+400$. Le coût moyen d'une tenue est $M(x)=\dfrac{C(x)}x$.`,q:[
 {t:r`Écrire $M(x)$ sous la forme $ax+b+\dfrac cx$ et calculer ses limites en $0^+$ et en $+\infty$.`,i:['اقسم كل حد على $x$.','Diviser chaque terme par $x$.'],s:r`$M(x)=x+20+\dfrac{400}x$.<br>$\limx{0^+}M(x)=+\infty$ et $\limx{+\infty}M(x)=+\infty$.`},
 {t:r`Montrer que la courbe de $M$ a une asymptote oblique.`,i:['$M(x)-(x+20)$.','$M(x)-(x+20)$.'],s:r`$M(x)-(x+20)=\dfrac{400}x\to0$ en $+\infty$ : $y=x+20$ est asymptote.`},
 {t:r`Montrer que $M(x)-60=\dfrac{(x-20)^2}x$. En déduire le coût moyen minimal.`,i:['وحّد المقامات.','Réduire au même dénominateur.'],s:r`$M(x)-60=\dfrac{x^2-40x+400}x=\dfrac{(x-20)^2}x\geq0$, avec égalité pour $x=20$.<br>Le coût moyen minimal est $60$ dizaines, soit $600$ MRU par tenue, pour $20$ tenues.`}]}]},

{id:'deri6',cl:'6C-6D',cahier:'6cd',rang:5,fr:'Dérivation, primitives et étude de fonctions',ar:'قسما 6C و6D، الفصل السادس',arf:'Classes de 6C et 6D, chapitre 6',simple:1,
mots:{'القاطع يصير مماسا':'La sécante devient tangente','منحنيات الدوال الأصلية':'Courbes des primitives','منحنى دالة مرفقة':'Courbe d\'une fonction associée'},
cours:[
{id:'nbd',fr:'Nombre dérivé et tangente',ar:'العدد المشتق هو ميل المماس. قرّب h من الصفر: يدور القاطع حتى يصير مماسا.',arf:'Le nombre dérivé est la pente de la tangente. Rapproche h de zéro : la sécante tourne jusqu\'à devenir la tangente.',anim:'secante',b:[
 {t:'Nombre dérivé',h:r`$f$ est <b>dérivable</b> en $a$ si le taux d'accroissement a une limite <b>finie</b> :$$f'(a)=\lim\limits_{h\to0}\frac{f(a+h)-f(a)}h$$$$f'(a)=\limx a\frac{f(x)-f(a)}{x-a}$$`},
 {t:'Tangente',h:r`La tangente à $\mathcal C_f$ au point d'abscisse $a$ a pour équation :$$y=f'(a)(x-a)+f(a)$$Si $f'(a)=0$, elle est horizontale.`},
 {k:1,t:r`$f(x)=x^2-3x$. Calculer $f'(2)$ avec la définition, puis donner la tangente au point d'abscisse $2$.`,h:r`$f(2)=-2$ et $f(2+h)=(2+h)^2-3(2+h)=h^2+h-2$.<br>$\dfrac{f(2+h)-f(2)}h=h+1\to1$, donc $f'(2)=1$.<br>Tangente : $y=1(x-2)-2=x-4$.`}]},
{id:'pts',fr:'Dérivabilité à gauche et à droite',ar:'إذا كان للمنحنى ميلان مختلفان من الجهتين، تظهر زاوية، والدالة غير قابلة للاشتقاق هناك.',arf:'Si la courbe a deux pentes différentes à gauche et à droite, il y a un angle, et la fonction n\'y est pas dérivable.',b:[
 {t:'Théorème',h:r`$f$ est dérivable en $a$ si et seulement si $f'_g(a)$ et $f'_d(a)$ existent, sont <b>finis</b> et <b>égaux</b>.`},
 {t:'Interprétation',h:tab(['Résultat','Au point d\'abscisse $a$'],[[r`$f'_g(a)\neq f'_d(a)$, finis`,'point anguleux, deux demi-tangentes'],['taux infini d\'un côté','demi-tangente verticale']])+r`Une fonction dérivable en $a$ est continue en $a$. La réciproque est fausse.`},
 {k:1,t:r`Étudier la dérivabilité :<br>a) de $f(x)=|x-2|+x$ en $2$ ;<br>b) de $g(x)=\sqrt x$ en $0$.`,h:r`a) $f(2)=2$. Pour $x<2$ : $f(x)=2$, taux $0$, donc $f'_g(2)=0$. Pour $x>2$ : $f(x)=2x-2$, taux $\dfrac{2x-4}{x-2}=2$, donc $f'_d(2)=2$.<br>$f$ n'est pas dérivable en $2$ : point anguleux $(2\pv2)$.<br>b) $\dfrac{\sqrt x}x=\dfrac1{\sqrt x}\to+\infty$ en $0^+$ : $g$ n'est pas dérivable en $0$, sa courbe a une demi-tangente verticale.`}]},
{id:'cal',fr:'Calculer une dérivée',ar:'لا نرجع إلى التعريف كل مرة: نتعرف على شكل العبارة، ثم نطبق القاعدة المناسبة.',arf:'On ne revient pas à la définition à chaque fois : on reconnaît la forme de l\'expression, puis on applique la bonne règle.',b:[
 {t:'Fonctions usuelles',h:tab(['$f(x)$',"$f'(x)$"],[['$k$','$0$'],['$ax+b$','$a$'],['$x^n$','$n\\,x^{n-1}$'],[r`$\dfrac1x$`,r`$-\dfrac1{x^2}$`],[r`$\sqrt x$`,r`$\dfrac1{2\sqrt x}$`],[r`$\sin x$`,r`$\cos x$`],[r`$\cos x$`,r`$-\sin x$`],[r`$\tan x$`,r`$1+\tan^2x$`]])},
 {t:'Opérations',h:tab(['Fonction','Dérivée'],[['$u+v$',"$u'+v'$"],['$uv$',"$u'v+uv'$"],[r`$\dfrac uv$`,r`$\dfrac{u'v-uv'}{v^2}$`],['$u^n$',"$n\\,u'\\,u^{n-1}$"],[r`$\dfrac1u$`,r`$-\dfrac{u'}{u^2}$`],[r`$\sqrt u$`,r`$\dfrac{u'}{2\sqrt u}$`],[r`$\sin(ax+b)$`,r`$a\cos(ax+b)$`],[r`$f\circ g$`,r`$g'\times(f'\circ g)$`]])},
 {k:1,t:r`Dériver :<br>a) $f(x)=\dfrac{3x-1}{x+2}$<br>b) $g(x)=\sqrt{x^2+3}$<br>c) $h(x)=(2x-1)^4$<br>d) $k(x)=x\sin3x$`,h:r`a) $f'(x)=\dfrac{3(x+2)-(3x-1)}{(x+2)^2}=\dfrac7{(x+2)^2}$.<br>b) $g'(x)=\dfrac{2x}{2\sqrt{x^2+3}}=\dfrac x{\sqrt{x^2+3}}$.<br>c) $h'(x)=4\times2(2x-1)^3=8(2x-1)^3$.<br>d) $k'(x)=\sin3x+3x\cos3x$.`}]},
{id:'var',fr:'Variations et extremums',ar:'إشارة المشتقة تعطي اتجاه التغير. ولا تكفي f′(a) = 0 لوجود قيمة قصوى: يجب أن تغير المشتقة إشارتها. حرّك النقطة ولاحظ.',arf:'Le signe de la dérivée donne le sens de variation. f′(a) = 0 ne suffit pas pour un extremum : la dérivée doit changer de signe. Déplace le point et observe.',anim:'tangente',b:[
 {t:'Théorème',h:r`Sur un intervalle $I$ :<br>$f'\geq0$ : $f$ est croissante ; $f'\leq0$ : $f$ est décroissante ; $f'=0$ : $f$ est constante.`},
 {t:'Extremum local',h:r`Si $f'$ s'annule en $x_0$ <b>en changeant de signe</b>, $f$ a un extremum local en $x_0$.`},
 {k:1,t:r`Étudier les variations de $f(x)=x^3-3x^2+2$.`,h:r`$f'(x)=3x^2-6x=3x(x-2)$.`+TV('f',['-'+I,'0','2','+'+I],['','+','0','-','0','+',''],[MI,['2','h'],['-2','b'],PI])+r`Maximum local $f(0)=2$ et minimum local $f(2)=-2$.`}]},
{id:'cvx',fr:'Dérivée seconde, convexité et inflexion',ar:'المشتقة الثانية تقول كيف ينحني المنحنى: موجبة يعني مثل كأس، سالبة يعني مثل قبة. وعند نقطة الانعطاف يتغير الانحناء.',arf:'La dérivée seconde dit comment la courbe se plie : positive, comme une tasse ; négative, comme un dôme. Au point d\'inflexion, la courbure change.',b:[
 {t:'À retenir',h:r`$f''$ est la dérivée de $f'$.<br>$f''\geq0$ : $\mathcal C_f$ est convexe, au-dessus de ses tangentes.<br>$f''\leq0$ : $\mathcal C_f$ est concave, au-dessous de ses tangentes.<br>$f''$ s'annule en $a$ <b>en changeant de signe</b> : $(a\pv f(a))$ est un <b>point d'inflexion</b>. La courbe y traverse sa tangente.`},
 {k:1,t:r`$f(x)=x^3-3x^2+2$. Trouver le point d'inflexion et la tangente en ce point.`,h:r`$f''(x)=6x-6$ s'annule en $1$ en changeant de signe. $f(1)=0$ : le point d'inflexion est $(1\pv0)$.<br>$f'(1)=-3$, donc la tangente est $y=-3(x-1)=-3x+3$.`}]},
{id:'tvi',fr:'Valeurs intermédiaires et accroissements finis',ar:'دالة مستمرة سالبة عند a وموجبة عند b تقطع المحور بينهما حتما. اضغط «قسّم المجال» لتحصر الحل.',arf:'Une fonction continue, négative en a et positive en b, coupe forcément l\'axe entre les deux. Touche « Couper l\'intervalle » pour encadrer la solution.',anim:'dichotomie',b:[
 {t:'Théorème des valeurs intermédiaires',h:r`Si $f$ est <b>continue</b> sur $[a\pv b]$ et si $m$ est compris entre $f(a)$ et $f(b)$, alors $f(x)=m$ a <b>au moins une</b> solution dans $[a\pv b]$.<br>Si de plus $f$ est <b>strictement monotone</b>, elle est <b>unique</b>.<br>Cas utile : $f(a)\times f(b)<0$ pour l'équation $f(x)=0$.`},
 {k:1,t:r`Montrer que $x^3+2x-5=0$ a une unique solution $\alpha$ dans $\RR$ et que $1{,}3<\alpha<1{,}4$.`,h:r`$f(x)=x^3+2x-5$ est continue et $f'(x)=3x^2+2>0$ : $f$ est strictement croissante, de limites $-\infty$ et $+\infty$. Donc $\alpha$ existe et est unique.<br>$f(1{,}3)=-0{,}203<0$ et $f(1{,}4)=0{,}544>0$, donc $1{,}3<\alpha<1{,}4$.`},
 {t:'Inégalité des accroissements finis',h:r`Si $m\leq f'(x)\leq M$ sur $I$ et $a\leq b$ :$$m(b-a)\leq f(b)-f(a)\leq M(b-a)$$Si $|f'(x)|\leq k$ sur $I$ :$$|f(b)-f(a)|\leq k\,|b-a|$$`},
 {k:1,t:r`Montrer que, pour tous $a\geq1$ et $b\geq1$, $\left|\sqrt a-\sqrt b\right|\leq\dfrac12|a-b|$.`,h:r`$f(x)=\sqrt x$ a pour dérivée $\dfrac1{2\sqrt x}$. Pour $x\geq1$ : $0<f'(x)\leq\dfrac12$. On applique l'inégalité avec $k=\dfrac12$.`}]},
{id:'rec',fr:'Bijection et fonction réciproque',ar:'الدالة العكسية ترجعنا من الصورة إلى العدد. ومنحناها صورة المنحنى الأول بالنسبة إلى المستقيم y = x.',arf:'La réciproque ramène de l\'image au nombre de départ. Sa courbe est le reflet de la première par rapport à la droite y = x.',b:[
 {t:'Théorème',h:r`Si $f$ est <b>continue et strictement monotone</b> sur un intervalle $I$, elle réalise une bijection de $I$ sur $f(I)$, et :$$y=f(x)\iff x=f^{-1}(y)$$$f^{-1}$ est continue et a le même sens de variation que $f$.`},
 {t:'Dérivée de la réciproque',h:r`Si $y_0=f(x_0)$ et $f'(x_0)\neq0$ :$$(f^{-1})'(y_0)=\frac1{f'(x_0)}$$Si $f'(x_0)=0$, la courbe de $f^{-1}$ a une tangente verticale au point d'abscisse $y_0$.`},
 {k:1,t:r`$f(x)=\dfrac{2x+1}{x-1}$ sur $]1\pv+\infty[$. Montrer que $f$ est une bijection sur un intervalle $J$, donner $f^{-1}(x)$ et $(f^{-1})'(5)$.`,h:r`$f'(x)=\dfrac{-3}{(x-1)^2}<0$ : $f$ est continue et strictement décroissante. $\limx{1^+}f(x)=+\infty$ et $\limx{+\infty}f(x)=2$, donc $J=\,]2\pv+\infty[$.<br>$y=\dfrac{2x+1}{x-1}$ donne $x(y-2)=y+1$, donc $f^{-1}(x)=\dfrac{x+1}{x-2}$.<br>$f(2)=5$ et $f'(2)=-3$, donc $(f^{-1})'(5)=-\dfrac13$.`}]},
{id:'pri',fr:'Primitives',ar:'الدالة الأصلية هي الطريق المعاكس للاشتقاق. ولكل دالة عدد لا نهائي منها، تختلف بثابت c فقط. غيّر c ثم حرّك x.',arf:'Chercher une primitive, c\'est dériver à l\'envers. Une fonction en a une infinité, qui diffèrent d\'une constante c. Change c, puis déplace x.',anim:'primitives',b:[
 {t:'Définition',h:r`$F$ est une primitive de $f$ sur $I$ si $F'(x)=f(x)$ pour tout $x\in I$.<br>Les primitives de $f$ sont alors les fonctions $F(x)+c$, avec $c\in\RR$. Une seule prend une valeur donnée en un point donné.`},
 {t:'Formules',h:tab(['$f$','Une primitive'],[['$a$','$ax$'],['$x^n$',r`$\dfrac{x^{n+1}}{n+1}$`],[r`$\dfrac1{x^2}$`,r`$-\dfrac1x$`],[r`$\dfrac1{\sqrt x}$`,r`$2\sqrt x$`],[r`$\cos(ax+b)$`,r`$\dfrac1a\sin(ax+b)$`],[r`$\sin(ax+b)$`,r`$-\dfrac1a\cos(ax+b)$`],["$u'u^n$",r`$\dfrac{u^{n+1}}{n+1}$`],[r`$\dfrac{u'}{u^2}$`,r`$-\dfrac1u$`],[r`$\dfrac{u'}{\sqrt u}$`,r`$2\sqrt u$`]])},
 {k:1,t:r`Donner une primitive sur $\RR$ de :<br>a) $4x^3-6x+1$<br>b) $2x(x^2-1)^3$<br>c) $\dfrac x{\sqrt{x^2+4}}$<br>Puis la primitive $F$ de $3x^2+2$ telle que $F(1)=0$.`,h:r`a) $x^4-3x^2+x$.<br>b) $u=x^2-1$, forme $u'u^3$ : $\dfrac{(x^2-1)^4}4$.<br>c) $\dfrac12\times\dfrac{u'}{\sqrt u}$ avec $u=x^2+4$ : $\sqrt{x^2+4}$.<br>$F(x)=x^3+2x+c$ et $F(1)=3+c=0$, donc $F(x)=x^3+2x-3$.`}]},
{id:'ass',fr:'Fonctions associées',ar:'لا نعيد الدراسة من البداية: ننقل المنحنى المعروف أو نقلبه. اختر a وb، ثم جرّب −f و|f|.',arf:'On ne refait pas toute l\'étude : on déplace ou on retourne une courbe connue. Choisis a et b, puis essaie −f et |f|.',anim:'associee',b:[
 {t:'De la courbe de f à celle de g',h:tab(['$g(x)$','Transformation'],[['$-f(x)$','symétrie d\'axe $(Ox)$'],['$f(-x)$','symétrie d\'axe $(Oy)$'],['$f(x)+b$',r`translation de vecteur $b\vec\jmath$`],['$f(x-a)$',r`translation de vecteur $a\vec\imath$`],['$|f(x)|$','on garde la partie au-dessus de $(Ox)$, on remplace l\'autre par sa symétrique par rapport à $(Ox)$']])},
 {k:1,t:r`Comment déduire la courbe de $g(x)=x^2-6x+8$ de celle de $f(x)=x^2$ ?`,h:r`$g(x)=(x-3)^2-1=f(x-3)-1$ : translation de vecteur $3\vec\imath-\vec\jmath$. Le sommet est $(3\pv-1)$.`}]},
{id:'pla',fr:'Plan d\'étude d\'une fonction',ar:'اتبع نفس الترتيب في كل مرة، وتأكد أن الرسم يطابق جدول التغيرات.',arf:'Suis le même ordre à chaque fois, et vérifie que le tracé correspond au tableau de variation.',b:[
 {t:'Les étapes',h:r`<b>1.</b> Ensemble de définition, parité, période.<br><b>2.</b> Limites aux bornes et asymptotes.<br><b>3.</b> Dérivée, signe, tableau de variation.<br><b>4.</b> Position par rapport à l'asymptote.<br><b>5.</b> Points particuliers : axes, tangentes, centre de symétrie.<br><b>6.</b> Tracé : asymptotes, tangentes, puis courbe.`},
 {k:1,t:r`Étudier $f(x)=\dfrac{x^2+x-1}{x-1}$.`,h:r`$D_f=\RR\setminus\{1\}$ et $f(x)=x+2+\dfrac1{x-1}$.<br>Asymptotes : $x=1$ et $\Delta:y=x+2$. La courbe est au-dessus de $\Delta$ pour $x>1$, au-dessous pour $x<1$.<br>$f'(x)=1-\dfrac1{(x-1)^2}=\dfrac{x(x-2)}{(x-1)^2}$.`+TV('f',['-'+I,'0','1','2','+'+I],['','+','0','-','||','-','0','+',''],[MI,['1','h'],{l:MI,r:PI},['5','b'],PI])+r`$f(2-x)+f(x)=6$ : $A(1\pv3)$ est un centre de symétrie.`}]}],
qcm:[
{s:'nbd',q:r`$f(3)=2$ et $f'(3)=-1$. La tangente au point d'abscisse $3$ est :`,a:['$y=-x+5$','$y=-x+2$','$y=2x-7$'],r:0,e:r`$y=-(x-3)+2=-x+5$.`},
{s:'pts',q:r`$f'_g(1)=2$ et $f'_d(1)=-2$. Au point d'abscisse $1$, la courbe a :`,a:['une tangente horizontale','une tangente verticale','un point anguleux'],r:2,e:'Les deux nombres dérivés sont finis et différents.'},
{s:'cal',q:r`La dérivée de $(x^2+1)^3$ est :`,a:[r`$3(x^2+1)^2$`,r`$6x(x^2+1)^2$`,r`$2x(x^2+1)^3$`],r:1,e:r`$3u'u^2$ avec $u'=2x$.`},
{s:'cal',q:r`La dérivée de $\dfrac1{x^2+1}$ est :`,a:[r`$\dfrac{-2x}{(x^2+1)^2}$`,r`$\dfrac1{2x}$`,r`$\dfrac{2x}{(x^2+1)^2}$`],r:0,e:r`$-\dfrac{u'}{u^2}$ avec $u=x^2+1$.`},
{s:'var',q:r`$f'(x)=x^2(x-4)$. $f$ a un extremum local :`,a:['en $0$ et en $4$','en $4$ seulement','en $0$ seulement'],r:1,e:r`En $0$, $x^2$ s'annule sans que $f'$ change de signe.`},
{s:'cvx',q:r`Le point d'inflexion de la courbe de $f(x)=x^3+6x^2$ a pour abscisse :`,a:['$-4$','$0$','$-2$'],r:2,e:r`$f''(x)=6x+12$ s'annule en $-2$ en changeant de signe.`},
{s:'tvi',q:r`$f$ est continue sur $[0\pv2]$, $f(0)=-3$ et $f(2)=1$. Alors l'équation $f(x)=0$ a, dans $[0\pv2]$ :`,a:['au moins une solution','exactement une solution','aucune solution'],r:0,e:r`L'unicité demande en plus que $f$ soit strictement monotone.`},
{s:'rec',q:r`$f$ est une bijection, $f(1)=4$ et $f'(1)=2$. Alors $(f^{-1})'(4)$ est égal à :`,a:['$2$',r`$\dfrac12$`,r`$\dfrac14$`],r:1,e:r`$\dfrac1{f'(1)}=\dfrac12$.`},
{s:'pri',q:r`Une primitive de $\cos2x$ est :`,a:[r`$-2\sin2x$`,r`$2\sin2x$`,r`$\dfrac12\sin2x$`],r:2,e:r`$\left(\dfrac12\sin2x\right)'=\dfrac12\times2\cos2x=\cos2x$.`},
{s:'ass',q:r`On passe de la courbe de $f(x)$ à celle de $f(x+2)$ par la translation de vecteur :`,a:[r`$2\vec\imath$`,r`$-2\vec\imath$`,r`$2\vec\jmath$`],r:1,e:r`$x+2=x-(-2)$, donc $a=-2$.`}],
type:[
{n:'Tangentes',intro:r`$f(x)=x^2-4x+1$ et $\mathcal C$ est sa courbe.`,q:[
 {t:r`Donner l'équation de la tangente à $\mathcal C$ au point d'abscisse $1$.`,i:["$y=f'(1)(x-1)+f(1)$.","$y=f'(1)(x-1)+f(1)$."],s:r`$f'(x)=2x-4$. $f(1)=-2$ et $f'(1)=-2$ : $y=-2(x-1)-2=-2x$.`},
 {t:r`En quel point la tangente est-elle parallèle à la droite $y=2x-5$ ?`,i:['نفس الميل.','Même coefficient directeur.'],s:r`$2x-4=2$ donne $x=3$. $f(3)=-2$ : le point est $(3\pv-2)$.`},
 {t:r`En quel point est-elle perpendiculaire à la droite $y=-\dfrac14x+1$ ?`,i:['جداء الميلين يساوي $-1$.','Le produit des coefficients directeurs est $-1$.'],s:r`Il faut $f'(x)=4$, donc $x=4$. $f(4)=1$ : le point est $(4\pv1)$.`}]},
{n:'Dérivable ou non ?',q:[
 {t:r`$f(x)=x^2$ si $x\leq1$ et $f(x)=2x-1$ si $x>1$. $f$ est-elle dérivable en $1$ ?`,i:['احسب معدل التغير من كل جهة.','Calculer le taux d\'accroissement de chaque côté.'],s:r`$f(1)=1$. À gauche : $\dfrac{x^2-1}{x-1}=x+1\to2$. À droite : $\dfrac{2x-2}{x-1}=2$.<br>$f'_g(1)=f'_d(1)=2$ : $f$ est dérivable en $1$ et $f'(1)=2$.`},
 {t:r`Même question pour $g(x)=|x^2-1|$ en $1$. Interpréter.`,i:['$x^2-1$ سالب على يسار 1.','$x^2-1$ est négatif juste à gauche de $1$.'],s:r`$g(1)=0$. À gauche : $\dfrac{-(x^2-1)}{x-1}=-(x+1)\to-2$. À droite : $x+1\to2$.<br>$g$ n'est pas dérivable en $1$ : la courbe a un point anguleux $(1\pv0)$, avec deux demi-tangentes de coefficients $-2$ et $2$.`}]},
{n:'Calculs de dérivées',intro:'Calculer la dérivée de chaque fonction.',q:[
 {t:r`$f(x)=(x^2+1)(2x-3)$`,i:["$u'v+uv'$.","$u'v+uv'$."],s:r`$2x(2x-3)+2(x^2+1)=6x^2-6x+2$.`},
 {t:r`$g(x)=\dfrac{x^2}{x^2+1}$`,i:["$\\dfrac{u'v-uv'}{v^2}$.","$\\dfrac{u'v-uv'}{v^2}$."],s:r`$\dfrac{2x(x^2+1)-2x\times x^2}{(x^2+1)^2}=\dfrac{2x}{(x^2+1)^2}$.`},
 {t:r`$h(x)=x\sqrt x$, pour $x>0$`,i:['جداء دالتين.','C\'est un produit.'],s:r`$\sqrt x+x\times\dfrac1{2\sqrt x}=\sqrt x+\dfrac{\sqrt x}2=\dfrac32\sqrt x$.`},
 {t:r`$k(x)=\cos^2x$`,i:["$(u^2)'=2u'u$.","$(u^2)'=2u'u$."],s:r`$2\times(-\sin x)\times\cos x=-\sin2x$.`}]},
{n:'Étude d\'un polynôme',intro:r`$f(x)=x^3-6x^2+9x-1$ et $\mathcal C$ est sa courbe.`,tr:{x:[-1,5],y:[-4,6],f:[[x=>x**3-6*x*x+9*x-1,-1,5]],A:[],P:[[1,3,''],[3,-1,''],[2,1,'J']]},q:[
 {t:r`Dresser le tableau de variation de $f$.`,i:["$f'(x)=3(x^2-4x+3)$.","$f'(x)=3(x^2-4x+3)$."],s:r`$f'(x)=3(x-1)(x-3)$, $f(1)=3$ et $f(3)=-1$.`+TV('f',['-'+I,'1','3','+'+I],['','+','0','-','0','+',''],[MI,['3','h'],['-1','b'],PI])},
 {t:r`Montrer que $\mathcal C$ a un point d'inflexion $J$.`,i:["ادرس إشارة $f''$.","Étudier le signe de $f''$."],s:r`$f''(x)=6x-12$ s'annule en $2$ en changeant de signe. $f(2)=1$ : $J(2\pv1)$.`},
 {t:r`Combien l'équation $f(x)=0$ a-t-elle de solutions ? Encadrer chacune par deux entiers consécutifs.`,i:['احسب $f(0)$ و$f(1)$ و$f(2)$ و$f(3)$ و$f(4)$.','Calculer $f(0)$, $f(1)$, $f(2)$, $f(3)$ et $f(4)$.'],s:r`$f$ est continue, et strictement monotone sur $]-\infty\pv1]$, $[1\pv3]$ et $[3\pv+\infty[$. Elle change de signe une fois sur chacun : il y a trois solutions.<br>$f(0)=-1$, $f(1)=3$, $f(2)=1$, $f(3)=-1$, $f(4)=3$ :<br>$0<\alpha<1$, $2<\beta<3$ et $3<\gamma<4$.`}]},
{n:'Étude d\'une fraction rationnelle',intro:r`$f(x)=\dfrac{x^2+3}{x-1}$ et $\mathcal C$ est sa courbe.`,tr:{x:[-6,8],y:[-8,12],f:[[x=>x+1+4/(x-1),-6,.99],[x=>x+1+4/(x-1),1.01,8]],A:[{v:1},{m:1,p:1}],P:[[-1,-2,''],[3,6,''],[1,2,'A']]},q:[
 {t:r`Vérifier que $f(x)=x+1+\dfrac4{x-1}$ et donner les asymptotes de $\mathcal C$.`,i:['$(x+1)(x-1)=x^2-1$.','$(x+1)(x-1)=x^2-1$.'],s:r`$\dfrac{(x+1)(x-1)+4}{x-1}=\dfrac{x^2+3}{x-1}$.<br>Asymptotes : $x=1$ et $y=x+1$, car $\dfrac4{x-1}\to0$ en $\pm\infty$.`},
 {t:r`Dresser le tableau de variation de $f$.`,i:["$f'(x)=1-\\dfrac4{(x-1)^2}$.","$f'(x)=1-\\dfrac4{(x-1)^2}$."],s:r`$f'(x)=\dfrac{(x-1)^2-4}{(x-1)^2}=\dfrac{(x+1)(x-3)}{(x-1)^2}$.`+TV('f',['-'+I,'-1','1','3','+'+I],['','+','0','-','||','-','0','+',''],[MI,['-2','h'],{l:MI,r:PI},['6','b'],PI])},
 {t:r`Montrer que $A(1\pv2)$ est un centre de symétrie de $\mathcal C$.`,i:['$f(2-x)+f(x)$.','$f(2-x)+f(x)$.'],s:r`$f(2-x)=3-x-\dfrac4{x-1}$, donc $f(2-x)+f(x)=4=2\times2$.`},
 {t:r`Discuter, suivant $m$, le nombre de solutions de $f(x)=m$.`,i:['اقرأ جدول التغيرات.','Lire le tableau de variation.'],s:r`$m<-2$ ou $m>6$ : deux solutions.<br>$m=-2$ ou $m=6$ : une solution.<br>$-2<m<6$ : aucune solution.`}]},
{n:'Fonction réciproque',intro:r`$f(x)=1+\sqrt{2x-1}$ sur $I=\left[\dfrac12\pv+\infty\right[$.`,q:[
 {t:r`Étudier la dérivabilité de $f$ en $\dfrac12$ à droite et interpréter.`,i:['$x-\\dfrac12=\\dfrac{2x-1}2$.','$x-\\dfrac12=\\dfrac{2x-1}2$.'],s:r`$\dfrac{\sqrt{2x-1}}{x-\frac12}=\dfrac2{\sqrt{2x-1}}\to+\infty$ : $f$ n'est pas dérivable en $\dfrac12$, la courbe a une demi-tangente verticale.`},
 {t:r`Montrer que $f$ est une bijection de $I$ sur un intervalle $J$ et déterminer $f^{-1}(x)$.`,i:['حل $y=1+\\sqrt{2x-1}$.','Résoudre $y=1+\\sqrt{2x-1}$.'],s:r`Pour $x>\dfrac12$ : $f'(x)=\dfrac1{\sqrt{2x-1}}>0$. $f$ est continue et strictement croissante, $f\left(\dfrac12\right)=1$ et $\limx{+\infty}f(x)=+\infty$ : $J=[1\pv+\infty[$.<br>$(y-1)^2=2x-1$, donc $f^{-1}(x)=\dfrac{(x-1)^2+1}2$ sur $J$.`},
 {t:r`Calculer $(f^{-1})'(4)$ de deux façons.`,i:['$f(5)=4$.','$f(5)=4$.'],s:r`$f(5)=1+\sqrt9=4$ et $f'(5)=\dfrac13$, donc $(f^{-1})'(4)=3$.<br>Directement : $(f^{-1})'(x)=x-1$, qui vaut $3$ en $4$.`}]},
{n:'Primitives',intro:'Déterminer une primitive de chaque fonction.',q:[
 {t:r`$f(x)=3x^2-\dfrac4{x^2}$ sur $]0\pv+\infty[$`,i:['مشتقة $\\dfrac1x$ هي $-\\dfrac1{x^2}$.','La dérivée de $\\dfrac1x$ est $-\\dfrac1{x^2}$.'],s:r`$F(x)=x^3+\dfrac4x$.`},
 {t:r`$g(x)=(2x+1)(x^2+x)^2$ sur $\RR$`,i:["$u'u^2$.","Forme $u'u^2$."],s:r`$u=x^2+x$ : $G(x)=\dfrac{(x^2+x)^3}3$.`},
 {t:r`$h(x)=\dfrac x{(x^2+1)^2}$ sur $\RR$, puis la primitive $H$ telle que $H(0)=1$`,i:["$\\dfrac12\\times\\dfrac{u'}{u^2}$.","Forme $\\dfrac12\\times\\dfrac{u'}{u^2}$."],s:r`$H(x)=-\dfrac1{2(x^2+1)}+c$. $H(0)=-\dfrac12+c=1$, donc $c=\dfrac32$.<br>$H(x)=\dfrac32-\dfrac1{2(x^2+1)}$.`},
 {t:r`$k(x)=\sin x\cos x$ sur $\RR$`,i:["$u=\\sin x$.","$u=\\sin x$."],s:r`Forme $u'u$ avec $u=\sin x$ : $K(x)=\dfrac{\sin^2x}2$.`}]},
{n:'La caisse à poisson',intro:r`Un pêcheur fabrique une caisse sans couvercle, de base carrée de côté $x$ dm et de hauteur $h$ dm. Son volume doit être de $32$ dm³. Il veut utiliser le moins de tôle possible.`,q:[
 {t:r`Exprimer $h$ en fonction de $x$, puis montrer que la surface de tôle est $S(x)=x^2+\dfrac{128}x$.`,i:['قاعدة واحدة وأربعة أوجه.','Une base et quatre faces.'],s:r`$x^2h=32$, donc $h=\dfrac{32}{x^2}$.<br>$S(x)=x^2+4xh=x^2+\dfrac{128}x$.`},
 {t:r`Étudier les variations de $S$ sur $]0\pv+\infty[$.`,i:["إشارة $x^3-64$.","Signe de $x^3-64$."],s:r`$S'(x)=2x-\dfrac{128}{x^2}=\dfrac{2(x^3-64)}{x^2}$, du signe de $x-4$.`+TV('S',['0','4','+'+I],['||','-','0','+',''],[{l:['\\qquad',''],r:PI},['48','b'],PI])},
 {t:r`Quelles dimensions doit-il choisir ?`,i:['احسب $h$ عند القيمة الصغرى.','Calculer $h$ au minimum.'],s:r`Le minimum est atteint pour $x=4$ : base de $4$ dm de côté et hauteur $h=\dfrac{32}{16}=2$ dm. Il faut alors $48$ dm² de tôle.`}]},
{n:'Fonctions associées',intro:r`$f(x)=x^2-4x+3$.`,tr:{x:[-1.5,5.5],y:[-2,6],f:[[x=>Math.abs(x*x-4*x+3),-1.5,5.5],[x=>x*x-4*x+3,1,3,1]],A:[],P:[[2,1,'']]},q:[
 {t:r`Écrire $f(x)$ sous la forme $(x-a)^2+b$ et expliquer comment obtenir sa courbe à partir de celle de $x\mapsto x^2$.`,i:['$x^2-4x=(x-2)^2-4$.','$x^2-4x=(x-2)^2-4$.'],s:r`$f(x)=(x-2)^2-1$ : translation de vecteur $2\vec\imath-\vec\jmath$.`},
 {t:r`Comment obtient-on la courbe de $g(x)=|f(x)|$ ?`,i:['أين يكون $f(x)$ سالبا؟','Où $f(x)$ est-il négatif ?'],s:r`$f(x)=(x-1)(x-3)$ est négatif sur $]1\pv3[$. On garde la courbe de $f$ sur $]-\infty\pv1]$ et $[3\pv+\infty[$, et on remplace la partie entre $1$ et $3$ par sa symétrique par rapport à $(Ox)$.`},
 {t:r`En déduire graphiquement le nombre de solutions de $|f(x)|=m$ suivant $m$.`,i:['تصور مستقيما أفقيا $y=m$ يصعد.','Imaginer la droite horizontale $y=m$ qui monte.'],s:r`$m<0$ : aucune solution.<br>$m=0$ : deux.<br>$0<m<1$ : quatre.<br>$m=1$ : trois.<br>$m>1$ : deux.`}]}]});
}
