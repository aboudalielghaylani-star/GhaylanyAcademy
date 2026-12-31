// Outils interactifs des chapitres du collège
window.OUTILS=(()=>{
const {$,$$,tx}=GH, n2=v=>String(Math.round(v*100)/100).replace('-','−').replace('.',','), sep=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u202f');
const cel=l=>l.map(k=>`<div><span>${k[0]}</span><b>${k[1]}</b></div>`).join('');

function euclide(el){
  el.innerHTML=`<div class="nb"><label>a<input type="number" inputmode="numeric" min="1" max="99999" value="252"></label><label>b<input type="number" inputmode="numeric" min="1" max="99999" value="90"></label></div><ol class="li fr" aria-live="polite"></ol><div class="say" aria-live="polite"></div><div class="pre"><button type="button" data-p>الخطوة التالية</button><button type="button" data-z>من البداية</button></div>`;
  let L=[],k=0;const [A,B]=$$('input',el);
  const calc=()=>{L=[];k=0;let a=+A.value,b=+B.value;if(!(Number.isInteger(a)&&Number.isInteger(b)&&a>0&&b>0&&a<1e5&&b<1e5))return draw();if(b>a)[a,b]=[b,a];while(b){L.push([a,b,Math.floor(a/b),a%b]);[a,b]=[b,a%b]}draw()};
  const draw=()=>{
    $('.li',el).innerHTML=L.slice(0,k).map(([a,b,q,r],i)=>`<li>${sep(a)} = ${sep(b)} × ${sep(q)} + <b class="${i===L.length-2?'or':''}">${sep(r)}</b></li>`).join('')||(L.length?`<li>PGCD(${sep(L[0][0])} ; ${sep(L[0][1])}) = ?</li>`:'');
    const fin=L.length&&k===L.length;$('.say',el).textContent=!L.length?'اكتب عددين طبيعيين غير معدومين.':fin?`الباقي 0، إذن القاسم المشترك الأكبر هو ${sep(L.at(-1)[1])}.`:'اقسم العدد الكبير على الصغير، ثم الصغير على الباقي.';
    $('[data-p]',el).disabled=!L.length||fin};
  el.addEventListener('input',calc);el.addEventListener('click',e=>{if(e.target.closest('[data-p]'))k++;else if(e.target.closest('[data-z]'))k=0;else return;draw()});calc();
}

function binaire(el){
  const P=[64,32,16,8,4,2,1];let b=[0,0,1,1,0,1,0];
  el.innerHTML=`<div class="bits fr">${P.map((p,i)=>`<button type="button" data-b="${i}"><small>${p}</small><b></b></button>`).join('')}</div><div class="res fr" aria-live="polite"></div><div class="pre"><button type="button" data-z>صفّر الخانات</button></div>`;
  const draw=()=>{$$('[data-b]',el).forEach((x,i)=>{$('b',x).textContent=b[i];x.setAttribute('aria-pressed',!!b[i]);x.setAttribute('aria-label',`${P[i]} : ${b[i]}`)});const t=P.filter((_,i)=>b[i]),s=t.reduce((x,y)=>x+y,0);$('.res',el).innerHTML=`<span>${t.length>1?t.join(' + ')+' = ':''}</span><b>${s}</b><span>(${b.join('').replace(/^0+(?=.)/,'')})₂ = (${s})₁₀</span>`};
  el.addEventListener('click',e=>{const x=e.target.closest('[data-b]');if(x)b[+x.dataset.b]^=1;else if(e.target.closest('[data-z]'))b=b.map(()=>0);else return;draw()});draw();
}

function ensembles(el){
  const S=['N','Z','D','Q','R'],M=['\\mathbb N','\\mathbb Z','\\mathbb D','\\mathbb Q','\\RR'];
  const X=[['\\sqrt{25}',0,'\\sqrt{25}=5'],['-\\frac82',1,'-\\frac82=-4'],['0{,}75',2,'0{,}75=\\frac{75}{100}'],['\\frac13',3,'\\frac13=0{,}333\\dots'],['\\sqrt3',4,'\\sqrt3=1{,}7320\\dots'],['\\frac{12}4',0,'\\frac{12}4=3'],['\\frac14',2,'\\frac14=0{,}25'],['-\\sqrt{16}',1,'-\\sqrt{16}=-4'],['\\pi',4,'\\pi=3{,}1415\\dots'],['-\\frac37',3,'-\\frac37=-0{,}428571\\dots'],['10^{-2}',2,'10^{-2}=0{,}01'],['(-3)^2',0,'(-3)^2=9']];
  let i=0,c=null;
  el.innerHTML=`<div class="qn"></div><div class="boi">${S.map((_,k)=>`<button type="button" data-k="${k}">${tx(`$${M[k]}$`)}</button>`).join('')}</div><div class="exp fr"></div><div class="say" aria-live="polite"></div><div class="pre"><button type="button" data-p>عدد آخر</button></div>`;
  const draw=()=>{const [t,r,h]=X[i];$('.qn',el).innerHTML=tx(`$${t}$`);$('.exp',el).innerHTML=c===null?'':tx(`$${h}$`);
    $$('[data-k]',el).forEach((b,k)=>{b.disabled=c!==null;b.className=c===null?'':k===r?'ok':k===c?'ko':''});
    $('.say',el).textContent=c===null?'ما هي أصغر مجموعة تحتوي هذا العدد؟':c===r?'صحيح، هذه أصغر مجموعة تحتويه.':c>r?'هو داخلها فعلًا، لكن توجد مجموعة أصغر.':'لا، هذا العدد ليس في هذه المجموعة.'};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)c=+b.dataset.k;else if(e.target.closest('[data-p]')){i=(i+1)%X.length;c=null}else return;draw()});draw();
}

