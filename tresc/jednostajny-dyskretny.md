---
title: Rozkład jednostajny dyskretny
opis: Każda liczba całkowita z przedziału jest równie prawdopodobna.
---

Jednostajny na $[a,b]\cap\mathbb Z$, gdzie $n=b-a+1$ jest liczbą możliwych wyników.

$$P(X=k)=\frac1n,\qquad k=a,a+1,\dots,b$$

<figure class="wykres" data-rozklad="jednostajny-dyskretny"></figure>

## Skąd się bierze

Z symetrii: żaden wynik nie jest wyróżniony. Uczciwa kość to $a=1$, $b=6$. Spośród rozkładów na $n$ punktach ten ma największą entropię, równą $\log n$, czyli zakłada najmniej.

## Wzory

**Funkcja charakterystyczna**

$$\varphi_X(t)=\frac{e^{\mathrm iat}-e^{\mathrm i(b+1)t}}{n(1-e^{\mathrm it})}$$

<details><summary>Wyprowadzenie</summary>

Suma ciągu geometrycznego: $\displaystyle\frac1n\sum_{k=a}^be^{\mathrm itk}=\frac{e^{\mathrm iat}}n\cdot\frac{1-e^{\mathrm itn}}{1-e^{\mathrm it}}$. Dla $t\in2\pi\mathbb Z$ wzór rozumiemy jako granicę, równą $1$.

</details>

**Miary**

$$\mathbb{E}X=\frac{a+b}2,\qquad \mathbb{V}X=\frac{n^2-1}{12},\qquad \gamma=0,\qquad \kappa=-\frac{6(n^2+1)}{5(n^2-1)}$$

<details><summary>Wyprowadzenie</summary>

Wartość oczekiwana i zerowa skośność wynikają z symetrii względem środka przedziału.

Resztę można wyliczyć bez sumowania potęg. Dodajmy do $X$ niezależną zmienną $U$, [jednostajną](jednostajny.html) na $[0,1)$. Suma $X+U$ jest jednostajna na $[a,a+n)$, czyli ma rozkład zmiennej $a+nU$. [Kumulanty](podstawy.html#kumulanty) się dodają, więc dla $m\ge2$

$$c_m(X)+c_m(U)=n^mc_m(U)\quad\Longrightarrow\quad c_m(X)=(n^m-1)\,c_m(U).$$

Dla $U$ mamy $c_2=\frac1{12}$ i $c_4=-\frac1{120}$. Zatem

$$\mathbb{V}X=\frac{n^2-1}{12},\qquad \kappa=\frac{c_4(X)}{c_2(X)^2}=-\frac{n^4-1}{120}\cdot\frac{144}{(n^2-1)^2}=-\frac{6(n^2+1)}{5(n^2-1)}.$$

</details>

## Związki

- Dla $n\to\infty$ zmienna $(X-a)/n$ zbiega do [jednostajnej](jednostajny.html) na $[0,1]$, a kurtoza do $-6/5$.
- Dla $n=2$ to rzut symetryczną monetą. Kurtoza $-2$ jest wtedy najmniejsza możliwa dla jakiegokolwiek rozkładu.
- Jednostajny na $\{0,\dots,n\}$ to [beta-dwumianowy](beta-dwumianowy.html) z $\alpha=\beta=1$.

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Discrete_uniform_distribution) · [Book of Statistical Proofs](https://statproofbook.github.io/D/duni) · [Random](https://www.randomservices.org/random/special/UniformDiscrete.html)
