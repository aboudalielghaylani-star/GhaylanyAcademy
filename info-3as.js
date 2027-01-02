// Informatique 3AS : chapitres et outils interactifs
(()=>{
const {$,$$}=GH,fr=()=>document.documentElement.lang==='fr',m=(a,f)=>fr()?f:a,esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const RG=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن'];
(window.CHAPS??=[]).push(...['Créer une présentation avec PowerPoint','Illustrer et projeter une présentation',"Le bon usage d'Internet",'Algorithmes et variables','Les conditions','Les boucles','Les réseaux informatiques','Le courrier électronique'].map((t,i)=>({id:'inf'+(i+1),cl:'Informatique 3AS',cahier:'i3as',rang:i,f:'i3as',n:i+1,fr:t,ar:`المعلوماتية 3AS، الفصل ${RG[i]}`,arf:`Informatique 3AS, chapitre ${i+1}`,simple:1})));

document.head.insertAdjacentHTML('beforeend',`<style>
pre.al,.al{direction:ltr;text-align:left;font:500 15px/1.75 ui-monospace,Menlo,Consolas,"DejaVu Sans Mono",monospace;background:var(--soft);border-inline-start:4px solid var(--or);border-radius:10px;padding:10px 14px;margin:10px 0;overflow-x:auto;white-space:pre;tab-size:2}.c.ex pre.al,.h .in pre.al{background:var(--bg)}
.al b{color:var(--ort);font-weight:700}.al i{font-style:normal;color:var(--ok)}
.plan .ta{display:block;width:calc(100% - 36px);margin:14px 18px 8px;min-height:250px;direction:ltr;text-align:left;font:500 16px/1.7 ui-monospace,Menlo,Consolas,monospace;background:#062731;color:#fff;border:1.5px solid #4b7f8d;border-radius:12px;padding:12px;resize:vertical;white-space:pre;overflow:auto}
.plan .lg{list-style:none;margin:14px 18px 8px;padding:8px 0;direction:ltr;text-align:left;font:500 14px/1.85 ui-monospace,Menlo,Consolas,monospace;background:#062731;border-radius:12px;overflow-x:auto}.plan .lg li{display:flex;gap:10px;padding-inline:10px;white-space:pre;min-width:max-content}.plan .lg li::before{content:attr(data-l);width:1.6em;text-align:right;color:#7fa9b4;flex:none}.plan .lg .ic{background:#f28c28;color:#1d1204}.plan .lg .ic::before{color:#1d1204}.plan .lg .er{background:#8c2f2a;min-height:0}
.plan .mem{display:flex;flex-wrap:wrap;gap:8px;padding:4px 18px;direction:ltr}.plan .mem div{min-width:64px;border:1.5px solid #4b7f8d;border-radius:10px;text-align:center;overflow:hidden}.plan .mem span{display:block;background:#17566a;padding:1px 10px;font-size:14px}.plan .mem b{display:block;padding:3px 10px;font-size:18px}.plan .mem .nv{border-color:#f28c28}
.plan .ec{margin:10px 18px;background:#fff;color:#0a3341;border-radius:10px;padding:8px 14px;direction:ltr;text-align:left;font:500 16px/1.7 ui-monospace,Menlo,Consolas,monospace;min-height:44px;max-height:190px;overflow-y:auto}.plan .ec small{color:#4d6a72;font-family:inherit}
.plan .pre{flex-wrap:wrap}.plan .pre .go{background:#f28c28;color:#1d1204;border-color:#f28c28;font-weight:700}.plan .pre [aria-pressed=true]{background:#17566a;border-color:#7fd4e6}.plan button:disabled{opacity:.45;cursor:default}
.plan .li1{display:flex;gap:8px;padding:6px 18px;align-items:center}.plan .li1 input{flex:1;min-width:0;min-height:46px;border-radius:10px;border:0;padding:4px 12px;font:inherit;direction:ltr;background:#fff;color:#0a3341}.plan .li1 button{min-height:46px;border:0;border-radius:10px;background:#f28c28;color:#1d1204;font-weight:700;padding:4px 16px}
.plan .en{padding:14px 18px 2px;font-weight:500;line-height:1.7}.plan .en small{display:block;color:#a9ccd4;font-size:15px}
.plan .ch{list-style:none;margin:8px 18px 12px;padding:0;display:grid;gap:6px}.plan .ch li{display:flex;gap:10px;align-items:baseline;line-height:1.6}.plan .ch li::before{content:"✗";color:#ff9d8a;font-weight:700}.plan .ch .ok::before{content:"✓";color:#7fe0c4}
.plan .vo{list-style:none;margin:14px 18px 8px;padding:0;display:grid;gap:8px;direction:ltr}.plan .vo button{width:100%;display:flex;gap:12px;align-items:center;min-height:50px;text-align:left;border-radius:10px;border:2px solid #4b7f8d;background:#fff;color:#0a3341;font-weight:700;padding:6px 14px}.plan .vo [aria-pressed=true]{border-color:#f28c28;box-shadow:0 0 0 2px #f28c28}.plan .vo span{color:#4d6a72;min-width:1.2em}
.plan .ms{list-style:none;margin:14px 18px 8px;padding:0;background:#fff;border-radius:12px;overflow:hidden;direction:ltr}.plan .ms button{display:block;width:100%;border:0;border-bottom:1px solid #d5e3e6;background:none;color:#0a3341;text-align:left;padding:10px 14px;min-height:46px;line-height:1.5}.plan .ms .vu{background:#ffe2c2}.plan .ms .non{background:#e6f4ee}
.plan .cu{display:flex;align-items:center;gap:12px;padding:4px 18px}.plan .cu span{min-width:7.5em}.plan .cu input{flex:1;min-width:0;height:44px;accent-color:#f28c28;direction:ltr}.plan .cu b{min-width:2.4em;text-align:center;direction:ltr}
.plan .vu1{display:block;margin:14px auto 6px;max-width:400px;width:calc(100% - 36px);border-radius:10px;height:auto}
</style>`);

/* ---------- Mini interpréteur ---------- */
class Err extends Error{constructor(l,a,f){super(a);this.l=l;this.a=a;this.f=f}}
const sans=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const nb=v=>typeof v==='number'?String(Math.round(v*1e6)/1e6).replace('.',',').replace('-','−'):v===true?'vrai':v===false?'faux':String(v);
function jetons(s,l){
  const T=[];let i=0;
  while(i<s.length){const r=s.slice(i);let x;
    if(x=r.match(/^\s+/)){i+=x[0].length;continue}
    if(x=r.match(/^"([^"]*)"|^«\s?([^»]*?)\s?»|^“([^”]*)”/)){T.push({k:'t',v:x[1]??x[2]??x[3]});i+=x[0].length;continue}
    if(/^["«“]/.test(r))throw new Err(l,'علامة تنصيص ناقصة.','Il manque un guillemet.');
    if(x=r.match(/^\d+(?:[.,]\d+)?/)){T.push({k:'n',v:+x[0].replace(',','.')});i+=x[0].length;continue}
    if(x=r.match(/^(<=|>=|<>|!=|[+\-−–×*\/÷()=≠<>≤≥,])/)){T.push({k:'o',v:({'−':'-','–':'-','×':'*','÷':'/','<=':'≤','>=':'≥','<>':'≠','!=':'≠'})[x[0]]||x[0]});i+=x[0].length;continue}
    if(x=r.match(/^[\p{L}_][\p{L}\d_]*/u)){const w=sans(x[0]);T.push(['mod','div','et','ou','non'].includes(w)?{k:'o',v:w}:w==='vrai'||w==='faux'?{k:'b',v:w==='vrai'}:{k:'v',v:x[0]});i+=x[0].length;continue}
    throw new Err(l,`رمز غير مفهوم: ${r[0]}`,`Symbole inconnu : ${r[0]}`)}
  return T}
function expr(s,l){
  const T=jetons(s,l);let p=0;const o=(...v)=>T[p]?.k==='o'&&v.includes(T[p].v)?T[p++].v:null,
  niv=[['ou'],['et'],['=','≠','<','>','≤','≥'],['+','-'],['*','/','mod','div']];
  const bin=k=>{if(k===niv.length)return un();let a=bin(k+1),x;while(x=o(...niv[k])){const b=bin(k+1);a={x,a,b}}return a};
  const un=()=>{if(o('-'))return{x:'neg',a:un()};if(o('non'))return{x:'non',a:un()};
    if(o('(')){const a=bin(0);if(!o(')'))throw new Err(l,'قوس غير مغلق.','Il manque une parenthèse fermante.');return a}
    const t=T[p++];if(!t||t.k==='o')throw new Err(l,'العبارة ناقصة.','Expression incomplète.');return t};
  const L=[bin(0)];while(o(','))L.push(bin(0));
  if(p<T.length)throw new Err(l,'لم أفهم نهاية السطر.','Je ne comprends pas la fin de la ligne.');return L}
function ev(n,M,l){
  if(n.k==='v'){if(!(n.v in M))throw new Err(l,`المتغير ${n.v} ليس له قيمة بعد.`,`La variable ${n.v} n'a pas encore de valeur.`);return M[n.v]}
  if(n.k)return n.v;const a=ev(n.a,M,l);if(n.x==='neg')return-a;if(n.x==='non')return!a;const b=ev(n.b,M,l),x=n.x;
  if(x==='et')return a&&b;if(x==='ou')return a||b;if(x==='=')return a===b;if(x==='≠')return a!==b;
  if(typeof a!==typeof b||typeof a!=='number'&&!'<>≤≥'.includes(x))throw new Err(l,'لا يمكن حساب نص مع عدد.','On ne calcule pas avec un texte.');
  if('<>≤≥'.includes(x))return x==='<'?a<b:x==='>'?a>b:x==='≤'?a<=b:a>=b;
  if(x==='+')return a+b;if(x==='-')return a-b;if(x==='*')return a*b;if(b===0)throw new Err(l,'القسمة على صفر غير ممكنة.','Division par zéro.');
  return x==='/'?a/b:x==='mod'?((a%b)+b)%b:Math.floor(a/b)}
function analyse(code){
  const D={},P=[],pile=[{b:P}];let dec=false,fin=false,aDec=false;const ID='[\\p{L}_][\\p{L}\\d_]*';
  const haut=()=>pile.at(-1);
  code.split('\n').forEach((brut,l)=>{
    const s=brut.replace(/\/\/.*$/,'').trim();if(!s||fin)return;const w=sans(s);let x;
    if(/^algorithme\b/.test(w))return;if(/^variables?\b\s*:?$/.test(w)){dec=aDec=true;return}if(/^debut$/.test(w)){dec=false;return}
    if(/^fin$/.test(w)){fin=true;return}
    if(dec){x=s.match(/^(.+?)\s*:\s*(.+)$/);if(!x)throw new Err(l,'اكتب الاسم ثم النوع، مثل N : entier','Écris le nom puis le type, comme N : entier');const t=sans(x[2]).trim().replace(/s$/,'');if(!/^(entier|reel|chaine|caractere|booleen)/.test(t))throw new Err(l,'النوع غير معروف. استعمل entier أو réel أو chaîne أو caractère.','Type inconnu : utilise entier, réel, chaîne ou caractère.');for(const v of x[1].split(','))D[v.trim()]=t;return}
    const voir=v=>{if(aDec&&!(v in D))throw new Err(l,`المتغير ${v} غير مصرح به في Variables.`,`La variable ${v} n'est pas déclarée.`);return v};
    if(x=s.match(/^lire\s*\(?\s*(.+?)\s*\)?$/i)){for(const v of x[1].split(',').map(y=>y.trim())){if(!new RegExp(`^${ID}$`,'u').test(v))throw new Err(l,'بعد Lire نكتب اسم متغير.','Après Lire, on écrit un nom de variable.');haut().b.push({o:'lire',v:voir(v),l})}return}
    if(x=s.match(/^(?:afficher|[ée]crire)\b\s*(.*)$/iu)||s.match(/^(?:Écrire)\s*(.*)$/u)){let z=x[1].trim();if(/^\(.*\)$/.test(z)&&!/\).*\(/.test(z))z=z.slice(1,-1);if(!z)throw new Err(l,'ماذا نعرض؟ اكتب شيئا بعد Afficher.','Que faut-il afficher ?');haut().b.push({o:'aff',e:expr(z,l),l});return}
    if(x=s.match(/^si\s+(.+?)\s+alors$/i)){const n={o:'si',c:expr(x[1],l)[0],b:[],e:[],l};haut().b.push(n);pile.push({t:'si',n,b:n.b,l});return}
    if(/^si\b/.test(w))throw new Err(l,'السطر Si ينتهي بكلمة Alors.','La ligne Si se termine par Alors.');
    if(x=s.match(/^sinon\s*si\s+(.+?)\s+alors$/i)){const h=haut();if(h.t!=='si'||h.s)throw new Err(l,'Sinon Si تأتي بعد Si وقبل Sinon الأخيرة.','Sinon Si se place après un Si et avant le Sinon final.');const n={o:'si',c:expr(x[1],l)[0],b:[],e:[],l};h.n.e.push(n);h.n=n;h.b=n.b;return}
    if(/^sinon\s*si\b/.test(w))throw new Err(l,'السطر Sinon Si ينتهي بكلمة Alors.','La ligne Sinon Si se termine par Alors.');
    if(/^sinon$/.test(w)){const h=haut();if(h.t!=='si'||h.s)throw new Err(l,'Sinon بلا Si قبلها.','Sinon sans Si.');h.b=h.n.e;h.s=1;h.n.ls=l;return}
    if(/^fin\s*si$/.test(w)){if(haut().t!=='si')throw new Err(l,'FinSi زائدة. مع Sinon Si تكفي FinSi واحدة.','FinSi en trop. Avec Sinon Si, un seul FinSi suffit.');pile.pop();return}
    if(x=s.match(new RegExp(`^pour\\s+(${ID})\\s+(?:allant\\s+)?de\\s+(.+?)\\s+[àa]\\s+(.+?)(?:\\s+faire)?$`,'iu'))){const n={o:'pour',v:voir(x[1]),d:expr(x[2],l)[0],f:expr(x[3],l)[0],b:[],l};haut().b.push(n);pile.push({t:'pour',b:n.b,l});return}
    if(/^pour\b/.test(w))throw new Err(l,'اكتبها هكذا: Pour i allant de 1 à 5 Faire','Forme attendue : Pour i allant de 1 à 5 Faire');
    if(/^fin\s*pour$/.test(w)){if(haut().t!=='pour')throw new Err(l,'FinPour بلا Pour قبلها.','FinPour sans Pour.');pile.pop();return}
    if(x=s.match(/^tant\s*que\s+(.+?)(?:\s+faire)?$/i)){const n={o:'tq',c:expr(x[1],l)[0],b:[],l};haut().b.push(n);pile.push({t:'tq',b:n.b,l});return}
    if(/^fin\s*tant\s*que$/.test(w)){if(haut().t!=='tq')throw new Err(l,'FinTantQue بلا TantQue قبلها.','FinTantQue sans TantQue.');pile.pop();return}
    if(x=s.match(new RegExp(`^(${ID})\\s*(?:←|<-|<--|:=)\\s*(.+)$`,'u'))){const e=expr(x[2],l);if(e.length>1)throw new Err(l,'قيمة واحدة فقط بعد السهم.','Une seule valeur après la flèche.');haut().b.push({o:'aff←',v:voir(x[1]),e:e[0],l});return}
    if(new RegExp(`^${ID}\\s*=`,'u').test(s))throw new Err(l,'لوضع قيمة في متغير نستعمل السهم ← وليس =','Pour ranger une valeur, on utilise ← et non =');
    throw new Err(l,'لم أفهم هذه التعليمة.','Instruction inconnue.')});
  if(pile.length>1){const h=haut(),f={si:'FinSi',pour:'FinPour',tq:'FinTantQue'}[h.t];throw new Err(h.l,`هذا الجزء لم يغلق: أضف ${f}`,`Ce bloc n'est pas fermé : ajoute ${f}`)}
  return{P,D}}
// Exécution pas à pas ; lire renvoie la valeur saisie
function*joue({P,D},M){
  let n=0;const top=l=>{if(++n>3000)throw new Err(l,'الحلقة لا تتوقف: الشرط يبقى صحيحا دائما.','Boucle infinie : la condition reste toujours vraie.')};
  const met=(v,x,l)=>{const t=D[v];if(/^entier/.test(t)&&!(typeof x==='number'&&Number.isInteger(x)))throw new Err(l,`${v} من نوع entier، والقيمة ${nb(x)} ليست عددا صحيحا.`,`${v} est un entier, mais ${nb(x)} n'en est pas un.`);if(/^reel/.test(t)&&typeof x!=='number')throw new Err(l,`${v} من نوع réel، ويجب أن يأخذ عددا.`,`${v} est un réel : il faut un nombre.`);M[v]=x};
  function*bloc(B){for(const i of B){top(i.l);
    if(i.o==='lire'){const s=yield{l:i.l,ask:i.v},z=String(s).trim(),num=/^[-−]?\d+([.,]\d+)?$/.test(z);met(i.v,/^(chaine|caractere)/.test(D[i.v])||!num?z:+z.replace('−','-').replace(',','.'),i.l);yield{l:i.l,nv:i.v}}
    else if(i.o==='aff')yield{l:i.l,out:i.e.map(x=>nb(ev(x,M,i.l))).join('')};
    else if(i.o==='aff←'){met(i.v,ev(i.e,M,i.l),i.l);yield{l:i.l,nv:i.v}}
    else if(i.o==='si'){const c=ev(i.c,M,i.l);yield{l:i.l,c};yield*bloc(c?i.b:i.e)}
    else if(i.o==='pour'){const a=ev(i.d,M,i.l),z=ev(i.f,M,i.l);for(let k=a;k<=z;k++){top(i.l);M[i.v]=k;yield{l:i.l,nv:i.v};yield*bloc(i.b)}}
    else{for(;;){top(i.l);const c=ev(i.c,M,i.l);yield{l:i.l,c};if(!c)break;yield*bloc(i.b)}}}}
  yield*bloc(P)}
// Tout exécuter avec des entrées données
function teste(code,ent){const A=analyse(code),M={},g=joue(A,M),O=[];let r=g.next(),k=0;while(!r.done){const s=r.value;if(s.out!==undefined)O.push(s.out);if(s.ask&&k>=ent.length)throw new Err(s.l,'الخوارزمية تقرأ قيما أكثر من المطلوب.','L\'algorithme lit trop de valeurs.');r=g.next(s.ask?ent[k++]:undefined)}return O}
window.ALGO={analyse,teste,joue};

const MOT=/(^|[^\p{L}\d])(Algorithme|Variables|Début|FinTantQue|FinPour|FinSi|Fin|TantQue|Pour|allant de|Faire|Alors|Sinon|Si|Lire|Afficher|entier|réel|chaîne|caractère|mod|à)(?![\p{L}\d])/gu;
const couleur=s=>s.split(/("[^"]*")/).map((x,i)=>i%2?`<i>${esc(x)}</i>`:esc(x).replace(MOT,'$1<b>$2</b>')).join('');
window.AL=s=>`<pre class="al">${couleur(s.replace(/^\n|\n$/g,''))}</pre>`;

/* ---------- Atelier : exemples ou défis ---------- */
function atelier(el,{ex,defi}){
  const L=ex||defi;let k=0,code=L[0].c,mode=ex?'run':'edit',G,M,O,S,E,msg='',bilan=null,faute=-1,essai=0;
  const raz=()=>{G=null;M={};O=[];S=null;E=null;msg='';faute=-1};
  const prep=()=>{raz();try{G=joue(analyse(code),M);return true}catch(e){err(e);return false}};
  const err=e=>{if(!(e instanceof Err))throw e;faute=e.l;msg=m(`السطر ${e.l+1}: ${e.a}`,`Ligne ${e.l+1} : ${e.f}`);G=null;S={fin:1}};
  const avance=v=>{try{const r=G.next(v);if(r.done){S={fin:1};msg=m('انتهى التنفيذ.','Exécution terminée.');return false}S=r.value;if(S.out!==undefined)O.push(S.out);
    msg=S.ask?m(`الخوارزمية تنتظر قيمة ${S.ask}.`,`L'algorithme attend la valeur de ${S.ask}.`):S.c===true?m('الشرط صحيح.','La condition est vraie.'):S.c===false?m('الشرط خاطئ.','La condition est fausse.'):S.nv?m(`${S.nv} يأخذ القيمة ${nb(M[S.nv])}.`,`${S.nv} prend la valeur ${nb(M[S.nv])}.`):S.out!==undefined?m('عرض على الشاشة.','Affichage à l\'écran.'):'';return true}catch(e){err(e);return false}};
  const draw=()=>{
    const d=L[k],fin=S?.fin,ask=S?.ask;
    el.innerHTML=`<div class="pre" style="padding-top:16px">${L.map((x,i)=>`<button type="button" data-k="${i}" aria-pressed="${i===k}">${ex?`<bdi dir="ltr">${esc(x.n)}</bdi>`:m('تحد ','Défi ')+(i+1)+(x.ok?' ✓':'')}</button>`).join('')}</div>${defi?`<div class="en">${m(d.a,d.f)}</div>`:''}`+
    (mode==='edit'?`<textarea class="ta" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="${m('نص الخوارزمية','Texte de l\'algorithme')}">${esc(code)}</textarea><div class="pre" style="direction:ltr">${['←','×','≥','≤','≠','"','mod'].map(x=>`<button type="button" data-s="${esc(x)}">${esc(x)}</button>`).join('')}</div>${faute>=0||msg?`<div class="say">${esc(msg)}</div>`:''}${bilan?`<ul class="ch">${bilan.map(b=>`<li class="${b.ok?'ok':''}"><span>${b.t}</span></li>`).join('')}</ul>`:''}<div class="pre">${defi?`<button type="button" class="go" data-w>${m('صحح','Vérifier')}</button>`:''}<button type="button"${defi?'':' class="go"'} data-r>${m('نفذ خطوة خطوة','Exécuter pas à pas')}</button>${defi&&essai?`<button type="button" data-sol>${m('أرني الحل','Voir une solution')}</button>`:''}</div>`
    :`<ol class="lg">${code.replace(/\n+$/,'').split('\n').map((x,i)=>`<li data-l="${i+1}"${i===faute?' class="er"':S&&!fin&&i===S.l?' class="ic"':''}>${esc(x)||' '}</li>`).join('')}</ol><div class="mem">${Object.entries(M).map(([a,b])=>`<div${S?.nv===a?' class="nv"':''}><span>${esc(a)}</span><b>${esc(nb(b))}</b></div>`).join('')}</div><div class="ec" aria-live="polite">${O.length?O.map(esc).join('<br>'):`<small>${m('الشاشة','Écran')}</small>`}</div>${ask?`<form class="li1"><input aria-label="${esc(ask)}" placeholder="${esc(ask)} = ?" autocomplete="off"><button>${m('أدخل','Entrer')}</button></form>`:''}<div class="say" aria-live="polite">${esc(msg||m('اضغط «خطوة» وتابع ما يحدث.','Appuie sur « Pas » et observe.'))}</div><div class="pre"><button type="button" class="go" data-p${fin||ask?' disabled':''}>${m('خطوة','Pas')}</button><button type="button" data-t${fin||ask?' disabled':''}>${m('حتى النهاية','Jusqu\'au bout')}</button><button type="button" data-z>${m('من البداية','Recommencer')}</button><button type="button" data-e>${m('عدّل النص','Modifier')}</button></div>`);
    const c=$('.ic',el),b=$('.lg',el);if(c&&b)b.scrollTop=c.offsetTop-60;const q=$('.ec',el);if(q)q.scrollTop=q.scrollHeight};
  const note=()=>{const t=$('.ta',el);if(t)code=t.value};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.form)return;const D=b.dataset;note();
    if('s'in D){const t=$('.ta',el),a=t.selectionStart,z=D.s==='"'?'""':D.s==='mod'?' mod ':D.s;t.setRangeText(z,a,t.selectionEnd,'end');if(z==='""')t.selectionEnd=t.selectionStart=a+1;code=t.value;t.focus();return}
    if('k'in D){k=+D.k;code=L[k].c;bilan=null;essai=0;mode=ex?'run':'edit';raz();if(ex)prep()}
    else if('r'in D){bilan=null;if(prep())mode='run';else mode='edit'}
    else if('e'in D){mode='edit';raz()}
    else if('z'in D)prep();
    else if('p'in D){if(G||prep())avance()}
    else if('t'in D){if(G||prep())while(avance()&&!S.ask);}
    else if('sol'in D){code=L[k].s;bilan=null;raz()}
    else if('w'in D){essai++;raz();bilan=null;try{bilan=L[k].t.map(t=>{const O=teste(code,t.i),j=O.join(' ').replace(/−/g,'-'),ns=(j.match(/-?\d+(?:,\d+)?/g)||[]).map(x=>+x.replace(',','.')),n2=s=>sans(s).replace(/[^a-z0-9]+/g,' ').trim();
        const ok=t.n?t.n.length<=ns.length&&t.n.every((v,i)=>Math.abs(ns[ns.length-t.n.length+i]-v)<1e-6)&&(!t.x||ns.length===t.n.length):n2(O.at(-1)||'')===n2(t.t);
        const en=t.i.length?m(`مع ${t.i.map(nb).join(' ؛ ')}`,`Avec ${t.i.map(nb).join(' ; ')}`):m('عند التنفيذ','À l\'exécution');return{ok,t:ok?`${en}: ${m('النتيجة صحيحة','résultat juste')}`:`${en}: ${m('المنتظر','attendu')} <bdi>${t.n?t.n.map(nb).join(' ; '):t.t}</bdi>، ${m('وخوارزميتك تعرض','affiché :')} <bdi>${esc(O.slice(-6).join(' ; ')||'…')}</bdi>`}});
      if(bilan.every(b=>b.ok)){L[k].ok=1;msg=m('أحسنت، خوارزميتك صحيحة.','Bravo, ton algorithme est juste.')}else msg=m('ليس بعد. جربها خطوة خطوة لترى أين الخطأ.','Pas encore. Exécute pas à pas pour trouver l\'erreur.')}catch(x){err(x)}}
    draw()});
  el.addEventListener('submit',e=>{e.preventDefault();const v=$('.li1 input',el).value;if(!v.trim())return;avance(v);draw();});
  if(ex)prep();draw()}

/* ---------- Chapitre 1 ---------- */
function ordre(el){
  const B=['Titre','Plan','Les causes','Les solutions','Conclusion'];let l=['Conclusion','Titre','Les causes','Plan','Les causes','Les solutions'],i=0,h=[];
  const draw=()=>{const ok=l.join()===B.join();
    el.innerHTML=`<div class="en">${m('رتب العرض: العنوان، الخطة، الأسباب، الحلول، الخاتمة. فيه شريحة مكررة.','Remets l\'exposé en ordre : titre, plan, causes, solutions, conclusion. Une diapositive est en double.')}</div><ol class="vo">${l.map((t,k)=>`<li><button type="button" data-i="${k}" aria-pressed="${k===i}"><span>${k+1}</span>${t}</button></li>`).join('')}</ol><div class="pre"><button type="button" data-g="h">▲ ${m('ارفع','Monter')}</button><button type="button" data-g="b">▼ ${m('أنزل','Descendre')}</button><button type="button" data-g="d">Dupliquer</button><button type="button" data-g="s">Supprimer</button><button type="button" data-g="z"${h.length?'':' disabled'}>Ctrl + Z</button></div><div class="say" aria-live="polite">${ok?m('ممتاز، العرض مرتب.','Parfait, l\'exposé est en ordre.'):m('اختر شريحة، ثم اضغط على الأمر.','Choisis une diapositive, puis une action.')}</div>`};
  el.addEventListener('click',e=>{const a=e.target.closest('[data-i]'),b=e.target.closest('[data-g]');if(a)i=+a.dataset.i;else if(b){const o=b.dataset.g;if(o==='z'){[l,i]=h.pop()}else{const s=[l.slice(),i];if(o==='h'&&i>0){[l[i-1],l[i]]=[l[i],l[i-1]];i--}else if(o==='b'&&i<l.length-1){[l[i+1],l[i]]=[l[i],l[i+1]];i++}else if(o==='d'&&l.length<9){l.splice(i+1,0,l[i]);i++}else if(o==='s'&&l.length>1){l.splice(i,1);i=Math.min(i,l.length-1)}else return;h.push(s)}}else return;draw()});draw()}
function lisible(el){
  const TXT=['Boire et cuisiner','Arroser les champs','Fermer le robinet','Réparer les fuites','Réutiliser l\'eau','Informer les voisins','Ne pas polluer','Creuser des puits','Construire des barrages','Mesurer sa consommation'];
  const C=[['#ffffff','#0f4454','أبيض وداكن','Foncé sur clair'],['#f6c58f','#e8a25a','برتقالي على برتقالي','Orange sur orange'],['#0f4454','#ffffff','فاتح على داكن','Clair sur foncé']];let t=14,n=9,c=1;
  el.innerHTML=`<svg class="vu1" viewBox="0 0 400 240" role="img" aria-label="Diapositive"></svg><label class="cu"><span>${m('حجم الخط','Taille')}</span><input type="range" min="10" max="44" step="2" data-x="t"><b></b></label><label class="cu"><span>${m('عدد الأسطر','Lignes')}</span><input type="range" min="1" max="10" data-x="n"><b></b></label><div class="pre">${C.map((x,i)=>`<button type="button" data-c="${i}">${m(x[2],x[3])}</button>`).join('')}</div><ul class="ch" aria-live="polite"></ul>`;
  const draw=()=>{const f=C[c],z=t*.62;$('svg',el).innerHTML=`<rect width="400" height="240" fill="${f[0]}"/><text x="20" y="40" font-size="24" font-weight="700" fill="${f[1]}">L'eau, une richesse</text>${TXT.slice(0,n).map((s,i)=>`<text x="24" y="${64+z*.9+i*z*1.45}" font-size="${z}" fill="${f[1]}">• ${s}</text>`).join('')}`;
    $$('input',el).forEach(x=>{x.value=x.dataset.x==='t'?t:n;x.nextElementSibling.textContent=x.value});$$('[data-c]',el).forEach((b,i)=>b.setAttribute('aria-pressed',i===c));
    const R=[[t>=24,m('الخط بحجم 24 أو أكثر','Lettres de taille 24 ou plus')],[n<=6,m('6 أسطر على الأكثر','6 lignes au maximum')],[c!==1,m('لون النص واضح على الخلفية','Texte bien visible sur le fond')],[64+z*.9+(n-1)*z*1.45<236,m('النص كله داخل الشريحة','Tout le texte tient dans la diapositive')]];
    $('.ch',el).innerHTML=R.map(r=>`<li class="${r[0]?'ok':''}"><span>${r[1]}</span></li>`).join('')+(R.every(r=>r[0])?`<li class="ok"><span><b>${m('شريحة مقروءة. أحسنت.','Diapositive lisible. Bravo.')}</b></span></li>`:'')};
  el.addEventListener('input',e=>{const x=e.target;if(x.dataset.x==='t')t=+x.value;else n=+x.value;draw()});el.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){c=+b.dataset.c;draw()}});draw()}

