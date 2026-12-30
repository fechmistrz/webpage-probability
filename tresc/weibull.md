---
title: Rozkład Weibulla
opis: Czas życia, przy którym ryzyko awarii zmienia się z wiekiem jak potęga.
---

Rozkład z 1951 roku: zużyte żarówki. Dla $\lambda,k>0$ i $x>0$:

$$f(x)=\frac k\lambda\left(\frac x\lambda\right)^{k-1}e^{-(x/\lambda)^k},\qquad F(x)=1-e^{-(x/\lambda)^k}$$

<figure class="wykres" data-rozklad="weibull"></figure>

## Skąd się bierze

[Wykładniczy](wykladniczy.html) opisuje żarówkę, która się nie starzeje: ryzyko przepalenia w następnej chwili jest stałe. Weibull pozwala ryzyku zmieniać się z wiekiem jak potęga:

$$h(x)=\frac{f(x)}{1-F(x)}=\frac k\lambda\left(\frac x\lambda\right)^{k-1}.$$

Dla $k>1$ żarówki się zużywają, dla $k<1$ psują się głównie wadliwe na początku, a dla $k=1$ wracamy do braku pamięci.

<details><summary>Od ryzyka do dystrybuanty</summary>

Ponieważ $h=-\big(\log(1-F)\big)'$, więc

$$1-F(x)=\exp\left(-\int_0^xh(y)\,\mathrm dy\right)=e^{-(x/\lambda)^k}.$$

Różniczkując $F$, dostajemy gęstość.

</details>

**Najsłabsze ogniwo.** Łańcuch pęka tam, gdzie najsłabszy. Minimum $n$ niezależnych Weibulli jest znowu Weibulla z tym samym $k$ i skalą $\lambda n^{-1/k}$, bo $P(\min>x)=e^{-n(x/\lambda)^k}$. Rozkład Weibulla jest też jednym z trzech możliwych rozkładów granicznych dla minimów.

## Wzory

**Momenty**

$$\mathbb{E}X^n=\lambda^n\,\Gamma\left(1+\frac nk\right)$$

<details><summary>Wyprowadzenie</summary>

Zmienna $E=(X/\lambda)^k$ jest wykładnicza ze średnią $1$, bo $P(E>y)=P(X>\lambda y^{1/k})=e^{-y}$. Zatem $X=\lambda E^{1/k}$ i

$$\mathbb{E}X^n=\lambda^n\int_0^\infty y^{n/k}e^{-y}\,\mathrm dy=\lambda^n\,\Gamma\left(1+\frac nk\right).$$

</details>

**Miary.** Niech $\Gamma_n=\Gamma(1+\frac nk)$, $\mu=\mathbb{E}X$, $\sigma^2=\mathbb{V}X$.

$$\mu=\lambda\Gamma_1,\qquad \sigma^2=\lambda^2\Gamma_2-\mu^2$$

$$\gamma=\frac{\lambda^3\Gamma_3-3\mu\sigma^2-\mu^3}{\sigma^3},\qquad \kappa=\frac{\lambda^4\Gamma_4-4\gamma\sigma^3\mu-6\mu^2\sigma^2-\mu^4}{\sigma^4}-3$$

<details><summary>Wyprowadzenie</summary>

Rozwijamy $X=\mu+(X-\mu)$ i bierzemy wartości oczekiwane. Składniki z pierwszą potęgą $X-\mu$ znikają:

$$\mathbb{E}X^3=\mu^3+3\mu\sigma^2+\mu_3,\qquad \mathbb{E}X^4=\mu^4+6\mu^2\sigma^2+4\mu\mu_3+\mu_4.$$

Wyznaczamy $\mu_3=\gamma\sigma^3$ i $\mu_4=(\kappa+3)\sigma^4$, podstawiając $\mathbb{E}X^n=\lambda^n\Gamma_n$.

</details>

Skośność i kurtoza zależą tylko od $k$. Dla $k\approx3{,}6$ skośność znika i rozkład z wyglądu przypomina [normalny](normalny.html).

## Związki

- $k=1$: [wykładniczy](wykladniczy.html) ze średnią $\lambda$.
- $k=2$: rozkład Rayleigha, czyli długość wektora o dwóch niezależnych współrzędnych $\mathcal N(0,\lambda^2/2)$. Kwadrat takiej długości to przeskalowany [chi-kwadrat](chi-kwadrat.html).
- $\log X$ ma rozkład Gumbela (w wersji dla minimów).

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Weibull_distribution) · [MathWorld](https://mathworld.wolfram.com/WeibullDistribution.html) · [Encyclopedia of Mathematics](https://encyclopediaofmath.org/wiki/Weibull_distribution) · [NIST](https://www.itl.nist.gov/div898/handbook/eda/section3/eda3668.htm) · [Random](https://www.randomservices.org/random/special/Weibull.html)
