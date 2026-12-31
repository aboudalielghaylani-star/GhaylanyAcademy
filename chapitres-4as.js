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
 {t:'Résoudre $|x|\\leq2$ et $|x|\\geq3$.',i:['ارسم المستقيم المدرج وابدأ من الصفر.','Dessiner la droite graduée et partir de zéro.'],s:'$|x|\\leq2$ : $S=[-2\\pv2]$.<br>$|x|\\geq3$ : $S=\\,]-\\infty\\pv-3]\\cup[3\\pv+\\infty[$.'}]}]});