function theme(el){
  const H=[['Désert','#fff6e9','#7a3e12','#f28c28'],['Océan','#0f4454','#ffffff','#7fd4e6'],['Oasis','#eef7f1','#15543f','#3aa57c'],['Illisible','#f4d03f','#f7e08a','#f5c518']],D=[['L\'eau','Sidi, 3AS'],['Plan','1. Usages  2. Conseils'],['Conclusion','Chaque goutte compte']];let k=0;
  const draw=()=>{const[n,f,t,a]=H[k];el.innerHTML=`<svg class="vu1" viewBox="0 0 400 290" role="img" aria-label="Thème ${n}">${D.map((d,i)=>{const g=!i,x=g?40:i===1?10:205,y=g?5:185,z=g?320:185,h=g?172:100;return`<g transform="translate(${x} ${y})"><rect width="${z}" height="${h}" rx="6" fill="${f}"/><rect width="${g?14:8}" height="${h}" fill="${a}"/><text x="${g?40:22}" y="${g?82:44}" font-size="${g?38:20}" font-weight="700" fill="${t}">${d[0]}</text><text x="${g?40:22}" y="${g?122:72}" font-size="${g?20:13}" fill="${t}">${d[1]}</text></g>`}).join('')}</svg><div class="pre" style="direction:ltr">${H.map((x,i)=>`<button type="button" data-k="${i}" aria-pressed="${i===k}">${x[0]}</button>`).join('')}</div><div class="say" aria-live="polite">${k===3?m('لون النص قريب من لون الخلفية: لا أحد يستطيع القراءة. اختر سمة أخرى.','Le texte a presque la couleur du fond : personne ne peut lire. Choisis un autre thème.'):m('ضغطة واحدة غيرت الشرائح الثلاث معا، والنص بقي كما هو.','Un seul clic a changé les trois diapositives ; le texte est resté le même.')}</div>`};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){k=+b.dataset.k;draw()}});draw()}

