// Énoncés complets, session normale. Généré par sujets.py
window.CHAP={"1": "Nombres complexes", "2": "Suites", "3": "Fonctions", "4": "Intégrales", "5": "Logarithme", "6": "Exponentielle", "7": "Équations différentielles", "8": "Probabilités"};
window.SUJETS=[
{
"y": 2026,
"e": [
{
"n": 1,
"p": "3 points",
"c": [
8
],
"h": "Le paludisme est une maladie parasitaire transmise par les moustiques Anophèles infectés. Un test de diagnostic rapide (TDR) permet de détecter la présence du parasite dans le sang. Selon le laboratoire fabricant : <ul><li> la probabilité qu'une personne malade ait un test positif est de $0{,}96$ ;</li><li> la probabilité qu'une personne non malade ait un test positif est de $0{,}02$.</li></ul> Un dépistage systématique est réalisé sur une population cible de $1\\,600$ individus. Les résultats montrent que $21\\,\\%$ de cette population est atteinte de la maladie. On choisit au hasard un individu de cette population et on considère les évènements $M$ : « l'individu est malade » et $T$ : « le test de l'individu est positif ». Soit $I$ : « l'intervalle de confiance à $95\\,\\%$ de la proportion d'individus malades dans cette population ».<br> Pour chacune des questions suivantes, une seule réponse est correcte. <div class=\"Q\"><p><b class=\"n\">1.</b>La probabilité $P(M)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}96$</span></li><li><b>B</b><span>$0{,}21$</span></li><li><b>C</b><span>$0{,}02$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">2.</b>La probabilité $P_M(T)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}03$</span></li><li><b>B</b><span>$0{,}94$</span></li><li><b>C</b><span>$0{,}96$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">3.</b>La probabilité $P_{\\overline M}(T)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}02$</span></li><li><b>B</b><span>$0{,}08$</span></li><li><b>C</b><span>$0{,}09$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">4.</b>La probabilité $P(M\\cap T)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}2016$</span></li><li><b>B</b><span>$0{,}2025$</span></li><li><b>C</b><span>$0{,}2026$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">5.</b>La probabilité $P(T)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}0288$</span></li><li><b>B</b><span>$0{,}1974$</span></li><li><b>C</b><span>$0{,}2174$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">6.</b>L'intervalle $I$ est égal à <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$[0{,}125\\pv0{,}175]$</span></li><li><b>B</b><span>$[0{,}185\\pv0{,}235]$</span></li><li><b>C</b><span>$[0{,}125\\pv0{,}175]$</span></li></ul></div> <p>Aucune justification n'est demandée.</p>"
},
{
"n": 2,
"p": "5,5 points",
"c": [
1,
2
],
"h": "Le plan complexe est rapporté à un repère orthonormé $\\Ouv$. <ol class=\"lq\"><li> Pour tout nombre complexe $z$, on pose $P(z)=z^3-(2+\\ii)z^2-(1-4\\ii)z-6-3\\ii$.<ol class=\"ls\"><li> Calculer $P(3)$ et déterminer les nombres $a$ et $b$ tels que, pour tout $z\\in\\CC$, $P(z)=(z-3)(z^2+az+b)$. </li><li> Écrire le nombre $(1-3\\ii)^2$ sous forme algébrique. </li><li> Résoudre, dans $\\CC$, l'équation $P(z)=0$.</li></ol> </li><li> Soient $A$, $B$ et $C$ les points d'affixes respectives $z_A=-1+2\\ii$, $z_B=-\\ii$ et $z_C=3$.<ol class=\"ls\"><li> Placer les points $A$, $B$ et $C$ dans le repère $\\Ouv$. </li><li> Déterminer l'affixe du point $D$ tel que $ABCD$ soit un parallélogramme. </li><li> Déterminer et construire l'ensemble $\\Gamma$ des points $M$ du plan, d'affixe $z$, tels que le nombre $\\dfrac{z-3}{z+1-2\\ii}$ soit imaginaire pur.</li></ol> </li><li> Soit $I$ le centre du parallélogramme $ABCD$. On pose $z_0=1$ et, pour tout entier naturel $n$, $z_n=(z_I)^n$ ; soit $M_n$ le point d'affixe $z_n$.<ol class=\"ls\"><li> Vérifier que $z_I=1+\\ii$ puis écrire le nombre $z_n$ sous forme exponentielle. </li><li> Déterminer l'ensemble des entiers naturels $n$ pour lesquels on a $OM_n\\geq2026$.</li></ol> </li><li> Pour tout entier naturel $n$, on pose $u_n=\\abs{z_{n+1}-z_n}$.<ol class=\"ls\"><li> Montrer que $(u_n)$ est une suite géométrique. Déterminer sa raison et son premier terme. </li><li> Exprimer la somme des longueurs $M_0M_1+M_1M_2+\\cdots+M_nM_{n+1}$ en fonction de $n$.</li></ol></li></ol>"
},
{
"n": 3,
"p": "6,5 points",
"c": [
3,
6,
7
],
"h": "<ol class=\"lq\"><li><ol class=\"ls\"><li> Résoudre l'équation différentielle $(E) : y''-4y'+3y=0$. </li><li> Déterminer la solution $h$ de $(E)$ dont la courbe, dans un repère orthonormé, passe par le point $P(0\\pv-2)$ et admet en ce point une tangente horizontale.</li></ol> </li><li> Soit $f$ la fonction définie sur $\\RR$ par $f(x)=\\ee^{3x}-3\\ee^x$. On note $\\Gamma$ sa courbe représentative dans un repère orthonormé $\\Oij$.<ol class=\"ls\"><li> Justifier que $\\limx{-\\infty}f(x)=0$. Interpréter graphiquement. </li><li> Vérifier que $\\limx{+\\infty}f(x)=+\\infty$ puis calculer et interpréter graphiquement $\\limx{+\\infty}\\dfrac{f(x)}x$. </li><li> Montrer que, pour tout $x\\in\\RR$, $f'(x)=3\\ee^x(\\ee^{2x}-1)$ puis dresser le tableau de variation de $f$.</li></ol> </li><li><ol class=\"ls\"><li> Déterminer les points d'intersection de $\\Gamma$ avec les axes $(Ox)$ et $(Oy)$. </li><li> Déterminer le point de $\\Gamma$ où la tangente $T$ en ce point est parallèle à l'axe $(Ox)$.</li></ol> </li><li> Soit $g$ la restriction de $f$ sur l'intervalle $I=[0\\pv+\\infty[$.<ol class=\"ls\"><li> Montrer que $g$ réalise une bijection de $I$ sur un intervalle $J$ à déterminer. </li><li> En déduire le tableau de variation de la réciproque $g^{-1}$ de $g$ à partir de celui de $f$. </li><li> Calculer et interpréter graphiquement $\\limx{-2^+}\\dfrac{g^{-1}(x)}{x+2}$. </li><li> Soit $\\Gamma'$ la courbe de $g^{-1}$. Construire $\\Gamma$, $\\Gamma'$ et $T$ dans le repère $\\Oij$.</li></ol> </li><li> Discuter graphiquement, suivant les valeurs du paramètre réel $m$, le nombre de solutions de l'équation $\\ee^{2x}+m\\ee^{-x}-3=0$.</li></ol>"
},
{
"n": 4,
"p": "5 points",
"c": [
3,
4,
5
],
"h": "Soit $f$ la fonction définie sur $]0\\pv+\\infty[$ par $f(x)=x-2-\\dfrac{2\\ln x}x$, et soit $(C)$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li> Soit $u$ la fonction définie sur $]0\\pv+\\infty[$ par $u(x)=x^2-2+2\\ln x$.<ol class=\"ls\"><li> Dresser le tableau de variation de $u$. </li><li> Montrer que l'équation $u(x)=0$ admet une unique solution $\\alpha$ et que $1{,}2<\\alpha<1{,}3$. </li><li> En déduire le signe de $u(x)$ sur $]0\\pv+\\infty[$.</li></ol> </li><li><ol class=\"ls\"><li> Calculer $\\limx{0^+}f(x)$ et $\\limx{+\\infty}f(x)$. </li><li> Montrer que la courbe $(C)$ admet une asymptote oblique $D$ et étudier leur position relative.</li></ol> </li><li><ol class=\"ls\"><li> Montrer que $f'(x)=\\dfrac{u(x)}{x^2}$, puis dresser le tableau de variation de $f$. </li><li> Construire la courbe $(C)$ et son asymptote $D$ dans le repère $\\Oij$.</li></ol> </li><li> Pour tout entier naturel non nul $n$, on pose $A(n)=\\displaystyle\\int_1^n\\dfrac{2\\ln x}x\\dd$. Exprimer $A(n)$ en fonction de $n$ et interpréter graphiquement sa valeur.</li></ol>"
}
]
},
{
"y": 2025,
"e": [
{
"n": 1,
"p": "3 points",
"c": [
8
],
"h": "On dispose, à l'intérieur d'un carton, de $120$ fleurs de deux types : parfumées et non parfumées. Certaines de ces fleurs sont blanches et les autres sont rouges. On sait que : <ul><li> $25\\,\\%$ des fleurs sont parfumées ;</li><li> $40\\,\\%$ des fleurs parfumées sont rouges ;</li><li> $55\\,\\%$ des fleurs sont de couleur blanche.</li></ul> On choisit, au hasard, une fleur et on suppose que toutes les fleurs ont la même probabilité d'être choisies. On considère les évènements suivants : $S$ : « la fleur choisie est parfumée » ; $R$ : « la fleur choisie est de couleur rouge » ; $B$ : « la fleur choisie est de couleur blanche ».<br>Pour chacune des questions suivantes, une et une seule des réponses proposées est correcte. <div class=\"Q\"><p><b class=\"n\">1.</b>La probabilité $P(S)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}25$</span></li><li><b>B</b><span>$0{,}025$</span></li><li><b>C</b><span>$0{,}4$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">2.</b>La probabilité $P_S(R)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}1$</span></li><li><b>B</b><span>$0{,}25$</span></li><li><b>C</b><span>$0{,}4$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">3.</b>La probabilité $P(B)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}4$</span></li><li><b>B</b><span>$0{,}55$</span></li><li><b>C</b><span>$0{,}6$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">4.</b>La probabilité $P(B\\cap S)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}15$</span></li><li><b>B</b><span>$0{,}55$</span></li><li><b>C</b><span>$0{,}6$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">5.</b>La probabilité $P(B\\cap\\overline S)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}25$</span></li><li><b>B</b><span>$0{,}4$</span></li><li><b>C</b><span>$0{,}55$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">6.</b>La probabilité $P(S\\cap R)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}1$</span></li><li><b>B</b><span>$0{,}4$</span></li><li><b>C</b><span>$0{,}6$</span></li></ul></div> <p>Aucune justification n'est demandée.</p>"
},
{
"n": 2,
"p": "5 points",
"c": [
1
],
"h": "<ol class=\"lq\"><li> Pour tout nombre complexe $z$, on pose $P(z)=z^3-(2+4\\ii)z^2-(2-8\\ii)z+4-12\\ii$.<ol class=\"ls\"><li> Calculer les racines carrées du nombre complexe $-8+6\\ii$. <span class=\"pt\">0,5 pt</span> </li><li> Résoudre, dans $\\CC$, l'équation $z^2-(3+\\ii)z+4=0$. <span class=\"pt\">1 pt</span> </li><li> Déterminer le nombre complexe $z_0$ tel que, pour tout $z\\in\\CC$, $P(z)=(z-z_0)\\left(z^2-(3+\\ii)z+4\\right)$. <span class=\"pt\">0,5 pt</span></li></ol> </li><li> Le plan complexe est rapporté à un repère orthonormé $\\Ouv$. Placer les points $A$, $B$ et $C$ d'affixes respectives $z_A=1-\\ii$, $z_B=2+2\\ii$ et $z_C=-1+3\\ii$. <span class=\"pt\">0,75 pt</span> </li><li> Pour tout nombre complexe $z\\neq1-\\ii$, on pose $f(z)=\\dfrac{z+1-3\\ii}{z-1+\\ii}$.<ol class=\"ls\"><li> Vérifier que $f(z_B)=-\\ii$ et en déduire la nature du triangle $ABC$. <span class=\"pt\">0,75 pt</span> </li><li> Déterminer et construire l'ensemble des points $M$ d'affixe $z$ tels que $f(z)$ soit imaginaire pur. <span class=\"pt\">0,75 pt</span></li></ol> </li><li> Pour tout entier $n\\in\\mathbb N^*$, on pose $z_n=(z_A)^n$ et soit $M_n$ le point d'affixe $z_n$.<ol class=\"ls\"><li> Déterminer les entiers $n$ pour lesquels le point $M_n$ appartient à l'axe des abscisses. <span class=\"pt\">0,5 pt</span> </li><li> Montrer que le point $M_{2025}$ appartient à la droite $(OA)$. <span class=\"pt\">0,25 pt</span></li></ol></li></ol>"
},
{
"n": 3,
"p": "6 points",
"c": [
3,
4,
6
],
"h": "Soit $f$ la fonction définie sur $\\RR$ par $f(x)=(\\ee^x-x-2)\\,\\ee^{-x}$. On note $\\Gamma$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Montrer que, pour tout $x\\in\\RR$, $f(x)=1-\\dfrac{x+2}{\\ee^x}$. <span class=\"pt\">0,5 pt</span> </li><li> Justifier que $\\limx{-\\infty}f(x)=+\\infty$ et $\\limx{-\\infty}\\dfrac{f(x)}x=-\\infty$, puis interpréter graphiquement. <span class=\"pt\">0,75 pt</span> </li><li> Calculer $\\limx{+\\infty}f(x)$ et en déduire que la courbe $\\Gamma$ possède une asymptote horizontale $D$. <span class=\"pt\">0,5 pt</span></li></ol> </li><li> Montrer que, pour tout $x\\in\\RR$, $f'(x)=(x+1)\\ee^{-x}$. Dresser le tableau de variation de $f$. <span class=\"pt\">1 pt</span> </li><li> Soit $h$ la restriction de $f$ sur l'intervalle $I=[-1\\pv+\\infty[$.<ol class=\"ls\"><li> Montrer que $h$ est une bijection de $I$ sur un intervalle $J$ que l'on déterminera. <span class=\"pt\">0,5 pt</span> </li><li> Dresser le tableau de variation de $h^{-1}$. <span class=\"pt\">0,5 pt</span></li></ol> </li><li><ol class=\"ls\"><li> Montrer que l'équation $f(x)=0$ admet, sur $\\RR$, deux solutions $\\alpha$ et $\\beta$ avec $\\alpha>\\beta$. Justifier que $1{,}1<\\alpha<1{,}2$. <span class=\"pt\">0,5 pt</span> </li><li> Construire $D$, $\\Gamma$ et $\\Gamma'$ ($\\Gamma'$ étant la courbe représentative de $h^{-1}$). <span class=\"pt\">0,75 pt</span></li></ol> </li><li><ol class=\"ls\"><li> À l'aide d'une intégration par parties, calculer la valeur de l'intégrale $\\displaystyle\\int_0^1x\\ee^{-x}\\dd$. <span class=\"pt\">0,5 pt</span> </li><li> Calculer l'aire $\\mathcal A$ du domaine délimité par la courbe $\\Gamma$, l'asymptote horizontale $D$ et les deux droites d'équations respectives $x=0$ et $x=1$. <span class=\"pt\">0,5 pt</span></li></ol></li></ol>"
},
{
"n": 4,
"p": "6 points",
"c": [
2,
3,
5
],
"h": "Soit $f$ la fonction définie sur l'intervalle $I=\\,]0\\pv+\\infty[$ par $f(x)=\\dfrac x2-\\dfrac{\\ln x}{2x}$, et soit $(C)$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li> On considère la fonction $g$ définie sur $I$ par $g(x)=x^2-1+\\ln x$.<ol class=\"ls\"><li> Calculer $g'(x)$ pour tout $x\\in I$ et étudier les variations de $g$. <span class=\"pt\">1 pt</span> </li><li> Calculer $g(1)$, puis en déduire le signe de $g$ sur $I$. <span class=\"pt\">0,75 pt</span></li></ol> </li><li><ol class=\"ls\"><li> Calculer $\\limx{0^+}f(x)$ et $\\limx{+\\infty}f(x)$. <span class=\"pt\">0,5 pt</span> </li><li> Montrer que $(C)$ admet deux asymptotes dont l'une est la droite $\\Delta$ d'équation $y=\\dfrac x2$. Étudier la position relative de $(C)$ et $\\Delta$. <span class=\"pt\">0,75 pt</span></li></ol> </li><li><ol class=\"ls\"><li> Montrer que, pour tout $x>0$, $f'(x)=\\dfrac{g(x)}{2x^2}$ ($g$ étant la fonction définie à la question 1.). <span class=\"pt\">0,5 pt</span> </li><li> En déduire le signe de $f'$ puis dresser le tableau de variation de la fonction $f$. <span class=\"pt\">0,5 pt</span></li></ol> </li><li><ol class=\"ls\"><li> Montrer que $(C)$ admet une tangente $T$ parallèle à $\\Delta$ et en donner une équation. <span class=\"pt\">0,5 pt</span> </li><li> Construire la courbe $(C)$, l'asymptote $\\Delta$ et la tangente $T$ dans le même repère. <span class=\"pt\">0,75 pt</span> </li><li> Discuter graphiquement, suivant les valeurs du paramètre réel $m$, le nombre de solutions de l'équation $\\ln x+2mx=0$. <span class=\"pt\">0,25 pt</span></li></ol> </li><li> Soit $(u_n)$ la suite définie, pour tout entier naturel $n$ non nul, par $u_n=f\\!\\left(\\dfrac1n\\right)$. Montrer que la suite $(u_n)$ est croissante et calculer sa limite. <span class=\"pt\">0,5 pt</span></li></ol>"
}
]
},
{
"y": 2024,
"e": [
{
"n": 1,
"p": "3 points",
"c": [
8
],
"h": "Une étude statistique a montré que, parmi les personnes consultées dans un centre médical, $8\\,\\%$ sont atteintes de la grippe, $10\\,\\%$ présentent les symptômes de la grippe et que, parmi les personnes atteintes de la grippe, $80\\,\\%$ en présentent les symptômes. On choisit au hasard une personne consultée et on considère les évènements $G$ : « la personne est atteinte de la grippe » et $S$ : « la personne présente les symptômes de la grippe ».<br>Pour chacune des questions suivantes, une et une seule des réponses proposées est correcte. <div class=\"Q\"><p><b class=\"n\">1.</b>La probabilité $P(G)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}08$</span></li><li><b>B</b><span>$0{,}1$</span></li><li><b>C</b><span>$0{,}2$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">2.</b>La probabilité $P_G(S)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}1$</span></li><li><b>B</b><span>$0{,}8$</span></li><li><b>C</b><span>$0{,}9$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">3.</b>La probabilité $P(G\\cap S)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}64$</span></li><li><b>B</b><span>$0{,}08$</span></li><li><b>C</b><span>$0{,}064$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">4.</b>La probabilité $P(G\\cap\\overline S)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}012$</span></li><li><b>B</b><span>$0{,}016$</span></li><li><b>C</b><span>$0{,}018$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">5.</b>La probabilité $P(G\\cup S)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}112$</span></li><li><b>B</b><span>$0{,}116$</span></li><li><b>C</b><span>$0{,}118$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">6.</b>La probabilité $P_G(\\overline S)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}2$</span></li><li><b>B</b><span>$0{,}4$</span></li><li><b>C</b><span>$0{,}6$</span></li></ul></div> <p>Aucune justification n'est demandée.</p>"
},
{
"n": 2,
"p": "2 points",
"c": [
7
],
"h": "À l'instant $t=0$, on injecte à un patient, par voie intraveineuse, une dose d'un médicament. La concentration du médicament dans le sang $Q(t)$ est mesurée en mg/$\\ell$ et le temps $t$ est en heures. On suppose que $Q$ vérifie l'équation différentielle $(E) : y'(t)+0{,}4\\,y(t)=0$, avec $Q(0)=2$. Le médicament devient inefficace si $Q(t)\\leq0{,}1$. <ol class=\"lq\"><li> Montrer que la solution générale de l'équation $(E)$ est de la forme $y(t)=A\\ee^{-0{,}4t}$, $A\\in\\RR$. <span class=\"pt\">0,5 pt</span> </li><li> En déduire que l'expression de la concentration du médicament est $Q(t)=2\\ee^{-0{,}4t}$. <span class=\"pt\">0,5 pt</span> </li><li> Déterminer la concentration du médicament, en mg/$\\ell$, au bout de $5$ heures. <span class=\"pt\">0,5 pt</span> </li><li> Déterminer le temps $t$ nécessaire pour que le médicament devienne inefficace. <span class=\"pt\">0,5 pt</span></li></ol>"
},
{
"n": 3,
"p": "5 points",
"c": [
3,
6
],
"h": "Soit $f$ la fonction définie sur $\\RR$ par $f(x)=x-3+\\dfrac12\\ee^x$. On note $\\Gamma$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Justifier que $\\limx{-\\infty}f(x)=-\\infty$ et $\\limx{+\\infty}f(x)=+\\infty$. <span class=\"pt\">1 pt</span> </li><li> Calculer $\\limx{+\\infty}\\dfrac{f(x)}x$ et interpréter graphiquement. <span class=\"pt\">0,75 pt</span> </li><li> Calculer $\\limx{-\\infty}\\left(f(x)-(x-3)\\right)$ et en déduire que la droite $D$ d'équation $y=x-3$ est une asymptote oblique à $\\Gamma$. Déterminer la position relative de $D$ et $\\Gamma$. <span class=\"pt\">1 pt</span></li></ol> </li><li> Calculer $f'(x)$, pour tout $x\\in\\RR$, et dresser le tableau de variation de $f$. <span class=\"pt\">1 pt</span> </li><li><ol class=\"ls\"><li> Montrer que l'équation $f(x)=0$ admet une unique solution $\\alpha$ dans $\\RR$ et que $1{,}2<\\alpha<1{,}3$. <span class=\"pt\">0,5 pt</span> </li><li> Construire $D$ et $\\Gamma$ dans le repère précédent. <span class=\"pt\">0,75 pt</span></li></ol></li></ol>"
},
{
"n": 4,
"p": "5 points",
"c": [
1
],
"h": "<ol class=\"lq\"><li> On considère le polynôme $P$ défini, pour tout nombre complexe $z$, par $P(z)=z^3-(5+4\\ii)z^2+(1+16\\ii)z+3-12\\ii$.<ol class=\"ls\"><li> Calculer $P(1)$ et déterminer les nombres $a$ et $b$ tels que, pour tout $z\\in\\CC$, $P(z)=(z-1)(z^2+az+b)$. <span class=\"pt\">1 pt</span> </li><li> Écrire le nombre complexe $(4-2\\ii)^2$ sous forme algébrique. <span class=\"pt\">0,5 pt</span> </li><li> Résoudre, dans $\\CC$, l'équation $P(z)=0$. <span class=\"pt\">0,5 pt</span></li></ol> </li><li> Le plan complexe est rapporté à un repère orthonormé $\\Ouv$.<ol class=\"ls\"><li> Placer les points $A$, $B$ et $C$ d'affixes respectives $z_A=3\\ii$, $z_B=1$ et $z_C=4+\\ii$. <span class=\"pt\">0,75 pt</span> </li><li> Soit $I$ le milieu du segment $[AC]$. Placer $I$ et donner son affixe $z_I$ sous forme algébrique et trigonométrique. <span class=\"pt\">0,75 pt</span> </li><li> Déterminer le plus petit entier naturel $n$ tel que $\\abs{z_I^n}\\geq2024$. <span class=\"pt\">0,25 pt</span></li></ol> </li><li> Pour tout nombre complexe $z\\neq4+\\ii$, on pose $f(z)=\\dfrac{z-3\\ii}{z-4-\\ii}$.<ol class=\"ls\"><li> Vérifier que $f(z_B)=\\ii$ et en déduire la nature du triangle $ABC$. <span class=\"pt\">0,75 pt</span> </li><li> Déterminer et construire l'ensemble $\\Gamma$ des points $M$, d'affixe $z$, tels que $\\abs{f(z)}=1$. <span class=\"pt\">0,5 pt</span></li></ol></li></ol>"
},
{
"n": 5,
"p": "5 points",
"c": [
3,
5
],
"h": "<h4>Partie I</h4>Soit $u$ la fonction définie sur $]0\\pv+\\infty[$ par $u(x)=2x-1-\\ln x$. <ol class=\"lq\"><li> Étudier les variations de $u$. <span class=\"pt\">0,75 pt</span> </li><li> En déduire que $u(x)$ est positive sur $]0\\pv+\\infty[$. <span class=\"pt\">0,25 pt</span></li></ol> <h4>Partie II</h4>On considère la fonction $g$ définie sur $[0\\pv+\\infty[$ par $\\sys{g(x)=x^2-2-x\\ln x,\\text{ si }x>0}{g(0)=-2}$ et soit $(C)$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Calculer $\\limx{0^+}g(x)$. En déduire que $g$ est continue à droite de $x_0=0$. <span class=\"pt\">0,75 pt</span> </li><li> Montrer que $\\limx{0^+}\\dfrac{g(x)-g(0)}x=+\\infty$ et interpréter graphiquement. <span class=\"pt\">0,5 pt</span> </li><li> Calculer $\\limx{+\\infty}g(x)$ et montrer que $\\limx{+\\infty}\\dfrac{g(x)}x=+\\infty$ ; interpréter graphiquement. <span class=\"pt\">0,75 pt</span></li></ol> </li><li><ol class=\"ls\"><li> Montrer que $g'(x)=u(x)$ pour tout $x\\in\\,]0\\pv+\\infty[$, où $u$ est la fonction définie dans la partie I. Dresser le tableau de variation de $g$. <span class=\"pt\">0,5 pt</span> </li><li> Déterminer une équation de la tangente $(T)$ à $(C)$ au point d'abscisse $x_0=1$. <span class=\"pt\">0,25 pt</span> </li><li> Montrer que la courbe $(C)$ coupe l'axe $(Ox)$ en un seul point $A$ dont l'abscisse $\\alpha$ est telle que $1{,}7<\\alpha<1{,}8$. <span class=\"pt\">0,5 pt</span> </li><li> Vérifier que la courbe $(C)$ admet un point d'inflexion $B$ et déterminer ses coordonnées. <span class=\"pt\">0,25 pt</span></li></ol> </li><li> Construire la courbe $(C)$ et la tangente $(T)$ dans le repère $\\Oij$. <span class=\"pt\">0,5 pt</span></li></ol>"
}
]
},
{
"y": 2023,
"e": [
{
"n": 1,
"p": "3 points",
"c": [
2,
5,
6
],
"h": "On considère la suite $(u_n)$ définie pour tout $n\\in\\mathbb N$ par $u_n=\\ee^{\\frac n2+1}$ et soit $v_n=\\ln\\left[(u_n)^2\\right]$.<br>Pour chacune des questions suivantes, une et une seule des réponses proposées est correcte. <div class=\"Q\"><p><b class=\"n\">1.</b>La valeur de $u_2$ est égale à</p><ul class=\"abc\"><li><b>A</b><span>$\\ee$</span></li><li><b>B</b><span>$\\ee^{\\frac32}$</span></li><li><b>C</b><span>$\\ee^2$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">2.</b>La suite $(u_n)$ est</p><ul class=\"abc\"><li><b>A</b><span>géométrique</span></li><li><b>B</b><span>arithmétique</span></li><li><b>C</b><span>convergente</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">3.</b>Le terme général de $(v_n)$ est</p><ul class=\"abc\"><li><b>A</b><span>$v_n=\\left(\\frac n2+1\\right)^2$</span></li><li><b>B</b><span>$v_n=n+2$</span></li><li><b>C</b><span>$v_n=\\frac n2+1+\\ln2$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">4.</b>La suite $(u_n)$ est</p><ul class=\"abc\"><li><b>A</b><span>croissante</span></li><li><b>B</b><span>décroissante</span></li><li><b>C</b><span>non monotone</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">5.</b>La somme $v_0+v_1+\\cdots+v_n=$</p><ul class=\"abc\"><li><b>A</b><span>$\\dfrac{n(n+1)}2$</span></li><li><b>B</b><span>$\\dfrac{(n+1)(n+4)}2$</span></li><li><b>C</b><span>$\\dfrac{(n+1)(n+2)}2$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">6.</b>Le produit $u_{2021}\\times u_{2022}\\times u_{2023}=$</p><ul class=\"abc\"><li><b>A</b><span>$\\ee^{2023}$</span></li><li><b>B</b><span>$\\ee^{6069/2}$</span></li><li><b>C</b><span>$\\ee^{3036}$</span></li></ul></div> <p>Aucune justification n'est demandée.</p>"
},
{
"n": 2,
"p": "3 points",
"c": [
8
],
"h": "Selon des statistiques publiées en 2013 par l'ONS, $48\\,\\%$ de la population mauritanienne se trouve dans le milieu urbain et $52\\,\\%$ dans le milieu rural. D'autre part, selon l'Enquête Démographique et de Santé en Mauritanie (EDSM) 2019-2021 publiée en février 2022 par l'ANSADE (en collaboration avec le Ministère de la Santé), le pourcentage de possession de moustiquaires imprégnées d'insecticides est de $41\\,\\%$ dans le milieu rural contre $23\\,\\%$ dans le milieu urbain.<i>NB : l'ONS est l'Office National des Statistiques ; il s'appelle actuellement ANSADE (Agence Nationale de la Statistique et de l'Analyse Démographique et Économique).</i><br> On choisit au hasard un Mauritanien. On suppose que le taux d'urbanisation n'a pas évolué. On note $A$ l'évènement : « l'individu choisi est du milieu urbain » ; $B$ l'évènement : « l'individu choisi possède une moustiquaire imprégnée d'insecticide ». On désigne par $P_A(B)$ la probabilité de réaliser $B$ sachant que $A$ est réalisé. <ol class=\"lq\"><li> Calculer et vérifier que $P_A(B)=0{,}23$. </li><li> En déduire les valeurs de $P(A\\cap B)$ et $P(B)$, puis calculer $P_B(A)$.</li></ol>"
},
{
"n": 3,
"p": "4 points",
"c": [
3,
4,
6,
7
],
"h": "Soit la fonction $f$ définie sur $\\RR$ par $f(x)=(x^2-x-1)\\ee^{-x}+1$. On note $\\Gamma$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Montrer que $\\limx{-\\infty}f(x)=+\\infty$ et que $\\limx{-\\infty}\\dfrac{f(x)}x=-\\infty$. Interpréter graphiquement. </li><li> Calculer $\\limx{+\\infty}f(x)$. En déduire que $\\Gamma$ admet en $+\\infty$ une asymptote $(\\Delta)$ à préciser. </li><li> Déterminer le signe de $x^2-x-1$ sur $\\RR$. En déduire la position relative de $(\\Delta)$ et $\\Gamma$.</li></ol> </li><li><ol class=\"ls\"><li> Montrer que pour tout $x\\in\\RR$, $f'(x)=x(3-x)\\ee^{-x}$, puis dresser le tableau de variations de $f$. </li><li> Construire $(\\Delta)$ et $\\Gamma$ dans le repère précédent.</li></ol> </li><li><ol class=\"ls\"><li> Montrer que la fonction $f$ vérifie l'équation différentielle $(E) : y''+2y'+y=x^2\\ee^{-x}+1$. </li><li> En déduire une primitive de $f$, puis calculer l'aire $\\mathcal A$ du domaine délimité par la courbe $\\Gamma$, l'asymptote $(\\Delta)$ et les droites d'équations $x=0$ et $x=3$.</li></ol></li></ol> <p class=\"avis\"><b>À noter :</b> question 3.a), lire $(E) : y''+2y'+y=2\\ee^{-x}+1$.</p>"
},
{
"n": 4,
"p": "5 points",
"c": [
1
],
"h": "<ol class=\"lq\"><li> On considère le polynôme $P$ défini pour tout nombre complexe $z$ par $P(z)=z^3-(4+\\ii)z^2+7z-4-7\\ii$.<ol class=\"ls\"><li> Écrire sous forme algébrique le nombre complexe $(2+4\\ii)^2$. </li><li> Calculer $P(\\ii)$ et déterminer les nombres $a$ et $b$ tels que : $\\forall z\\in\\CC$, $P(z)=(z-\\ii)(z^2+az+b)$. </li><li> Résoudre, dans $\\CC$, l'équation $P(z)=0$.</li></ol> </li><li> Le plan complexe est rapporté à un repère orthonormé $\\Ouv$.<ol class=\"ls\"><li> Placer les points $A$, $B$ et $C$ d'affixes respectives $z_A=1-2\\ii$, $z_B=\\ii$, $z_C=3+2\\ii$. </li><li> Déterminer l'affixe du point $D$ tel que $ABCD$ soit un parallélogramme. </li><li> Écrire sous forme trigonométrique le nombre $\\dfrac{z_C-\\ii}{z_A-\\ii}$. En déduire la nature du triangle $ABC$.</li></ol> </li><li><ol class=\"ls\"><li> Calculer l'affixe $z_I$ du point $I$, milieu du segment $[AB]$, et l'écrire sous forme exponentielle. </li><li> Déterminer le plus petit entier $n$ tel que : $2023\\times\\abs{z_I}^n\\leq1$.</li></ol> </li><li><ol class=\"ls\"><li> Déterminer et construire l'ensemble $\\Gamma_1$ des points $M$, d'affixe $z$, tels que : $\\abs{z-1+2\\ii}=\\abs{z-3-2\\ii}$. </li><li> Déterminer et construire l'ensemble $\\Gamma_2$ des points $M$, d'affixe $z$, tels que : $\\arg\\left(\\dfrac{z-3-2\\ii}{z-1+2\\ii}\\right)=\\dfrac\\pi2\\ [\\pi]$. </li><li> Vérifier que le point $D$ appartient à chacun des deux ensembles $\\Gamma_1$ et $\\Gamma_2$.</li></ol></li></ol>"
},
{
"n": 5,
"p": "5 points",
"c": [
3,
5
],
"h": "<b>I.</b> Soit $g$ la fonction définie sur $]0\\pv+\\infty[$ par : $g(x)=x^2-4+3\\ln x$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Justifier que $\\limx{0^+}g(x)=-\\infty$ et $\\limx{+\\infty}g(x)=+\\infty$. </li><li> Calculer la dérivée $g'(x)$ et dresser le tableau de variations de $g$.</li></ol> </li><li><ol class=\"ls\"><li> Montrer que l'équation $g(x)=0$ admet une unique solution $\\alpha$ et que $1{,}6<\\alpha<1{,}7$. </li><li> En déduire le signe de $g(x)$ sur $]0\\pv+\\infty[$.</li></ol></li></ol> <b>II.</b> On considère la fonction $f$ définie sur $]0\\pv+\\infty[$ par $f(x)=x-2+\\dfrac{1-3\\ln x}x$ et soit $(C)$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Montrer que $\\limx{0^+}f(x)=+\\infty$ puis interpréter le résultat. </li><li> Calculer $\\limx{+\\infty}f(x)$ et $\\limx{+\\infty}\\left[f(x)-x+2\\right]$. En déduire que $(C)$ admet une asymptote oblique $(D)$ en $+\\infty$. </li><li> Étudier la position relative de $(C)$ et $(D)$.</li></ol> </li><li><ol class=\"ls\"><li> Montrer que $f'(x)=\\dfrac{g(x)}{x^2}$, où $g$ est la fonction définie dans la partie I. </li><li> Vérifier que $f(\\alpha)=\\dfrac\\alpha{2\\alpha^2-2\\alpha-3}$ puis dresser le tableau de variation de $f$.</li></ol> </li><li> Soit $h$ la restriction de $f$ sur l'intervalle $I=\\,]0\\pv\\alpha]$.<ol class=\"ls\"><li> Montrer que $h$ est une bijection de $I$ sur un intervalle $J$ à déterminer. </li><li> Dresser le tableau de variation de la réciproque $h^{-1}$.</li></ol> </li><li> Construire $(C)$, $(C')$ et $(D)$ dans le repère $\\Oij$, $(C')$ étant la courbe représentative de $h^{-1}$.</li></ol> <p class=\"avis\"><b>À noter :</b> question II.2.b), lire $f(\\alpha)=\\dfrac{2\\alpha^2-2\\alpha-3}\\alpha$.</p>"
}
]
},
{
"y": 2022,
"e": [
{
"n": 1,
"p": "3 points",
"c": [
8
],
"h": "<p>Le tableau ci-contre représente la répartition de $1\\,000$ élèves bacheliers selon le genre et la spécialité. On choisit un élève au hasard et on considère les évènements suivants : $G$ « l'élève choisi est un garçon » et $S$ « l'élève choisi est scientifique ».</p><div class=\"scroll\"><table><tr><th></th><th>Scientifiques</th><th>Littéraires</th><th>Total</th></tr><tr><th>Garçons</th><td>$340$</td><td>$240$</td><td>$580$</td></tr><tr><th>Filles</th><td>$260$</td><td>$160$</td><td>$420$</td></tr><tr><th>Total</th><td>$600$</td><td>$400$</td><td>$1\\,000$</td></tr></table></div>Pour chacune des questions suivantes, une et une seule des réponses proposées est correcte. <div class=\"Q\"><p><b class=\"n\">1.</b>La probabilité $P(G)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}24$</span></li><li><b>B</b><span>$0{,}34$</span></li><li><b>C</b><span>$0{,}58$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">2.</b>La probabilité $P(\\overline S)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}3$</span></li><li><b>B</b><span>$0{,}4$</span></li><li><b>C</b><span>$0{,}6$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">3.</b>La probabilité $P_G(S)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$\\frac{17}{29}$</span></li><li><b>B</b><span>$\\frac{21}{29}$</span></li><li><b>C</b><span>$\\frac{23}{29}$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">4.</b>La probabilité $P(G\\cup S)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$0{,}82$</span></li><li><b>B</b><span>$0{,}84$</span></li><li><b>C</b><span>$0{,}85$</span></li></ul></div> Les statistiques précédentes sont tirées d'un fichier enregistré sur un ordinateur. Soit $T$ la variable aléatoire égale à la durée d'attente pour télécharger ce fichier, exprimée en secondes. On suppose que $T$ suit une loi exponentielle de paramètre $0{,}1$. <div class=\"Q\"><p><b class=\"n\">5.</b>La probabilité $P(T\\leq30)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$\\ee^{-3}$</span></li><li><b>B</b><span>$1-10\\ee^{-0{,}3}$</span></li><li><b>C</b><span>$1-\\ee^{-3}$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">6.</b>La probabilité $P_{T>10}(T\\geq30)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$\\ee^{-2}$</span></li><li><b>B</b><span>$1-10\\ee^{-0{,}2}$</span></li><li><b>C</b><span>$1-\\ee^{-2}$</span></li></ul></div> <p>Aucune justification n'est demandée.</p>"
},
{
"n": 2,
"p": "4 points",
"c": [
1
],
"h": "On considère le polynôme $P$ défini pour tout nombre complexe $z$ par $P(z)=z^3-(2+2\\ii)z^2-(2-8\\ii)z+8+4\\ii$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Écrire sous forme algébrique le nombre complexe $(4-2\\ii)^2$. <span class=\"pt\">0,25 pt</span> </li><li> Calculer $P(2\\ii)$ et déterminer les complexes $a$ et $b$ tels que, pour tout $z\\in\\CC$, $P(z)=(z-2\\ii)(z^2+az+b)$. <span class=\"pt\">0,5 pt</span> </li><li> Résoudre, dans $\\CC$, l'équation $P(z)=0$. <span class=\"pt\">0,5 pt</span></li></ol> </li><li> Le plan complexe est rapporté à un repère orthonormé $\\Ouv$.<ol class=\"ls\"><li> Placer les points $A$, $B$ et $C$ d'affixes respectives $z_A=-1+\\ii$, $z_B=2\\ii$ et $z_C=3-\\ii$. <span class=\"pt\">0,75 pt</span> </li><li> Déterminer l'affixe du point $D$ tel que $ABCD$ soit un parallélogramme. <span class=\"pt\">0,25 pt</span> </li><li> Écrire sous forme exponentielle les affixes $z_A$ et $z_B$. <span class=\"pt\">0,5 pt</span> </li><li> Écrire sous forme trigonométrique le nombre $\\dfrac{z_C-2\\ii}{z_A-2\\ii}$, et en déduire la nature du triangle $ABC$. <span class=\"pt\">0,5 pt</span></li></ol> </li><li><ol class=\"ls\"><li> Déterminer et construire l'ensemble $E$ des points $M$, d'affixe $z$, tels que $\\abs{z-3+\\ii}=\\abs{z+1-\\ii}$. <span class=\"pt\">0,5 pt</span> </li><li> Déterminer l'ensemble $F$ des points $M$, d'affixe $z$, tels que $\\arg(z-3+\\ii)-\\arg(z+1-\\ii)=\\dfrac\\pi2\\ [\\pi]$. <span class=\"pt\">0,25 pt</span></li></ol></li></ol>"
},
{
"n": 3,
"p": "3 points",
"c": [
2
],
"h": "On administre à un patient un médicament par injection intraveineuse à l'aide d'une machine. La machine injecte $10$ millilitres (ml) à l'instant $0$ et, à chaque minute, elle injecte $1$ ml. On estime que $20\\,\\%$ du médicament présent dans le sang est éliminé par minute. Pour tout entier naturel $n$, on note $u_n$ la quantité de médicament, en ml, présente dans le sang du patient au bout de $n$ minutes. <ol class=\"lq\"><li> Quelle serait la quantité de médicament présente dans le sang du patient au bout de $2$ min ? <span class=\"pt\">1 pt</span> </li><li> Justifier que, pour tout entier naturel $n$, $u_{n+1}=0{,}8\\,u_n+1$. <span class=\"pt\">0,5 pt</span> </li><li> Pour tout entier naturel $n$, on pose $v_n=u_n-5$.<ol class=\"ls\"><li> Démontrer que $(v_n)$ est une suite géométrique et la caractériser. <span class=\"pt\">0,5 pt</span> </li><li> Exprimer $v_n$ puis $u_n$ en fonction de $n$. <span class=\"pt\">0,5 pt</span> </li><li> Calculer $\\limn u_n$. Quelle interprétation peut-on en donner ? <span class=\"pt\">0,5 pt</span></li></ol></li></ol>"
},
{
"n": 4,
"p": "4 points",
"c": [
3,
6,
7
],
"h": "<b>I.</b> <ol class=\"lq\"><li> Déterminer la solution générale de l'équation différentielle $(E) : y''+2y'+y=0$. <span class=\"pt\">0,25 pt</span> </li><li> Déterminer la solution $h$ de l'équation $(E)$ qui vérifie $h(0)=-1$ et $h(-1)=0$. <span class=\"pt\">0,25 pt</span></li></ol> <b>II.</b> Soit $f$ la fonction définie sur $\\RR$ par $f(x)=-(x+1)\\ee^{-x}-1$. On note $\\Gamma$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Calculer $\\limx{-\\infty}f(x)$ et vérifier que $\\limx{-\\infty}\\dfrac{f(x)}x=-\\infty$. Interpréter graphiquement. <span class=\"pt\">0,75 pt</span> </li><li> Montrer que la droite $(\\Delta)$ d'équation $y=-1$ est une asymptote horizontale à $\\Gamma$ et étudier leur position relative. <span class=\"pt\">0,5 pt</span></li></ol> </li><li><ol class=\"ls\"><li> Montrer que, pour tout $x\\in\\RR$, $f'(x)=x\\ee^{-x}$ puis en déduire son signe sur $\\RR$. <span class=\"pt\">0,5 pt</span> </li><li> Dresser le tableau de variation de $f$. <span class=\"pt\">0,5 pt</span></li></ol> </li><li><ol class=\"ls\"><li> Montrer que la courbe $\\Gamma$ coupe $(Ox)$ en un unique point d'abscisse $\\alpha$ avec $-1{,}3<\\alpha<-1{,}2$. <span class=\"pt\">0,5 pt</span> </li><li> Montrer que la courbe $\\Gamma$ admet un point d'inflexion $A$ et préciser ses coordonnées. <span class=\"pt\">0,25 pt</span> </li><li> Construire $(\\Delta)$ et $\\Gamma$ dans le repère précédent. <span class=\"pt\">0,5 pt</span></li></ol></li></ol>"
},
{
"n": 5,
"p": "6 points",
"c": [
3,
4,
5
],
"h": "Soit $f$ la fonction définie sur $]0\\pv+\\infty[$ par $f(x)=x^2(2\\ln x-1)+1$ et soit $(C)$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Montrer que $\\limx{0^+}f(x)=1$ puis interpréter le résultat. <span class=\"pt\">0,75 pt</span> </li><li> Calculer $\\limx{+\\infty}f(x)$ et $\\limx{+\\infty}\\dfrac{f(x)}x$, puis interpréter graphiquement ce résultat. <span class=\"pt\">1,25 pt</span></li></ol> </li><li><ol class=\"ls\"><li> Montrer que $f'(x)=4x\\ln x$. <span class=\"pt\">1 pt</span> </li><li> Dresser le tableau de variation de $f$. <span class=\"pt\">0,5 pt</span></li></ol> </li><li> Soit $g$ la restriction de $f$ sur l'intervalle $I=[1\\pv+\\infty[$.<ol class=\"ls\"><li> Montrer que $g$ est une bijection de $I$ sur un intervalle $J$ à déterminer. <span class=\"pt\">0,5 pt</span> </li><li> Dresser le tableau de variation de $g^{-1}$. <span class=\"pt\">0,5 pt</span></li></ol> </li><li> Construire $(C)$ et $(C')$ dans le repère $\\Oij$, $(C')$ étant la courbe de $g^{-1}$. <span class=\"pt\">0,5 pt</span> </li><li><ol class=\"ls\"><li> Utiliser une intégration par parties pour calculer l'intégrale $K=\\displaystyle\\int_1^{\\ee}x^2\\ln x\\dd$. <span class=\"pt\">0,5 pt</span> </li><li> En déduire l'aire $\\mathcal A$ du domaine plan délimité par la courbe $(C)$, l'axe des abscisses et les droites d'équations respectives $x=1$ et $x=\\ee$. <span class=\"pt\">0,5 pt</span></li></ol></li></ol>"
}
]
},
{
"y": 2021,
"e": [
{
"n": 1,
"p": "3 points",
"c": [
2
],
"h": "On considère la suite $(u_n)$ définie par $u_0=0$, $u_1=2$ et, pour tout $n\\in\\mathbb N$, $u_{n+2}=u_{n+1}-\\dfrac29u_n$. Soient $v_n=u_{n+1}-\\dfrac13u_n$ et $S_n=v_0+v_1+\\cdots+v_n$.<br> Pour chacune des six questions suivantes, une seule des réponses proposées est correcte. <div class=\"Q\"><p><b class=\"n\">1.</b>La valeur de $u_3$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$\\dfrac{17}9$</span></li><li><b>B</b><span>$\\dfrac{16}9$</span></li><li><b>C</b><span>$\\dfrac{14}9$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">2.</b>La suite $(u_n)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>croissante</span></li><li><b>B</b><span>décroissante</span></li><li><b>C</b><span>non monotone</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">3.</b>La suite $(v_n)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>arithmétique</span></li><li><b>B</b><span>géométrique</span></li><li><b>C</b><span>ni arithmétique, ni géométrique</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">4.</b>Le terme général de $(v_n)$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$2\\times\\left(\\dfrac23\\right)^n$</span></li><li><b>B</b><span>$2+\\dfrac{2n}3$</span></li><li><b>C</b><span>$2-\\left(\\dfrac23\\right)^n$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">5.</b>La valeur de $S_n$ est <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>$6-4\\times\\left(\\dfrac23\\right)^n$</span></li><li><b>B</b><span>$\\dfrac{(n+1)(n+6)}3$</span></li><li><b>C</b><span>$2n-1+2\\left(\\dfrac23\\right)^n$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">6.</b>La suite $(v_n)$ <span class=\"pt\">0,5 pt</span></p><ul class=\"abc\"><li><b>A</b><span>converge vers $0$</span></li><li><b>B</b><span>converge vers $1$</span></li><li><b>C</b><span>diverge</span></li></ul></div> <p>Aucune justification n'est demandée.</p>"
},
{
"n": 2,
"p": "5 points",
"c": [
1,
2
],
"h": "Pour tout nombre complexe $z$, on pose $P(z)=z^3-(1+4\\ii)z^2-3z-1-8\\ii$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Calculer $P(-\\ii)$. <span class=\"pt\">0,5 pt</span> </li><li> Déterminer les complexes $a$ et $b$ tels que, pour tout $z\\in\\CC$, $P(z)=(z+\\ii)(z^2+az+b)$. <span class=\"pt\">0,5 pt</span> </li><li> Résoudre, dans l'ensemble des nombres complexes $\\CC$, l'équation $P(z)=0$. <span class=\"pt\">0,5 pt</span></li></ol> </li><li> Dans le plan complexe muni d'un repère orthonormé $\\Ouv$, on considère les points $A$, $B$ et $C$ d'affixes respectives $z_A=-\\ii$, $z_B=-1+2\\ii$ et $z_C=2+3\\ii$.<ol class=\"ls\"><li> Placer les points $A$, $B$ et $C$ dans le repère $\\Ouv$. Déterminer la nature du triangle $ABC$. <span class=\"pt\">0,75 pt</span> </li><li> Placer le point $D$ d'affixe $z_D=3$ et préciser la nature du quadrilatère $ABCD$. <span class=\"pt\">0,5 pt</span></li></ol> </li><li> Pour tout nombre complexe $z\\neq2+3\\ii$, on pose $f(z)=\\dfrac{z+\\ii}{z-2-3\\ii}$.<ol class=\"ls\"><li> Déterminer et construire l'ensemble $\\Gamma_1$ des points $M$ d'affixe $z$ tels que $\\abs{f(z)}=1$. <span class=\"pt\">0,5 pt</span> </li><li> Déterminer et construire l'ensemble $\\Gamma_2$ des points $M$ d'affixe $z$ tels que $\\arg\\left[f(z)\\right]=\\dfrac\\pi2\\ [\\pi]$. <span class=\"pt\">0,5 pt</span> </li><li> Justifier que les ensembles $\\Gamma_1$ et $\\Gamma_2$ passent par les points $B$ et $D$. <span class=\"pt\">0,25 pt</span></li></ol> </li><li> Pour tout entier $n\\in\\mathbb N$, on pose $z_n=(z_B-\\ii)^n$. Soit $M_n$ le point d'affixe $z_n$ et $d_n=\\abs{z_n}$.<ol class=\"ls\"><li> Déterminer les valeurs de $n$ pour lesquelles $M_n$ appartient à l'axe des abscisses. <span class=\"pt\">0,25 pt</span> </li><li> Montrer que $(d_n)$ est une suite géométrique et en déduire que $OM_n=\\left(\\sqrt2\\right)^n$. <span class=\"pt\">0,5 pt</span> </li><li> Exprimer en fonction de $n$ la valeur de la somme $L_n=OM_1+OM_2+\\cdots+OM_n$, où $n\\in\\mathbb N^*$. <span class=\"pt\">0,25 pt</span></li></ol></li></ol>"
},
{
"n": 3,
"p": "5,5 points",
"c": [
3,
4,
6
],
"h": "Soit $f$ la fonction numérique définie sur $\\RR$ par $f(x)=1+(x+2)\\ee^{-x}$ et soit $(C)$ sa courbe représentative dans un repère orthonormé $\\Oij$, d'unité graphique $1$ cm. <ol class=\"lq\"><li><ol class=\"ls\"><li> Montrer que $\\limx{-\\infty}f(x)=-\\infty$ puis calculer et interpréter graphiquement $\\limx{-\\infty}\\dfrac{f(x)}x$. <span class=\"pt\">0,75 pt</span> </li><li> Justifier que $f(x)=1+\\dfrac x{\\ee^x}+\\dfrac2{\\ee^x}$ puis calculer et interpréter graphiquement $\\limx{+\\infty}f(x)$. <span class=\"pt\">0,75 pt</span></li></ol> </li><li> Calculer $f'(x)$, où $f'$ est la fonction dérivée de $f$. Dresser le tableau de variation de $f$. <span class=\"pt\">0,75 pt</span> </li><li> Montrer que l'équation $f(x)=0$ admet une unique solution $\\alpha$. Justifier que $-2{,}2<\\alpha<-2$. <span class=\"pt\">0,75 pt</span> </li><li><ol class=\"ls\"><li> Montrer que $I(0\\pv3)$ est un point d'inflexion pour la courbe $(C)$. Écrire une équation de la tangente $T$ à $(C)$ en ce point. <span class=\"pt\">0,5 pt</span> </li><li> Construire la courbe $(C)$ et sa tangente $T$ dans le repère $\\Oij$. <span class=\"pt\">0,5 pt</span></li></ol> </li><li> Soit $S$ l'aire, en cm$^2$, de la partie du plan fermée par la courbe $(C)$ et les axes de coordonnées.<ol class=\"ls\"><li> Montrer que $S=\\displaystyle\\int_\\alpha^0f(x)\\dd$. <span class=\"pt\">0,5 pt</span> </li><li> Vérifier que, pour tout $x\\in\\RR$, $f(x)=1+h'(x)$, où $h(x)=-(x+3)\\ee^{-x}$. En déduire une primitive de $f$ sur $\\RR$. <span class=\"pt\">0,5 pt</span> </li><li> Justifier que $\\ee^{-\\alpha}=\\dfrac{-1}{\\alpha+2}$ et en déduire que $S=\\dfrac{-(\\alpha+3)^2}{\\alpha+2}$. <span class=\"pt\">0,5 pt</span></li></ol></li></ol>"
},
{
"n": 4,
"p": "6,5 points",
"c": [
3,
5
],
"h": "Soit $f$ la fonction définie sur l'intervalle $I=\\,]0\\pv+\\infty[$ par $f(x)=x-2+2\\left(\\dfrac{\\ln x}x\\right)$, et soit $\\Gamma$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li> On considère la fonction $g$ définie sur $I$ par $g(x)=x^2+2-2\\ln x$.<ol class=\"ls\"><li> Calculer $g'(x)$ pour tout $x\\in I$ et étudier son signe sur cet intervalle. <span class=\"pt\">0,5 pt</span> </li><li> Calculer $g(1)$, puis en déduire que $g$ est positive sur $I$. <span class=\"pt\">0,5 pt</span></li></ol> </li><li><ol class=\"ls\"><li> Montrer que $\\limx{0^+}f(x)=-\\infty$ et $\\limx{+\\infty}f(x)=+\\infty$. Interpréter graphiquement. <span class=\"pt\">0,75 pt</span> </li><li> Montrer que la droite $\\Delta$ d'équation $y=x-2$ est asymptote à $\\Gamma$ et étudier leur position relative. <span class=\"pt\">0,5 pt</span></li></ol> </li><li><ol class=\"ls\"><li> Montrer que, pour tout $x>0$, $f'(x)=\\dfrac{g(x)}{x^2}$ ($g$ étant la fonction définie en 1.). <span class=\"pt\">0,5 pt</span> </li><li> En déduire le signe de $f'$ puis dresser le tableau de variation de la fonction $f$. <span class=\"pt\">0,5 pt</span> </li><li> Montrer que la courbe $\\Gamma$ coupe l'axe des abscisses en un seul point $A$ d'abscisse $\\beta$. Vérifier que $1{,}47<\\beta<1{,}48$. <span class=\"pt\">0,5 pt</span></li></ol> </li><li><ol class=\"ls\"><li> Déterminer une équation de la tangente $T$ à $\\Gamma$ au point d'abscisse $\\ee$. <span class=\"pt\">0,5 pt</span> </li><li> Construire la courbe $\\Gamma$, l'asymptote $\\Delta$ ainsi que la tangente $T$ dans le même repère $\\Oij$. <span class=\"pt\">0,5 pt</span> </li><li> Discuter graphiquement, suivant les valeurs du paramètre réel $m$, le nombre de solutions de l'équation $(m+2)x=2\\ln x$. <span class=\"pt\">0,5 pt</span></li></ol> </li><li><ol class=\"ls\"><li> Montrer que $f$ réalise une bijection de $I$ sur un intervalle $J$ à déterminer. <span class=\"pt\">0,5 pt</span> </li><li> Vérifier que $f^{-1}(-1)=1$ et calculer $\\left(f^{-1}\\right)'(-1)$, où $f^{-1}$ est la réciproque de $f$. <span class=\"pt\">0,5 pt</span> </li><li> Construire la courbe $(\\Gamma')$ de $f^{-1}$ dans le même repère $\\Oij$. <span class=\"pt\">0,25 pt</span></li></ol></li></ol>"
}
]
},
{
"y": 2020,
"e": [
{
"n": 1,
"p": "3 points",
"c": [
2,
5
],
"h": "On considère les deux suites $(u_n)$ et $(v_n)$ définies, pour tout entier naturel non nul $n$, par $u_n=\\dfrac n{2n^2+n}$ et $v_n=\\left(\\dfrac13\\right)^n$. Pour tout entier naturel $n\\geq1$, on pose $x_n=\\dfrac1{u_n}$ et $y_n=\\ln(v_n)$.<br> Pour chacune des six questions suivantes, une seule des réponses proposées est correcte. <div class=\"Q\"><p><b class=\"n\">1.</b>La valeur de $x_5$ est</p><ul class=\"abc\"><li><b>A</b><span>$6$</span></li><li><b>B</b><span>$11$</span></li><li><b>C</b><span>$16$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">2.</b>La limite de la suite $(u_n)$ est</p><ul class=\"abc\"><li><b>A</b><span>$0$</span></li><li><b>B</b><span>$\\frac12$</span></li><li><b>C</b><span>$1$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">3.</b>La suite $(v_n)$ est une suite</p><ul class=\"abc\"><li><b>A</b><span>croissante</span></li><li><b>B</b><span>décroissante</span></li><li><b>C</b><span>non monotone</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">4.</b>La suite $(x_n)$ est une suite</p><ul class=\"abc\"><li><b>A</b><span>arithmétique</span></li><li><b>B</b><span>géométrique</span></li><li><b>C</b><span>convergente</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">5.</b>Le terme général de la suite $(y_n)$ est</p><ul class=\"abc\"><li><b>A</b><span>$y_n=\\frac13\\ln n$</span></li><li><b>B</b><span>$y_n=-n\\ln3$</span></li><li><b>C</b><span>$y_n=n\\ln3$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">6.</b>La somme $v_1+v_2+\\cdots+v_n$ est égale à</p><ul class=\"abc\"><li><b>A</b><span>$\\frac12\\left(1-\\left(\\frac13\\right)^{n+1}\\right)$</span></li><li><b>B</b><span>$\\frac12\\left(1-\\left(\\frac13\\right)^n\\right)$</span></li><li><b>C</b><span>$\\frac12\\left(1-\\left(\\frac13\\right)^{-1}\\right)$</span></li></ul></div> <p>Aucune justification n'est demandée.</p>"
},
{
"n": 2,
"p": "6 points",
"c": [
1
],
"h": "<ol class=\"lq\"><li> Pour tout nombre complexe $z$, on pose $P(z)=z^3-(7+7\\ii)z^2+(-2+30\\ii)z+32-16\\ii$.<ol class=\"ls\"><li> Calculer $P(2\\ii)$. </li><li> Déterminer les nombres complexes $a$ et $b$ tels que, pour tout $z$, on a : $P(z)=(z-2\\ii)(z^2+az+b)$. </li><li> Résoudre, dans l'ensemble des nombres complexes, l'équation $P(z)=0$.</li></ol> </li><li> Dans le plan complexe muni d'un repère orthonormé direct $\\Ouv$, on considère les points $A$, $B$ et $C$ d'affixes respectives $z_A=3+\\ii$, $z_B=2\\ii$, $z_C=4+4\\ii$.<ol class=\"ls\"><li> Placer les points $A$, $B$ et $C$ dans le repère $\\Ouv$. </li><li> Déterminer la nature du triangle $ABC$. </li><li> Déterminer l'affixe $z_D$ du point $D$ tel que $ABDC$ soit un parallélogramme. Placer $D$.</li></ol> </li><li> Pour tout nombre complexe $z\\neq3+\\ii$, on pose $f(z)=\\dfrac{z-2\\ii}{z-4-4\\ii}$.<ol class=\"ls\"><li> Vérifier que $f(z_A)=-\\ii$ et interpréter graphiquement. </li><li> Déterminer et construire l'ensemble $\\Gamma_1$ des points $M$ du plan d'affixe $z$ tels que $\\abs{f(z)}=1$. </li><li> Déterminer et construire l'ensemble $\\Gamma_2$ des points $M$ du plan d'affixe $z$ tels que $\\abs{f(z)-1}=\\sqrt2$.</li></ol> </li><li> On pose $z_0=f(6)$ et, pour tout entier naturel $n$, on note $z_n=z_0^n$.<ol class=\"ls\"><li> Écrire $z_0$ sous forme algébrique, puis vérifier que $z_n=\\left(\\sqrt2\\right)^n\\ee^{\\ii\\frac{n\\pi}4}$. </li><li> Déterminer la plus petite valeur de l'entier naturel $n$ telle que $\\abs{z_n}\\geq2020$. </li><li> Vérifier que le point d'affixe $z_{2020}$ appartient à l'axe des abscisses.</li></ol></li></ol> <p class=\"avis\"><b>À noter :</b> question 3., lire « $z\\neq4+4\\ii$ » et, en 3.a), $f(z_A)=\\ii$.</p>"
},
{
"n": 3,
"p": "4 points",
"c": [
3,
6
],
"h": "Soit $f$ la fonction définie sur $\\RR$ par $f(x)=x-2+\\ee^{-x}$ et soit $(C)$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Justifier que $\\limx{+\\infty}f(x)=+\\infty$ et $\\limx{+\\infty}\\left(f(x)-(x-2)\\right)=0$. </li><li> En déduire que la droite $(\\Delta)$ d'équation $y=x-2$ est asymptote à la courbe $(C)$, puis étudier leur position relative.</li></ol> </li><li><ol class=\"ls\"><li> Montrer que $f(x)=\\dfrac{x\\ee^x-2\\ee^x+1}{\\ee^x}$ et $\\dfrac{f(x)}x=1-\\dfrac2x+\\dfrac1{x\\ee^x}$. </li><li> En déduire que $\\limx{-\\infty}f(x)=+\\infty$ et $\\limx{-\\infty}\\dfrac{f(x)}x=-\\infty$. Interpréter graphiquement.</li></ol> </li><li> Justifier que $f'(x)=1-\\ee^{-x}$ et dresser le tableau de variation de $f$. </li><li><ol class=\"ls\"><li> Montrer que l'équation $f(x)=0$ admet deux solutions $\\alpha$ et $\\beta$ avec $\\beta<\\alpha$, puis vérifier que $1{,}8<\\alpha<1{,}9$. </li><li> Justifier que $f'(\\alpha)=\\alpha-1$.</li></ol> </li><li> Construire la courbe $(C)$ et son asymptote $(\\Delta)$ dans le repère $\\Oij$.</li></ol>"
},
{
"n": 4,
"p": "7 points",
"c": [
3,
4,
5
],
"h": "Soit $f$ la fonction définie sur $[0\\pv+\\infty[$ par $f(x)=x-x\\ln x$ pour $x>0$ et $f(0)=0$, et soit $(\\Gamma)$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Calculer $\\limx{0^+}f(x)$ et en déduire que $f$ est continue en $0^+$. </li><li> Calculer $\\limx{0^+}\\dfrac{f(x)-f(0)}{x-0}$ et interpréter graphiquement. </li><li> Montrer que $\\limx{+\\infty}f(x)=-\\infty$ et $\\limx{+\\infty}\\dfrac{f(x)}x=-\\infty$, puis interpréter graphiquement.</li></ol> </li><li> Calculer $f'(x)$ et dresser le tableau de variation de $f$. </li><li><ol class=\"ls\"><li> Déterminer les points d'intersection de la courbe $(\\Gamma)$ avec l'axe des abscisses. </li><li> Donner une équation de la tangente $(T)$ à $(\\Gamma)$ au point d'abscisse $\\ee$.</li></ol> </li><li> Soit $g$ la restriction de $f$ sur l'intervalle $I=[1\\pv+\\infty[$.<ol class=\"ls\"><li> Montrer que $g$ est une bijection de $I$ sur un intervalle $J$ que l'on déterminera. </li><li> Montrer que $(g^{-1})'(0)=-1$, où $g^{-1}$ est la réciproque de $g$. </li><li> Construire $(\\Gamma)$, $(\\Gamma')$ et $(\\Gamma'')$ dans le repère $\\Oij$, $(\\Gamma'')$ étant la courbe représentative de $g^{-1}$. </li><li> Discuter graphiquement, suivant les valeurs du paramètre réel $m$, le nombre de solutions de l'équation $2x-x\\ln x=m$.</li></ol> </li><li><ol class=\"ls\"><li> Utiliser une intégration par parties pour calculer l'intégrale $A=\\displaystyle\\int_1^{\\ee}x\\ln x\\dd$. </li><li> En déduire l'aire du domaine plan délimité par la courbe $(\\Gamma)$, l'axe des abscisses et les droites d'équations $x=1$ et $x=\\ee$.</li></ol></li></ol>"
}
]
},
{
"y": 2019,
"e": [
{
"n": 1,
"p": "",
"c": [
2,
5
],
"h": "Soit $(u_n)$ la suite définie par $u_n=3^n+n-1$ ; on pose $v_n=u_{n+1}-u_n$ et $w_n=\\ln\\left(\\dfrac{-1+v_n}2\\right)$.<br> Parmi les réponses proposées pour chaque question ci-après, une seule est correcte. <div class=\"Q\"><p><b class=\"n\">1.</b>La suite $(u_n)$ est</p><ul class=\"abc\"><li><b>A</b><span>arithmétique</span></li><li><b>B</b><span>géométrique</span></li><li><b>C</b><span>ni arithmétique, ni géométrique</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">2.</b>La suite $(u_n)$ est</p><ul class=\"abc\"><li><b>A</b><span>convergente</span></li><li><b>B</b><span>divergente</span></li><li><b>C</b><span>bornée</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">3.</b>Si $S_n=u_0+\\cdots+u_n$, alors $S_n=$</p><ul class=\"abc\"><li><b>A</b><span>$\\frac{3^{n+1}-1}2+\\frac{(n+1)(n-2)}2$</span></li><li><b>B</b><span>$\\frac{1-3^{n+1}}{-2}+\\frac{(n+1)(n-1)}2$</span></li><li><b>C</b><span>$\\frac{1-3^{n+1}}2+\\frac{(n+1)(n-2)}2$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">4.</b>Le terme général de $(v_n)$ est</p><ul class=\"abc\"><li><b>A</b><span>$v_n=2\\times3^n+1$</span></li><li><b>B</b><span>$v_n=2\\times3^n+2n+1$</span></li><li><b>C</b><span>$v_n=3^n+1$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">5.</b>Le plus petit entier naturel $n$ tel que $v_n\\geq2019$ est</p><ul class=\"abc\"><li><b>A</b><span>$n=6$</span></li><li><b>B</b><span>$n=7$</span></li><li><b>C</b><span>$n=8$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">6.</b>Si $T_n=w_0+\\cdots+w_n$, alors $T_n=$</p><ul class=\"abc\"><li><b>A</b><span>$\\frac{(n+1)^2}2\\ln3$</span></li><li><b>B</b><span>$\\ln\\left(\\frac{3^{n+1}-1}2\\right)$</span></li><li><b>C</b><span>$\\frac{n^2+n}2\\ln3$</span></li></ul></div> <p>Aucune justification n'est demandée.</p>"
},
{
"n": 2,
"p": "5 points",
"c": [
1
],
"h": "<ol class=\"lq\"><li><ol class=\"ls\"><li> Déterminer les racines carrées du nombre complexe $-3+4\\ii$. </li><li> En déduire les solutions, dans $\\CC$, de l'équation $z^2+(3-6\\ii)z-6-10\\ii=0$.</li></ol> </li><li> Dans le plan complexe muni d'un repère orthonormé $\\Ouv$, on considère les points $A$, $B$ et $C$ d'affixes respectives $z_A=-2+2\\ii$, $z_B=\\ii$ et $z_C=-1+4\\ii$.<ol class=\"ls\"><li> Placer les points $A$, $B$ et $C$. </li><li> Déterminer la nature du triangle $ABC$. </li><li> Déterminer l'affixe du point $D$ tel que $ABDC$ soit un parallélogramme.</li></ol> </li><li> Pour tout nombre complexe $z\\neq\\ii$, on pose $f(z)=\\dfrac{z+1-4\\ii}{z-\\ii}$.<ol class=\"ls\"><li> Déterminer et construire l'ensemble $\\Gamma_1$ des points $M$ d'affixe $z$ tels que $\\abs{f(z)}=1$. </li><li> Déterminer et construire l'ensemble $\\Gamma_2$ des points $M$ d'affixe $z$ tels que $f(z)$ soit imaginaire pur. </li><li> Déterminer et construire l'ensemble $\\Gamma_3$ des points $M$ du plan d'affixe $z$ tels que $\\abs{f(z)-1}=\\sqrt2$.</li></ol> </li><li> On pose, pour tout entier $n\\geq1$, $z_n=(z_A)^n$.<ol class=\"ls\"><li> Écrire $z_n$ sous forme trigonométrique. </li><li> Déterminer la longueur du segment $[OM_{2019}]$, où $M_{2019}$ est le point d'affixe $z_{2019}$.</li></ol></li></ol>"
},
{
"n": 3,
"p": "6 points",
"c": [
3,
6,
7
],
"h": "<h4>Partie A</h4> <ol class=\"lq\"><li> Déterminer la solution générale de l'équation différentielle $(E) : y''-4y'+4y=0$. </li><li> Soit $h$ la solution de $(E)$ qui vérifie $h(0)=-1$ et $h'(0)=-1$. Montrer que $h(x)=(x-1)\\ee^{2x}$.</li></ol> <h4>Partie B</h4>On considère la fonction $f$ définie sur $\\RR$ par $f(x)=h(x)+2x-2=(x-1)\\left(2+\\ee^{2x}\\right)$ et soit $(C)$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Montrer que $\\limx{-\\infty}f(x)=-\\infty$ ; $\\limx{+\\infty}f(x)=+\\infty$ et $\\limx{+\\infty}\\dfrac{f(x)}x=+\\infty$. Interpréter graphiquement. </li><li> Montrer que la droite $D$ d'équation $y=2x-2$ est asymptote à $(C)$ et étudier leurs positions relatives.</li></ol> </li><li><ol class=\"ls\"><li> Montrer que $f'(x)=2+(2x-1)\\ee^{2x}$ et en déduire l'expression de $f''(x)$ ($f'$ et $f''$ étant respectivement la dérivée première et la dérivée seconde de $f$). </li><li> Montrer que le point $A(0\\pv-3)$ est un point d'inflexion pour la courbe $(C)$. </li><li> Étudier les variations de $f'$ et en déduire qu'elle est strictement positive sur $\\RR$. </li><li> Dresser le tableau de variation de $f$.</li></ol> </li><li><ol class=\"ls\"><li> Déterminer le point $B$ de $(C)$ où la tangente $T$ est parallèle à la droite $D$. Écrire une équation de $T$. </li><li> Tracer $D$, $T$ et $(C)$ dans le repère $\\Oij$. </li><li> Discuter graphiquement, suivant les valeurs du paramètre réel $m$, le nombre de solutions de l'équation $x-1=m\\ee^{-2x}$.</li></ol></li></ol>"
},
{
"n": 4,
"p": "",
"c": [
3,
4,
5
],
"h": "Soit $f$ la fonction définie sur $]0\\pv+\\infty[$ par $f(x)=(x-1)(1-\\ln x)$ et $\\Gamma$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li> On considère la fonction $g$ définie sur l'intervalle $]0\\pv+\\infty[$ par $g(x)=\\dfrac1x-\\ln x$.<ol class=\"ls\"><li> Calculer $\\limx{0^+}g(x)$ et $\\limx{+\\infty}g(x)$. </li><li> Calculer la dérivée $g'(x)$ puis dresser le tableau de variation de $g$. </li><li> Montrer que l'équation $g(x)=0$ admet sur $]0\\pv+\\infty[$ une unique solution $\\alpha$ telle que $1{,}7<\\alpha<1{,}8$. </li><li> En déduire le signe de $g(x)$ sur $]0\\pv+\\infty[$.</li></ol> </li><li><ol class=\"ls\"><li> Calculer $\\limx{0^+}f(x)$, $\\limx{+\\infty}f(x)$, $\\limx{+\\infty}\\dfrac{f(x)}x$ et interpréter graphiquement. </li><li> Montrer que pour tout $x>0$, $f'(x)=g(x)$, où $f'$ est la dérivée de $f$. </li><li> Dresser le tableau de variation de $f$.</li></ol> </li><li><ol class=\"ls\"><li> Montrer que $f(\\alpha)=\\dfrac{(\\alpha-1)^2}\\alpha$, où $\\alpha$ est le réel trouvé dans la question 1.c). </li><li> Déterminer les points d'intersection de la courbe $\\Gamma$ avec l'axe $(Ox)$.</li></ol> </li><li> Soit $h$ la restriction de $f$ sur l'intervalle $I=[\\alpha\\pv+\\infty[$.<ol class=\"ls\"><li> Montrer que $h$ réalise une bijection de l'intervalle $I$ sur l'intervalle $J=\\left]-\\infty\\pv f(\\alpha)\\right]$. </li><li> Calculer $\\left(h^{-1}\\right)'(0)$. </li><li> Construire $\\Gamma$ et $\\Gamma'$ dans le repère $\\Oij$, où $\\Gamma'$ est la courbe de $h^{-1}$.</li></ol> </li><li><ol class=\"ls\"><li> À l'aide d'une intégration par parties, montrer que $\\displaystyle\\int_1^{\\ee}(x-1)\\ln x\\dd=\\dfrac{\\ee^2-3}4$. </li><li> En déduire l'aire du domaine plan délimité par la courbe $\\Gamma$, l'axe des abscisses et les droites d'équations respectives $x=1$ et $x=\\ee$.</li></ol></li></ol>"
}
]
},
{
"y": 2018,
"e": [
{
"n": 1,
"p": "3 points",
"c": [
8
],
"h": "Un groupe de $100$ candidats ont passé un test d'inscription dans un centre de formation professionnelle. Le test est composé de deux épreuves obligatoires : une écrite et une orale. Les résultats ont montré que : <ul><li> $60$ candidats ont réussi l'épreuve écrite dont $45$ ont réussi aussi l'épreuve orale ;</li><li> parmi ceux qui ont échoué dans l'épreuve écrite, $25\\,\\%$ ont réussi l'épreuve orale.</li></ul> On choisit au hasard un candidat de ce groupe et on considère les évènements $A$ : « le candidat a réussi l'épreuve écrite » et $B$ : « le candidat a réussi l'épreuve orale ». Pour chacune des questions de cet exercice, une seule des trois réponses proposées est correcte. <div class=\"Q\"><p><b class=\"n\">1.</b>La probabilité $P(A)$ est</p><ul class=\"abc\"><li><b>A</b><span>$0{,}6$</span></li><li><b>B</b><span>$0{,}45$</span></li><li><b>C</b><span>$0{,}25$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">2.</b>La probabilité $P(A\\cap B)$ est</p><ul class=\"abc\"><li><b>A</b><span>$0{,}6$</span></li><li><b>B</b><span>$0{,}45$</span></li><li><b>C</b><span>$0{,}25$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">3.</b>La probabilité $P_A(B)$ est</p><ul class=\"abc\"><li><b>A</b><span>$0{,}75$</span></li><li><b>B</b><span>$0{,}45$</span></li><li><b>C</b><span>$0{,}25$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">4.</b>La probabilité $P_{\\overline A}(B)$ est</p><ul class=\"abc\"><li><b>A</b><span>$0{,}75$</span></li><li><b>B</b><span>$0{,}45$</span></li><li><b>C</b><span>$0{,}25$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">5.</b>La probabilité $P(B)$ est</p><ul class=\"abc\"><li><b>A</b><span>$0{,}75$</span></li><li><b>B</b><span>$0{,}55$</span></li><li><b>C</b><span>$0{,}1$</span></li></ul></div> La durée de l'épreuve écrite varie de $20$ à $60$ minutes. On suppose que le temps $X$, exprimé en minutes, mis par un candidat avant de remettre sa copie lors de cette épreuve, est une variable aléatoire qui suit une loi uniforme. <div class=\"Q\"><p><b class=\"n\">6.</b>La fonction de densité de $X$ est</p><ul class=\"abc\"><li><b>A</b><span>$f(x)=\\frac1{20}$</span></li><li><b>B</b><span>$f(x)=\\frac1{40}$</span></li><li><b>C</b><span>$f(x)=\\frac1{60}$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">7.</b>La probabilité qu'un candidat remette sa copie après $30$ minutes est</p><ul class=\"abc\"><li><b>A</b><span>$\\frac16$</span></li><li><b>B</b><span>$\\frac12$</span></li><li><b>C</b><span>$\\frac34$</span></li></ul></div> <p>Aucune justification n'est demandée.</p>"
},
{
"n": 2,
"p": "5 points",
"c": [
1,
2
],
"h": "Le plan complexe est muni d'un repère orthonormé $\\Ouv$. Pour tout nombre complexe $z$, on pose $P(z)=z^3-(3+2\\ii)z^2+(3+3\\ii)z-4\\ii$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Déterminer les racines carrées du nombre complexe $-8+6\\ii$. </li><li> Calculer $P(\\ii)$. </li><li> Déterminer les nombres réels $a$ et $b$ tels que, pour tout nombre complexe $z$, on ait : $P(z)=(z-\\ii)(z^2+az+b)$. </li><li> En déduire l'ensemble des solutions de l'équation $P(z)=0$.</li></ol> </li><li> Soient $A$, $B$ et $C$ les points d'affixes respectives $z_A=\\ii$, $z_B=1-\\ii$ et $z_C=2+2\\ii$.<ol class=\"ls\"><li> Placer les points $A$, $B$ et $C$. </li><li> Déterminer la nature du triangle $ABC$. </li><li> Déterminer l'affixe du point $D$ tel que $ABDC$ soit un parallélogramme. </li><li> Déterminer et construire l'ensemble $\\Gamma$ des points $M$ du plan d'affixe $z$ tels que $\\abs{\\dfrac{z-2-2\\ii}{z-\\ii+1}}=1$.</li></ol> </li><li> Pour tout entier naturel $n$, on pose $z_n=(z_C)^n$ et $v_n=\\abs{z_n}$.<ol class=\"ls\"><li> Vérifier que $z_C=2\\sqrt2\\,\\ee^{\\ii\\frac\\pi4}$, puis en déduire l'écriture trigonométrique de $z_n$. </li><li> Montrer que $(v_n)$ est une suite géométrique dont on donnera la raison et le premier terme. </li><li> Calculer la limite de $(v_n)$ et exprimer en fonction de $n$ la somme $S_n=v_0+v_1+\\cdots+v_n$.</li></ol></li></ol> <p class=\"avis\"><b>À noter :</b> question 1.c), lire « les nombres complexes $a$ et $b$ » ; question 2.d), lire $z-1+\\ii$ au dénominateur.</p>"
},
{
"n": 3,
"p": "5 points",
"c": [
3,
6
],
"h": "Soit $f$ la fonction numérique définie sur $\\RR$ par $f(x)=2x-1+2x\\ee^{-x}$ et soit $(C)$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Montrer que $\\limx{-\\infty}f(x)=-\\infty$ et $\\limx{+\\infty}f(x)=+\\infty$. </li><li> Montrer que $\\limx{-\\infty}\\dfrac{f(x)}x=+\\infty$. Interpréter graphiquement. </li><li> Montrer que la droite $D$ d'équation $y=2x-1$ est une asymptote oblique à $(C)$ et étudier la position relative entre $(C)$ et $D$.</li></ol> </li><li><ol class=\"ls\"><li> Calculer la dérivée $f'$ puis montrer que l'expression de la dérivée seconde de $f$ est : $f''(x)=(2x-4)\\ee^{-x}$. </li><li> Montrer que la courbe $(C)$ admet un point d'inflexion $A$ dont on donnera les coordonnées. </li><li> Étudier les variations de $f'$ et en déduire que $f$ est positive. </li><li> Dresser le tableau de variation de $f$.</li></ol> </li><li><ol class=\"ls\"><li> Montrer que la courbe $(C)$ coupe l'axe $(Ox)$ en un unique point d'abscisse $\\alpha$ avec $0{,}2<\\alpha<0{,}3$. </li><li> Déterminer le point $B$ de $(C)$ où la tangente $T$ est parallèle à l'asymptote $D$. Donner une équation de $T$. </li><li> Tracer $D$, $T$ et $(C)$ dans le repère $\\Oij$. </li><li> Discuter graphiquement, suivant les valeurs du paramètre réel $m$, le nombre de solutions de l'équation $f(x)=m$.</li></ol></li></ol> <p class=\"avis\"><b>À noter :</b> question 2.c), lire « en déduire que $f'$ est positive ».</p>"
},
{
"n": 4,
"p": "7 points",
"c": [
2,
3,
4,
5
],
"h": "Soit $f$ la fonction définie sur $]0\\pv+\\infty[$ par $f(x)=\\dfrac{2+x+x\\ln x}x$ et soit $(C)$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Montrer que $\\limx{0^+}f(x)=-\\infty$ et interpréter graphiquement. </li><li> Vérifier que $f(x)=\\dfrac2x+1+\\ln x$. </li><li> Calculer $\\limx{+\\infty}f(x)$ et $\\limx{+\\infty}\\dfrac{f(x)}x$. Interpréter graphiquement.</li></ol> </li><li><ol class=\"ls\"><li> Calculer $f'(x)$ et dresser le tableau de variation de $f$. </li><li> Donner une équation de la tangente $T$ à la courbe $(C)$ au point d'abscisse $x_0=1$.</li></ol> </li><li> Soit $g$ la restriction de $f$ sur l'intervalle $I=\\,]0\\pv2]$.<ol class=\"ls\"><li> Montrer que $g$ est une bijection de $I$ sur un intervalle $J$ que l'on précisera. </li><li> Dresser le tableau de variation de $g^{-1}$, où $g^{-1}$ est la fonction réciproque de $g$. </li><li> Calculer $(g^{-1})'(3)$ (on pourra utiliser 2.b)). </li><li> Construire $(C)$, $(C')$ et $T$ dans le repère $\\Oij$, où $(C')$ est la courbe de $g^{-1}$.</li></ol> </li><li> On considère la fonction $h$ définie sur $]0\\pv+\\infty[$ par $h(x)=f(x)-x$.<ol class=\"ls\"><li> Dresser le tableau de variation de $h$. </li><li> Montrer que l'équation $h(x)=0$ admet une unique solution $\\alpha$ telle que $2<\\alpha<3$. Vérifier que $f(\\alpha)=\\alpha$ et en déduire que, pour tout $x\\geq\\alpha$, $f(x)-x\\leq0$.</li></ol> </li><li> Soit $(u_n)$ la suite définie par $u_0=3$ et $u_{n+1}=f(u_n)$ pour tout $n\\in\\mathbb N$.<ol class=\"ls\"><li> Montrer par récurrence que $u_n\\geq\\alpha$ pour tout $n\\in\\mathbb N$. </li><li> Montrer que $(u_n)$ est décroissante (on pourra utiliser 4.b)). En déduire que $(u_n)$ est convergente.</li></ol> </li><li><ol class=\"ls\"><li> Utiliser une intégration par parties pour calculer l'intégrale $K=\\displaystyle\\int_1^{\\ee}\\ln x\\dd$. </li><li> En déduire l'aire du domaine délimité par la courbe $(C)$, l'axe des abscisses et les droites d'équations $x=1$ et $x=\\ee$.</li></ol></li></ol> <p class=\"avis\"><b>À noter :</b> question 1.a), lire $\\limx{0^+}f(x)=+\\infty$.</p>"
}
]
},
{
"y": 2017,
"e": [
{
"n": 1,
"p": "3 points",
"c": [
8
],
"h": "<p>Le tableau ci-contre donne les résultats d'une étude d'efficacité d'un vaccin sur un groupe de $1\\,000$ personnes. On choisit au hasard une personne de ce groupe et on note : $V$ l'événement « la personne est vaccinée » et $M$ l'événement « la personne est malade ».</p><div class=\"scroll\"><table><tr><th></th><th>Vaccinée</th><th>Non vaccinée</th><th>Total</th></tr><tr><th>Malade</th><td>$100$</td><td>$150$</td><td>$250$</td></tr><tr><th>Non malade</th><td>$600$</td><td>$150$</td><td>$750$</td></tr><tr><th>Total</th><td>$700$</td><td>$300$</td><td>$1\\,000$</td></tr></table></div>Pour chacune des six questions suivantes, une seule des réponses proposées est correcte. <div class=\"Q\"><p><b class=\"n\">1.</b>La probabilité $p(V)$ est</p><ul class=\"abc\"><li><b>A</b><span>$0{,}7$</span></li><li><b>B</b><span>$0{,}6$</span></li><li><b>C</b><span>$0{,}1$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">2.</b>La probabilité $p(M)$ est</p><ul class=\"abc\"><li><b>A</b><span>$0{,}1$</span></li><li><b>B</b><span>$0{,}15$</span></li><li><b>C</b><span>$0{,}25$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">3.</b>La probabilité $p(V\\cap M)$ est</p><ul class=\"abc\"><li><b>A</b><span>$0{,}1$</span></li><li><b>B</b><span>$0{,}155$</span></li><li><b>C</b><span>$0{,}85$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">4.</b>La probabilité $p_V(M)$ est</p><ul class=\"abc\"><li><b>A</b><span>$\\frac7{10}$</span></li><li><b>B</b><span>$\\frac14$</span></li><li><b>C</b><span>$\\frac17$</span></li></ul></div> Le choix est répété de façon indépendante durant $10$ jours successifs, à raison d'une personne du groupe par jour. Soit $X$ la variable aléatoire égale au nombre de personnes à la fois malades et vaccinées choisies. Soit $E$ l'événement « au moins une personne malade et vaccinée est choisie durant ces dix jours ». <div class=\"Q\"><p><b class=\"n\">5.</b>La probabilité $p(E)$ est</p><ul class=\"abc\"><li><b>A</b><span>$1-(0{,}9)^{10}$</span></li><li><b>B</b><span>$1-(0{,}1)^{10}$</span></li><li><b>C</b><span>$1-(0{,}85)^{10}$</span></li></ul></div><div class=\"Q\"><p><b class=\"n\">6.</b>L'espérance mathématique de $X$ est</p><ul class=\"abc\"><li><b>A</b><span>$1$</span></li><li><b>B</b><span>$2$</span></li><li><b>C</b><span>$3$</span></li></ul></div>"
},
{
"n": 2,
"p": "5 points",
"c": [
1
],
"h": "<ol class=\"lq\"><li> Pour tout nombre complexe $z$ on pose $P(z)=z^3-10z^2+36z-40$.<ol class=\"ls\"><li> Calculer $P(2)$. </li><li> Déterminer les réels $a$ et $b$ tels que, pour tout $z$, on a : $P(z)=(z-2)(z^2+az+b)$. </li><li> Résoudre, dans l'ensemble des nombres complexes, l'équation $P(z)=0$.</li></ol> </li><li> Dans le plan complexe muni du repère orthonormé direct $\\Ouv$, on considère les points $A$, $B$ et $C$ d'affixes respectives $z_A=4-2\\ii$, $z_B=2$ et $z_C=4+2\\ii$.<ol class=\"ls\"><li> Placer les points $A$, $B$ et $C$ dans le repère $\\Ouv$. </li><li> Déterminer la nature du triangle $ABC$. </li><li> Déterminer l'affixe $z_D$ du point $D$ tel que $ABCD$ soit un parallélogramme.</li></ol> </li><li> Pour tout nombre $z\\neq4+2\\ii$, on pose $f(z)=\\dfrac{z-4+2\\ii}{z-4-2\\ii}$.<ol class=\"ls\"><li> Vérifier que $f(z_D)=\\ii$ et interpréter graphiquement. </li><li> Déterminer et construire $\\Gamma_1$, l'ensemble des points $M$ du plan d'affixe $z$ tels que $\\abs{f(z)}=1$. </li><li> Déterminer et construire $\\Gamma_2$, l'ensemble des points $M$ du plan d'affixe $z$ tels que $\\abs{f(z)-1}=\\sqrt2$.</li></ol> </li><li> On pose $z_0=f(2\\ii)$. Pour tout entier naturel $n$, on note $z_n=z_0^n$.<ol class=\"ls\"><li> Écrire $z_0$ sous forme algébrique, puis vérifier que $z_0=2\\ee^{-\\ii\\frac\\pi4}$. </li><li> Déterminer la plus petite valeur de l'entier $n$ telle que $z_n\\geq2017$. </li><li> Vérifier que le point d'affixe $z_{2018}$ appartient à l'axe des imaginaires purs.</li></ol></li></ol> <p class=\"avis\"><b>À noter :</b> question 4.a), lire $z_0=\\sqrt2\\,\\ee^{-\\ii\\frac\\pi4}$ ; question 4.b), lire $\\abs{z_n}\\geq2017$.</p>"
},
{
"n": 3,
"p": "5 points",
"c": [
2,
3,
6
],
"h": "Soit $f$ la fonction définie sur $\\RR$ par $f(x)=\\ee^{-x}+2x-2$ et soit $(C)$ sa courbe représentative dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li><ol class=\"ls\"><li> Calculer $\\limx{+\\infty}f(x)$ et $\\limx{+\\infty}\\left(f(x)-(2x-2)\\right)$. Interpréter graphiquement. </li><li> Calculer $\\limx{-\\infty}f(x)$ et $\\limx{-\\infty}\\dfrac{f(x)}x$. Interpréter graphiquement.</li></ol> </li><li><ol class=\"ls\"><li> Calculer la dérivée $f'(x)$ et vérifier que $f'(-\\ln2)=0$. </li><li> Étudier le signe de $f'(x)$ puis dresser le tableau de variation de $f$.</li></ol> </li><li><ol class=\"ls\"><li> Montrer que l'équation $f(x)=0$ admet exactement deux solutions $\\alpha$ et $\\beta$. Vérifier que $-1{,}7<\\alpha<-1{,}6$ et $0{,}7<\\beta<0{,}8$. </li><li> Représenter la courbe $(C)$ de $f$ dans le repère $\\Oij$.</li></ol> </li><li> On définit les suites $(u_n)$ et $(v_n)$ pour tout entier naturel $n$ par : $u_n=\\ee^{-n}$ et $v_n=2n-2$.<ol class=\"ls\"><li> Montrer que $(u_n)$ est une suite géométrique et qu'elle est décroissante. </li><li> Montrer que $(v_n)$ est une suite arithmétique et qu'elle est croissante. </li><li> Ces deux suites sont-elles adjacentes ? Justifier.</li></ol> </li><li> Pour tout entier naturel $n$, on pose $S_n=f(0)+f(1)+f(2)+\\cdots+f(n)$.<ol class=\"ls\"><li> Exprimer $S_n$ en fonction de $n$. </li><li> Calculer $\\limn S_n$ et $\\limn\\dfrac{S_n}{n^2}$.</li></ol></li></ol>"
},
{
"n": 4,
"p": "7 points",
"c": [
3,
4,
5
],
"h": "Soit $f$ la fonction numérique définie sur $]0\\pv+\\infty[$ par $f(x)=(2-2x)(\\ln x-2)$ et $\\Gamma$ sa courbe dans un repère orthonormé $\\Oij$. <ol class=\"lq\"><li> On considère la fonction $g$ définie sur $]0\\pv+\\infty[$ par $g(x)=\\dfrac1x+1-\\ln x$.<ol class=\"ls\"><li> Calculer $\\limx{0^+}g(x)$ et $\\limx{+\\infty}g(x)$. </li><li> Calculer la dérivée $g'(x)$ puis dresser le tableau de variation de $g$. </li><li> Montrer que $g$ réalise une bijection de $]0\\pv+\\infty[$ sur un intervalle $J$ que l'on déterminera. </li><li> Montrer que l'équation $g(x)=0$ admet sur $]0\\pv+\\infty[$ une unique solution $\\alpha$ telle que $3{,}5<\\alpha<3{,}6$. En déduire le signe de $g(x)$ sur $]0\\pv+\\infty[$.</li></ol> </li><li><ol class=\"ls\"><li> Calculer $\\limx{0^+}f(x)$, $\\limx{+\\infty}f(x)$ et $\\limx{+\\infty}\\dfrac{f(x)}x$ et interpréter graphiquement. </li><li> Calculer la dérivée $f'(x)$ et montrer que pour tout $x>0$, $f'(x)=2g(x)$. </li><li> Dresser le tableau de variation de $f$.</li></ol> </li><li><ol class=\"ls\"><li> Montrer que $f(\\alpha)=\\dfrac{2(1-\\alpha)^2}\\alpha$, où $\\alpha$ est le réel trouvé dans la question 1.d). </li><li> Donner une équation de la tangente $T$ à la courbe $\\Gamma$ au point $A$ d'abscisse $x_0=1$. </li><li> Montrer que $\\Gamma$ coupe l'axe $(Ox)$ en un deuxième point $B$, autre que $A$, d'abscisse $x_B$ telle que $7{,}38<x_B<7{,}39$.</li></ol> </li><li><ol class=\"ls\"><li> Construire $\\Gamma$ et $T$ dans le repère $\\Oij$ (on prendra $\\alpha=3{,}6$ et $f(\\alpha)=3{,}8$). </li><li> Discuter graphiquement, suivant les valeurs du paramètre réel $m$, le nombre de solutions de l'équation $(2-2x)\\ln x=m$.</li></ol> </li><li><ol class=\"ls\"><li> À l'aide d'une intégration par parties, montrer que $\\displaystyle\\int_1^2(2-2x)\\ln x\\dd=-\\dfrac12$. </li><li> En déduire l'aire du domaine plan délimité par la courbe $\\Gamma$, l'axe des abscisses et les droites d'équations respectives $x=1$ et $x=2$.</li></ol></li></ol>"
}
]
}
];
