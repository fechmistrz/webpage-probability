---
title: Rozkład hipergeometryczny
opis: Liczba wyróżnionych elementów w próbie losowanej bez zwracania.
---

W stawie pływa $N$ ryb, $K$ spośród nich jest jadalnych. Ile z $n$ wyłowionych sztuk nie będzie trujących?

$$P(X=k)=\frac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$$

<figure class="wykres" data-rozklad="hipergeometryczny"></figure>

## Skąd się bierze

Wszystkie $\binom Nn$ połowów są równie prawdopodobne. Dobre połowy składamy z $k$ ryb jadalnych i $n-k$ trujących. Od [dwumianowego](dwumianowy.html) różni się tylko tym, że złowionej ryby nie wpuszczamy z powrotem. To, że prawdopodobieństwa sumują się do jedynki, jest tożsamością Vandermonde’a.

## Wzory

**Miary**

$$\mathbb{E}X=\frac{nK}N,\qquad \mathbb{V}X=\frac{nK(N-K)(N-n)}{N^2(N-1)}$$

<details><summary>Wyprowadzenie</summary>

Niech $X_i$ będzie równe $1$, gdy $i$-ta złowiona ryba jest jadalna. Z symetrii każda ma tę samą szansę $K/N$, więc $\mathbb{E}X=nK/N$ mimo zależności.

Dla $i\ne j$ jest $\mathbb{E}X_iX_j=\dfrac{K(K-1)}{N(N-1)}$, a stąd kowariancja jest ujemna:

$$\operatorname{Cov}(X_i,X_j)=\frac{K(K-1)}{N(N-1)}-\frac{K^2}{N^2}=-\frac{K(N-K)}{N^2(N-1)}.$$

Składamy $n$ wariancji i $n(n-1)$ kowariancji:

$$\mathbb{V}X=n\frac{K(N-K)}{N^2}-n(n-1)\frac{K(N-K)}{N^2(N-1)}=n\,\frac{K(N-K)}{N^2}\cdot\frac{N-n}{N-1}.$$

</details>

Z $p=K/N$ i $q=1-p$ wariancja to $npq\cdot\dfrac{N-n}{N-1}$: dwumianowa, pomniejszona o poprawkę na skończoną populację. Gdy wyłowimy cały staw ($n=N$), znika.

**Momenty silniowe**

$$\mathbb{E}\,X^{\underline m}=\frac{n^{\underline m}K^{\underline m}}{N^{\underline m}}$$

<details><summary>Wyprowadzenie</summary>

$X^{\underline m}$ to liczba uporządkowanych $m$-tek różnych jadalnych ryb w połowie. Miejsca w połowie dla takiej $m$-tki wybieramy na $n^{\underline m}$ sposobów, a na ustalonych miejscach same jadalne ryby stoją z prawdopodobieństwem $K^{\underline m}/N^{\underline m}$.

</details>

## Związki

- Gdy $N,K\to\infty$ i $K/N\to p$, zwracanie przestaje mieć znaczenie i dostajemy [dwumianowy](dwumianowy.html).
- Odwrotnie: jeśli $Y\sim\mathrm{Bin}(K,p)$ i $Z\sim\mathrm{Bin}(N-K,p)$ są niezależne, to $Y$ pod warunkiem $Y+Z=n$ jest hipergeometryczna, niezależnie od $p$. Na tym opiera się dokładny test Fishera.

<details><summary>Dowód</summary>

$$P(Y=k\mid Y+Z=n)=\frac{\binom Kkp^kq^{K-k}\binom{N-K}{n-k}p^{n-k}q^{N-K-n+k}}{\binom Nnp^nq^{N-n}},$$

a wszystkie potęgi $p$ i $q$ się skracają.

</details>

- Urna, do której kule się dokłada, zamiast je zabierać, prowadzi do [beta-dwumianowego](beta-dwumianowy.html).

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Hypergeometric_distribution) · [MathWorld](https://mathworld.wolfram.com/HypergeometricDistribution.html) · [Encyclopedia of Mathematics](https://encyclopediaofmath.org/wiki/Hypergeometric_distribution) · [Random](https://www.randomservices.org/random/urn/Hypergeometric.html)