function racine(el){
  let n=72;
  el.innerHTML=`<div class="qn"></div><div class="exp fr"></div><div class="say" aria-live="polite"></div><label class="u0"><span>اختر العدد</span><input type="range" min="2" max="300" step="1"></label><div class="pre fr">${[72,98,128,175,200,300].map(k=>`<button type="button" data-n="${k}">√${k}</button>`).join('')}</div>`;
  const draw=()=>{let k=1;for(let j=2;j*j<=n;j++)if(n%(j*j)===0)k=j;const c=n/k/k;
    $('.qn',el).innerHTML=tx(k===1?`$\\sqrt{${n}}$`:`$\\sqrt{${n}}=${c===1?k:`${k}\\sqrt{${c}}`}$`);
    $('.exp',el).innerHTML=tx(k===1?`$\\sqrt{${n}}\\approx${Math.sqrt(n).toFixed(2).replace('.','{,}')}$`:c===1?`$${n}=${k}^2$`:`$${n}=${k*k}\\times${c}=${k}^2\\times${c}$`);
    $('.say',el).textContent=k===1?'لا يوجد مربع كامل نخرجه: الجذر مبسط.':c===1?'هذا العدد مربع كامل.':'أكبر مربع كامل داخل العدد يخرج من الجذر.';$('input',el).value=n};
  el.addEventListener('input',e=>{n=+e.target.value;draw()});el.addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(b){n=+b.dataset.n;draw()}});draw();
}

// Droite graduée : segments [a, b, crochet gauche, crochet droit, hauteur, couleur]
const W=432,axe=(m,X,seg,extra='')=>{let s=`<path d="M8 74H424M416 69l8 5l-8 5" stroke="#9cc5ce" stroke-width="1.8" fill="none"/>`;for(let k=-m;k<=m;k++)s+=`<path d="M${X(k)} 70v8" stroke="#9cc5ce"/>${k%2&&m>8?'':`<text x="${X(k)}" y="96" fill="#cfe4e9" font-size="13" text-anchor="middle">${n2(k)}</text>`}`;
  return s+seg.map(([a,b,g,d,y,c])=>`<path d="M${a===-1/0?8:X(a)} ${y}H${b===1/0?424:X(b)}" stroke="${c}" stroke-width="5"/>${[[a,g],[b,d]].map(([v,t])=>isFinite(v)?`<path d="M${X(v)+(t==='['?6:-6)} ${y-11}H${X(v)}V${y+11}h${t==='['?6:-6}" stroke="${c}" stroke-width="3.5" fill="none"/>`:'').join('')}`).join('')+extra};

