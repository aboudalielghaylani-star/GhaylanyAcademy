// Chapitres du cahier 4AS
(window.CHAPS??=[]).push(
{id:'reels4',cl:'4AS',cahier:'4as',rang:0,fr:'Nombres réels et opérations',ar:'قسم 4AS، الفصل الأول',arf:'Classe de 4AS, chapitre 1',simple:1,
cours:[
{id:'ens',fr:'Nombres réels',ar:'كل نقطة على المستقيم المدرج لها عدد. الأعداد كلها معًا هي R. بسّط العدد أولًا، ثم ضعه في أصغر مجموعة تحتويه. جرّب بنفسك.',arf:'Chaque point de la droite graduée a un nombre : tous ensemble, ils forment R. Simplifie le nombre, puis place-le dans le plus petit ensemble. À toi d\'essayer.',anim:'ensembles',b:[
 {t:'À retenir',h:'$$\\mathbb N\\subset\\mathbb Z\\subset\\mathbb D\\subset\\mathbb Q\\subset\\RR$$$\\sqrt2$, $\\pi$ et $-\\sqrt3$ sont des <b>irrationnels</b> : on ne peut pas les écrire comme une fraction de deux entiers.<br>$\\RR^*$ est l\'ensemble des réels non nuls.'},
 {k:1,t:'Donner le plus petit ensemble qui contient : $\\sqrt{49}$ ; $-\\frac{12}3$ ; $0{,}25$ ; $\\frac23$ ; $\\sqrt5$.',h:'$\\sqrt{49}=7\\in\\mathbb N$ ; $-\\frac{12}3=-4\\in\\mathbb Z$ ; $0{,}25\\in\\mathbb D$ ; $\\frac23\\in\\mathbb Q$ ; $\\sqrt5\\in\\RR$.'}]},
{id:'add',fr:'Addition et soustraction',ar:'فكّر في الربح والخسارة: خسارتان تصيران خسارة أكبر، وربح مع خسارة نطرحهما ونأخذ إشارة الأكبر.',arf:'Pense à des gains et des pertes : deux pertes font une perte plus grande ; un gain et une perte se soustraient, avec le signe du plus grand.',b:[
 {t:'Somme de deux réels',h:'<b>Même signe</b> : on garde le signe et on ajoute les distances à zéro.<br><b>Signes contraires</b> : on prend le signe de la plus grande distance à zéro, et on soustrait.'},
 {t:'Soustraction et parenthèses',h:'Soustraire, c\'est ajouter l\'opposé.<br>$-(-a)=a$<br>$-(a+b)=-a-b$<br>$-(a-b)=-a+b$'},
 {k:1,t:'Calculer $A=(-7{,}5)+3{,}2$ ; $B=(-4)+(-2{,}5)$ ; $C=8-(-3+5)$.',h:'$A=-(7{,}5-3{,}2)=-4{,}3$<br>$B=-(4+2{,}5)=-6{,}5$<br>$C=8+3-5=6$'}]},
{id:'mul',fr:'Multiplication',ar:'إشارتان متشابهتان: الناتج موجب. إشارتان مختلفتان: الناتج سالب. ومع عدة عوامل، نعد العوامل السالبة: زوجي يعطي +، وفردي يعطي −.',arf:'Deux signes identiques donnent +, deux signes différents donnent −. Avec plusieurs facteurs, on compte les négatifs : pair donne +, impair donne −.',b:[
 {t:'Règles',h:'$(-a)\\times b=-ab$ et $(-a)\\times(-b)=ab$.<br>Diviser par un réel non nul, c\'est multiplier par son inverse $\\dfrac1x$.<br>$a\\times b=0$ équivaut à $a=0$ ou $b=0$.'},
 {k:1,t:'Calculer $A=(-3)\\times(-\\sqrt2)$, $B=(-1)\\times2\\times(-5)\\times(-3)$ et l\'inverse de $-\\frac23$.',h:'$A=3\\sqrt2$.<br>$B=-30$, car il y a trois facteurs négatifs.<br>L\'inverse de $-\\frac23$ est $-\\frac32$.'}]},
{id:'dis',fr:'Développer et factoriser',ar:'العدد خارج القوس يضرب كل ما في داخله. ومع قوسين، كل حد من الأول يضرب كل حد من الثاني: أربعة جداءات.',arf:'Le nombre devant la parenthèse multiplie tout ce qu\'elle contient. Avec deux parenthèses, chaque terme de la première multiplie chaque terme de la seconde : quatre produits.',b:[
 {t:'Distributivité',h:'$k(a+b)=ka+kb$ et $k(a-b)=ka-kb$<br>$(a+b)(c+d)=ac+ad+bc+bd$'},
 {t:'Identités remarquables',h:'$(a+b)^2=a^2+2ab+b^2$<br>$(a-b)^2=a^2-2ab+b^2$<br>$(a+b)(a-b)=a^2-b^2$'},
 {k:1,t:'Calculer $(\\sqrt2+3)(\\sqrt2-1)$, $(\\sqrt5+2)^2$ et $(\\sqrt7+2)(\\sqrt7-2)$.',h:'$2-\\sqrt2+3\\sqrt2-3=-1+2\\sqrt2$<br>$5+4\\sqrt5+4=9+4\\sqrt5$<br>$7-4=3$'}]},
{id:'fra',fr:'Fractions',ar:'للجمع نوحّد المقامات. وللضرب نضرب البسط في البسط والمقام في المقام. وللقسمة نقلب الكسر الثاني ونضرب.',arf:'Pour additionner, on met au même dénominateur. Pour multiplier, on multiplie en haut et en bas. Pour diviser, on retourne la seconde fraction et on multiplie.',b:[
 {t:'Règles',h:'$$\\frac ac+\\frac bc=\\frac{a+b}c\\qquad\\frac ac+\\frac bd=\\frac{ad+bc}{cd}$$$$\\frac ab\\times\\frac cd=\\frac{ac}{bd}\\qquad\\frac{\\;\\frac ab\\;}{\\frac cd}=\\frac ab\\times\\frac dc$$'},
 {k:1,t:'Calculer $A=\\dfrac34+\\dfrac56$ ; $B=\\dfrac23\\times\\dfrac94$ ; $C=\\dfrac56\\div\\dfrac{10}9$.',h:'$A=\\dfrac9{12}+\\dfrac{10}{12}=\\dfrac{19}{12}$<br>$B=\\dfrac{18}{12}=\\dfrac32$<br>$C=\\dfrac56\\times\\dfrac9{10}=\\dfrac{45}{60}=\\dfrac34$'}]},
{id:'pui',fr:'Puissances et priorités',ar:'الأس السالب يعني المقلوب، لا عددًا سالبًا. وترتيب الحساب: القوى، ثم الضرب والقسمة، ثم الجمع والطرح.',arf:'Un exposant négatif donne l\'inverse, pas un nombre négatif. Ordre des calculs : les puissances, puis × et ÷, puis + et −.',b:[
 {t:'Puissances',h:'$a^1=a$ ; $a^0=1$ et $a^{-n}=\\dfrac1{a^n}$ pour $a\\neq0$.$$a^n\\times a^p=a^{n+p}\\qquad\\frac{a^n}{a^p}=a^{n-p}\\qquad(a^n)^p=a^{np}$$'},
 {k:1,t:'Calculer $2^3\\times2^4$ ; $\\dfrac{5^6}{5^4}$ ; $10^{-3}$ ; $E=7-2\\times3^2+8\\div4$.',h:'$2^3\\times2^4=2^7=128$<br>$\\dfrac{5^6}{5^4}=5^2=25$<br>$10^{-3}=0{,}001$<br>$E=7-18+2=-9$'}]}],
qcm:[
{s:'ens',q:'Le plus petit ensemble qui contient $\\sqrt{81}$ est :',a:['$\\mathbb N$','$\\mathbb D$','$\\RR$'],r:0,e:'$\\sqrt{81}=9$ : c\'est un entier naturel.'},
{s:'ens',q:'Lequel de ces nombres est irrationnel ?',a:['$\\sqrt{16}$','$\\frac{22}7$','$\\sqrt3$'],r:2,e:'$\\sqrt{16}=4$ et $\\frac{22}7$ est une fraction d\'entiers.'},
{s:'add',q:'$(-8)+3{,}5$ est égal à :',a:['$-11{,}5$','$-4{,}5$','$4{,}5$'],r:1,e:'Signes contraires : $8-3{,}5=4{,}5$, avec le signe de $-8$.'},
{s:'add',q:'$6-(-2+9)$ est égal à :',a:['$-1$','$17$','$-5$'],r:0,e:'$6+2-9=-1$.'},
{s:'mul',q:'$(-2)\\times(-3)\\times(-4)$ est égal à :',a:['$24$','$-9$','$-24$'],r:2,e:'Trois facteurs négatifs : le produit est négatif.'},
{s:'mul',q:'$x(x-5)=0$ équivaut à :',a:['$x=5$','$x=0$ ou $x=5$','$x=0$ ou $x=-5$'],r:1,e:'Un produit est nul si l\'un des facteurs est nul.'},
{s:'dis',q:'$(\\sqrt3+1)^2$ est égal à :',a:['$4+2\\sqrt3$','$4$','$3+2\\sqrt3$'],r:0,e:'$3+2\\sqrt3+1=4+2\\sqrt3$. Il ne faut pas oublier le double produit.'},
{s:'fra',q:'$\\dfrac23+\\dfrac14$ est égal à :',a:['$\\frac37$','$\\frac3{12}$','$\\frac{11}{12}$'],r:2,e:'$\\frac8{12}+\\frac3{12}=\\frac{11}{12}$.'},
{s:'pui',q:'$5^{-2}$ est égal à :',a:['$-25$','$\\frac1{25}$','$-10$'],r:1,e:'$5^{-2}=\\frac1{5^2}=\\frac1{25}$.'},
{s:'pui',q:'$2+3\\times4^2$ est égal à :',a:['$50$','$146$','$80$'],r:0,e:'La puissance d\'abord : $2+3\\times16=2+48=50$.'}],
type:[
{n:'Signes et priorités',q:[
 {t:'$A=-5+(-3)\\times2-(4-9)$',i:['الأقواس والضرب أولًا.','D\'abord les parenthèses et la multiplication.'],s:'$A=-5-6-(-5)=-5-6+5=-6$.'},
 {t:'$B=(-1{,}5)\\times(-4)+7$',i:['إشارتان متشابهتان: الجداء موجب.','Même signe : le produit est positif.'],s:'$B=6+7=13$.'},
 {t:'$C=12-3\\times(2-6)^2\\div8$',i:['احسب القوس، ثم المربع، ثم الضرب والقسمة.','La parenthèse, puis le carré, puis × et ÷.'],s:'$C=12-3\\times16\\div8=12-48\\div8=12-6=6$.'}]},
{n:'Fractions',q:[
 {t:'$A=\\dfrac56-\\dfrac34$',i:['المقام المشترك هو $12$.','Dénominateur commun : $12$.'],s:'$A=\\dfrac{10}{12}-\\dfrac9{12}=\\dfrac1{12}$.'},
 {t:'$B=\\left(\\dfrac23+\\dfrac12\\right)\\div\\dfrac79$',i:['احسب القوس، ثم اضرب في مقلوب $\\frac79$.','Calculer la parenthèse, puis multiplier par l\'inverse de $\\frac79$.'],s:'$B=\\dfrac76\\times\\dfrac97=\\dfrac96=\\dfrac32$.'},
 {t:'$C=1-\\dfrac1{1+\\frac12}$',i:['ابدأ بالمقام $1+\\frac12$.','Commencer par le dénominateur $1+\\frac12$.'],s:'$1+\\dfrac12=\\dfrac32$, donc $C=1-\\dfrac23=\\dfrac13$.'}]},
{n:'Développer et réduire',q:[
 {t:'$A=3(2-\\sqrt5)+\\sqrt5(\\sqrt5-1)$',i:['$\\sqrt5\\times\\sqrt5=5$.','$\\sqrt5\\times\\sqrt5=5$.'],s:'$A=6-3\\sqrt5+5-\\sqrt5=11-4\\sqrt5$.'},
 {t:'$B=(\\sqrt6+2)(\\sqrt6-3)$',i:['أربعة جداءات.','Quatre produits.'],s:'$B=6-3\\sqrt6+2\\sqrt6-6=-\\sqrt6$.'},
 {t:'$C=(2\\sqrt3-1)^2$',i:['$(2\\sqrt3)^2=4\\times3$.','$(2\\sqrt3)^2=4\\times3$.'],s:'$C=12-4\\sqrt3+1=13-4\\sqrt3$.'}]},
{n:'Calculer astucieusement',intro:'Calculer sans poser l\'opération.',q:[
 {t:'$99\\times47$',i:['$99=100-1$.','$99=100-1$.'],s:'$(100-1)\\times47=4\\,700-47=4\\,653$.'},
 {t:'$101^2$',i:['$101=100+1$، واستعمل $(a+b)^2$.','$101=100+1$, puis $(a+b)^2$.'],s:'$100^2+2\\times100+1=10\\,201$.'},
 {t:'$35^2-25^2$',i:['$a^2-b^2=(a+b)(a-b)$.','$a^2-b^2=(a+b)(a-b)$.'],s:'$(35+25)(35-25)=60\\times10=600$.'}]},
{n:'Puissances',q:[
 {t:'$A=2^5\\times2^{-3}$',i:['نجمع الأسس.','On ajoute les exposants.'],s:'$A=2^2=4$.'},
 {t:'$B=\\dfrac{(3^2)^4}{3^6}$',i:['$(3^2)^4=3^8$.','$(3^2)^4=3^8$.'],s:'$B=3^{8-6}=3^2=9$.'},
 {t:'$C=\\dfrac{6^3}{2^2\\times3^3}$',i:['$6^3=2^3\\times3^3$.','$6^3=2^3\\times3^3$.'],s:'$C=\\dfrac{2^3\\times3^3}{2^2\\times3^3}=2$.'},
 {t:'$D=10^{-2}\\times10^5$',i:['نجمع الأسس.','On ajoute les exposants.'],s:'$D=10^3=1\\,000$.'}]},
{n:'Le budget',intro:'Amina a $2\\,400$ MRU. Elle dépense $\\dfrac13$ de cette somme pour des livres, puis $\\dfrac14$ du reste pour un sac.',q:[
 {t:'Combien lui reste-t-il après l\'achat des livres ?',i:['يبقى $1-\\frac13=\\frac23$ من المبلغ.','Il reste $1-\\frac13=\\frac23$ de la somme.'],s:'$\\dfrac23\\times2\\,400=1\\,600$ MRU.'},
 {t:'Quel est le prix du sac ?',i:['ربع الباقي، لا ربع المبلغ كله.','Un quart du reste, pas de la somme de départ.'],s:'$\\dfrac14\\times1\\,600=400$ MRU.'},
 {t:'Quelle fraction de la somme de départ lui reste-t-il à la fin ?',i:['$\\frac23\\times\\frac34$.','$\\frac23\\times\\frac34$.'],s:'$\\dfrac23\\times\\dfrac34=\\dfrac12$, soit $1\\,200$ MRU.'}]}]},

{id:'ordre4',cl:'4AS',cahier:'4as',rang:1,fr:'Ordre, intervalles et valeur absolue',ar:'قسم 4AS، الفصل الثاني',arf:'Classe de 4AS, chapitre 2',simple:1,
cours:[
{id:'ord',fr:'Comparer et ordonner',ar:'لمقارنة عددين، احسب الفرق وانظر إلى إشارته. وعند الضرب في عدد سالب أو القسمة عليه، ينقلب اتجاه المتباينة.',arf:'Pour comparer deux nombres, calcule leur différence et regarde son signe. Si tu multiplies ou divises par un nombre négatif, l\'inégalité change de sens.',b:[
 {t:'Signe de la différence',h:'$a<b$ équivaut à $a-b<0$.<br>$a>b$ équivaut à $a-b>0$.'},
 {t:'Ordre et opérations',h:'Si $a<b$, alors $a+x<b+x$.<br>Si $a<b$ et $x>0$, alors $ax<bx$.<br>Si $a<b$ et $x<0$, alors $ax>bx$ : <b>l\'ordre change</b>.<br>Si $0<a<b$, alors $\\dfrac1a>\\dfrac1b$.'},
 {k:1,t:'a) Comparer $\\dfrac57$ et $\\dfrac7{10}$.<br>b) On sait que $a<b$. Comparer $-3a+1$ et $-3b+1$.',h:'a) $\\dfrac57-\\dfrac7{10}=\\dfrac{50-49}{70}=\\dfrac1{70}>0$, donc $\\dfrac57>\\dfrac7{10}$.<br>b) $-3<0$, donc $-3a>-3b$, puis $-3a+1>-3b+1$.'}]},
{id:'enc',fr:'Encadrements',ar:'التأطير يعني حصر عدد بين عددين. للجمع نجمع الحدود، وللطرح نقاطعها: الأصغر ناقص الأكبر، ثم الأكبر ناقص الأصغر.',arf:'Encadrer, c\'est coincer un nombre entre deux autres. Pour la somme, on ajoute les bornes ; pour la différence, on les croise.',b:[
 {t:'Règles',h:'Si $a\\leq x\\leq b$ et $a\'\\leq y\\leq b\'$ :$$a+a\'\\leq x+y\\leq b+b\'$$$$a-b\'\\leq x-y\\leq b-a\'$$Si les bornes sont strictement positives :$$aa\'\\leq xy\\leq bb\'\\qquad\\frac a{b\'}\\leq\\frac xy\\leq\\frac b{a\'}$$'},
 {k:1,t:'$2\\leq x\\leq3$ et $4\\leq y\\leq5$. Encadrer $x+y$, $x-y$, $xy$ et $\\dfrac xy$.',h:'$6\\leq x+y\\leq8$<br>$-3\\leq x-y\\leq-1$<br>$8\\leq xy\\leq15$<br>$\\dfrac25\\leq\\dfrac xy\\leq\\dfrac34$'}]},
{id:'int',fr:'Intervalles',ar:'التقاطع هو الجزء المشترك بين المجالين، والاتحاد هو كل ما يغطيانه معًا. حرّك المجال J وانظر.',arf:'L\'intersection est la partie commune aux deux intervalles, la réunion est tout ce qu\'ils couvrent ensemble. Déplace J et regarde.',anim:'intervalles',b:[
 {t:'Notation',h:'<table><tr><th>Inégalité</th><th>Intervalle</th></tr><tr><td>$a\\leq x\\leq b$</td><td>$[a\\pv b]$</td></tr><tr><td>$a<x<b$</td><td>$]a\\pv b[$</td></tr><tr><td>$a<x\\leq b$</td><td>$]a\\pv b]$</td></tr><tr><td>$x\\geq a$</td><td>$[a\\pv+\\infty[$</td></tr><tr><td>$x<b$</td><td>$]-\\infty\\pv b[$</td></tr></table>Du côté de l\'infini, le crochet est toujours ouvert.'},
 {t:'Centre, rayon, amplitude',h:'Pour $[a\\pv b]$ : amplitude $b-a$, rayon $r=\\dfrac{b-a}2$, centre $c=\\dfrac{a+b}2$.'},
 {k:1,t:'a) $I=[-4\\pv3]$ et $J=\\,]-1\\pv5]$. Déterminer $I\\cap J$ et $I\\cup J$.<br>b) Donner le centre et le rayon de $[-2\\pv6]$.',h:'a) $I\\cap J=\\,]-1\\pv3]$ et $I\\cup J=[-4\\pv5]$.<br>b) $c=\\dfrac{-2+6}2=2$ et $r=\\dfrac82=4$.'}]},
{id:'app',fr:'Valeurs approchées',ar:'المقطوع: نحذف الأرقام الزائدة فقط. المدوّر: ننظر إلى الرقم التالي، فإن كان 5 أو أكثر نزيد 1.',arf:'Troncature : on supprime simplement les chiffres en trop. Arrondi : on regarde le chiffre suivant, et s\'il vaut 5 ou plus on ajoute 1.',b:[
 {t:'Définitions',h:'$a$ est une valeur approchée de $x$ à $p$ près si $a-p<x<a+p$.<br>$3{,}14<\\pi<3{,}15$ : $3{,}14$ est une valeur par défaut, $3{,}15$ une valeur par excès.'},
 {k:1,t:'Donner la troncature et l\'arrondi au centième de $\\sqrt{47}=6{,}8556\\dots$',h:'Troncature : $6{,}85$.<br>Arrondi : $6{,}86$, car le chiffre suivant est $5$.'}]},
{id:'abs',fr:'Valeur absolue',ar:'القيمة المطلقة هي البعد عن الصفر، والبعد لا يكون سالبًا. حرّك المسافة وانظر إلى الحلول على المستقيم.',arf:'La valeur absolue est la distance à zéro : elle n\'est jamais négative. Change la distance et regarde les solutions sur la droite.',anim:'distance0',b:[
 {t:'Définition',h:'$|a|=a$ si $a\\geq0$, et $|a|=-a$ si $a\\leq0$.<br>$|ab|=|a|\\times|b|$ et $|-a|=|a|$.'},
 {t:'Équations et inéquations',h:'Pour $m>0$ :<br>$|x|=m$ : $x=m$ ou $x=-m$ ;<br>$|x|\\leq m$ : $x\\in[-m\\pv m]$ ;<br>$|x|\\geq m$ : $x\\in\\,]-\\infty\\pv-m]\\cup[m\\pv+\\infty[$.<br>Si $m<0$, $|x|=m$ et $|x|\\leq m$ n\'ont aucune solution.'},
 {k:1,t:'Écrire $|3-\\pi|$ sans barres, puis résoudre $|x|=4$ ; $|x|\\leq3$ ; $|x|=-1$.',h:'$3-\\pi<0$, donc $|3-\\pi|=\\pi-3$.<br>$|x|=4$ : $S=\\{-4\\pv4\\}$.<br>$|x|\\leq3$ : $S=[-3\\pv3]$.<br>$|x|=-1$ : $S=\\varnothing$.'}]}],
qcm:[
{s:'ord',q:'Comparer $\\dfrac34$ et $\\dfrac57$ :',a:['$\\frac34>\\frac57$','$\\frac34<\\frac57$','$\\frac34=\\frac57$'],r:0,e:'$\\frac34=\\frac{21}{28}$ et $\\frac57=\\frac{20}{28}$.'},
{s:'ord',q:'Si $a<b$, alors :',a:['$-2a<-2b$','$-2a>-2b$','$-2a=-2b$'],r:1,e:'On multiplie par un nombre négatif : l\'ordre change.'},
{s:'ord',q:'Si $0<a<b$, alors :',a:['$\\frac1a<\\frac1b$','$\\frac1a=\\frac1b$','$\\frac1a>\\frac1b$'],r:2,e:'Exemple : $2<4$ et $\\frac12>\\frac14$.'},
{s:'enc',q:'$1<x<2$ et $3<y<5$. Alors :',a:['$-4<x-y<-1$','$-2<x-y<-3$','$-4<x-y<-3$'],r:0,e:'On croise les bornes : $1-5=-4$ et $2-3=-1$.'},
{s:'int',q:'$x\\geq-3$ s\'écrit :',a:['$x\\in\\,]-3\\pv+\\infty[$','$x\\in[-3\\pv+\\infty[$','$x\\in\\,]-\\infty\\pv-3]$'],r:1,e:'$-3$ est compris : le crochet est tourné vers lui.'},
{s:'int',q:'$[1\\pv6]\\cap[4\\pv9]$ est égal à :',a:['$[1\\pv9]$','$[6\\pv9]$','$[4\\pv6]$'],r:2,e:'C\'est la partie commune. $[1\\pv9]$ est la réunion.'},
{s:'int',q:'L\'intervalle $[-1\\pv7]$ a pour :',a:['centre $4$ et rayon $3$','centre $3$ et rayon $4$','centre $3$ et rayon $8$'],r:1,e:'$c=\\frac{-1+7}2=3$ et $r=\\frac{7-(-1)}2=4$.'},
{s:'app',q:'L\'arrondi au centième de $2{,}3471$ est :',a:['$2{,}35$','$2{,}34$','$2{,}347$'],r:0,e:'Le chiffre suivant est $7$ : on ajoute $1$ au chiffre des centièmes.'},
{s:'abs',q:'$|2-\\sqrt5|$ est égal à :',a:['$2-\\sqrt5$','$-2-\\sqrt5$','$\\sqrt5-2$'],r:2,e:'$\\sqrt5>2$, donc $2-\\sqrt5$ est négatif : on prend son opposé.'},
{s:'abs',q:'$|x|\\leq4$ équivaut à :',a:['$x\\leq4$','$x\\in[-4\\pv4]$','$x=4$ ou $x=-4$'],r:1,e:'La distance de $x$ à zéro est au plus $4$.'}],
type:[
{n:'Comparer',q:[
 {t:'Comparer $\\dfrac79$ et $\\dfrac45$.',i:['المقام المشترك هو $45$.','Dénominateur commun : $45$.'],s:'$\\dfrac79=\\dfrac{35}{45}$ et $\\dfrac45=\\dfrac{36}{45}$, donc $\\dfrac79<\\dfrac45$.'},
 {t:'Comparer $2\\sqrt3$ et $3\\sqrt2$.',i:['العددان موجبان: قارن مربعيهما.','Ils sont positifs : comparer leurs carrés.'],s:'$(2\\sqrt3)^2=12$ et $(3\\sqrt2)^2=18$. $12<18$, donc $2\\sqrt3<3\\sqrt2$.'},
 {t:'Comparer $-\\dfrac13$ et $-0{,}33$.',i:['قارن أولًا $\\frac13$ و$0{,}33$.','Comparer d\'abord $\\frac13$ et $0{,}33$.'],s:'$\\dfrac13=0{,}333\\dots>0{,}33$, donc $-\\dfrac13<-0{,}33$.'}]},
{n:'Ordre et opérations',intro:'On sait que $a<b$. Comparer les nombres suivants.',q:[
 {t:'$4a-7$ et $4b-7$',i:['نضرب في عدد موجب، ثم نطرح $7$.','On multiplie par un nombre positif, puis on retranche $7$.'],s:'$4a<4b$, donc $4a-7<4b-7$.'},
 {t:'$-5a+2$ et $-5b+2$',i:['نضرب في عدد سالب.','On multiplie par un nombre négatif.'],s:'$-5a>-5b$, donc $-5a+2>-5b+2$.'},
 {t:'$\\dfrac a{-3}$ et $\\dfrac b{-3}$',i:['القسمة على عدد سالب تقلب الترتيب.','Diviser par un nombre négatif change l\'ordre.'],s:'$-3<0$, donc $\\dfrac a{-3}>\\dfrac b{-3}$.'}]},
{n:'Encadrer avec des racines',intro:'On donne $1{,}7<\\sqrt3<1{,}8$ et $2{,}2<\\sqrt5<2{,}3$.',q:[
 {t:'Encadrer $\\sqrt3+\\sqrt5$.',i:['اجمع الحدود.','Ajouter les bornes.'],s:'$3{,}9<\\sqrt3+\\sqrt5<4{,}1$.'},
 {t:'Encadrer $\\sqrt5-\\sqrt3$.',i:['$-1{,}8<-\\sqrt3<-1{,}7$.','$-1{,}8<-\\sqrt3<-1{,}7$.'],s:'$2{,}2-1{,}8<\\sqrt5-\\sqrt3<2{,}3-1{,}7$, soit $0{,}4<\\sqrt5-\\sqrt3<0{,}6$.'},
 {t:'Encadrer $2\\sqrt3-1$.',i:['اضرب في $2$، ثم اطرح $1$.','Multiplier par $2$, puis retrancher $1$.'],s:'$3{,}4<2\\sqrt3<3{,}6$, donc $2{,}4<2\\sqrt3-1<2{,}6$.'},
 {t:'Encadrer $\\sqrt3\\times\\sqrt5$.',i:['كل الحدود موجبة: نضربها.','Les bornes sont positives : on les multiplie.'],s:'$1{,}7\\times2{,}2<\\sqrt{15}<1{,}8\\times2{,}3$, soit $3{,}74<\\sqrt{15}<4{,}14$.'}]},
{n:'Réunion et intersection',intro:'$I=[-3\\pv4[$, $J=\\,]1\\pv6]$ et $K=\\,]-\\infty\\pv2]$.',q:[
 {t:'Déterminer $I\\cap J$ et $I\\cup J$.',i:['ارسم المجالين على مستقيم مدرج بلونين.','Dessiner les deux intervalles sur une droite, avec deux couleurs.'],s:'$I\\cap J=\\,]1\\pv4[$ et $I\\cup J=[-3\\pv6]$.'},
 {t:'Déterminer $I\\cap K$ et $J\\cup K$.',i:['$K$ يذهب إلى اليسار دون نهاية.','$K$ va vers la gauche sans fin.'],s:'$I\\cap K=[-3\\pv2]$ et $J\\cup K=\\,]-\\infty\\pv6]$.'},
 {t:'Donner le centre et le rayon de $[-3\\pv6]$.',i:['المركز هو نصف مجموع الطرفين.','Le centre est la demi-somme des extrémités.'],s:'$c=\\dfrac{-3+6}2=1{,}5$ et $r=\\dfrac{6-(-3)}2=4{,}5$.'}]},
{n:'Clôturer un champ',intro:'Un champ rectangulaire a pour longueur $L$ et pour largeur $\\ell$, en mètres : $45\\leq L\\leq46$ et $30\\leq\\ell\\leq31$.',q:[
 {t:'Encadrer son périmètre $P$.',i:['$P=2(L+\\ell)$.','$P=2(L+\\ell)$.'],s:'$75\\leq L+\\ell\\leq77$, donc $150\\leq P\\leq154$ m.'},
 {t:'Encadrer son aire.',i:['كل الحدود موجبة: نضربها.','Les bornes sont positives : on les multiplie.'],s:'$45\\times30\\leq\\mathcal A\\leq46\\times31$, soit $1\\,350\\leq\\mathcal A\\leq1\\,426$ m².'},
 {t:'Un mètre de clôture coûte $50$ MRU. Quelle somme faut-il prévoir pour être sûr d\'en avoir assez ?',i:['اضرب تأطير المحيط في $50$، ثم خذ أكبر قيمة.','Multiplier l\'encadrement de $P$ par $50$, puis prendre la plus grande valeur.'],s:'$7\\,500\\leq50P\\leq7\\,700$ : il faut prévoir $7\\,700$ MRU.'}]},
{n:'Valeur absolue',q:[
 {t:'Écrire sans barres $|1-\\sqrt2|$ et $|-7|$.',i:['هل $1-\\sqrt2$ موجب أم سالب؟','$1-\\sqrt2$ est-il positif ou négatif ?'],s:'$1-\\sqrt2<0$, donc $|1-\\sqrt2|=\\sqrt2-1$. $|-7|=7$.'},
 {t:'Résoudre $|x|=5$ et $|x|=-2$.',i:['هل يمكن أن تكون المسافة سالبة؟','Une distance peut-elle être négative ?'],s:'$|x|=5$ : $S=\\{-5\\pv5\\}$. $|x|=-2$ : $S=\\varnothing$.'},
 {t:'Résoudre $|x|\\leq2$ et $|x|\\geq3$.',i:['ارسم المستقيم المدرج وابدأ من الصفر.','Dessiner la droite graduée et partir de zéro.'],s:'$|x|\\leq2$ : $S=[-2\\pv2]$.<br>$|x|\\geq3$ : $S=\\,]-\\infty\\pv-3]\\cup[3\\pv+\\infty[$.'}]}]},

{id:'rac4',cl:'4AS',cahier:'4as',rang:2,fr:'Racines carrées',ar:'قسم 4AS، الفصل الثالث',arf:'Classe de 4AS, chapitre 3',simple:1,
cours:[
{id:'def',fr:'Notion de racine carrée',ar:'مربع مساحته a: كم طول ضلعه؟ الجواب هو الجذر التربيعي، وهو موجب دائمًا لأنه طول.',arf:'Un carré a pour aire a : combien mesure son côté ? La réponse est la racine carrée, toujours positive puisque c\'est une longueur.',b:[
 {t:'Définition',h:'Pour $a\\geq0$, $\\sqrt a$ est le réel <b>positif</b> dont le carré est $a$.<br>$(\\sqrt a)^2=a$.<br>Si $a<0$, $\\sqrt a$ n\'a pas de sens.<br>Pour tout réel $a$ : $\\sqrt{a^2}=|a|$.'},
 {k:1,t:'Calculer $\\sqrt{144}$ ; $\\sqrt{0{,}49}$ ; $\\sqrt{(-6)^2}$ ; $\\sqrt{(\\sqrt2-2)^2}$.',h:'$12$ ; $0{,}7$ ; $|-6|=6$.<br>$|\\sqrt2-2|=2-\\sqrt2$, car $\\sqrt2<2$.'}]},
{id:'equ',fr:'Équation $x^2=a$',ar:'عددان لهما المربع نفسه: العدد ومقابله. لا تنسَ الحل السالب. ولا يوجد عدد مربعه سالب.',arf:'Deux nombres ont le même carré : un nombre et son opposé. N\'oublie pas la solution négative. Aucun nombre n\'a un carré négatif.',b:[
 {t:'Trois cas',h:'$a<0$ : aucune solution.<br>$a=0$ : une solution, $0$.<br>$a>0$ : deux solutions, $\\sqrt a$ et $-\\sqrt a$.'},
 {k:1,t:'Résoudre $x^2=7$ ; $x^2=-3$ ; $x^2=81$.',h:'$S=\\{-\\sqrt7\\pv\\sqrt7\\}$<br>$S=\\varnothing$<br>$S=\\{-9\\pv9\\}$'}]},
{id:'com',fr:'Comparer',ar:'لمقارنة عددين موجبين فيهما جذور، قارن مربعيهما: تختفي الجذور.',arf:'Pour comparer deux nombres positifs avec des racines, compare leurs carrés : les racines disparaissent.',b:[
 {t:'Comparer par les carrés',h:'Si $a\\geq0$ et $b\\geq0$ : $a<b$ équivaut à $a^2<b^2$.'},
 {k:1,t:'Comparer $3\\sqrt5$ et $2\\sqrt{11}$.',h:'$(3\\sqrt5)^2=45$ et $(2\\sqrt{11})^2=44$. $45>44$, donc $3\\sqrt5>2\\sqrt{11}$.'}]},
{id:'pro',fr:'Produit et quotient',ar:'الجذر يحب الضرب والقسمة، لكنه لا يحب الجمع ولا الطرح: لا يمكن أن نفصل جذر مجموع.',arf:'La racine aime les produits et les quotients, mais pas les sommes ni les différences : on ne sépare jamais la racine d\'une somme.',b:[
 {t:'Règles',h:'Pour $x\\geq0$ et $y>0$ :$$\\sqrt{xy}=\\sqrt x\\sqrt y\\qquad\\sqrt{\\frac xy}=\\frac{\\sqrt x}{\\sqrt y}$$<b>Attention</b> : $\\sqrt{9+16}=5$, mais $\\sqrt9+\\sqrt{16}=7$.'},
 {k:1,t:'Calculer $\\sqrt2\\times\\sqrt{18}$ et $\\sqrt{\\dfrac{25}{49}}$.',h:'$\\sqrt{36}=6$ et $\\dfrac57$.'}]},
{id:'sim',fr:'Écrire sous la forme $b\\sqrt c$',ar:'ابحث داخل العدد عن أكبر مربع كامل: 4، 9، 16، 25، 36… ثم أخرج جذره. اختر عددًا وانظر.',arf:'Cherche dans le nombre le plus grand carré parfait : 4, 9, 16, 25, 36… puis sors sa racine. Choisis un nombre et regarde.',anim:'racine',b:[
 {t:'Méthode',h:'Si $a=b^2c$ avec $b\\geq0$ : $\\sqrt a=b\\sqrt c$.<br>$\\sqrt{a^{2n}}=a^n$ et $\\sqrt{a^{2n+1}}=a^n\\sqrt a$, pour $a\\geq0$.'},
 {k:1,t:'Simplifier $\\sqrt{72}$, $A=\\sqrt{50}-2\\sqrt8+\\sqrt{18}$ et $\\sqrt{2^7}$.',h:'$\\sqrt{72}=\\sqrt{36\\times2}=6\\sqrt2$<br>$A=5\\sqrt2-4\\sqrt2+3\\sqrt2=4\\sqrt2$<br>$\\sqrt{2^7}=2^3\\sqrt2=8\\sqrt2$'}]},
{id:'den',fr:'Dénominateur sans racine',ar:'لا نترك جذرًا في المقام. نضرب البسط والمقام في العدد نفسه: الجذر إذا كان وحده، أو المرافق إذا كان معه جمع أو طرح.',arf:'On ne laisse pas de racine en bas. On multiplie en haut et en bas par le même nombre : la racine si elle est seule, l\'expression conjuguée s\'il y a une somme ou une différence.',b:[
 {t:'Méthode',h:'Dénominateur $\\sqrt b$ : multiplier par $\\sqrt b$.<br>Dénominateur $\\sqrt a-\\sqrt b$ : multiplier par $\\sqrt a+\\sqrt b$, et inversement.'},
 {k:1,t:'Écrire sans racine au dénominateur $\\dfrac6{\\sqrt3}$ et $\\dfrac4{\\sqrt5-1}$.',h:'$\\dfrac{6\\sqrt3}3=2\\sqrt3$<br>$\\dfrac{4(\\sqrt5+1)}{(\\sqrt5-1)(\\sqrt5+1)}=\\dfrac{4(\\sqrt5+1)}4=\\sqrt5+1$'}]}],
qcm:[
{s:'def',q:'$\\sqrt{0{,}64}$ est égal à :',a:['$0{,}8$','$0{,}08$','$0{,}32$'],r:0,e:'$0{,}8\\times0{,}8=0{,}64$.'},
{s:'def',q:'$\\sqrt{(-9)^2}$ est égal à :',a:['$-9$','$81$','$9$'],r:2,e:'$\\sqrt{(-9)^2}=|-9|=9$.'},
{s:'def',q:'$\\sqrt{(1-\\sqrt3)^2}$ est égal à :',a:['$1-\\sqrt3$','$\\sqrt3-1$','$2$'],r:1,e:'$1-\\sqrt3$ est négatif : sa valeur absolue est $\\sqrt3-1$.'},
{s:'equ',q:'Les solutions de $x^2=16$ sont :',a:['$4$ et $-4$','$4$ seulement','$8$ et $-8$'],r:0,e:'$4^2=16$ et $(-4)^2=16$.'},
{s:'equ',q:'L\'équation $x^2=-5$ a pour solution :',a:['$\\sqrt5$ et $-\\sqrt5$','$-\\sqrt5$','aucun réel'],r:2,e:'Un carré n\'est jamais négatif.'},
{s:'com',q:'Comparer $2\\sqrt7$ et $5$ :',a:['$2\\sqrt7<5$','$2\\sqrt7>5$','$2\\sqrt7=5$'],r:1,e:'$(2\\sqrt7)^2=28$ et $5^2=25$.'},
{s:'pro',q:'$\\sqrt3\\times\\sqrt{12}$ est égal à :',a:['$6$','$\\sqrt{15}$','$36$'],r:0,e:'$\\sqrt{3\\times12}=\\sqrt{36}=6$.'},
{s:'pro',q:'$\\sqrt{36+64}$ est égal à :',a:['$14$','$100$','$10$'],r:2,e:'On additionne d\'abord : $\\sqrt{100}=10$.'},
{s:'sim',q:'$\\sqrt{45}$ est égal à :',a:['$5\\sqrt3$','$3\\sqrt5$','$9\\sqrt5$'],r:1,e:'$45=9\\times5$, donc $\\sqrt{45}=3\\sqrt5$.'},
{s:'den',q:'$\\dfrac{10}{\\sqrt5}$ est égal à :',a:['$2\\sqrt5$','$\\sqrt2$','$10\\sqrt5$'],r:0,e:'$\\frac{10\\sqrt5}5=2\\sqrt5$.'}],
type:[
{n:'Calculer directement',q:[
 {t:'$\\sqrt{225}$, $\\sqrt{\\dfrac49}$ et $\\sqrt{1{,}21}$',i:['ابحث عن العدد الموجب الذي مربعه يساوي كل واحد.','Chercher le nombre positif dont le carré est donné.'],s:'$15$ ; $\\dfrac23$ ; $1{,}1$.'},
 {t:'$\\sqrt{(-4)^2}$ et $\\sqrt{(\\sqrt5-3)^2}$',i:['$\\sqrt{a^2}=|a|$. هل $\\sqrt5-3$ موجب؟','$\\sqrt{a^2}=|a|$. $\\sqrt5-3$ est-il positif ?'],s:'$|-4|=4$. $\\sqrt5<3$, donc $|\\sqrt5-3|=3-\\sqrt5$.'},
 {t:'$\\sqrt{5^4}$ et $\\sqrt{3^5}$',i:['$3^5=3^4\\times3$.','$3^5=3^4\\times3$.'],s:'$5^2=25$ et $3^2\\sqrt3=9\\sqrt3$.'}]},
{n:'Réduire une somme',q:[
 {t:'Écrire $A=\\sqrt{75}-\\sqrt{12}+2\\sqrt{27}$ sous la forme $a\\sqrt3$.',i:['$75=25\\times3$، $12=4\\times3$، $27=9\\times3$.','$75=25\\times3$, $12=4\\times3$, $27=9\\times3$.'],s:'$A=5\\sqrt3-2\\sqrt3+6\\sqrt3=9\\sqrt3$.'},
 {t:'Écrire $B=\\sqrt{200}+\\sqrt{32}-3\\sqrt{50}$ sous la forme $a\\sqrt2$.',i:['$200=100\\times2$، $32=16\\times2$، $50=25\\times2$.','$200=100\\times2$, $32=16\\times2$, $50=25\\times2$.'],s:'$B=10\\sqrt2+4\\sqrt2-15\\sqrt2=-\\sqrt2$.'},
 {t:'Calculer $C=\\dfrac{\\sqrt{20}\\times\\sqrt5}{\\sqrt4}$.',i:['اجمع البسط تحت جذر واحد.','Réunir le numérateur sous une seule racine.'],s:'$C=\\dfrac{\\sqrt{100}}2=5$.'}]},
{n:'Développer avec des racines',q:[
 {t:'$A=(\\sqrt6+\\sqrt2)^2$',i:['الجداء المضاعف $2\\sqrt{12}$، ثم بسّطه.','Double produit $2\\sqrt{12}$, à simplifier.'],s:'$A=6+2\\sqrt{12}+2=8+4\\sqrt3$.'},
 {t:'$B=(3-\\sqrt5)(3+\\sqrt5)$',i:['$(a-b)(a+b)=a^2-b^2$.','$(a-b)(a+b)=a^2-b^2$.'],s:'$B=9-5=4$.'},
 {t:'$C=(2\\sqrt2+1)(\\sqrt2-3)$',i:['$2\\sqrt2\\times\\sqrt2=4$.','$2\\sqrt2\\times\\sqrt2=4$.'],s:'$C=4-6\\sqrt2+\\sqrt2-3=1-5\\sqrt2$.'}]},
{n:'Comparer et ranger',q:[
 {t:'Comparer $4\\sqrt3$ et $3\\sqrt5$.',i:['احسب المربعين.','Calculer les carrés.'],s:'$48>45$, donc $4\\sqrt3>3\\sqrt5$.'},
 {t:'Comparer $7$ et $5\\sqrt2$.',i:['$7^2=49$.','$7^2=49$.'],s:'$49<50$, donc $7<5\\sqrt2$.'},
 {t:'Ranger dans l\'ordre croissant $2\\sqrt5$, $3\\sqrt2$ et $\\sqrt{19}$.',i:['اكتب المربعات الثلاثة ورتبها.','Écrire les trois carrés et les ranger.'],s:'Carrés : $20$, $18$ et $19$. Donc $3\\sqrt2<\\sqrt{19}<2\\sqrt5$.'}]},
{n:'Dénominateurs',q:[
 {t:'Simplifier $\\dfrac{15}{\\sqrt5}$.',i:['اضرب في $\\sqrt5$.','Multiplier par $\\sqrt5$.'],s:'$\\dfrac{15\\sqrt5}5=3\\sqrt5$.'},
 {t:'Écrire sans racine au dénominateur $\\dfrac2{3-\\sqrt7}$.',i:['المرافق هو $3+\\sqrt7$.','L\'expression conjuguée est $3+\\sqrt7$.'],s:'$\\dfrac{2(3+\\sqrt7)}{9-7}=3+\\sqrt7$.'},
 {t:'Montrer que $\\dfrac1{\\sqrt2-1}-\\sqrt2$ est un entier.',i:['بسّط الكسر أولًا.','Simplifier d\'abord la fraction.'],s:'$\\dfrac1{\\sqrt2-1}=\\dfrac{\\sqrt2+1}{2-1}=\\sqrt2+1$, donc le résultat est $1$.'}]},
{n:'Le jardin carré',intro:'Un jardin carré a une aire de $48$ m².',q:[
 {t:'Donner la longueur exacte de son côté, sous la forme $a\\sqrt b$.',i:['$x^2=48$ و$x>0$.','$x^2=48$ et $x>0$.'],s:'$x=\\sqrt{48}=\\sqrt{16\\times3}=4\\sqrt3$ m.'},
 {t:'Calculer son périmètre, puis l\'arrondi au dixième.',i:['$\\sqrt3\\approx1{,}732$.','$\\sqrt3\\approx1{,}732$.'],s:'$4\\times4\\sqrt3=16\\sqrt3\\approx27{,}7$ m.'},
 {t:'Calculer la longueur exacte de sa diagonale.',i:['Pythagore: $d^2=48+48$.','Pythagore : $d^2=48+48$.'],s:'$d^2=96$, donc $d=\\sqrt{16\\times6}=4\\sqrt6$ m.'}]}]},

{id:'lit4',cl:'4AS',cahier:'4as',rang:3,fr:'Calcul littéral',ar:'قسم 4AS، الفصل الرابع',arf:'Classe de 4AS, chapitre 4',simple:1,
cours:[
{id:'red',fr:'Réduire une expression',ar:'الحرف مكان لعدد لا نعرفه بعد. نجمع المتشابه فقط: x² مع x²، وx مع x، والأعداد مع الأعداد.',arf:'Une lettre tient la place d\'un nombre qu\'on ne connaît pas encore. On regroupe seulement ce qui se ressemble : les x², les x, les nombres.',b:[
 {t:'Méthode',h:'On regroupe les termes de même nature, puis on les range suivant les puissances de $x$.<br>$1\\times x=x$ ; $(-1)\\times x=-x$.'},
 {t:'Supprimer les parenthèses',h:'$a+(b-c)=a+b-c$<br>$a-(b-c)=a-b+c$<br>Après un signe $-$, on change tous les signes de la parenthèse.'},
 {k:1,t:'Réduire $A=4-3x+7x^2+8x-9-2x^2$ et $B=4x-(2x-7)+(3-x)$.',h:'$A=5x^2+5x-5$<br>$B=4x-2x+7+3-x=x+10$'}]},
{id:'dev',fr:'Développer',ar:'كل حد من القوس الأول يضرب كل حد من الثاني: أربع خانات في الجدول، ثم نجمع الحدين في x. غيّر الأعداد وانظر.',arf:'Chaque terme de la première parenthèse multiplie chaque terme de la seconde : quatre cases dans le tableau, puis on réunit les deux termes en x. Change les nombres et regarde.',anim:'grille',b:[
 {t:'Distributivité',h:'$k(a+b)=ka+kb$<br>$$(a+b)(x+y)=ax+ay+bx+by$$'},
 {k:1,t:'Développer et réduire $C=(2x+3)(x-5)$.',h:'$C=2x^2-10x+3x-15=2x^2-7x-15$.'}]},
{id:'ide',fr:'Identités remarquables',ar:'مربع المجموع ليس مجموع المربعين: ينقصه المستطيلان ab. حرّك a وb وانظر إلى المساحات.',arf:'Le carré d\'une somme n\'est pas la somme des carrés : il manque les deux rectangles ab. Déplace a et b et regarde les aires.',anim:'carre',b:[
 {t:'À connaître par cœur',h:'$$(a+b)^2=a^2+2ab+b^2$$$$(a-b)^2=a^2-2ab+b^2$$$$(a+b)(a-b)=a^2-b^2$$'},
 {k:1,t:'Développer $(3x+2)^2$ ; $(2x-5)^2$ ; $(x+6)(x-6)$, puis calculer $103^2$ sans calculatrice.',h:'$9x^2+12x+4$<br>$4x^2-20x+25$<br>$x^2-36$<br>$103^2=(100+3)^2=10\\,000+600+9=10\\,609$'}]},
{id:'fac',fr:'Factoriser avec un facteur commun',ar:'نبحث عن عدد أو حرف أو قوس يتكرر في كل الحدود، ونخرجه أمام القوس.',arf:'On cherche un nombre, une lettre ou une parenthèse présent dans tous les termes, et on le met devant.',b:[
 {t:'Méthode',h:'$$ax+ay=a(x+y)$$Factoriser, c\'est transformer une somme ou une différence en produit.'},
 {k:1,t:'Factoriser $D=12x+18$ ; $E=15x^2-10x$ ; $F=(x+4)(2x-1)+(x+4)(x-3)$ ; $G=(x-1)^2-(x-1)$.',h:'$D=6(2x+3)$<br>$E=5x(3x-2)$<br>$F=(x+4)(3x-4)$<br>$G=(x-1)[(x-1)-1]=(x-1)(x-2)$'}]},
{id:'fid',fr:'Factoriser avec une identité',ar:'لا يوجد عامل مشترك؟ ابحث عن مربعين. فرق مربعين يعطي قوسين، وثلاثة حدود قد تكون مربعًا كاملًا.',arf:'Pas de facteur commun ? Cherche des carrés. Une différence de deux carrés donne deux parenthèses, et trois termes cachent parfois un carré.',b:[
 {t:'Règles',h:'$a^2+2ab+b^2=(a+b)^2$<br>$a^2-2ab+b^2=(a-b)^2$<br>$a^2-b^2=(a+b)(a-b)$'},
 {k:1,t:'Factoriser $9x^2+30x+25$ ; $x^2-14x+49$ ; $16x^2-81$ ; $(x+2)^2-9$.',h:'$(3x+5)^2$<br>$(x-7)^2$<br>$(4x+9)(4x-9)$<br>$(x+2+3)(x+2-3)=(x+5)(x-1)$'}]}],
qcm:[
{s:'red',q:'$5x-3+2x+7$ est égal à :',a:['$7x+4$','$11x$','$7x+10$'],r:0,e:'$5x+2x=7x$ et $-3+7=4$. On ne peut pas ajouter $7x$ et $4$.'},
{s:'red',q:'$3x-(x-4)$ est égal à :',a:['$2x-4$','$4x-4$','$2x+4$'],r:2,e:'$3x-x+4=2x+4$.'},
{s:'dev',q:'$3(2x-5)$ est égal à :',a:['$6x-5$','$6x-15$','$5x-8$'],r:1,e:'Le $3$ multiplie les deux termes.'},
{s:'dev',q:'$(x+2)(x+3)$ est égal à :',a:['$x^2+5x+6$','$x^2+6$','$x^2+5x+5$'],r:0,e:'$x^2+3x+2x+6$.'},
{s:'ide',q:'$(x+4)^2$ est égal à :',a:['$x^2+16$','$x^2+4x+16$','$x^2+8x+16$'],r:2,e:'Il ne faut pas oublier le double produit $2\\times x\\times4=8x$.'},
{s:'ide',q:'$(x-7)(x+7)$ est égal à :',a:['$x^2-14x+49$','$x^2-49$','$x^2+49$'],r:1,e:'$(a-b)(a+b)=a^2-b^2$.'},
{s:'fac',q:'$8x+12$ est égal à :',a:['$4(2x+3)$','$4(2x+12)$','$8(x+4)$'],r:0,e:'$8x=4\\times2x$ et $12=4\\times3$.'},
{s:'fac',q:'$7x^2-x$ est égal à :',a:['$7x(x-1)$','$6x$','$x(7x-1)$'],r:2,e:'$x=x\\times1$ : il reste $1$ dans la parenthèse.'},
{s:'fid',q:'$x^2-25$ est égal à :',a:['$(x-5)^2$','$(x-5)(x+5)$','$(x-25)(x+1)$'],r:1,e:'Différence de deux carrés : $x^2-5^2$.'},
{s:'fid',q:'$x^2-6x+9$ est égal à :',a:['$(x-3)^2$','$(x+3)^2$','$(x-3)(x+3)$'],r:0,e:'$x^2-2\\times x\\times3+3^2$.'}],
type:[
{n:'Réduire, puis calculer',q:[
 {t:'Réduire et ordonner $A=2x^2-5x+3-x^2+9x-8$.',i:['ضع خطًا تحت الحدود المتشابهة بلون واحد.','Souligner les termes de même nature d\'une même couleur.'],s:'$A=x^2+4x-5$.'},
 {t:'Réduire $B=6-(3x-2)+(x-9)$.',i:['علامة $-$ تغيّر إشارتي القوس الأول.','Le signe $-$ change les deux signes de la première parenthèse.'],s:'$B=6-3x+2+x-9=-2x-1$.'},
 {t:'Calculer $A$ pour $x=-1$.',i:['$(-1)^2=1$.','$(-1)^2=1$.'],s:'$A=1-4-5=-8$.'}]},
{n:'Développer et réduire',q:[
 {t:'$A=(x-4)(3x+2)$',i:['أربعة جداءات.','Quatre produits.'],s:'$A=3x^2+2x-12x-8=3x^2-10x-8$.'},
 {t:'$B=5x(x-2)-(x+3)(x-1)$',i:['انشر الجداء الثاني داخل قوس أولًا.','Développer d\'abord le second produit entre parenthèses.'],s:'$B=5x^2-10x-(x^2+2x-3)=4x^2-12x+3$.'}]},
{n:'Identités remarquables',intro:'Développer.',q:[
 {t:'$A=(x+9)^2$',i:['$2\\times x\\times9$.','$2\\times x\\times9$.'],s:'$A=x^2+18x+81$.'},
 {t:'$B=(4x-1)^2$',i:['$(4x)^2=16x^2$.','$(4x)^2=16x^2$.'],s:'$B=16x^2-8x+1$.'},
 {t:'$C=(5x-2)(5x+2)$',i:['$a^2-b^2$.','$a^2-b^2$.'],s:'$C=25x^2-4$.'},
 {t:'Calculer sans calculatrice $49\\times51$.',i:['$49=50-1$ و$51=50+1$.','$49=50-1$ et $51=50+1$.'],s:'$50^2-1^2=2\\,499$.'}]},
{n:'Facteur commun',intro:'Factoriser.',q:[
 {t:'$A=21x-14$',i:['قاسم مشترك للعددين $21$ و$14$.','Un diviseur commun à $21$ et $14$.'],s:'$A=7(3x-2)$.'},
 {t:'$B=4x^2+6x$',i:['العامل المشترك فيه عدد وحرف.','Le facteur commun contient un nombre et une lettre.'],s:'$B=2x(2x+3)$.'},
 {t:'$C=(x-3)(5x+1)-(x-3)(2x+7)$',i:['العامل المشترك قوس كامل.','Le facteur commun est une parenthèse.'],s:'$C=(x-3)[(5x+1)-(2x+7)]=(x-3)(3x-6)=3(x-3)(x-2)$.'}]},
{n:'Reconnaître une identité',intro:'Factoriser.',q:[
 {t:'$A=25x^2+20x+4$',i:['$25x^2=(5x)^2$ و$4=2^2$.','$25x^2=(5x)^2$ et $4=2^2$.'],s:'$A=(5x+2)^2$.'},
 {t:'$B=49-x^2$',i:['فرق مربعين.','Différence de deux carrés.'],s:'$B=(7-x)(7+x)$.'},
 {t:'$C=(x-1)^2-16$',i:['$16=4^2$، و$a=x-1$.','$16=4^2$ et $a=x-1$.'],s:'$C=(x-1-4)(x-1+4)=(x-5)(x+3)$.'}]},
{n:'L\'allée du bassin',intro:'Un bassin carré de côté $x$ m est entouré d\'une allée de $3$ m de large. L\'ensemble forme un grand carré.',q:[
 {t:'Exprimer le côté du grand carré, puis l\'aire de l\'allée, en fonction de $x$.',i:['نضيف $3$ من كل جهة.','On ajoute $3$ de chaque côté.'],s:'Côté : $x+6$. Aire de l\'allée : $(x+6)^2-x^2$.'},
 {t:'Développer et réduire cette aire, puis la factoriser.',i:['$x^2$ يختفي.','Les $x^2$ disparaissent.'],s:'$x^2+12x+36-x^2=12x+36=12(x+3)$.'},
 {t:'Calculer l\'aire de l\'allée pour $x=4$. Vérifier avec la première expression.',i:['$12\\times7$.','$12\\times7$.'],s:'$12\\times7=84$ m². Vérification : $10^2-4^2=100-16=84$.'}]}]});