/* ---------- Chapitre 2 ---------- */
function imageProp(el){
  let w=8,h=6;el.innerHTML=`<svg class="vu1" viewBox="0 0 400 250" role="img" aria-label="Image à redimensionner" style="background:#062731"></svg><label class="cu"><span>${m('اسحب الركن','Tirer un coin')}</span><input type="range" min="2" max="16" step="0.5" data-x="c"></label><label class="cu"><span>${m('اسحب الجانب','Tirer un côté')}</span><input type="range" min="2" max="16" step="0.5" data-x="w"></label><div class="out fr"></div><div class="say" aria-live="polite"></div><div class="pre"><button type="button" data-z>${m('الصورة الأصلية','Image d\'origine')}</button></div>`;
  const f=v=>String(Math.round(v*100)/100).replace('.',',');
  const draw=()=>{const W=w*22,H=h*19,x=200-W/2,y=125-H/2,ok=Math.abs(w/h-4/3)<.01;
    $('svg',el).innerHTML=`<g transform="translate(${x} ${y}) scale(${W/200} ${H/150})"><rect width="200" height="150" fill="#cfe7ec"/><circle cx="150" cy="40" r="20" fill="#f28c28"/><path d="M0 150L70 60 115 115 145 88 200 150Z" fill="#15785f"/></g><rect x="${x}" y="${y}" width="${W}" height="${H}" fill="none" stroke="${ok?'#7fe0c4':'#ff9d8a'}" stroke-width="3"/>`;
    $('.out',el).innerHTML=[['Largeur',f(w)+' cm'],['Hauteur',f(h)+' cm'],['Largeur × ',f(w/8)],['Hauteur × ',f(h/6)]].map(k=>`<div><span>${k[0]}</span><b>${k[1]}</b></div>`).join('');
    $('.say',el).textContent=ok?m('العددان متساويان: الصورة غير مشوهة.','Les deux nombres sont égaux : l\'image n\'est pas déformée.'):m('العددان مختلفان: الصورة مشوهة.','Les deux nombres sont différents : l\'image est déformée.');
    $('[data-x=w]',el).value=w;$('[data-x=c]',el).value=h*4/3};
  el.addEventListener('input',e=>{if(e.target.dataset.x==='c'){w=+e.target.value;h=w*.75}else w=+e.target.value;draw()});el.addEventListener('click',e=>{if(e.target.closest('[data-z]')){w=8;h=6;draw()}});draw()}
