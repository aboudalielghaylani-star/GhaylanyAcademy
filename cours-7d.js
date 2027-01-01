// Chapitres 4 à 8 du cahier 7D : intégrales, ln, exp, équations différentielles, probabilités
{
const {$,$$,deux}=GH,W=432,O='#f28c28',BL='#7fd4e6',JA='#ffd166',PA='#cfe4e9';
const rep=(x,y,H)=>{const X=v=>(v-x[0])/(x[1]-x[0])*W,Y=v=>H-(v-y[0])/(y[1]-y[0])*H;let g='';for(let k=Math.ceil(x[0]);k<=x[1];k++)g+=`M${X(k)} 0V${H}`;for(let k=Math.ceil(y[0]);k<=y[1];k++)g+=`M0 ${Y(k)}H${W}`;
  const ch=(f,a,b)=>{let d='',on=0;for(let k=0;k<=300;k++){const t=a+(b-a)*k/300,z=f(t);if(!isFinite(z)||Math.abs(Y(z))>4*H){on=0;continue}d+=`${on?'L':'M'}${X(t).toFixed(1)} ${Y(z).toFixed(1)}`;on=1}return d};
  return{X,Y,fond:`<path d="${g}" stroke="#1d5567"/><path d="M0 ${Y(0)}H${W}M${X(0)} 0V${H}" stroke="#9cc5ce" stroke-width="1.6"/><text x="${X(1)}" y="${Y(0)+16}" fill="${PA}" font-size="13" text-anchor="middle">1</text><text x="${X(0)-6}" y="${Y(1)+5}" fill="${PA}" font-size="13" text-anchor="end">1</text>`,
  c:(f,a=x[0],b=x[1],s='#fff',w=3,p='')=>`<path d="${ch(f,a,b)}" fill="none" stroke="${s}" stroke-width="${w}"${p?` stroke-dasharray="${p}"`:''}/>`,
  zone:(f,a,b,s)=>a===b?'':`<path d="M${X(a)} ${Y(0)}${ch(f,a,b).replace('M','L')}L${X(b)} ${Y(0)}Z" fill="${s}" opacity=".6"/>`,
  p:(a,b,s=O,q=7)=>`<circle cx="${X(a)}" cy="${Y(b)}" r="${q}" fill="${s}"/>`}};
const cadre=(H,l,s='')=>`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${l}"></svg><div class="out fr"></div><div class="say" aria-live="polite"></div>${s}`;
const cases=L=>L.map(k=>`<div><span>${k[0]}</span><b>${k[1]}</b></div>`).join('');
const boutons=L=>`<div class="pre" style="flex-wrap:wrap">${L.map((n,k)=>`<button type="button" data-f="${k}">${n}</button>`).join('')}</div>`;
const curs=(n,a,b,s,l)=>`<label class="u0"><span class="fr" dir="ltr">${l}</span><input data-${n} type="range" min="${a}" max="${b}" step="${s}"></label>`;
const vir=(v,k=2)=>String(+v.toFixed(k)).replace('.',',').replace('-','−');
const suivre=(el,v,draw)=>{el.addEventListener('input',e=>{for(const k in v)if(k in e.target.dataset)v[k]=+e.target.value;draw()});draw()};

// Aire algébrique sous la courbe de x² − 1
function aire(el){
  const f=x=>x*x-1,F=x=>x**3/3-x,R=rep([-2.6,2.6],[-1.7,4.3],320),v={a:-1,b:1.5};
  el.innerHTML=cadre(320,'المساحة بين المنحنى ومحور الفواصل',curs('a',-2.2,2.2,.1,'a')+curs('b',-2.2,2.2,.1,'b'));
  suivre(el,v,()=>{const{a,b}=v,g=Math.min(a,b),d=Math.max(a,b),P=[g,-1,1,d].filter(t=>t>=g&&t<=d).sort((x,y)=>x-y);let s='',A=0;
    for(let k=1;k<P.length;k++){const i=F(P[k])-F(P[k-1]);A+=Math.abs(i);s+=R.zone(f,P[k-1],P[k],i>=0?'#7fe0c4':'#ff9d8a')}
    $('svg',el).innerHTML=R.fond+s+R.c(f)+[[a,'a'],[b,'b']].map(([t,n])=>`<path d="M${R.X(t)} 0V320" stroke="${O}" stroke-width="2" stroke-dasharray="6 5"/><text x="${R.X(t)+6}" y="20" fill="#ffb066" font-size="17" font-weight="700">${n}</text>`).join('');
    const I=F(b)-F(a);$('.out',el).innerHTML=cases([['f(x) =','x² − 1'],['F(x) =','x³/3 − x'],['F(b) − F(a) =',vir(I)],['Aire =',vir(A)+' u.a.']]);
    $('.say',el).innerHTML=a===b?deux('الحدان متساويان: التكامل يساوي 0.','Les deux bornes sont égales : l\'intégrale est nulle.'):a>b?deux('هنا a أكبر من b: إشارة التكامل تنقلب.','Ici a > b : l\'intégrale change de signe.'):Math.abs(I-A)<1e-9?deux('المنحنى فوق المحور: التكامل يساوي المساحة.','La courbe est au-dessus de l\'axe : l\'intégrale est égale à l\'aire.'):deux('الجزء الأحمر تحت المحور يُحسب سالبا في التكامل، لكن المساحة موجبة دائما.','La partie rouge, sous l\'axe, compte négativement dans l\'intégrale. L\'aire, elle, est toujours positive.');
    $('[data-a]',el).value=a;$('[data-b]',el).value=b});
}
// ln x est l'aire sous 1/t entre 1 et x
function lnaire(el){
  const R=rep([-.5,6.3],[-1.9,3.2],320),v={x:2.7};
  el.innerHTML=cadre(320,'المساحة تحت منحنى المقلوب',curs('x',.2,6,.1,'x'));
  suivre(el,v,()=>{const x=v.x,l=Math.log(x),u=Math.abs(x-1)<1e-9;
    $('svg',el).innerHTML=R.fond+R.zone(t=>1/t,Math.min(1,x),Math.max(1,x),x<1?'#ff9d8a':'#7fe0c4')+R.c(t=>1/t,.05,6.3,BL,2.5)+R.c(Math.log,.05,6.3)+`<path d="M${R.X(x)} ${R.Y(1/x)}V${R.Y(l)}" stroke="${O}" stroke-width="2" stroke-dasharray="5 4"/>`+R.p(x,l)+`<text x="${R.X(6.1)}" y="${R.Y(1.95)}" fill="#fff" font-size="16" text-anchor="end">y = ln x</text><text x="${R.X(6.1)}" y="${R.Y(.3)}" fill="${BL}" font-size="16" text-anchor="end">y = 1/x</text>`;
    $('.out',el).innerHTML=cases([['x =',vir(x,1)],['ln x =',u?0:vir(l,3)]]);
    $('.say',el).innerHTML=u?deux('عند 1 لا توجد مساحة: ln 1 = 0.','En 1, il n\'y a pas d\'aire : ln 1 = 0.'):x<1?deux('قبل 1: اللوغاريتم سالب.','Avant 1 : le logarithme est négatif.'):deux('ln x هو المساحة الخضراء تحت منحنى المقلوب، من 1 إلى x. وعند e ≈ 2,718 تساوي 1.','ln x est l\'aire verte sous la courbe de l\'inverse, de 1 à x. En e ≈ 2,718, elle vaut 1.');$('input',el).value=x});
}
// exp, son reflet ln et la tangente
function miroir(el){
  const R=rep([-3.4,4.4],[-3.1,4.7],432),v={x:.5};
  el.innerHTML=cadre(432,'الأسية واللوغاريتم متناظران',curs('x',-2,1.4,.1,'x'));
  suivre(el,v,()=>{const x=v.x,m=Math.exp(x);
    $('svg',el).innerHTML=R.fond+R.c(t=>t,-3.4,4.4,JA,1.8,'7 5')+R.c(Math.log,.03,4.4,BL,3)+R.c(Math.exp)+R.c(t=>m*(t-x+1),-3.4,4.4,'#7fe0c4',2)+`<path d="M${R.X(x)} ${R.Y(m)}L${R.X(m)} ${R.Y(x)}" stroke="${O}" stroke-width="2" stroke-dasharray="5 4"/>`+R.p(x,m)+R.p(m,x,BL)+`<text x="10" y="${R.Y(.35)}" fill="#fff" font-size="16">y = eˣ</text><text x="${R.X(4.3)}" y="${R.Y(.75)}" fill="${BL}" font-size="16" text-anchor="end">y = ln x</text>`;
    $('.out',el).innerHTML=cases([['x =',vir(x,1)],['eˣ =',vir(m,3)],[`ln(${vir(m,3)}) =`,vir(x,1)],['',deux('ميل المماس','Pente')+' = '+vir(m,3)]]);
    $('.say',el).innerHTML=deux('النقطة الزرقاء صورة البرتقالية في المرآة y = x. وميل المماس الأخضر يساوي الصورة نفسها.','Le point bleu est le reflet du point orange par rapport à y = x. La pente de la tangente verte est égale à l\'image.');$('input',el).value=x});
}
// Premier ordre : les courbes y = C e^(−ax)
function famille(el){
  const R=rep([-1.2,5.2],[-3.3,3.3],320),v={c:2,k:.7};
  el.innerHTML=cadre(320,'حلول المعادلة من الرتبة الأولى',curs('c',-3,3,.5,'C')+curs('k',-.5,1.5,.1,'a'));
  suivre(el,v,()=>{const{c,k}=v,y=t=>c*Math.exp(-k*t);
    $('svg',el).innerHTML=R.fond+[-3,-2,-1,1,2,3].map(q=>R.c(t=>q*Math.exp(-k*t),-1.2,5.2,'#4f8797',1.6)).join('')+R.c(y,-1.2,5.2,O,4)+R.p(0,c);
    $('.out',el).innerHTML=cases([[k<0?`y′ − ${vir(-k)}y =`:k?`y′ + ${k===1?'':vir(k)}y =`:'y′ =',0],['y(0) = C =',vir(c)]]);
    $('.say',el).innerHTML=!c?deux('الدالة المعدومة حل أيضا.','La fonction nulle est aussi une solution.'):!k?deux('المشتقة معدومة: الحلول ثابتة.','La dérivée est nulle : les solutions sont constantes.'):k>0?deux('a موجب: كل الحلول تؤول إلى 0. الشرط الابتدائي يختار منحنى واحدا.','a > 0 : toutes les solutions tendent vers 0. La condition initiale choisit une seule courbe.'):deux('a سالب: الحلول تبتعد عن 0 بسرعة متزايدة.','a < 0 : les solutions s\'éloignent de 0 de plus en plus vite.');
    $('[data-c]',el).value=c;$('[data-k]',el).value=k});
}
// Second ordre : y″ + by′ + 4y = 0, y(0) = 2, y′(0) = 0
function amorti(el){
  const R=rep([-.3,8],[-2.4,2.4],300),v={k:1};
  el.innerHTML=cadre(300,'حل المعادلة من الرتبة الثانية',curs('k',0,8,.5,'b'));
  suivre(el,v,()=>{const b=v.k,D=b*b-16,y=D<0?t=>{const w=Math.sqrt(-D)/2;return Math.exp(-b*t/2)*(2*Math.cos(w*t)+b/w*Math.sin(w*t))}:D?t=>{const s=Math.sqrt(D),p=(-b+s)/2,q=(-b-s)/2;return 2*(p*Math.exp(q*t)-q*Math.exp(p*t))/(p-q)}:t=>(4*t+2)*Math.exp(-2*t);
    $('svg',el).innerHTML=R.fond+(D<0&&b?[1,-1].map(s=>R.c(t=>s*2*Math.sqrt(4/(4-b*b/4))*Math.exp(-b*t/2),0,8,JA,1.6,'6 5')).join(''):'')+R.c(y,0,8,O,3.5)+R.p(0,2);
    $('.out',el).innerHTML=cases([[`y″ + ${b?(b===1?'':vir(b))+'y′ + ':''}4y =`,0],['Δ =',vir(D)]]);
    $('.say',el).innerHTML=D<0?b?deux('Δ سالب: الحل يتذبذب، والأسية تصغّر التذبذب.','Δ < 0 : la solution oscille, et l\'exponentielle réduit les oscillations.'):deux('لا يوجد تخميد: التذبذب يستمر دون توقف.','Pas d\'amortissement : les oscillations ne s\'arrêtent jamais.'):D?deux('Δ موجب: جذران حقيقيان، فالحل يعود إلى 0 دون تذبذب.','Δ > 0 : deux racines réelles, retour vers 0 sans osciller.'):deux('Δ = 0: جذر مضاعف، وهو الحد بين الحالتين.','Δ = 0 : une racine double, c\'est la limite entre les deux cas.');$('input',el).value=b});
}
// Arbre pondéré
function arbre(el){
  const v={a:60,b:20,k:50},H=270;
  el.innerHTML=cadre(H,'شجرة الاحتمالات',curs('a',5,95,5,'P(A)')+curs('b',0,100,5,'P<sub>A</sub>(B)')+curs('k',0,100,5,'P<sub>Ā</sub>(B)'));
  suivre(el,v,()=>{const a=v.a/100,b=v.b/100,k=v.k/100,n=x=>vir(x,3),y=[68,202],z=[34,102,168,236],L=[a*b,a*(1-b),(1-a)*k,(1-a)*(1-k)],
    br=(x1,y1,x2,y2,t,c)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="2.5"/><text x="${(x1+x2)/2}" y="${(y1+y2)/2+(y2<y1?-9:20)}" fill="#fff" font-size="15" text-anchor="middle">${n(t)}</text>`,no=(x,y,t,c='#fff')=>`<text x="${x}" y="${y+6}" fill="${c}" font-size="20" font-weight="700" text-anchor="middle">${t}</text>`;
    $('svg',el).innerHTML=br(14,135,116,y[0]+4,a,BL)+br(14,135,116,y[1]-4,1-a,BL)+no(132,y[0],'A')+no(132,y[1],'Ā')+[b,1-b,k,1-k].map((t,i)=>br(150,y[i>>1],250,z[i],t,i%2?'#4f8797':O)+no(266,z[i],i%2?'B̄':'B',i%2?PA:'#ffb066')+`<text x="292" y="${z[i]+6}" fill="${i%2?PA:'#ffb066'}" font-size="16">${i<2?'A':'Ā'} ∩ ${i%2?'B̄':'B'} : ${n(L[i])}</text>`).join('');
    const p=L[0]+L[2];$('.out',el).innerHTML=cases([['P(B) =',n(p)],['P<sub>B</sub>(A) =',p>1e-9?n(L[0]/p):'—']]);
    $('.say',el).innerHTML=Math.abs(b-k)<1e-9?deux('حدوث A لا يغير احتمال B: الحادثتان مستقلتان.','La réalisation de A ne change pas la probabilité de B : A et B sont indépendants.'):deux('نضرب على طول الغصن، ثم نجمع النهايتين البرتقاليتين لنحصل على P(B).','On multiplie le long d\'une branche, puis on ajoute les deux bouts orange pour obtenir P(B).');
    for(const q in v)$(`[data-${q}]`,el).value=v[q]});
}
// Loi binomiale en barres
function binom(el){
  const v={n:8,k:.3},H=200,C=(n,k)=>{let c=1;for(let i=1;i<=k;i++)c=c*(n-k+i)/i;return c};
  el.innerHTML=cadre(H+30,'قانون ثنائي الحد على شكل أعمدة',curs('n',1,12,1,'n')+curs('k',.05,.95,.05,'p'));
  suivre(el,v,()=>{const{n,k:p}=v,P=Array.from({length:n+1},(_,k)=>C(n,k)*p**k*(1-p)**(n-k)),m=Math.max(...P),w=W/(n+1);
    $('svg',el).innerHTML=P.map((q,k)=>{const h=q/m*(H-30);return`<rect x="${k*w+4}" y="${H-h}" width="${w-8}" height="${h}" rx="3" fill="${q===m?O:BL}"/><text x="${k*w+w/2}" y="${H+22}" fill="${PA}" font-size="14" text-anchor="middle">${k}</text><text x="${k*w+w/2}" y="${H-h-6}" fill="#fff" font-size="${n>9?10.5:13}" text-anchor="middle">${q<.001?'≈0':vir(q,3)}</text>`}).join('')+`<path d="M${(n*p+.5)*w} 8V${H}" stroke="${JA}" stroke-width="2" stroke-dasharray="6 5"/>`;
    $('.out',el).innerHTML=cases([['n =',n],['p =',vir(p)],['E(X) = np =',vir(n*p)],['V(X) = np(1 − p) =',vir(n*p*(1-p),3)]]);
    $('.say',el).innerHTML=deux('كل عمود يعطي احتمال الحصول على k نجاحات. الخط الأصفر هو الأمل الرياضي.','Chaque barre donne la probabilité d\'avoir k succès. La ligne jaune est l\'espérance.');$('[data-n]',el).value=n;$('[data-k]',el).value=p});
}
// Cercle trigonométrique : cosinus et sinus d'un angle
function cercle(el){
  const v={t:60},C=W/2,H=340,c0=170,R=135,N={0:'0',30:'π/6',45:'π/4',60:'π/3',90:'π/2',120:'2π/3',135:'3π/4',150:'5π/6',180:'π',210:'7π/6',225:'5π/4',240:'4π/3',270:'3π/2',300:'5π/3',315:'7π/4',330:'11π/6',360:'2π'},
    E={0:'0',.5:'1/2',.7071:'√2/2',.866:'√3/2',1:'1'},ex=z=>(z<-1e-9?'−':'')+E[+Math.abs(z).toFixed(4)];
  el.innerHTML=cadre(H,'الدائرة المثلثية',curs('t',0,360,15,'x'));
  suivre(el,v,()=>{let t=v.t;const ok=t in N;const r=t*Math.PI/180,x=Math.cos(r),y=Math.sin(r),px=C+R*x,py=c0-R*y,ax=C+34*x,ay=c0-34*y;
    $('svg',el).innerHTML=`<path d="M20 ${c0}H${W-20}M${C} 8V${H-8}" stroke="#9cc5ce" stroke-width="1.6"/><circle cx="${C}" cy="${c0}" r="${R}" fill="none" stroke="#fff" stroke-width="2.5"/>${t&&t<360?`<path d="M${C+34} ${c0}A34 34 0 ${t>180?1:0} 0 ${ax} ${ay}" fill="none" stroke="${JA}" stroke-width="3"/>`:''}<path d="M${C} ${c0}L${px} ${py}" stroke="${JA}" stroke-width="2.5"/><path d="M${px} ${py}V${c0}M${px} ${py}H${C}" stroke="${PA}" stroke-width="1.6" stroke-dasharray="5 5"/><path d="M${C} ${c0}H${px}" stroke="${O}" stroke-width="6"/><path d="M${C} ${c0}V${py}" stroke="${BL}" stroke-width="6"/><circle cx="${px}" cy="${py}" r="8" fill="${JA}"/><text x="${C+R+8}" y="${c0-8}" fill="${PA}" font-size="15">1</text><text x="${C+8}" y="${c0-R-8}" fill="${PA}" font-size="15">1</text><text x="${W-60}" y="${c0+22}" fill="${O}" font-size="16" font-weight="700">cos</text><text x="${C-44}" y="22" fill="${BL}" font-size="16" font-weight="700">sin</text>`;
    $('.out',el).innerHTML=cases([['x =',ok?`${N[t]} = ${t}°`:t+'°'],['cos x =',ok?ex(x):vir(x)],['sin x =',ok?ex(y):vir(y)]]);
    const s=Math.sign(+x.toFixed(6)),u=Math.sign(+y.toFixed(6));
    $('.say',el).innerHTML=!s||!u?deux('النقطة على أحد المحورين: إحدى القيمتين معدومة.','Le point est sur un axe : l\'une des deux valeurs est nulle.'):s>0&&u>0?deux('الربع الأول: جيب التمام والجيب موجبان.','Premier quart : cosinus et sinus sont positifs.'):s<0&&u>0?deux('الربع الثاني: جيب التمام سالب والجيب موجب.','Deuxième quart : cosinus négatif, sinus positif.'):s<0?deux('الربع الثالث: الاثنان سالبان.','Troisième quart : les deux sont négatifs.'):deux('الربع الرابع: جيب التمام موجب والجيب سالب.','Quatrième quart : cosinus positif, sinus négatif.');
    $('[data-t]',el).value=t});
}
// Droite y = ax + b
function droite(el){
  const R=rep([-5.4,5.4],[-4,4],320),v={a:1,b:1},sg=(n,x)=>n===1?x:n===-1?'−'+x:vir(n)+x;
  el.innerHTML=cadre(320,'المستقيم ومعادلته',curs('a',-3,3,.5,'a')+curs('b',-3,3,1,'b'));
  suivre(el,v,()=>{const{a,b}=v,f=x=>a*x+b;
    $('svg',el).innerHTML=R.fond+(a?`<path d="M${R.X(0)} ${R.Y(b)}H${R.X(1)}V${R.Y(a+b)}" fill="none" stroke="${JA}" stroke-width="3"/>`:'')+R.c(f,-5.4,5.4,'#fff',3.5)+R.p(0,b)+(a?R.p(-b/a,0,BL):'');
    $('.out',el).innerHTML=cases([['y =',(a?sg(a,'x'):'')+(b?(a?(b>0?' + ':' − ')+vir(Math.abs(b)):vir(b)):a?'':'0')]].concat(a?[['y = 0 ⇔ x =',vir(-b/a)||'0']]:[]));
    $('.say',el).innerHTML=a>0?deux('a موجب: المستقيم يصعد. نتقدم بخطوة واحدة فنصعد بمقدار a.','a > 0 : la droite monte. On avance de 1, on monte de a.'):a<0?deux('a سالب: المستقيم ينزل. نتقدم بخطوة واحدة فننزل.','a < 0 : la droite descend. On avance de 1, on descend.'):deux('a معدوم: المستقيم أفقي والدالة ثابتة.','a = 0 : la droite est horizontale, la fonction est constante.');
    $('[data-a]',el).value=a;$('[data-b]',el).value=b});
}
// Parabole a(x − p)² + q et nombre de racines
function parabole(el){
  const R=rep([-5.4,5.4],[-4,4],320),v={a:1,p:1,q:-2},S=n=>n>0?' + '+vir(n):n<0?' − '+vir(-n):'';
  el.innerHTML=cadre(320,'القطع المكافئ وعدد الجذور',curs('a',-2,2,.5,'a')+curs('p',-3,3,1,'p')+curs('q',-3,3,1,'q'));
  suivre(el,v,()=>{const{a,p,q}=v,k=a?-q/a:0,D=-4*a*q,z=a&&k>=0?(k?[p-Math.sqrt(k),p+Math.sqrt(k)]:[p]):[];
    $('svg',el).innerHTML=R.fond+R.c(x=>x*x,-5.4,5.4,'#4f8797',1.8,'6 5')+R.c(x=>a*(x-p)**2+q,-5.4,5.4,'#fff',3.5)+R.p(p,q)+z.map(x=>R.p(x,0,BL)).join('');
    $('.out',el).innerHTML=cases([['f(x) =',a?`${a===1?'':a===-1?'−':vir(a)}${p?`(x${S(-p)})²`:'x²'}${S(q)}`:vir(q)],['Δ =',a?vir(D):'—']]);
    $('.say',el).innerHTML=!a?deux('a معدوم: لم تعد دالة من الدرجة الثانية.','a = 0 : ce n\'est plus une fonction du second degré.'):D>0?deux('Δ موجب: المنحنى يقطع المحور في نقطتين، فهناك جذران.','Δ > 0 : la courbe coupe l\'axe en deux points, donc deux racines.'):D?deux('Δ سالب: المنحنى لا يلمس المحور، فلا توجد جذور حقيقية.','Δ < 0 : la courbe ne touche pas l\'axe, aucune racine réelle.'):deux('Δ = 0: الرأس على المحور، فهناك جذر مضاعف.','Δ = 0 : le sommet est sur l\'axe, une racine double.');
    for(const k in v)$(`[data-${k}]`,el).value=v[k]});
}
Object.assign(OUTILS,{cercle,droite,parabole,aire,lnaire,miroir,famille,amorti,arbre,binom});

const TV=(n,x,s,v)=>{
  const c=(t,p)=>`<span class="${p}">$${t}$</span>`,al=i=>i%2?`<td class="g">${s[i]==='+'?'↗':'↘'}</td>`:v[i/2].l?`<td class="dd"><i>${c(...v[i/2].l)}</i><i>${c(...v[i/2].r)}</i></td>`:`<td>${v[i/2][0]?c(...v[i/2]):''}</td>`;
  return `<div class="tvw"><table class="tva"><tr><th>$x$</th>${s.map((_,i)=>`<td>${i%2?'':`$${x[i/2]}$`}</td>`).join('')}</tr><tr><th>$${n}'(x)$</th>${s.map(k=>`<td${k==='||'?' class="dd"':''}>${k==='||'||!k?'':`$${k}$`}</td>`).join('')}</tr><tr class="v"><th>$${n}(x)$</th>${s.map((_,i)=>al(i)).join('')}</tr></table></div>`};
// \dint = intégrale en grand ; virgule décimale resserrée dans les formules
const r=(s,...v)=>String.raw(s,...v).replace(/\\dint/g,'\\displaystyle\\int');
const fin=o=>typeof o==='string'?o.replace(/\$\$[^$]+\$\$|\$[^$]+\$/g,m=>m.replace(/(\d),(\d)/g,'$1{,}$2')):Array.isArray(o)?o.map(fin):o&&o.constructor===Object?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,['p','tr','ar','arf'].includes(k)?v:fin(v)])):o;
const I='\\infty',MI=['-'+I,'b'],PI=['+'+I,'h'],tab=(a,L)=>`<table><tr>${a.map(x=>`<th>${x}</th>`).join('')}</tr>${L.map(l=>`<tr>${l.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const chap=(id,rang,fr,ar,mots,o)=>CHAPS.push({id,cl:'7D',cahier:'7d',rang,fr,ar:`قسم 7D، الفصل ${ar}`,arf:`Classe de 7D, chapitre ${rang+1}`,mots,...fin(o)});

chap('integral',3,'Calcul intégral','الرابع',{'المساحة بين المنحنى ومحور الفواصل':'Aire entre la courbe et l\'axe des abscisses'},{
cours:[
{id:'prim',fr:'Primitives',ar:'الدالة الأصلية هي الطريق العكسي للاشتقاق: نعطى المشتقة f ونبحث عن F. للتأكد من الجواب، اشتق F.',arf:'Chercher une primitive, c\'est faire le chemin inverse de la dérivation : on connaît f et on cherche F. Pour vérifier, dérive F.',b:[
 {t:'Définition et propriétés',h:r`$F$ est une primitive de $f$ sur un intervalle $I$ si $F'(x)=f(x)$ pour tout $x\in I$.<br>Toute fonction <b>continue</b> sur $I$ a des primitives sur $I$.<br>Si $F$ en est une, les autres sont les fonctions $F+k$, avec $k\in\RR$.<br>Il y a une <b>seule</b> primitive qui prend une valeur $y_0$ donnée en $x_0$.`},
 {t:'Primitives à connaître',h:tab(['$f$','Une primitive $F$'],[[r`$x^n$ ($n\neq-1$)`,r`$\dfrac{x^{n+1}}{n+1}$`],[r`$\dfrac1{x^2}$`,r`$-\dfrac1x$`],[r`$\dfrac1{\sqrt x}$`,r`$2\sqrt x$`],[r`$\cos x$ ; $\sin x$`,r`$\sin x$ ; $-\cos x$`],[r`$1+\tan^2x$`,r`$\tan x$`],[r`$u'u^n$ ($n\neq-1$)`,r`$\dfrac{u^{n+1}}{n+1}$`],[r`$\dfrac{u'}{u^2}$`,r`$-\dfrac1u$`],[r`$\dfrac{u'}{\sqrt u}$`,r`$2\sqrt u$`],[r`$u'\cos u$ ; $u'\sin u$`,r`$\sin u$ ; $-\cos u$`]])},
 {k:1,t:r`Trouver la primitive $F$ de $f(x)=x(x^2+1)^3$ sur $\RR$ telle que $F(0)=1$.`,h:r`$f=\dfrac12u'u^3$ avec $u=x^2+1$, donc $F(x)=\dfrac{(x^2+1)^4}8+k$.<br>$F(0)=\dfrac18+k=1$ donne $k=\dfrac78$.`}]},
{id:'int',fr:'Intégrale',ar:'التكامل عدد وليس دالة: نجد دالة أصلية F ثم نطرح: F عند الحد الأعلى ناقص F عند الحد الأسفل.',arf:'Une intégrale est un nombre, pas une fonction. On trouve une primitive F, puis on calcule F(borne du haut) moins F(borne du bas).',b:[
 {t:'Définition',h:r`Si $f$ est continue sur $I$, $a,b\in I$ et $F$ est une primitive de $f$ :$$\int_a^bf(x)\dd=\Big[F(x)\Big]_a^b=F(b)-F(a)$$`},
 {t:'Propriétés',h:r`$\dint_a^af=0$ et $\dint_b^af=-\dint_a^bf$.<br><b>Chasles</b> : $\dint_a^cf=\dint_a^bf+\dint_b^cf$.<br><b>Linéarité</b> : $\dint_a^b(\alpha f+\beta g)=\alpha\dint_a^bf+\beta\dint_a^bg$.`},
 {t:'Parité et période',h:r`$f$ paire : $\dint_{-a}^af=2\dint_0^af$. $f$ impaire : $\dint_{-a}^af=0$.<br>$f$ de période $T$ : $\dint_a^{a+T}f=\dint_0^Tf$.`},
 {t:'Fonction définie par une intégrale',h:r`Si $f$ est continue sur $I$ et $a\in I$, la fonction $G(x)=\dint_a^xf(t)\,\mathrm dt$ est la primitive de $f$ qui s'annule en $a$ : $G'(x)=f(x)$ et $G(a)=0$.`},
 {k:1,t:r`Calculer $A=\dint_0^1\dfrac x{(x^2+1)^2}\dd$ et $B=\dint_{-2}^2(x^3+\sin x)\dd$.`,h:r`$A=\dfrac12\left[-\dfrac1{x^2+1}\right]_0^1=\dfrac12\left(-\dfrac12+1\right)=\dfrac14$.<br>$x^3+\sin x$ est impaire, donc $B=0$.`}]},
{id:'ineq',fr:'Encadrement et valeur moyenne',ar:'أحيانا لا نستطيع حساب التكامل، لكن نستطيع حصره: نحصر الدالة أولا، ثم نكامل الأطراف الثلاثة.',arf:'Parfois, on ne sait pas calculer l\'intégrale, mais on sait l\'encadrer : on encadre d\'abord la fonction, puis on intègre les trois membres.',b:[
 {t:'Ordre (avec a ≤ b)',h:r`Si $f\leq g$ sur $[a\pv b]$, alors $\dint_a^bf\leq\dint_a^bg$.<br>En particulier, si $f\geq0$, alors $\dint_a^bf\geq0$.<br>Si $m\leq f\leq M$, alors $m(b-a)\leq\dint_a^bf\leq M(b-a)$.`},
 {t:'Valeur moyenne',h:r`Pour $a<b$ :$$\mu=\frac1{b-a}\int_a^bf(x)\dd$$`},
 {k:1,t:r`a) Calculer la valeur moyenne de $\sin$ sur $[0\pv\pi]$.<br>b) $I_n=\dint_0^1\dfrac{x^n}{1+x^2}\dd$. Montrer que $\lim I_n=0$.`,h:r`a) $\mu=\dfrac1\pi\big[-\cos x\big]_0^\pi=\dfrac2\pi$.<br>b) Sur $[0\pv1]$, $1+x^2\geq1$, donc $0\leq\dfrac{x^n}{1+x^2}\leq x^n$. On intègre : $0\leq I_n\leq\dfrac1{n+1}$. D'après les gendarmes, $\lim I_n=0$.`}]},
{id:'ipp',fr:'Intégration par parties',ar:'نستعملها عندما يكون تحت التكامل جداء دالتين. نختار u الدالة التي تصير أبسط عندما نشتقها.',arf:'On l\'utilise quand on intègre un produit. On choisit pour u la fonction qui devient plus simple quand on la dérive.',b:[
 {t:'Formule',h:r`$$\int_a^buv'\dd=\Big[uv\Big]_a^b-\int_a^bu'v\dd$$`},
 {t:'Choisir u',h:r`S'il y a un logarithme : $u=\ln$.<br>Sinon, $u$ est le polynôme et $v'$ est $\sin$, $\cos$ ou une exponentielle.`},
 {k:1,t:r`Calculer $J=\dint_0^{\frac\pi2}x\cos x\dd$.`,h:r`$u=x$, $v'=\cos x$ ; $u'=1$, $v=\sin x$.<br>$J=\big[x\sin x\big]_0^{\frac\pi2}-\dint_0^{\frac\pi2}\sin x\dd$<br>$=\dfrac\pi2+\big[\cos x\big]_0^{\frac\pi2}=\dfrac\pi2-1$.`}]},
{id:'aire',fr:'Calcul d\'aires',ar:'المساحة موجبة دائما، أما التكامل فقد يكون سالبا. حرّك a وb وانظر: الجزء تحت المحور يُطرح في التكامل.',arf:'Une aire est toujours positive, mais une intégrale peut être négative. Déplace a et b : la partie sous l\'axe est retranchée dans l\'intégrale.',anim:'aire',b:[
 {t:'Aire d\'un domaine (a ≤ b)',h:r`Entre $\mathcal C_f$, $(Ox)$, $x=a$ et $x=b$ :<br>si $f\geq0$ : $\mathcal A=\dint_a^bf(x)\dd$ ;<br>si $f\leq0$ : $\mathcal A=-\dint_a^bf(x)\dd$.<br>Si $f$ change de signe, on coupe l'intervalle.<br>Entre deux courbes, si $f\geq g$ :$$\mathcal A=\int_a^b[f(x)-g(x)]\dd$$`},
 {t:'Unité d\'aire',h:r`$1$ u.a. $=\|\vec\imath\|\times\|\vec\jmath\|$. Avec $2$ cm sur chaque axe, $1$ u.a. $=4$ cm².`},
 {k:1,t:r`Calculer l'aire du domaine limité par $y=x^2$ et $y=2x$ (unité : $2$ cm).`,h:r`$x^2=2x$ donne $x=0$ ou $x=2$. Sur $[0\pv2]$, $2x\geq x^2$.<br>$\mathcal A=\dint_0^2(2x-x^2)\dd=\left[x^2-\dfrac{x^3}3\right]_0^2=\dfrac43$ u.a., soit $\dfrac43\times4=\dfrac{16}3$ cm².`}]}],
qcm:[
{s:'prim',q:r`Une primitive de $f(x)=\dfrac{2x}{(x^2+3)^2}$ est :`,a:[r`$-\dfrac1{x^2+3}$`,r`$\dfrac1{x^2+3}$`,r`$-\dfrac2{(x^2+3)^3}$`],r:0,e:r`$f=\frac{u'}{u^2}$ avec $u=x^2+3$, donc $F=-\frac1u$.`},
{s:'prim',q:r`La primitive de $\cos2x$ qui s'annule en $0$ est :`,a:[r`$\sin2x$`,r`$\frac12\sin2x$`,r`$-2\sin2x$`],r:1,e:r`La dérivée de $\sin2x$ est $2\cos2x$ : il faut diviser par $2$.`},
{s:'int',q:r`$\dint_1^4\dfrac1{\sqrt x}\dd$ est égale à :`,a:['$1$','$2$','$4$'],r:1,e:r`$\big[2\sqrt x\big]_1^4=4-2=2$.`},
{s:'int',q:r`$\dint_0^2f=5$ et $\dint_0^6f=3$. Alors $\dint_2^6f$ est égale à :`,a:['$8$','$2$','$-2$'],r:2,e:r`Chasles : $3=5+\int_2^6f$.`},
{s:'int',q:r`$\dint_{-\pi}^\pi x^2\sin x\dd$ est égale à :`,a:['$0$',r`$2\pi$`,r`$\pi^2$`],r:0,e:r`$x^2\sin x$ est impaire et l'intervalle est symétrique.`},
{s:'int',q:r`$G(x)=\dint_1^x\sqrt{t^2+3}\,\mathrm dt$. Alors $G'(1)$ est égal à :`,a:['$0$','$2$',r`$\frac12$`],r:1,e:r`$G'(x)=\sqrt{x^2+3}$, donc $G'(1)=2$. C'est $G(1)$ qui est nul.`},
{s:'ineq',q:r`La valeur moyenne de $f(x)=x^2$ sur $[0\pv3]$ est :`,a:['$9$',r`$\frac92$`,'$3$'],r:2,e:r`$\frac13\left[\frac{x^3}3\right]_0^3=\frac13\times9=3$.`},
{s:'ipp',q:r`Pour calculer $\dint_0^\pi x\sin x\dd$ par parties, on pose :`,a:[r`$u=x$ et $v'=\sin x$`,r`$u=\sin x$ et $v'=x$`,r`$u=x\sin x$ et $v'=1$`],r:0,e:r`En dérivant $x$, on obtient $1$ : l'intégrale restante est simple.`},
{s:'aire',q:r`$f\leq0$ sur $[1\pv3]$ et $\dint_1^3f=-4$. L'aire entre $\mathcal C_f$ et $(Ox)$ sur $[1\pv3]$ est :`,a:['$-4$ u.a.','$4$ u.a.','impossible à calculer'],r:1,e:r`Sous l'axe, $\mathcal A=-\int_1^3f=4$.`},
{s:'aire',q:r`$\|\vec\imath\|=3$ cm et $\|\vec\jmath\|=2$ cm. Une aire de $5$ u.a. vaut :`,a:['$30$ cm²','$25$ cm²','$5$ cm²'],r:0,e:r`$1$ u.a. $=3\times2=6$ cm².`}],
type:[
{n:'Calculs d\'intégrales',pts:'5 points',intro:'Les questions sont indépendantes.',q:[
 {t:r`Trouver la primitive $F$ de $f(x)=\dfrac{x+1}{(x^2+2x+2)^2}$ sur $\RR$ telle que $F(0)=0$.`,p:'1',i:r`Poser $u=x^2+2x+2$.`,s:r`$f=\dfrac12\times\dfrac{u'}{u^2}$, donc $F(x)=-\dfrac1{2(x^2+2x+2)}+k$. $F(0)=-\dfrac14+k=0$ : $k=\dfrac14$.`},
 {t:r`Calculer $A=\dint_0^{\frac\pi4}\tan x\,(1+\tan^2x)\dd$ et $B=\dint_0^1x\sqrt{x^2+1}\dd$.`,p:'1,5',i:r`Reconnaître $u'u$ et $u'\sqrt u$. Une primitive de $u'\sqrt u$ est $\dfrac23u\sqrt u$.`,s:r`$A=\left[\dfrac{\tan^2x}2\right]_0^{\frac\pi4}=\dfrac12$.<br>$B=\dfrac12\left[\dfrac23(x^2+1)\sqrt{x^2+1}\right]_0^1=\dfrac{2\sqrt2-1}3$.`},
 {t:r`Vérifier que $\dfrac{x(x+2)}{(x+1)^2}=1-\dfrac1{(x+1)^2}$ pour $x\neq-1$, puis calculer $C=\dint_0^1\dfrac{x(x+2)}{(x+1)^2}\dd$.`,p:'1',i:r`$x(x+2)=(x+1)^2-1$.`,s:r`$x(x+2)=(x+1)^2-1$, d'où l'égalité.<br>$C=\left[x+\dfrac1{x+1}\right]_0^1=\dfrac32-1=\dfrac12$.`},
 {t:r`À l'aide de deux intégrations par parties, calculer $D=\dint_0^\pi x^2\sin x\dd$.`,p:'1,5',i:r`Poser d'abord $u=x^2$ et $v'=\sin x$.`,s:r`$D=\big[-x^2\cos x\big]_0^\pi+2\dint_0^\pi x\cos x\dd=\pi^2+2K$.<br>$K=\big[x\sin x\big]_0^\pi-\dint_0^\pi\sin x\dd=0-2=-2$.<br>Donc $D=\pi^2-4$.`}]},
{n:'Aire entre une courbe et une droite',pts:'5 points',intro:r`Soit $f(x)=x^3-6x^2+9x$ et $\mathcal C$ sa courbe dans un repère orthogonal $\Oij$ avec $\|\vec\imath\|=2$ cm et $\|\vec\jmath\|=1$ cm. Soit $D$ la droite d'équation $y=x$.`,q:[
 {t:'Étude de $f$.',q:[
  {t:r`Dresser le tableau de variation de $f$ sur $\RR$.`,p:'1',i:r`$f'(x)=3(x-1)(x-3)$.`,s:r`$f'(x)=3x^2-12x+9=3(x-1)(x-3)$.${TV('f',['-'+I,'1','3','+'+I],['','+','0','-','0','+',''],[MI,['4','h'],['0','b'],PI])}`},
  {t:r`Montrer que $\Omega(2\pv2)$ est un centre de symétrie de $\mathcal C$.`,p:'0,75',i:r`Écrire $f(x)=x(x-3)^2$ et calculer $f(4-x)+f(x)$.`,s:r`$f(4-x)=(4-x)(1-x)^2=-x^3+6x^2-9x+4$, donc $f(4-x)+f(x)=4=2\times2$.`}]},
 {t:r`Montrer que $f(x)-x=x(x-2)(x-4)$. En déduire la position de $\mathcal C$ par rapport à $D$ sur $[0\pv4]$.`,p:'1',i:r`Factoriser par $x$.`,s:r`$f(x)-x=x(x^2-6x+8)=x(x-2)(x-4)$. $\mathcal C$ est au-dessus de $D$ sur $]0\pv2[$, au-dessous sur $]2\pv4[$.`},
 {t:r`Calculer l'aire du domaine limité par $\mathcal C$ et $D$ entre $x=0$ et $x=2$, en u.a.`,p:'1',i:r`Intégrer $f(x)-x$.`,s:r`$\mathcal A_1=\dint_0^2(x^3-6x^2+8x)\dd=\left[\dfrac{x^4}4-2x^3+4x^2\right]_0^2=4-16+16=4$ u.a.`},
 {t:r`En déduire, en cm², l'aire totale du domaine limité par $\mathcal C$ et $D$ entre $x=0$ et $x=4$.`,p:'1,25',i:r`$\Omega$ est aussi sur $D$ : utiliser la symétrie.`,s:r`$\mathcal C$ et $D$ sont symétriques par rapport à $\Omega(2\pv2)$, donc les deux domaines ont la même aire : $4+4=8$ u.a.<br>$1$ u.a. $=2\times1=2$ cm², donc l'aire totale est <b>$16$ cm²</b>.`}],
 tr:{x:[-.8,5],y:[-2,6.5],f:[[x=>x**3-6*x*x+9*x,-.8,5]],A:[{m:1,p:0}],P:[[2,2,'Ω'],[1,4,''],[4,4,'']]}},
{n:'Suite d\'intégrales',pts:'5 points',intro:r`Pour tout $n\in\mathbb N$, on pose $I_n=\dint_0^1\dfrac{x^n}{\sqrt{1+x}}\dd$.`,q:[
 {t:r`Calculer $I_0$.`,p:'0,5',i:r`Forme $\dfrac{u'}{\sqrt u}$.`,s:r`$I_0=\big[2\sqrt{1+x}\big]_0^1=2\sqrt2-2$.`},
 {t:r`Montrer que $(I_n)$ est décroissante et positive. Conclure.`,p:'1',i:r`Étudier le signe de $x^{n+1}-x^n$ sur $[0\pv1]$.`,s:r`$I_{n+1}-I_n=\dint_0^1\dfrac{x^n(x-1)}{\sqrt{1+x}}\dd\leq0$ : elle est décroissante. La fonction intégrée est positive, donc $I_n\geq0$. Décroissante et minorée par $0$, la suite converge.`},
 {t:r`Montrer que $\dfrac1{\sqrt2(n+1)}\leq I_n\leq\dfrac1{n+1}$. En déduire $\lim I_n$.`,p:'1,25',i:r`Sur $[0\pv1]$, $1\leq\sqrt{1+x}\leq\sqrt2$.`,s:r`$\dfrac{x^n}{\sqrt2}\leq\dfrac{x^n}{\sqrt{1+x}}\leq x^n$. On intègre, avec $\dint_0^1x^n\dd=\dfrac1{n+1}$. D'après les gendarmes, $\lim I_n=0$.`},
 {t:r`Par une intégration par parties, montrer que, pour $n\geq1$, $(2n+1)I_n=2\sqrt2-2nI_{n-1}$.`,p:'1,5',i:r`$u=x^n$ et $v=2\sqrt{1+x}$. Puis écrire $\sqrt{1+x}=\dfrac{1+x}{\sqrt{1+x}}$.`,s:r`$I_n=\big[2x^n\sqrt{1+x}\big]_0^1-2n\dint_0^1x^{n-1}\sqrt{1+x}\dd$.<br>Or $x^{n-1}\sqrt{1+x}=\dfrac{x^{n-1}+x^n}{\sqrt{1+x}}$, donc $I_n=2\sqrt2-2n(I_{n-1}+I_n)$, d'où le résultat.`},
 {t:r`En déduire $I_1$.`,p:'0,75',i:r`Prendre $n=1$.`,s:r`$3I_1=2\sqrt2-2(2\sqrt2-2)=4-2\sqrt2$, donc $I_1=\dfrac{4-2\sqrt2}3$.`}]},
{n:'Fonction définie par une intégrale',pts:'5 points',intro:r`Soit $F$ la fonction définie sur $\RR$ par $F(x)=\dint_0^x\dfrac{\mathrm dt}{1+t^2}$.`,q:[
 {t:r`Justifier que $F$ est dérivable sur $\RR$. Calculer $F'(x)$ et $F(0)$, puis donner le sens de variation de $F$.`,p:'1',i:r`$F$ est une primitive.`,s:r`$t\mapsto\dfrac1{1+t^2}$ est continue sur $\RR$ et $F$ est sa primitive qui s'annule en $0$. $F'(x)=\dfrac1{1+x^2}>0$ : $F$ est strictement croissante.`},
 {t:r`On pose $u(x)=F(x)+F(-x)$. Calculer $u'(x)$ et en déduire la parité de $F$.`,p:'1',i:r`La dérivée de $F(-x)$ est $-F'(-x)$.`,s:r`$u'(x)=\dfrac1{1+x^2}-\dfrac1{1+x^2}=0$, donc $u$ est constante et $u(0)=0$. Ainsi $F(-x)=-F(x)$ : $F$ est impaire.`},
 {t:r`Pour $x\in\left]-\dfrac\pi2\pv\dfrac\pi2\right[$, on pose $G(x)=F(\tan x)$. Montrer que $G(x)=x$. En déduire $F(1)$.`,p:'1,25',i:r`$(\tan x)'=1+\tan^2x$.`,s:r`$G'(x)=(1+\tan^2x)\times\dfrac1{1+\tan^2x}=1$ et $G(0)=0$, donc $G(x)=x$.<br>$F(1)=F\left(\tan\dfrac\pi4\right)=\dfrac\pi4$.`},
 {t:r`Pour $x>0$, on pose $h(x)=F(x)+F\left(\dfrac1x\right)$. Montrer que $h$ est constante et donner sa valeur.`,p:'1',i:r`Dériver, puis calculer $h(1)$.`,s:r`$h'(x)=\dfrac1{1+x^2}-\dfrac1{x^2}\times\dfrac1{1+\frac1{x^2}}=0$. Donc $h(x)=h(1)=2F(1)=\dfrac\pi2$.`},
 {t:r`En déduire $\limx{+\infty}F(x)$ et interpréter graphiquement.`,p:'0,75',i:r`Que devient $\dfrac1x$ ?`,s:r`$F\left(\dfrac1x\right)\to F(0)=0$, donc $\limx{+\infty}F(x)=\dfrac\pi2$ : asymptote horizontale $y=\dfrac\pi2$.`}],
 tr:{x:[-6,6],y:[-2.2,2.2],f:[[Math.atan,-6,6]],A:[{m:0,p:Math.PI/2},{m:0,p:-Math.PI/2}],P:[[0,0,''],[1,Math.PI/4,'']]}},
{n:'Méthode des rectangles',pts:'5 points',intro:r`Soit $f(x)=x^2$ sur $[0\pv1]$. Pour $n\geq1$, on partage $[0\pv1]$ en $n$ intervalles de même longueur et on pose$$s_n=\frac1n\sum_{k=0}^{n-1}f\left(\frac kn\right)\qquad S_n=\frac1n\sum_{k=1}^nf\left(\frac kn\right)$$On admet que $1^2+2^2+\dots+n^2=\dfrac{n(n+1)(2n+1)}6$.`,q:[
 {t:r`Montrer que $s_n\leq\dint_0^1x^2\dd\leq S_n$.`,p:'1,25',i:r`Encadrer $f$ sur $\left[\dfrac kn\pv\dfrac{k+1}n\right]$.`,s:r`$f$ est croissante : sur $\left[\frac kn\pv\frac{k+1}n\right]$, $f\left(\frac kn\right)\leq f(x)\leq f\left(\frac{k+1}n\right)$. On intègre sur cet intervalle de longueur $\frac1n$, puis on ajoute pour $k$ de $0$ à $n-1$ (Chasles).`},
 {t:r`Calculer $S_n-s_n$ et sa limite.`,p:'1',i:r`Presque tous les termes se simplifient.`,s:r`$S_n-s_n=\dfrac1n[f(1)-f(0)]=\dfrac1n\to0$.`},
 {t:r`Montrer que $S_n=\dfrac{(n+1)(2n+1)}{6n^2}$.`,p:'1',i:r`$f\left(\frac kn\right)=\dfrac{k^2}{n^2}$.`,s:r`$S_n=\dfrac1{n^3}(1^2+\dots+n^2)=\dfrac{n(n+1)(2n+1)}{6n^3}=\dfrac{(n+1)(2n+1)}{6n^2}$.`},
 {t:r`En déduire la valeur de $\dint_0^1x^2\dd$, puis vérifier avec une primitive.`,p:'1,75',i:r`Passer à la limite dans l'encadrement.`,s:r`$\lim S_n=\dfrac26=\dfrac13$ et $s_n=S_n-\dfrac1n\to\dfrac13$. L'intégrale est encadrée par deux suites de limite $\dfrac13$ : elle vaut $\dfrac13$.<br>Vérification : $\left[\dfrac{x^3}3\right]_0^1=\dfrac13$.`}]}]});

chap('log',4,'Fonction logarithme','الخامس',{'المساحة تحت منحنى المقلوب':'Aire sous la courbe de l\'inverse'},{
cours:[
{id:'def',fr:'La fonction ln',ar:'دالة ln هي الدالة الأصلية للمقلوب التي تنعدم عند 1. حرّك x: قيمة ln x هي المساحة تحت المنحنى الأزرق بين 1 وx.',arf:'ln est la primitive de la fonction inverse qui s\'annule en 1. Déplace x : ln x est l\'aire sous la courbe bleue entre 1 et x.',anim:'lnaire',b:[
 {t:'Définition',h:r`$\ln$ est définie sur $]0\pv+\infty[$ par :$$\ln1=0\qquad(\ln x)'=\frac1x$$`},
 {t:'Conséquences',h:r`$\ln$ est continue et strictement croissante.<br>$\ln x<0$ si $0<x<1$ et $\ln x>0$ si $x>1$.<br>$\ln\ee=1$, avec $\ee\approx2,718$.<br>Pour $a>0$ et $b>0$ :$$\ln a=\ln b\iff a=b$$$$\ln a<\ln b\iff a<b$$`},
 {k:1,t:r`Déterminer l'ensemble de définition de $f(x)=\ln(x^2-4)$ et de $g(x)=\dfrac1{\ln x}$.`,h:r`$x^2-4>0$ : $D_f=\,]-\infty\pv-2[\,\cup\,]2\pv+\infty[$.<br>$x>0$ et $\ln x\neq0$ : $D_g=\,]0\pv1[\,\cup\,]1\pv+\infty[$.`}]},
{id:'alg',fr:'Propriétés algébriques, équations',ar:'اللوغاريتم يحول الضرب إلى جمع. وقبل حل أي معادلة، نكتب شرط الوجود: ما داخل ln يجب أن يكون موجبا تماما.',arf:'Le logarithme transforme les produits en sommes. Avant de résoudre une équation, on écrit la condition : ce qui est dans ln doit être strictement positif.',b:[
 {t:'Règles (a > 0 et b > 0)',h:r`$$\ln(ab)=\ln a+\ln b$$$$\ln\frac ab=\ln a-\ln b\qquad\ln\frac1b=-\ln b$$$$\ln(a^n)=n\ln a\quad(n\in\mathbb Z)\qquad\ln\sqrt a=\frac12\ln a$$Attention : $\ln(a+b)$ ne se simplifie pas.`},
 {k:1,t:r`a) Écrire $\ln50$ avec $\ln2$ et $\ln5$.<br>b) Résoudre $\ln x+\ln(x-3)=\ln10$.<br>c) Résoudre $\ln(2x-1)\leq\ln3$.`,h:r`a) $50=2\times5^2$, donc $\ln50=\ln2+2\ln5$.<br>b) Il faut $x>3$. $x(x-3)=10$ donne $x^2-3x-10=0$ : $x=5$ ou $x=-2$ (rejetée). $S=\{5\}$.<br>c) Il faut $x>\frac12$. $2x-1\leq3$ donne $x\leq2$. $S=\left]\dfrac12\pv2\right]$.`}]},
{id:'lim',fr:'Limites',ar:'اللوغاريتم يذهب إلى ما لا نهاية، لكن ببطء شديد: كل قوة موجبة لـ x تغلبه.',arf:'Le logarithme tend vers l\'infini, mais très lentement : toute puissance positive de x l\'emporte sur lui.',b:[
 {t:'Limites usuelles',h:r`$$\limx{+\infty}\ln x=+\infty\qquad\limx{0^+}\ln x=-\infty$$$$\limx{+\infty}\frac{\ln x}{x^n}=0\qquad\limx{0^+}x^n\ln x=0\quad(n\geq1)$$$$\limx1\frac{\ln x}{x-1}=1\qquad\limx0\frac{\ln(1+x)}x=1$$`},
 {t:'Courbe de ln',h:r`Asymptote verticale $x=0$ et, en $+\infty$, branche parabolique de direction $(Ox)$.`},
 {k:1,t:r`Calculer :<br>a) $\limx{+\infty}(x^2-\ln x)$<br>b) $\limx{0^+}(x+1)\ln x$<br>c) $\limx0\dfrac{\ln(1+3x)}x$`,h:r`a) $x^2\left(1-\dfrac{\ln x}{x^2}\right)\to+\infty$.<br>b) $x\ln x+\ln x\to0-\infty=-\infty$.<br>c) $3\times\dfrac{\ln(1+3x)}{3x}\to3$.`}]},
{id:'der',fr:'Dérivées et primitives',ar:'كلما رأيت كسرا بسطه هو مشتقة مقامه، فكر في اللوغاريتم.',arf:'Dès que tu vois une fraction dont le numérateur est la dérivée du dénominateur, pense au logarithme.',b:[
 {t:'Formules',h:r`Si $u$ est dérivable et ne s'annule pas sur $I$ :$$(\ln|u|)'=\frac{u'}u$$Une primitive de $\dfrac{u'}u$ sur $I$ est $\ln|u|$.<br>Une primitive de $\ln x$ sur $]0\pv+\infty[$ est $x\ln x-x$.`},
 {k:1,t:r`a) Dériver $f(x)=\ln(x^2+1)$.<br>b) Calculer $A=\dint_1^2\dfrac{2x+1}{x^2+x}\dd$.<br>c) Calculer $B=\dint_1^\ee x^2\ln x\dd$.`,h:r`a) $f'(x)=\dfrac{2x}{x^2+1}$.<br>b) $A=\big[\ln(x^2+x)\big]_1^2=\ln6-\ln2=\ln3$.<br>c) $u=\ln x$ et $v'=x^2$ :<br>$B=\left[\dfrac{x^3}3\ln x\right]_1^\ee-\dint_1^\ee\dfrac{x^2}3\dd=\dfrac{\ee^3}3-\dfrac{\ee^3-1}9=\dfrac{2\ee^3+1}9$.`}]},
{id:'etu',fr:'Étudier une fonction avec ln',ar:'الخطة نفسها دائما: المجال، النهايات، المشتقة، الجدول. إشارة ln x معروفة: سالبة قبل 1 وموجبة بعده.',arf:'Toujours le même plan : domaine, limites, dérivée, tableau. Le signe de ln x est connu : négatif avant 1, positif après.',b:[
 {t:'Signes utiles',h:r`$\ln x>0\iff x>1$.<br>$\ln x+1>0\iff x>\dfrac1\ee$.<br>$1-\ln x>0\iff0<x<\ee$.`},
 {k:1,t:r`Étudier $f(x)=x\ln x$ sur $]0\pv+\infty[$.`,h:r`$\limx{0^+}f(x)=0$ et $\limx{+\infty}f(x)=+\infty$. $f'(x)=\ln x+1$ s'annule en $\dfrac1\ee$.${TV('f',['0','\\tfrac1\\ee','+'+I],['||','-','0','+',''],[['0','h'],['-\\tfrac1\\ee','b'],PI])}$\dfrac{f(x)}x=\ln x\to+\infty$ : branche parabolique de direction $(Oy)$.`}]},
{id:'base',fr:'Logarithme de base a',ar:'لوغاريتم x ذو الأساس a يجيب عن سؤال: إلى أي قوة نرفع a لنجد x؟',arf:'Le logarithme de base a répond à la question : à quelle puissance faut-il élever a pour trouver x ?',b:[
 {t:'Définition',h:r`Pour $a>0$, $a\neq1$ et $x>0$ :$$\log_a(x)=\frac{\ln x}{\ln a}$$$\log_a(a^n)=n$. Pour $a=10$, on note $\log$ (logarithme décimal).<br>$\log_a$ a les mêmes règles que $\ln$. Elle est croissante si $a>1$, décroissante si $0<a<1$.`},
 {k:1,t:r`Calculer $\log_3(81)$, $\log(0,001)$ et $\log_8(4)$.`,h:r`$81=3^4$ : $4$.<br>$0,001=10^{-3}$ : $-3$.<br>$\log_8(4)=\dfrac{\ln2^2}{\ln2^3}=\dfrac23$.`}]}],
qcm:[
{s:'def',q:r`L'ensemble de définition de $f(x)=\ln(3-x)$ est :`,a:[r`$]3\pv+\infty[$`,r`$]-\infty\pv3[$`,r`$]0\pv3[$`],r:1,e:r`Il faut $3-x>0$, donc $x<3$.`},
{s:'alg',q:r`$\ln8+\ln\dfrac12$ est égal à :`,a:[r`$2\ln2$`,r`$3\ln2$`,r`$\ln\frac{17}2$`],r:0,e:r`$\ln\left(8\times\frac12\right)=\ln4=2\ln2$.`},
{s:'alg',q:r`L'équation $\ln(x^2)=0$ a pour solutions :`,a:['$1$ seulement','$0$ et $1$','$-1$ et $1$'],r:2,e:r`$x^2=1$ et $x\neq0$, donc $x=\pm1$.`},
{s:'alg',q:r`L'inéquation $\ln x<-1$ a pour ensemble de solutions :`,a:[r`$\left]-\infty\pv\frac1\ee\right[$`,r`$\left]0\pv\frac1\ee\right[$`,r`$\left]\frac1\ee\pv+\infty\right[$`],r:1,e:r`$-1=\ln\frac1\ee$, donc $x<\frac1\ee$, avec la condition $x>0$.`},
{s:'lim',q:r`$\limx{+\infty}\dfrac{\ln x-2}{x}$ est égale à :`,a:['$0$',r`$+\infty$`,'$-2$'],r:0,e:r`$\frac{\ln x}x\to0$ et $\frac2x\to0$.`},
{s:'lim',q:r`$\limx1\dfrac{\ln x}{x^2-1}$ est égale à :`,a:['$1$','$0$',r`$\frac12$`],r:2,e:r`$\frac{\ln x}{x-1}\times\frac1{x+1}\to1\times\frac12$.`},
{s:'der',q:r`La dérivée de $f(x)=(\ln x)^2$ est :`,a:[r`$2\ln x$`,r`$\dfrac{2\ln x}x$`,r`$\dfrac1{x^2}$`],r:1,e:r`$(u^2)'=2u'u$ avec $u=\ln x$.`},
{s:'der',q:r`$\dint_0^2\dfrac{\mathrm dx}{2x+1}$ est égale à :`,a:[r`$\frac12\ln5$`,r`$\ln5$`,r`$2\ln5$`],r:0,e:r`$\frac12\big[\ln(2x+1)\big]_0^2=\frac12\ln5$.`},
{s:'etu',q:r`Le minimum de $f(x)=x-\ln x$ sur $]0\pv+\infty[$ est :`,a:['$0$','$1$',r`$\ee-1$`],r:1,e:r`$f'(x)=\frac{x-1}x$ s'annule en $1$, et $f(1)=1$.`},
{s:'base',q:r`$\log_2(x)=5$ équivaut à :`,a:['$x=10$','$x=25$','$x=32$'],r:2,e:r`$x=2^5=32$.`}],
type:[
{n:'Étude de (1 + ln x)/x',pts:'5 points',intro:r`Soit $f$ la fonction définie sur $]0\pv+\infty[$ par $f(x)=\dfrac{1+\ln x}x$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,q:[
 {t:r`Calculer les limites de $f$ en $0^+$ et en $+\infty$. Interpréter graphiquement.`,p:'1',i:r`En $0^+$, le numérateur tend vers $-\infty$.`,s:r`En $0^+$ : $\dfrac{-\infty}{0^+}$, donc $-\infty$ : asymptote $x=0$.<br>En $+\infty$ : $\dfrac1x+\dfrac{\ln x}x\to0$ : asymptote $y=0$.`},
 {t:r`Montrer que $f'(x)=\dfrac{-\ln x}{x^2}$ et dresser le tableau de variation de $f$.`,p:'1,25',i:r`Dérivée d'un quotient.`,s:r`$f'(x)=\dfrac{\frac1x\times x-(1+\ln x)}{x^2}=\dfrac{-\ln x}{x^2}$.${TV('f',['0','1','+'+I],['||','+','0','-',''],[MI,['1','h'],['0','b']])}`},
 {t:r`Résoudre $f(x)=0$, puis donner le nombre de solutions de $f(x)=m$ selon le réel $m$.`,p:'1,25',i:r`Lire le tableau. En $+\infty$, $f(x)$ reste positif.`,s:r`$f(x)=0\iff\ln x=-1\iff x=\dfrac1\ee$.<br>$m\leq0$ ou $m=1$ : une solution. $0<m<1$ : deux. $m>1$ : aucune.`},
 {t:r`Calculer l'aire du domaine limité par $\mathcal C$, $(Ox)$ et les droites $x=\dfrac1\ee$ et $x=1$.`,p:'1,5',i:r`$\dfrac{\ln x}x=u'u$ avec $u=\ln x$.`,s:r`Sur $\left[\dfrac1\ee\pv1\right]$, $f\geq0$. Une primitive de $f$ est $\ln x+\dfrac12(\ln x)^2$.<br>$\mathcal A=0-\left(-1+\dfrac12\right)=\dfrac12$ u.a.`}],
 tr:{x:[0,8],y:[-2,1.8],f:[[x=>(1+Math.log(x))/x,.15,8]],A:[],P:[[1,1,''],[Math.exp(-1),0,'']]}},
{n:'Fonction auxiliaire',pts:'6 points',intro:r`On considère, sur $]0\pv+\infty[$, $g(x)=x^2-1+\ln x$ et $f(x)=x-\dfrac{\ln x}x$. On note $\mathcal C$ la courbe de $f$ et $D$ la droite $y=x$.`,q:[
 {t:r`Étudier les variations de $g$. Calculer $g(1)$ et en déduire le signe de $g(x)$.`,p:'1',i:r`$g'(x)=2x+\dfrac1x$.`,s:r`$g'(x)=2x+\dfrac1x>0$ : $g$ est strictement croissante et $g(1)=0$. Donc $g(x)<0$ sur $]0\pv1[$ et $g(x)>0$ sur $]1\pv+\infty[$.`},
 {t:'Étude de $f$.',q:[
  {t:r`Calculer les limites de $f$ en $0^+$ et en $+\infty$.`,p:'0,75',i:r`En $0^+$, $\dfrac{\ln x}x=\dfrac1x\times\ln x$.`,s:r`En $0^+$ : $\dfrac{\ln x}x\to-\infty$, donc $f(x)\to+\infty$. En $+\infty$ : $\dfrac{\ln x}x\to0$, donc $f(x)\to+\infty$.`},
  {t:r`Montrer que $f'(x)=\dfrac{g(x)}{x^2}$ et dresser le tableau de variation de $f$.`,p:'1,25',i:r`La dérivée de $\dfrac{\ln x}x$ est $\dfrac{1-\ln x}{x^2}$.`,s:r`$f'(x)=1-\dfrac{1-\ln x}{x^2}=\dfrac{x^2-1+\ln x}{x^2}$.${TV('f',['0','1','+'+I],['||','-','0','+',''],[PI,['1','b'],PI])}`}]},
 {t:r`Montrer que $D$ est asymptote à $\mathcal C$ et étudier leur position relative.`,p:'1',i:r`$f(x)-x=-\dfrac{\ln x}x$.`,s:r`$f(x)-x=-\dfrac{\ln x}x\to0$ en $+\infty$. $\mathcal C$ est au-dessus de $D$ sur $]0\pv1[$, au-dessous sur $]1\pv+\infty[$. Elles se coupent en $(1\pv1)$.`},
 {t:r`Déterminer le point de $\mathcal C$ où la tangente est parallèle à $D$.`,p:'1',i:r`Résoudre $f'(x)=1$.`,s:r`$f'(x)=1\iff1-\ln x=0\iff x=\ee$. Le point est $\left(\ee\pv\ee-\dfrac1\ee\right)$ et la tangente est $y=x-\dfrac1\ee$.`},
 {t:r`Calculer l'aire du domaine limité par $\mathcal C$, $D$ et les droites $x=1$ et $x=\ee$.`,p:'1',i:r`Sur $[1\pv\ee]$, $D$ est au-dessus.`,s:r`$\mathcal A=\dint_1^\ee\dfrac{\ln x}x\dd=\left[\dfrac{(\ln x)^2}2\right]_1^\ee=\dfrac12$ u.a.`}],
 tr:{x:[0,6],y:[0,6],f:[[x=>x-Math.log(x)/x,.2,6]],A:[{m:1,p:0},{m:1,p:-Math.exp(-1)}],P:[[1,1,''],[Math.E,Math.E-Math.exp(-1),'']]}},
{n:'Bijection réciproque',pts:'5 points',intro:r`Soit $f(x)=x+\ln x$ sur $]0\pv+\infty[$. On note $\mathcal C$ sa courbe dans un repère orthonormé.`,q:[
 {t:r`Montrer que $f$ réalise une bijection de $]0\pv+\infty[$ sur $\RR$.`,p:'1',i:r`Dérivée et limites.`,s:r`$f'(x)=1+\dfrac1x>0$ : $f$ est continue et strictement croissante. $\limx{0^+}f(x)=-\infty$ et $\limx{+\infty}f(x)=+\infty$. Donc $f$ est une bijection sur $\RR$.`},
 {t:r`Montrer que l'équation $f(x)=0$ a une unique solution $\alpha$ et que $0,56<\alpha<0,57$.`,p:'1',i:r`Calculer $f(0,56)$ et $f(0,57)$.`,s:r`$f$ est bijective, donc $0$ a un seul antécédent $\alpha$. $f(0,56)\approx-0,02<0$ et $f(0,57)\approx0,008>0$.`},
 {t:r`Calculer $f(1)$, puis $(f^{-1})'(1)$.`,p:'1',i:r`$(f^{-1})'(f(a))=\dfrac1{f'(a)}$.`,s:r`$f(1)=1$ et $f'(1)=2$, donc $(f^{-1})'(1)=\dfrac12$.`},
 {t:r`Déterminer le point commun à $\mathcal C$ et à la droite $y=x$. Que peut-on dire de la courbe de $f^{-1}$ ?`,p:'0,75',i:r`Résoudre $\ln x=0$.`,s:r`$f(x)=x\iff\ln x=0\iff x=1$ : le point $(1\pv1)$. La courbe de $f^{-1}$ est symétrique de $\mathcal C$ par rapport à $y=x$, donc elle passe aussi par ce point.`},
 {t:r`Calculer l'aire du domaine limité par $\mathcal C$, $(Ox)$, $x=1$ et $x=\ee$.`,p:'1,25',i:r`Une primitive de $\ln x$ est $x\ln x-x$.`,s:r`$f>0$ sur $[1\pv\ee]$.<br>$\mathcal A=\left[\dfrac{x^2}2+x\ln x-x\right]_1^\ee=\dfrac{\ee^2}2-\left(\dfrac12-1\right)=\dfrac{\ee^2+1}2$ u.a.`}],
 tr:{x:[-3,5],y:[-3,5],f:[[x=>x+Math.log(x),.03,5],[x=>{let u=Math.exp(x)/(1+Math.exp(x))+.01;for(let i=0;i<40;i++){const n=u-(u+Math.log(u)-x)/(1+1/u);u=n>0?n:u/2}return u},-3,5,1]],A:[{m:1,p:0}],P:[[1,1,''],[.567,0,'α']]}},
{n:'Suite d\'intégrales avec ln',pts:'5 points',intro:r`Pour $n\geq1$, on pose $I_n=\dint_1^\ee(\ln x)^n\dd$.`,q:[
 {t:r`Calculer $I_1$ par une intégration par parties.`,p:'0,75',i:r`$u=\ln x$ et $v'=1$.`,s:r`$I_1=\big[x\ln x\big]_1^\ee-\dint_1^\ee1\dd=\ee-(\ee-1)=1$.`},
 {t:r`Montrer que, pour tout $n\geq1$, $I_{n+1}=\ee-(n+1)I_n$. En déduire $I_2$ et $I_3$.`,p:'1,5',i:r`$u=(\ln x)^{n+1}$ et $v'=1$.`,s:r`$u'=\dfrac{(n+1)(\ln x)^n}x$ et $v=x$ :<br>$I_{n+1}=\big[x(\ln x)^{n+1}\big]_1^\ee-(n+1)I_n=\ee-(n+1)I_n$.<br>$I_2=\ee-2$ et $I_3=\ee-3(\ee-2)=6-2\ee$.`},
 {t:r`Montrer que $(I_n)$ est décroissante et que $I_n\geq0$.`,p:'1',i:r`Sur $[1\pv\ee]$, $0\leq\ln x\leq1$.`,s:r`$0\leq\ln x\leq1$, donc $0\leq(\ln x)^{n+1}\leq(\ln x)^n$. On intègre : $0\leq I_{n+1}\leq I_n$.`},
 {t:r`Montrer que $0\leq I_n\leq\dfrac\ee{n+1}$ et en déduire $\lim I_n$.`,p:'1',i:r`Utiliser $I_{n+1}\geq0$.`,s:r`$I_{n+1}=\ee-(n+1)I_n\geq0$, donc $I_n\leq\dfrac\ee{n+1}$. D'après les gendarmes, $\lim I_n=0$.`},
 {t:r`En déduire $\limn nI_n$.`,p:'0,75',i:r`$(n+1)I_n=\ee-I_{n+1}$.`,s:r`$nI_n=(n+1)I_n-I_n=\ee-I_{n+1}-I_n\to\ee$.`}]},
{n:'Logarithme d\'un quotient',pts:'5 points',intro:r`Soit $f$ la fonction définie sur $]-1\pv1[$ par $f(x)=\ln\left(\dfrac{1+x}{1-x}\right)$.`,q:[
 {t:r`Montrer que $f$ est impaire.`,p:'0,5',i:r`$\ln\dfrac1a=-\ln a$.`,s:r`$]-1\pv1[$ est symétrique et $f(-x)=\ln\left(\dfrac{1-x}{1+x}\right)=-f(x)$.`},
 {t:r`Étudier $f$ sur $[0\pv1[$ : limite en $1$, dérivée, tableau de variation.`,p:'1,5',i:r`Écrire $f(x)=\ln(1+x)-\ln(1-x)$.`,s:r`En $1^-$ : $\dfrac{1+x}{1-x}\to+\infty$, donc $f(x)\to+\infty$ : asymptote $x=1$.<br>$f'(x)=\dfrac1{1+x}+\dfrac1{1-x}=\dfrac2{1-x^2}>0$.${TV('f',['0','1'],['','+','||'],[['0','b'],PI])}`},
 {t:r`Donner l'équation de la tangente à la courbe en $O$ et montrer que $O$ est un point d'inflexion.`,p:'1',i:r`Calculer $f''(x)$.`,s:r`$f'(0)=2$ : $y=2x$. $f''(x)=\dfrac{4x}{(1-x^2)^2}$ s'annule en $0$ en changeant de signe.`},
 {t:r`Montrer que, pour $a$ et $b$ dans $]-1\pv1[$, $f(a)+f(b)=f\left(\dfrac{a+b}{1+ab}\right)$.`,p:'1',i:r`Partir du membre de droite.`,s:r`$\dfrac{1+\frac{a+b}{1+ab}}{1-\frac{a+b}{1+ab}}=\dfrac{1+ab+a+b}{1+ab-a-b}=\dfrac{(1+a)(1+b)}{(1-a)(1-b)}$. On prend le logarithme.`},
 {t:r`Vérifier que $F(x)=(1+x)\ln(1+x)+(1-x)\ln(1-x)$ est une primitive de $f$, puis calculer $\dint_0^{\frac12}f(x)\dd$.`,p:'1',i:r`$F(0)=0$.`,s:r`$F'(x)=\ln(1+x)+1-\ln(1-x)-1=f(x)$.<br>$F\left(\dfrac12\right)=\dfrac32\ln\dfrac32+\dfrac12\ln\dfrac12=\dfrac32\ln3-2\ln2$.`}],
 tr:{x:[-1.6,1.6],y:[-4,4],f:[[x=>Math.log((1+x)/(1-x)),-.97,.97]],A:[{v:1},{v:-1},{m:2,p:0}],P:[[0,0,'']]}}]});

chap('expo',5,'Fonction exponentielle','السادس',{'الأسية واللوغاريتم متناظران':'exp et ln sont symétriques'},{
cours:[
{id:'def',fr:'La fonction exponentielle',ar:'الأسية هي الدالة العكسية للوغاريتم: واحدة تفعل والأخرى ترجع إلى الوراء. حرّك x وانظر إلى النقطتين المتناظرتين.',arf:'L\'exponentielle est la réciproque du logarithme : ce que l\'une fait, l\'autre le défait. Déplace x et regarde les deux points symétriques.',anim:'miroir',b:[
 {t:'Définition',h:r`Pour $x\in\RR$ et $y>0$ :$$y=\ee^x\iff x=\ln y$$`},
 {t:'Conséquences',h:r`$\ee^x>0$ pour tout $x\in\RR$ ; $\ee^0=1$ ; $\ee^1=\ee$.<br>$\ln(\ee^x)=x$ pour tout $x$ ; $\ee^{\ln x}=x$ pour $x>0$.<br>$\exp$ est continue et strictement croissante :$$\ee^a=\ee^b\iff a=b\qquad\ee^a<\ee^b\iff a<b$$Dans un repère orthonormé, les courbes de $\ln$ et $\exp$ sont symétriques par rapport à $y=x$.`},
 {k:1,t:r`Simplifier $A=\ee^{2\ln3}$, $B=\ln(\ee^5)-\ln\dfrac1\ee$ et $C=\ee^{-\ln4}$.`,h:r`$A=\ee^{\ln9}=9$ ; $B=5-(-1)=6$ ; $C=\ee^{\ln\frac14}=\dfrac14$.`}]},
{id:'alg',fr:'Propriétés algébriques, équations',ar:'الأسية تحول الجمع إلى ضرب. وعندما ترى \u2066e²ˣ\u2069 و\u2066eˣ\u2069 معا، ضع \u2066X = eˣ\u2069 ولا تنس أن X موجب.',arf:'L\'exponentielle transforme les sommes en produits. Quand tu vois e²ˣ et eˣ ensemble, pose X = eˣ, et n\'oublie pas que X est positif.',b:[
 {t:'Règles',h:r`$$\ee^{a+b}=\ee^a\,\ee^b\qquad\ee^{a-b}=\frac{\ee^a}{\ee^b}$$$$\ee^{-b}=\frac1{\ee^b}\qquad(\ee^a)^n=\ee^{na}$$`},
 {k:1,t:r`Résoudre :<br>a) $\ee^{2x}+\ee^x-6=0$<br>b) $\ee^{1-x}\geq\ee^2$<br>c) $\ee^{2x-1}=3$`,h:r`a) $X=\ee^x>0$ : $X^2+X-6=0$ donne $X=2$ ou $X=-3$ (rejetée). $S=\{\ln2\}$.<br>b) $1-x\geq2$, donc $x\leq-1$. $S=\,]-\infty\pv-1]$.<br>c) $2x-1=\ln3$. $S=\left\{\dfrac{1+\ln3}2\right\}$.`}]},
{id:'lim',fr:'Limites',ar:'في السباق نحو ما لا نهاية الترتيب ثابت: الأسية أولا، ثم قوى x، ثم اللوغاريتم في الأخير.',arf:'Dans la course vers l\'infini, l\'ordre ne change pas : l\'exponentielle d\'abord, puis les puissances de x, puis le logarithme.',b:[
 {t:'Limites usuelles',h:r`$$\limx{+\infty}\ee^x=+\infty\qquad\limx{-\infty}\ee^x=0$$$$\limx{+\infty}\frac{\ee^x}{x^n}=+\infty\qquad\limx{-\infty}x^n\ee^x=0$$$$\limx0\frac{\ee^x-1}x=1$$`},
 {t:'Courbe de exp',h:r`Asymptote $y=0$ en $-\infty$ et branche parabolique de direction $(Oy)$ en $+\infty$.`},
 {k:1,t:r`Calculer :<br>a) $\limx{+\infty}(\ee^x-x)$<br>b) $\limx{+\infty}x^2\ee^{-x}$<br>c) $\limx0\dfrac{\ee^{2x}-1}x$`,h:r`a) $x\left(\dfrac{\ee^x}x-1\right)\to+\infty$.<br>b) $\dfrac{x^2}{\ee^x}\to0$.<br>c) $2\times\dfrac{\ee^{2x}-1}{2x}\to2$.`}]},
{id:'der',fr:'Dérivées et primitives',ar:'الأسية تساوي مشتقتها. ومع u في الأس، نضرب في مشتقة u.',arf:'L\'exponentielle est égale à sa dérivée. Avec u dans l\'exposant, on multiplie par la dérivée de u.',b:[
 {t:'Formules',h:r`$$(\ee^x)'=\ee^x\qquad(\ee^u)'=u'\ee^u$$`+tab(['$f$','Une primitive'],[[r`$u'\ee^u$`,r`$\ee^u$`],[r`$\ee^{ax+b}$ ($a\neq0$)`,r`$\dfrac1a\ee^{ax+b}$`]])},
 {k:1,t:r`a) Dériver $f(x)=(x^2+1)\ee^{-x}$.<br>b) Calculer $A=\dint_0^1x\ee^{x^2}\dd$.<br>c) Calculer $B=\dint_0^1x\ee^x\dd$.`,h:r`a) $f'(x)=2x\ee^{-x}-(x^2+1)\ee^{-x}=-(x-1)^2\ee^{-x}$.<br>b) $A=\dfrac12\big[\ee^{x^2}\big]_0^1=\dfrac{\ee-1}2$.<br>c) $u=x$ et $v'=\ee^x$ :<br>$B=\big[x\ee^x\big]_0^1-\dint_0^1\ee^x\dd=\ee-(\ee-1)=1$.`}]},
{id:'etu',fr:'Étudier une fonction avec exp',ar:'الأسية موجبة دائما، فلا تغيّر إشارة المشتقة: أخرجها عاملا وادرس الباقي فقط.',arf:'L\'exponentielle est toujours positive : elle ne change pas le signe de la dérivée. Mets-la en facteur et étudie seulement le reste.',b:[
 {t:'Méthode',h:r`Factoriser $f'(x)$ par l'exponentielle : le signe de $f'(x)$ est celui de l'autre facteur.<br>Pour une limite indéterminée, mettre en facteur le terme le plus fort.`},
 {k:1,t:r`Étudier $f(x)=x\ee^x$ sur $\RR$.`,h:r`$\limx{-\infty}f(x)=0$ : asymptote $y=0$. $\limx{+\infty}f(x)=+\infty$ et $\dfrac{f(x)}x=\ee^x\to+\infty$ : branche parabolique de direction $(Oy)$.<br>$f'(x)=(x+1)\ee^x$ a le signe de $x+1$.${TV('f',['-'+I,'-1','+'+I],['','-','0','+',''],[['0','h'],['-\\tfrac1\\ee','b'],PI])}`}]},
{id:'base',fr:'Exponentielle de base a',ar:'لحساب أس مجهول، نأخذ اللوغاريتم للطرفين. وانتبه: القسمة على لوغاريتم سالب تقلب ترتيب المتباينة.',arf:'Pour trouver un exposant inconnu, on prend le logarithme des deux membres. Attention : diviser par un logarithme négatif change le sens de l\'inégalité.',b:[
 {t:'Définition et propriétés',h:r`Pour $a>0$ et $x\in\RR$ :$$a^x=\ee^{x\ln a}\qquad(a^x)'=(\ln a)\,a^x$$Les règles des puissances restent vraies, et $\ln(a^x)=x\ln a$.<br>Croissante si $a>1$, décroissante si $0<a<1$.`},
 {k:1,t:r`a) Résoudre $3^x=10$.<br>b) Trouver le plus petit entier $n$ tel que $1,05^n\geq2$.`,h:r`a) $x\ln3=\ln10$, donc $x=\dfrac{\ln10}{\ln3}\approx2,10$.<br>b) $n\ln1,05\geq\ln2$ et $\ln1,05>0$, donc $n\geq\dfrac{\ln2}{\ln1,05}\approx14,2$ : $n=15$.`}]}],
qcm:[
{s:'def',q:r`$\ee^{3\ln2}$ est égal à :`,a:['$6$','$8$','$9$'],r:1,e:r`$3\ln2=\ln8$, donc $\ee^{\ln8}=8$.`},
{s:'alg',q:r`$\dfrac{\ee^{2x}\times\ee^3}{\ee^x}$ est égal à :`,a:[r`$\ee^{x+3}$`,r`$\ee^{3x+3}$`,r`$\ee^{6}$`],r:0,e:r`On ajoute et on retranche les exposants : $2x+3-x=x+3$.`},
{s:'alg',q:r`L'équation $\ee^x+2=0$ a :`,a:['une solution','deux solutions','aucune solution'],r:2,e:r`$\ee^x>0$, donc $\ee^x=-2$ est impossible.`},
{s:'alg',q:r`L'ensemble des solutions de $\ee^{-x}<1$ est :`,a:[r`$]-\infty\pv0[$`,r`$]0\pv+\infty[$`,r`$]-\infty\pv1[$`],r:1,e:r`$\ee^{-x}<\ee^0$ donne $-x<0$, donc $x>0$.`},
{s:'lim',q:r`$\limx{-\infty}(x+3)\ee^x$ est égale à :`,a:['$0$',r`$-\infty$`,'$3$'],r:0,e:r`$x\ee^x\to0$ et $3\ee^x\to0$.`},
{s:'lim',q:r`$\limx{+\infty}\dfrac{\ee^x+1}{\ee^x-2}$ est égale à :`,a:[r`$-\frac12$`,r`$+\infty$`,'$1$'],r:2,e:r`On divise par $\ee^x$ : $\frac{1+\ee^{-x}}{1-2\ee^{-x}}\to1$.`},
{s:'der',q:r`La dérivée de $f(x)=\ee^{x^2+1}$ est :`,a:[r`$\ee^{x^2+1}$`,r`$2x\ee^{x^2+1}$`,r`$(x^2+1)\ee^{x^2}$`],r:1,e:r`$(\ee^u)'=u'\ee^u$ avec $u'=2x$.`},
{s:'der',q:r`$\dint_0^{\ln3}\ee^{2x}\dd$ est égale à :`,a:['$4$','$8$','$9$'],r:0,e:r`$\frac12\big[\ee^{2x}\big]_0^{\ln3}=\frac12(9-1)=4$.`},
{s:'etu',q:r`$f(x)=(3-x)\ee^x$ a un maximum en :`,a:['$3$','$0$','$2$'],r:2,e:r`$f'(x)=(-1+3-x)\ee^x=(2-x)\ee^x$ change de signe en $2$.`},
{s:'base',q:r`$0,8^n\leq0,1$ équivaut à :`,a:[r`$n\leq\dfrac{\ln0,1}{\ln0,8}$`,r`$n\geq\dfrac{\ln0,1}{\ln0,8}$`,r`$n\geq\dfrac{\ln0,8}{\ln0,1}$`],r:1,e:r`$\ln0,8<0$ : le sens change quand on divise.`}],
type:[
{n:'Étude de (2 − x)eˣ',pts:'6 points',intro:r`Soit $f(x)=(2-x)\ee^x$ sur $\RR$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,q:[
 {t:r`Calculer les limites de $f$ en $-\infty$ et en $+\infty$, puis étudier les branches infinies.`,p:'1,25',i:r`$f(x)=2\ee^x-x\ee^x$.`,s:r`En $-\infty$ : $2\ee^x-x\ee^x\to0$ : asymptote $y=0$.<br>En $+\infty$ : $f(x)\to-\infty$ et $\dfrac{f(x)}x=\left(\dfrac2x-1\right)\ee^x\to-\infty$ : branche parabolique de direction $(Oy)$.`},
 {t:r`Calculer $f'(x)$ et dresser le tableau de variation.`,p:'1,25',i:r`Mettre $\ee^x$ en facteur.`,s:r`$f'(x)=-\ee^x+(2-x)\ee^x=(1-x)\ee^x$.${TV('f',['-'+I,'1','+'+I],['','+','0','-',''],[['0','b'],['\\ee','h'],['-'+I,'b']])}`},
 {t:r`Montrer que $\mathcal C$ a un point d'inflexion $A$, et donner l'équation de la tangente en $A$.`,p:'1',i:r`Étudier le signe de $f''(x)$.`,s:r`$f''(x)=-x\ee^x$ s'annule en $0$ en changeant de signe : $A(0\pv2)$. $f'(0)=1$, donc $y=x+2$.`},
 {t:r`Discuter, selon le réel $m$, le nombre de solutions de $f(x)=m$.`,p:'1',i:r`En $-\infty$, $f(x)$ tend vers $0$ en restant positif.`,s:r`$m>\ee$ : aucune. $m=\ee$ : une. $0<m<\ee$ : deux. $m\leq0$ : une.`},
 {t:r`Par une intégration par parties, calculer l'aire du domaine limité par $\mathcal C$, $(Ox)$, $x=0$ et $x=2$.`,p:'1,5',i:r`$u=2-x$ et $v'=\ee^x$.`,s:r`$f\geq0$ sur $[0\pv2]$.<br>$\mathcal A=\big[(2-x)\ee^x\big]_0^2+\dint_0^2\ee^x\dd=-2+\ee^2-1=\ee^2-3$ u.a.`}],
 tr:{x:[-5,3],y:[-3,4],f:[[x=>(2-x)*Math.exp(x),-5,3]],A:[{m:1,p:2}],P:[[0,2,'A'],[1,Math.E,''],[2,0,'']]}},
{n:'Fonction auxiliaire et asymptote',pts:'6 points',intro:r`Sur $\RR$, on pose $g(x)=\ee^x+x+1$ et $f(x)=\dfrac{x\ee^x}{\ee^x+1}$. On note $\mathcal C$ la courbe de $f$ et $D$ la droite $y=x$.`,q:[
 {t:'Étude de $g$.',q:[
  {t:r`Étudier les variations de $g$ et montrer que $g(x)=0$ a une unique solution $\alpha$.`,p:'0,75',i:r`$g'(x)=\ee^x+1$.`,s:r`$g'(x)>0$ : $g$ est continue et strictement croissante, de $-\infty$ à $+\infty$. Donc $\alpha$ existe et est unique.`},
  {t:r`Vérifier que $-1,28<\alpha<-1,27$ et donner le signe de $g(x)$.`,p:'0,75',i:r`Calculer $g(-1,28)$ et $g(-1,27)$.`,s:r`$g(-1,28)\approx-0,002<0$ et $g(-1,27)\approx0,011>0$. $g(x)<0$ si $x<\alpha$ et $g(x)>0$ si $x>\alpha$.`}]},
 {t:'Étude de $f$.',q:[
  {t:r`Montrer que $f'(x)=\dfrac{\ee^x\,g(x)}{(\ee^x+1)^2}$.`,p:'1',i:r`Dérivée d'un quotient.`,s:r`$f'(x)=\dfrac{(x+1)\ee^x(\ee^x+1)-x\ee^x\ee^x}{(\ee^x+1)^2}=\dfrac{\ee^x(\ee^x+x+1)}{(\ee^x+1)^2}$.`},
  {t:r`Calculer les limites de $f$ et dresser son tableau de variation.`,p:'1,25',i:r`En $+\infty$, diviser par $\ee^x$.`,s:r`En $-\infty$ : $\dfrac{x\ee^x}{\ee^x+1}\to\dfrac01=0$. En $+\infty$ : $\dfrac x{1+\ee^{-x}}\to+\infty$.${TV('f',['-'+I,'\\alpha','+'+I],['','-','0','+',''],[['0','h'],['f(\\alpha)','b'],PI])}`},
  {t:r`Montrer que $f(\alpha)=\alpha+1$ et en donner un encadrement.`,p:'0,75',i:r`$\ee^\alpha=-\alpha-1$.`,s:r`$\ee^\alpha+1=-\alpha$, donc $f(\alpha)=\dfrac{\alpha(-\alpha-1)}{-\alpha}=\alpha+1$. Ainsi $-0,28<f(\alpha)<-0,27$.`}]},
 {t:r`Montrer que $D$ est asymptote à $\mathcal C$ en $+\infty$ et étudier leur position relative.`,p:'1,5',i:r`Calculer $f(x)-x$.`,s:r`$f(x)-x=\dfrac{-x}{\ee^x+1}\to0$ en $+\infty$. $\mathcal C$ est au-dessus de $D$ si $x<0$, au-dessous si $x>0$. Elles se coupent en $O$.`}],
 tr:{x:[-5,4],y:[-2,4],f:[[x=>x*Math.exp(x)/(Math.exp(x)+1),-5,4]],A:[{m:1,p:0}],P:[[-1.278,-.278,'α'],[0,0,'']]}},
{n:'Exponentielle et réciproque',pts:'5 points',intro:r`Soit $f(x)=\dfrac{\ee^x-1}{\ee^x+1}$ sur $\RR$, et $\mathcal C$ sa courbe.`,q:[
 {t:r`Montrer que $f$ est impaire.`,p:'0,5',i:r`Multiplier en haut et en bas par $\ee^x$.`,s:r`$f(-x)=\dfrac{\ee^{-x}-1}{\ee^{-x}+1}=\dfrac{1-\ee^x}{1+\ee^x}=-f(x)$.`},
 {t:r`Calculer les limites et $f'(x)$. Dresser le tableau de variation.`,p:'1,5',i:r`En $+\infty$, diviser par $\ee^x$.`,s:r`$\limx{+\infty}f(x)=1$ et $\limx{-\infty}f(x)=-1$ : asymptotes $y=1$ et $y=-1$.<br>$f'(x)=\dfrac{2\ee^x}{(\ee^x+1)^2}>0$.${TV('f',['-'+I,'+'+I],['','+',''],[['-1','b'],['1','h']])}`},
 {t:r`Montrer que $f$ est une bijection de $\RR$ sur $]-1\pv1[$ et que $f^{-1}(x)=\ln\left(\dfrac{1+x}{1-x}\right)$.`,p:'1,25',i:r`Résoudre $f(y)=x$ d'inconnue $\ee^y$.`,s:r`$f$ est continue et strictement croissante : bijection de $\RR$ sur $]-1\pv1[$.<br>$\ee^y-1=x(\ee^y+1)\iff\ee^y=\dfrac{1+x}{1-x}>0$, donc $y=\ln\dfrac{1+x}{1-x}$.`},
 {t:r`Soit $\lambda>0$ et $A(\lambda)$ l'aire du domaine limité par $\mathcal C$, la droite $y=1$, $x=0$ et $x=\lambda$.`,q:[
  {t:r`Vérifier que $1-f(x)=\dfrac{2\ee^{-x}}{1+\ee^{-x}}$, puis calculer $A(\lambda)$.`,p:'1,25',i:r`Forme $\dfrac{u'}u$.`,s:r`$1-f(x)=\dfrac2{\ee^x+1}=\dfrac{2\ee^{-x}}{1+\ee^{-x}}$.<br>$A(\lambda)=\big[-2\ln(1+\ee^{-x})\big]_0^\lambda=2\ln2-2\ln(1+\ee^{-\lambda})$.`},
  {t:r`Calculer la limite de $A(\lambda)$ quand $\lambda\to+\infty$.`,p:'0,5',i:r`$\ee^{-\lambda}\to0$.`,s:r`$\ln(1+\ee^{-\lambda})\to0$, donc $A(\lambda)\to2\ln2$.`}]}],
 tr:{x:[-5,5],y:[-2,2],f:[[x=>Math.tanh(x/2),-5,5]],A:[{m:0,p:1},{m:0,p:-1}],P:[[0,0,'']]}},
{n:'Suite d\'intégrales avec exp',pts:'5 points',intro:r`Pour tout $n\in\mathbb N$, on pose $I_n=\dint_0^1x^n\ee^{-x}\dd$.`,q:[
 {t:r`Calculer $I_0$.`,p:'0,5',i:r`Une primitive de $\ee^{-x}$ est $-\ee^{-x}$.`,s:r`$I_0=\big[-\ee^{-x}\big]_0^1=1-\dfrac1\ee$.`},
 {t:r`Montrer que $I_{n+1}=(n+1)I_n-\dfrac1\ee$. En déduire $I_1$ et $I_2$.`,p:'1,75',i:r`$u=x^{n+1}$ et $v'=\ee^{-x}$.`,s:r`$I_{n+1}=\big[-x^{n+1}\ee^{-x}\big]_0^1+(n+1)I_n=-\dfrac1\ee+(n+1)I_n$.<br>$I_1=1-\dfrac2\ee$ et $I_2=2I_1-\dfrac1\ee=2-\dfrac5\ee$.`},
 {t:r`Montrer que $(I_n)$ est décroissante.`,p:'0,75',i:r`Sur $[0\pv1]$, $x^{n+1}\leq x^n$.`,s:r`$x^{n+1}\ee^{-x}\leq x^n\ee^{-x}$ sur $[0\pv1]$. On intègre : $I_{n+1}\leq I_n$.`},
 {t:r`Montrer que $\dfrac1{\ee(n+1)}\leq I_n\leq\dfrac1{n+1}$ et en déduire $\lim I_n$.`,p:'1,25',i:r`Sur $[0\pv1]$, $\dfrac1\ee\leq\ee^{-x}\leq1$.`,s:r`$\dfrac{x^n}\ee\leq x^n\ee^{-x}\leq x^n$. On intègre sur $[0\pv1]$. Gendarmes : $\lim I_n=0$.`},
 {t:r`Calculer $\limn nI_n$.`,p:'0,75',i:r`Utiliser la relation de la question 2.`,s:r`$(n+1)I_n=I_{n+1}+\dfrac1\ee\to\dfrac1\ee$, donc $nI_n=(n+1)I_n-I_n\to\dfrac1\ee$.`}]},
{n:'Résoudre e⁻ˣ = x avec une suite',pts:'5 points',intro:r`Soit $f(x)=\ee^{-x}$ et $J=\left[\dfrac12\pv\ln2\right]$.`,q:[
 {t:r`Montrer que l'équation $\ee^{-x}=x$ a une unique solution $\alpha$ dans $\RR$ et que $\alpha\in J$.`,p:'1,25',i:r`Étudier $h(x)=x-\ee^{-x}$.`,s:r`$h'(x)=1+\ee^{-x}>0$ et $h$ va de $-\infty$ à $+\infty$ : solution unique.<br>$h\left(\dfrac12\right)\approx-0,11<0$ et $h(\ln2)=\ln2-\dfrac12\approx0,19>0$.`},
 {t:r`Montrer que, si $x\in J$, alors $f(x)\in J$.`,p:'0,75',i:r`$f$ est décroissante.`,s:r`$f(\ln2)=\dfrac12$ et $f\left(\dfrac12\right)\approx0,607\leq\ln2\approx0,693$. Donc $\dfrac12\leq f(x)\leq\ln2$.`},
 {t:r`Montrer que $|f'(x)|\leq0,61$ sur $J$. En déduire $|f(x)-\alpha|\leq0,61\,|x-\alpha|$.`,p:'1',i:r`Inégalité des accroissements finis.`,s:r`$|f'(x)|=\ee^{-x}\leq\ee^{-\frac12}\leq0,61$. On applique l'inégalité entre $x$ et $\alpha=f(\alpha)$.`},
 {t:r`On pose $U_0=\dfrac12$ et $U_{n+1}=f(U_n)$. Montrer que $|U_n-\alpha|\leq0,2\times0,61^n$. Conclure.`,p:'1,25',i:r`Récurrence. $J$ a une longueur inférieure à $0,2$.`,s:r`$U_n\in J$ pour tout $n$ (question 2). $|U_0-\alpha|\leq\ln2-\dfrac12\leq0,2$. Si c'est vrai au rang $n$, alors $|U_{n+1}-\alpha|\leq0,61|U_n-\alpha|\leq0,2\times0,61^{n+1}$.<br>$0,61^n\to0$, donc $\lim U_n=\alpha$.`},
 {t:r`Trouver un entier $n$ pour lequel $U_n$ est une valeur approchée de $\alpha$ à $10^{-2}$ près.`,p:'0,75',i:r`Résoudre $0,61^n\leq0,05$.`,s:r`$n\geq\dfrac{\ln0,05}{\ln0,61}\approx6,06$ : $n=7$ convient. On trouve $\alpha\approx0,57$.`}],
 tr:{x:[-.6,2],y:[-.3,2],f:[[x=>Math.exp(-x),-.6,2]],A:[{m:1,p:0}],P:[[.567,.567,'α']]}}]});