function distance(el,_,zero){
  let c=zero?0:2,r=3,m=1;const X=v=>216+v*17;
  el.innerHTML=`<svg viewBox="0 0 ${W} 108" role="img" aria-label="الحلول على المستقيم المدرج"></svg><div class="res fr" aria-live="polite"></div><div class="say"></div>${zero?'':'<label class="u0"><span>المركز</span><input data-c type="range" min="-5" max="5" step="1"></label>'}<label class="u0"><span>المسافة</span><input data-r type="range" min="1" max="6" step="1"></label><div class="pre fr">${['=','≤','≥'].map((s,k)=>`<button type="button" data-m="${k}">${s}</button>`).join('')}</div>`;
  const draw=()=>{const a=c-r,b=c+r,o='#f28c28',g=m===1?[[a,b,'[',']',74,o]]:m===2?[[-1/0,a,'',']',74,o],[b,1/0,'[','',74,o]]:[];
    $('svg',el).innerHTML=axe(11,X,g,`${m?'':[a,b].map(v=>`<circle cx="${X(v)}" cy="74" r="7" fill="${o}"/>`).join('')}<circle cx="${X(c)}" cy="74" r="5" fill="#fff"/><path d="M${X(c)} 46H${X(b)}M${X(c)} 41v10M${X(b)} 41v10" stroke="#7fd4e6" stroke-width="2"/><text x="${(X(c)+X(b))/2}" y="36" fill="#7fd4e6" font-size="16" text-anchor="middle">${r}</text>`);
    const f=c===0?'|x|':`|x ${c<0?'+':'−'} ${Math.abs(c)}|`,s=['=','≤','≥'][m];
    $('.res',el).innerHTML=`<span>${f} ${s} ${r}</span><b>${m===0?`S = {${n2(a)} ; ${n2(b)}}`:m===1?`S = [${n2(a)} ; ${n2(b)}]`:`S = ]−∞ ; ${n2(a)}] ∪ [${n2(b)} ; +∞[`}</b>`;
    $('.say',el).textContent=m===0?'نقطتان بالضبط على هذه المسافة من النقطة البيضاء.':m===1?'كل النقط القريبة: المسافة لا تتجاوز القيمة المختارة.':'كل النقط البعيدة، من الجهتين.';
    $$('input',el).forEach(i=>i.value='c'in i.dataset?c:r);$$('[data-m]',el).forEach((q,k)=>q.setAttribute('aria-pressed',k===m))};
  el.addEventListener('input',e=>{if('c'in e.target.dataset)c=+e.target.value;else r=+e.target.value;draw()});el.addEventListener('click',e=>{const q=e.target.closest('[data-m]');if(q){m=+q.dataset.m;draw()}});draw();
}

function intervalles(el){
  let c=-1,m=0;const X=v=>216+v*17;
  el.innerHTML=`<svg viewBox="0 0 ${W} 108" role="img" aria-label="المجالان على المستقيم المدرج"></svg><div class="res fr" aria-live="polite"></div><label class="u0"><span>حرّك J</span><input type="range" min="-11" max="5" step="1"></label><div class="pre"><button type="button" data-m="0">I ∩ J</button><button type="button" data-m="1">I ∪ J</button></div>`;
  const draw=()=>{const a=-4,b=3,d=c+6,col='#ffd166';let g=[],t;
    if(m===0){const l=Math.max(a,c),h=Math.min(b,d),f=c<a;if(l<h){g=[[l,h,f?'[':']',']',74,col]];t=`${f?'[':']'}${n2(l)} ; ${n2(h)}]`}else t=l===h&&f?`{${n2(l)}}`:'∅'}
    else if(c<=b&&d>=a){const f=c<a,l=Math.min(a,c),h=Math.max(b,d);g=[[l,h,f?']':'[',']',74,col]];t=`${f?']':'['}${n2(l)} ; ${n2(h)}]`}else{g=[[a,b,'[',']',74,col],[c,d,']',']',74,col]];t=c<a?`]${n2(c)} ; ${n2(d)}] ∪ [−4 ; 3]`:`[−4 ; 3] ∪ ]${n2(c)} ; ${n2(d)}]`}
    $('svg',el).innerHTML=axe(11,X,[[a,b,'[',']',18,'#7fd4e6'],[c,d,']',']',44,'#f28c28'],...g]);
    $('.res',el).innerHTML=`<span><i style="color:#7fd4e6">I = [−4 ; 3]</i> &nbsp; <i style="color:#ffb066">J = ]${n2(c)} ; ${n2(d)}]</i></span><b style="color:${col}">I ${m?'∪':'∩'} J = ${t}</b>`;
    $('input',el).value=c;$$('[data-m]',el).forEach((q,k)=>q.setAttribute('aria-pressed',k===m))};
  el.addEventListener('input',e=>{c=+e.target.value;draw()});el.addEventListener('click',e=>{const q=e.target.closest('[data-m]');if(q){m=+q.dataset.m;draw()}});draw();
}
// Aires dans (a + b)²
function carre(el){
  let a=5,b=2;
  el.innerHTML=`<svg viewBox="0 0 ${W} 250" role="img" aria-label="مساحات المربع"></svg><div class="res fr" aria-live="polite"></div><label class="u0"><span>a</span><input data-a type="range" min="1" max="9" step="1"></label><label class="u0"><span>b</span><input data-b type="range" min="1" max="9" step="1"></label><div class="say"></div>`;
  const draw=()=>{const u=196/(a+b),x=118,y=34,A=a*u,B=b*u,f=Math.min(20,Math.max(12,Math.min(A,B)*.55)),R=(X,Y,L,H,c,t)=>`<rect x="${X}" y="${Y}" width="${L}" height="${H}" fill="${c}" stroke="#0a3341" stroke-width="2"/><text x="${X+L/2}" y="${Y+H/2+f*.35}" font-size="${f}" font-weight="700" text-anchor="middle" fill="#0a3341">${t}</text>`;
    $('svg',el).innerHTML=R(x,y,A,A,'#7fd4e6','a²')+R(x+A,y,B,A,'#f28c28','ab')+R(x,y+A,A,B,'#f28c28','ab')+R(x+A,y+A,B,B,'#ffd166','b²')+`<g fill="#fff" font-size="17" text-anchor="middle"><text x="${x+A/2}" y="24">a = ${a}</text><text x="${x+A+B/2}" y="24">${b/(a+b)>.2?'b = '+b:'b'}</text><text x="${x-14}" y="${y+A/2+6}">a</text><text x="${x-14}" y="${y+A+B/2+6}">b</text></g>`;
    $('.res',el).innerHTML=`<span>(${a} + ${b})² = ${a*a} + 2 × ${a*b} + ${b*b}</span><b>(a + b)² = ${(a+b)**2}</b><span>a² + b² = ${a*a+b*b}</span>`;
    $('.say',el).textContent=`الفرق بينهما ${2*a*b}: هو مساحة المستطيلين البرتقاليين.`;$('[data-a]',el).value=a;$('[data-b]',el).value=b};
  el.addEventListener('input',e=>{'a'in e.target.dataset?a=+e.target.value:b=+e.target.value;draw()});draw();
}