function minuteur(el){
  let n=8,d=40,t=2;const X=[['n',m('عدد الشرائح','Diapositives'),2,20,1],['d',m('ثوان لكل شريحة','Secondes par page'),10,90,5],['t',m('ثوان للانتقال','Durée du passage'),0,4,.5]],V=()=>({n,d,t});
  el.innerHTML=`<div style="height:12px"></div>${X.map(x=>`<label class="cu"><span>${x[1]}</span><input type="range" min="${x[2]}" max="${x[3]}" step="${x[4]}" data-x="${x[0]}"><b></b></label>`).join('')}<div class="res fr" aria-live="polite"></div><div class="say"></div>`;
  const draw=()=>{const v=V(),s=n*d+(n-1)*t,f=x=>String(x).replace('.',',');$$('input',el).forEach(i=>{i.value=v[i.dataset.x];i.nextElementSibling.textContent=f(i.value)});$('.res',el).innerHTML=`<span>${n} × ${d} + ${n-1} × ${f(t)} =</span><b>${f(s)} s</b><span>${Math.floor(s/60)} min ${f(Math.round(s%60*10)/10)} s</span>`;$('.say',el).textContent=m(`بين ${n} شرائح يوجد ${n-1} انتقالات.`,`Entre ${n} diapositives, il y a ${n-1} passages.`)};
  el.addEventListener('input',e=>{const v=+e.target.value;({n:()=>n=v,d:()=>d=v,t:()=>t=v})[e.target.dataset.x]();draw()});draw()}

