// Exercices originaux type Bac sur les nombres complexes
window.TYPE=[
{n:'Racine imaginaire pure et losange',pts:'5 points',intro:'Le plan complexe est rapporté à un repère orthonormé $\\Ouv$.',q:[
 {t:'Pour tout nombre complexe $z$, on pose $P(z)=z^3-(4+2\\ii)z^2+(5+8\\ii)z-10\\ii$.',q:[
  {t:'Calculer $P(2\\ii)$.',p:'0,5',i:'$(2\\ii)^2=-4$ et $(2\\ii)^3=-8\\ii$.',s:'$P(2\\ii)=-8\\ii+4(4+2\\ii)+2\\ii(5+8\\ii)-10\\ii=-8\\ii+16+8\\ii+10\\ii-16-10\\ii=0$.'},
  {t:'Déterminer les réels $a$ et $b$ tels que, pour tout $z\\in\\CC$, $P(z)=(z-2\\ii)(z^2+az+b)$.',p:'0,75',i:'Tableau de Horner avec la racine $2\\ii$.',s:'Horner : $1$ ; $-(4+2\\ii)+2\\ii=-4$ ; $5+8\\ii-8\\ii=5$ ; $-10\\ii+10\\ii=0$. Donc $a=-4$ et $b=5$.'},
  {t:'Résoudre, dans $\\CC$, l\'équation $P(z)=0$.',p:'0,75',i:'Un produit est nul si l\'un des facteurs est nul.',s:'$\\Delta=16-20=-4=(2\\ii)^2$, donc $z=\\dfrac{4\\pm2\\ii}2$. $S=\\{2\\ii\\pv2+\\ii\\pv2-\\ii\\}$.'}]},
 {t:'Soient $A$, $B$ et $C$ les points d\'affixes $z_A=2\\ii$, $z_B=2+\\ii$ et $z_C=2-\\ii$.',q:[
  {t:'Placer $A$, $B$ et $C$, puis déterminer l\'affixe du point $D$ tel que $OBDC$ soit un parallélogramme.',p:'0,75',i:'$OBDC$ parallélogramme $\\iff\\vv{OB}=\\vv{CD}$.',s:'$z_D=z_B+z_C=4$.'},
  {t:'Montrer que $OBDC$ est un losange.',p:'0,5',i:'Comparer deux côtés consécutifs.',s:'$OB=|2+\\ii|=\\sqrt5$ et $OC=|2-\\ii|=\\sqrt5$. Un parallélogramme qui a deux côtés consécutifs égaux est un losange.'}]},
 {t:'Déterminer l\'ensemble $\\Gamma_1$ des points $M$ d\'affixe $z$ tels que $|z-2-\\ii|=|z-2+\\ii|$.',p:'0,75',i:'Écrire chaque module comme une distance.',s:'$|z-z_B|=|z-z_C|\\iff MB=MC$. $\\Gamma_1$ est la médiatrice de $[BC]$ : c\'est l\'axe des réels.'},
 {t:'Montrer que $|\\ii z+2|=AM$, puis déterminer l\'ensemble $\\Gamma_2$ des points $M$ tels que $|\\ii z+2|=|z-2-\\ii|$.',p:'1',i:'Mettre $\\ii$ en facteur : $\\ii z+2=\\ii(z-2\\ii)$.',s:'$|\\ii z+2|=|\\ii|\\,|z-2\\ii|=AM$. L\'égalité devient $AM=BM$ : $\\Gamma_2$ est la médiatrice de $[AB]$, d\'équation $4x-2y=1$.'}],
 fig:{P:{A:[0,2],B:[2,1],C:[2,-1],D:[4,0]},L:[[4,-2,1,'Γ₂']],C:[],x:''}},
{n:'Discriminant complexe et carré',pts:'5,5 points',intro:'Le plan complexe est rapporté à un repère orthonormé $\\Ouv$.',q:[
 {t:'On pose $P(z)=(z-1)\\left(z^2-(3+3\\ii)z-2+6\\ii\\right)$.',q:[
  {t:'Calculer $(3-\\ii)^2$.',p:'0,25',i:'$(a-b)^2=a^2-2ab+b^2$ et $\\ii^2=-1$.',s:'$(3-\\ii)^2=9-6\\ii-1=8-6\\ii$.'},
  {t:'Résoudre, dans $\\CC$, l\'équation $P(z)=0$.',p:'1',i:'Calculer $\\Delta$ et le comparer au résultat précédent.',s:'$\\Delta=(3+3\\ii)^2-4(-2+6\\ii)=18\\ii+8-24\\ii=8-6\\ii=(3-\\ii)^2$.<br>$z=\\dfrac{3+3\\ii\\pm(3-\\ii)}2$, donc $S=\\{1\\pv3+\\ii\\pv2\\ii\\}$.'}]},
 {t:'Soient $A$, $B$ et $C$ les points d\'affixes $z_A=1$, $z_B=3+\\ii$ et $z_C=2\\ii$.',q:[
  {t:'Écrire $\\dfrac{z_C-z_A}{z_B-z_A}$ sous forme algébrique, puis en déduire la nature du triangle $ABC$.',p:'1',i:'Le module donne le rapport $\\frac{AC}{AB}$, l\'argument donne l\'angle en $A$.',s:'$\\dfrac{-1+2\\ii}{2+\\ii}=\\dfrac{(-1+2\\ii)(2-\\ii)}5=\\dfrac{5\\ii}5=\\ii$.<br>$|\\ii|=1$ donc $AC=AB$ ; $\\arg\\ii=\\frac\\pi2$ donc l\'angle en $A$ est droit. $ABC$ est rectangle isocèle en $A$.'},
  {t:'Déterminer l\'affixe du point $D$ tel que $ABDC$ soit un carré.',p:'0,75',i:'Il suffit que $ABDC$ soit un parallélogramme.',s:'$\\vv{AB}=\\vv{CD}$ donne $z_D=z_B+z_C-z_A=2+3\\ii$. $ABDC$ est un parallélogramme avec $AB=AC$ et un angle droit en $A$ : c\'est un carré.'}]},
 {t:'Pour $z\\neq3+\\ii$, on pose $f(z)=\\dfrac{z-2\\ii}{z-3-\\ii}$.',q:[
  {t:'Déterminer l\'ensemble $\\Gamma_1$ des points $M$ tels que $|f(z)|=1$.',p:'0,75',i:'$|f(z)|=\\dfrac{CM}{BM}$.',s:'$|f(z)|=1\\iff CM=BM$. $\\Gamma_1$ est la médiatrice de $[BC]$. Elle passe par $A$ car $AB=AC$.'},
  {t:'Déterminer l\'ensemble $\\Gamma_2$ des points $M$ tels que $f(z)$ soit imaginaire pur.',p:'1',i:'L\'angle $(\\vv{MB}\\pv\\vv{MC})$ est droit, ou bien $M=C$.',s:'$\\Gamma_2$ est le cercle de diamètre $[BC]$ privé de $B$ : centre d\'affixe $\\dfrac{3+3\\ii}2$, rayon $\\dfrac{|3-\\ii|}2=\\dfrac{\\sqrt{10}}2$.'},
  {t:'Montrer que $A$ et $D$ appartiennent à $\\Gamma_2$.',p:'0,75',i:'Dans un carré, les diagonales ont la même longueur et le même milieu.',s:'$[AD]$ et $[BC]$ sont les diagonales du carré $ABDC$ : même milieu et même longueur. Donc $A$ et $D$ sont sur le cercle de diamètre $[BC]$, et ils sont distincts de $B$.'}]}],
 fig:{P:{A:[1,0],B:[3,1],C:[0,2],D:[2,3]},L:[[3,-1,3,'Γ₁']],C:[[1.5,1.5,1.5811,'Γ₂']],x:'B'}},
{n:'Forme exponentielle et valeur exacte',pts:'4,5 points',intro:'On considère les nombres complexes $a=1+\\ii\\sqrt3$ et $b=1-\\ii$. On pose $Z=\\dfrac ab$.',q:[
 {t:'Écrire $a$ et $b$ sous forme exponentielle.',p:'1',i:'Calculer le module, puis $\\cos\\theta$ et $\\sin\\theta$.',s:'$|a|=2$ et $a=2\\ee^{\\ii\\frac\\pi3}$. $|b|=\\sqrt2$ et $b=\\sqrt2\\,\\ee^{-\\ii\\frac\\pi4}$.'},
 {t:'Écrire $Z$ sous forme exponentielle, puis sous forme algébrique.',p:'1',i:'Forme algébrique : multiplier par le conjugué de $b$.',s:'$Z=\\dfrac2{\\sqrt2}\\ee^{\\ii\\left(\\frac\\pi3+\\frac\\pi4\\right)}=\\sqrt2\\,\\ee^{\\ii\\frac{7\\pi}{12}}$.<br>$Z=\\dfrac{(1+\\ii\\sqrt3)(1+\\ii)}2=\\dfrac{1-\\sqrt3}2+\\ii\\,\\dfrac{1+\\sqrt3}2$.'},
 {t:'En déduire les valeurs exactes de $\\cos\\dfrac{7\\pi}{12}$ et $\\sin\\dfrac{7\\pi}{12}$.',p:'0,75',i:'Comparer les deux écritures de $Z$.',s:'$\\cos\\dfrac{7\\pi}{12}=\\dfrac{1-\\sqrt3}{2\\sqrt2}=\\dfrac{\\sqrt2-\\sqrt6}4$ et $\\sin\\dfrac{7\\pi}{12}=\\dfrac{1+\\sqrt3}{2\\sqrt2}=\\dfrac{\\sqrt2+\\sqrt6}4$.'},
 {t:'Montrer que $Z^{12}$ est un réel que l\'on déterminera.',p:'0,5',i:'Formule de Moivre.',s:'$Z^{12}=\\left(\\sqrt2\\right)^{12}\\ee^{7\\ii\\pi}=64\\times(-1)=-64$.'},
 {t:'Pour tout entier naturel $n$, on pose $z_n=a^n$.',q:[
  {t:'Déterminer les entiers $n$ pour lesquels $z_n$ est réel.',p:'0,5',i:'Un complexe non nul est réel si son argument est un multiple de $\\pi$.',s:'$z_n=2^n\\ee^{\\ii\\frac{n\\pi}3}$ est réel $\\iff\\dfrac{n\\pi}3=k\\pi\\iff n=3k$ : $n$ est un multiple de $3$.'},
  {t:'Écrire $z_{2027}$ sous forme algébrique.',p:'0,75',i:'Diviser $2027$ par $6$.',s:'$2027=6\\times337+5$, donc $\\ee^{\\ii\\frac{2027\\pi}3}=\\ee^{\\ii\\frac{5\\pi}3}=\\dfrac12-\\ii\\dfrac{\\sqrt3}2$.<br>$z_{2027}=2^{2027}\\left(\\dfrac12-\\ii\\dfrac{\\sqrt3}2\\right)=2^{2026}\\left(1-\\ii\\sqrt3\\right)$.'}]}],
 fig:{P:{a:[1,1.7320508],b:[1,-1],Z:[-.3660254,1.3660254]},L:[],C:[[0,0,2,'']],x:''}},
{n:'Triangle équilatéral',pts:'5,5 points',intro:'Le plan complexe est rapporté à un repère orthonormé $\\Ouv$.',q:[
 {t:'Pour tout nombre complexe $z$, on pose $P(z)=z^3-8\\ii$.',q:[
  {t:'Calculer $P(-2\\ii)$.',p:'0,25',i:'$(-2\\ii)^3=-8\\ii^3$ et $\\ii^3=-\\ii$.',s:'$(-2\\ii)^3=8\\ii$, donc $P(-2\\ii)=0$.'},
  {t:'Déterminer les nombres $a$ et $b$ tels que, pour tout $z\\in\\CC$, $P(z)=(z+2\\ii)(z^2+az+b)$.',p:'0,75',i:'Tableau de Horner avec la racine $-2\\ii$ : les coefficients de $P$ sont $1\\pv0\\pv0\\pv-8\\ii$.',s:'Horner : $1$ ; $-2\\ii$ ; $(-2\\ii)^2=-4$ ; $-8\\ii+8\\ii=0$. Donc $a=-2\\ii$ et $b=-4$.'},
  {t:'Résoudre, dans $\\CC$, l\'équation $P(z)=0$.',p:'0,75',i:'$\\Delta=a^2-4b$.',s:'$\\Delta=(-2\\ii)^2+16=12=(2\\sqrt3)^2$, donc $z=\\dfrac{2\\ii\\pm2\\sqrt3}2$. $S=\\{-2\\ii\\pv\\sqrt3+\\ii\\pv-\\sqrt3+\\ii\\}$.'}]},
 {t:'Soient $A$, $B$ et $C$ les points d\'affixes $z_A=\\sqrt3+\\ii$, $z_B=-\\sqrt3+\\ii$ et $z_C=-2\\ii$.',q:[
  {t:'Écrire $z_A$, $z_B$ et $z_C$ sous forme exponentielle. En déduire que $A$, $B$ et $C$ sont sur un même cercle que l\'on précisera.',p:'0,75',i:'Calculer les trois modules.',s:'$z_A=2\\ee^{\\ii\\frac\\pi6}$, $z_B=2\\ee^{\\ii\\frac{5\\pi}6}$, $z_C=2\\ee^{-\\ii\\frac\\pi2}$. $OA=OB=OC=2$ : ils sont sur le cercle de centre $O$ et de rayon $2$.'},
  {t:'Écrire $\\dfrac{z_C-z_A}{z_B-z_A}$ sous forme exponentielle. En déduire la nature du triangle $ABC$.',p:'1',i:'Simplifier d\'abord par $-\\sqrt3$.',s:'$\\dfrac{-\\sqrt3-3\\ii}{-2\\sqrt3}=\\dfrac12+\\ii\\dfrac{\\sqrt3}2=\\ee^{\\ii\\frac\\pi3}$.<br>$AC=AB$ et l\'angle en $A$ mesure $\\frac\\pi3$ : $ABC$ est équilatéral.'}]},
 {t:'Déterminer les ensembles suivants.',q:[
  {t:'$\\Gamma_1$, ensemble des points $M$ d\'affixe $z$ tels que $|z-\\sqrt3-\\ii|=|z+\\sqrt3-\\ii|$.',p:'0,5',i:'Reconnaître $z_A$ et $z_B$.',s:'$AM=BM$ : $\\Gamma_1$ est la médiatrice de $[AB]$, c\'est-à-dire l\'axe des imaginaires purs.'},
  {t:'$\\Gamma_2$, ensemble des points $M$ d\'affixe $z$ tels que $|z+2\\ii|=2\\sqrt3$. Vérifier que $A$ et $B$ appartiennent à $\\Gamma_2$.',p:'0,5',i:'$z+2\\ii=z-z_C$.',s:'$CM=2\\sqrt3$ : $\\Gamma_2$ est le cercle de centre $C$ et de rayon $2\\sqrt3$. $CA=|\\sqrt3+3\\ii|=\\sqrt{12}=2\\sqrt3$ et $CB=CA$.'}]},
 {t:'Pour tout entier naturel $n$, on pose $z_n=(z_A)^n$.',q:[
  {t:'Déterminer les entiers $n$ pour lesquels $z_n$ est imaginaire pur.',p:'0,5',i:'L\'argument doit être de la forme $\\frac\\pi2+k\\pi$.',s:'$z_n=2^n\\ee^{\\ii\\frac{n\\pi}6}$ et $\\dfrac{n\\pi}6=\\dfrac\\pi2+k\\pi\\iff n=3+6k$, avec $k\\in\\mathbb N$.'},
  {t:'Écrire $z_{2026}$ sous forme algébrique.',p:'0,5',i:'Diviser $2026$ par $12$.',s:'$2026=12\\times168+10$, donc $z_{2026}=2^{2026}\\ee^{\\ii\\frac{5\\pi}3}=2^{2026}\\left(\\dfrac12-\\ii\\dfrac{\\sqrt3}2\\right)=2^{2025}\\left(1-\\ii\\sqrt3\\right)$.'}]}],
 fig:{P:{A:[1.7320508,1],B:[-1.7320508,1],C:[0,-2]},L:[],C:[[0,0,2,''],[0,-2,3.4641016,'Γ₂']],x:''}},
{n:'Ensembles de points',pts:'5 points',intro:'Le plan complexe est rapporté à un repère orthonormé $\\Ouv$. Soient $A$ et $B$ les points d\'affixes $4\\ii$ et $2$. Pour $z\\neq2$, on pose $f(z)=\\dfrac{z-4\\ii}{z-2}$.',q:[
 {t:'Résoudre l\'équation $f(z)=\\ii$. On note $z_0$ la solution et $M_0$ le point d\'affixe $z_0$.',p:'0,75',i:'Se ramener à $z(1-\\ii)=2\\ii$.',s:'$z-4\\ii=\\ii z-2\\ii\\iff z(1-\\ii)=2\\ii\\iff z=\\dfrac{2\\ii(1+\\ii)}2=-1+\\ii$.'},
 {t:'En déduire la nature du triangle $M_0AB$.',p:'0,75',i:'$f(z_0)=\\dfrac{z_0-z_A}{z_0-z_B}$.',s:'$\\dfrac{z_A-z_0}{z_B-z_0}=\\ii$ : $M_0A=M_0B$ et l\'angle en $M_0$ est droit. $M_0AB$ est rectangle isocèle en $M_0$.'},
 {t:'Déterminer l\'ensemble $\\Gamma_1$ des points $M$ tels que $|f(z)|=1$, puis donner son équation.',p:'1',i:'$|f(z)|=\\dfrac{AM}{BM}$.',s:'$AM=BM$ : $\\Gamma_1$ est la médiatrice de $[AB]$. $x^2+(y-4)^2=(x-2)^2+y^2$ donne $x-2y+3=0$.'},
 {t:'On pose $z=x+\\ii y$, avec $x$ et $y$ réels.',q:[
  {t:'Montrer que $f(z)=\\dfrac{x^2+y^2-2x-4y}{(x-2)^2+y^2}+\\ii\\,\\dfrac{8-4x-2y}{(x-2)^2+y^2}$.',p:'1',i:'Multiplier par le conjugué du dénominateur : $(x-2)-\\ii y$.',s:'$\\left(x+\\ii(y-4)\\right)\\left((x-2)-\\ii y\\right)=x(x-2)+y(y-4)+\\ii\\left[(y-4)(x-2)-xy\\right]$, et $(y-4)(x-2)-xy=8-4x-2y$.'},
  {t:'Déterminer l\'ensemble $\\Gamma_2$ des points $M$ tels que $f(z)$ soit réel.',p:'0,5',i:'La partie imaginaire est nulle.',s:'$8-4x-2y=0\\iff2x+y=4$ : c\'est la droite $(AB)$ privée de $B$.'},
  {t:'Déterminer l\'ensemble $\\Gamma_3$ des points $M$ tels que $f(z)$ soit imaginaire pur. Vérifier que $M_0\\in\\Gamma_3$.',p:'1',i:'La partie réelle est nulle. Mettre l\'équation sous la forme $(x-a)^2+(y-b)^2=r^2$.',s:'$x^2+y^2-2x-4y=0\\iff(x-1)^2+(y-2)^2=5$ : cercle de centre $1+2\\ii$ et de rayon $\\sqrt5$, privé de $B$ (cercle de diamètre $[AB]$). $f(z_0)=\\ii$ est imaginaire pur, donc $M_0\\in\\Gamma_3$.'}]}],
 fig:{P:{A:[0,4],B:[2,0],M0:[-1,1]},L:[[1,-2,-3,'Γ₁'],[2,1,4,'Γ₂']],C:[[1,2,2.23607,'Γ₃']],x:'B'}},
{n:'Équation avec un paramètre',pts:'4,5 points',intro:'Soit $\\theta$ un réel de l\'intervalle $]0\\pv\\pi[$. On considère l\'équation $(E)$ : $z^2-2(1+\\cos\\theta)z+2(1+\\cos\\theta)=0$.',q:[
 {t:'Montrer que le discriminant de $(E)$ est $\\Delta=(2\\ii\\sin\\theta)^2$.',p:'1',i:'Mettre $4(1+\\cos\\theta)$ en facteur.',s:'$\\Delta=4(1+\\cos\\theta)^2-8(1+\\cos\\theta)=4(1+\\cos\\theta)(\\cos\\theta-1)=4(\\cos^2\\theta-1)=-4\\sin^2\\theta=(2\\ii\\sin\\theta)^2$.'},
 {t:'Résoudre $(E)$ dans $\\CC$. On note $z_1$ la solution dont la partie imaginaire est positive et $z_2$ l\'autre.',p:'0,75',i:'$z=\\dfrac{-b\\pm2\\ii\\sin\\theta}2$.',s:'$z_1=1+\\cos\\theta+\\ii\\sin\\theta$ et $z_2=1+\\cos\\theta-\\ii\\sin\\theta$.'},
 {t:'Écrire $z_1$ et $z_2$ sous forme exponentielle.',p:'1',i:'$1+\\cos\\theta=2\\cos^2\\frac\\theta2$ et $\\sin\\theta=2\\sin\\frac\\theta2\\cos\\frac\\theta2$.',s:'$z_1=2\\cos\\frac\\theta2\\left(\\cos\\frac\\theta2+\\ii\\sin\\frac\\theta2\\right)=2\\cos\\frac\\theta2\\,\\ee^{\\ii\\frac\\theta2}$, avec $\\cos\\frac\\theta2>0$. $z_2=\\overline{z_1}=2\\cos\\frac\\theta2\\,\\ee^{-\\ii\\frac\\theta2}$.'},
 {t:'Soient $M_1$ et $M_2$ les points d\'affixes $z_1$ et $z_2$.',q:[
  {t:'Montrer que, pour tout $\\theta$, les points $M_1$ et $M_2$ appartiennent à un cercle fixe $\\Gamma$ que l\'on précisera.',p:'0,75',i:'Calculer $|z_1-1|$ et $|z_2-1|$.',s:'$|z_1-1|=|\\cos\\theta+\\ii\\sin\\theta|=1$ et $|z_2-1|=1$. $\\Gamma$ est le cercle de centre $\\Omega$ d\'affixe $1$ et de rayon $1$.'},
  {t:'Déterminer $\\theta$ pour que le triangle $OM_1M_2$ soit équilatéral.',p:'1',i:'$OM_1=OM_2$ : il suffit que l\'angle en $O$ mesure $\\frac\\pi3$.',s:'$OM_1=OM_2$ et $(\\vv{OM_2}\\pv\\vv{OM_1})=\\frac\\theta2-\\left(-\\frac\\theta2\\right)=\\theta$. Le triangle est équilatéral si et seulement si $\\theta=\\dfrac\\pi3$.'}]}],
 fig:{P:{'M₁':[1.5,.8660254],'M₂':[1.5,-.8660254],'Ω':[1,0]},L:[],C:[[1,0,1,'Γ']],x:''}}
];
