// Chapitre 2 du cahier 7D : suites numériques
(window.CHAPS??=[]).push({id:'suites',cl:'7D',cahier:'7d',rang:1,fr:'Suites numériques',ar:'قسم 7D، الفصل الثاني',arf:'Classe de 7D, chapitre 2',
cours:[
{id:'def',fr:'Définir et étudier une suite',ar:'المتتالية قائمة مرتبة من الأعداد. إما أن نحسب كل حد مباشرة من رتبته n، وإما أن نحسبه من الحد الذي قبله.',arf:'Une suite est une liste ordonnée de nombres. On calcule un terme soit directement avec son rang n, soit à partir du terme précédent.',b:[
 {t:'Deux façons de définir une suite',h:'<b>Formule explicite</b> : $U_n=f(n)$.<br><b>Relation de récurrence</b> : on donne $U_0$ et $U_{n+1}=f(U_n)$.'},
 {t:'Vocabulaire',h:'<table><tr><th>Suite</th><th>Pour tout $n$</th></tr><tr><td>croissante</td><td>$U_{n+1}\\geq U_n$</td></tr><tr><td>décroissante</td><td>$U_{n+1}\\leq U_n$</td></tr><tr><td>majorée par $M$</td><td>$U_n\\leq M$</td></tr><tr><td>minorée par $m$</td><td>$U_n\\geq m$</td></tr><tr><td>bornée</td><td>$m\\leq U_n\\leq M$</td></tr></table>'},
 {t:'Méthode : sens de variation',h:'Étudier le signe de $U_{n+1}-U_n$.<br>Si $U_n>0$, on peut comparer $\\dfrac{U_{n+1}}{U_n}$ à $1$.<br>Si $U_n=f(n)$, utiliser les variations de $f$ sur $[0\\pv+\\infty[$.'},
 {k:1,t:'$U_n=\\dfrac n{n+1}$. Montrer que $(U_n)$ est croissante et bornée.',h:'$U_{n+1}-U_n=\\dfrac{n+1}{n+2}-\\dfrac n{n+1}=\\dfrac1{(n+1)(n+2)}>0$ : elle est croissante.<br>$0\\leq n<n+1$, donc $0\\leq U_n<1$ : elle est bornée.'}]},
{id:'rec',fr:'Raisonnement par récurrence',ar:'مثل صف من قطع الدومينو: إذا سقطت الأولى، وكانت كل قطعة تُسقط التي بعدها، سقطت كلها. لا تنسَ كتابة الخلاصة.',arf:'Comme une rangée de dominos : si le premier tombe et si chacun fait tomber le suivant, tous tombent. N\'oublie pas d\'écrire la conclusion.',b:[
 {t:'Méthode',h:'Pour montrer qu\'une propriété $P(n)$ est vraie pour tout $n\\geq n_0$ :<br><b>Initialisation</b> : vérifier que $P(n_0)$ est vraie.<br><b>Hérédité</b> : supposer $P(n)$ vraie pour un entier $n\\geq n_0$, et démontrer $P(n+1)$.<br><b>Conclusion</b> : $P(n)$ est vraie pour tout $n\\geq n_0$.'},
 {k:1,t:'$U_0=1$ et $U_{n+1}=2U_n+1$. Montrer que, pour tout $n\\in\\mathbb N$, $U_n=2^{n+1}-1$.',h:'<b>Initialisation</b> : $2^1-1=1=U_0$.<br><b>Hérédité</b> : si $U_n=2^{n+1}-1$, alors $U_{n+1}=2(2^{n+1}-1)+1=2^{n+2}-1$.<br><b>Conclusion</b> : $U_n=2^{n+1}-1$ pour tout $n\\in\\mathbb N$.'}]},
{id:'ag',fr:'Suites arithmétiques et géométriques',ar:'الحسابية: نضيف العدد نفسه في كل مرة. الهندسية: نضرب في العدد نفسه في كل مرة. وعدد الحدود من الرتبة p إلى الرتبة n هو \u2066n − p + 1\u2069.',arf:'Arithmétique : on ajoute toujours le même nombre. Géométrique : on multiplie toujours par le même nombre. Du rang p au rang n, il y a n − p + 1 termes.',b:[
 {t:'Suite arithmétique de raison $r$',h:'$$U_{n+1}=U_n+r\\qquad U_n=U_p+(n-p)r$$$$U_p+\\dots+U_n=(n-p+1)\\times\\frac{U_p+U_n}2$$$a$, $b$, $c$ sont trois termes consécutifs si $a+c=2b$.'},
 {t:'Suite géométrique de raison $q$',h:'$$U_{n+1}=q\\,U_n\\qquad U_n=U_p\\times q^{n-p}$$$$U_p+\\dots+U_n=U_p\\times\\frac{1-q^{n-p+1}}{1-q}\\quad(q\\neq1)$$$a$, $b$, $c$ sont trois termes consécutifs si $ac=b^2$.'},
 {k:1,t:'$(U_n)$ est arithmétique, $U_0=3$ et $r=4$. Calculer $S=U_0+U_1+\\dots+U_{20}$.',h:'$U_{20}=3+20\\times4=83$. Il y a $21$ termes.<br>$S=21\\times\\dfrac{3+83}2=903$.'},
 {t:'Méthode : suite auxiliaire',h:'Pour $U_{n+1}=aU_n+b$ avec $a\\neq1$, on résout $\\ell=a\\ell+b$, puis on pose $V_n=U_n-\\ell$. La suite $(V_n)$ est géométrique de raison $a$.'},
 {k:1,t:'$U_0=1$, $U_{n+1}=\\frac12U_n+3$ et $V_n=U_n-6$. Montrer que $(V_n)$ est géométrique, puis exprimer $U_n$ en fonction de $n$.',h:'$V_{n+1}=\\frac12U_n+3-6=\\frac12(U_n-6)=\\frac12V_n$ : raison $\\frac12$ et $V_0=-5$.<br>$V_n=-5\\left(\\frac12\\right)^n$, donc $U_n=6-5\\left(\\frac12\\right)^n$.'}]},
{id:'lim',fr:'Limite d\'une suite',ar:'نسأل: إلى أين تتجه الحدود عندما يكبر n؟ إن اقتربت من عدد واحد فالمتتالية متقاربة، وإلا فهي متباعدة.',arf:'On se demande vers quoi vont les termes quand n devient grand. S\'ils s\'approchent d\'un seul nombre, la suite converge ; sinon, elle diverge.',b:[
 {t:'Limites de référence',h:'<table><tr><th>Raison $q$</th><th>Limite de $q^n$</th></tr><tr><td>$-1<q<1$</td><td>$0$</td></tr><tr><td>$q=1$</td><td>$1$</td></tr><tr><td>$q>1$</td><td>$+\\infty$</td></tr><tr><td>$q\\leq-1$</td><td>pas de limite</td></tr></table>$\\limn n^\\alpha=+\\infty$ si $\\alpha>0$, et $0$ si $\\alpha<0$.'},
 {t:'Convergence',h:'Toute suite <b>croissante et majorée</b> converge.<br>Toute suite <b>décroissante et minorée</b> converge.<br>Ce théorème prouve que la limite existe, mais il ne donne pas sa valeur.'},
 {t:'Comparaison',h:'<b>Gendarmes</b> : si $V_n\\leq U_n\\leq W_n$ et $\\lim V_n=\\lim W_n=\\ell$, alors $\\lim U_n=\\ell$.<br>Si $|U_n-\\ell|\\leq V_n$ et $\\lim V_n=0$, alors $\\lim U_n=\\ell$.<br>Si $U_n\\geq V_n$ et $\\lim V_n=+\\infty$, alors $\\lim U_n=+\\infty$.'},
 {k:1,t:'Calculer la limite de $U_n=2+\\dfrac{\\cos n}n$, pour $n\\geq1$.',h:'$-1\\leq\\cos n\\leq1$, donc $2-\\dfrac1n\\leq U_n\\leq2+\\dfrac1n$. D\'après le théorème des gendarmes, $\\lim U_n=2$.'}]},
{id:'f',fr:'Suites $U_{n+1}=f(U_n)$',ar:'على الرسم: نصعد من الحد إلى المنحنى، ثم نذهب أفقيًا إلى المستقيم \u2066y = x\u2069، ونعيد. اضغط «الحد التالي» وانظر إلى أين تتجه المتتالية.',arf:'Sur le dessin : on monte du terme jusqu\'à la courbe, puis on va à l\'horizontale jusqu\'à la droite y = x, et on recommence. Touche « Terme suivant » et regarde où va la suite.',anim:'escalier',b:[
 {t:'Théorème',h:'Si $(U_n)$ converge vers $\\ell$ et si $f$ est continue en $\\ell$, alors $\\ell=f(\\ell)$.<br>On démontre <b>d\'abord</b> que la suite converge, puis on résout $\\ell=f(\\ell)$.'},
 {k:1,t:'$U_0=1$ et $U_{n+1}=\\sqrt{U_n+2}$. Montrer que $0\\leq U_n\\leq2$, que $(U_n)$ est croissante, puis trouver sa limite.',h:'<b>Encadrement</b> : $0\\leq U_0\\leq2$. Si $0\\leq U_n\\leq2$, alors $2\\leq U_n+2\\leq4$, donc $\\sqrt2\\leq U_{n+1}\\leq2$.<br><b>Variation</b> : $U_{n+1}-U_n=\\dfrac{(2-U_n)(1+U_n)}{\\sqrt{U_n+2}+U_n}\\geq0$.<br><b>Limite</b> : croissante et majorée, elle converge vers $\\ell\\geq0$ avec $\\ell^2-\\ell-2=0$, donc $\\ell=2$.'}]},
{id:'adj',fr:'Suites adjacentes',ar:'متتاليتان تسيران كل منهما نحو الأخرى: واحدة تصعد والأخرى تنزل، والفرق بينهما يؤول إلى 0. لهما النهاية نفسها.',arf:'Deux suites qui vont l\'une vers l\'autre : l\'une monte, l\'autre descend, et leur écart tend vers 0. Elles ont la même limite.',b:[
 {t:'Définition',h:'$(U_n)$ et $(V_n)$ sont adjacentes si l\'une est croissante, l\'autre décroissante et $\\limn(V_n-U_n)=0$.'},
 {t:'Théorème',h:'Deux suites adjacentes convergent vers la même limite $\\ell$. Si $(U_n)$ est croissante, alors $U_n\\leq\\ell\\leq V_n$ pour tout $n$.'},
 {k:1,t:'Pour $n\\geq1$ : $U_n=1-\\dfrac1n$ et $V_n=1+\\dfrac1{n^2}$. Montrer que ces suites sont adjacentes.',h:'Les suites $\\frac1n$ et $\\frac1{n^2}$ sont décroissantes : $(U_n)$ est croissante et $(V_n)$ est décroissante.<br>$V_n-U_n=\\dfrac1{n^2}+\\dfrac1n\\to0$. Elles sont adjacentes, de limite commune $1$.'}]}],
qcm:[
{s:'def',q:'$U_0=2$ et $U_{n+1}=3U_n-1$. Alors $U_2$ est égal à :',a:['$5$','$14$','$41$'],r:1,e:'$U_1=3\\times2-1=5$, puis $U_2=3\\times5-1=14$.'},
{s:'def',q:'La suite $U_n=(-1)^n$ est :',a:['croissante','décroissante','bornée, mais pas monotone'],r:2,e:'Ses termes sont $1$, $-1$, $1$, $-1$… et $-1\\leq U_n\\leq1$.'},
{s:'rec',q:'Dans l\'hérédité, on suppose $P(n)$ vraie et on démontre :',a:['$P(n+1)$','$P(n_0)$','$P(n-1)$'],r:0,e:'$P(n_0)$ est l\'initialisation. L\'hérédité fait passer du rang $n$ au rang $n+1$.'},
{s:'ag',q:'$(U_n)$ est arithmétique, $U_3=10$ et $U_8=25$. Sa raison est :',a:['$5$','$3$','$15$'],r:1,e:'$U_8-U_3=(8-3)r$, donc $15=5r$ et $r=3$.'},
{s:'ag',q:'$1+2+2^2+\\dots+2^{10}$ est égal à :',a:['$2^{10}-1$','$2^{11}$','$2^{11}-1$'],r:2,e:'Il y a $11$ termes : $\\frac{1-2^{11}}{1-2}=2^{11}-1$.'},
{s:'ag',q:'$4$, $x$ et $9$ sont trois termes consécutifs d\'une suite géométrique à termes positifs. Alors $x$ est égal à :',a:['$6{,}5$','$6$','$36$'],r:1,e:'$x^2=4\\times9=36$ et $x>0$, donc $x=6$.'},
{s:'lim',q:'$\\limn\\dfrac{3n^2+1}{n^2+2n}$ est égale à :',a:['$+\\infty$','$0$','$3$'],r:2,e:'On garde les termes de plus haut degré : $\\frac{3n^2}{n^2}=3$.'},
{s:'lim',q:'La suite $U_n=\\left(-\\frac34\\right)^n$ :',a:['converge vers $0$','n\'a pas de limite','tend vers $-\\infty$'],r:0,e:'$-1<-\\frac34<1$, donc $\\lim q^n=0$, même si les signes alternent.'},
{s:'f',q:'$(U_n)$ est à termes positifs, elle converge et $U_{n+1}=\\sqrt{3U_n+4}$. Sa limite est :',a:['$1$','$4$','$3$'],r:1,e:'$\\ell^2-3\\ell-4=0$ donne $\\ell=4$ ou $\\ell=-1$. Comme $\\ell\\geq0$, $\\ell=4$.'},
{s:'adj',q:'$(U_n)$ est croissante et $(V_n)$ est décroissante. Pour qu\'elles soient adjacentes, il faut encore :',a:['$\\limn(V_n-U_n)=0$','$V_n\\geq0$','$(V_n)$ majorée'],r:0,e:'C\'est la troisième condition de la définition.'}],
type:[
{n:'L\'inverse d\'une suite',pts:'5 points',intro:'On considère la suite $(U_n)$ définie par $U_0=1$ et, pour tout $n\\in\\mathbb N$, $U_{n+1}=\\dfrac{U_n}{1+3U_n}$.',q:[
 {t:'Étude de $(U_n)$.',q:[
  {t:'Calculer $U_1$ et $U_2$.',p:'0,5',i:'Remplacer $U_n$ par sa valeur dans la formule.',s:'$U_1=\\dfrac14$ et $U_2=\\dfrac{\\frac14}{1+\\frac34}=\\dfrac17$.'},
  {t:'Montrer par récurrence que, pour tout $n$, $U_n>0$.',p:'0,5',i:'Le quotient de deux nombres positifs est positif.',s:'$U_0=1>0$. Si $U_n>0$, alors $1+3U_n>0$, donc $U_{n+1}>0$. La propriété est vraie pour tout $n$.'},
  {t:'Étudier le sens de variation de $(U_n)$. Est-elle convergente ?',p:'0,75',i:'Calculer $U_{n+1}-U_n$ et réduire au même dénominateur.',s:'$U_{n+1}-U_n=\\dfrac{-3U_n^2}{1+3U_n}<0$ : $(U_n)$ est décroissante. Elle est minorée par $0$, donc elle converge.'}]},
 {t:'On pose, pour tout $n$, $V_n=\\dfrac1{U_n}$.',q:[
  {t:'Montrer que $(V_n)$ est arithmétique. Préciser sa raison et son premier terme.',p:'0,75',i:'Écrire $V_{n+1}=\\dfrac{1+3U_n}{U_n}$.',s:'$V_{n+1}=\\dfrac1{U_n}+3=V_n+3$ : raison $3$ et $V_0=1$.'},
  {t:'Exprimer $V_n$, puis $U_n$, en fonction de $n$. Calculer $\\limn U_n$.',p:'0,75',i:'$V_n=V_0+nr$.',s:'$V_n=3n+1$ et $U_n=\\dfrac1{3n+1}$, donc $\\lim U_n=0$.'}]},
 {t:'Calcul de sommes.',q:[
  {t:'Exprimer $S_n=V_0+V_1+\\dots+V_n$ en fonction de $n$.',p:'0,5',i:'Il y a $n+1$ termes.',s:'$S_n=(n+1)\\times\\dfrac{1+3n+1}2=\\dfrac{(n+1)(3n+2)}2$.'},
  {t:'Montrer que, pour tout $k$, $U_kU_{k+1}=\\dfrac13\\left(U_k-U_{k+1}\\right)$.',p:'0,5',i:'Utiliser le calcul de la question 1.c).',s:'$U_k-U_{k+1}=\\dfrac{3U_k^2}{1+3U_k}=3U_k\\times\\dfrac{U_k}{1+3U_k}=3U_kU_{k+1}$.'},
  {t:'En déduire $T_n=U_0U_1+U_1U_2+\\dots+U_nU_{n+1}$ en fonction de $n$, puis $\\limn T_n$.',p:'0,75',i:'Dans la somme, les termes se simplifient deux à deux.',s:'$T_n=\\dfrac13(U_0-U_{n+1})=\\dfrac13\\left(1-\\dfrac1{3n+4}\\right)=\\dfrac{n+1}{3n+4}$, donc $\\lim T_n=\\dfrac13$.'}]}]},
{n:'Une fonction homographique',pts:'5 points',intro:'On considère la suite $(U_n)$ définie par $U_0=2$ et, pour tout $n\\in\\mathbb N$, $U_{n+1}=\\dfrac{5U_n-3}{U_n+1}$.',q:[
 {t:'Calculer $U_1$ et $U_2$.',p:'0,5',i:'$U_1=f(U_0)$ et $U_2=f(U_1)$.',s:'$U_1=\\dfrac73$ et $U_2=\\dfrac{\\frac{35}3-3}{\\frac73+1}=\\dfrac{26}{10}=\\dfrac{13}5$.'},
 {t:'Soit $f$ la fonction définie sur $[1\\pv3]$ par $f(x)=\\dfrac{5x-3}{x+1}$.',q:[
  {t:'Montrer que $f$ est croissante sur $[1\\pv3]$. Calculer $f(1)$ et $f(3)$.',p:'0,5',i:'Calculer $f\'(x)$.',s:'$f\'(x)=\\dfrac{5(x+1)-(5x-3)}{(x+1)^2}=\\dfrac8{(x+1)^2}>0$. $f(1)=1$ et $f(3)=3$.'},
  {t:'Montrer par récurrence que, pour tout $n$, $1<U_n<3$.',p:'0,75',i:'$f$ est strictement croissante : elle conserve l\'ordre.',s:'$1<U_0<3$. Si $1<U_n<3$, alors $f(1)<f(U_n)<f(3)$, donc $1<U_{n+1}<3$.'},
  {t:'Montrer que $(U_n)$ est croissante, puis qu\'elle converge.',p:'0,75',i:'Factoriser $-x^2+4x-3$.',s:'$U_{n+1}-U_n=\\dfrac{(U_n-1)(3-U_n)}{U_n+1}>0$ : $(U_n)$ est croissante. Elle est majorée par $3$, donc elle converge.'}]},
 {t:'On pose, pour tout $n$, $V_n=\\dfrac{U_n-3}{U_n-1}$.',q:[
  {t:'Montrer que $(V_n)$ est géométrique. Préciser sa raison et son premier terme.',p:'1',i:'Calculer séparément $U_{n+1}-3$ et $U_{n+1}-1$.',s:'$U_{n+1}-3=\\dfrac{2(U_n-3)}{U_n+1}$ et $U_{n+1}-1=\\dfrac{4(U_n-1)}{U_n+1}$, donc $V_{n+1}=\\dfrac12V_n$. $V_0=-1$.'},
  {t:'Exprimer $V_n$ en fonction de $n$, puis montrer que $U_n=\\dfrac{3\\times2^n+1}{2^n+1}$.',p:'1',i:'De $V_n(U_n-1)=U_n-3$, tirer $U_n$.',s:'$V_n=-\\dfrac1{2^n}$ et $U_n=\\dfrac{3-V_n}{1-V_n}=\\dfrac{3+\\frac1{2^n}}{1+\\frac1{2^n}}=\\dfrac{3\\times2^n+1}{2^n+1}$.'},
  {t:'Calculer $\\limn U_n$.',p:'0,5',i:'$\\limn V_n=0$.',s:'$\\lim V_n=0$, donc $\\lim U_n=\\dfrac{3-0}{1-0}=3$.'}]}]},
{n:'Avec une racine carrée',pts:'5 points',intro:'On considère la suite $(U_n)$ définie par $U_0=0$ et, pour tout $n\\in\\mathbb N$, $U_{n+1}=\\sqrt{2U_n+3}$.',q:[
 {t:'Étude de $(U_n)$.',q:[
  {t:'Montrer par récurrence que, pour tout $n$, $0\\leq U_n\\leq3$.',p:'0,75',i:'Partir de $0\\leq U_n\\leq3$ et construire $2U_n+3$.',s:'$0\\leq U_0\\leq3$. Si $0\\leq U_n\\leq3$, alors $3\\leq2U_n+3\\leq9$, donc $\\sqrt3\\leq U_{n+1}\\leq3$ et $0\\leq U_{n+1}\\leq3$.'},
  {t:'Montrer que $(U_n)$ est croissante.',p:'0,75',i:'Multiplier par l\'expression conjuguée.',s:'$U_{n+1}-U_n=\\dfrac{2U_n+3-U_n^2}{\\sqrt{2U_n+3}+U_n}=\\dfrac{(3-U_n)(1+U_n)}{\\sqrt{2U_n+3}+U_n}\\geq0$.'},
  {t:'En déduire que $(U_n)$ converge et calculer sa limite.',p:'0,75',i:'Résoudre $\\ell=\\sqrt{2\\ell+3}$ avec $\\ell\\geq0$.',s:'Croissante et majorée par $3$, elle converge vers $\\ell\\in[0\\pv3]$. $\\ell^2-2\\ell-3=0$ donne $\\ell=3$ ou $\\ell=-1$, donc $\\ell=3$.'}]},
 {t:'On étudie la vitesse de convergence.',q:[
  {t:'Montrer que, pour tout $n$, $3-U_{n+1}=\\dfrac{2(3-U_n)}{3+U_{n+1}}$.',p:'0,75',i:'$(3-U_{n+1})(3+U_{n+1})=9-U_{n+1}^2$.',s:'$(3-U_{n+1})(3+U_{n+1})=9-(2U_n+3)=2(3-U_n)$. On divise par $3+U_{n+1}>0$.'},
  {t:'En déduire que $0\\leq3-U_{n+1}\\leq\\dfrac23(3-U_n)$, puis que $0\\leq3-U_n\\leq3\\left(\\dfrac23\\right)^n$.',p:'1',i:'$3+U_{n+1}\\geq3$, puis raisonner par récurrence.',s:'$3+U_{n+1}\\geq3$ donne la première inégalité. Au rang $0$ : $3-U_0=3$. Si $3-U_n\\leq3\\left(\\frac23\\right)^n$, alors $3-U_{n+1}\\leq\\frac23\\times3\\left(\\frac23\\right)^n=3\\left(\\frac23\\right)^{n+1}$.'}]},
 {t:'On pose $S_n=U_0+U_1+\\dots+U_n$. Montrer que $S_n\\geq3n-6$, puis calculer $\\limn S_n$.',p:'1',i:'Additionner les inégalités $U_k\\geq3-3\\left(\\frac23\\right)^k$.',s:'$S_n\\geq3(n+1)-3\\times\\dfrac{1-\\left(\\frac23\\right)^{n+1}}{1-\\frac23}=3(n+1)-9\\left(1-\\left(\\tfrac23\\right)^{n+1}\\right)\\geq3n-6$.<br>$\\lim(3n-6)=+\\infty$, donc $\\lim S_n=+\\infty$.'}]},
{n:'Deux suites adjacentes',pts:'5 points',intro:'On considère les suites $(U_n)$ et $(V_n)$ définies par $U_0=2$, $V_0=10$ et, pour tout $n\\in\\mathbb N$, $U_{n+1}=\\dfrac{2U_n+V_n}3$ et $V_{n+1}=\\dfrac{U_n+3V_n}4$.',q:[
 {t:'Calculer $U_1$ et $V_1$.',p:'0,5',i:'Utiliser $U_0$ et $V_0$ dans les deux formules.',s:'$U_1=\\dfrac{4+10}3=\\dfrac{14}3$ et $V_1=\\dfrac{2+30}4=8$.'},
 {t:'On pose, pour tout $n$, $W_n=V_n-U_n$.',q:[
  {t:'Montrer que $(W_n)$ est géométrique. Préciser sa raison et son premier terme.',p:'1',i:'Réduire au dénominateur $12$.',s:'$W_{n+1}=\\dfrac{3U_n+9V_n-8U_n-4V_n}{12}=\\dfrac5{12}(V_n-U_n)=\\dfrac5{12}W_n$ et $W_0=8$.'},
  {t:'Exprimer $W_n$ en fonction de $n$. Quel est son signe ? Quelle est sa limite ?',p:'0,75',i:'$0<\\frac5{12}<1$.',s:'$W_n=8\\left(\\dfrac5{12}\\right)^n>0$ et $\\lim W_n=0$.'}]},
 {t:'Montrer que $(U_n)$ et $(V_n)$ sont adjacentes.',p:'1',i:'Exprimer $U_{n+1}-U_n$ et $V_{n+1}-V_n$ avec $W_n$.',s:'$U_{n+1}-U_n=\\dfrac{W_n}3>0$ : $(U_n)$ est croissante. $V_{n+1}-V_n=-\\dfrac{W_n}4<0$ : $(V_n)$ est décroissante. De plus $\\lim(V_n-U_n)=0$.'},
 {t:'On pose, pour tout $n$, $T_n=3U_n+4V_n$.',q:[
  {t:'Montrer que $(T_n)$ est constante.',p:'0,75',i:'Calculer $3U_{n+1}+4V_{n+1}$.',s:'$T_{n+1}=(2U_n+V_n)+(U_n+3V_n)=3U_n+4V_n=T_n$. Donc $T_n=T_0=46$.'},
  {t:'En déduire la limite commune de $(U_n)$ et $(V_n)$.',p:'0,5',i:'Passer à la limite dans $3U_n+4V_n=46$.',s:'$3\\ell+4\\ell=46$, donc $\\ell=\\dfrac{46}7$.'},
  {t:'Exprimer $U_n$ en fonction de $n$.',p:'0,5',i:'Remplacer $V_n$ par $U_n+W_n$.',s:'$3U_n+4(U_n+W_n)=46$, donc $U_n=\\dfrac{46-4W_n}7=\\dfrac{46}7-\\dfrac{32}7\\left(\\dfrac5{12}\\right)^n$.'}]}]},
{n:'Encadrement et comparaison',pts:'5 points',intro:'Pour tout entier $n\\geq1$, on pose :$$U_n=\\frac n{n^2+1}+\\frac n{n^2+2}+\\dots+\\frac n{n^2+n}$$$$V_n=1+\\frac1{\\sqrt2}+\\frac1{\\sqrt3}+\\dots+\\frac1{\\sqrt n}$$',q:[
 {t:'Étude de $(U_n)$.',q:[
  {t:'Calculer $U_1$ et $U_2$.',p:'0,5',i:'$U_n$ est une somme de $n$ termes.',s:'$U_1=\\dfrac12$ et $U_2=\\dfrac25+\\dfrac26=\\dfrac{11}{15}$.'},
  {t:'Montrer que, pour tout $n\\geq1$, $\\dfrac{n^2}{n^2+n}\\leq U_n\\leq\\dfrac{n^2}{n^2+1}$.',p:'1',i:'Encadrer chaque terme par le plus petit et le plus grand.',s:'Pour $1\\leq k\\leq n$ : $\\dfrac n{n^2+n}\\leq\\dfrac n{n^2+k}\\leq\\dfrac n{n^2+1}$. On additionne les $n$ inégalités.'},
  {t:'En déduire $\\limn U_n$.',p:'0,5',i:'Théorème des gendarmes.',s:'Les deux bornes tendent vers $1$, donc $\\lim U_n=1$.'}]},
 {t:'Étude de $(V_n)$.',q:[
  {t:'Montrer que $(V_n)$ est croissante.',p:'0,5',i:'Que faut-il ajouter à $V_n$ pour obtenir $V_{n+1}$ ?',s:'$V_{n+1}-V_n=\\dfrac1{\\sqrt{n+1}}>0$.'},
  {t:'Montrer que $V_n\\geq\\sqrt n$. En déduire $\\limn V_n$.',p:'1',i:'Pour $k\\leq n$, $\\dfrac1{\\sqrt k}\\geq\\dfrac1{\\sqrt n}$.',s:'$V_n$ est la somme de $n$ termes supérieurs ou égaux à $\\dfrac1{\\sqrt n}$, donc $V_n\\geq\\dfrac n{\\sqrt n}=\\sqrt n$. Comme $\\lim\\sqrt n=+\\infty$, $\\lim V_n=+\\infty$.'},
  {t:'Montrer que, pour tout $k\\geq1$, $2\\left(\\sqrt{k+1}-\\sqrt k\\right)\\leq\\dfrac1{\\sqrt k}\\leq2\\left(\\sqrt k-\\sqrt{k-1}\\right)$.',p:'0,75',i:'Multiplier par les expressions conjuguées.',s:'$2(\\sqrt{k+1}-\\sqrt k)=\\dfrac2{\\sqrt{k+1}+\\sqrt k}\\leq\\dfrac2{2\\sqrt k}$ et $2(\\sqrt k-\\sqrt{k-1})=\\dfrac2{\\sqrt k+\\sqrt{k-1}}\\geq\\dfrac2{2\\sqrt k}$.'},
  {t:'En déduire que $2\\sqrt{n+1}-2\\leq V_n\\leq2\\sqrt n$, puis calculer $\\limn\\dfrac{V_n}{\\sqrt n}$.',p:'0,75',i:'Additionner de $k=1$ à $k=n$ : les termes se simplifient.',s:'La somme de $k=1$ à $n$ donne l\'encadrement. On divise par $\\sqrt n$ : $2\\sqrt{1+\\frac1n}-\\dfrac2{\\sqrt n}\\leq\\dfrac{V_n}{\\sqrt n}\\leq2$. D\'après les gendarmes, la limite est $2$.'}]}]},
{n:'Avec le logarithme',pts:'5 points',note:'Exercice à faire après le chapitre Fonction logarithme.',intro:'On considère la suite $(U_n)$ définie par $U_0=\\ee^3$ et, pour tout $n\\in\\mathbb N$, $U_{n+1}=\\sqrt{\\ee\\,U_n}$.',q:[
 {t:'Étude de $(U_n)$.',q:[
  {t:'Calculer $U_1$ et $U_2$.',p:'0,5',i:'$\\sqrt{\\ee^a}=\\ee^{\\frac a2}$.',s:'$U_1=\\sqrt{\\ee^4}=\\ee^2$ et $U_2=\\sqrt{\\ee^3}=\\ee^{\\frac32}$.'},
  {t:'Montrer par récurrence que, pour tout $n$, $U_n>\\ee$.',p:'0,5',i:'Partir de $U_n>\\ee$ et multiplier par $\\ee$.',s:'$\\ee^3>\\ee$. Si $U_n>\\ee$, alors $\\ee\\,U_n>\\ee^2$, donc $U_{n+1}>\\ee$.'},
  {t:'Montrer que $(U_n)$ est décroissante, puis qu\'elle converge.',p:'0,75',i:'$U_n>0$ : comparer $\\dfrac{U_{n+1}}{U_n}$ à $1$.',s:'$\\dfrac{U_{n+1}}{U_n}=\\sqrt{\\dfrac{\\ee}{U_n}}<1$ car $U_n>\\ee$. Elle est décroissante et minorée par $\\ee$, donc elle converge.'}]},
 {t:'On pose, pour tout $n$, $V_n=\\ln(U_n)-1$.',q:[
  {t:'Montrer que $(V_n)$ est géométrique. Préciser sa raison et son premier terme.',p:'1',i:'$\\ln\\sqrt a=\\frac12\\ln a$.',s:'$V_{n+1}=\\dfrac12(1+\\ln U_n)-1=\\dfrac12(\\ln U_n-1)=\\dfrac12V_n$ et $V_0=3-1=2$.'},
  {t:'Exprimer $V_n$, puis $U_n$, en fonction de $n$. Calculer $\\limn U_n$.',p:'1',i:'$\\ln U_n=1+V_n$.',s:'$V_n=2\\left(\\dfrac12\\right)^n$ et $U_n=\\ee^{1+2\\left(\\frac12\\right)^n}$. $\\lim V_n=0$, donc $\\lim U_n=\\ee$.'}]},
 {t:'On pose $S_n=V_0+V_1+\\dots+V_n$ et $P_n=U_0\\times U_1\\times\\dots\\times U_n$.',q:[
  {t:'Exprimer $S_n$ en fonction de $n$.',p:'0,5',i:'Somme de $n+1$ termes d\'une suite géométrique.',s:'$S_n=2\\times\\dfrac{1-\\left(\\frac12\\right)^{n+1}}{1-\\frac12}=4\\left(1-\\left(\\dfrac12\\right)^{n+1}\\right)$.'},
  {t:'Montrer que $P_n=\\ee^{\\,n+1+S_n}$, puis calculer $\\limn P_n$.',p:'0,75',i:'Calculer $\\ln P_n$.',s:'$\\ln P_n=(1+V_0)+\\dots+(1+V_n)=n+1+S_n$, donc $P_n=\\ee^{\\,n+1+S_n}$. $S_n\\geq0$, donc $P_n\\geq\\ee^{\\,n+1}$ et $\\lim P_n=+\\infty$.'}]}]}]});