/* ---------- Chapitre 3 ---------- */
const PL=(n,a,b,c,d)=>n===1?a:n===2?b:`${n} ${n<11?c:d}`;
function motPasse(el){
  let L=6,S=[1,0,0,0];const K=[[26,'a–z'],[26,'A–Z'],[10,'0–9'],[20,'! ? # …']];
  el.innerHTML=`<div class="en">${m('هذه تجربة بالأعداد فقط. لا تكتب كلمة سرك الحقيقية في أي موقع تجارب.','Une expérience avec des nombres. N\'écris jamais ton vrai mot de passe dans un site de test.')}</div><label class="cu"><span>${m('عدد الحروف','Longueur')}</span><input type="range" min="4" max="20"><b></b></label><div class="pre" style="direction:ltr">${K.map((k,i)=>`<button type="button" data-k="${i}">${k[1]}</button>`).join('')}</div><div class="res fr" aria-live="polite"></div><div class="say" aria-live="polite"></div>`;
  const draw=()=>{const a=K.reduce((s,k,i)=>s+(S[i]?k[0]:0),0),e=L*Math.log10(a),s=e-10;$('input',el).value=L;$('.cu b',el).textContent=L;$$('[data-k]',el).forEach((b,i)=>b.setAttribute('aria-pressed',!!S[i]));
    const an=s-Math.log10(31557600),T=s<0?m('أقل من ثانية','moins d\'une seconde'):s<Math.log10(3600)?m(`${PL(Math.ceil(10**s/60),'دقيقة واحدة','دقيقتان','دقائق','دقيقة')} تقريبا`,`environ ${Math.ceil(10**s/60)} min`):s<Math.log10(86400*60)?m(`${PL(Math.ceil(10**s/3600),'ساعة واحدة','ساعتان','ساعات','ساعة')} تقريبا`,`environ ${Math.ceil(10**s/3600)} h`):an<0?m('أقل من سنة','moins d\'un an'):an<3?m(`${Math.round(10**an)} سنة تقريبا`,`environ ${Math.round(10**an)} ans`):m('آلاف السنين وأكثر','des milliers d\'années et plus');
    $('.res',el).innerHTML=`<span>${a}<sup>${L}</sup> ${m('احتمال','possibilités')}</span><b style="font-size:26px">${T}</b><span>${m('عند تجربة 10 مليارات كلمة في الثانية','à 10 milliards d\'essais par seconde')}</span>`;
    $('.say',el).textContent=an>3?m('قوية، بشرط ألا تكون اسما أو تاريخا.','Solide, si ce n\'est ni un nom ni une date.'):L<12?m('ضعيفة. زد الطول: هو أهم شيء.','Faible. Allonge-le : la longueur compte le plus.'):m('متوسطة. أضف نوعا آخر من الحروف أو زد الطول.','Moyen. Ajoute un type de caractère ou allonge.')};
  $('input',el).addEventListener('input',e=>{L=+e.target.value;draw()});el.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;S[b.dataset.k]^=1;if(!S.some(Boolean))S[b.dataset.k]=1;draw()});draw()}
