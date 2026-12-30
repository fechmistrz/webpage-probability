---
title: Rozkład chi-kwadrat
opis: Suma kwadratów k niezależnych standardowych zmiennych normalnych.
---

O $k$ stopniach swobody, dla $x>0$:

$$f(x)=\frac{x^{k/2-1}e^{-x/2}}{2^{k/2}\,\Gamma(k/2)}$$

<figure class="wykres" data-rozklad="chi-kwadrat"></figure>

## Skąd się bierze

$X=Z_1^2+\dots+Z_k^2$, gdzie $Z_i\sim\mathcal N(0,1)$ są niezależne: kwadrat odległości od środka tarczy w $k$ wymiarach. Ponieważ sumy kwadratów mierzą rozrzut, pojawia się wszędzie tam, gdzie szacuje się wariancję.

<details><summary>Wyprowadzenie gęstości</summary>

Dla $k=1$ i $x>0$ mamy $P(Z^2\le x)=2\Phi(\sqrt x)-1$. Różniczkujemy:

$$f(x)=2\cdot\frac{e^{-x/2}}{\sqrt{2\pi}}\cdot\frac1{2\sqrt x}=\frac{x^{-1/2}e^{-x/2}}{\sqrt{2\pi}}.$$

To gęstość [gammy](gamma.html) z $\alpha=\frac12$, $\beta=\frac12$. (Porównanie stałych daje przy okazji $\Gamma(\frac12)=\sqrt\pi$.) Suma $k$ niezależnych gamm o tym samym $\beta$ jest gammą, a kształty się dodają, więc $X\sim\mathrm{Gamma}(\frac k2,\frac12)$.

</details>

## Wzory

**Funkcja charakterystyczna**

$$\varphi_X(t)=(1-2\mathrm it)^{-k/2}$$

**Miary**

$$\mathbb{E}X=k,\qquad \mathbb{V}X=2k,\qquad \gamma=\sqrt{\frac8k},\qquad \kappa=\frac{12}k$$

<details><summary>Wyprowadzenie</summary>

Wstawiamy $\alpha=k/2$, $\beta=1/2$ do [wzorów dla gammy](gamma.html): $\alpha/\beta=k$, $\alpha/\beta^2=2k$, $2/\sqrt\alpha=\sqrt{8/k}$, $6/\alpha=12/k$.

</details>

**Informacja Fishera** o $k$

$$\mathcal I(k)=\frac14\psi'\left(\frac k2\right),\qquad \psi=(\log\Gamma)'$$

<details><summary>Wyprowadzenie</summary>

$\log f=(\frac k2-1)\log x-\frac x2-\frac k2\log2-\log\Gamma(\frac k2)$. Dwukrotne różniczkowanie po $k$ zostawia tylko ostatni składnik i daje $-\frac14\psi'(\frac k2)$, bez losowości.

</details>

## Związki

- Szczególny przypadek [gammy](gamma.html). Dla $k=2$ to [wykładniczy](wykladniczy.html) z $\lambda=\frac12$.
- Iloraz dwóch niezależnych, podzielonych przez stopnie swobody: [F-Snedecora](snedecor.html).
- Mianownik w [t-Studenta](student.html).

**Skąd „stopnie swobody”.** Dla próby $X_1,\dots,X_n$ z $\mathcal N(\mu,\sigma^2)$ zmienna $\frac1{\sigma^2}\sum(X_i-\bar X)^2$ ma $n-1$ stopni swobody, nie $n$, i jest niezależna od $\bar X$.

<details><summary>Dowód</summary>

Niech $\mu=0$, $\sigma=1$. Rozkład wektora $(X_1,\dots,X_n)$ nie zmienia się przy obrotach. Obróćmy układ tak, by pierwsza oś szła wzdłuż $(1,\dots,1)/\sqrt n$. Pierwsza nowa współrzędna to $Y_1=\sqrt n\,\bar X$, a z zachowania długości

$$\sum X_i^2=Y_1^2+Y_2^2+\dots+Y_n^2.$$

Ponieważ $\sum(X_i-\bar X)^2=\sum X_i^2-n\bar X^2=Y_2^2+\dots+Y_n^2$, zostaje $n-1$ kwadratów niezależnych od $Y_1$.

</details>

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Chi-squared_distribution) · [MathWorld](https://mathworld.wolfram.com/Chi-SquaredDistribution.html) · [Encyclopedia of Mathematics](https://encyclopediaofmath.org/index.php?title=Chi-squared_distribution) · [NIST](https://www.itl.nist.gov/div898/handbook/eda/section3/eda3666.htm) · [Book of Statistical Proofs](https://statproofbook.github.io/D/chi2) · [Random](https://www.randomservices.org/random/special/ChiSquare.html)
