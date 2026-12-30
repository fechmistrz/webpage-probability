---
title: Rozkład wykładniczy
opis: Czas oczekiwania pozbawiony pamięci.
---

Pozbawiony pamięci. Dla $\lambda>0$ i $x\ge0$:

$$f(x)=\lambda e^{-\lambda x},\qquad F(x)=1-e^{-\lambda x}$$

<figure class="wykres" data-rozklad="wykladniczy"></figure>

## Skąd się bierze

To czas oczekiwania na coś, co się nie starzeje: rozpad atomu, telefon w centrali. Skoro czekaliśmy już $s$, to dalsze czekanie wygląda tak samo jak na początku:

$$P(X>s+t\mid X>s)=P(X>t).$$

Żaden inny rozkład ciągły na półprostej tego nie ma.

<details><summary>Dowód</summary>

Dla $G(t)=P(X>t)$ brak pamięci to równanie Cauchy’ego $G(s+t)=G(s)G(t)$. Funkcja $G$ jest nierosnąca, a jedyne monotoniczne rozwiązania z wartościami w $(0,1)$ to $G(t)=e^{-\lambda t}$ dla pewnej $\lambda>0$.

</details>

## Wzory

**Momenty i funkcja charakterystyczna**

$$\mathbb{E}X^n=\frac{n!}{\lambda^n},\qquad \varphi_X(t)=\frac\lambda{\lambda-\mathrm it}$$

<details><summary>Wyprowadzenie</summary>

$$\int_0^\infty x^n\lambda e^{-\lambda x}\,\mathrm dx=\frac{\Gamma(n+1)}{\lambda^n}=\frac{n!}{\lambda^n},\qquad \int_0^\infty\lambda e^{-(\lambda-\mathrm it)x}\,\mathrm dx=\frac\lambda{\lambda-\mathrm it}.$$

</details>

**Miary**

$$\mathbb{E}X=\frac1\lambda,\qquad \mathbb{V}X=\frac1{\lambda^2},\qquad \gamma=2,\qquad \kappa=6$$

<details><summary>Wyprowadzenie</summary>

Dla $t<\lambda$ mamy $K(t)=-\log(1-t/\lambda)=\sum_n\frac{t^n}{n\lambda^n}$, więc [kumulanty](podstawy.html#kumulanty) to $c_n=(n-1)!/\lambda^n$. Stąd $\gamma=2/1^{3/2}$ i $\kappa=6/1^2$. Od $\lambda$ nie zależą, bo zmiana $\lambda$ to tylko zmiana jednostki czasu.

</details>

**Informacja Fishera** o $\lambda$

$$\mathcal I(\lambda)=\frac1{\lambda^2}$$

<details><summary>Wyprowadzenie</summary>

$\partial_\lambda\log f=1/\lambda-X$ ma wariancję $\mathbb{V}X$.

</details>

## Związki

- Minimum niezależnych wykładniczych z $\lambda_1,\dots,\lambda_n$ jest wykładnicze z $\lambda_1+\dots+\lambda_n$, bo $P(\min>t)=\prod e^{-\lambda_it}$. Pierwsza jest $i$-ta z prawdopodobieństwem $\lambda_i/\sum_j\lambda_j$.
- Suma $n$ niezależnych: [gamma](gamma.html). Różnica dwóch: [Laplace](laplace.html). Potęga: [Weibull](weibull.html).
- Liczba zdarzeń w jednostce czasu: [Poisson](poisson.html).
- Wersja dyskretna: [geometryczny](geometryczny.html).

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Exponential_distribution) · [MathWorld](https://mathworld.wolfram.com/ExponentialDistribution.html) · [Encyclopedia of Mathematics](https://encyclopediaofmath.org/wiki/Exponential_distribution) · [NIST](https://www.itl.nist.gov/div898/handbook/eda/section3/eda3667.htm) · [Book of Statistical Proofs](https://statproofbook.github.io/D/exp) · [Random](https://www.randomservices.org/random/poisson/Exponential.html)
