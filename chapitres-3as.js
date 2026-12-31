// Chapitres du cahier 3AS
(window.CHAPS??=[]).push(
{id:'arith3',cl:'3AS',cahier:'3as',rang:0,fr:'Arithmétique',ar:'قسم 3AS، الفصل الأول',arf:'Classe de 3AS, chapitre 1',simple:1,
cours:[
{id:'div',fr:'Division, multiples et diviseurs',ar:'نوزع a على مجموعات متساوية، في كل مجموعة b. عدد المجموعات هو q، وما يبقى هو r. إذا لم يبق شيء، فإن a مضاعف للعدد b.',arf:'On partage a en paquets de b. Le nombre de paquets est q, et ce qui reste est r. S\'il ne reste rien, a est un multiple de b.',b:[
 {t:'Division euclidienne',h:'Diviser $a$ par $b$ ($b\\neq0$), c\'est trouver le quotient $q$ et le reste $r$ tels que :$$a=b\\times q+r\\quad\\text{et}\\quad0\\leq r<b$$'},
 {t:'Multiple et diviseur',h:'Si le reste est nul, $a=b\\times q$ : $b$ est un <b>diviseur</b> de $a$ et $a$ est un <b>multiple</b> de $b$.<br>La somme et la différence de deux multiples d\'un entier sont aussi des multiples de cet entier.'},
 {k:1,t:'a) Effectuer la division euclidienne de $157$ par $9$.<br>b) Sans division, montrer que $735$ est un multiple de $7$.<br>c) Donner tous les diviseurs de $36$.',h:'a) $157=9\\times17+4$ et $0\\leq4<9$ : $q=17$ et $r=4$.<br>b) $735=700+35$ : ces deux nombres sont des multiples de $7$, donc leur somme aussi.<br>c) $36=1\\times36=2\\times18=3\\times12=4\\times9=6\\times6$. Diviseurs : $1$, $2$, $3$, $4$, $6$, $9$, $12$, $18$, $36$.'}]},
{id:'crit',fr:'Critères de divisibilité',ar:'حيل سريعة لتعرف هل القسمة صحيحة دون أن تقسم: ننظر إلى آخر الأرقام، أو نجمع الأرقام كلها.',arf:'Des astuces pour savoir si la division tombe juste sans la faire : on regarde les derniers chiffres, ou on additionne tous les chiffres.',b:[
 {t:'À retenir',h:'<table><tr><th>Par</th><th>Condition</th></tr><tr><td>$2$</td><td>se termine par $0$, $2$, $4$, $6$ ou $8$</td></tr><tr><td>$3$</td><td>somme des chiffres divisible par $3$</td></tr><tr><td>$4$</td><td>deux derniers chiffres divisibles par $4$</td></tr><tr><td>$5$</td><td>se termine par $0$ ou $5$</td></tr><tr><td>$8$</td><td>trois derniers chiffres divisibles par $8$</td></tr><tr><td>$9$</td><td>somme des chiffres divisible par $9$</td></tr><tr><td>$10$</td><td>se termine par $0$</td></tr><tr><td>$11$</td><td>différence entre la somme des chiffres de rang pair et celle des chiffres de rang impair divisible par $11$</td></tr></table>'},
 {k:1,t:'Par quels nombres parmi $2$, $3$, $4$, $5$, $8$, $9$, $10$ et $11$ les entiers $561$ et $1\\,408$ sont-ils divisibles ?',h:'$561$ : $5+6+1=12$, divisible par $3$ ; $(5+1)-6=0$, divisible par $11$.<br>$1\\,408$ : divisible par $2$, par $4$ ($08$), par $8$ ($408=8\\times51$) et par $11$ ($(1+0)-(4+8)=-11$).'}]},
{id:'prem',fr:'Nombres premiers',ar:'العدد الأولي لا يقبل القسمة إلا على 1 وعلى نفسه. وكل عدد آخر أكبر من 1 يُكتب جداء أعداد أولية.',arf:'Un nombre premier n\'est divisible que par 1 et par lui-même. Tout autre entier supérieur à 1 s\'écrit comme un produit de nombres premiers.',b:[
 {t:'Définition',h:'Un entier naturel est <b>premier</b> s\'il a exactement deux diviseurs : $1$ et lui-même.<br>Les premiers inférieurs à $50$ : $2$, $3$, $5$, $7$, $11$, $13$, $17$, $19$, $23$, $29$, $31$, $37$, $41$, $43$, $47$.<br>Attention : $1$ n\'est pas premier.'},
 {t:'Reconnaître un nombre premier',h:'$p>1$ est premier s\'il n\'est divisible par aucun nombre premier $n$ tel que $n^2\\leq p$.'},
 {k:1,t:'a) $173$ est-il premier ?<br>b) Décomposer $408$ en facteurs premiers.',h:'a) $13^2=169\\leq173$ et $17^2=289>173$ : on essaie $2$, $3$, $5$, $7$, $11$ et $13$. Aucun ne divise $173$ : il est premier.<br>b) $408=2\\times204=2^2\\times102=2^3\\times51=2^3\\times3\\times17$.'}]},
{id:'pgcd',fr:'PGCD et PPCM',ar:'القاسم المشترك الأكبر للتقسيم إلى مجموعات متساوية، والمضاعف المشترك الأصغر للقاء من جديد. نفكك العددين إلى عوامل أولية، ثم نختار الأسس.',arf:'Le PGCD sert à partager en lots égaux, le PPCM à savoir quand on se retrouve. On décompose les deux nombres, puis on choisit les exposants.',b:[
 {t:'Méthode',h:'Après décomposition en facteurs premiers :<br><b>PGCD</b> : facteurs communs, avec le plus petit exposant.<br><b>PPCM</b> : tous les facteurs, avec le plus grand exposant.'},
 {t:'Vocabulaire',h:'Si $\\mathrm{PGCD}(a\\pv b)=1$, $a$ et $b$ sont <b>premiers entre eux</b> et la fraction $\\dfrac ab$ est <b>irréductible</b>.'},
 {k:1,t:'Calculer le PGCD et le PPCM de $504$ et $720$, puis simplifier $\\dfrac{504}{720}$.',h:'$504=2^3\\times3^2\\times7$ et $720=2^4\\times3^2\\times5$.<br>$\\mathrm{PGCD}=2^3\\times3^2=72$.<br>$\\mathrm{PPCM}=2^4\\times3^2\\times5\\times7=5\\,040$.<br>$\\dfrac{504}{720}=\\dfrac{504\\div72}{720\\div72}=\\dfrac7{10}$.'}]},
{id:'alg',fr:'Algorithme d\'Euclide',ar:'طريقة سريعة لحساب القاسم المشترك الأكبر: نقسم العدد الكبير على الصغير، ثم الصغير على الباقي، ونعيد حتى يصير الباقي 0. اختر عددين وجرّب.',arf:'Une méthode rapide pour le PGCD : on divise le grand par le petit, puis le petit par le reste, jusqu\'à un reste nul. Choisis deux nombres et essaie.',anim:'euclide',b:[
 {t:'Méthode',h:'Si $r$ est le reste de la division de $a$ par $b$ :$$\\mathrm{PGCD}(a\\pv b)=\\mathrm{PGCD}(b\\pv r)$$Le PGCD est le <b>dernier reste non nul</b>.'},
 {t:'Autre méthode : soustractions successives',h:'Si $a>b$ : $\\mathrm{PGCD}(a\\pv b)=\\mathrm{PGCD}(b\\pv a-b)$. Le PGCD est la dernière différence non nulle.'},
 {k:1,t:'Calculer $\\mathrm{PGCD}(1\\,470\\pv1\\,386)$ par l\'algorithme d\'Euclide.',h:'$1\\,470=1\\,386\\times1+84$<br>$1\\,386=84\\times16+42$<br>$84=42\\times2+0$<br>Donc $\\mathrm{PGCD}(1\\,470\\pv1\\,386)=42$.'}]},
{id:'bin',fr:'Numération binaire',ar:'الحاسوب يكتب الأعداد بالرقمين 0 و1 فقط. كل خانة تساوي ضعف التي على يمينها. اضغط على الخانات وانظر إلى العدد.',arf:'L\'ordinateur écrit les nombres avec 0 et 1 seulement. Chaque rang vaut le double du rang à sa droite. Touche les cases et regarde le nombre.',anim:'binaire',b:[
 {t:'Base 2',h:'Chaque bit représente une puissance de $2$ : $1$, $2$, $4$, $8$, $16$, $32$, $64$…<br>$(17)_{10}=(10001)_2$ car $17=16+1$.'},
 {t:'Opérations',h:'$0+1=1$ ; $1+1=10$ (on pose $0$ et on retient $1$) ; $1+1+1=11$.'},
 {k:1,t:'Convertir $26$ en binaire, puis $(1011010)_2$ en décimal.',h:'$26=16+8+2$, donc $(26)_{10}=(11010)_2$.<br>$(1011010)_2=64+16+8+2=90$.'}]}],
qcm:[
{s:'div',q:'Le reste de la division euclidienne de $200$ par $7$ est :',a:['$3$','$4$','$28$'],r:1,e:'$200=7\\times28+4$ : le quotient est $28$ et le reste est $4$.'},
{s:'div',q:'Combien $12$ a-t-il de diviseurs ?',a:['$4$','$5$','$6$'],r:2,e:'$1$, $2$, $3$, $4$, $6$ et $12$.'},
{s:'crit',q:'Lequel de ces nombres est divisible par $9$ ?',a:['$4\\,527$','$3\\,719$','$6\\,130$'],r:0,e:'$4+5+2+7=18$, et $18$ est divisible par $9$.'},
{s:'crit',q:'Le nombre $235\\,\\square$ est divisible par $4$ si le chiffre manquant est :',a:['$0$','$5$','$2$'],r:2,e:'$52=4\\times13$, donc $2\\,352$ est divisible par $4$.'},
{s:'prem',q:'Lequel de ces nombres est premier ?',a:['$51$','$53$','$91$'],r:1,e:'$51=3\\times17$ et $91=7\\times13$.'},
{s:'prem',q:'La décomposition de $360$ en facteurs premiers est :',a:['$2^2\\times3^2\\times10$','$2^3\\times3^2\\times5$','$2^3\\times45$'],r:1,e:'$10$ et $45$ ne sont pas des nombres premiers.'},
{s:'pgcd',q:'$\\mathrm{PGCD}(24\\pv36)$ est égal à :',a:['$12$','$6$','$72$'],r:0,e:'$24=2^3\\times3$ et $36=2^2\\times3^2$, donc $\\mathrm{PGCD}=2^2\\times3=12$.'},
{s:'pgcd',q:'$\\mathrm{PPCM}(8\\pv12)$ est égal à :',a:['$4$','$96$','$24$'],r:2,e:'$8=2^3$ et $12=2^2\\times3$, donc $\\mathrm{PPCM}=2^3\\times3=24$.'},
{s:'alg',q:'$84=30\\times2+24$. Donc $\\mathrm{PGCD}(84\\pv30)$ est égal à :',a:['$\\mathrm{PGCD}(30\\pv24)$','$\\mathrm{PGCD}(84\\pv24)$','$\\mathrm{PGCD}(30\\pv2)$'],r:0,e:'On garde le diviseur et le reste.'},
{s:'bin',q:'$(1101)_2$ est égal à :',a:['$11$','$13$','$26$'],r:1,e:'$8+4+0+1=13$.'}],
type:[
{n:'Décomposer pour simplifier',q:[
 {t:'Décomposer $252$ et $360$ en facteurs premiers.',i:['ابدأ بالقسمة على $2$ ما دامت ممكنة، ثم على $3$، ثم على $5$ و$7$.','Diviser par $2$ tant que c\'est possible, puis par $3$, puis par $5$ et $7$.'],s:'$252=2^2\\times3^2\\times7$ et $360=2^3\\times3^2\\times5$.'},
 {t:'En déduire leur PGCD et leur PPCM.',i:['PGCD: العوامل المشتركة بأصغر أس. PPCM: كل العوامل بأكبر أس.','PGCD : facteurs communs, plus petit exposant. PPCM : tous les facteurs, plus grand exposant.'],s:'$\\mathrm{PGCD}=2^2\\times3^2=36$ et $\\mathrm{PPCM}=2^3\\times3^2\\times5\\times7=2\\,520$.'},
 {t:'Rendre irréductible la fraction $\\dfrac{252}{360}$.',i:['اقسم البسط والمقام على القاسم المشترك الأكبر.','Diviser le numérateur et le dénominateur par le PGCD.'],s:'$\\dfrac{252}{360}=\\dfrac{252\\div36}{360\\div36}=\\dfrac7{10}$.'}]},
{n:'Des lots identiques',intro:'Une école reçoit $120$ cahiers et $84$ stylos. Elle veut faire des lots tous identiques, en utilisant tout.',q:[
 {t:'Quel est le plus grand nombre de lots possible ?',i:['عدد المجموعات يقسم $120$ ويقسم $84$. نبحث عن أكبر عدد.','Le nombre de lots divise $120$ et $84$. On cherche le plus grand.'],s:'$120=2^3\\times3\\times5$ et $84=2^2\\times3\\times7$, donc $\\mathrm{PGCD}(120\\pv84)=2^2\\times3=12$. On peut faire $12$ lots.'},
 {t:'Que contient chaque lot ?',i:['اقسم كل عدد على عدد المجموعات.','Diviser chaque quantité par le nombre de lots.'],s:'$120\\div12=10$ cahiers et $84\\div12=7$ stylos.'}]},
{n:'Deux bus',intro:'Deux bus partent ensemble de la gare à $7$ h. Le premier part ensuite toutes les $18$ minutes, le second toutes les $24$ minutes.',q:[
 {t:'Après combien de minutes partiront-ils de nouveau ensemble ?',i:['نبحث عن أول مضاعف مشترك للعددين $18$ و$24$.','On cherche le premier multiple commun à $18$ et $24$.'],s:'$18=2\\times3^2$ et $24=2^3\\times3$, donc $\\mathrm{PPCM}(18\\pv24)=2^3\\times3^2=72$ minutes.'},
 {t:'À quelle heure ? Combien de départs chaque bus aura-t-il faits entre-temps, sans compter celui de $7$ h ?',i:['حوّل الدقائق إلى ساعات، ثم اقسم $72$ على كل مدة.','Convertir en heures, puis diviser $72$ par chaque durée.'],s:'$72$ min $=1$ h $12$ min : ils repartent ensemble à $8$ h $12$. Premier bus : $72\\div18=4$ départs. Second bus : $72\\div24=3$ départs, celui de $8$ h $12$ compris.'}]},
{n:'Euclide',q:[
 {t:'Calculer $\\mathrm{PGCD}(1\\,071\\pv462)$ par l\'algorithme d\'Euclide.',i:['اقسم $1\\,071$ على $462$، ثم $462$ على الباقي، وهكذا.','Diviser $1\\,071$ par $462$, puis $462$ par le reste, et continuer.'],s:'$1\\,071=462\\times2+147$<br>$462=147\\times3+21$<br>$147=21\\times7+0$<br>Donc le PGCD est $21$.'},
 {t:'$1\\,071$ et $462$ sont-ils premiers entre eux ?',i:['العددان أوليان فيما بينهما إذا كان القاسم المشترك الأكبر يساوي $1$.','Deux nombres sont premiers entre eux si leur PGCD est $1$.'],s:'Non, car leur PGCD est $21\\neq1$.'},
 {t:'Simplifier $\\dfrac{462}{1\\,071}$.',i:['اقسم على $21$.','Diviser par $21$.'],s:'$\\dfrac{462}{1\\,071}=\\dfrac{22}{51}$.'}]},
{n:'Premier ou divisible ?',q:[
 {t:'Montrer que $211$ est un nombre premier.',i:['$13^2=169$ و$17^2=289$: ما هي الأعداد الأولية التي نجربها؟','$13^2=169$ et $17^2=289$ : quels nombres premiers faut-il essayer ?'],s:'On essaie $2$, $3$, $5$, $7$, $11$ et $13$. Aucun ne divise $211$ ($211=7\\times30+1=11\\times19+2=13\\times16+3$). Comme $17^2>211$, $211$ est premier.'},
 {t:'Trouver le chiffre $x$ pour que le nombre $4x7$ (centaines $4$, dizaines $x$, unités $7$) soit divisible par $9$.',i:['مجموع الأرقام $4+x+7$ يجب أن يقبل القسمة على $9$.','La somme $4+x+7$ doit être divisible par $9$.'],s:'$11+x$ est divisible par $9$ pour $x=7$, car $11+7=18$. Le nombre est $477$.'}]},
{n:'En base 2',q:[
 {t:'Écrire $22$ en binaire.',i:['اكتب $22$ مجموع قوى للعدد $2$.','Écrire $22$ comme somme de puissances de $2$.'],s:'$22=16+4+2$, donc $(22)_{10}=(10110)_2$.'},
 {t:'Écrire $(1001101)_2$ en base $10$.',i:['قيم الخانات من اليمين: $1$، $2$، $4$، $8$، $16$، $32$، $64$.','Valeurs des rangs, de droite à gauche : $1$, $2$, $4$, $8$, $16$, $32$, $64$.'],s:'$64+8+4+1=77$.'},
 {t:'Calculer $(10110)_2+(1101)_2$, puis vérifier en base $10$.',i:['$1+1=10$: نكتب $0$ ونحتفظ بـ $1$.','$1+1=10$ : on pose $0$ et on retient $1$.'],s:'$(10110)_2+(1101)_2=(100011)_2$. Vérification : $22+13=35=32+2+1$.'}]}]},

{id:'reels3',cl:'3AS',cahier:'3as',rang:1,fr:'Nombres réels et opérations',ar:'قسم 3AS، الفصل الثاني',arf:'Classe de 3AS, chapitre 2',simple:1,
cours:[
{id:'ens',fr:'Ensembles de nombres',ar:'المجموعات متداخلة مثل العلب: كل علبة داخل الأكبر منها. نضع العدد في أصغر علبة تحتويه، بعد تبسيطه. جرّب بنفسك.',arf:'Les ensembles s\'emboîtent comme des boîtes. On simplifie le nombre, puis on le place dans la plus petite boîte qui le contient. À toi d\'essayer.',anim:'ensembles',b:[
 {t:'À retenir',h:'$$\\mathbb N\\subset\\mathbb Z\\subset\\mathbb D\\subset\\mathbb Q\\subset\\RR$$$\\sqrt2$ et $\\pi$ ne sont pas rationnels : ce sont des <b>irrationnels</b>.<br>$\\in$ relie un nombre à un ensemble, $\\subset$ relie deux ensembles.'},
 {t:'Développement décimal',h:'<b>Limité</b> : décimal. $\\frac38=0{,}375$.<br><b>Illimité périodique</b> : rationnel. $\\frac5{11}=0{,}4545\\dots$<br><b>Illimité non périodique</b> : irrationnel. $\\sqrt2=1{,}4142\\dots$'},
 {k:1,t:'Écrire $x=0{,}272727\\dots$ sous forme d\'une fraction irréductible.',h:'La période a deux chiffres : on multiplie par $100$.<br>$100x=27+x$, donc $99x=27$ et $x=\\dfrac{27}{99}=\\dfrac3{11}$.'}]},
{id:'op',fr:'Calculer avec les réels',ar:'انتبه للإشارة أمام القوس: علامة − تغيّر إشارة كل ما في داخله. والقسمة على كسر هي الضرب في مقلوبه.',arf:'Attention au signe devant la parenthèse : un − change le signe de tout ce qu\'elle contient. Diviser par une fraction, c\'est multiplier par son inverse.',b:[
 {t:'Signes et parenthèses',h:'$-(a+b)=-a-b$ ; $-(a-b)=-a+b$.<br>Un produit est positif si le nombre de facteurs négatifs est pair, négatif s\'il est impair.<br>$a\\times b=0$ équivaut à $a=0$ ou $b=0$.'},
 {t:'Distributivité',h:'$k(a+b)=ka+kb$<br>$(a+b)(c+d)=ac+ad+bc+bd$'},
 {t:'Fractions',h:'$$\\frac ac+\\frac bd=\\frac{ad+bc}{cd}\\qquad\\frac ab\\times\\frac cd=\\frac{ac}{bd}$$$$\\frac{\\;\\frac ab\\;}{\\frac cd}=\\frac ab\\times\\frac dc$$'},
 {k:1,t:'Simplifier $A=-2\\sqrt5-(2\\sqrt3-4)+(\\sqrt5-\\sqrt3+1)$.',h:'$A=-2\\sqrt5-2\\sqrt3+4+\\sqrt5-\\sqrt3+1=-\\sqrt5-3\\sqrt3+5$.'}]},
{id:'rac',fr:'Racine carrée',ar:'لتبسيط جذر، ابحث داخل العدد عن أكبر مربع كامل وأخرجه. اختر عددًا وانظر كيف يُبسط.',arf:'Pour simplifier une racine, cherche dans le nombre le plus grand carré parfait et sors-le. Choisis un nombre et regarde.',anim:'racine',b:[
 {t:'Définition',h:'Pour $a\\geq0$, $\\sqrt a$ est le réel <b>positif</b> dont le carré est $a$.<br>$\\sqrt{a^2}=|a|$ : par exemple $\\sqrt{(-5)^2}=5$.'},
 {t:'Équation $x^2=a$',h:'$a<0$ : aucune solution.<br>$a=0$ : une solution, $0$.<br>$a>0$ : deux solutions, $\\sqrt a$ et $-\\sqrt a$.'},
 {t:'Règles de calcul',h:'Pour $x\\geq0$ et $y>0$ :$$\\sqrt{xy}=\\sqrt x\\sqrt y\\qquad\\sqrt{\\frac xy}=\\frac{\\sqrt x}{\\sqrt y}$$Attention : $\\sqrt{16+9}=5$, mais $\\sqrt{16}+\\sqrt9=7$.'},
 {t:'Dénominateur sans racine',h:'On multiplie en haut et en bas par $\\sqrt b$, ou par l\'expression conjuguée : celle de $\\sqrt a+\\sqrt b$ est $\\sqrt a-\\sqrt b$.'},
 {k:1,t:'a) Simplifier $2\\sqrt{27}-5\\sqrt{48}+3\\sqrt{300}$.<br>b) Écrire $\\dfrac1{\\sqrt5+\\sqrt3}$ sans racine au dénominateur.',h:'a) $2\\times3\\sqrt3-5\\times4\\sqrt3+3\\times10\\sqrt3=16\\sqrt3$.<br>b) $\\dfrac{\\sqrt5-\\sqrt3}{(\\sqrt5+\\sqrt3)(\\sqrt5-\\sqrt3)}=\\dfrac{\\sqrt5-\\sqrt3}2$.'}]},
{id:'cub',fr:'Racine cubique',ar:'الجذر التكعيبي يرجعنا من الحجم إلى طول حرف المكعب. وهو موجود أيضًا للأعداد السالبة، بخلاف الجذر التربيعي.',arf:'La racine cubique fait passer du volume d\'un cube à son arête. Elle existe aussi pour les nombres négatifs, contrairement à la racine carrée.',b:[
 {t:'Définition',h:'$$x=\\sqrt[3]a\\iff x^3=a$$$\\sqrt[3]{-a}=-\\sqrt[3]a$ : par exemple $\\sqrt[3]{-8}=-2$.'},
 {t:'Cubes à connaître',h:'$1$, $8$, $27$, $64$, $125$, $216$, $343$, $512$, $729$, $1\\,000$.'},
 {t:'Règles de calcul',h:'$$\\sqrt[3]{xy}=\\sqrt[3]x\\,\\sqrt[3]y\\qquad\\sqrt[3]{b^3c}=b\\sqrt[3]c$$'},
 {k:1,t:'Simplifier $A=\\sqrt[3]{16}+5\\sqrt[3]{54}-\\sqrt[3]{128}$.',h:'$A=2\\sqrt[3]2+5\\times3\\sqrt[3]2-4\\sqrt[3]2=13\\sqrt[3]2$.'}]},
{id:'pui',fr:'Puissances et priorités',ar:'الأس السالب لا يعني عددًا سالبًا، بل يعني المقلوب. وفي الحساب: القوى أولًا، ثم الضرب والقسمة، ثم الجمع والطرح.',arf:'Un exposant négatif ne donne pas un nombre négatif : il donne l\'inverse. Dans un calcul : d\'abord les puissances, puis × et ÷, puis + et −.',b:[
 {t:'Règles',h:'$$a^n\\times a^p=a^{n+p}\\qquad\\frac{a^n}{a^p}=a^{n-p}$$$$(a^n)^p=a^{np}\\qquad(ab)^p=a^pb^p$$$a^0=1$ et $a^{-n}=\\dfrac1{a^n}$, pour $a\\neq0$.'},
 {k:1,t:'Calculer $B=\\dfrac{2^{-5}\\times2^7}{2^3}$ et $C=3+2\\times5^2-10^{-1}$.',h:'$B=2^{-5+7-3}=2^{-1}=\\dfrac12$.<br>$C=3+50-0{,}1=52{,}9$.'}]},
{id:'ord',fr:'Ordre et encadrements',ar:'عند الضرب في عدد سالب، ينقلب اتجاه المتباينة. وعند طرح تأطيرين، نطرح الأصغر من الأكبر والأكبر من الأصغر.',arf:'Quand on multiplie par un nombre négatif, l\'inégalité change de sens. Pour soustraire deux encadrements, on croise les bornes.',b:[
 {t:'Ordre et opérations',h:'$a<b$ équivaut à $a-b<0$.<br>Si $a<b$ et $x>0$ : $ax<bx$.<br>Si $a<b$ et $x<0$ : $ax>bx$.<br>Si $0<a<b$ : $\\dfrac1a>\\dfrac1b$ et $\\sqrt a<\\sqrt b$.'},
 {t:'Encadrements',h:'Si $a\\leq x\\leq b$ et $a\'\\leq y\\leq b\'$ :$$a+a\'\\leq x+y\\leq b+b\'$$$$a-b\'\\leq x-y\\leq b-a\'$$Si les bornes sont positives : $aa\'\\leq xy\\leq bb\'$.'},
 {k:1,t:'$2{,}3\\leq x\\leq2{,}4$ et $0{,}5\\leq y\\leq1{,}2$. Encadrer $2x-3y$ et $xy$.',h:'$4{,}6\\leq2x\\leq4{,}8$ et $-3{,}6\\leq-3y\\leq-1{,}5$, donc $1\\leq2x-3y\\leq3{,}3$.<br>$1{,}15\\leq xy\\leq2{,}88$.'}]},
{id:'int',fr:'Intervalles et valeurs approchées',ar:'القوس المعقوف المتجه نحو العدد يأخذه معه، والمتجه إلى الخارج يتركه. ومن جهة ما لا نهاية يكون مفتوحًا دائمًا.',arf:'Un crochet tourné vers le nombre le prend, un crochet tourné vers l\'extérieur le laisse. Du côté de l\'infini, il est toujours ouvert.',b:[
 {t:'Intervalles',h:'<table><tr><th>Inégalité</th><th>Intervalle</th></tr><tr><td>$a\\leq x\\leq b$</td><td>$[a\\pv b]$</td></tr><tr><td>$a<x<b$</td><td>$]a\\pv b[$</td></tr><tr><td>$a\\leq x<b$</td><td>$[a\\pv b[$</td></tr><tr><td>$x\\geq a$</td><td>$[a\\pv+\\infty[$</td></tr><tr><td>$x<a$</td><td>$]-\\infty\\pv a[$</td></tr></table>Pour $[a\\pv b]$ : centre $c=\\dfrac{a+b}2$, rayon $r=\\dfrac{b-a}2$, amplitude $b-a$.'},
 {t:'Troncature et arrondi',h:'<b>Troncature</b> : on coupe après le $n$-ième chiffre.<br><b>Arrondi</b> : on regarde le chiffre suivant. S\'il est $5$ ou plus, on ajoute une unité au dernier chiffre gardé.'},
 {k:1,t:'a) Donner le centre et le rayon de $[-10\\pv3]$.<br>b) Donner la troncature et l\'arrondi au centième de $\\sqrt{47}\\approx6{,}85565$.',h:'a) $c=\\dfrac{-10+3}2=-3{,}5$ et $r=\\dfrac{13}2=6{,}5$.<br>b) Troncature : $6{,}85$. Arrondi : $6{,}86$, car le chiffre suivant est $5$.'}]},
{id:'abs',fr:'Valeur absolue',ar:'القيمة المطلقة مسافة، والمسافة لا تكون سالبة. الكتابة |x − a| هي المسافة بين x وa. حرّك المركز والمسافة.',arf:'La valeur absolue est une distance, elle n\'est donc jamais négative. |x − a| est la distance entre x et a. Déplace le centre et la distance.',anim:'distance',b:[
 {t:'Définition',h:'$|a|=a$ si $a\\geq0$, et $|a|=-a$ si $a<0$.'},
 {t:'Équations et inéquations',h:'Pour $m>0$ :<br>$|x|=m$ : $x=m$ ou $x=-m$ ;<br>$|x|\\leq m$ : $x\\in[-m\\pv m]$ ;<br>$|x|\\geq m$ : $x\\in\\,]-\\infty\\pv-m]\\cup[m\\pv+\\infty[$.<br>Pour $r>0$ : $|x-a|<r\\iff x\\in\\,]a-r\\pv a+r[$.'},
 {k:1,t:'Résoudre $|2x-1|=5$ et $|3x-1|\\leq11$.',h:'$2x-1=5$ ou $2x-1=-5$ : $S=\\{-2\\pv3\\}$.<br>$-11\\leq3x-1\\leq11$, donc $-10\\leq3x\\leq12$ : $S=\\left[-\\dfrac{10}3\\pv4\\right]$.'}]},
{id:'plus',fr:'Pour aller plus loin',ar:'فكرة واحدة تكفي: المربع لا يكون سالبًا أبدًا.',arf:'Une seule idée suffit : un carré n\'est jamais négatif.',b:[
 {t:'Inégalités usuelles',h:'$(x-y)^2\\geq0$ donne $x^2+y^2\\geq2xy$.<br>Pour $a>0$ et $b>0$ : $\\dfrac{2ab}{a+b}\\leq\\sqrt{ab}\\leq\\dfrac{a+b}2$.'},
 {k:1,t:'Une voiture fait un trajet à $60$ km/h à l\'aller et à $40$ km/h au retour. Quelle est sa vitesse moyenne ?',h:'À distance égale, c\'est la moyenne harmonique : $\\dfrac{2\\times60\\times40}{60+40}=48$ km/h, et non $50$ km/h.'}]}],
qcm:[
{s:'ens',q:'Le plus petit ensemble qui contient $-\\dfrac{12}4$ est :',a:['$\\mathbb N$','$\\mathbb Z$','$\\mathbb D$'],r:1,e:'$-\\frac{12}4=-3$ : c\'est un entier négatif.'},
{s:'ens',q:'$\\dfrac13$ est un nombre :',a:['rationnel, mais pas décimal','décimal','irrationnel'],r:0,e:'$\\frac13=0{,}333\\dots$ : son développement est illimité et périodique.'},
{s:'op',q:'$5-(2-\\sqrt3)$ est égal à :',a:['$3-\\sqrt3$','$7-\\sqrt3$','$3+\\sqrt3$'],r:2,e:'$5-2+\\sqrt3=3+\\sqrt3$.'},
{s:'rac',q:'$\\sqrt{72}$ est égal à :',a:['$6\\sqrt2$','$2\\sqrt6$','$36\\sqrt2$'],r:0,e:'$72=36\\times2$, donc $\\sqrt{72}=6\\sqrt2$.'},
{s:'rac',q:'$\\sqrt{(-7)^2}$ est égal à :',a:['$-7$','$7$','$49$'],r:1,e:'Une racine carrée est toujours positive : $\\sqrt{49}=7$.'},
{s:'rac',q:'$\\dfrac1{\\sqrt5-2}$ est égal à :',a:['$\\sqrt5-2$','$\\frac{\\sqrt5+2}9$','$\\sqrt5+2$'],r:2,e:'Le dénominateur devient $(\\sqrt5-2)(\\sqrt5+2)=5-4=1$.'},
{s:'cub',q:'$\\sqrt[3]{-64}$ :',a:['n\'existe pas','est égal à $-4$','est égal à $-8$'],r:1,e:'$(-4)^3=-64$.'},
{s:'pui',q:'$2^{-3}\\times2^5$ est égal à :',a:['$4$','$\\frac14$','$2^{-15}$'],r:0,e:'$2^{-3+5}=2^2=4$.'},
{s:'int',q:'$-2<x\\leq5$ s\'écrit :',a:['$x\\in\\,]-2\\pv5[$','$x\\in[-2\\pv5[$','$x\\in\\,]-2\\pv5]$'],r:2,e:'$-2$ est exclu et $5$ est compris.'},
{s:'abs',q:'L\'ensemble des solutions de $|x-1|\\leq3$ est :',a:['$[-3\\pv3]$','$[-2\\pv4]$','$[1\\pv4]$'],r:1,e:'Centre $1$ et rayon $3$ : de $1-3$ à $1+3$.'}],
type:[
{n:'Réduire et développer',q:[
 {t:'Écrire $A=3\\sqrt{50}-2\\sqrt{18}+\\sqrt8$ sous la forme $a\\sqrt2$.',i:['$50=25\\times2$، $18=9\\times2$، $8=4\\times2$.','$50=25\\times2$, $18=9\\times2$, $8=4\\times2$.'],s:'$A=15\\sqrt2-6\\sqrt2+2\\sqrt2=11\\sqrt2$.'},
 {t:'Développer $B=(2\\sqrt3-1)(\\sqrt3+4)$.',i:['أربعة جداءات، ثم اجمع الحدود المتشابهة.','Quatre produits, puis réduire.'],s:'$B=6+8\\sqrt3-\\sqrt3-4=2+7\\sqrt3$.'},
 {t:'Développer $C=(\\sqrt7-\\sqrt2)^2$.',i:['$(a-b)^2=a^2-2ab+b^2$.','$(a-b)^2=a^2-2ab+b^2$.'],s:'$C=7-2\\sqrt{14}+2=9-2\\sqrt{14}$.'}]},
{n:'Sans racine au dénominateur',q:[
 {t:'Écrire sans racine au dénominateur : $\\dfrac6{\\sqrt3}$ et $\\dfrac4{\\sqrt7-\\sqrt3}$.',i:['اضرب في $\\sqrt3$ في الأول، وفي المرافق $\\sqrt7+\\sqrt3$ في الثاني.','Multiplier par $\\sqrt3$, puis par l\'expression conjuguée $\\sqrt7+\\sqrt3$.'],s:'$\\dfrac6{\\sqrt3}=\\dfrac{6\\sqrt3}3=2\\sqrt3$.<br>$\\dfrac{4(\\sqrt7+\\sqrt3)}{7-3}=\\sqrt7+\\sqrt3$.'},
 {t:'Montrer que $\\dfrac1{1+\\sqrt2}+\\dfrac1{\\sqrt2+\\sqrt3}+\\dfrac1{\\sqrt3+2}=1$.',i:['بسّط كل كسر وحده، ثم اجمع: الجذور تختفي.','Simplifier chaque fraction, puis additionner : les racines disparaissent.'],s:'$(\\sqrt2-1)+(\\sqrt3-\\sqrt2)+(2-\\sqrt3)=1$.'}]},
{n:'Racines cubiques',q:[
 {t:'Calculer $\\sqrt[3]{-125}$ et $\\sqrt[3]{0{,}008}$.',i:['ابحث عن العدد الذي مكعبه يساوي كل واحد منهما.','Chercher le nombre dont le cube est celui-là.'],s:'$\\sqrt[3]{-125}=-5$ et $\\sqrt[3]{0{,}008}=0{,}2$.'},
 {t:'Simplifier $A=\\sqrt[3]{24}+\\sqrt[3]{81}-\\sqrt[3]3$.',i:['$24=8\\times3$ و$81=27\\times3$.','$24=8\\times3$ et $81=27\\times3$.'],s:'$A=2\\sqrt[3]3+3\\sqrt[3]3-\\sqrt[3]3=4\\sqrt[3]3$.'},
 {t:'Un réservoir cubique a un volume de $1\\,728$ dm³. Calculer son arête, puis l\'aire totale de ses six faces.',i:['$12^3$ يساوي كم؟','Calculer $12^3$.'],s:'$12^3=1\\,728$, donc l\'arête mesure $12$ dm. Aire : $6\\times12^2=864$ dm².'}]},
{n:'Puissances, priorités, période',q:[
 {t:'Calculer $A=\\dfrac{3^4\\times9^{-1}}{3^3}$.',i:['$9=3^2$.','$9=3^2$.'],s:'$A=3^{4-2-3}=3^{-1}=\\dfrac13$.'},
 {t:'Calculer $B=5-2\\times3^2+4^0$.',i:['القوى أولًا، ثم الضرب.','D\'abord les puissances, puis la multiplication.'],s:'$B=5-18+1=-12$.'},
 {t:'Écrire $x=0{,}363636\\dots$ sous forme de fraction irréductible.',i:['احسب $100x-x$.','Calculer $100x-x$.'],s:'$99x=36$, donc $x=\\dfrac{36}{99}=\\dfrac4{11}$.'}]},
{n:'Encadrer un périmètre et une aire',intro:'Un rectangle a pour longueur $L$ et pour largeur $\\ell$, en cm, avec $5{,}2\\leq L\\leq5{,}3$ et $3{,}1\\leq\\ell\\leq3{,}2$.',q:[
 {t:'Encadrer son périmètre.',i:['المحيط يساوي $2(L+\\ell)$.','Le périmètre est $2(L+\\ell)$.'],s:'$8{,}3\\leq L+\\ell\\leq8{,}5$, donc $16{,}6\\leq P\\leq17$ cm.'},
 {t:'Encadrer son aire.',i:['كل الحدود موجبة: نضرب الحدين الصغيرين، ثم الكبيرين.','Les bornes sont positives : on multiplie les petites entre elles, puis les grandes.'],s:'$5{,}2\\times3{,}1\\leq\\mathcal A\\leq5{,}3\\times3{,}2$, soit $16{,}12\\leq\\mathcal A\\leq16{,}96$ cm².'},
 {t:'Encadrer $L-\\ell$.',i:['$-3{,}2\\leq-\\ell\\leq-3{,}1$.','$-3{,}2\\leq-\\ell\\leq-3{,}1$.'],s:'$5{,}2-3{,}2\\leq L-\\ell\\leq5{,}3-3{,}1$, soit $2\\leq L-\\ell\\leq2{,}2$ cm.'}]},
{n:'Valeur absolue et distance',q:[
 {t:'Résoudre $|x-2|=5$.',i:['نبحث عن الأعداد التي تبعد عن $2$ بمسافة $5$.','On cherche les nombres à la distance $5$ de $2$.'],s:'$x=2+5=7$ ou $x=2-5=-3$ : $S=\\{-3\\pv7\\}$.'},
 {t:'Résoudre $|2x+1|\\leq7$.',i:['$-7\\leq2x+1\\leq7$.','$-7\\leq2x+1\\leq7$.'],s:'$-8\\leq2x\\leq6$, donc $S=[-4\\pv3]$.'},
 {t:'Traduire $x\\in\\,]-1\\pv9[$ par une valeur absolue.',i:['احسب المركز ونصف القطر.','Calculer le centre et le rayon.'],s:'Centre $\\dfrac{-1+9}2=4$ et rayon $\\dfrac{9-(-1)}2=5$ : $|x-4|<5$.'},
 {t:'Résoudre $|x|\\geq3$.',i:['البعد عن الصفر أكبر من $3$ أو يساويها، من الجهتين.','La distance à zéro est au moins $3$, des deux côtés.'],s:'$S=\\,]-\\infty\\pv-3]\\cup[3\\pv+\\infty[$.'}]}]},

{id:'lit3',cl:'3AS',cahier:'3as',rang:2,fr:'Calcul littéral',ar:'قسم 3AS، الفصل الثالث',arf:'Classe de 3AS, chapitre 3',simple:1,
cours:[
{id:'red',fr:'Réduire et ordonner',ar:'نجمع المتشابه مع المتشابه فقط: x² مع x²، وx مع x، والأعداد مع الأعداد. لا نجمع التمر مع البرتقال.',arf:'On regroupe seulement ce qui se ressemble : les x² ensemble, les x ensemble, les nombres ensemble. On n\'additionne pas des dattes et des oranges.',b:[
 {t:'Définitions',h:'<b>Réduire</b> : écrire avec le moins de termes possible, en regroupant les termes de même nature.<br><b>Ordonner</b> : ranger les termes suivant les puissances de $x$.'},
 {t:'Supprimer les parenthèses',h:'$a+(b-c)=a+b-c$<br>$a-(b+c)=a-b-c$<br>$a-(b-c)=a-b+c$<br>Un signe $-$ devant la parenthèse change tous les signes.'},
 {k:1,t:'Réduire $A=5m^2+6-7m+12m^2+8m-15$ et $B=(5s+7)-(10s-2)$.',h:'$A=17m^2+m-9$.<br>$B=5s+7-10s+2=-5s+9$.'}]},
{id:'dev',fr:'Développer',ar:'كل حد من القوس الأول يضرب كل حد من الثاني. الجدول يعطي الجداءات الأربعة، ثم نجمع الحدين في x. غيّر الأعداد وانظر.',arf:'Chaque terme de la première parenthèse multiplie chaque terme de la seconde. Le tableau donne les quatre produits, puis on réunit les deux termes en x. Change les nombres et regarde.',anim:'grille',b:[
 {t:'Distributivité',h:'$k(a+b)=ka+kb$<br>$$(a+b)(x+y)=ax+ay+bx+by$$Développer, c\'est transformer un produit en somme ou en différence.'},
 {k:1,t:'Développer et réduire $(2x+1)(3x-4)$.',h:'$6x^2-8x+3x-4=6x^2-5x-4$.'}]},
{id:'ide',fr:'Identités remarquables',ar:'مربع المجموع ليس مجموع المربعين: ينقصه المستطيلان ab. حرّك a وb وانظر إلى المساحات.',arf:'Le carré d\'une somme n\'est pas la somme des carrés : il manque les deux rectangles ab. Déplace a et b et regarde les aires.',anim:'carre',b:[
 {t:'À connaître par cœur',h:'$$(a+b)^2=a^2+2ab+b^2$$$$(a-b)^2=a^2-2ab+b^2$$$$(a+b)(a-b)=a^2-b^2$$'},
 {k:1,t:'Développer $E=(4x-1)^2$ ; $F=(2x-3)(2x+3)$ ; $G=(2-5x)^2-3(2+5x)^2$.',h:'$E=16x^2-8x+1$<br>$F=4x^2-9$<br>$G=(4-20x+25x^2)-3(4+20x+25x^2)$<br>$G=-50x^2-80x-8$'}]},
{id:'fac',fr:'Factoriser',ar:'العكس تمامًا: من مجموع إلى جداء. ابحث أولًا عن عامل مشترك، فإن لم تجده فابحث عن متطابقة شهيرة.',arf:'C\'est le chemin inverse : d\'une somme vers un produit. Cherche d\'abord un facteur commun, sinon une identité remarquable.',b:[
 {t:'Méthode',h:'<b>1. Facteur commun</b> : un nombre, une lettre ou une parenthèse.<br>$14a^2-21a=7a(2a-3)$<br>$(x+3)(3x-4)+(7x-5)(x+3)=(x+3)(10x-9)$<br><b>2. Identité</b> :<br>$a^2+2ab+b^2=(a+b)^2$<br>$a^2-b^2=(a-b)(a+b)$'},
 {k:1,t:'Factoriser $A=8x^3-2x^2+4x$ ; $B=x+1+(x+1)(3x+4)$ ; $C=49x^2-14x+1$ ; $D=x^2-4$.',h:'$A=2x(4x^2-x+2)$<br>$B=(x+1)[1+(3x+4)]=(x+1)(3x+5)$<br>$C=(7x-1)^2$<br>$D=(x-2)(x+2)$'},
 {k:1,t:'$A=\\left(x-\\dfrac15\\right)^2-\\dfrac9{25}$. Factoriser $A$, puis résoudre $A=0$.',h:'$A=\\left(x-\\dfrac15-\\dfrac35\\right)\\left(x-\\dfrac15+\\dfrac35\\right)=\\left(x-\\dfrac45\\right)\\left(x+\\dfrac25\\right)$.<br>$A=0$ pour $x=\\dfrac45$ ou $x=-\\dfrac25$.'}]},
{id:'tro',fr:'Avec trois termes',ar:'ثلاثة مربعات، ثم كل جداء مضاعف: ab ثم bc ثم ca.',arf:'Les trois carrés, puis chaque double produit : ab, bc et ca.',b:[
 {t:'Carré à trois termes',h:'$$(a+b+c)^2=a^2+b^2+c^2+2ab+2bc+2ca$$'},
 {k:1,t:'a) Développer $(x+2y-3)^2$.<br>b) $a+b+c=10$ et $a^2+b^2+c^2=38$. Calculer $ab+bc+ca$.',h:'a) $x^2+4y^2+9+4xy-12y-6x$.<br>b) $100=38+2(ab+bc+ca)$, donc $ab+bc+ca=31$.'}]}],
qcm:[
{s:'red',q:'$3x^2+5x-x^2+2x$ est égal à :',a:['$9x^2$','$2x^2+7x$','$2x^2+3x$'],r:1,e:'$3x^2-x^2=2x^2$ et $5x+2x=7x$.'},
{s:'red',q:'$4a-(a-3)$ est égal à :',a:['$3a+3$','$3a-3$','$5a-3$'],r:0,e:'$4a-a+3=3a+3$.'},
{s:'dev',q:'$(x+3)(x-2)$ est égal à :',a:['$x^2-6$','$x^2+5x-6$','$x^2+x-6$'],r:2,e:'$x^2-2x+3x-6=x^2+x-6$.'},
{s:'ide',q:'$(3x-2)^2$ est égal à :',a:['$9x^2-12x+4$','$9x^2-4$','$9x^2-6x+4$'],r:0,e:'Le double produit est $2\\times3x\\times2=12x$.'},
{s:'ide',q:'$(5+x)(5-x)$ est égal à :',a:['$x^2-25$','$25-x^2$','$25-10x+x^2$'],r:1,e:'$(a+b)(a-b)=a^2-b^2$ avec $a=5$ et $b=x$.'},
{s:'ide',q:'$98\\times102$ est égal à :',a:['$9\\,604$','$10\\,004$','$9\\,996$'],r:2,e:'$(100-2)(100+2)=10\\,000-4$.'},
{s:'fac',q:'$6x^2-9x$ est égal à :',a:['$3x(2x-9)$','$3x(2x-3)$','$3(2x^2-3)$'],r:1,e:'$6x^2=3x\\times2x$ et $9x=3x\\times3$.'},
{s:'fac',q:'$x^2+10x+25$ est égal à :',a:['$(x+5)^2$','$(x+25)^2$','$(x+5)(x-5)$'],r:0,e:'$x^2+2\\times x\\times5+5^2$.'},
{s:'fac',q:'$(x+1)^2-4$ est égal à :',a:['$(x+5)(x-3)$','$(x-1)^2$','$(x-1)(x+3)$'],r:2,e:'$(x+1-2)(x+1+2)=(x-1)(x+3)$.'},
{s:'tro',q:'$a+b+c=6$ et $a^2+b^2+c^2=14$. Alors $ab+bc+ca$ est égal à :',a:['$22$','$11$','$8$'],r:1,e:'$36=14+2(ab+bc+ca)$, donc $ab+bc+ca=11$.'}],
type:[
{n:'Réduire, puis calculer',q:[
 {t:'Réduire et ordonner $A=3x-(5-2x)+(x^2-4)$.',i:['علامة $-$ أمام القوس تغيّر الإشارات.','Le signe $-$ devant la parenthèse change les signes.'],s:'$A=3x-5+2x+x^2-4=x^2+5x-9$.'},
 {t:'Développer et réduire $B=2x(x-3)-(x+1)(x-4)$.',i:['انشر الجداء الثاني داخل قوس، ثم احذف القوس.','Développer le second produit entre parenthèses, puis les supprimer.'],s:'$B=2x^2-6x-(x^2-3x-4)=x^2-3x+4$.'},
 {t:'Calculer $B$ pour $x=\\sqrt2$.',i:['$(\\sqrt2)^2=2$.','$(\\sqrt2)^2=2$.'],s:'$B=2-3\\sqrt2+4=6-3\\sqrt2$.'}]},
{n:'Identités remarquables',intro:'Développer et réduire.',q:[
 {t:'$A=(2x+5)^2$',i:['الجداء المضاعف: $2\\times2x\\times5$.','Double produit : $2\\times2x\\times5$.'],s:'$A=4x^2+20x+25$.'},
 {t:'$B=(3-4x)^2$',i:['$(4x)^2=16x^2$.','$(4x)^2=16x^2$.'],s:'$B=9-24x+16x^2$.'},
 {t:'$C=(x+\\sqrt3)(x-\\sqrt3)$',i:['$(a+b)(a-b)=a^2-b^2$.','$(a+b)(a-b)=a^2-b^2$.'],s:'$C=x^2-3$.'},
 {t:'$D=(x+2)^2-(x-1)^2$',i:['انشر كل مربع داخل قوس.','Développer chaque carré entre parenthèses.'],s:'$D=(x^2+4x+4)-(x^2-2x+1)=6x+3$.'}]},
{n:'Trouver le facteur commun',intro:'Factoriser.',q:[
 {t:'$A=15x^3-10x^2$',i:['ابحث عن عامل مشترك في الأعداد، ثم في الحروف.','Chercher un facteur commun aux nombres, puis aux lettres.'],s:'$A=5x^2\\times3x-5x^2\\times2=5x^2(3x-2)$.'},
 {t:'$B=(2x-1)(x+4)-(2x-1)(3x+1)$',i:['العامل المشترك هو قوس كامل.','Le facteur commun est une parenthèse entière.'],s:'$B=(2x-1)[(x+4)-(3x+1)]=(2x-1)(-2x+3)$.'},
 {t:'$C=(x-5)^2+3(x-5)$',i:['$(x-5)^2=(x-5)(x-5)$.','$(x-5)^2=(x-5)(x-5)$.'],s:'$C=(x-5)[(x-5)+3]=(x-5)(x-2)$.'}]},
{n:'Type Brevet',intro:'On considère l\'expression $E=(3x-2)^2-(x+4)^2$.',q:[
 {t:'Développer et réduire $E$.',i:['انشر المربعين، وانتبه لعلامة $-$ أمام الثاني.','Développer les deux carrés, attention au signe $-$ devant le second.'],s:'$E=(9x^2-12x+4)-(x^2+8x+16)=8x^2-20x-12$.'},
 {t:'Factoriser $E$.',i:['$a^2-b^2$ مع $a=3x-2$ و$b=x+4$.','$a^2-b^2$ avec $a=3x-2$ et $b=x+4$.'],s:'$E=[(3x-2)-(x+4)][(3x-2)+(x+4)]=(2x-6)(4x+2)=4(x-3)(2x+1)$.'},
 {t:'Résoudre l\'équation $E=0$.',i:['استعمل الصيغة المفككة.','Utiliser la forme factorisée.'],s:'$x-3=0$ ou $2x+1=0$ : $S=\\left\\{-\\dfrac12\\pv3\\right\\}$.'},
 {t:'Calculer $E$ pour $x=0$ avec les deux formes. Que remarque-t-on ?',i:['هذه طريقة سريعة للتحقق.','C\'est une vérification rapide.'],s:'$8\\times0-20\\times0-12=-12$ et $4\\times(-3)\\times1=-12$. Les deux formes donnent le même résultat : c\'est un bon contrôle.'}]},
{n:'Calcul mental et preuve',q:[
 {t:'Calculer sans calculatrice $1\\,002^2$.',i:['$1\\,002=1\\,000+2$.','$1\\,002=1\\,000+2$.'],s:'$1\\,000\\,000+4\\,000+4=1\\,004\\,004$.'},
 {t:'Calculer $2\\,027^2-2\\,026^2$.',i:['$a^2-b^2=(a-b)(a+b)$.','$a^2-b^2=(a-b)(a+b)$.'],s:'$(2\\,027-2\\,026)(2\\,027+2\\,026)=4\\,053$.'},
 {t:'Montrer que la différence des carrés de deux entiers consécutifs est un nombre impair.',i:['سمّ العددين $n$ و$n+1$.','Appeler ces entiers $n$ et $n+1$.'],s:'$(n+1)^2-n^2=2n+1$, qui est impair.'}]},
{n:'Le carton',intro:'Un pavé droit a pour dimensions $a$, $b$ et $c$, en dm. La somme de ses $12$ arêtes est $36$ dm et son aire totale est $52$ dm².',q:[
 {t:'Montrer que $a+b+c=9$ et $ab+bc+ca=26$.',i:['كل بُعد يتكرر في $4$ أحرف، وكل وجه يتكرر مرتين.','Chaque dimension apparaît sur $4$ arêtes, chaque face est en double.'],s:'$4(a+b+c)=36$ et $2(ab+bc+ca)=52$.'},
 {t:'Calculer $a^2+b^2+c^2$.',i:['انشر $(a+b+c)^2$.','Développer $(a+b+c)^2$.'],s:'$9^2=a^2+b^2+c^2+2\\times26$, donc $a^2+b^2+c^2=81-52=29$.'},
 {t:'La diagonale du pavé mesure $\\sqrt{a^2+b^2+c^2}$. Un bâton de $5{,}5$ dm peut-il entrer dans le carton ?',i:['قارن $\\sqrt{29}$ و$5{,}5$ بالمربعين.','Comparer $\\sqrt{29}$ et $5{,}5$ par leurs carrés.'],s:'$5{,}5^2=30{,}25>29$, donc $5{,}5>\\sqrt{29}$ : le bâton est trop long.'}]}]});