function piege(el){
  const B=[['De : service-compte@gagn3r-cadeau.example',1,'عنوان غريب لا علاقة له بشركة معروفة.','Une adresse bizarre, sans lien avec une entreprise connue.'],['Objet : URGENT, votre cadeau',1,'الاستعجال حيلة حتى لا تفكر.','L\'urgence sert à t\'empêcher de réfléchir.'],['Bonjour,',0,'التحية وحدها ليست خطرا.','Une salutation n\'est pas un danger.'],['Vous avez gagné un téléphone.',1,'ربحت في مسابقة لم تشارك فيها؟','Gagner sans avoir joué ?'],['Cliquez ici : http://cadeau-gratuit.example/connexion',1,'رابط إلى موقع مجهول يقلد صفحة دخول.','Un lien vers un site inconnu qui imite une page de connexion.'],['Envoyez votre mot de passe pour confirmer.',1,'لا أحد جاد يطلب كلمة سرك في رسالة.','Aucun service sérieux ne demande un mot de passe par message.']];const V=new Set;let d=-1;const N=B.filter(x=>x[1]).length;
  const draw=()=>{const k=[...V].filter(i=>B[i][1]).length;el.innerHTML=`<div class="en">${m('وصلتك هذه الرسالة. اضغط على كل علامة خطر فيها.','Tu reçois ce message. Touche chaque signe de danger.')}<small><bdi dir="ltr">${k} / ${N}</bdi></small></div><div class="ms">${B.map((x,i)=>`<button type="button" data-i="${i}" class="${V.has(i)?x[1]?'vu':'non':''}">${esc(x[0])}</button>`).join('')}</div><div class="say" aria-live="polite">${d<0?'':m(B[d][2],B[d][3])}${k===N?' '+m('وجدتها كلها: احذف الرسالة ولا ترد.','Tu as tout trouvé : supprime le message, sans répondre.'):''}</div>`};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){V.add(d=+b.dataset.i);draw()}});draw()}

/* ---------- Chapitre 5 ---------- */
function mention(el){
  let v=12.5;const B=[[16,'Excellent'],[14,'Bien'],[10,'Passable']];
  el.innerHTML=`<svg viewBox="0 0 432 330" role="img" aria-label="Organigramme de la mention"></svg><label class="cu"><span><bdi dir="ltr">m =</bdi></span><input type="range" min="0" max="20" step="0.5"><b></b></label><div class="say" aria-live="polite"></div>`;
  const draw=()=>{const k=B.findIndex(b=>v>=b[0]),n=k<0?3:k,o='#f28c28',g='#4b7f8d',f=String(v).replace('.',',');let s='';
    B.forEach((b,i)=>{const y=40+i*88,on=i<=n,oui=i===n;s+=`<path d="M130 ${y+28}V${y+60}" stroke="${i<n?o:g}" stroke-width="${i<n?4:2}"/><text x="142" y="${y+50}" font-size="14" fill="#cfe4e9">faux</text><path d="M206 ${y}H286" stroke="${oui?o:g}" stroke-width="${oui?4:2}"/><text x="232" y="${y-8}" font-size="14" fill="#cfe4e9">vrai</text><path d="M130 ${y-30}L206 ${y}L130 ${y+30}L54 ${y}Z" fill="${on?'#17566a':'#0a3341'}" stroke="${on?o:g}" stroke-width="2.5"/><text x="130" y="${y+6}" font-size="17" fill="#fff" text-anchor="middle">m ≥ ${b[0]} ?</text><rect x="286" y="${y-22}" width="130" height="44" rx="10" fill="${oui?o:'#0a3341'}" stroke="${oui?o:g}" stroke-width="2"/><text x="351" y="${y+6}" font-size="17" font-weight="700" fill="${oui?'#1d1204':'#fff'}" text-anchor="middle">${b[1]}</text>`});
    s+=`<rect x="60" y="280" width="140" height="42" rx="10" fill="${n===3?o:'#0a3341'}" stroke="${n===3?o:g}" stroke-width="2"/><text x="130" y="307" font-size="17" font-weight="700" fill="${n===3?'#1d1204':'#fff'}" text-anchor="middle">Insuffisant</text>`;
    $('svg',el).innerHTML=s;$('input',el).value=v;$('.cu b',el).textContent=f;$('.say',el).textContent=m(`عدد الشروط التي فحصت: ${Math.min(n+1,3)}. النتيجة: ${n===3?'Insuffisant':B[n][1]}`,`Conditions testées : ${Math.min(n+1,3)}. Résultat : ${n===3?'Insuffisant':B[n][1]}`)};
  $('input',el).addEventListener('input',e=>{v=+e.target.value;draw()});draw()}

/* ---------- Chapitre 7 ---------- */
function reseau(el){
  const N={net:[60,50,'Internet'],box:[190,50,'Box'],sw:[320,50,'Switch'],tel:[60,190,'Téléphone'],pc1:[160,230,'PC 1'],pc2:[260,230,'PC 2'],imp:[360,230,'Imprimante']},A=[['net','box'],['box','sw'],['box','tel'],['sw','pc1'],['sw','pc2'],['sw','imp']];
  let off=new Set,a='pc1',b='pc2';const D=['pc1','pc2','tel'],C=['pc1','pc2','tel','imp','net'],nom=x=>x==='net'?'Internet':N[x][2];
  const chemin=()=>{if(off.has(a)||off.has(b))return null;const P={[a]:null},q=[a];while(q.length){const x=q.shift();if(x===b){const r=[x];let y=x;while(P[y])r.unshift(y=P[y]);return r}for(const[u,v]of A)for(const[s,t]of[[u,v],[v,u]])if(s===x&&!(t in P)&&!off.has(t)){P[t]=x;q.push(t)}}return null};
  const draw=()=>{const p=a===b?[]:chemin(),on=(u,v)=>p&&p.some((x,i)=>i&&(p[i-1]===u&&x===v||p[i-1]===v&&x===u));
    el.innerHTML=`<svg viewBox="0 0 432 280" role="img" aria-label="Schéma du réseau">${A.map(([u,v])=>`<path d="M${N[u][0]} ${N[u][1]}L${N[v][0]} ${N[v][1]}" stroke="${on(u,v)?'#f28c28':'#4b7f8d'}" stroke-width="${on(u,v)?6:2.5}"${u==='box'&&v==='tel'?' stroke-dasharray="7 7"':''}/>`).join('')}<text x="76" y="122" font-size="14" fill="#cfe4e9">Wi-Fi</text>${Object.entries(N).map(([k,[x,y,t]])=>`<g opacity="${off.has(k)?.4:1}"><rect x="${x-48}" y="${y-21}" width="96" height="42" rx="${k==='net'?21:9}" fill="${p?.includes(k)?'#f28c28':'#17566a'}" stroke="#9cc5ce" stroke-width="1.5"/><text x="${x}" y="${y+5}" font-size="15" font-weight="700" fill="${p?.includes(k)?'#1d1204':'#fff'}" text-anchor="middle">${t}</text></g>`).join('')}</svg>
<div class="en">${m('من:','De :')}</div><div class="pre" style="direction:ltr">${D.map(x=>`<button type="button" data-a="${x}" aria-pressed="${x===a}">${nom(x)}</button>`).join('')}</div><div class="en">${m('إلى:','Vers :')}</div><div class="pre" style="direction:ltr">${C.map(x=>`<button type="button" data-b="${x}" aria-pressed="${x===b}">${nom(x)}</button>`).join('')}</div><div class="en">${m('أطفئ جهازا أو اقطع Internet:','Éteins un appareil ou coupe Internet :')}</div><div class="pre" style="direction:ltr">${['net','box','sw'].map(x=>`<button type="button" data-f="${x}" aria-pressed="${off.has(x)}">${off.has(x)?'✗ ':''}${nom(x)}</button>`).join('')}</div>
<div class="say" aria-live="polite">${a===b?m('اختر جهازين مختلفين.','Choisis deux appareils différents.'):p?m('تصل البيانات عبر: ','Les données passent par : ')+`<bdi>${p.map(nom).join(' → ')}</bdi>. `+(p.includes('net')?'':m('لا حاجة إلى Internet.','Internet n\'est pas nécessaire.')):m('لا يوجد طريق: البيانات لا تصل.','Aucun chemin : les données n\'arrivent pas.')}</div>`};
  el.addEventListener('click',e=>{const x=e.target.closest('button')?.dataset;if(!x)return;if(x.a)a=x.a;else if(x.b)b=x.b;else if(x.f)off.has(x.f)?off.delete(x.f):off.add(x.f);draw()});draw()}