chap('equadiff',6,'Équations différentielles','السابع',{'حلول المعادلة من الرتبة الأولى':'Solutions de l\'équation du premier ordre','حل المعادلة من الرتبة الثانية':'Solution de l\'équation du second ordre'},{
cours:[
{id:'def',fr:'Qu\'est-ce qu\'une équation différentielle ?',ar:'المجهول هنا ليس عددا بل دالة. للتحقق من حل: احسب مشتقاته وعوّضها في المعادلة.',arf:'Ici, l\'inconnue n\'est pas un nombre, c\'est une fonction. Pour vérifier une solution, calcule ses dérivées et remplace-les dans l\'équation.',b:[
 {t:'Définition',h:r`C'est une équation dont l'inconnue est une fonction $y$ et qui contient ses dérivées.<br><b>Premier ordre</b> : elle contient $y'$. <b>Second ordre</b> : elle contient $y''$.<br>La résoudre, c'est trouver <b>toutes</b> les fonctions qui la vérifient.`},
 {k:1,t:r`Vérifier que $f(x)=x\ee^{2x}$ est solution de $y'-2y=\ee^{2x}$.`,h:r`$f'(x)=\ee^{2x}+2x\ee^{2x}$, donc $f'(x)-2f(x)=\ee^{2x}$.`}]},
{id:'un',fr:'Premier ordre : $y\'+ay=0$',ar:'الحلول عائلة من الأسيات. العدد C يختار المنحنى، والشرط الابتدائي يحدد C. انتبه إلى الإشارة: الأس هو \u2066−a\u2069.',arf:'Les solutions forment une famille d\'exponentielles. Le nombre C choisit la courbe, et la condition initiale donne C. Attention au signe : l\'exposant contient −a.',anim:'famille',b:[
 {t:'Solutions',h:r`$$y(x)=C\ee^{-ax}\qquad(C\in\RR)$$Une seule solution vérifie $y(x_0)=y_0$ :$$y(x)=y_0\,\ee^{-a(x-x_0)}$$`},
 {k:1,t:r`Résoudre :<br>a) $y'+3y=0$ avec $y(0)=2$<br>b) $2y'-y=0$ avec $y(2)=1$`,h:r`a) $y=C\ee^{-3x}$ et $C=2$ : $y=2\ee^{-3x}$.<br>b) $y'-\dfrac12y=0$, donc $y=C\ee^{\frac x2}$. $C\ee=1$ donne $C=\ee^{-1}$ : $y=\ee^{\frac x2-1}$.`}]},
{id:'deux',fr:'Second ordre : $ay\'\'+by\'+cy=0$',ar:'نحوّل المعادلة إلى معادلة من الدرجة الثانية في r. إشارة Δ تحدد شكل الحل: حرّك b وانظر متى يختفي التذبذب.',arf:'On remplace l\'équation par une équation du second degré en r. Le signe de Δ donne la forme des solutions : déplace b et regarde quand les oscillations disparaissent.',anim:'amorti',b:[
 {t:'Équation caractéristique',h:r`On résout $ar^2+br+c=0$, avec $a\neq0$.`+tab([r`$\Delta$`,'Racines','Solutions'],[[r`$>0$`,r`$r_1$, $r_2$`,r`$A\ee^{r_1x}+B\ee^{r_2x}$`],['$=0$','$r_0$',r`$(Ax+B)\ee^{r_0x}$`],['$<0$',r`$\alpha\pm\ii\beta$`,r`$\ee^{\alpha x}(A\cos\beta x+B\sin\beta x)$`]])+r`$A$ et $B$ sont des réels quelconques. Les conditions $y(x_0)$ et $y'(x_0)$ les déterminent.`},
 {t:r`Cas usuels ($\omega\neq0$)`,h:r`$y''-\omega^2y=0$ : $y=A\ee^{\omega x}+B\ee^{-\omega x}$.<br>$y''+\omega^2y=0$ : $y=A\cos\omega x+B\sin\omega x$.`},
 {k:1,t:r`Résoudre :<br>a) $y''+y'-6y=0$<br>b) $y''+6y'+9y=0$<br>c) $y''-2y'+10y=0$<br>d) $y''-4y=0$, $y(0)=0$ et $y'(0)=4$`,h:r`a) $r=2$ ou $r=-3$ : $y=A\ee^{2x}+B\ee^{-3x}$.<br>b) $(r+3)^2=0$ : $y=(Ax+B)\ee^{-3x}$.<br>c) $\Delta=-36$, $r=1\pm3\ii$ : $y=\ee^x(A\cos3x+B\sin3x)$.<br>d) $y=A\ee^{2x}+B\ee^{-2x}$. $A+B=0$ et $2A-2B=4$ : $A=1$, $B=-1$, donc $y=\ee^{2x}-\ee^{-2x}$.`}]},
{id:'sm',fr:'Équation avec second membre',ar:'كل حل يساوي حلا خاصا زائد حلول المعادلة بدون طرف ثان. ولا تطبق الشروط الابتدائية إلا في الأخير.',arf:'Toute solution est la somme d\'une solution particulière et d\'une solution de l\'équation sans second membre. On applique les conditions initiales seulement à la fin.',b:[
 {t:'Méthode',h:r`$(E)$ est l'équation avec second membre et $(E_0)$ l'équation sans second membre.<br>1) Trouver une solution particulière $g$ de $(E)$ : l'énoncé donne sa forme.<br>2) Montrer : $f$ solution de $(E)$ $\iff$ $f-g$ solution de $(E_0)$.<br>3) Résoudre $(E_0)$.<br>4) Conclure : $f=g\,+$ solution de $(E_0)$. Puis utiliser les conditions initiales.`},
 {k:1,t:r`$(E)$ : $y'+y=x^2$. Trouver un polynôme $g$ solution de $(E)$, puis la solution $f$ telle que $f(0)=0$.`,h:r`$g(x)=ax^2+bx+c$ : $ax^2+(2a+b)x+(b+c)=x^2$, donc $a=1$, $b=-2$ et $c=2$.<br>$f(x)=C\ee^{-x}+x^2-2x+2$. $f(0)=C+2=0$ : $f(x)=-2\ee^{-x}+x^2-2x+2$.`}]},
{id:'mod',fr:'Modéliser un phénomène',ar:'عبارة «سرعة التغير متناسبة مع الكمية» تعني معادلة من الرتبة الأولى. مثل النشاط الإشعاعي وتبريد الأجسام.',arf:'« La vitesse de variation est proportionnelle à la quantité » se traduit par une équation du premier ordre. Exemples : la radioactivité, le refroidissement.',b:[
 {t:'Traduire le texte',h:tab(['Phénomène','Équation'],[['désintégration',r`$N'=-kN$`],['croissance',r`$P'=kP$`],[r`refroidissement dans un air à $T_a$`,r`$T'=-k(T-T_a)$`],['ressort sans frottement',r`$x''=-\omega^2x$`]])},
 {k:1,t:r`$N'(t)=-kN(t)$, $k>0$ et $N(0)=N_0$. Exprimer $N(t)$, puis la demi-vie $T$ (temps pour que $N$ soit divisé par $2$).`,h:r`$N(t)=N_0\,\ee^{-kt}$. $\ee^{-kT}=\dfrac12$ donne $T=\dfrac{\ln2}k$.`}]}],
qcm:[
{s:'def',q:r`Quelle fonction est solution de $y'=3y$ ?`,a:[r`$y=3\ee^x$`,r`$y=5\ee^{3x}$`,r`$y=\ee^{3x}+1$`],r:1,e:r`$y'=15\ee^{3x}=3y$. Pour $\ee^{3x}+1$, $3y=3\ee^{3x}+3\neq y'$.`},
{s:'un',q:r`Les solutions de $y'+4y=0$ sont :`,a:[r`$C\ee^{4x}$`,r`$\ee^{-4x}+C$`,r`$C\ee^{-4x}$`],r:2,e:r`$y=C\ee^{-ax}$ avec $a=4$.`},
{s:'un',q:r`La solution de $y'-y=0$ telle que $y(1)=2$ est :`,a:[r`$2\ee^x$`,r`$2\ee^{x-1}$`,r`$\ee^{2x-1}$`],r:1,e:r`$y=y_0\,\ee^{x-x_0}$ avec $x_0=1$ et $y_0=2$.`},
{s:'deux',q:r`L'équation caractéristique de $y''-5y'+4y=0$ a pour racines :`,a:['$1$ et $4$','$-1$ et $-4$','$2$ et $3$'],r:0,e:r`$r^2-5r+4=(r-1)(r-4)$.`},
{s:'deux',q:r`Les solutions de $y''+9y=0$ sont :`,a:[r`$A\ee^{3x}+B\ee^{-3x}$`,r`$A\cos9x+B\sin9x$`,r`$A\cos3x+B\sin3x$`],r:2,e:r`$\omega^2=9$, donc $\omega=3$.`},
{s:'deux',q:r`Les solutions de $y''-2y'+y=0$ sont :`,a:[r`$(Ax+B)\ee^x$`,r`$A\ee^x+B\ee^{-x}$`,r`$(A+B)\ee^x$`],r:0,e:r`$(r-1)^2=0$ : racine double $1$.`},
{s:'deux',q:r`$r=-1\pm2\ii$. Les solutions sont :`,a:[r`$\ee^{2x}(A\cos x+B\sin x)$`,r`$\ee^{-x}(A\cos2x+B\sin2x)$`,r`$A\ee^{-x}+B\ee^{2x}$`],r:1,e:r`$\alpha=-1$ va dans l'exponentielle et $\beta=2$ dans $\cos$ et $\sin$.`},
{s:'sm',q:r`Une solution particulière de $y'+2y=6$ est :`,a:['$y=6$','$y=3$',r`$y=\ee^{-2x}$`],r:1,e:r`Pour une constante, $y'=0$, donc $2y=6$.`},
{s:'sm',q:r`$g$ est une solution de $(E)$ : $y'-y=x$. Les solutions de $(E)$ sont :`,a:[r`$C\ee^x+g(x)$`,r`$C\,g(x)$`,r`$C\ee^{-x}+g(x)$`],r:0,e:r`Les solutions de $y'-y=0$ sont $C\ee^x$. On ajoute $g$.`},
{s:'mod',q:r`$N(t)=N_0\,\ee^{-0,1t}$, avec $t$ en jours. La demi-vie est environ :`,a:['$5$ jours','$7$ jours','$10$ jours'],r:1,e:r`$T=\frac{\ln2}{0,1}\approx6,9$.`}],
type:[
{n:'Premier ordre et étude de fonction',pts:'5 points',intro:r`On considère l'équation différentielle $(E)$ : $y'-y=2x\ee^x$.`,q:[
 {t:r`Résoudre l'équation $(E_0)$ : $y'-y=0$.`,p:'0,5',i:r`$a=-1$.`,s:r`$y=C\ee^x$, $C\in\RR$.`},
 {t:r`Vérifier que $g(x)=x^2\ee^x$ est solution de $(E)$.`,p:'0,5',i:r`Calculer $g'(x)-g(x)$.`,s:r`$g'(x)=(2x+x^2)\ee^x$, donc $g'(x)-g(x)=2x\ee^x$.`},
 {t:r`Montrer que $f$ est solution de $(E)$ si et seulement si $f-g$ est solution de $(E_0)$. En déduire les solutions de $(E)$.`,p:'1',i:r`Retrancher $g'-g=2x\ee^x$.`,s:r`$f'-f=2x\ee^x\iff f'-f=g'-g\iff(f-g)'-(f-g)=0$.<br>Donc $f(x)=(x^2+C)\ee^x$.`},
 {t:r`Déterminer la solution $f$ telle que $f(0)=-3$, puis dresser son tableau de variation.`,p:'1,75',i:r`$f'(x)=(x^2+2x-3)\ee^x$.`,s:r`$C=-3$ : $f(x)=(x^2-3)\ee^x$.<br>$f'(x)=(x^2+2x-3)\ee^x=(x+3)(x-1)\ee^x$. $\limx{-\infty}f(x)=0$ et $\limx{+\infty}f(x)=+\infty$.${TV('f',['-'+I,'-3','1','+'+I],['','+','0','-','0','+',''],[['0','b'],['6\\ee^{-3}','h'],['-2\\ee','b'],PI])}`},
 {t:r`Déterminer $a$, $b$ et $c$ pour que $F(x)=(ax^2+bx+c)\ee^x$ soit une primitive de $f$. Calculer $\dint_0^1f(x)\dd$.`,p:'1,25',i:r`Identifier $F'$ et $f$.`,s:r`$F'(x)=(ax^2+(2a+b)x+b+c)\ee^x$ : $a=1$, $b=-2$ et $c=-1$.<br>$F(1)-F(0)=-2\ee+1$, donc l'intégrale vaut $1-2\ee$.`}]},
{n:'Second ordre avec second membre',pts:'6 points',intro:r`On considère $(E)$ : $y''+2y'+y=x+3$.`,q:[
 {t:r`Trouver $a$ et $b$ pour que $g(x)=ax+b$ soit solution de $(E)$.`,p:'0,75',i:r`$g''=0$ et $g'=a$.`,s:r`$2a+ax+b=x+3$ : $a=1$ et $b=1$. $g(x)=x+1$.`},
 {t:r`Résoudre $(E_0)$ : $y''+2y'+y=0$, puis donner les solutions de $(E)$.`,p:'1,25',i:r`Racine double.`,s:r`$(r+1)^2=0$ : $y=(Ax+B)\ee^{-x}$. Solutions de $(E)$ : $(Ax+B)\ee^{-x}+x+1$.`},
 {t:r`Déterminer la solution $f$ de $(E)$ telle que $f(0)=1$ et $f'(0)=2$.`,p:'1',i:r`$f'(x)=(A-B-Ax)\ee^{-x}+1$.`,s:r`$f(0)=B+1=1$ : $B=0$. $f'(0)=A+1=2$ : $A=1$. Donc $f(x)=x\ee^{-x}+x+1$.`},
 {t:r`Étudier les variations de $f'$ et en déduire que $f$ est strictement croissante sur $\RR$.`,p:'1,5',i:r`$f''(x)=(x-2)\ee^{-x}$.`,s:r`$f'(x)=(1-x)\ee^{-x}+1$ et $f''(x)=(x-2)\ee^{-x}$. $f'$ décroît puis croît, avec un minimum $f'(2)=1-\ee^{-2}>0$. Donc $f'(x)>0$ pour tout $x$.`},
 {t:r`Montrer que la droite $D$ : $y=x+1$ est asymptote à la courbe de $f$ en $+\infty$. Calculer l'aire entre la courbe et $D$ pour $0\leq x\leq1$.`,p:'1,5',i:r`Intégration par parties.`,s:r`$f(x)-(x+1)=x\ee^{-x}\to0$ en $+\infty$.<br>$\mathcal A=\dint_0^1x\ee^{-x}\dd=\big[-x\ee^{-x}\big]_0^1+\dint_0^1\ee^{-x}\dd=1-\dfrac2\ee$ u.a.`}],
 tr:{x:[-1.5,5],y:[-4,7],f:[[x=>x*Math.exp(-x)+x+1,-1.5,5]],A:[{m:1,p:1}],P:[[0,1,'']]}},
{n:'Le thé qui refroidit',pts:'5 points',intro:r`Un verre de thé est à $80\,$°C à l'instant $t=0$. La pièce est à $20\,$°C. On note $T(t)$ la température du thé après $t$ minutes. On admet que $T'(t)=-k\,(T(t)-20)$, où $k>0$.`,q:[
 {t:r`On pose $y(t)=T(t)-20$. Montrer que $y'+ky=0$.`,p:'0,75',i:r`$20$ est une constante.`,s:r`$y'(t)=T'(t)=-k(T(t)-20)=-ky(t)$.`},
 {t:r`En déduire $T(t)$ en fonction de $k$ et $t$.`,p:'1',i:r`$y(0)=60$.`,s:r`$y(t)=60\,\ee^{-kt}$, donc $T(t)=20+60\,\ee^{-kt}$.`},
 {t:r`Après $5$ minutes, le thé est à $50\,$°C. Calculer $k$.`,p:'1',i:r`$T(5)=50$.`,s:r`$60\,\ee^{-5k}=30$, donc $\ee^{-5k}=\dfrac12$ et $k=\dfrac{\ln2}5\approx0,139$.`},
 {t:r`Calculer la température après $10$ minutes.`,p:'0,75',i:r`$\ee^{-10k}=(\ee^{-5k})^2$.`,s:r`$T(10)=20+60\times\dfrac14=35\,$°C.`},
 {t:r`Après combien de temps le thé est-il à $25\,$°C ? Calculer $\lim\limits_{t\to+\infty}T(t)$ et interpréter.`,p:'1,5',i:r`Résoudre $60\,\ee^{-kt}=5$.`,s:r`$\ee^{-kt}=\dfrac1{12}$, donc $t=\dfrac{\ln12}k=\dfrac{5\ln12}{\ln2}\approx17,9$ : environ <b>18 minutes</b>.<br>$T(t)\to20$ : le thé finit à la température de la pièce.`}]},
{n:'Datation au carbone 14',pts:'4 points',intro:r`Le nombre $N(t)$ de noyaux de carbone 14 dans un échantillon vérifie $N'(t)=-kN(t)$, où $t$ est en années et $k>0$. La demi-vie du carbone 14 est $5\,730$ ans.`,q:[
 {t:r`Exprimer $N(t)$ en fonction de $N_0=N(0)$, $k$ et $t$.`,p:'0,75',i:r`Équation $y'+ky=0$.`,s:r`$N(t)=N_0\,\ee^{-kt}$.`},
 {t:r`Calculer $k$.`,p:'1',i:r`$N(5\,730)=\dfrac{N_0}2$.`,s:r`$k=\dfrac{\ln2}{5\,730}\approx1,21\times10^{-4}$.`},
 {t:r`Un morceau de bois ancien contient encore $30\,\%$ de son carbone 14. Estimer son âge.`,p:'1,25',i:r`$\ee^{-kt}=0,3$.`,s:r`$t=-\dfrac{\ln0,3}k=5\,730\times\dfrac{-\ln0,3}{\ln2}\approx9\,950$ ans.`},
 {t:r`Quel pourcentage reste-t-il après $20\,000$ ans ?`,p:'1',i:r`$\ee^{-kt}=\left(\dfrac12\right)^{\frac t{5730}}$.`,s:r`$\left(\dfrac12\right)^{\frac{20\,000}{5\,730}}\approx0,089$ : environ $8,9\,\%$.`}]},
{n:'Oscillations d\'un ressort',pts:'5 points',intro:r`Un objet est attaché à un ressort. Sa position $x(t)$, en cm, vérifie $(E)$ : $x''+4x=0$, avec $x(0)=3$ et $x'(0)=6\sqrt3$.`,q:[
 {t:r`Résoudre $(E)$, puis déterminer $x(t)$.`,p:'1,25',i:r`$\omega=2$.`,s:r`$x(t)=A\cos2t+B\sin2t$. $A=3$ et $2B=6\sqrt3$, donc $x(t)=3\cos2t+3\sqrt3\sin2t$.`},
 {t:r`Montrer que $x(t)=6\cos\left(2t-\dfrac\pi3\right)$. Donner l'amplitude et la période.`,p:'1,25',i:r`$\cos\dfrac\pi3=\dfrac12$ et $\sin\dfrac\pi3=\dfrac{\sqrt3}2$.`,s:r`$6\left(\cos2t\cos\dfrac\pi3+\sin2t\sin\dfrac\pi3\right)=3\cos2t+3\sqrt3\sin2t$. Amplitude $6$ cm, période $\dfrac{2\pi}2=\pi$ s.`},
 {t:r`À quel instant l'objet passe-t-il pour la première fois par la position $0$ ?`,p:'1',i:r`$2t-\dfrac\pi3=\dfrac\pi2$.`,s:r`$2t=\dfrac{5\pi}6$, donc $t=\dfrac{5\pi}{12}\approx1,31$ s.`},
 {t:r`Avec des frottements, la position $y$ vérifie $y''+2y'+5y=0$, $y(0)=0$ et $y'(0)=4$. Déterminer $y(t)$ et sa limite en $+\infty$.`,p:'1,5',i:r`$r=-1\pm2\ii$. Encadrer $\sin2t$.`,s:r`$y(t)=\ee^{-t}(A\cos2t+B\sin2t)$. $A=0$ et $2B=4$ : $y(t)=2\ee^{-t}\sin2t$.<br>$|y(t)|\leq2\ee^{-t}\to0$ : l'objet finit par s'arrêter.`}]}]});

