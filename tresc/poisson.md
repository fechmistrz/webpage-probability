---
title: Rozkład Poissona
opis: Liczba zdarzeń w przedziale, gdy znana jest ich średnia, a zdarzenia są niezależne.
---

Opisuje prawdopodobieństwo wystąpienia danej liczby wydarzeń w przedziale, gdy znana jest ich średnia $\lambda>0$, a wystąpienia nie zależą od czasu, który upłynął od poprzedniego.

$$P(X=k)=\frac{\lambda^k}{k!}e^{-\lambda},\qquad k=0,1,2,\dots$$

<figure class="wykres" data-rozklad="poisson"></figure>

## Skąd się bierze

**Z rzadkich zdarzeń.** Dzielimy godzinę na $n$ krótkich chwil. W każdej zdarzenie zachodzi z prawdopodobieństwem $\lambda/n$, niezależnie od innych. Liczba zdarzeń jest [dwumianowa](dwumianowy.html), a przy $n\to\infty$ poissonowska.

<details><summary>Granica</summary>

$$\binom nk\left(\frac\lambda n\right)^k\left(1-\frac\lambda n\right)^{n-k}=\frac{\lambda^k}{k!}\cdot\underbrace{\frac{n(n-1)\cdots(n-k+1)}{n^k}}_{\to1}\cdot\underbrace{\left(1-\frac\lambda n\right)^n}_{\to e^{-\lambda}}\cdot\underbrace{\left(1-\frac\lambda n\right)^{-k}}_{\to1}.$$

</details>

**Z oczekiwania.** Jeśli odstępy między zdarzeniami są niezależne i [wykładnicze](wykladniczy.html) z parametrem $\lambda$, to liczba zdarzeń do chwili $1$ jest Poissona.

<details><summary>Dowód</summary>

Chwila $k$-tego zdarzenia $T_k$ ma [rozkład gamma](gamma.html) z parametrami $k,\lambda$. Zdarzeń jest dokładnie $k$, gdy $T_k\le1<T_{k+1}$. Przy $T_k=x$ następny odstęp musi przekroczyć $1-x$, więc

$$P(X=k)=\int_0^1\frac{\lambda^kx^{k-1}e^{-\lambda x}}{(k-1)!}\,e^{-\lambda(1-x)}\,\mathrm dx=\frac{\lambda^ke^{-\lambda}}{(k-1)!}\int_0^1x^{k-1}\,\mathrm dx=\frac{\lambda^ke^{-\lambda}}{k!}.$$

Dla $k=0$ mamy $P(T_1>1)=e^{-\lambda}$.

</details>

## Wzory

**Funkcja charakterystyczna**

$$\varphi_X(t)=\exp\big(\lambda(e^{\mathrm it}-1)\big)$$

<details><summary>Wyprowadzenie</summary>

Szereg dla funkcji wykładniczej: $\displaystyle\sum_k\frac{\lambda^ke^{\mathrm itk}}{k!}e^{-\lambda}=e^{-\lambda}\exp(\lambda e^{\mathrm it}).$

</details>

**Miary**

$$\mathbb{E}X=\lambda,\qquad \mathbb{V}X=\lambda,\qquad \gamma=\lambda^{-1/2},\qquad \kappa=\lambda^{-1}$$

<details><summary>Wyprowadzenie</summary>

$K(t)=\lambda(e^t-1)$, a każda pochodna $e^t$ w zerze jest jedynką. Wszystkie [kumulanty](podstawy.html#kumulanty) są więc równe $\lambda$, skąd $\gamma=\lambda/\lambda^{3/2}$ i $\kappa=\lambda/\lambda^2$.

</details>

**Informacja Fishera** o $\lambda$

$$\mathcal I(\lambda)=\frac1\lambda$$

<details><summary>Wyprowadzenie</summary>

$\partial_\lambda\log f=X/\lambda-1$, a wariancja tego wyrażenia to $\lambda/\lambda^2$.

</details>

## Związki

- Suma niezależnych Poissona z $\lambda_1,\lambda_2$ jest Poissona z $\lambda_1+\lambda_2$ (kumulanty się dodają). Różnica to [Skellam](skellam.html).
- Pod warunkiem $X_1+X_2=n$ zmienna $X_1$ jest [dwumianowa](dwumianowy.html) z $p=\lambda_1/(\lambda_1+\lambda_2)$.
- Losowa $\lambda$ z [rozkładu gamma](gamma.html) daje [ujemny dwumianowy](ujemny-dwumianowy.html), a losowa $\lambda$ z dodaną stałą [Delaporte’a](delaporte.html).
- Dla $\lambda\to\infty$ zmienna $(X-\lambda)/\sqrt\lambda$ zbiega do [normalnej](normalny.html).
- Drzewo, w którym każdy ma poissonowską liczbę dzieci, ma wielkość z [rozkładu Borela](borel.html).

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Poisson_distribution) · [MathWorld](https://mathworld.wolfram.com/PoissonDistribution.html) · [Encyclopedia of Mathematics](https://encyclopediaofmath.org/wiki/Poisson_distribution) · [NIST](https://www.itl.nist.gov/div898/handbook/eda/section3/eda366j.htm) · [Book of Statistical Proofs](https://statproofbook.github.io/D/poiss) · [Random](https://www.randomservices.org/random/poisson/Poisson.html)
