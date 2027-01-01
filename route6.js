// Le chemin du Bac, 6C et 6D : quatre étapes par chapitre (s:1 = réservé à 6C)
(()=>{
const {$,$$,tx}=GH,r=String.raw,s=$('#v-route6');
const TH={po:['Racines et factorisation','6cdn1'],pd:['Division euclidienne','6cdn1'],pf:['Fractions rationnelles','6cdn1'],mo:['Opérations sur les matrices','6cdn3'],mi:['Déterminant et inverse','6cdn3'],mp:['Puissances et systèmes','6cdn3'],sa:['Suites arithmétiques','suites6'],sg:['Suites géométriques et auxiliaires','suites6'],sv:['Variations et récurrence','suites6'],sl:['Limite d\'une suite','suites6'],bc:['Coordonnées du barycentre','6cdn9'],ba:['Associativité et alignement','6cdn9'],be:['Ensembles de points','6cdn9'],ps:['Calcul du produit scalaire','6cdn10'],pm:['Relations métriques','6cdn10'],pc:['Droites et cercles','6cdn10'],pl:['Lignes de niveau','6cdn10']};
const q=(t,a,v,e)=>({q:t,a,r:v,e}),l=(p,h,t,sol,c6)=>({p,h,t,s:sol,c6});
const CH=[
{k:'poly',fr:'Polynômes et fractions rationnelles',id:'6cdn1',
w:[q(r`Le degré de $P(x)=(x^2+1)(2x^3-x)$ est`,['$5$','$6$','$3$'],0,r`Les degrés s'ajoutent : $2+3=5$.`),
q(r`Le reste de la division de $x^3-2x+5$ par $x-1$ est`,['$5$','$4$','$0$'],1,r`Le reste est $P(1)=1-2+5=4$.`),
q(r`Si $P(-3)=0$, alors $P(x)$ se factorise par`,['$x-3$','$3x$','$x+3$'],2,r`$-3$ est une racine, donc $P(x)=(x-(-3))\,Q(x)=(x+3)\,Q(x)$.`),
q(r`$x^3-8$ est égal à`,['$(x-2)(x^2+4)$','$(x-2)(x^2+2x+4)$','$(x-2)(x^2-2x+4)$'],1,r`$a^3-b^3=(a-b)(a^2+ab+b^2)$ avec $b=2$.`),
q(r`Les pôles de $F(x)=\dfrac{x-1}{x^2-9}$ sont`,['$1$','$9$','$-3$ et $3$'],2,r`$x^2-9=(x-3)(x+3)$ s'annule en $3$ et en $-3$, et le numérateur n'y est pas nul.`)],
a:{i:r`Soit $P(x)=x^3-4x^2+x+6$.`,q:[l(0,'po',r`Calculer $P(2)$.`,r`$P(2)=8-16+2+6=0$ : $2$ est une racine de $P$.`),
l(0,'po',r`Écrire $P(x)=(x-2)(ax^2+bx+c)$.`,r`Horner avec $2$ : coefficients $1$ ; $-4+2=-2$ ; $1-4=-3$ ; $6-6=0$.<br>$P(x)=(x-2)(x^2-2x-3)$.`),
l(0,'po',r`Résoudre $P(x)=0$.`,r`$x^2-2x-3=(x-3)(x+1)$, donc $S=\{-1\pv2\pv3\}$.`)]},
f:[{i:r`Soit $P(x)=2x^3+3x^2-11x-6$.`,q:[l(1,'po',r`Montrer que $2$ est une racine de $P$.`,r`$P(2)=16+12-22-6=0$.`),
l(3,'po',r`Trouver $a$, $b$ et $c$ tels que $P(x)=(x-2)(ax^2+bx+c)$.`,r`Horner avec $2$ : $2$ ; $3+4=7$ ; $-11+14=3$ ; $-6+6=0$.<br>$a=2$, $b=7$, $c=3$.`),
l(2,'po',r`Factoriser complètement $P(x)$.`,r`$2x^2+7x+3$ : $\Delta=49-24=25$, racines $-3$ et $-\dfrac12$.<br>$P(x)=(x-2)(x+3)(2x+1)$.`),
l(2,'po',r`Résoudre l'inéquation $P(x)<0$.`,r`Racines rangées : $-3$, $-\dfrac12$, $2$. Le signe change à chaque racine et $P(x)>0$ pour $x>2$.<br>$S=\left]-\infty\pv-3\right[\cup\left]-\dfrac12\pv2\right[$.`)]},
{i:r`Soient $A(x)=x^3+2x^2-5x+1$ et $B(x)=x^2+3x-1$.`,q:[l(4,'pd',r`Effectuer la division euclidienne de $A$ par $B$.`,r`$A-xB=-x^2-4x+1$, puis $-x^2-4x+1+B=-x$.<br>$A(x)=B(x)\,(x-1)-x$ : quotient $x-1$, reste $-x$.`),
l(1,'pd',r`$B$ divise-t-il $A$ ?`,r`Non : le reste $-x$ n'est pas nul.`)]},
{i:r`Soit $F(x)=\dfrac{5x-4}{x^2-x-2}$.`,q:[l(2,'pf',r`Pour quelles valeurs de $x$ la fraction $F(x)$ est-elle définie ?`,r`$x^2-x-2=(x+1)(x-2)$ : $F$ est définie sur $\RR\setminus\{-1\pv2\}$.`),
l(4,'pf',r`Trouver $a$ et $b$ tels que $F(x)=\dfrac a{x+1}+\dfrac b{x-2}$.`,r`$5x-4=a(x-2)+b(x+1)$.<br>$x=-1$ : $-9=-3a$, donc $a=3$. $x=2$ : $6=3b$, donc $b=2$.`),
l(1,'pf',r`Résoudre $F(x)=0$.`,r`$5x-4=0$, donc $x=\dfrac45$.`),
l(3,'po',r`Trouver le réel $m$ tel que $x^3+mx+2$ soit divisible par $(x-1)^2$.`,r`$1$ doit être racine : $1+m+2=0$, donc $m=-3$.<br>Vérification : $x^3-3x+2=(x-1)(x^2+x-2)=(x-1)^2(x+2)$.`,1)]}],
b:{n:'Une somme qui se simplifie',i:r`Pour tout entier $k\geq1$, on pose $u_k=\dfrac2{k(k+1)(k+2)}$, et pour tout $n\geq1$, $S_n=u_1+u_2+\dots+u_n$.`,q:[l(5,'pf',r`Trouver les réels $a$, $b$ et $c$ tels que $u_k=\dfrac ak+\dfrac b{k+1}+\dfrac c{k+2}$.`,r`$2=a(k+1)(k+2)+bk(k+2)+ck(k+1)$.<br>$k=0$ : $a=1$. $k=-1$ : $-b=2$, donc $b=-2$. $k=-2$ : $2c=2$, donc $c=1$.`),
l(4,'pf',r`Vérifier que $u_k=\dfrac1{k(k+1)}-\dfrac1{(k+1)(k+2)}$.`,r`$\dfrac{(k+2)-k}{k(k+1)(k+2)}=\dfrac2{k(k+1)(k+2)}=u_k$.`),
l(7,'pf',r`En déduire que $S_n=\dfrac12-\dfrac1{(n+1)(n+2)}$.`,r`Les termes intermédiaires se simplifient deux à deux. Il reste le premier et le dernier :<br>$S_n=\dfrac1{1\times2}-\dfrac1{(n+1)(n+2)}$.`),
l(4,'sl',r`Calculer $\limn S_n$.`,r`$(n+1)(n+2)$ tend vers $+\infty$, donc $\limn S_n=\dfrac12$.`),
l(4,'sl',r`Trouver le plus petit entier $n$ tel que $S_n\geq0{,}49$.`,r`Il faut $\dfrac1{(n+1)(n+2)}\leq0{,}01$, soit $(n+1)(n+2)\geq100$.<br>$9\times10=90$ et $10\times11=110$ : $n=9$.`,1)]}},
{k:'matr',fr:'Matrices',id:'6cdn3',
w:[q(r`$A$ est de format $2\times3$ et $B$ de format $3\times4$. Le format de $A\times B$ est`,[r`$3\times3$`,r`$2\times4$`,r`$4\times2$`],1,r`$(2\times\mathbf3)\times(\mathbf3\times4)$ donne $2\times4$.`),
q(r`$\det\mat{3&2\\4&5}$ est égal à`,['$23$','$-7$','$7$'],2,r`$3\times5-2\times4=7$.`),
q(r`Une matrice carrée $A$ est inversible si et seulement si`,[r`$\det A\neq0$`,r`$\det A>0$`,r`$A\neq0$`],0,r`C'est la condition du cours. Un déterminant négatif convient aussi.`),
q(r`$(A\times B)^t$ est égal à`,[r`$A^t\times B^t$`,r`$B^t\times A^t$`,r`$A\times B$`],1,r`La transposée change l'ordre du produit.`),
q(r`Si $A=\mat{1&2\\0&1}$, alors $A^2$ est égal à`,[r`$\mat{1&4\\0&1}$`,r`$\mat{1&2\\0&1}$`,r`$\mat{2&4\\0&2}$`],0,r`$1\times2+2\times1=4$. On ne met pas les coefficients au carré un par un.`)],
a:{i:r`Soient $A=\mat{2&1\\5&3}$ et $B=\mat{1&-1\\0&2}$.`,q:[l(0,'mo',r`Calculer $A\times B$.`,r`$A\times B=\mat{2&-2+2\\5&-5+6}=\mat{2&0\\5&1}$.`),
l(0,'mi',r`Calculer $\det A$, puis $A^{-1}$.`,r`$\det A=6-5=1$, donc $A^{-1}=\mat{3&-1\\-5&2}$.`),
l(0,'mp',r`En déduire la solution du système $\sys{2x+y=4}{5x+3y=11}$`,r`$\mat{x\\y}=A^{-1}\mat{4\\11}=\mat{12-11\\-20+22}=\mat{1\\2}$ : $S=\{(1\pv2)\}$.`)]},
f:[{i:r`Soient $A=\mat{1&2\\3&-1}$ et $B=\mat{0&1\\2&-2}$.`,q:[l(2,'mo',r`Calculer $2A-B$.`,r`$2A-B=\mat{2&4\\6&-2}-\mat{0&1\\2&-2}=\mat{2&3\\4&0}$.`),
l(4,'mo',r`Calculer $AB$ et $BA$. Que remarque-t-on ?`,r`$AB=\mat{4&-3\\-2&5}$ et $BA=\mat{3&-1\\-4&6}$ : $AB\neq BA$.`),
l(2,'mi',r`Vérifier que $\det(AB)=\det A\times\det B$.`,r`$\det A=-7$, $\det B=-2$ et $\det(AB)=20-6=14=(-7)\times(-2)$.`)]},
{i:r`Soit $M=\mat{4&3\\1&2}$ et $I=\mat{1&0\\0&1}$.`,q:[l(3,'mo',r`Calculer $M^2$.`,r`$M^2=\mat{16+3&12+6\\4+2&3+4}=\mat{19&18\\6&7}$.`),
l(3,'mp',r`Vérifier que $M^2=6M-5I$.`,r`$6M-5I=\mat{24-5&18\\6&12-5}=\mat{19&18\\6&7}=M^2$.`),
l(3,'mi',r`En déduire $M^{-1}$.`,r`$6M-M^2=5I$, soit $M\times\dfrac15(6I-M)=I$.<br>$M^{-1}=\dfrac15\mat{2&-3\\-1&4}$.`),
l(3,'mp',r`Résoudre $\sys{4x+3y=10}{x+2y=5}$ à l'aide de $M^{-1}$.`,r`$\mat{x\\y}=\dfrac15\mat{20-15\\-10+20}=\mat{1\\2}$ : $S=\{(1\pv2)\}$.`),
l(3,'mi',r`La matrice $C=\mat{1&2&0\\3&-1&2\\0&1&1}$ est-elle inversible ?`,r`Selon la première ligne : $\det C=1\times(-1-2)-2\times(3-0)=-9\neq0$ : $C$ est inversible.`,1)]}],
b:{n:'Puissances d\'une matrice et suites',i:r`Soient $I=\mat{1&0\\0&1}$, $J=\mat{1&1\\1&1}$ et $A=\mat{2&1\\1&2}$. On considère les suites définies par $u_0=1$, $v_0=0$ et, pour tout $n\in\NN$, $\sys{u_{n+1}=2u_n+v_n}{v_{n+1}=u_n+2v_n}$`,q:[l(3,'mo',r`Vérifier que $A=I+J$ et que $J^2=2J$.`,r`$I+J=\mat{2&1\\1&2}=A$ et $J^2=\mat{2&2\\2&2}=2J$.`),
l(3,'mo',r`En déduire que $A^2=I+4J$.`,r`$A^2=(I+J)^2=I+2J+J^2=I+2J+2J=I+4J$.`),
l(6,'mp',r`Montrer par récurrence que, pour tout $n\in\NN$, $A^n=I+\dfrac{3^n-1}2J$.`,r`$n=0$ : $A^0=I$, vrai.<br>Si c'est vrai pour $n$ : $A^{n+1}=\left(I+\dfrac{3^n-1}2J\right)(I+J)$<br>$=I+J+\dfrac{3^n-1}2J+(3^n-1)J$<br>$=I+\dfrac{2+3\times(3^n-1)}2J=I+\dfrac{3^{n+1}-1}2J$.`),
l(4,'mp',r`On pose $X_n=\mat{u_n\\v_n}$. Montrer que $X_{n+1}=AX_n$, puis justifier que $X_n=A^nX_0$.`,r`$AX_n=\mat{2u_n+v_n\\u_n+2v_n}=X_{n+1}$.<br>De proche en proche : $X_1=AX_0$, $X_2=AX_1=A^2X_0$, et ainsi de suite, $X_n=A^nX_0$.`),
l(4,'mp',r`Exprimer $u_n$ et $v_n$ en fonction de $n$.`,r`$X_0=\mat{1\\0}$ : $X_n$ est la première colonne de $A^n$.<br>$u_n=\dfrac{3^n+1}2$ et $v_n=\dfrac{3^n-1}2$.`),
l(3,'sl',r`Calculer $\limn\dfrac{u_n}{v_n}$.`,r`$\dfrac{u_n}{v_n}=\dfrac{3^n+1}{3^n-1}=\dfrac{1+\frac1{3^n}}{1-\frac1{3^n}}$, donc la limite est $1$.`,1)]}},
{k:'suit',fr:'Suites numériques',id:'suites6',
w:[q(r`$(U_n)$ est arithmétique, $U_0=3$ et $r=4$. Alors $U_{10}$ est égal à`,['$43$','$40$','$70$'],0,r`$U_{10}=U_0+10r=3+40=43$.`),
q(r`$(V_n)$ est géométrique, $V_0=5$ et $q=2$. Alors $V_3$ est égal à`,['$30$','$11$','$40$'],2,r`$V_3=V_0\times q^3=5\times8=40$.`),
q(r`$1+2+3+\dots+20$ est égal à`,['$200$','$210$','$420$'],1,r`$\dfrac{20\times21}2=210$.`),
q(r`$\limn\left(\dfrac23\right)^n$ est égale à`,['$0$','$1$',r`$+\infty$`],0,r`$-1<\dfrac23<1$, donc $q^n$ tend vers $0$.`),
q(r`$U_{n+1}=\dfrac12U_n+3$. Le réel $\ell$ tel que $\ell=\dfrac12\ell+3$ est`,['$3$','$6$','$2$'],1,r`$\dfrac12\ell=3$, donc $\ell=6$. C'est le réel à utiliser pour la suite auxiliaire.`)],
a:{i:r`Soit $(u_n)$ la suite définie par $u_0=2$ et, pour tout $n\in\NN$, $u_{n+1}=3u_n-2$. On pose $v_n=u_n-1$.`,q:[l(0,'sg',r`Calculer $u_1$ et $u_2$.`,r`$u_1=3\times2-2=4$ et $u_2=3\times4-2=10$.`),
l(0,'sg',r`Montrer que $(v_n)$ est géométrique.`,r`$v_{n+1}=3u_n-2-1=3(u_n-1)=3v_n$ : raison $3$, premier terme $v_0=1$.`),
l(0,'sg',r`Exprimer $v_n$, puis $u_n$, en fonction de $n$.`,r`$v_n=3^n$ et $u_n=v_n+1=3^n+1$.`)]},
f:[{i:r`$(U_n)$ est une suite arithmétique telle que $U_3=11$ et $U_8=31$.`,q:[l(3,'sa',r`Trouver la raison $r$ et le premier terme $U_0$.`,r`$U_8-U_3=5r=20$, donc $r=4$ et $U_0=11-3\times4=-1$.`),
l(2,'sa',r`Exprimer $U_n$ en fonction de $n$.`,r`$U_n=-1+4n$.`),
l(3,'sa',r`Calculer $S=U_0+U_1+\dots+U_{20}$.`,r`$U_{20}=79$ et il y a $21$ termes : $S=\dfrac{21\times(-1+79)}2=819$.`)]},
{i:r`$(u_n)$ est définie par $u_0=8$ et, pour tout $n\in\NN$, $u_{n+1}=\dfrac12u_n+2$. On pose $v_n=u_n-4$.`,q:[l(1,'sg',r`Calculer $u_1$ et $u_2$.`,r`$u_1=4+2=6$ et $u_2=3+2=5$.`),
l(3,'sg',r`Montrer que $(v_n)$ est géométrique. Donner sa raison et son premier terme.`,r`$v_{n+1}=\dfrac12u_n+2-4=\dfrac12(u_n-4)=\dfrac12v_n$ : raison $\dfrac12$ et $v_0=4$.`),
l(2,'sg',r`Exprimer $u_n$ en fonction de $n$.`,r`$v_n=4\left(\dfrac12\right)^n$, donc $u_n=4+4\left(\dfrac12\right)^n$.`),
l(2,'sv',r`Étudier le sens de variation de $(u_n)$.`,r`$u_{n+1}-u_n=4\left(\dfrac12\right)^n\left(\dfrac12-1\right)=-2\left(\dfrac12\right)^n<0$ : $(u_n)$ est décroissante.`),
l(1,'sl',r`Calculer $\limn u_n$.`,r`$\left(\dfrac12\right)^n$ tend vers $0$, donc $\limn u_n=4$.`),
l(3,'sg',r`Exprimer $T_n=u_0+u_1+\dots+u_n$ en fonction de $n$.`,r`$T_n=4(n+1)+4\times\dfrac{1-\left(\frac12\right)^{n+1}}{1-\frac12}=4(n+1)+8\left(1-\left(\dfrac12\right)^{n+1}\right)$.`),
l(3,'sv',r`Montrer par récurrence que, pour tout $n$, $4<u_n\leq8$, sans utiliser l'expression de $u_n$.`,r`$n=0$ : $u_0=8$, vrai.<br>Si $4<u_n\leq8$, alors $2<\dfrac12u_n\leq4$, donc $4<u_{n+1}\leq6\leq8$ : c'est vrai pour $n+1$.`,1)]}],
b:{off:2022,plus:l(1,'sl',r`À partir de quelle minute la quantité $u_n$ est-elle inférieure à $5{,}1$ ml ?`,r`$5+5\times0{,}8^n<5{,}1$ équivaut à $0{,}8^n<0{,}02$.<br>À la calculatrice : $0{,}8^{17}\approx0{,}0225$ et $0{,}8^{18}\approx0{,}0180$ : à partir de $n=18$.`,1)}},
{k:'bary',fr:'Calcul vectoriel et barycentre',id:'6cdn9',
w:[q(r`$G$ est le barycentre de $(A\pv1)$ et $(B\pv3)$. Alors $\vv{AG}$ est égal à`,[r`$\dfrac13\vv{AB}$`,r`$\dfrac34\vv{AB}$`,r`$\dfrac14\vv{AB}$`],1,r`$\vv{AG}=\dfrac\beta{\alpha+\beta}\vv{AB}=\dfrac34\vv{AB}$.`),
q(r`Le barycentre de $(A\pv2)$ et $(B\pv-2)$`,[r`est le milieu de $[AB]$`,r`est $A$`,`n'existe pas`],2,r`La somme des coefficients est nulle.`),
q(r`$A(1\pv2)$ et $B(4\pv5)$. Le barycentre de $(A\pv2)$ et $(B\pv1)$ est`,[r`$G(2\pv3)$`,r`$G(3\pv4)$`,r`$G(6\pv9)$`],0,r`$x_G=\dfrac{2+4}3=2$ et $y_G=\dfrac{4+5}3=3$.`),
q(r`L'isobarycentre de trois points $A$, $B$ et $C$ non alignés est`,[`l'orthocentre`,`le centre de gravité`,`le centre du cercle circonscrit`],1,r`$\vv{GA}+\vv{GB}+\vv{GC}=\vv0$ caractérise le centre de gravité du triangle.`),
q(r`$G$ est le barycentre de $(A\pv1)$ et $(B\pv2)$. Alors $\vv{MA}+2\vv{MB}$ est égal à`,[r`$\vv{MG}$`,r`$2\vv{MG}$`,r`$3\vv{MG}$`],2,r`On met la somme des coefficients : $1+2=3$.`)],
a:{i:r`Dans un repère, $A(-1\pv2)$, $B(5\pv2)$ et $C(2\pv-4)$. $G$ est le barycentre de $(A\pv1)$ et $(B\pv2)$ ; $K$ est celui de $(A\pv1)$, $(B\pv2)$ et $(C\pv3)$.`,q:[l(0,'bc',r`Calculer les coordonnées de $G$.`,r`$x_G=\dfrac{-1+10}3=3$ et $y_G=\dfrac{2+4}3=2$ : $G(3\pv2)$.`),
l(0,'bc',r`Calculer les coordonnées de $K$.`,r`$x_K=\dfrac{-1+10+6}6=\dfrac52$ et $y_K=\dfrac{2+4-12}6=-1$ : $K\left(\dfrac52\pv-1\right)$.`),
l(0,'ba',r`Montrer, sans calcul, que $K$ est le milieu de $[GC]$.`,r`On remplace $(A\pv1)$ et $(B\pv2)$ par $(G\pv3)$ : $K$ est le barycentre de $(G\pv3)$ et $(C\pv3)$. Les coefficients sont égaux : $K$ est le milieu de $[GC]$.`)]},
f:[{i:r`$[AB]$ est un segment tel que $AB=6$ cm et $G$ est le barycentre de $(A\pv2)$ et $(B\pv1)$.`,q:[l(3,'bc',r`Exprimer $\vv{AG}$ en fonction de $\vv{AB}$, puis placer $G$.`,r`$\vv{AG}=\dfrac13\vv{AB}$ : $G$ est sur $[AB]$ à $2$ cm de $A$.`),
l(2,'be',r`Réduire $2\vv{MA}+\vv{MB}$.`,r`$2\vv{MA}+\vv{MB}=3\vv{MG}$.`),
l(3,'be',r`Trouver l'ensemble des points $M$ tels que $\norme{2\vv{MA}+\vv{MB}}=9$.`,r`$3MG=9$, donc $MG=3$ : cercle de centre $G$ et de rayon $3$ cm.`)]},
{i:r`Dans un repère, $A(1\pv1)$, $B(4\pv1)$ et $C(1\pv7)$. $I$ est le barycentre de $(A\pv2)$ et $(B\pv1)$, $J$ celui de $(B\pv1)$ et $(C\pv3)$, $G$ celui de $(A\pv2)$, $(B\pv1)$ et $(C\pv3)$.`,q:[l(2,'bc',r`Calculer les coordonnées de $I$.`,r`$x_I=\dfrac{2+4}3=2$ et $y_I=\dfrac{2+1}3=1$ : $I(2\pv1)$.`),
l(3,'bc',r`Calculer les coordonnées de $G$.`,r`$x_G=\dfrac{2+4+3}6=\dfrac32$ et $y_G=\dfrac{2+1+21}6=4$ : $G\left(\dfrac32\pv4\right)$.`),
l(3,'ba',r`Montrer que $G$ est le milieu de $[IC]$.`,r`Par associativité, $G$ est le barycentre de $(I\pv3)$ et $(C\pv3)$ : coefficients égaux, donc $G$ est le milieu de $[IC]$.`),
l(4,'ba',r`Montrer que $A$, $G$ et $J$ sont alignés et exprimer $\vv{AG}$ en fonction de $\vv{AJ}$.`,r`Par associativité, $G$ est le barycentre de $(A\pv2)$ et $(J\pv4)$ : $G\in(AJ)$ et $\vv{AG}=\dfrac46\vv{AJ}=\dfrac23\vv{AJ}$.`),
l(3,'be',r`Trouver l'ensemble des points $M$ tels que $\norme{2\vv{MA}+\vv{MB}+3\vv{MC}}=6MA$.`,r`$6MG=6MA$, donc $MG=MA$ : médiatrice du segment $[AG]$.`,1)]}],
b:{n:'Barycentre et ensembles de points',i:r`Dans un repère orthonormé, $A(0\pv4)$, $B(-2\pv0)$ et $C(4\pv0)$. $I$ est le milieu de $[BC]$ et $G$ le barycentre de $(A\pv2)$, $(B\pv1)$ et $(C\pv1)$.`,q:[l(4,'bc',r`Calculer les coordonnées de $G$.`,r`$x_G=\dfrac{0-2+4}4=\dfrac12$ et $y_G=\dfrac84=2$ : $G\left(\dfrac12\pv2\right)$.`),
l(3,'ba',r`Montrer que $G$ est le milieu de $[AI]$.`,r`$(B\pv1)$ et $(C\pv1)$ se remplacent par $(I\pv2)$ : $G$ est le barycentre de $(A\pv2)$ et $(I\pv2)$, donc le milieu de $[AI]$.`),
l(4,'be',r`Trouver l'ensemble $E$ des points $M$ tels que $\norme{2\vv{MA}+\vv{MB}+\vv{MC}}=2\sqrt{17}$.`,r`$4MG=2\sqrt{17}$, donc $MG=\dfrac{\sqrt{17}}2$ : cercle de centre $G$ et de rayon $\dfrac{\sqrt{17}}2$.`),
l(2,'be',r`Vérifier que $A\in E$.`,r`$GA=\sqrt{\left(\dfrac12\right)^2+2^2}=\sqrt{\dfrac{17}4}=\dfrac{\sqrt{17}}2$.`),
l(4,'be',r`Montrer que $2\vv{MA}-\vv{MB}-\vv{MC}=2\vv{IA}$ pour tout point $M$.`,r`$\vv{MB}+\vv{MC}=2\vv{MI}$, donc l'expression vaut $2(\vv{MA}-\vv{MI})=2\vv{IA}$.`),
l(3,'be',r`En déduire l'ensemble des points $M$ tels que $\norme{2\vv{MA}+\vv{MB}+\vv{MC}}=\norme{2\vv{MA}-\vv{MB}-\vv{MC}}$.`,r`$2IA=2\sqrt{1^2+4^2}=2\sqrt{17}$ : c'est encore l'ensemble $E$.`),
l(4,'be',r`Trouver l'ensemble des points $M$ tels que $(2\vv{MA}+\vv{MB}+\vv{MC})\cdot\vv{BC}=0$.`,r`$4\vv{MG}\cdot\vv{BC}=0$ : droite passant par $G$ et perpendiculaire à $(BC)$. Son équation est $x=\dfrac12$.`,1)]}},
{k:'prod',fr:'Produit scalaire',id:'6cdn10',
w:[q(r`$\vec u\co3{-2}$ et $\vec v\co45$. Alors $\vec u\cdot\vec v$ est égal à`,['$22$','$2$','$-2$'],1,r`$3\times4+(-2)\times5=2$.`),
q(r`$\vec u$ et $\vec v$ sont orthogonaux si et seulement si`,[r`$\vec u\cdot\vec v=0$`,r`$\vec u=-\vec v$`,r`$\vec u\cdot\vec v=1$`],0,r`C'est la caractérisation du cours.`),
q(r`$AB=4$, $AC=5$ et $\ang{BAC}=60^\circ$. Alors $\vv{AB}\cdot\vv{AC}$ est égal à`,['$20$',r`$10\sqrt3$`,'$10$'],2,r`$4\times5\times\cos60^\circ=20\times\dfrac12=10$.`),
q(r`Un vecteur normal à la droite d'équation $3x-2y+1=0$ est`,[r`$\vec n\co23$`,r`$\vec n\co3{-2}$`,r`$\vec n\co{-2}1$`],1,r`On lit les coefficients de $x$ et de $y$.`),
q(r`Le cercle d'équation $(x-1)^2+(y+2)^2=9$ a pour centre et rayon`,[r`$(1\pv-2)$ et $3$`,r`$(-1\pv2)$ et $3$`,r`$(1\pv-2)$ et $9$`],0,r`$(x-a)^2+(y-b)^2=r^2$ avec $a=1$, $b=-2$ et $r=\sqrt9$.`)],
a:{i:r`Dans un repère orthonormé, $A(1\pv2)$, $B(4\pv1)$ et $C(2\pv5)$.`,q:[l(0,'ps',r`Calculer $\vv{AB}\cdot\vv{AC}$.`,r`$\vv{AB}\co3{-1}$ et $\vv{AC}\co13$ : $3\times1+(-1)\times3=0$.`),
l(0,'pm',r`Quelle est la nature du triangle $ABC$ ?`,r`Il est rectangle en $A$ et $AB=\sqrt{10}=AC$ : il est rectangle isocèle en $A$.`),
l(0,'pc',r`Donner une équation de la droite passant par $C$ et perpendiculaire à $(AB)$.`,r`$\vv{AB}$ est un vecteur normal : $3(x-2)-(y-5)=0$, soit $3x-y-1=0$.`)]},
f:[{i:r`$ABC$ est un triangle tel que $AB=3$, $AC=8$ et $\ang{BAC}=60^\circ$.`,q:[l(2,'ps',r`Calculer $\vv{AB}\cdot\vv{AC}$.`,r`$3\times8\times\dfrac12=12$.`),
l(3,'pm',r`Calculer $BC$.`,r`Al-Kashi : $BC^2=9+64-2\times12=49$, donc $BC=7$.`),
l(3,'pm',r`Calculer l'aire du triangle $ABC$.`,r`$S=\dfrac12\times3\times8\times\dfrac{\sqrt3}2=6\sqrt3$.`)]},
{i:r`Dans un repère orthonormé, $A(-1\pv2)$, $B(5\pv4)$ et $C(3\pv0)$.`,q:[l(3,'pc',r`Donner une équation du cercle $\Cc$ de diamètre $[AB]$.`,r`$(x+1)(x-5)+(y-2)(y-4)=0$, soit $x^2+y^2-4x-6y+3=0$.`),
l(2,'pc',r`Donner le centre $\Omega$ et le rayon de $\Cc$.`,r`$\Omega(2\pv3)$, milieu de $[AB]$, et $R=\dfrac{AB}2=\dfrac{\sqrt{36+4}}2=\sqrt{10}$.`),
l(3,'pc',r`Vérifier que $C\in\Cc$. Que peut-on dire du triangle $ABC$ ?`,r`$9+0-12-0+3=0$ : $C\in\Cc$. $[AB]$ est un diamètre, donc $ABC$ est rectangle en $C$.`),
l(2,'pc',r`Donner une équation de la tangente à $\Cc$ en $C$.`,r`$\vv{\Omega C}\co1{-3}$ est normal : $(x-3)-3y=0$, soit $x-3y-3=0$.`),
l(2,'pc',r`Calculer la distance de $A$ à cette tangente.`,r`$\dfrac{\abs{-1-6-3}}{\sqrt{1+9}}=\dfrac{10}{\sqrt{10}}=\sqrt{10}$.`),
l(3,'ps',r`Calculer la mesure de l'angle $\ang{ABC}$.`,r`$\vv{BA}\co{-6}{-2}$ et $\vv{BC}\co{-2}{-4}$ : $\cos\ang{ABC}=\dfrac{12+8}{2\sqrt{10}\times2\sqrt5}=\dfrac1{\sqrt2}$, donc $\ang{ABC}=45^\circ$.`,1)]}],
b:{n:'Cercle, tangente et lignes de niveau',i:r`Dans un repère orthonormé, $\Cc$ est l'ensemble des points $M(x\pv y)$ tels que $x^2+y^2-2x-4y-5=0$, et $\Delta$ est la droite d'équation $x+3y-17=0$.`,q:[l(3,'pc',r`Montrer que $\Cc$ est un cercle. Donner son centre $\Omega$ et son rayon $R$.`,r`$(x-1)^2+(y-2)^2=5+1+4=10$ : cercle de centre $\Omega(1\pv2)$ et de rayon $R=\sqrt{10}$.`),
l(3,'pc',r`Montrer que $\Delta$ est tangente à $\Cc$.`,r`$d(\Omega\pv\Delta)=\dfrac{\abs{1+6-17}}{\sqrt{10}}=\dfrac{10}{\sqrt{10}}=\sqrt{10}=R$.`),
l(4,'pc',r`Montrer que le point de contact est $T(2\pv5)$.`,r`$2+15-17=0$ : $T\in\Delta$. $\vv{\Omega T}\co13$ : $\Omega T=\sqrt{10}$, donc $T\in\Cc$.<br>$\Delta$ est tangente à $\Cc$ : $T$ est leur seul point commun.`),
l(2,'pc',r`Soit $A$ le symétrique de $T$ par rapport à $\Omega$. Calculer ses coordonnées.`,r`$A(2\times1-2\pv2\times2-5)=(0\pv-1)$.`),
l(3,'pl',r`Trouver l'ensemble des points $M$ tels que $\vv{MA}\cdot\vv{MT}=0$.`,r`C'est le cercle de diamètre $[AT]$, c'est-à-dire $\Cc$.`),
l(5,'pl',r`Trouver l'ensemble des points $M$ tels que $MA^2+MT^2=56$.`,r`$\Omega$ est le milieu de $[AT]$ et $AT^2=40$ : $2M\Omega^2+20=56$, donc $M\Omega^2=18$.<br>Cercle de centre $\Omega$ et de rayon $3\sqrt2$.`),
l(4,'pl',r`Calculer la puissance du point $P(5\pv5)$ par rapport à $\Cc$, puis la longueur des tangentes menées de $P$.`,r`$P\Omega^2-R^2=16+9-10=15$. Si $PN$ est tangente en $N$, alors $PN^2=15$ : $PN=\sqrt{15}$.`,1)]}}
];
const by=k=>CH.find(c=>c.k===k),ET=[['w','إحماء'],['a','تطبيق'],['f','فرض'],['b','باك']];
const qui=()=>{try{return localStorage.getItem('ghaylani-prof')?'actif':localStorage.getItem('ghaylani-eleve')}catch{}};
let st,save;
const best=y=>Math.max(-1,...Object.entries(st.best).filter(([k])=>k.startsWith(y)).map(x=>x[1]));
const fait=(k,e)=>e==='w'?(st.w?.[k]?.n??0)>=3:e==='a'?!!st.a?.[k]:best(k+'-'+e)>=10;
const ouvert=(k,e)=>{const i='wafb'.indexOf(e);return!i||fait(k,'wafb'[i-1])};
const exos=(y,C)=>{const[k,e]=y.split('-'),c=by(k),six=C.includes('6C');
  const fin=(b,n)=>{let i=0;const qs=b.q.filter(x=>!x.c6||six).map(x=>({...x,k:`${n}.${++i}`,t:(x.c6?'<span class="c6">6C</span> ':'')+x.t}));return{n,nom:b.n,intro:b.i,q:qs,tot:qs.reduce((a,x)=>a+x.p,0),src:b.src}};
  if(e==='f')return c.f.map((b,i)=>fin(b,i+1));
  if(!c.b.off)return[fin({...c.b,src:'<p class="so">تمرين من الأكاديمية على نمط الباك</p>'},1)];
  const b=structuredClone(BACM.exo(c.b.off,'s')),M={cal:'sg',ag:'sg',li:'sl'},h=x=>{(x.q||[x]).forEach(f=>f.h=M[f.h]||f.h);return x};
  b.q.forEach(h);let f=b.q.flatMap(x=>x.q||[x]);f.forEach((x,i)=>x.k='b'+i);if(six)b.q.push({...c.b.plus,k:'b9',t:'<span class="c6">6C</span> '+c.b.plus.t});
  return[{...b,n:1,nom:'Suites numériques',tot:b.q.flatMap(x=>x.q||[x]).reduce((a,x)=>a+x.p,0),src:`<p class="so">من باك D <bdi>${c.b.off}</bdi> الرسمي</p>${six?'<p class="so">سؤال 6C مضاف من الأكاديمية</p>':''}`}]};
const top=(a,b)=>`<div class="top"><div class="w"><h1>${a}</h1><p>${b}</p></div></div>`;
const COCHE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5L20 7" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',CAD='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>';
function carte(_,a,b){
  st=a;save=b;if(st.ch.length!==1)st.ch=['6D'];const n=CH.reduce((z,c)=>z+ET.filter(([e])=>fait(c.k,e)).length,0),en=st.en,tot=CH.length*4;
  s.innerHTML=top('الطريق إلى الباك','أنت في السادسة، وكل فصل تنهيه يقربك من سؤال باك تستطيع حله الآن.')+`<div class="w sec">
<div class="rp"><p><b>${n}</b> من <bdi>${tot}</bdi> محطة</p><u><i style="width:${n/tot*100}%"></i></u></div>
${en?`<div class="bq" style="margin-top:24px"><p><b>عندك فرض لم يكتمل: <bdi>${by(en.y.split('-')[0]).fr}</bdi></b></p><div class="acts"><button class="btn" data-x="suite">أكمل</button><button class="btn b2" data-x="quitte">ألغه</button></div></div>`:''}
<div class="bc" role="group" aria-label="قسمك">${['6C','6D'].map(k=>`<button type="button" data-ch="${k}" aria-pressed="${st.ch[0]===k}"><bdi>${k}</bdi></button>`).join('')}</div><p class="am">أسئلة 6C الإضافية تظهر لتلاميذ 6C فقط.</p>
<ol class="rt">${CH.map(c=>`<li><h2 class="fr">${c.fr}</h2><div class="rs">${ET.map(([e,t])=>{const f=fait(c.k,e),o=ouvert(c.k,e),m=e==='f'||e==='b'?best(c.k+'-'+e):-1;return`<button type="button" ${e==='f'||e==='b'?`data-y="${c.k}-${e}"`:`data-r="${c.k}-${e}"`} class="${f?'ok':o?'ici':''}"${o?'':' disabled'} aria-label="${t}"><span>${f?COCHE:o?'wafb'.indexOf(e)+1:CAD}</span><b>${t}</b><small>${m>=0?`<bdi>${String(m).replace('.',',')}/20</bdi>`:''}</small></button>`}).join('')}</div>${fait(c.k,'b')?`<button type="button" class="btn b2 rb" data-r="${c.k}-d">بطاقة النجاح</button>`:''}</li>`).join('')}</ol>
<p class="am">بقية الفصول نضيفها كلما أنهاها القسم.</p>
<h2 style="margin-top:36px">كيف تتقدم؟</h2><ol class="b3 b4"><li><b>إحماء</b><span>5 أسئلة سريعة. تحتاج إلى 3 أجوبة صحيحة.</span></li><li><b>تطبيق</b><span>تمرين مباشر مع حله.</span></li><li><b>فرض</b><span>20 دقيقة بالعداد. تحتاج إلى 10 من 20.</span></li><li><b>باك</b><span>سؤال من الباك أو على نمطه، ثم بطاقة نجاح باسمك.</span></li></ol>
${qui()==='actif'?'':`<div class="acts"><a class="btn b2" href="eleves.html">التسجيل والدخول</a></div><p class="am">الإحماء والتطبيق للجميع. حلول الفرض وسؤال الباك للمسجلين، والتسجيل مجاني.</p>`}</div>`;
}
const retour='<button class="btn b2" type="button" data-r="carte">رجوع إلى الطريق</button>';
let W;
function echauffe(k){
  const c=by(k),n=W.r.length,Q=c.w[W.i],rep=W.r[W.i];
  const pts=`<div class="dots">${c.w.map((_,i)=>`<i class="${W.r[i]===undefined?'':W.r[i]===c.w[i].r?'g':'m'}"></i>`).join('')}</div>`;
  if(W.i>=c.w.length){const ok=c.w.filter((x,i)=>x.r===W.r[i]).length;
    if(!W.dit){W.dit=1;(st.w??={})[k]={n:Math.max(ok,st.w?.[k]?.n||0),f:c.w.map((x,i)=>i).filter(i=>c.w[i].r!==W.r[i])};save();NOTER('route6',k+'-w',ok*4,{[c.fr]:[ok,5,c.id]})}
    s.innerHTML=top('إحماء',`<bdi>${c.fr}</bdi>`)+`<div class="w qz">${pts}<p class="sc">${ok}/5</p><p>${ok>=3?'أحسنت، فتحت محطة التطبيق.':'تحتاج إلى 3 أجوبة صحيحة. راجع الدرس ثم أعد المحاولة.'}</p><div class="acts" style="margin-top:22px">${ok>=3?`<button class="btn" type="button" data-r="${k}-a">إلى التطبيق</button>`:`<a class="btn" href="#${c.id}">راجع الدرس</a>`}<button class="btn b2" type="button" data-r="${k}-w">أعد الإحماء</button>${retour}</div></div>`;return}
  s.innerHTML=top('إحماء',`<bdi>${c.fr}</bdi>`)+`<div class="w qz">${pts}<p class="n">السؤال ${W.i+1} من 5</p><div class="q fr">${tx(Q.q)}</div><div class="a">${Q.a.map((a,i)=>`<button type="button" data-w="${i}"${rep===undefined?'':' disabled'} class="${rep===undefined?'':i===Q.r?'ok':i===rep?'ko':''}">${tx(a)}</button>`).join('')}</div><div aria-live="polite">${rep===undefined?'':`<div class="fb"><b class="${rep===Q.r?'g':'m'}">${rep===Q.r?'صحيح':'خطأ، الجواب الصحيح باللون الأخضر'}</b><div class="fr">${tx(Q.e)}</div><button class="btn" type="button" data-w="n">${W.i<4?'السؤال التالي':'النتيجة'}</button></div>`}</div></div>`;
}
function applique(k){
  const c=by(k),rates=(st.w?.[k]?.f||[]).map(i=>c.w[i]);
  s.innerHTML=top('تطبيق',`<bdi>${c.fr}</bdi>`)+`<div class="w sec">${rates.length?`<div class="bq"><h2>أخطأت في هذا في الإحماء</h2>${rates.map(x=>`<details class="rv"><summary class="fr">${tx(x.q)}</summary><div class="fr"><b>${tx(x.a[x.r])}</b><br>${tx(x.e)}</div></details>`).join('')}</div>`:''}<p class="am">حاول على ورقة، ثم افتح الحل سؤالا بعد سؤال.</p>
<section class="be"><h2>Exercice</h2><div class="bt"><p>${tx(c.a.i)}</p>${c.a.q.map((x,i)=>`<div class="Q"><p><b class="n">${i+1}.</b>${tx(x.t)}</p><details class="rv"><summary>أظهر الحل</summary><div class="bs"><div>${tx(x.s)}</div></div></details></div>`).join('')}</div></section>
<div class="acts"><button class="btn" type="button" data-r="${k}-o">حللته، افتح الفرض</button><a class="btn b2" href="#${c.id}">راجع الدرس</a>${retour}</div></div>`;
}
// Carte de réussite à partager
const offi=c=>!!c.b.off;
async function dessine(c,nom){
  await Promise.all(['700 60px "Readex Pro"','500 40px "Readex Pro"'].map(f=>document.fonts.load(f,'أكاديمية A')));
  const v=document.createElement('canvas'),N=1080;v.width=v.height=N;const g=v.getContext('2d');g.fillStyle='#0f4454';g.fillRect(0,0,N,N);
  g.strokeStyle='#1a5b6e';g.lineWidth=2;g.beginPath();for(let i=54;i<N;i+=54){g.moveTo(i,0);g.lineTo(i,N);g.moveTo(0,i);g.lineTo(N,i)}g.stroke();
  const D=(d,co,w,f)=>{g.save();g.translate(486,70);g.scale(108/42,108/42);const p=new Path2D(d);if(f){g.fillStyle=co;g.fill(p)}else{g.strokeStyle=co;g.lineWidth=w;g.lineCap='round';g.stroke(p)}g.restore()};
  D('M11 0H31A11 11 0 0 1 42 11V31A11 11 0 0 1 31 42H11A11 11 0 0 1 0 31V11A11 11 0 0 1 11 0Z','#f28c28',0,1);D('M8 33H35M10 35V7','#0a3341',2.4);D('M10 33L29 13','#fff',3.2);D('M33.6 13A4.6 4.6 0 1 1 24.4 13A4.6 4.6 0 1 1 33.6 13Z','#0a3341',0,1);
  const T=(t,y,z,co,w=700,dir='rtl',max=960)=>{g.direction=dir;g.textAlign='center';g.fillStyle=co;let k=z;do g.font=`${w} ${k}px "Readex Pro",Tahoma,sans-serif`;while(g.measureText(t).width>max&&(k-=2)>20);g.fillText(t,N/2,y)};
  T('أكاديمية الغيلاني للرياضيات',240,38,'#d6e8ec',500);
  T(nom,400,92,'#fff');T(offi(c)?'نجاح في سؤال من الباك':'نجاح في سؤال بنمط الباك',560,84,'#ff9d3c');T('من السنة السادسة',675,84,'#ff9d3c');
  T(c.fr,800,46,'#fff',500,'ltr');g.fillStyle='#f28c28';g.fillRect(0,930,N,150);T('الطريق إلى الباك، مجانا في الموقع',1022,50,'#0a3341');
  return v;
}
let blob;
async function badge(k){
  const c=by(k);let nom='';try{nom=localStorage.getItem('ghaylani-nom')||''}catch{}
  s.innerHTML=top('بطاقة النجاح',`<bdi>${c.fr}</bdi>`)+`<div class="w sec"><label class="rn">الاسم على البطاقة<input id="rn" maxlength="40" autocomplete="name"></label><img class="rc" alt="بطاقة النجاح" width="1080" height="1080"><div class="acts"><button class="btn" type="button" data-r="partage">شارك البطاقة</button>${retour}</div><p class="am">الاسم يبقى على هاتفك، ولا ينشر في الموقع.</p></div>`;
  const i=$('#rn'),im=$('.rc',s);i.value=nom;let t,ordre=0;
  const maj=async()=>{const o=++ordre,v=await dessine(c,i.value.trim()||'تلميذ الأكاديمية');v.toBlob(b=>{if(o!==ordre||!im.isConnected)return;blob=b;if(im.src)URL.revokeObjectURL(im.src);im.src=URL.createObjectURL(b)},'image/png')};
  i.oninput=()=>{try{localStorage.setItem('ghaylani-nom',i.value)}catch{}clearTimeout(t);t=setTimeout(maj,250)};await maj();
}
async function partage(){
  if(!blob)return;const f=new File([blob],'carte-reussite.png',{type:'image/png'});
  if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]})}catch{}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3);
}
s.addEventListener('click',ev=>{const b=ev.target.closest('[data-r]'),w=ev.target.closest('[data-w]');
  if(w){if(w.dataset.w==='n')W.i++;else W.r[W.i]=+w.dataset.w;echauffe(W.k);if(w.dataset.w==='n')scrollTo(0,0);else $('.fb',s).scrollIntoView({block:'nearest'});return}
  if(!b)return;const v=b.dataset.r;if(v==='partage')return partage();
  if(v==='carte')carte(0,st,save);else{const[k,e]=v.split('-');
    if(e==='w'){W={k,i:0,r:[]};echauffe(k)}else if(e==='a')applique(k);else if(e==='d')badge(k);
    else if(e==='o'){if(!st.a?.[k]){(st.a??={})[k]=1;save();NOTER('route6',k+'-a',null,{})}carte(0,st,save)}}
  scrollTo(0,0)});