chap('proba',7,'Probabilités et échantillonnage','الثامن',{'شجرة الاحتمالات':'Arbre de probabilités','قانون ثنائي الحد على شكل أعمدة':'Loi binomiale en barres'},{
cours:[
{id:'den',fr:'Dénombrement',ar:'قبل العد نسأل سؤالين: هل الترتيب مهم؟ وهل يمكن التكرار؟ الجوابان يحددان القانون المناسب.',arf:'Avant de compter, deux questions : l\'ordre compte-t-il ? Peut-on répéter ? Les réponses donnent la bonne formule.',b:[
 {t:'Formules',h:r`$n!=1\times2\times\dots\times n$ et $0!=1$. Pour $0\leq p\leq n$ :$$A_n^p=\frac{n!}{(n-p)!}\qquad C_n^p=\frac{n!}{p!\,(n-p)!}$$`},
 {t:'Choisir le bon outil',h:tab(['Tirage de $p$ parmi $n$','Nombre'],[['successif avec remise<br>(ordre, répétition)','$n^p$'],['successif sans remise<br>(ordre, pas de répétition)','$A_n^p$'],['simultané<br>(pas d\'ordre)','$C_n^p$']])},
 {t:'Propriétés',h:r`$C_n^0=C_n^n=1$ ; $C_n^1=n$ ; $C_n^{n-p}=C_n^p$.<br>$C_n^p=C_{n-1}^{p-1}+C_{n-1}^p$ pour $1\leq p\leq n-1$.$$(a+b)^n=\sum_{p=0}^nC_n^p\,a^{n-p}b^p$$`},
 {k:1,t:r`Une classe a $10$ délégués possibles.<br>a) On choisit un groupe de $3$. Combien de choix ?<br>b) On choisit un président, un secrétaire et un trésorier. Combien de choix ?<br>c) Combien y a-t-il de codes de $4$ chiffres ?`,h:r`a) L'ordre ne compte pas : $C_{10}^3=120$.<br>b) L'ordre compte : $A_{10}^3=10\times9\times8=720$.<br>c) Répétition possible : $10^4=10\,000$.`}]},
{id:'pro',fr:'Probabilités',ar:'عند تساوي الاحتمالات: عدد الحالات المناسبة على عدد كل الحالات. وعبارة «على الأقل واحد» نحسبها غالبا بالحادثة العكسية.',arf:'En équiprobabilité : nombre de cas favorables divisé par le nombre de cas possibles. Pour « au moins un », on passe souvent par l\'événement contraire.',b:[
 {t:'Propriétés',h:r`$0\leq P(A)\leq1$ et $P(\overline A)=1-P(A)$.<br>$P(A\cup B)=P(A)+P(B)-P(A\cap B)$.<br>Équiprobabilité : $P(A)=\dfrac{\text{card}\,A}{\text{card}\,\Omega}$.`},
 {k:1,t:r`Une urne contient $4$ boules rouges, $3$ bleues et $2$ vertes. On en tire $3$ simultanément. Calculer la probabilité d'avoir :<br>a) trois boules de la même couleur ;<br>b) une boule de chaque couleur ;<br>c) au moins une verte.`,h:r`$\text{card}\,\Omega=C_9^3=84$.<br>a) $\dfrac{C_4^3+C_3^3}{84}=\dfrac5{84}$.<br>b) $\dfrac{4\times3\times2}{84}=\dfrac27$.<br>c) $1-\dfrac{C_7^3}{84}=1-\dfrac{35}{84}=\dfrac7{12}$.`}]},
{id:'con',fr:'Probabilité conditionnelle',ar:'الشجرة تحل أغلب المسائل: نضرب على طول الغصن ونجمع بين الأغصان. غيّر الاحتمالات وراقب النتيجة.',arf:'L\'arbre résout la plupart des problèmes : on multiplie le long des branches, on ajoute entre les branches. Change les probabilités et observe.',anim:'arbre',b:[
 {t:'Formules',h:r`Si $P(A)\neq0$ :$$P_A(B)=\frac{P(A\cap B)}{P(A)}$$$$P(A\cap B)=P(A)\times P_A(B)$$<b>Probabilités totales</b> :$$P(B)=P(A)\,P_A(B)+P(\overline A)\,P_{\overline A}(B)$$`},
 {t:'Indépendance',h:r`$A$ et $B$ sont indépendants si et seulement si $P(A\cap B)=P(A)\times P(B)$.`},
 {k:1,t:r`Un magasin achète $70\,\%$ de ses lampes chez A et le reste chez B. $3\,\%$ des lampes de A et $8\,\%$ de celles de B sont défectueuses. On prend une lampe au hasard.<br>a) Calculer la probabilité qu'elle soit défectueuse.<br>b) Elle est défectueuse. Quelle est la probabilité qu'elle vienne de A ?`,h:r`a) $P(D)=0,7\times0,03+0,3\times0,08=0,021+0,024=0,045$.<br>b) $P_D(A)=\dfrac{0,021}{0,045}=\dfrac7{15}\approx0,47$.`}]},
{id:'va',fr:'Variables aléatoires',ar:'المتغير العشوائي يعطي عددا لكل نتيجة. والأمل الرياضي هو المتوسط الذي نقترب منه إذا كررنا التجربة كثيرا.',arf:'Une variable aléatoire associe un nombre à chaque résultat. L\'espérance est la moyenne dont on s\'approche quand on répète l\'expérience un grand nombre de fois.',b:[
 {t:'Loi et paramètres',h:r`La <b>loi</b> de $X$ donne $p_i=P(X=x_i)$ pour chaque valeur, avec $\sum p_i=1$.$$E(X)=\sum x_ip_i$$$$V(X)=E(X^2)-[E(X)]^2$$$$\sigma(X)=\sqrt{V(X)}$$Fonction de répartition : $F(x)=P(X\leq x)$.`},
 {k:1,t:r`Une urne contient $3$ boules rouges et $2$ vertes. On en tire $2$ simultanément. $X$ est le nombre de rouges. Donner la loi de $X$, puis $E(X)$, $V(X)$ et $\sigma(X)$.`,h:r`$C_5^2=10$ tirages.`+tab(['$x_i$','$0$','$1$','$2$'],[['$p_i$',r`$\dfrac1{10}$`,r`$\dfrac6{10}$`,r`$\dfrac3{10}$`]])+r`$E(X)=0,6+0,6=1,2$.<br>$E(X^2)=0,6+1,2=1,8$, donc $V(X)=1,8-1,44=0,36$ et $\sigma(X)=0,6$.`}]},
{id:'bin',fr:'Loi binomiale',ar:'نكرر التجربة نفسها n مرة بشكل مستقل، وفي كل مرة نجاح أو فشل، ثم نعد النجاحات. اكتب هذه الشروط قبل استعمال القانون.',arf:'On répète n fois la même expérience, de façon indépendante, avec succès ou échec, puis on compte les succès. Écris ces conditions avant d\'utiliser la formule.',anim:'binom',b:[
 {t:r`$X$ suit $\mathcal B(n\pv p)$`,h:r`$n$ épreuves identiques et indépendantes, $p$ est la probabilité du succès. Pour $0\leq k\leq n$ :$$P(X=k)=C_n^k\,p^k(1-p)^{n-k}$$$$E(X)=np\qquad V(X)=np(1-p)$$Cas utile : $P(X\geq1)=1-(1-p)^n$.`},
 {k:1,t:r`Un QCM a $5$ questions, avec $4$ réponses proposées dont une seule est juste. Un élève répond au hasard. $X$ est le nombre de bonnes réponses. Calculer $P(X=2)$, $P(X\geq1)$ et $E(X)$.`,h:r`$5$ épreuves identiques et indépendantes : $X$ suit $\mathcal B\left(5\pv\dfrac14\right)$.<br>$P(X=2)=10\times\left(\dfrac14\right)^2\left(\dfrac34\right)^3=\dfrac{135}{512}\approx0,26$.<br>$P(X\geq1)=1-\left(\dfrac34\right)^5\approx0,76$.<br>$E(X)=1,25$.`}]},
{id:'den2',fr:'Lois à densité',ar:'عندما يأخذ X كل قيم مجال، مثل زمن الانتظار، فالاحتمال مساحة تحت منحنى الكثافة، واحتمال قيمة واحدة بالضبط يساوي 0.',arf:'Quand X peut prendre toutes les valeurs d\'un intervalle, comme un temps d\'attente, une probabilité est une aire sous la courbe de densité. La probabilité d\'une valeur exacte est 0.',b:[
 {t:'Densité',h:r`$f$ est continue et positive sur $I$, et son intégrale sur $I$ vaut $1$ :$$P(a\leq X\leq b)=\int_a^bf(x)\dd$$$$E(X)=\int_Ix\,f(x)\dd$$`},
 {t:r`Loi uniforme sur $[a\pv b]$`,h:r`$f(x)=\dfrac1{b-a}$ et $P(c\leq X\leq d)=\dfrac{d-c}{b-a}$.<br>$E(X)=\dfrac{a+b}2$ et $V(X)=\dfrac{(b-a)^2}{12}$.`},
 {t:r`Loi exponentielle ($\lambda>0$)`,h:r`$f(x)=\lambda\ee^{-\lambda x}$ sur $[0\pv+\infty[$.$$P(X\leq t)=1-\ee^{-\lambda t}\qquad P(X>t)=\ee^{-\lambda t}$$$E(X)=\dfrac1\lambda$ et $V(X)=\dfrac1{\lambda^2}$.<br><b>Sans mémoire</b> :$$P_{(X\geq t)}(X\geq t+h)=P(X\geq h)$$`},
 {k:1,t:r`a) Trouver $k$ pour que $f(x)=kx(2-x)$ soit une densité sur $[0\pv2]$. Calculer $E(X)$.<br>b) La durée de vie $T$ d'un appareil, en années, suit la loi exponentielle de paramètre $0,1$. Calculer $P(T>5)$ et $E(T)$.`,h:r`a) $k\left[x^2-\dfrac{x^3}3\right]_0^2=\dfrac43k=1$, donc $k=\dfrac34$ (et $f\geq0$).<br>$E(X)=\dfrac34\dint_0^2(2x^2-x^3)\dd=\dfrac34\left(\dfrac{16}3-4\right)=1$.<br>b) $P(T>5)=\ee^{-0,5}\approx0,61$ et $E(T)=10$ ans.`}]},
{id:'ech',fr:'Échantillonnage et estimation',ar:'إذا كانت النسبة p معروفة أو مفترضة: مجال التذبذب، لاختبار فرضية. وإذا كانت مجهولة: مجال الثقة، لتقديرها.',arf:'Si la proportion p est connue ou supposée : intervalle de fluctuation, pour tester une hypothèse. Si elle est inconnue : intervalle de confiance, pour l\'estimer.',b:[
 {t:r`Intervalle de fluctuation à $95\,\%$`,h:r`$$I=[p-d\pv p+d]$$$$d=1{,}96\frac{\sqrt{p(1-p)}}{\sqrt n}$$Conditions : $n\geq30$, $np\geq5$ et $n(1-p)\geq5$.<br>Si la fréquence observée $f\in I$, on accepte l'hypothèse. Sinon, on la rejette avec un risque de $5\,\%$.`},
 {t:r`Intervalle de confiance à $95\,\%$`,h:r`$$I_c=\left[f-\frac1{\sqrt n}\pv f+\frac1{\sqrt n}\right]$$Conditions : $n\geq30$, $nf\geq5$ et $n(1-f)\geq5$.`},
 {k:1,t:r`a) Une usine affirme que $8\,\%$ de ses pièces ont un défaut. Sur $300$ pièces, $36$ ont un défaut. Que conclure ?<br>b) Sur $400$ clients, $232$ sont satisfaits. Estimer la proportion de clients satisfaits.`,h:r`a) $n=300$, $np=24$, $n(1-p)=276$ : conditions vérifiées. $1,96\sqrt{\dfrac{0,08\times0,92}{300}}\approx0,031$, donc $I\approx[0,049\pv0,111]$. $f=0,12\notin I$ : on rejette l'affirmation, avec un risque de $5\,\%$.<br>b) $f=0,58$ et $\dfrac1{\sqrt{400}}=0,05$ : au niveau de confiance $95\,\%$, la proportion est entre $53\,\%$ et $63\,\%$.`}]}],
qcm:[
{s:'den',q:r`On tire simultanément $2$ boules parmi $7$. Le nombre de tirages est :`,a:['$14$','$42$','$21$'],r:2,e:r`$C_7^2=\frac{7\times6}2=21$.`},
{s:'pro',q:r`$P(A)=0,5$, $P(B)=0,4$ et $P(A\cap B)=0,2$. Alors $P(A\cup B)$ est égal à :`,a:['$0,9$','$0,7$','$0,2$'],r:1,e:r`$0,5+0,4-0,2=0,7$.`},
{s:'pro',q:r`On lance un dé équilibré $3$ fois. La probabilité d'avoir au moins un $6$ est :`,a:[r`$\frac12$`,r`$1-\left(\frac56\right)^3$`,r`$\left(\frac16\right)^3$`],r:1,e:r`Le contraire est « aucun 6 », de probabilité $\left(\frac56\right)^3$.`},
{s:'con',q:r`$P(A)=0,4$ et $P_A(B)=0,5$. Alors $P(A\cap B)$ est égal à :`,a:['$0,2$','$0,9$','$0,8$'],r:0,e:r`$P(A\cap B)=P(A)\times P_A(B)=0,2$.`},
{s:'con',q:r`$A$ et $B$ sont indépendants, $P(A)=0,3$ et $P(B)=0,6$. Alors $P_A(B)$ est égal à :`,a:['$0,18$','$0,5$','$0,6$'],r:2,e:r`L'indépendance signifie que $P_A(B)=P(B)$.`},
{s:'va',q:r`$X$ prend les valeurs $-1$, $0$ et $4$ avec les probabilités $0,5$, $0,3$ et $0,2$. $E(X)$ est égal à :`,a:['$1$','$0,3$','$1,3$'],r:1,e:r`$-0,5+0+0,8=0,3$.`},
{s:'bin',q:r`$X$ suit $\mathcal B(4\pv0,5)$. $P(X=2)$ est égal à :`,a:[r`$\frac38$`,r`$\frac14$`,r`$\frac12$`],r:0,e:r`$C_4^2\times\frac1{16}=\frac6{16}=\frac38$.`},
{s:'den2',q:r`$X$ suit la loi uniforme sur $[2\pv10]$. $P(X\leq4)$ est égal à :`,a:['$0,4$','$0,25$','$0,2$'],r:1,e:r`$\frac{4-2}{10-2}=\frac14$.`},
{s:'den2',q:r`$X$ suit la loi exponentielle de paramètre $\lambda$ et $E(X)=4$. Alors $P(X>4)$ est égal à :`,a:[r`$\ee^{-1}$`,r`$1-\ee^{-1}$`,r`$\ee^{-4}$`],r:0,e:r`$\lambda=\frac14$, donc $P(X>4)=\ee^{-\frac14\times4}=\ee^{-1}$.`},
{s:'ech',q:r`Sur $100$ personnes, $60$ répondent oui. L'intervalle de confiance à $95\,\%$ est :`,a:[r`$[0,55\pv0,65]$`,r`$[0,5\pv0,7]$`,r`$[0,59\pv0,61]$`],r:1,e:r`$\frac1{\sqrt{100}}=0,1$.`}],
type:[
{n:'Tirages dans une urne',pts:'5 points',intro:r`Une urne contient $10$ boules : $5$ rouges, $3$ vertes et $2$ bleues. Elles sont indiscernables au toucher.`,q:[
 {t:r`On tire simultanément $3$ boules. Calculer la probabilité des événements suivants.`,q:[
  {t:r`$A$ : « les trois boules sont de la même couleur ».`,p:'0,75',i:r`Trois rouges ou trois vertes.`,s:r`$\text{card}\,\Omega=C_{10}^3=120$. $P(A)=\dfrac{C_5^3+C_3^3}{120}=\dfrac{11}{120}$.`},
  {t:r`$B$ : « il y a une boule de chaque couleur ».`,p:'0,5',i:r`$5\times3\times2$.`,s:r`$P(B)=\dfrac{30}{120}=\dfrac14$.`},
  {t:r`$C$ : « il y a au moins une boule bleue ».`,p:'0,75',i:r`Événement contraire.`,s:r`$P(C)=1-\dfrac{C_8^3}{120}=1-\dfrac{56}{120}=\dfrac8{15}$.`}]},
 {t:r`Soit $X$ le nombre de boules bleues tirées. Donner la loi de $X$, puis calculer $E(X)$ et $V(X)$.`,p:'1,75',i:r`$X$ prend les valeurs $0$, $1$ et $2$.`,s:r`$P(X=0)=\dfrac{56}{120}=\dfrac7{15}$ ; $P(X=1)=\dfrac{2\times C_8^2}{120}=\dfrac7{15}$ ; $P(X=2)=\dfrac{1\times8}{120}=\dfrac1{15}$.<br>$E(X)=\dfrac{7+2}{15}=\dfrac35$. $E(X^2)=\dfrac{7+4}{15}=\dfrac{11}{15}$, donc $V(X)=\dfrac{11}{15}-\dfrac9{25}=\dfrac{28}{75}$.`},
 {t:r`On tire maintenant $3$ boules successivement <b>avec remise</b>. Calculer la probabilité d'obtenir exactement deux rouges.`,p:'1,25',i:r`Loi binomiale avec $p=\dfrac12$.`,s:r`Trois épreuves identiques et indépendantes : $C_3^2\left(\dfrac12\right)^2\times\dfrac12=\dfrac38$.`}]},
{n:'Trois machines et loi binomiale',pts:'5 points',intro:r`Dans une usine, trois machines $M_1$, $M_2$ et $M_3$ fabriquent respectivement $50\,\%$, $30\,\%$ et $20\,\%$ des pièces. La proportion de pièces défectueuses est $2\,\%$ pour $M_1$, $3\,\%$ pour $M_2$ et $6\,\%$ pour $M_3$. On prend une pièce au hasard et on note $D$ : « la pièce est défectueuse ».`,q:[
 {t:r`Montrer que $P(D)=0,031$.`,p:'1',i:r`Faire un arbre à trois branches.`,s:r`$P(D)=0,5\times0,02+0,3\times0,03+0,2\times0,06=0,01+0,009+0,012=0,031$.`},
 {t:r`La pièce est défectueuse. Quelle est la probabilité qu'elle vienne de $M_3$ ?`,p:'0,75',i:r`$P_D(M_3)=\dfrac{P(M_3\cap D)}{P(D)}$.`,s:r`$\dfrac{0,012}{0,031}=\dfrac{12}{31}\approx0,39$.`},
 {t:r`On prélève $10$ pièces de façon indépendante. $X$ est le nombre de pièces défectueuses.`,q:[
  {t:r`Donner la loi de $X$ et son espérance.`,p:'1',i:r`Vérifier les conditions de la loi binomiale.`,s:r`Dix épreuves identiques et indépendantes : $X$ suit $\mathcal B(10\pv0,031)$ et $E(X)=0,31$.`},
  {t:r`Calculer la probabilité d'avoir au moins une pièce défectueuse.`,p:'0,75',i:r`$1-P(X=0)$.`,s:r`$1-0,969^{10}\approx0,27$.`}]},
 {t:r`Combien de pièces faut-il prélever au minimum pour que la probabilité d'en avoir au moins une défectueuse dépasse $0,95$ ?`,p:'1,5',i:r`Résoudre $0,969^n<0,05$ avec $\ln$.`,s:r`$n\ln0,969<\ln0,05$ et $\ln0,969<0$, donc $n>\dfrac{\ln0,05}{\ln0,969}\approx95,1$ : il faut <b>96 pièces</b>.`}]},
{n:'Probabilités et suite',pts:'5 points',intro:r`On étudie le temps qu'il fait dans une ville. S'il fait beau un jour, il fait beau le lendemain avec la probabilité $0,8$. S'il ne fait pas beau, il fait beau le lendemain avec la probabilité $0,4$. Le premier jour, il fait beau. On note $p_n$ la probabilité qu'il fasse beau le $n$<sup>e</sup> jour ($p_1=1$).`,q:[
 {t:r`Calculer $p_2$ et $p_3$.`,p:'1',i:r`Faire un arbre.`,s:r`$p_2=0,8$ et $p_3=0,8\times0,8+0,2\times0,4=0,72$.`},
 {t:r`Montrer que $p_{n+1}=0,4\,p_n+0,4$.`,p:'1',i:r`Probabilités totales.`,s:r`$p_{n+1}=0,8\,p_n+0,4(1-p_n)=0,4\,p_n+0,4$.`},
 {t:r`On pose $u_n=p_n-\dfrac23$. Montrer que $(u_n)$ est géométrique et exprimer $p_n$.`,p:'1,5',i:r`$0,4-\dfrac23=-0,4\times\dfrac23$.`,s:r`$u_{n+1}=0,4\,p_n+0,4-\dfrac23=0,4\left(p_n-\dfrac23\right)=0,4\,u_n$ et $u_1=\dfrac13$.<br>$p_n=\dfrac23+\dfrac13\times0,4^{n-1}$.`},
 {t:r`Calculer $\lim p_n$ et interpréter.`,p:'0,75',i:r`$-1<0,4<1$.`,s:r`$\lim p_n=\dfrac23$ : à long terme, il fait beau environ deux jours sur trois.`},
 {t:r`À partir de quel jour a-t-on $p_n-\dfrac23<10^{-3}$ ?`,p:'0,75',i:r`$0,4^{n-1}<0,003$.`,s:r`$n-1>\dfrac{\ln0,003}{\ln0,4}\approx6,34$, donc $n-1\geq7$ : à partir du <b>8<sup>e</sup> jour</b>.`}]},
{n:'Durée de vie d\'un composant',pts:'5 points',intro:r`La durée de vie $X$ d'un composant électronique, en heures, suit la loi exponentielle de paramètre $\lambda$. On sait que $P(X>1\,000)=0,8$.`,q:[
 {t:r`Calculer $\lambda$.`,p:'1',i:r`$P(X>t)=\ee^{-\lambda t}$.`,s:r`$\ee^{-1000\lambda}=0,8$, donc $\lambda=-\dfrac{\ln0,8}{1\,000}\approx2,23\times10^{-4}$.`},
 {t:r`Calculer la durée de vie moyenne du composant.`,p:'0,5',i:r`$E(X)=\dfrac1\lambda$.`,s:r`$E(X)=\dfrac{1\,000}{-\ln0,8}\approx4\,481$ heures.`},
 {t:r`Calculer $P(X\leq500)$.`,p:'1',i:r`$\ee^{-500\lambda}=\sqrt{\ee^{-1000\lambda}}$.`,s:r`$1-\ee^{-500\lambda}=1-\sqrt{0,8}\approx0,106$.`},
 {t:r`Le composant fonctionne encore après $2\,000$ heures. Quelle est la probabilité qu'il dépasse $3\,000$ heures ?`,p:'1',i:r`Loi sans mémoire.`,s:r`$P_{(X\geq2000)}(X\geq3\,000)=P(X\geq1\,000)=0,8$.`},
 {t:r`Un appareil contient deux composants de ce type, indépendants. Il s'arrête dès que l'un des deux tombe en panne. Quelle est la probabilité qu'il fonctionne plus de $1\,000$ heures ? Quelle est la loi de sa durée de vie $Y$ ?`,p:'1,5',i:r`Les deux composants doivent fonctionner.`,s:r`$0,8\times0,8=0,64$.<br>$P(Y>t)=\ee^{-\lambda t}\times\ee^{-\lambda t}=\ee^{-2\lambda t}$ : $Y$ suit la loi exponentielle de paramètre $2\lambda$.`}]},
{n:'Attendre le bus',pts:'5 points',intro:r`Le temps d'attente $X$ d'un élève à l'arrêt de bus, en minutes, suit la loi uniforme sur $[0\pv15]$.`,q:[
 {t:r`Calculer $P(X\leq5)$ et le temps d'attente moyen.`,p:'1',i:r`$P(c\leq X\leq d)=\dfrac{d-c}{15}$.`,s:r`$P(X\leq5)=\dfrac13$ et $E(X)=7,5$ minutes.`},
 {t:r`L'élève attend déjà depuis $5$ minutes. Quelle est la probabilité que le bus arrive dans les $5$ minutes suivantes ?`,p:'1',i:r`Calculer $P_{(X\geq5)}(X\leq10)$.`,s:r`$\dfrac{P(5\leq X\leq10)}{P(X\geq5)}=\dfrac{1/3}{2/3}=\dfrac12$.`},
 {t:r`L'élève prend le bus $6$ jours de suite, de façon indépendante. $Y$ est le nombre de jours où il attend plus de $10$ minutes.`,q:[
  {t:r`Donner la loi de $Y$ et $E(Y)$.`,p:'1',i:r`$P(X>10)=\dfrac13$.`,s:r`$Y$ suit $\mathcal B\left(6\pv\dfrac13\right)$ et $E(Y)=2$.`},
  {t:r`Calculer $P(Y=2)$ et $P(Y\geq1)$.`,p:'1',i:r`$C_6^2=15$.`,s:r`$P(Y=2)=15\left(\dfrac13\right)^2\left(\dfrac23\right)^4=\dfrac{80}{243}\approx0,33$.<br>$P(Y\geq1)=1-\left(\dfrac23\right)^6=\dfrac{665}{729}\approx0,91$.`}]},
 {t:r`Retrouver $V(X)$ à l'aide d'une intégrale.`,p:'1',i:r`$V(X)=E(X^2)-[E(X)]^2$.`,s:r`$E(X^2)=\dfrac1{15}\dint_0^{15}x^2\dd=75$, donc $V(X)=75-56,25=18,75=\dfrac{15^2}{12}$.`}]},
{n:'Accepter ou rejeter une affirmation',pts:'4 points',intro:r`Une société de livraison affirme que $90\,\%$ de ses colis arrivent à temps. Pour vérifier, on choisit $200$ colis au hasard : $170$ sont arrivés à temps.`,q:[
 {t:r`Vérifier les conditions, puis déterminer l'intervalle de fluctuation au seuil de $95\,\%$.`,p:'1,25',i:r`$p=0,9$ et $n=200$.`,s:r`$n=200\geq30$, $np=180\geq5$ et $n(1-p)=20\geq5$.<br>$1,96\sqrt{\dfrac{0,9\times0,1}{200}}\approx0,0416$, donc $I\approx[0,858\pv0,942]$.`},
 {t:r`Peut-on accepter l'affirmation de la société ?`,p:'0,75',i:r`Comparer $f$ à l'intervalle.`,s:r`$f=\dfrac{170}{200}=0,85\notin I$ : on rejette l'affirmation, avec un risque d'erreur de $5\,\%$.`},
 {t:r`Un autre contrôle porte sur $100$ colis : $85$ sont arrivés à temps. La conclusion est-elle la même ?`,p:'1',i:r`Refaire le calcul avec $n=100$.`,s:r`$1,96\sqrt{\dfrac{0,09}{100}}=0,0588$, donc $I\approx[0,841\pv0,959]$. $f=0,85\in I$ : on accepte l'affirmation. Avec un échantillon plus petit, l'intervalle est plus large.`},
 {t:r`On ne connaît pas la vraie proportion $p$. À partir des $200$ colis, l'estimer par un intervalle de confiance à $95\,\%$. Quelle taille d'échantillon donne un intervalle de longueur $0,04$ au plus ?`,p:'1',i:r`La longueur est $\dfrac2{\sqrt n}$.`,s:r`$\dfrac1{\sqrt{200}}\approx0,071$ : $I_c\approx[0,779\pv0,921]$.<br>$\dfrac2{\sqrt n}\leq0,04\iff\sqrt n\geq50\iff n\geq2\,500$.`}]}]});
}