// Double distributivité : (px + q)(rx + s)
function grille(el){
  const v=[2,3,1,-5];
  const mo=(c,l)=>c===0?'0':l?(c===1?'':c===-1?'−':n2(c))+l:n2(c),pl=(c,l)=>c===0?'':(c<0?' − ':' + ')+(Math.abs(c)===1&&l?'':Math.abs(c))+l,bi=(p,q)=>`(${mo(p,'x')}${pl(q,'')})`;
  el.innerHTML=`<div class="qn"></div><table class="gr fr"></table><div class="res fr" aria-live="polite"></div><div class="pas fr">${['p','q','r','s'].map((_,i)=>`<div><button type="button" data-d="${i}" aria-label="−">−</button><b></b><button type="button" data-u="${i}" aria-label="+">+</button></div>`).join('')}</div>`;
  const draw=()=>{const [p,q,r,s]=v,x2=p*r,x1=p*s+q*r,c=q*s;
    $('.qn',el).innerHTML=`<span class="fr">${bi(p,q)}${bi(r,s)}</span>`;
    $('.gr',el).innerHTML=`<tr><th>×</th><th>${mo(r,'x')}</th><th>${n2(s)}</th></tr><tr><th>${mo(p,'x')}</th><td class="c1">${mo(x2,'x²')}</td><td class="c2">${mo(p*s,'x')}</td></tr><tr><th>${n2(q)}</th><td class="c2">${mo(q*r,'x')}</td><td class="c3">${n2(c)}</td></tr>`;
    $('.res',el).innerHTML=`<span>${mo(x2,'x²')}${pl(p*s,'x')}${pl(q*r,'x')}${pl(c,'')}</span><b>= ${mo(x2,'x²')}${pl(x1,'x')}${pl(c,'')}</b>`;
    $$('.pas b',el).forEach((b,i)=>b.textContent=i%2?n2(v[i]):mo(v[i],'x'))};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-d],[data-u]');if(!b)return;const u='u'in b.dataset,i=+(u?b.dataset.u:b.dataset.d);let k=v[i]+(u?1:-1);if(k===0)k=u?1:-1;v[i]=Math.max(-9,Math.min(9,k));draw()});draw();
}
return{carre,grille,euclide,binaire,ensembles,racine,distance,distance0:el=>distance(el,0,1),intervalles};
})();
