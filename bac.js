// Bac sur mesure : exercices et corrigés (moteur : epreuve.js)
(()=>{
const r=String.raw,KEY='ghaylani-bac';
const CHX=[['c','Nombres complexes'],['s','Suites numériques'],['','Fonctions'],['','Intégrales'],['','Logarithme'],['','Exponentielle'],['','Équations différentielles'],['','Probabilités']];
const TH={eq:['Équations dans ℂ','complexes'],ex:['Forme exponentielle et puissances','complexes'],en:['Ensembles de points','complexes'],ge:['Triangles et parallélogrammes','complexes'],mo:['Modules et suites géométriques','complexes'],cal:['Premiers termes','suites'],rec:['Récurrence','suites'],va:['Sens de variation','suites'],ag:['Suites arithmétiques et géométriques','suites'],li:['Limites','suites'],so:['Sommes','suites'],ad:['Suites adjacentes','suites']};
const TI={horner:'eq',p3:'eq',carre:'eq',alg:'eq',exp:'ex',pui:'ex',log:'ex',axe:'ex',med:'en',cer:'en',ray:'en',tri:'ge',par:'ge',pla:'ge',geo:'mo'};
// Barème proposé quand le sujet officiel ne donne que le total
const BA={2026:[.75,.25,.75,.5,.25,.75,.5,.5,.75,.5],2023:[.25,.75,.5,.5,.25,.5,.5,.25,.5,.5,.5],2020:[.5,.5,.5,.5,.5,.25,.5,.5,.75,.75,.5,.25],2019:[.5,.75,.5,.5,.25,.5,.5,.75,.5,.25],2018:[.5,.25,.5,.5,.5,.5,.25,.5,.5,.5,.5],2017:[.25,.5,.5,.5,.5,.25,.5,.5,.5,.5,.25,.25]};
// Sans logarithme : puissances de 2
const LN={2026:r`$\left(\sqrt2\right)^{21}\approx1\,448$ et $\left(\sqrt2\right)^{22}=2^{11}=2\,048$`,2024:r`$\left(2\sqrt2\right)^7\approx1\,448$ et $\left(2\sqrt2\right)^8=2^{12}=4\,096$`,2023:r`$\left(\sqrt2\right)^{21}\approx1\,448$ et $\left(\sqrt2\right)^{22}=2^{11}=2\,048$`};LN[2020]=LN[2017]=LN[2023];
const qcm=(t,a,ok,h,e)=>({t:t+`<ul class="abc">${a.map((x,i)=>`<li><b>${'ABC'[i]}</b><span>${x}</span></li>`).join('')}</ul>`,p:.5,h,s:`<b>Réponse ${ok}.</b> ${e}`});
const AC={2026:[0,['cal','rec','va','ag','li','so','so','so']],2025:[1,['cal','va','rec','va','ag','ag','li']],2024:[3,['cal','ag','ag','ad','ad','ad','ag']],2023:[2,['rec','va','li','li','rec','li']],2018:[4,['cal','li','li','va','li','li','li']]};
const SU={
2022:{of:3,pts:3,q:[
 {t:'Quelle serait la quantité de médicament présente dans le sang du patient au bout de $2$ min ?',p:1,h:'cal',s:r`Après $1$ min : $10\times0{,}8+1=9$ ml. Après $2$ min : $9\times0{,}8+1=8{,}2$ ml.`},
 {t:r`Justifier que, pour tout entier naturel $n$, $u_{n+1}=0{,}8\,u_n+1$.`,p:.5,h:'cal',s:r`En une minute, $20\,\%$ est éliminé : il reste $0{,}8\,u_n$. La machine ajoute $1$ ml, donc $u_{n+1}=0{,}8\,u_n+1$.`},
 {t:'Pour tout entier naturel $n$, on pose $v_n=u_n-5$.',q:[
  {t:'Démontrer que $(v_n)$ est une suite géométrique et la caractériser.',p:.5,h:'ag',s:r`$v_{n+1}=0{,}8\,u_n+1-5=0{,}8(u_n-5)=0{,}8\,v_n$ : raison $0{,}8$ et $v_0=10-5=5$.`},
  {t:'Exprimer $v_n$ puis $u_n$ en fonction de $n$.',p:.5,h:'ag',s:r`$v_n=5\times0{,}8^n$ et $u_n=5+5\times0{,}8^n$.`},
  {t:r`Calculer $\limn u_n$. Quelle interprétation peut-on en donner ?`,p:.5,h:'li',s:r`$-1<0{,}8<1$, donc $\lim0{,}8^n=0$ et $\lim u_n=5$. À long terme, il reste environ $5$ ml de médicament dans le sang.`}]}]},
2021:{of:1,pts:3,q:[
 qcm('La valeur de $u_3$ est',[r`$\dfrac{17}9$`,r`$\dfrac{16}9$`,r`$\dfrac{14}9$`],'C','cal',r`$u_2=2-0=2$ et $u_3=2-\dfrac29\times2=\dfrac{14}9$.`),
 qcm('La suite $(u_n)$ est',['croissante','décroissante','non monotone'],'C','va',r`$u_0=0<u_1=2$ et $u_2=2>u_3=\dfrac{14}9$ : elle augmente puis diminue.`),
 qcm('La suite $(v_n)$ est',['arithmétique','géométrique','ni arithmétique, ni géométrique'],'B','ag',r`$v_{n+1}=u_{n+2}-\dfrac13u_{n+1}=\dfrac23u_{n+1}-\dfrac29u_n=\dfrac23\left(u_{n+1}-\dfrac13u_n\right)=\dfrac23v_n$.`),
 qcm('Le terme général de $(v_n)$ est',[r`$2\times\left(\dfrac23\right)^n$`,r`$2+\dfrac{2n}3$`,r`$2-\left(\dfrac23\right)^n$`],'A','ag',r`$v_0=u_1-\dfrac13u_0=2$ et la raison est $\dfrac23$.`),
 qcm('La valeur de $S_n$ est',[r`$6-4\times\left(\dfrac23\right)^n$`,r`$\dfrac{(n+1)(n+6)}3$`,r`$2n-1+2\left(\dfrac23\right)^n$`],'A','so',r`$S_n=2\times\dfrac{1-\left(\frac23\right)^{n+1}}{1-\frac23}=6-6\left(\dfrac23\right)^{n+1}=6-4\left(\dfrac23\right)^n$.`),
 qcm('La suite $(v_n)$',['converge vers $0$','converge vers $1$','diverge'],'A','li',r`$-1<\dfrac23<1$, donc $\lim v_n=0$.`)]},
2020:{of:1,pts:2.5,ote:1,q:[
 qcm('La valeur de $x_5$ est',['$6$','$11$','$16$'],'B','cal',r`$x_n=\dfrac{2n^2+n}n=2n+1$, donc $x_5=11$.`),
 qcm('La limite de la suite $(u_n)$ est',['$0$',r`$\frac12$`,'$1$'],'A','li',r`$u_n=\dfrac1{2n+1}$, donc $\lim u_n=0$.`),
 qcm('La suite $(v_n)$ est une suite',['croissante','décroissante','non monotone'],'B','va',r`$\dfrac{v_{n+1}}{v_n}=\dfrac13<1$ et $v_n>0$.`),
 qcm('La suite $(x_n)$ est une suite',['arithmétique','géométrique','convergente'],'A','ag',r`$x_n=2n+1$ : raison $2$.`),
 qcm(r`La somme $v_1+v_2+\cdots+v_n$ est égale à`,[r`$\frac12\left(1-\left(\frac13\right)^{n+1}\right)$`,r`$\frac12\left(1-\left(\frac13\right)^n\right)$`,r`$\frac12\left(1-\left(\frac13\right)^{-1}\right)$`],'B','so',r`$n$ termes, premier terme $\dfrac13$ : $\dfrac13\times\dfrac{1-\left(\frac13\right)^n}{1-\frac13}=\dfrac12\left(1-\left(\dfrac13\right)^n\right)$.`)],
 i:r`On considère les deux suites $(u_n)$ et $(v_n)$ définies, pour tout entier naturel non nul $n$, par $u_n=\dfrac n{2n^2+n}$ et $v_n=\left(\dfrac13\right)^n$. Pour tout entier $n\geq1$, on pose $x_n=\dfrac1{u_n}$.<br>Une seule des réponses proposées est correcte. Aucune justification n'est demandée.`},
2019:{of:1,pts:2.5,ote:1,q:[
 qcm('La suite $(u_n)$ est',['arithmétique','géométrique','ni arithmétique, ni géométrique'],'C','ag',r`$u_0=0$, $u_1=3$, $u_2=10$ : ni différence constante, ni quotient constant.`),
 qcm('La suite $(u_n)$ est',['convergente','divergente','bornée'],'B','li',r`$\lim3^n=+\infty$, donc $\lim u_n=+\infty$.`),
 qcm(r`Si $S_n=u_0+\cdots+u_n$, alors $S_n=$`,[r`$\frac{3^{n+1}-1}2+\frac{(n+1)(n-2)}2$`,r`$\frac{1-3^{n+1}}{-2}+\frac{(n+1)(n-1)}2$`,r`$\frac{1-3^{n+1}}2+\frac{(n+1)(n-2)}2$`],'A','so',r`$\sum3^k=\dfrac{3^{n+1}-1}2$ et $\sum(k-1)=\dfrac{(n+1)(-1+n-1)}2=\dfrac{(n+1)(n-2)}2$.`),
 qcm('Le terme général de $(v_n)$ est',[r`$v_n=2\times3^n+1$`,r`$v_n=2\times3^n+2n+1$`,r`$v_n=3^n+1$`],'A','cal',r`$u_{n+1}-u_n=3^{n+1}-3^n+1=2\times3^n+1$.`),
 qcm(r`Le plus petit entier naturel $n$ tel que $v_n\geq2019$ est`,['$n=6$','$n=7$','$n=8$'],'B','cal',r`Il faut $3^n\geq1009$. Or $3^6=729$ et $3^7=2187$.`)],
 i:r`Soit $(u_n)$ la suite définie par $u_n=3^n+n-1$ ; on pose $v_n=u_{n+1}-u_n$.<br>Une seule des réponses proposées est correcte. Aucune justification n'est demandée.`},
2017:{pts:5,i:r`On considère la suite $(U_n)$ définie par $U_0=0$, $U_1=1$ et, pour tout $n\in\mathbb N$, $U_{n+2}=5U_{n+1}-6U_n$.`,q:[
 {t:'Calculer $U_2$ et $U_3$.',p:.5,h:'cal',s:r`$U_2=5-0=5$ et $U_3=25-6=19$.`},
 {t:'On pose, pour tout $n$, $V_n=U_{n+1}-2U_n$ et $W_n=U_{n+1}-3U_n$.',q:[
  {t:'Montrer que $(V_n)$ est géométrique. Préciser sa raison et son premier terme.',p:1,h:'ag',s:r`$V_{n+1}=5U_{n+1}-6U_n-2U_{n+1}=3(U_{n+1}-2U_n)=3V_n$ : raison $3$ et $V_0=1$.`},
  {t:'Montrer que $(W_n)$ est géométrique. Préciser sa raison et son premier terme.',p:.75,h:'ag',s:r`$W_{n+1}=5U_{n+1}-6U_n-3U_{n+1}=2(U_{n+1}-3U_n)=2W_n$ : raison $2$ et $W_0=1$.`}]},
 {t:'Expression de $U_n$.',q:[
  {t:'Exprimer $V_n$ et $W_n$ en fonction de $n$.',p:.5,h:'ag',s:'$V_n=3^n$ et $W_n=2^n$.'},
  {t:'Calculer $V_n-W_n$ et en déduire $U_n$ en fonction de $n$.',p:.5,h:'ag',s:'$V_n-W_n=-2U_n+3U_n=U_n$, donc $U_n=3^n-2^n$.'},
  {t:r`Calculer $\limn U_n$.`,p:.75,h:'li',s:r`$U_n=3^n\left(1-\left(\dfrac23\right)^n\right)$. $\lim3^n=+\infty$ et $\lim\left(\dfrac23\right)^n=0$, donc $\lim U_n=+\infty$.`}]},
 {t:r`Exprimer $S_n=U_0+U_1+\cdots+U_n$ en fonction de $n$.`,p:1,h:'so',s:r`$S_n=\dfrac{3^{n+1}-1}2-\left(2^{n+1}-1\right)=\dfrac{3^{n+1}+1}2-2^{n+1}$.`}]}};
const num=p=>typeof p==='number'?p:+String(p).replace(',','.');
const feuilles=q=>q.flatMap(x=>x.q||[x]);
const clone=q=>q.map(x=>({...x,q:x.q&&clone(x.q)}));
function exo(y,k){
  let b;
  if(k==='c'){const o=BAC.find(x=>x.y===y);b={...o,q:clone(o.q),nom:'Nombres complexes',of:o.ex,prop:!!BA[y]};feuilles(b.q).forEach((f,i)=>{f.p=num(BA[y]?BA[y][i]:f.p);f.h=TI[f.i];if(f.i==='log')f.s+=`<br><b>Sans $\\ln$ :</b> ${LN[y]}.`})}
  else if(AC[y]){const o=CHAPS.find(c=>c.id==='suites').type[AC[y][0]];b={...o,q:clone(o.q),fig:null,svg:null,nom:'Suites numériques'};feuilles(b.q).forEach((f,i)=>{f.p=num(f.p);f.h=AC[y][1][i]})}
  else{const o=SU[y];b={...o,intro:o.i,q:clone(o.q),nom:'Suites numériques'};if(!o.i){const h=SUJETS.find(x=>x.y===y).e.find(e=>e.n===o.of).h;b.intro=h.slice(0,h.search(/<(ol|div)/)).replace(/ ?<br> ?Pour chacune.*$/,'<br>Une seule des réponses proposées est correcte. Aucune justification n\'est demandée.')}}
  feuilles(b.q).forEach((f,i)=>f.k=k+i);b.tot=feuilles(b.q).reduce((a,f)=>a+f.p,0);return b}
const AN=BAC.map(b=>b.y),so=x=>`<p class="so">${x}</p>`;
const montre=EPREUVE({id:'bac',cle:KEY,mot:'باك',titre:'باك على قدر ما درست',sous:'لا تنتظر نهاية البرنامج. اختبر نفسك الآن في الدروس التي أنهيتها.',jour:'على ورقة، كما في يوم الباك.',reprise:'عندك باك لم يكتمل:',chx:CHX,ans:AN,min:12,
 exos:(y,C)=>C.map(k=>{const b=exo(y,k);b.src=so(b.of?`من باك D <bdi>${y}</bdi> الرسمي`:'تمرين من الأكاديمية على نمط الباك')+(b.prop?so('توزيع النقاط على الأسئلة مقترح من الأكاديمية'):'')+(b.ote?so('حذفنا سؤال اللوغاريتم لأنه لم يدرس بعد'):'');return b}),
 th:TH,classe:'7D',carte:y=>`<b>${y}</b>`,calcul:'النقطة تحسب على الدروس المختارة فقط. نضيف الدروس الباقية كلما تقدمتم في القسم.',choisis:'اختر السنة',tous:'كل السنوات',essaie:'جرب باك',encore:'جيد جدا. راجع نقاط الضعف ثم جرب سنة أخرى.',
 acces:['حسابك مفعل: كل السنوات مفتوحة لك.','طلبك عند الأستاذ. إلى أن يوافق، فتحنا لك باك 2025 هدية.','باك 2026 مفتوح للجميع. ولبقية السنوات سجل مجانا.'],
 offre:'الحساب مجاني. تجد فيه حلول كل السنوات، ونتائج فروضك، وحلول الدفاتر.',liens:'<a class="btn b2" href="#sujets">المواضيع الكاملة</a>'});
window.BACM={montre,exo,AN,
 t:{'باك على قدر ما درست':'Un Bac à ta mesure','لا تنتظر نهاية البرنامج. اختبر نفسك الآن في الدروس التي أنهيتها.':'N\'attends pas la fin du programme. Teste-toi maintenant sur les chapitres terminés.','حل الموضوع بالعداد':'Fais le sujet avec le chronomètre','على ورقة، كما في يوم الباك.':'Sur une feuille, comme le jour du Bac.','افتح الحل وصحح لنفسك':'Ouvre le corrigé et corrige-toi','سؤالا بعد سؤال، مع سلم التنقيط.':'Question par question, avec le barème.','اعرف نقطتك من 20':'Découvre ta note sur 20','والدرس الذي عليك مراجعته.':'Et le chapitre à revoir.','عندك باك لم يكتمل:':'Tu as un sujet non terminé :','أكمل':'Continuer','ألغه':'Annuler','ما الدروس التي أنهيتها؟':'Quels chapitres as-tu terminés ?','قريبا':'bientôt','النقطة تحسب على الدروس المختارة فقط. نضيف الدروس الباقية كلما تقدمتم في القسم.':'La note porte seulement sur les chapitres choisis. Les autres seront ajoutés au fil de l\'année.','اختر السنة':'Choisis l\'année','ابدأ':'Commencer','للمسجلين':'inscrits','حسابك مفعل: كل السنوات مفتوحة لك.':'Ton compte est actif : toutes les années te sont ouvertes.','طلبك عند الأستاذ. إلى أن يوافق، فتحنا لك باك 2025 هدية.':'Ta demande est chez le professeur. En attendant, le Bac 2025 t\'est offert.','باك 2026 مفتوح للجميع. ولبقية السنوات سجل مجانا.':'Le Bac 2026 est ouvert à tous. Pour les autres années, inscris-toi gratuitement.','المواضيع الكاملة':'Sujets complets','باك':'Bac','حل على ورقة. الحل يظهر بعد أن تنتهي.':'Travaille sur une feuille. Le corrigé apparaît à la fin.','توقف':'Pause','تابع':'Reprendre','انتهيت':'J\'ai fini','انتهيت، أريد الحل':'J\'ai fini, je veux le corrigé','مجموع النقاط:':'Total des points :','، ثم نحوله إلى 20.':', ramené ensuite sur 20.','من باك D':'Bac D','الرسمي':', sujet officiel','تمرين من الأكاديمية على نمط الباك':'Exercice de l\'Académie, type Bac','توزيع النقاط على الأسئلة مقترح من الأكاديمية':'Barème par question proposé par l\'Académie','حذفنا سؤال اللوغاريتم لأنه لم يدرس بعد':'La question sur le logarithme a été retirée : chapitre pas encore étudié','انتهى الوقت':'Temps écoulé','أحسنت، أنهيت الموضوع':'Bravo, sujet terminé','ورقتك جاهزة للتصحيح.':'Ta copie est prête à être corrigée.','بقيت موافقة الأستاذ':'En attente du professeur','سجل مجانا لترى الحل ونقطتك':'Inscris-toi gratuitement pour voir le corrigé et ta note','عملك محفوظ هنا. عندما يوافق الأستاذ على طلبك، ادخل إلى حسابك ثم ارجع لتكمل التصحيح.':'Ton travail est gardé ici. Quand le professeur aura accepté ta demande, connecte-toi puis reviens terminer la correction.','الحساب مجاني. تجد فيه حلول كل السنوات، ونتائج فروضك، وحلول الدفاتر.':'Le compte est gratuit : corrigés de toutes les années, notes de tes devoirs et solutions des cahiers.','تحقق من حسابي':'Vérifier mon compte','رجوع':'Retour','عملك محفوظ على هذا الهاتف، فلن تعيده من البداية.':'Ton travail est gardé sur ce téléphone : tu ne recommenceras pas.','صحح لنفسك':'Corrige-toi','قارن ورقتك بالحل، ثم اضغط على ما يناسب كل سؤال.':'Compare ta copie au corrigé, puis choisis pour chaque question.','كاملة':'Juste','ناقصة':'Incomplet','خطأ':'Faux','أظهر نقطتي':'Voir ma note','أظهر الشكل':'Voir la figure','نقطتك':'Ta note','ممتاز. أنت جاهز في هذه الدروس.':'Excellent. Tu es prêt sur ces chapitres.','جيد جدا. راجع نقاط الضعف ثم جرب سنة أخرى.':'Très bien. Revois tes points faibles, puis essaie une autre année.','فوق المعدل. المراجعة المركزة سترفع نقطتك.':'Au-dessus de la moyenne. Une révision ciblée fera monter ta note.','هذه بداية. راجع الدروس أدناه ثم أعد المحاولة.':'C\'est un début. Revois les points ci-dessous, puis recommence.','راجع هذا أولا':'À revoir en premier','لا توجد نقطة ضعف ظاهرة. واصل هكذا.':'Pas de point faible visible. Continue ainsi.','ارجع إلى الحل':'Revoir le corrigé','كل السنوات':'Toutes les années','ابدأ بباك 2026':'Commencer par le Bac 2026','أنهيت الأعداد المركبة والمتتاليات فقط؟ يكفي. اختبر نفسك بالعداد، واعرف نقطتك من 20.':'Tu as fini seulement les complexes et les suites ? Cela suffit. Teste-toi avec le chronomètre et découvre ta note sur 20.'},
 r:[[/^جرب باك (\d+)$/,'Essayer le Bac $1']]};
})();