/* ---------- Chapitre 8 ---------- */
function adresse(el){
  el.innerHTML=`<div class="en">${m('عدّل العنوان حتى تصير كل الشروط صحيحة. لا حاجة إلى عنوانك الحقيقي.','Corrige l\'adresse jusqu\'à ce que tout soit juste. Inutile d\'écrire ta vraie adresse.')}</div><div class="li1"><input type="text" inputmode="email" autocapitalize="off" autocomplete="off" spellcheck="false" maxlength="60" value="sidi 3as@@example" aria-label="Adresse"></div><div class="pre fr">${['mariem@','aly.example.com','aicha@ecole@example.com','khadija.3as@example.com'].map(x=>`<button type="button" data-w="${x}">${x}</button>`).join('')}</div><ul class="ch" aria-live="polite"></ul>`;
  const I=$('input',el),draw=()=>{const s=I.value,n=s.split('@').length-1,[u,d]=s.split('@'),R=[[n===1,m('علامة @ واحدة فقط','Un seul signe @')],[!/\s/.test(s)&&s!=='',m('لا يوجد فراغ','Aucun espace')],[!!(u||'').trim(),m('معرّف قبل @','Un identifiant avant @')],[n===1&&/^[^.\s][^\s]*\.[a-z]{2,}$/i.test(d||'')&&!d.includes('..'),m('نطاق فيه نقطة بعد @','Un domaine avec un point après @')]];
    $('.ch',el).innerHTML=R.map(r=>`<li class="${r[0]?'ok':''}"><span>${r[1]}</span></li>`).join('')+(R.every(r=>r[0])?`<li class="ok"><span><b>${m('العنوان مكتوب جيدا.','L\'adresse est bien écrite.')}</b></span></li>`:'')};
  I.addEventListener('input',draw);el.addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b){I.value=b.dataset.w;draw()}});draw()}
function champs(el){
  const Q=[['تكتب إلى أستاذ العلوم لترسل عرضك. أين عنوان الأستاذ؟','Tu écris au professeur de SVT pour lui envoyer ton exposé. Où mettre son adresse ?',0,'هو الذي تكتب إليه.','C\'est à lui que tu écris.'],['تريد أن يعرف مندوب القسم بالرسالة، وأن يراه الجميع.','Tu veux informer le délégué, et que tout le monde le voie.',1,'نسخة ظاهرة للإعلام فقط.','Une copie visible, pour information.'],['جمعية تكتب إلى 80 والدا لا يعرف بعضهم بعضا.','Une association écrit à 80 parents qui ne se connaissent pas.',2,'هكذا لا يرى أحد عناوين الآخرين.','Ainsi, personne ne voit les adresses des autres.'],['تكتب إلى زميلين لتحديد موعد اجتماع.','Tu écris à deux camarades pour fixer une réunion.',0,'يمكن أن نضع أكثر من عنوان في À.','On peut mettre plusieurs adresses dans À.'],['ترسل إلى نفسك نسخة لا يراها المرسل إليه.','Tu t\'envoies une copie que le destinataire ne voit pas.',2,'النسخة المخفية لا تظهر للآخرين.','La copie cachée n\'apparaît pas aux autres.']],C=['À','Cc','Cci'];let i=0,r=null,n=0;
  const draw=()=>{const fin=i>=Q.length,q=Q[i];el.innerHTML=fin?`<div class="en">${m(`نتيجتك: ${n} من ${Q.length}`,`Ton résultat : ${n} sur ${Q.length}`)}</div><div class="pre"><button type="button" data-z>${m('أعد','Recommencer')}</button></div>`:`<div class="en"><small><bdi dir="ltr">${i+1} / ${Q.length}</bdi></small>${m(q[0],q[1])}</div><div class="pre" style="direction:ltr">${C.map((c,k)=>`<button type="button" data-c="${k}"${r!==null?' disabled':''}${r!==null&&k===q[2]?' class="go" style="opacity:1"':''}>${c}</button>`).join('')}</div><div class="say" aria-live="polite">${r===null?'':(r===q[2]?m('صحيح. ','Juste. '):m(`الجواب هو ${C[q[2]]}. `,`La réponse est ${C[q[2]]}. `))+m(q[3],q[4])}</div>${r===null?'':`<div class="pre"><button type="button" class="go" data-n>${m('التالي','Suivant')}</button></div>`}`};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;if('c'in D){r=+D.c;if(r===Q[i][2])n++}else if('n'in D){i++;r=null}else if('z'in D){i=0;n=0;r=null}draw()});draw()}

