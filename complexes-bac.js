// Exercices de Bac D (session normale) sur les nombres complexes : énoncés, indices, solutions, figures
window.BAC = [
 {
  "y": 2026,
  "ex": "2",
  "pts": "5,5 points",
  "intro": "Le plan complexe est rapporté à un repère orthonormé $\\Ouv$.",
  "q": [
   {
    "t": "Pour tout nombre complexe $z$, on pose $P(z)=z^3-(2+\\ii)z^2-(1-4\\ii)z-6-3\\ii$.",
    "q": [
     {
      "t": "Calculer $P(3)$ et déterminer les nombres $a$ et $b$ tels que, pour tout $z\\in\\CC$, $P(z)=(z-3)(z^2+az+b)$.",
      "i": "horner",
      "s": "$P(3)=27-9(2+\\ii)-3(1-4\\ii)-6-3\\ii=0$. Par Horner : $a=1-\\ii$ et $b=2+\\ii$, donc $P(z)=(z-3)\\left(z^2+(1-\\ii)z+2+\\ii\\right)$."
     },
     {
      "t": "Écrire le nombre $(1-3\\ii)^2$ sous forme algébrique.",
      "i": "alg",
      "s": "$(1-3\\ii)^2=1-6\\ii-9=-8-6\\ii$."
     },
     {
      "t": "Résoudre, dans $\\CC$, l'équation $P(z)=0$.",
      "i": "p3",
      "s": "$z=3$ ou $z^2+(1-\\ii)z+2+\\ii=0$. $\\Delta=(1-\\ii)^2-4(2+\\ii)=-8-6\\ii=(1-3\\ii)^2$.<br>$z=\\dfrac{-1+\\ii\\pm(1-3\\ii)}2$, donc $S=\\{3\\pv-\\ii\\pv-1+2\\ii\\}$."
     }
    ]
   },
   {
    "t": "Soient $A$, $B$ et $C$ les points d'affixes respectives $z_A=-1+2\\ii$, $z_B=-\\ii$ et $z_C=3$.",
    "q": [
     {
      "t": "Placer les points $A$, $B$ et $C$ dans le repère $\\Ouv$.",
      "i": "pla",
      "s": "$A(-1\\pv2)$, $B(0\\pv-1)$, $C(3\\pv0)$. Voir la figure."
     },
     {
      "t": "Déterminer l'affixe du point $D$ tel que $ABCD$ soit un parallélogramme.",
      "i": "par",
      "s": "$z_D=z_A+z_C-z_B=-1+2\\ii+3+\\ii=2+3\\ii$."
     },
     {
      "t": "Déterminer et construire l'ensemble $\\Gamma$ des points $M$ du plan, d'affixe $z$, tels que le nombre $\\dfrac{z-3}{z+1-2\\ii}$ soit imaginaire pur.",
      "i": "cer",
      "s": "$\\dfrac{z-3}{z+1-2\\ii}=\\dfrac{z-z_C}{z-z_A}$. Il est imaginaire pur si $M=C$ ou si $(\\vv{MA}\\pv\\vv{MC})=\\frac\\pi2\\ [\\pi]$.<br>$\\Gamma$ est le cercle de diamètre $[AC]$ privé de $A$ : centre d'affixe $1+\\ii$, rayon $\\frac{AC}2=\\frac{|4-2\\ii|}2=\\sqrt5$."
     }
    ]
   },
   {
    "t": "Soit $I$ le centre du parallélogramme $ABCD$. On pose $z_0=1$ et, pour tout entier naturel $n$, $z_n=(z_I)^n$ ; soit $M_n$ le point d'affixe $z_n$.",
    "q": [
     {
      "t": "Vérifier que $z_I=1+\\ii$ puis écrire le nombre $z_n$ sous forme exponentielle.",
      "i": "exp",
      "s": "$z_I=\\dfrac{z_A+z_C}2=1+\\ii=\\sqrt2\\,\\ee^{\\ii\\frac\\pi4}$, donc $z_n=\\left(\\sqrt2\\right)^n\\ee^{\\ii\\frac{n\\pi}4}$."
     },
     {
      "t": "Déterminer l'ensemble des entiers naturels $n$ pour lesquels on a $OM_n\\geq2026$.",
      "i": "log",
      "s": "$OM_n=|z_n|=2^{\\frac n2}\\geq2026\\iff n\\geq\\dfrac{2\\ln2026}{\\ln2}\\approx21{,}97$. Ce sont les entiers $n\\geq22$."
     }
    ]
   },
   {
    "t": "Pour tout entier naturel $n$, on pose $u_n=\\abs{z_{n+1}-z_n}$.",
    "q": [
     {
      "t": "Montrer que $(u_n)$ est une suite géométrique. Déterminer sa raison et son premier terme.",
      "i": "geo",
      "s": "$u_n=|z_I|^n\\,|z_I-1|=\\left(\\sqrt2\\right)^n|\\ii|=\\left(\\sqrt2\\right)^n$. Suite géométrique de raison $\\sqrt2$ et de premier terme $u_0=1$."
     },
     {
      "t": "Exprimer la somme des longueurs $M_0M_1+M_1M_2+\\cdots+M_nM_{n+1}$ en fonction de $n$.",
      "i": "geo",
      "s": "$M_nM_{n+1}=u_n$, donc la somme est $u_0+u_1+\\cdots+u_n=\\dfrac{\\left(\\sqrt2\\right)^{n+1}-1}{\\sqrt2-1}$."
     }
    ]
   }
  ],
  "note": "",
  "fig": {
   "P": {
    "A": [
     -1,
     2
    ],
    "B": [
     0,
     -1
    ],
    "C": [
     3,
     0
    ],
    "D": [
     2,
     3
    ],
    "I": [
     1,
     1
    ]
   },
   "L": [],
   "C": [
    [
     1,
     1,
     2.23607,
     "Γ"
    ]
   ],
   "x": "A"
  }
 },
 {
  "y": 2025,
  "ex": "2",
  "pts": "5 points",
  "intro": "",
  "q": [
   {
    "t": "Pour tout nombre complexe $z$, on pose $P(z)=z^3-(2+4\\ii)z^2-(2-8\\ii)z+4-12\\ii$.",
    "q": [
     {
      "t": "Calculer les racines carrées du nombre complexe $-8+6\\ii$.",
      "p": "0,5",
      "i": "carre",
      "s": "$|-8+6\\ii|=10$ : $x^2+y^2=10$, $x^2-y^2=-8$, $2xy=6$. Donc $x^2=1$, $y^2=9$ avec $xy>0$ : les racines sont $1+3\\ii$ et $-1-3\\ii$."
     },
     {
      "t": "Résoudre, dans $\\CC$, l'équation $z^2-(3+\\ii)z+4=0$.",
      "p": "1",
      "i": "p3",
      "s": "$\\Delta=(3+\\ii)^2-16=-8+6\\ii=(1+3\\ii)^2$. $z=\\dfrac{3+\\ii\\pm(1+3\\ii)}2$, donc $S=\\{1-\\ii\\pv2+2\\ii\\}$."
     },
     {
      "t": "Déterminer le nombre complexe $z_0$ tel que, pour tout $z\\in\\CC$, $P(z)=(z-z_0)\\left(z^2-(3+\\ii)z+4\\right)$.",
      "p": "0,5",
      "i": "horner",
      "s": "Le terme constant donne $-4z_0=4-12\\ii$, donc $z_0=-1+3\\ii$. On vérifie le coefficient de $z^2$ : $-(3+\\ii)-z_0=-(2+4\\ii)$."
     }
    ]
   },
   {
    "t": "Le plan complexe est rapporté à un repère orthonormé $\\Ouv$. Placer les points $A$, $B$ et $C$ d'affixes respectives $z_A=1-\\ii$, $z_B=2+2\\ii$ et $z_C=-1+3\\ii$.",
    "p": "0,75",
    "i": "pla",
    "s": "$A(1\\pv-1)$, $B(2\\pv2)$, $C(-1\\pv3)$. Voir la figure."
   },
   {
    "t": "Pour tout nombre complexe $z\\neq1-\\ii$, on pose $f(z)=\\dfrac{z+1-3\\ii}{z-1+\\ii}$.",
    "q": [
     {
      "t": "Vérifier que $f(z_B)=-\\ii$ et en déduire la nature du triangle $ABC$.",
      "p": "0,75",
      "i": "tri",
      "s": "$f(z_B)=\\dfrac{3-\\ii}{1+3\\ii}=\\dfrac{(3-\\ii)(1-3\\ii)}{10}=\\dfrac{-10\\ii}{10}=-\\ii$.<br>Or $f(z_B)=\\dfrac{z_B-z_C}{z_B-z_A}$ : son module est $1$, donc $BC=BA$, et son argument $-\\frac\\pi2$, donc l'angle en $B$ est droit. $ABC$ est rectangle isocèle en $B$."
     },
     {
      "t": "Déterminer et construire l'ensemble des points $M$ d'affixe $z$ tels que $f(z)$ soit imaginaire pur.",
      "p": "0,75",
      "i": "cer",
      "s": "$f(z)=\\dfrac{z-z_C}{z-z_A}$ imaginaire pur : $M=C$ ou $(\\vv{MA}\\pv\\vv{MC})=\\frac\\pi2\\ [\\pi]$. C'est le cercle de diamètre $[AC]$ privé de $A$ : centre d'affixe $\\ii$, rayon $\\frac{|-2+4\\ii|}2=\\sqrt5$. Il passe par $B$."
     }
    ]
   },
   {
    "t": "Pour tout entier $n\\in\\mathbb N^*$, on pose $z_n=(z_A)^n$ et soit $M_n$ le point d'affixe $z_n$.",
    "q": [
     {
      "t": "Déterminer les entiers $n$ pour lesquels le point $M_n$ appartient à l'axe des abscisses.",
      "p": "0,5",
      "i": "axe",
      "s": "$z_A=\\sqrt2\\,\\ee^{-\\ii\\frac\\pi4}$, donc $\\arg z_n=-\\frac{n\\pi}4$. $M_n$ est sur l'axe des abscisses si $\\frac{n\\pi}4=k\\pi$ : $n=4k$ avec $k\\in\\mathbb N^*$."
     },
     {
      "t": "Montrer que le point $M_{2025}$ appartient à la droite $(OA)$.",
      "p": "0,25",
      "i": "axe",
      "s": "$2025=8\\times253+1$, donc $\\arg z_{2025}=-\\frac{2025\\pi}4\\equiv-\\frac\\pi4=\\arg z_A\\ [2\\pi]$. Donc $O$, $A$ et $M_{2025}$ sont alignés : $M_{2025}\\in(OA)$."
     }
    ]
   }
  ],
  "note": "",
  "fig": {
   "P": {
    "A": [
     1,
     -1
    ],
    "B": [
     2,
     2
    ],
    "C": [
     -1,
     3
    ]
   },
   "L": [],
   "C": [
    [
     0,
     1,
     2.23607,
     ""
    ]
   ],
   "x": "A"
  }
 },
 {
  "y": 2024,
  "ex": "4",
  "pts": "5 points",
  "intro": "",
  "q": [
   {
    "t": "On considère le polynôme $P$ défini, pour tout nombre complexe $z$, par $P(z)=z^3-(5+4\\ii)z^2+(1+16\\ii)z+3-12\\ii$.",
    "q": [
     {
      "t": "Calculer $P(1)$ et déterminer les nombres $a$ et $b$ tels que, pour tout $z\\in\\CC$, $P(z)=(z-1)(z^2+az+b)$.",
      "p": "1",
      "i": "horner",
      "s": "$P(1)=1-5-4\\ii+1+16\\ii+3-12\\ii=0$. Par Horner : $a=-4-4\\ii$ et $b=-3+12\\ii$."
     },
     {
      "t": "Écrire le nombre complexe $(4-2\\ii)^2$ sous forme algébrique.",
      "p": "0,5",
      "i": "alg",
      "s": "$(4-2\\ii)^2=16-16\\ii-4=12-16\\ii$."
     },
     {
      "t": "Résoudre, dans $\\CC$, l'équation $P(z)=0$.",
      "p": "0,5",
      "i": "p3",
      "s": "$z=1$ ou $z^2-(4+4\\ii)z-3+12\\ii=0$. $\\Delta=32\\ii+12-48\\ii=12-16\\ii=(4-2\\ii)^2$. $z=\\dfrac{4+4\\ii\\pm(4-2\\ii)}2$, donc $S=\\{1\\pv3\\ii\\pv4+\\ii\\}$."
     }
    ]
   },
   {
    "t": "Le plan complexe est rapporté à un repère orthonormé $\\Ouv$.",
    "q": [
     {
      "t": "Placer les points $A$, $B$ et $C$ d'affixes respectives $z_A=3\\ii$, $z_B=1$ et $z_C=4+\\ii$.",
      "p": "0,75",
      "i": "pla",
      "s": "$A(0\\pv3)$, $B(1\\pv0)$, $C(4\\pv1)$. Voir la figure."
     },
     {
      "t": "Soit $I$ le milieu du segment $[AC]$. Placer $I$ et donner son affixe $z_I$ sous forme algébrique et trigonométrique.",
      "p": "0,75",
      "i": "exp",
      "s": "$z_I=\\dfrac{3\\ii+4+\\ii}2=2+2\\ii=2\\sqrt2\\left(\\cos\\frac\\pi4+\\ii\\sin\\frac\\pi4\\right)$."
     },
     {
      "t": "Déterminer le plus petit entier naturel $n$ tel que $\\abs{z_I^n}\\geq2024$.",
      "p": "0,25",
      "i": "log",
      "s": "$|z_I^n|=\\left(2\\sqrt2\\right)^n=2^{\\frac{3n}2}\\geq2024\\iff n\\geq\\dfrac{2\\ln2024}{3\\ln2}\\approx7{,}32$. Le plus petit entier est $n=8$."
     }
    ]
   },
   {
    "t": "Pour tout nombre complexe $z\\neq4+\\ii$, on pose $f(z)=\\dfrac{z-3\\ii}{z-4-\\ii}$.",
    "q": [
     {
      "t": "Vérifier que $f(z_B)=\\ii$ et en déduire la nature du triangle $ABC$.",
      "p": "0,75",
      "i": "tri",
      "s": "$f(z_B)=\\dfrac{1-3\\ii}{-3-\\ii}=\\dfrac{(1-3\\ii)(-3+\\ii)}{10}=\\ii$. Or $f(z_B)=\\dfrac{z_B-z_A}{z_B-z_C}$ : $BA=BC$ et l'angle en $B$ est droit. $ABC$ est rectangle isocèle en $B$."
     },
     {
      "t": "Déterminer et construire l'ensemble $\\Gamma$ des points $M$, d'affixe $z$, tels que $\\abs{f(z)}=1$.",
      "p": "0,5",
      "i": "med",
      "s": "$|f(z)|=\\dfrac{MA}{MC}=1\\iff MA=MC$. $\\Gamma$ est la médiatrice de $[AC]$. Elle passe par $I$ et par $B$ : c'est la droite $(BI)$, d'équation $y=2x-2$."
     }
    ]
   }
  ],
  "note": "",
  "fig": {
   "P": {
    "A": [
     0,
     3
    ],
    "B": [
     1,
     0
    ],
    "C": [
     4,
     1
    ],
    "I": [
     2,
     2
    ]
   },
   "L": [
    [
     2,
     -1,
     2,
     "Γ"
    ]
   ],
   "C": [],
   "x": ""
  }
 },
 {
  "y": 2023,
  "ex": "4",
  "pts": "5 points",
  "intro": "",
  "q": [
   {
    "t": "On considère le polynôme $P$ défini pour tout nombre complexe $z$ par $P(z)=z^3-(4+\\ii)z^2+7z-4-7\\ii$.",
    "q": [
     {
      "t": "Écrire sous forme algébrique le nombre complexe $(2+4\\ii)^2$.",
      "i": "alg",
      "s": "$(2+4\\ii)^2=4+16\\ii-16=-12+16\\ii$."
     },
     {
      "t": "Calculer $P(\\ii)$ et déterminer les nombres $a$ et $b$ tels que : $\\forall z\\in\\CC$, $P(z)=(z-\\ii)(z^2+az+b)$.",
      "i": "horner",
      "s": "Par Horner avec $\\ii$ : $1$ ; $-4$ ; $7-4\\ii$ ; $0$. Donc $P(\\ii)=0$, $a=-4$ et $b=7-4\\ii$."
     },
     {
      "t": "Résoudre, dans $\\CC$, l'équation $P(z)=0$.",
      "i": "p3",
      "s": "$z=\\ii$ ou $z^2-4z+7-4\\ii=0$. $\\Delta=16-28+16\\ii=-12+16\\ii=(2+4\\ii)^2$. $z=\\dfrac{4\\pm(2+4\\ii)}2$, donc $S=\\{\\ii\\pv1-2\\ii\\pv3+2\\ii\\}$."
     }
    ]
   },
   {
    "t": "Le plan complexe est rapporté à un repère orthonormé $\\Ouv$.",
    "q": [
     {
      "t": "Placer les points $A$, $B$ et $C$ d'affixes respectives $z_A=1-2\\ii$, $z_B=\\ii$, $z_C=3+2\\ii$.",
      "i": "pla",
      "s": "$A(1\\pv-2)$, $B(0\\pv1)$, $C(3\\pv2)$. Voir la figure."
     },
     {
      "t": "Déterminer l'affixe du point $D$ tel que $ABCD$ soit un parallélogramme.",
      "i": "par",
      "s": "$z_D=z_A+z_C-z_B=1-2\\ii+3+2\\ii-\\ii=4-\\ii$."
     },
     {
      "t": "Écrire sous forme trigonométrique le nombre $\\dfrac{z_C-\\ii}{z_A-\\ii}$. En déduire la nature du triangle $ABC$.",
      "i": "tri",
      "s": "$\\dfrac{z_C-\\ii}{z_A-\\ii}=\\dfrac{3+\\ii}{1-3\\ii}=\\dfrac{(3+\\ii)(1+3\\ii)}{10}=\\ii=\\cos\\frac\\pi2+\\ii\\sin\\frac\\pi2$. Donc $BC=BA$ et $(\\vv{BA}\\pv\\vv{BC})=\\frac\\pi2$ : $ABC$ est rectangle isocèle en $B$."
     }
    ]
   },
   {
    "t": "",
    "q": [
     {
      "t": "Calculer l'affixe $z_I$ du point $I$, milieu du segment $[AB]$, et l'écrire sous forme exponentielle.",
      "i": "exp",
      "s": "$z_I=\\dfrac{1-2\\ii+\\ii}2=\\dfrac{1-\\ii}2=\\dfrac{\\sqrt2}2\\,\\ee^{-\\ii\\frac\\pi4}$."
     },
     {
      "t": "Déterminer le plus petit entier $n$ tel que : $2023\\times\\abs{z_I}^n\\leq1$.",
      "i": "log",
      "s": "$|z_I|^n=2^{-\\frac n2}$. La condition s'écrit $2^{\\frac n2}\\geq2023$, soit $n\\geq\\dfrac{2\\ln2023}{\\ln2}\\approx21{,}96$. Le plus petit entier est $n=22$."
     }
    ]
   },
   {
    "t": "",
    "q": [
     {
      "t": "Déterminer et construire l'ensemble $\\Gamma_1$ des points $M$, d'affixe $z$, tels que : $\\abs{z-1+2\\ii}=\\abs{z-3-2\\ii}$.",
      "i": "med",
      "s": "La condition s'écrit $MA=MC$ : $\\Gamma_1$ est la médiatrice de $[AC]$, d'équation $x+2y=2$."
     },
     {
      "t": "Déterminer et construire l'ensemble $\\Gamma_2$ des points $M$, d'affixe $z$, tels que : $\\arg\\left(\\dfrac{z-3-2\\ii}{z-1+2\\ii}\\right)=\\dfrac\\pi2\\ [\\pi]$.",
      "i": "cer",
      "s": "$\\left(\\vv{MA}\\pv\\vv{MC}\\right)=\\frac\\pi2\\ [\\pi]$ : $\\Gamma_2$ est le cercle de diamètre $[AC]$ privé de $A$ et $C$. Centre d'affixe $2$, rayon $\\frac{|2+4\\ii|}2=\\sqrt5$."
     },
     {
      "t": "Vérifier que le point $D$ appartient à chacun des deux ensembles $\\Gamma_1$ et $\\Gamma_2$.",
      "i": "med",
      "s": "$DA=|-3-\\ii|=\\sqrt{10}$ et $DC=|-1+3\\ii|=\\sqrt{10}$, donc $D\\in\\Gamma_1$. $|z_D-2|=|2-\\ii|=\\sqrt5$, avec $D\\neq A$ et $D\\neq C$, donc $D\\in\\Gamma_2$."
     }
    ]
   }
  ],
  "note": "",
  "fig": {
   "P": {
    "A": [
     1,
     -2
    ],
    "B": [
     0,
     1
    ],
    "C": [
     3,
     2
    ],
    "D": [
     4,
     -1
    ]
   },
   "L": [
    [
     1,
     2,
     2,
     "Γ₁"
    ]
   ],
   "C": [
    [
     2,
     0,
     2.23607,
     "Γ₂"
    ]
   ],
   "x": "AC"
  }
 },
 {
  "y": 2022,
  "ex": "2",
  "pts": "4 points",
  "intro": "On considère le polynôme $P$ défini pour tout nombre complexe $z$ par $P(z)=z^3-(2+2\\ii)z^2-(2-8\\ii)z+8+4\\ii$.",
  "q": [
   {
    "t": "",
    "q": [
     {
      "t": "Écrire sous forme algébrique le nombre complexe $(4-2\\ii)^2$.",
      "p": "0,25",
      "i": "alg",
      "s": "$(4-2\\ii)^2=16-16\\ii-4=12-16\\ii$."
     },
     {
      "t": "Calculer $P(2\\ii)$ et déterminer les complexes $a$ et $b$ tels que, pour tout $z\\in\\CC$, $P(z)=(z-2\\ii)(z^2+az+b)$.",
      "p": "0,5",
      "i": "horner",
      "s": "Par Horner avec $2\\ii$ : $1$ ; $-2$ ; $-2+4\\ii$ ; $0$. Donc $P(2\\ii)=0$, $a=-2$ et $b=-2+4\\ii$."
     },
     {
      "t": "Résoudre, dans $\\CC$, l'équation $P(z)=0$.",
      "p": "0,5",
      "i": "p3",
      "s": "$z=2\\ii$ ou $z^2-2z-2+4\\ii=0$. $\\Delta=12-16\\ii=(4-2\\ii)^2$. $z=\\dfrac{2\\pm(4-2\\ii)}2$, donc $S=\\{2\\ii\\pv3-\\ii\\pv-1+\\ii\\}$."
     }
    ]
   },
   {
    "t": "Le plan complexe est rapporté à un repère orthonormé $\\Ouv$.",
    "q": [
     {
      "t": "Placer les points $A$, $B$ et $C$ d'affixes respectives $z_A=-1+\\ii$, $z_B=2\\ii$ et $z_C=3-\\ii$.",
      "p": "0,75",
      "i": "pla",
      "s": "$A(-1\\pv1)$, $B(0\\pv2)$, $C(3\\pv-1)$. Voir la figure."
     },
     {
      "t": "Déterminer l'affixe du point $D$ tel que $ABCD$ soit un parallélogramme.",
      "p": "0,25",
      "i": "par",
      "s": "$z_D=z_A+z_C-z_B=-1+\\ii+3-\\ii-2\\ii=2-2\\ii$."
     },
     {
      "t": "Écrire sous forme exponentielle les affixes $z_A$ et $z_B$.",
      "p": "0,5",
      "i": "exp",
      "s": "$z_A=\\sqrt2\\,\\ee^{\\ii\\frac{3\\pi}4}$ (cosinus négatif, sinus positif) et $z_B=2\\,\\ee^{\\ii\\frac\\pi2}$."
     },
     {
      "t": "Écrire sous forme trigonométrique le nombre $\\dfrac{z_C-2\\ii}{z_A-2\\ii}$, et en déduire la nature du triangle $ABC$.",
      "p": "0,5",
      "i": "tri",
      "s": "$\\dfrac{3-3\\ii}{-1-\\ii}=\\dfrac{(3-3\\ii)(-1+\\ii)}2=3\\ii=3\\left(\\cos\\frac\\pi2+\\ii\\sin\\frac\\pi2\\right)$. L'angle en $B$ est droit et $BC=3BA$ : $ABC$ est rectangle en $B$ (non isocèle)."
     }
    ]
   },
   {
    "t": "",
    "q": [
     {
      "t": "Déterminer et construire l'ensemble $E$ des points $M$, d'affixe $z$, tels que $\\abs{z-3+\\ii}=\\abs{z+1-\\ii}$.",
      "p": "0,5",
      "i": "med",
      "s": "$|z-z_C|=|z-z_A|$ : $MC=MA$. $E$ est la médiatrice de $[AC]$, d'équation $y=2x-2$."
     },
     {
      "t": "Déterminer l'ensemble $F$ des points $M$, d'affixe $z$, tels que $\\arg(z-3+\\ii)-\\arg(z+1-\\ii)=\\dfrac\\pi2\\ [\\pi]$.",
      "p": "0,25",
      "i": "cer",
      "s": "$\\left(\\vv{MA}\\pv\\vv{MC}\\right)=\\frac\\pi2\\ [\\pi]$ : $F$ est le cercle de diamètre $[AC]$ privé de $A$ et $C$. Centre d'affixe $1$, rayon $\\sqrt5$. Il passe par $B$."
     }
    ]
   }
  ],
  "note": "",
  "fig": {
   "P": {
    "A": [
     -1,
     1
    ],
    "B": [
     0,
     2
    ],
    "C": [
     3,
     -1
    ],
    "D": [
     2,
     -2
    ]
   },
   "L": [
    [
     2,
     -1,
     2,
     "E"
    ]
   ],
   "C": [
    [
     1,
     0,
     2.23607,
     "F"
    ]
   ],
   "x": "AC"
  }
 },
 {
  "y": 2021,
  "ex": "2",
  "pts": "5 points",
  "intro": "Pour tout nombre complexe $z$, on pose $P(z)=z^3-(1+4\\ii)z^2-3z-1-8\\ii$.",
  "q": [
   {
    "t": "",
    "q": [
     {
      "t": "Calculer $P(-\\ii)$.",
      "p": "0,5",
      "i": "horner",
      "s": "$P(-\\ii)=\\ii+(1+4\\ii)+3\\ii-1-8\\ii=0$."
     },
     {
      "t": "Déterminer les complexes $a$ et $b$ tels que, pour tout $z\\in\\CC$, $P(z)=(z+\\ii)(z^2+az+b)$.",
      "p": "0,5",
      "i": "horner",
      "s": "Par Horner avec $-\\ii$ : $a=-1-5\\ii$ et $b=-8+\\ii$."
     },
     {
      "t": "Résoudre, dans l'ensemble des nombres complexes $\\CC$, l'équation $P(z)=0$.",
      "p": "0,5",
      "i": "p3",
      "s": "$z=-\\ii$ ou $z^2-(1+5\\ii)z-8+\\ii=0$. $\\Delta=(1+5\\ii)^2+32-4\\ii=8+6\\ii=(3+\\ii)^2$. $z=\\dfrac{1+5\\ii\\pm(3+\\ii)}2$, donc $S=\\{-\\ii\\pv-1+2\\ii\\pv2+3\\ii\\}$."
     }
    ]
   },
   {
    "t": "Dans le plan complexe muni d'un repère orthonormé $\\Ouv$, on considère les points $A$, $B$ et $C$ d'affixes respectives $z_A=-\\ii$, $z_B=-1+2\\ii$ et $z_C=2+3\\ii$.",
    "q": [
     {
      "t": "Placer les points $A$, $B$ et $C$ dans le repère $\\Ouv$. Déterminer la nature du triangle $ABC$.",
      "p": "0,75",
      "i": "tri",
      "s": "$\\dfrac{z_C-z_B}{z_A-z_B}=\\dfrac{3+\\ii}{1-3\\ii}=\\ii$ : $ABC$ est rectangle isocèle en $B$."
     },
     {
      "t": "Placer le point $D$ d'affixe $z_D=3$ et préciser la nature du quadrilatère $ABCD$.",
      "p": "0,5",
      "i": "par",
      "s": "$z_A+z_C=2+2\\ii$ et $z_B+z_D=2+2\\ii$ : les diagonales ont le même milieu, $ABCD$ est un parallélogramme. Avec $ABC$ rectangle isocèle en $B$, c'est un <b>carré</b>."
     }
    ]
   },
   {
    "t": "Pour tout nombre complexe $z\\neq2+3\\ii$, on pose $f(z)=\\dfrac{z+\\ii}{z-2-3\\ii}$.",
    "q": [
     {
      "t": "Déterminer et construire l'ensemble $\\Gamma_1$ des points $M$ d'affixe $z$ tels que $\\abs{f(z)}=1$.",
      "p": "0,5",
      "i": "med",
      "s": "$|f(z)|=\\dfrac{MA}{MC}=1$ : $\\Gamma_1$ est la médiatrice de $[AC]$, d'équation $x+2y=3$."
     },
     {
      "t": "Déterminer et construire l'ensemble $\\Gamma_2$ des points $M$ d'affixe $z$ tels que $\\arg\\left[f(z)\\right]=\\dfrac\\pi2\\ [\\pi]$.",
      "p": "0,5",
      "i": "cer",
      "s": "$\\arg f(z)=(\\vv{MC}\\pv\\vv{MA})=\\frac\\pi2\\ [\\pi]$ : $\\Gamma_2$ est le cercle de diamètre $[AC]$ privé de $A$ et $C$. Centre d'affixe $1+\\ii$, rayon $\\frac{|2+4\\ii|}2=\\sqrt5$."
     },
     {
      "t": "Justifier que les ensembles $\\Gamma_1$ et $\\Gamma_2$ passent par les points $B$ et $D$.",
      "p": "0,25",
      "i": "med",
      "s": "$ABCD$ est un carré : $BA=BC$ et $DA=DC$, donc $B$ et $D$ sont sur $\\Gamma_1$. Les angles en $B$ et $D$ sont droits, donc $B$ et $D$ sont sur $\\Gamma_2$."
     }
    ]
   },
   {
    "t": "Pour tout entier $n\\in\\mathbb N$, on pose $z_n=(z_B-\\ii)^n$. Soit $M_n$ le point d'affixe $z_n$ et $d_n=\\abs{z_n}$.",
    "q": [
     {
      "t": "Déterminer les valeurs de $n$ pour lesquelles $M_n$ appartient à l'axe des abscisses.",
      "p": "0,25",
      "i": "axe",
      "s": "$z_B-\\ii=-1+\\ii=\\sqrt2\\,\\ee^{\\ii\\frac{3\\pi}4}$, donc $\\arg z_n=\\frac{3n\\pi}4$. Il faut $\\frac{3n\\pi}4=k\\pi$ : $n$ est un multiple de $4$."
     },
     {
      "t": "Montrer que $(d_n)$ est une suite géométrique et en déduire que $OM_n=\\left(\\sqrt2\\right)^n$.",
      "p": "0,5",
      "i": "geo",
      "s": "$d_{n+1}=|-1+\\ii|\\,d_n=\\sqrt2\\,d_n$ : suite géométrique de raison $\\sqrt2$, avec $d_0=1$. Donc $OM_n=d_n=\\left(\\sqrt2\\right)^n$."
     },
     {
      "t": "Exprimer en fonction de $n$ la valeur de la somme $L_n=OM_1+OM_2+\\cdots+OM_n$, où $n\\in\\mathbb N^*$.",
      "p": "0,25",
      "i": "geo",
      "s": "$n$ termes, premier terme $\\sqrt2$ : $L_n=\\sqrt2\\times\\dfrac{\\left(\\sqrt2\\right)^n-1}{\\sqrt2-1}$."
     }
    ]
   }
  ],
  "note": "",
  "fig": {
   "P": {
    "A": [
     0,
     -1
    ],
    "B": [
     -1,
     2
    ],
    "C": [
     2,
     3
    ],
    "D": [
     3,
     0
    ]
   },
   "L": [
    [
     1,
     2,
     3,
     "Γ₁"
    ]
   ],
   "C": [
    [
     1,
     1,
     2.23607,
     "Γ₂"
    ]
   ],
   "x": "AC"
  }
 },
 {
  "y": 2020,
  "ex": "2",
  "pts": "6 points",
  "intro": "",
  "q": [
   {
    "t": "Pour tout nombre complexe $z$, on pose $P(z)=z^3-(7+7\\ii)z^2+(-2+30\\ii)z+32-16\\ii$.",
    "q": [
     {
      "t": "Calculer $P(2\\ii)$.",
      "i": "horner",
      "s": "Par Horner avec $2\\ii$ : $1$ ; $-7-5\\ii$ ; $8+16\\ii$ ; $0$. Donc $P(2\\ii)=0$."
     },
     {
      "t": "Déterminer les nombres complexes $a$ et $b$ tels que, pour tout $z$, on a : $P(z)=(z-2\\ii)(z^2+az+b)$.",
      "i": "horner",
      "s": "D'après le même tableau : $a=-7-5\\ii$ et $b=8+16\\ii$."
     },
     {
      "t": "Résoudre, dans l'ensemble des nombres complexes, l'équation $P(z)=0$.",
      "i": "p3",
      "s": "$z=2\\ii$ ou $z^2-(7+5\\ii)z+8+16\\ii=0$. $\\Delta=24+70\\ii-32-64\\ii=-8+6\\ii=(1+3\\ii)^2$. $z=\\dfrac{7+5\\ii\\pm(1+3\\ii)}2$, donc $S=\\{2\\ii\\pv3+\\ii\\pv4+4\\ii\\}$."
     }
    ]
   },
   {
    "t": "Dans le plan complexe muni d'un repère orthonormé direct $\\Ouv$, on considère les points $A$, $B$ et $C$ d'affixes respectives $z_A=3+\\ii$, $z_B=2\\ii$, $z_C=4+4\\ii$.",
    "q": [
     {
      "t": "Placer les points $A$, $B$ et $C$ dans le repère $\\Ouv$.",
      "i": "pla",
      "s": "$A(3\\pv1)$, $B(0\\pv2)$, $C(4\\pv4)$. Voir la figure."
     },
     {
      "t": "Déterminer la nature du triangle $ABC$.",
      "i": "tri",
      "s": "$\\dfrac{z_A-z_B}{z_A-z_C}=\\dfrac{3-\\ii}{-1-3\\ii}=\\ii$ : $AB=AC$ et l'angle en $A$ est droit. $ABC$ est rectangle isocèle en $A$."
     },
     {
      "t": "Déterminer l'affixe $z_D$ du point $D$ tel que $ABDC$ soit un parallélogramme. Placer $D$.",
      "i": "par",
      "s": "$z_D=z_B+z_C-z_A=2\\ii+4+4\\ii-3-\\ii=1+5\\ii$."
     }
    ]
   },
   {
    "t": "Pour tout nombre complexe $z\\neq3+\\ii$, on pose $f(z)=\\dfrac{z-2\\ii}{z-4-4\\ii}$.",
    "q": [
     {
      "t": "Vérifier que $f(z_A)=-\\ii$ et interpréter graphiquement.",
      "i": "tri",
      "s": "$f(z_A)=\\ii$ (le sujet imprime $-\\ii$). Donc $AB=AC$ et $(AB)\\perp(AC)$ : on retrouve le triangle rectangle isocèle en $A$."
     },
     {
      "t": "Déterminer et construire l'ensemble $\\Gamma_1$ des points $M$ du plan d'affixe $z$ tels que $\\abs{f(z)}=1$.",
      "i": "med",
      "s": "$|f(z)|=\\dfrac{MB}{MC}=1$ : $\\Gamma_1$ est la médiatrice de $[BC]$, d'équation $2x+y=7$. Elle passe par $A$."
     },
     {
      "t": "Déterminer et construire l'ensemble $\\Gamma_2$ des points $M$ du plan d'affixe $z$ tels que $\\abs{f(z)-1}=\\sqrt2$.",
      "i": "ray",
      "s": "$f(z)-1=\\dfrac{4+2\\ii}{z-4-4\\ii}$, donc $\\dfrac{2\\sqrt5}{MC}=\\sqrt2$ et $MC=\\sqrt{10}$. $\\Gamma_2$ est le cercle de centre $C$ et de rayon $\\sqrt{10}$. Il passe par $A$ et $D$."
     }
    ]
   },
   {
    "t": "On pose $z_0=f(6)$ et, pour tout entier naturel $n$, on note $z_n=z_0^n$.",
    "q": [
     {
      "t": "Écrire $z_0$ sous forme algébrique, puis vérifier que $z_n=\\left(\\sqrt2\\right)^n\\ee^{\\ii\\frac{n\\pi}4}$.",
      "i": "exp",
      "s": "$z_0=\\dfrac{6-2\\ii}{2-4\\ii}=\\dfrac{(6-2\\ii)(2+4\\ii)}{20}=1+\\ii=\\sqrt2\\,\\ee^{\\ii\\frac\\pi4}$, donc $z_n=\\left(\\sqrt2\\right)^n\\ee^{\\ii\\frac{n\\pi}4}$."
     },
     {
      "t": "Déterminer la plus petite valeur de l'entier naturel $n$ telle que $\\abs{z_n}\\geq2020$.",
      "i": "log",
      "s": "$2^{\\frac n2}\\geq2020\\iff n\\geq\\dfrac{2\\ln2020}{\\ln2}\\approx21{,}96$ : $n=22$."
     },
     {
      "t": "Vérifier que le point d'affixe $z_{2020}$ appartient à l'axe des abscisses.",
      "i": "axe",
      "s": "$\\arg z_{2020}=\\dfrac{2020\\pi}4=505\\pi$ : $z_{2020}$ est réel, le point est sur l'axe des abscisses."
     }
    ]
   }
  ],
  "note": "question 3., lire « $z\\neq4+4\\ii$ » et, en 3.a), $f(z_A)=\\ii$.",
  "fig": {
   "P": {
    "A": [
     3,
     1
    ],
    "B": [
     0,
     2
    ],
    "C": [
     4,
     4
    ],
    "D": [
     1,
     5
    ]
   },
   "L": [
    [
     2,
     1,
     7,
     "Γ₁"
    ]
   ],
   "C": [
    [
     4,
     4,
     3.16228,
     "Γ₂"
    ]
   ],
   "x": ""
  }
 },
 {
  "y": 2019,
  "ex": "2",
  "pts": "5 points",
  "intro": "",
  "q": [
   {
    "t": "",
    "q": [
     {
      "t": "Déterminer les racines carrées du nombre complexe $-3+4\\ii$.",
      "i": "carre",
      "s": "$|-3+4\\ii|=5$ : $x^2=1$, $y^2=4$ et $xy>0$. Les racines carrées sont $1+2\\ii$ et $-1-2\\ii$."
     },
     {
      "t": "En déduire les solutions, dans $\\CC$, de l'équation $z^2+(3-6\\ii)z-6-10\\ii=0$.",
      "i": "p3",
      "s": "$\\Delta=(3-6\\ii)^2+24+40\\ii=-3+4\\ii=(1+2\\ii)^2$. $z=\\dfrac{-3+6\\ii\\pm(1+2\\ii)}2$, donc $S=\\{-1+4\\ii\\pv-2+2\\ii\\}$."
     }
    ]
   },
   {
    "t": "Dans le plan complexe muni d'un repère orthonormé $\\Ouv$, on considère les points $A$, $B$ et $C$ d'affixes respectives $z_A=-2+2\\ii$, $z_B=\\ii$ et $z_C=-1+4\\ii$.",
    "q": [
     {
      "t": "Placer les points $A$, $B$ et $C$.",
      "i": "pla",
      "s": "$A(-2\\pv2)$, $B(0\\pv1)$, $C(-1\\pv4)$. Voir la figure."
     },
     {
      "t": "Déterminer la nature du triangle $ABC$.",
      "i": "tri",
      "s": "$\\dfrac{z_C-z_A}{z_B-z_A}=\\dfrac{1+2\\ii}{2-\\ii}=\\ii$ : $ABC$ est rectangle isocèle en $A$."
     },
     {
      "t": "Déterminer l'affixe du point $D$ tel que $ABDC$ soit un parallélogramme.",
      "i": "par",
      "s": "$z_D=z_B+z_C-z_A=\\ii-1+4\\ii+2-2\\ii=1+3\\ii$."
     }
    ]
   },
   {
    "t": "Pour tout nombre complexe $z\\neq\\ii$, on pose $f(z)=\\dfrac{z+1-4\\ii}{z-\\ii}$.",
    "q": [
     {
      "t": "Déterminer et construire l'ensemble $\\Gamma_1$ des points $M$ d'affixe $z$ tels que $\\abs{f(z)}=1$.",
      "i": "med",
      "s": "$|f(z)|=\\dfrac{MC}{MB}=1$ : $\\Gamma_1$ est la médiatrice de $[BC]$, d'équation $x-3y+8=0$. Elle passe par $A$."
     },
     {
      "t": "Déterminer et construire l'ensemble $\\Gamma_2$ des points $M$ d'affixe $z$ tels que $f(z)$ soit imaginaire pur.",
      "i": "cer",
      "s": "$M=C$ ou $(\\vv{MB}\\pv\\vv{MC})=\\frac\\pi2\\ [\\pi]$ : $\\Gamma_2$ est le cercle de diamètre $[BC]$ privé de $B$. Centre d'affixe $-\\frac12+\\frac52\\ii$, rayon $\\frac{\\sqrt{10}}2$."
     },
     {
      "t": "Déterminer et construire l'ensemble $\\Gamma_3$ des points $M$ du plan d'affixe $z$ tels que $\\abs{f(z)-1}=\\sqrt2$.",
      "i": "ray",
      "s": "$f(z)-1=\\dfrac{1-3\\ii}{z-\\ii}$, donc $\\dfrac{\\sqrt{10}}{MB}=\\sqrt2$ et $MB=\\sqrt5$. $\\Gamma_3$ est le cercle de centre $B$ et de rayon $\\sqrt5$. Il passe par $A$ et $D$."
     }
    ]
   },
   {
    "t": "On pose, pour tout entier $n\\geq1$, $z_n=(z_A)^n$.",
    "q": [
     {
      "t": "Écrire $z_n$ sous forme trigonométrique.",
      "i": "exp",
      "s": "$z_A=2\\sqrt2\\left(\\cos\\frac{3\\pi}4+\\ii\\sin\\frac{3\\pi}4\\right)$, donc $z_n=\\left(2\\sqrt2\\right)^n\\left(\\cos\\frac{3n\\pi}4+\\ii\\sin\\frac{3n\\pi}4\\right)$."
     },
     {
      "t": "Déterminer la longueur du segment $[OM_{2019}]$, où $M_{2019}$ est le point d'affixe $z_{2019}$.",
      "i": "pui",
      "s": "$OM_{2019}=|z_{2019}|=\\left(2\\sqrt2\\right)^{2019}=2^{3028}\\sqrt2$."
     }
    ]
   }
  ],
  "note": "",
  "fig": {
   "P": {
    "A": [
     -2,
     2
    ],
    "B": [
     0,
     1
    ],
    "C": [
     -1,
     4
    ],
    "D": [
     1,
     3
    ]
   },
   "L": [
    [
     1,
     -3,
     -8,
     "Γ₁"
    ]
   ],
   "C": [
    [
     -0.5,
     2.5,
     1.58114,
     "Γ₂"
    ],
    [
     0,
     1,
     2.23607,
     "Γ₃"
    ]
   ],
   "x": "B"
  }
 },
 {
  "y": 2018,
  "ex": "2",
  "pts": "5 points",
  "intro": "Le plan complexe est muni d'un repère orthonormé $\\Ouv$. Pour tout nombre complexe $z$, on pose $P(z)=z^3-(3+2\\ii)z^2+(3+3\\ii)z-4\\ii$.",
  "q": [
   {
    "t": "",
    "q": [
     {
      "t": "Déterminer les racines carrées du nombre complexe $-8+6\\ii$.",
      "i": "carre",
      "s": "$|-8+6\\ii|=10$ : $x^2=1$, $y^2=9$ et $xy>0$. Les racines carrées sont $1+3\\ii$ et $-1-3\\ii$."
     },
     {
      "t": "Calculer $P(\\ii)$.",
      "i": "horner",
      "s": "$P(\\ii)=-\\ii+3+2\\ii+3\\ii-3-4\\ii=0$."
     },
     {
      "t": "Déterminer les nombres réels $a$ et $b$ tels que, pour tout nombre complexe $z$, on ait : $P(z)=(z-\\ii)(z^2+az+b)$.",
      "i": "horner",
      "s": "Par Horner avec $\\ii$ : $a=-3-\\ii$ et $b=4$. ($a$ n'est pas réel : le sujet aurait dû dire « complexes ».)"
     },
     {
      "t": "En déduire l'ensemble des solutions de l'équation $P(z)=0$.",
      "i": "p3",
      "s": "$z=\\ii$ ou $z^2-(3+\\ii)z+4=0$. $\\Delta=(3+\\ii)^2-16=-8+6\\ii=(1+3\\ii)^2$. Donc $S=\\{\\ii\\pv1-\\ii\\pv2+2\\ii\\}$."
     }
    ]
   },
   {
    "t": "Soient $A$, $B$ et $C$ les points d'affixes respectives $z_A=\\ii$, $z_B=1-\\ii$ et $z_C=2+2\\ii$.",
    "q": [
     {
      "t": "Placer les points $A$, $B$ et $C$.",
      "i": "pla",
      "s": "$A(0\\pv1)$, $B(1\\pv-1)$, $C(2\\pv2)$. Voir la figure."
     },
     {
      "t": "Déterminer la nature du triangle $ABC$.",
      "i": "tri",
      "s": "$\\dfrac{z_C-z_A}{z_B-z_A}=\\dfrac{2+\\ii}{1-2\\ii}=\\ii$ : $ABC$ est rectangle isocèle en $A$."
     },
     {
      "t": "Déterminer l'affixe du point $D$ tel que $ABDC$ soit un parallélogramme.",
      "i": "par",
      "s": "$z_D=z_B+z_C-z_A=1-\\ii+2+2\\ii-\\ii=3$."
     },
     {
      "t": "Déterminer et construire l'ensemble $\\Gamma$ des points $M$ du plan d'affixe $z$ tels que $\\abs{\\dfrac{z-2-2\\ii}{z-\\ii+1}}=1$.",
      "i": "med",
      "s": "Avec le dénominateur corrigé $z-1+\\ii=z-z_B$ : $MC=MB$. $\\Gamma$ est la médiatrice de $[BC]$, d'équation $x+3y=3$. Elle passe par $A$ et $D$."
     }
    ]
   },
   {
    "t": "Pour tout entier naturel $n$, on pose $z_n=(z_C)^n$ et $v_n=\\abs{z_n}$.",
    "q": [
     {
      "t": "Vérifier que $z_C=2\\sqrt2\\,\\ee^{\\ii\\frac\\pi4}$, puis en déduire l'écriture trigonométrique de $z_n$.",
      "i": "exp",
      "s": "$|z_C|=2\\sqrt2$ et $\\cos\\theta=\\sin\\theta=\\frac{\\sqrt2}2$, donc $z_C=2\\sqrt2\\,\\ee^{\\ii\\frac\\pi4}$. $z_n=\\left(2\\sqrt2\\right)^n\\left(\\cos\\frac{n\\pi}4+\\ii\\sin\\frac{n\\pi}4\\right)$."
     },
     {
      "t": "Montrer que $(v_n)$ est une suite géométrique dont on donnera la raison et le premier terme.",
      "i": "geo",
      "s": "$v_{n+1}=|z_C|\\,v_n=2\\sqrt2\\,v_n$ : suite géométrique de raison $2\\sqrt2$ et de premier terme $v_0=1$."
     },
     {
      "t": "Calculer la limite de $(v_n)$ et exprimer en fonction de $n$ la somme $S_n=v_0+v_1+\\cdots+v_n$.",
      "i": "geo",
      "s": "$2\\sqrt2>1$ donc $\\lim v_n=+\\infty$. $S_n=\\dfrac{\\left(2\\sqrt2\\right)^{n+1}-1}{2\\sqrt2-1}$."
     }
    ]
   }
  ],
  "note": "question 1.c), lire « les nombres complexes $a$ et $b$ » ; question 2.d), lire $z-1+\\ii$ au dénominateur.",
  "fig": {
   "P": {
    "A": [
     0,
     1
    ],
    "B": [
     1,
     -1
    ],
    "C": [
     2,
     2
    ],
    "D": [
     3,
     0
    ]
   },
   "L": [
    [
     1,
     3,
     3,
     "Γ"
    ]
   ],
   "C": [],
   "x": ""
  }
 },
 {
  "y": 2017,
  "ex": "2",
  "pts": "5 points",
  "intro": "",
  "q": [
   {
    "t": "Pour tout nombre complexe $z$ on pose $P(z)=z^3-10z^2+36z-40$.",
    "q": [
     {
      "t": "Calculer $P(2)$.",
      "i": "horner",
      "s": "$P(2)=8-40+72-40=0$."
     },
     {
      "t": "Déterminer les réels $a$ et $b$ tels que, pour tout $z$, on a : $P(z)=(z-2)(z^2+az+b)$.",
      "i": "horner",
      "s": "Par Horner avec $2$ : $a=-8$ et $b=20$."
     },
     {
      "t": "Résoudre, dans l'ensemble des nombres complexes, l'équation $P(z)=0$.",
      "i": "p3",
      "s": "$z=2$ ou $z^2-8z+20=0$. $\\Delta=-16=(4\\ii)^2$, donc $S=\\{2\\pv4-2\\ii\\pv4+2\\ii\\}$."
     }
    ]
   },
   {
    "t": "Dans le plan complexe muni du repère orthonormé direct $\\Ouv$, on considère les points $A$, $B$ et $C$ d'affixes respectives $z_A=4-2\\ii$, $z_B=2$ et $z_C=4+2\\ii$.",
    "q": [
     {
      "t": "Placer les points $A$, $B$ et $C$ dans le repère $\\Ouv$.",
      "i": "pla",
      "s": "$A(4\\pv-2)$, $B(2\\pv0)$, $C(4\\pv2)$. Voir la figure."
     },
     {
      "t": "Déterminer la nature du triangle $ABC$.",
      "i": "tri",
      "s": "$\\dfrac{z_C-z_B}{z_A-z_B}=\\dfrac{2+2\\ii}{2-2\\ii}=\\ii$ : $ABC$ est rectangle isocèle en $B$."
     },
     {
      "t": "Déterminer l'affixe $z_D$ du point $D$ tel que $ABCD$ soit un parallélogramme.",
      "i": "par",
      "s": "$z_D=z_A+z_C-z_B=6$."
     }
    ]
   },
   {
    "t": "Pour tout nombre $z\\neq4+2\\ii$, on pose $f(z)=\\dfrac{z-4+2\\ii}{z-4-2\\ii}$.",
    "q": [
     {
      "t": "Vérifier que $f(z_D)=\\ii$ et interpréter graphiquement.",
      "i": "tri",
      "s": "$f(6)=\\dfrac{2+2\\ii}{2-2\\ii}=\\ii$ : $DA=DC$ et l'angle en $D$ est droit. $ACD$ est rectangle isocèle en $D$, et $ABCD$ est un carré."
     },
     {
      "t": "Déterminer et construire $\\Gamma_1$, l'ensemble des points $M$ du plan d'affixe $z$ tels que $\\abs{f(z)}=1$.",
      "i": "med",
      "s": "$|f(z)|=\\dfrac{MA}{MC}=1$ : $\\Gamma_1$ est la médiatrice de $[AC]$, c'est l'axe des abscisses."
     },
     {
      "t": "Déterminer et construire $\\Gamma_2$, l'ensemble des points $M$ du plan d'affixe $z$ tels que $\\abs{f(z)-1}=\\sqrt2$.",
      "i": "ray",
      "s": "$f(z)-1=\\dfrac{4\\ii}{z-4-2\\ii}$, donc $\\dfrac4{MC}=\\sqrt2$ et $MC=2\\sqrt2$. $\\Gamma_2$ est le cercle de centre $C$ et de rayon $2\\sqrt2$. Il passe par $B$ et $D$."
     }
    ]
   },
   {
    "t": "On pose $z_0=f(2\\ii)$. Pour tout entier naturel $n$, on note $z_n=z_0^n$.",
    "q": [
     {
      "t": "Écrire $z_0$ sous forme algébrique, puis vérifier que $z_0=2\\ee^{-\\ii\\frac\\pi4}$.",
      "i": "exp",
      "s": "$z_0=\\dfrac{-4+4\\ii}{-4}=1-\\ii=\\sqrt2\\,\\ee^{-\\ii\\frac\\pi4}$ (le sujet imprime $2$ au lieu de $\\sqrt2$)."
     },
     {
      "t": "Déterminer la plus petite valeur de l'entier $n$ telle que $z_n\\geq2017$.",
      "i": "log",
      "s": "$|z_n|=2^{\\frac n2}\\geq2017\\iff n\\geq\\dfrac{2\\ln2017}{\\ln2}\\approx21{,}96$ : $n=22$."
     },
     {
      "t": "Vérifier que le point d'affixe $z_{2018}$ appartient à l'axe des imaginaires purs.",
      "i": "axe",
      "s": "$\\arg z_{2018}=-\\dfrac{2018\\pi}4=-504\\pi-\\dfrac\\pi2\\equiv-\\dfrac\\pi2\\ [2\\pi]$ : $z_{2018}$ est imaginaire pur."
     }
    ]
   }
  ],
  "note": "question 4.a), lire $z_0=\\sqrt2\\,\\ee^{-\\ii\\frac\\pi4}$ ; question 4.b), lire $\\abs{z_n}\\geq2017$.",
  "fig": {
   "P": {
    "A": [
     4,
     -2
    ],
    "B": [
     2,
     0
    ],
    "C": [
     4,
     2
    ],
    "D": [
     6,
     0
    ]
   },
   "L": [
    [
     0,
     1,
     0,
     "Γ₁"
    ]
   ],
   "C": [
    [
     4,
     2,
     2.82843,
     "Γ₂"
    ]
   ],
   "x": ""
  }
 }
];
window.INDICES = {
 "carre": "Cherche $\\delta=x+\\ii y$ tel que $\\delta^2=\\Delta$ : écris $x^2+y^2=|\\Delta|$, $x^2-y^2=\\mathrm{Re}(\\Delta)$ et $2xy=\\mathrm{Im}(\\Delta)$.",
 "horner": "Le tableau de Horner donne en même temps la valeur de $P$ et les coefficients $a$ et $b$.",
 "alg": "Développe avec $(a+b)^2=a^2+2ab+b^2$ et n'oublie pas $\\ii^2=-1$.",
 "p3": "Un produit est nul si l'un des facteurs est nul. Pour le second degré, une racine carrée de $\\Delta$ est à chercher dans la question précédente.",
 "par": "$ABCD$ parallélogramme : $\\vv{AB}=\\vv{DC}$, donc $z_D=z_A+z_C-z_B$. Pour $ABDC$ : $z_D=z_B+z_C-z_A$.",
 "tri": "Calcule le quotient $Z$ de deux côtés issus du même sommet. $|Z|$ compare les longueurs, $\\arg Z$ donne l'angle. Si $Z=\\pm\\ii$ : rectangle isocèle.",
 "med": "$|z-a|$ est la distance $MA$. Une égalité de deux distances donne une médiatrice.",
 "cer": "$\\frac{z-b}{z-a}$ imaginaire pur (ou argument $\\frac\\pi2\\ [\\pi]$) : l'angle en $M$ est droit, donc un cercle de diamètre $[AB]$. Pense aux points à enlever.",
 "ray": "Mets $f(z)-1$ au même dénominateur : le numérateur devient une constante. Tu obtiens une distance constante.",
 "exp": "Calcule d'abord le module, puis cherche $\\theta$ avec les signes de $\\cos\\theta$ et $\\sin\\theta$.",
 "pui": "$|z^n|=|z|^n$ et $\\arg(z^n)=n\\arg z$.",
 "log": "Écris $|z|^n$ avec une puissance de $2$, puis utilise $\\ln$.",
 "axe": "$M$ est sur l'axe des abscisses si $z$ est réel : $\\arg z=k\\pi$. Sur l'axe des ordonnées : $\\arg z=\\frac\\pi2+k\\pi$.",
 "geo": "$v_{n+1}=q\\,v_n$ : cherche $q$. La somme de $N$ termes est $\\text{premier}\\times\\frac{1-q^N}{1-q}$.",
 "pla": "L'affixe $x+\\ii y$ correspond au point de coordonnées $(x\\pv y)$."
};