const montre=EPREUVE({id:'route6',cle:'ghaylani-route6',titre:'الطريق إلى الباك',un:1,sep:'',min:1,chx:[['6D','6D'],['6C','6C']],ans:CH.flatMap(c=>[c.k+'-f',c.k+'-b']),exos,th:TH,accueil:carte,
  nom:y=>(y.endsWith('-f')?'فرض: ':'سؤال الباك: ')+`<bdi>${by(y.split('-')[0]).fr}</bdi>`,court:y=>(y.endsWith('-f')?'فرض ':'سؤال الباك ')+by(y.split('-')[0]).fr,
  mn:(y,C)=>C.includes('6C')?25:20,libre:(y,q)=>q==='actif'||(q==='attente'&&y.endsWith('-f')),offre:'الحساب مجاني. تجد فيه حلول الفروض وأسئلة الباك، وتحفظ فيه تقدمك.',classe:'6C-6D',encore:'جيد جدا. واصل إلى المحطة التالية.',tous:'رجوع إلى الطريق',
  suite:(y,n)=>{const[k,e]=y.split('-');return n<10?'<p class="am">تحتاج إلى 10 من 20 لتفتح المحطة التالية. راجع ثم أعد المحاولة.</p>':e==='f'?'<p style="margin-top:20px"><b>فتحت سؤال الباك.</b></p>':`<p style="margin-top:20px"><b>أنهيت هذا الفصل.</b></p><button class="btn" type="button" data-r="${k}-d">خذ بطاقة النجاح</button>`}});
