---
title: Rozkład jednostajny
opis: Punkt wybrany na ślepo z odcinka.
---

Na $[a,b]$ lub innym zbiorze mierzalnym o skończonej, dodatniej mierze.

$$f(x)=\frac1{b-a},\qquad F(x)=\frac{x-a}{b-a},\qquad x\in[a,b]$$

<figure class="wykres" data-rozklad="jednostajny"></figure>

## Skąd się bierze

Szansa trafienia w podzbiór zależy tylko od jego długości, nie od położenia. To punkt wyjścia do losowania wszystkiego innego: jeśli $U$ jest jednostajna na $[0,1]$, a $F$ jest ciągłą, ściśle rosnącą dystrybuantą, to $F^{-1}(U)$ ma dystrybuantę $F$. I na odwrót, $F(X)$ jest jednostajna.

<details><summary>Dowód</summary>

$P(F^{-1}(U)\le x)=P(U\le F(x))=F(x)$, bo dla jednostajnej na $[0,1]$ jest $P(U\le u)=u$.

</details>

## Wzory

**Funkcja charakterystyczna**

$$\varphi_X(t)=\frac{e^{\mathrm itb}-e^{\mathrm ita}}{\mathrm it(b-a)}$$

<details><summary>Wyprowadzenie</summary>

$\displaystyle\frac1{b-a}\int_a^be^{\mathrm itx}\,\mathrm dx$, a w $t=0$ granica jest równa $1$.

</details>

**Miary**

$$\mathbb{E}X=\frac{a+b}2,\qquad \mathbb{V}X=\frac{(b-a)^2}{12},\qquad \gamma=0,\qquad \kappa=-\frac65$$

<details><summary>Wyprowadzenie</summary>

Przesuwamy środek odcinka do zera i oznaczamy $h=(b-a)/2$. Nieparzyste momenty centralne znikają z symetrii, a parzyste to

$$\mu_{2m}=\frac1{2h}\int_{-h}^hx^{2m}\,\mathrm dx=\frac{h^{2m}}{2m+1}.$$

Stąd $\mu_2=h^2/3$, $\mu_4=h^4/5$ i $\kappa=\dfrac{1/5}{1/9}-3=-\dfrac65$. Czwarty kumulant, przydatny w [wersji dyskretnej](jednostajny-dyskretny.html), to $\mu_4-3\mu_2^2=-\dfrac{2h^4}{15}=-\dfrac{(b-a)^4}{120}$.

</details>

Informacji Fishera o końcach odcinka zwykłym wzorem się nie liczy, bo nośnik zależy od parametru.

## Związki

- $-\frac1\lambda\log U$ jest [wykładnicza](wykladniczy.html).
- $k$-ta co do wielkości z $n$ niezależnych jednostajnych na $[0,1]$ ma [rozkład beta](beta.html). Dla $n=1$ to $\mathrm{Beta}(1,1)$.
- $\operatorname{tg}\big(\pi(U-\frac12)\big)$ ma [rozkład Cauchy’ego](cauchy.html).
- Suma $n$ jednostajnych ma rozkład Irwina–Halla i szybko upodabnia się do [normalnej](normalny.html): kurtoza maleje jak $-\frac6{5n}$.

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Uniform_distribution_(continuous)) · [MathWorld](https://mathworld.wolfram.com/UniformDistribution.html) · [Encyclopedia of Mathematics](https://encyclopediaofmath.org/wiki/Uniform_distribution) · [NIST](https://www.itl.nist.gov/div898/handbook/eda/section3/eda3662.htm) · [Book of Statistical Proofs](https://statproofbook.github.io/D/cuni) · [Random](https://www.randomservices.org/random/special/UniformContinuous.html)