/* ---------- Programmes ---------- */
const T=(n,v,c)=>`Algorithme ${n}\nVariables\n${v.split('|').map(x=>'  '+x).join('\n')}\nDébut\n${c.split('|').map(x=>'  '+x).join('\n')}\nFin`;
const EX4=[{n:'Double',c:T('Double','N, D : entier','Afficher "Donner un nombre"|Lire N|D ← 2 × N|Afficher D')},{n:'Rectangle',c:T('Rectangle','L, K, P, S : réel','Lire L|Lire K|P ← 2 × (L + K)|S ← L × K|Afficher "Périmètre : ", P|Afficher "Aire : ", S')},{n:'Échange',c:T('Echange','A, B, C : entier','A ← 7|B ← 2|C ← A|A ← B|B ← C|Afficher A, " et ", B')}];
const EX5=[{n:'Admis ?',c:T('Resultat','m : réel','Lire m|Si m ≥ 10 Alors|  Afficher "Admis"|Sinon|  Afficher "Non admis"|FinSi')},{n:'Pair ?',c:T('Parite','N : entier','Lire N|Si N mod 2 = 0 Alors|  Afficher N, " est pair"|Sinon|  Afficher N, " est impair"|FinSi')}];
const EXM=[{n:'Mention',c:T('Mention','m : réel','Lire m|Si m ≥ 16 Alors|  Afficher "Excellent"|Sinon Si m ≥ 14 Alors|  Afficher "Bien"|Sinon Si m ≥ 10 Alors|  Afficher "Passable"|Sinon|  Afficher "Insuffisant"|FinSi')},{n:'Mauvais ordre',c:T('Mention','m : réel','Lire m|Si m ≥ 10 Alors|  Afficher "Passable"|Sinon Si m ≥ 14 Alors|  Afficher "Bien"|Sinon Si m ≥ 16 Alors|  Afficher "Excellent"|Sinon|  Afficher "Insuffisant"|FinSi')}];
const EX6=[{n:'Somme',c:T('Somme','i, S : entier','S ← 0|Pour i allant de 1 à 4 Faire|  S ← S + i|FinPour|Afficher S')},{n:'Table',c:T('Table','n, i, p : entier','Lire n|Pour i allant de 1 à 10 Faire|  p ← n × i|  Afficher n, " × ", i, " = ", p|FinPour')},{n:'Doubler',c:T('Doubler','x : entier','x ← 3|TantQue x < 50 Faire|  x ← x × 2|FinTantQue|Afficher x')}];
const V=(n,v)=>T(n,v,'').replace('\n  \nFin','\n  \nFin');
const DF4=[{a:'اكتب خوارزمية تقرأ N وتعرض ثلاثة أضعافه.',f:'Écris un algorithme qui lit N et affiche son triple.',c:V('Triple','N, T : entier'),s:T('Triple','N, T : entier','Lire N|T ← 3 × N|Afficher T'),t:[{i:[5],n:[15]},{i:[-4],n:[-12]}]},
{a:'اقرأ علامتين، ثم اعرض معدلهما. انتبه إلى القوسين.',f:'Lis deux notes, puis affiche leur moyenne. Attention aux parenthèses.',c:V('Moyenne','a, b, m : réel'),s:T('Moyenne','a, b, m : réel','Lire a|Lire b|m ← (a + b) / 2|Afficher m'),t:[{i:[12,15],n:[13.5]},{i:[8,10],n:[9]}]},
{a:'يأخذ عامل التوصيل 30 أوقية ثابتة، ثم 12 أوقية لكل كيلومتر. اقرأ المسافة واعرض الثمن.',f:'Un livreur prend 30 MRU fixes, puis 12 MRU par kilomètre. Lis la distance et affiche le prix.',c:V('Livraison','d, p : réel'),s:T('Livraison','d, p : réel','Lire d|p ← 30 + 12 × d|Afficher p'),t:[{i:[5],n:[90]},{i:[0],n:[30]},{i:[2.5],n:[60]}]},
{a:'حوّل عددا من الثواني إلى دقائق وثوان. مثال: 135 تعطي 2 ثم 15. استعمل div وmod.',f:'Convertis des secondes en minutes et secondes. Exemple : 135 donne 2 puis 15. Utilise div et mod.',c:V('Duree','t, mi, s : entier'),s:T('Duree','t, mi, s : entier','Lire t|mi ← t div 60|s ← t mod 60|Afficher mi, " min ", s, " s"'),t:[{i:[135],n:[2,15]},{i:[59],n:[0,59]}]}];
const DF5=[{a:'اقرأ عددا، واعرض "positif" إذا كان أكبر من 0، وإلا اعرض "négatif ou nul".',f:'Lis un nombre. Affiche "positif" s\'il est plus grand que 0, sinon "négatif ou nul".',c:V('Signe','x : réel'),s:T('Signe','x : réel','Lire x|Si x > 0 Alors|  Afficher "positif"|Sinon|  Afficher "négatif ou nul"|FinSi'),t:[{i:[5],t:'positif'},{i:[-3],t:'négatif ou nul'},{i:[0],t:'négatif ou nul'}]},
{a:'اقرأ عددين واعرض الأكبر.',f:'Lis deux nombres et affiche le plus grand.',c:V('Maximum','a, b : réel'),s:T('Maximum','a, b : réel','Lire a|Lire b|Si a > b Alors|  Afficher a|Sinon|  Afficher b|FinSi'),t:[{i:[4,9],n:[9],x:1},{i:[12,8],n:[12],x:1},{i:[6,6],n:[6],x:1}]},
{a:'الدخول إلى المتحف: مجاني لمن عمره أقل من 6، و10 أوقيات من 6 إلى 17، و30 من 18 فما فوق. اقرأ العمر واعرض الثمن.',f:'Musée : gratuit (0) avant 6 ans, 10 MRU de 6 à 17 ans, 30 MRU à partir de 18 ans. Lis l\'âge et affiche le prix.',c:V('Musee','age : entier'),s:T('Musee','age : entier','Lire age|Si age < 6 Alors|  Afficher 0|Sinon|  Si age < 18 Alors|    Afficher 10|  Sinon|    Afficher 30|  FinSi|FinSi'),t:[{i:[5],n:[0],x:1},{i:[6],n:[10],x:1},{i:[17],n:[10],x:1},{i:[18],n:[30],x:1}]},
{a:'اقرأ عددا صحيحا، واعرض "oui" إذا كان مضاعفا للعددين 2 و3 معا، وإلا "non".',f:'Lis un entier. Affiche "oui" s\'il est multiple de 2 et de 3, sinon "non".',c:V('Multiple','N : entier'),s:T('Multiple','N : entier','Lire N|Si N mod 2 = 0 et N mod 3 = 0 Alors|  Afficher "oui"|Sinon|  Afficher "non"|FinSi'),t:[{i:[12],t:'oui'},{i:[8],t:'non'},{i:[9],t:'non'}]},
{a:'بالصيغة Sinon Si: اقرأ سرعة الريح. اعرض "faible" إذا كانت أقل من 20، و"fort" من 20 إلى 49، و"tempête" من 50 فما فوق.',f:'Avec Sinon Si : lis la vitesse du vent. Affiche "faible" en dessous de 20, "fort" de 20 à 49 et "tempête" à partir de 50.',c:V('Vent','v : entier'),s:T('Vent','v : entier','Lire v|Si v < 20 Alors|  Afficher "faible"|Sinon Si v < 50 Alors|  Afficher "fort"|Sinon|  Afficher "tempête"|FinSi'),t:[{i:[19],t:'faible'},{i:[20],t:'fort'},{i:[49],t:'fort'},{i:[50],t:'tempête'}]}];
const DF6=[{a:'اعرض الأعداد من 1 إلى N.',f:'Affiche les nombres de 1 à N.',c:V('Liste','N, i : entier'),s:T('Liste','N, i : entier','Lire N|Pour i allant de 1 à N Faire|  Afficher i|FinPour'),t:[{i:[4],n:[1,2,3,4],x:1},{i:[1],n:[1],x:1}]},
{a:'احسب مجموع الأعداد من 1 إلى N، واعرضه مرة واحدة في النهاية.',f:'Calcule la somme des entiers de 1 à N. Affiche-la une seule fois, à la fin.',c:V('Somme','N, i, S : entier'),s:T('Somme','N, i, S : entier','Lire N|S ← 0|Pour i allant de 1 à N Faire|  S ← S + i|FinPour|Afficher S'),t:[{i:[4],n:[10],x:1},{i:[10],n:[55],x:1}]},
{a:'عندك 100 أوقية، وتدخر 30 كل أسبوع. اقرأ ثمن شيء واعرض عدد الأسابيع اللازمة. استعمل TantQue.',f:'Tu as 100 MRU et tu économises 30 MRU par semaine. Lis un prix et affiche le nombre de semaines nécessaires, avec TantQue.',c:V('Epargne','prix, s, n : entier'),s:T('Epargne','prix, s, n : entier','Lire prix|s ← 100|n ← 0|TantQue s < prix Faire|  s ← s + 30|  n ← n + 1|FinTantQue|Afficher n'),t:[{i:[250],n:[5],x:1},{i:[100],n:[0],x:1},{i:[101],n:[1],x:1}]},
{a:'اعرض قواسم N، من الأصغر إلى الأكبر. مثال: 6 تعطي 1 و2 و3 و6.',f:'Affiche les diviseurs de N, du plus petit au plus grand. Exemple : 6 donne 1, 2, 3 et 6.',c:V('Diviseurs','N, i : entier'),s:T('Diviseurs','N, i : entier','Lire N|Pour i allant de 1 à N Faire|  Si N mod i = 0 Alors|    Afficher i|  FinSi|FinPour'),t:[{i:[6],n:[1,2,3,6],x:1},{i:[7],n:[1,7],x:1}]}];
window.ALGO.defis=[DF4,DF5,DF6];window.ALGO.ex=[EX4,EX5,EX6,EXM];

// Un outil est refait quand la langue change
const faits=[],O={ordre,lisible,theme,algoM:e=>atelier(e,{ex:EXM}),imageProp,minuteur,motPasse,piege,mention,reseau,adresse,champs,algo4:e=>atelier(e,{ex:EX4}),algo5:e=>atelier(e,{ex:EX5}),algo6:e=>atelier(e,{ex:EX6}),defi4:e=>atelier(e,{defi:DF4}),defi5:e=>atelier(e,{defi:DF5}),defi6:e=>atelier(e,{defi:DF6})};
for(const k in O)OUTILS[k]=e=>{faits.push({e,k});O[k](e)};
document.getElementById('lg')?.addEventListener('click',()=>setTimeout(()=>{for(const f of faits){const n=f.e.cloneNode(false);f.e.replaceWith(n);f.e=n;O[f.k](n)}},0));
})();