window.ROUTE6={CH,exos,montre:b=>{let k={};try{k=JSON.parse(localStorage.getItem('ghaylani-route6')||'{}')}catch{}montre(k.en&&k.en.et!=='note'?undefined:'choix')},
t:{'الطريق إلى الباك':'Le chemin du Bac','أنت في السادسة، وكل فصل تنهيه يقربك من سؤال باك تستطيع حله الآن.':'Tu es en 6e année : chaque chapitre terminé te rapproche d\'une question de Bac que tu peux déjà résoudre.','من':'sur','محطة':'étapes','عندك فرض لم يكتمل:':'Tu as un devoir non terminé :','قسمك':'Ta classe','أسئلة 6C الإضافية تظهر لتلاميذ 6C فقط.':'Les questions supplémentaires sont réservées à la 6C.','إحماء':'Départ','تطبيق':'Application','فرض':'Devoir','باك':'Bac','بطاقة النجاح':'Carte de réussite','بقية الفصول نضيفها كلما أنهاها القسم.':'Les autres chapitres arrivent au rythme de la classe.','كيف تتقدم؟':'Comment avancer ?','5 أسئلة سريعة. تحتاج إلى 3 أجوبة صحيحة.':'5 questions rapides. Il faut 3 bonnes réponses.','تمرين مباشر مع حله.':'Un exercice direct avec sa solution.','20 دقيقة بالعداد. تحتاج إلى 10 من 20.':'20 minutes au chronomètre. Il faut 10 sur 20.','سؤال من الباك أو على نمطه، ثم بطاقة نجاح باسمك.':'Une question de Bac ou de type Bac, puis une carte de réussite à ton nom.','الإحماء والتطبيق للجميع. حلول الفرض وسؤال الباك للمسجلين، والتسجيل مجاني.':'Départ et application pour tous. Corrigés du devoir et de la question de Bac pour les inscrits ; l\'inscription est gratuite.','رجوع إلى الطريق':'Retour au chemin','أحسنت، فتحت محطة التطبيق.':'Bravo, l\'application est ouverte.','تحتاج إلى 3 أجوبة صحيحة. راجع الدرس ثم أعد المحاولة.':'Il faut 3 bonnes réponses. Revois le cours, puis recommence.','إلى التطبيق':'Vers l\'application','راجع الدرس':'Revoir le cours','أعد الإحماء':'Refaire le départ','أخطأت في هذا في الإحماء':'Tes erreurs du départ','حاول على ورقة، ثم افتح الحل سؤالا بعد سؤال.':'Cherche sur une feuille, puis ouvre la solution question par question.','أظهر الحل':'Voir la solution','حللته، افتح الفرض':'C\'est fait, ouvrir le devoir','الاسم على البطاقة':'Nom sur la carte','شارك البطاقة':'Partager la carte','الاسم يبقى على هاتفك، ولا ينشر في الموقع.':'Le nom reste sur ton téléphone, il n\'est pas publié.','تمرين من الأكاديمية على نمط الباك':'Exercice de l\'académie, type Bac','سؤال 6C مضاف من الأكاديمية':'Question 6C ajoutée par l\'académie','فرض:':'Devoir :','سؤال الباك:':'Question de Bac :','الحساب مجاني. تجد فيه حلول الفروض وأسئلة الباك، وتحفظ فيه تقدمك.':'Le compte est gratuit : corrigés des devoirs et des questions de Bac, et ta progression est gardée.','جيد جدا. واصل إلى المحطة التالية.':'Très bien. Continue vers l\'étape suivante.','تحتاج إلى 10 من 20 لتفتح المحطة التالية. راجع ثم أعد المحاولة.':'Il faut 10 sur 20 pour ouvrir l\'étape suivante. Révise, puis recommence.','فتحت سؤال الباك.':'La question de Bac est ouverte.','أنهيت هذا الفصل.':'Chapitre terminé.','خذ بطاقة النجاح':'Prendre ma carte de réussite','من باك D':'Bac D','الرسمي':'officiel','4 محطات لكل فصل، وفي آخرها سؤال باك تحله وأنت في السادسة.':'4 étapes par chapitre, et au bout une question de Bac à résoudre dès la 6e année.','ابدأ الطريق':'Commencer'},
r:[[/^السؤال (\d) من 5$/,'Question $1 sur 5']]};
})();
