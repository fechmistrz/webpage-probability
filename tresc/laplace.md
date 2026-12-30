---
title: Rozkład Laplace’a
opis: Różnica dwóch niezależnych zmiennych wykładniczych.
---

Dla $b>0$ i $\mu\in\mathbb R$:

$$f(x)=\frac1{2b}\exp\left(-\frac{|x-\mu|}b\right)$$

$$F(x)=\begin{cases}\frac12\exp\frac{x-\mu}b&\text{dla }x<\mu,\\[2pt]1-\frac12\exp\big(-\frac{x-\mu}b\big)&\text{dla }x\ge\mu.\end{cases}$$

<figure class="wykres" data-rozklad="laplace"></figure>

## Skąd się bierze

Dwie osoby czekają, każda na swój autobus, niezależnie i bez pamięci, ze średnim czasem $b$. Różnica ich czasów oczekiwania ma rozkład Laplace’a z $\mu=0$. Innymi słowy, to różnica dwóch niezależnych [wykładniczych](wykladniczy.html) z $\lambda=1/b$, a z wyglądu dwa rozkłady wykładnicze sklejone plecami.

<details><summary>Dowód</summary>

Niech $z\ge0$. Żeby różnica $X-Y$ wyniosła $z$, musi być $X=Y+z$:

$$\int_0^\infty\lambda e^{-\lambda(y+z)}\cdot\lambda e^{-\lambda y}\,\mathrm dy=\lambda^2e^{-\lambda z}\cdot\frac1{2\lambda}=\frac\lambda2e^{-\lambda z}.$$

Dla $z<0$ korzystamy z symetrii.

Bez rachunków: ktoś doczeka się pierwszy, a z braku pamięci drugi czeka od tej chwili kolejny czas wykładniczy. Kto był pierwszy, rozstrzyga rzut monetą, a więc znak jest losowy.

</details>

## Wzory

**Funkcja charakterystyczna**

$$\varphi_X(t)=\frac{e^{\mathrm i\mu t}}{1+b^2t^2}$$

<details><summary>Wyprowadzenie</summary>

Dla różnicy wykładniczych: $\dfrac1{1-\mathrm ibt}\cdot\dfrac1{1+\mathrm ibt}=\dfrac1{1+b^2t^2}$.

</details>

**Miary**

$$\mathbb{E}X=\mu,\qquad \mathbb{V}X=2b^2,\qquad \gamma=0,\qquad \kappa=3$$

<details><summary>Wyprowadzenie</summary>

[Kumulanty](podstawy.html#kumulanty) rozkładu wykładniczego to $(n-1)!\,b^n$. W różnicy parzyste się podwajają, a nieparzyste skracają: $c_2=2b^2$, $c_3=0$, $c_4=2\cdot3!\,b^4=12b^4$. Stąd $\kappa=12/4=3$.

</details>

**Informacja Fishera**

$$\mathcal I(\mu)=\mathcal I(b)=\frac1{b^2}$$

<details><summary>Wyprowadzenie</summary>

$\partial_\mu\log f=\frac1b\operatorname{sgn}(X-\mu)$, a znak jest równy $\pm1$ z równym prawdopodobieństwem, więc wariancja to $1/b^2$.

$\partial_b\log f=-\frac1b+\frac{|X-\mu|}{b^2}$, a $|X-\mu|$ jest wykładnicza o wariancji $b^2$, więc wariancja to $b^2/b^4$.

(W punkcie $x=\mu$ pochodnej po $\mu$ nie ma, ale to zbiór miary zero.)

</details>

## Związki

- $|X-\mu|$ jest [wykładnicza](wykladniczy.html) ze średnią $b$.
- [Normalny](normalny.html) o losowej wariancji: jeśli $E$ jest wykładnicza z $\lambda=1$, a $Z\sim\mathcal N(0,1)$ niezależna, to $b\sqrt{2E}\,Z$ jest Laplace’a.
- Najlepszym (w sensie największej wiarogodności) oszacowaniem $\mu$ jest mediana próby, a nie średnia, bo minimalizuje się sumę modułów zamiast kwadratów.
- Dyskretny kuzyn: [Skellam](skellam.html).

<details><summary>Dowód wzoru z losową wariancją</summary>

Warunkujemy po $E$: $\mathbb{E}\exp\big(\mathrm itb\sqrt{2E}\,Z\big)=\mathbb{E}\,e^{-b^2t^2E}=\dfrac1{1+b^2t^2}$.

</details>

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Laplace_distribution) · [MathWorld](https://mathworld.wolfram.com/LaplaceDistribution.html) · [Encyclopedia of Mathematics](https://encyclopediaofmath.org/wiki/Laplace_distribution) · [NIST](https://www.itl.nist.gov/div898/handbook/eda/section3/eda366c.htm) · [Random](https://www.randomservices.org/random/special/Laplace.html)
