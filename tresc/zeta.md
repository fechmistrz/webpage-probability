---
title: Rozkład zeta
opis: Losowa liczba naturalna z prawdopodobieństwem proporcjonalnym do odwrotności potęgi.
---

Dla $s>1$:

$$P(X=k)=\frac{k^{-s}}{\zeta(s)},\qquad k=1,2,3,\dots$$

<figure class="wykres" data-rozklad="zeta"></figure>

## Skąd się bierze

Nie ma jednostajnego rozkładu na wszystkich liczbach naturalnych. Rozkład zeta jest najlepszą namiastką dla teorii liczb, bo **podzielność przez różne liczby pierwsze jest w nim niezależna**:

$$P(m\mid X)=m^{-s}.$$

Dla $s\to1^+$ prawa strona zbiega do $1/m$, czyli do gęstości wielokrotności $m$. W językoznawstwie ten sam wzór znany jest jako prawo Zipfa: częstość słowa maleje jak potęga jego miejsca w rankingu.

<details><summary>Dowód i iloczyn Eulera</summary>

$$P(m\mid X)=\frac1{\zeta(s)}\sum_{j\ge1}(mj)^{-s}=m^{-s}.$$

Dla względnie pierwszych $m,n$ jest $P(mn\mid X)=P(m\mid X)\,P(n\mid X)$, a to daje niezależność podzielności przez różne liczby pierwsze. Zdarzenie $X=1$ znaczy, że nie dzieli jej żadna, więc

$$\frac1{\zeta(s)}=P(X=1)=\prod_p(1-p^{-s}).$$

To wzór Eulera, udowodniony rachunkiem prawdopodobieństwa.

</details>

**Rozkład na czynniki.** Wykładnik, z jakim liczba pierwsza $p$ wchodzi do $X$, ma [rozkład geometryczny](geometryczny.html) liczony od zera, bo $P(p^j\mid X)=(p^{-s})^j$. Wykładniki dla różnych $p$ są niezależne.

## Wzory

**Miary.** Wartość oczekiwana jest skończona dla $s>2$, a wariancja dla $s>3$.

$$\mathbb{E}X=\frac{\zeta(s-1)}{\zeta(s)},\qquad \mathbb{V}X=\frac{\zeta(s-2)}{\zeta(s)}-\frac{\zeta(s-1)^2}{\zeta(s)^2}$$

<details><summary>Wyprowadzenie</summary>

Dla każdego $m<s-1$

$$\mathbb{E}X^m=\frac1{\zeta(s)}\sum_{k\ge1}k^{m-s}=\frac{\zeta(s-m)}{\zeta(s)},$$

a dla $m\ge s-1$ szereg jest rozbieżny.

</details>

**Funkcja charakterystyczna logarytmu**

$$\mathbb{E}\,e^{\mathrm it\log X}=\frac{\zeta(s-\mathrm it)}{\zeta(s)}$$

<details><summary>Wyprowadzenie i nieskończona podzielność</summary>

$\mathbb{E}X^{\mathrm it}=\frac1{\zeta(s)}\sum_kk^{\mathrm it-s}$. Zmienna $\log X=\sum_p\nu_p\log p$ jest sumą niezależnych przeskalowanych geometrycznych. Rozkład geometryczny jest nieskończenie podzielny (jest sumą $n$ niezależnych ujemnych dwumianowych z $r=1/n$), więc $\log X$ też.

Nieskończenie podzielny jest również sam $X$: ciąg $(k+1)^{-s}$ jest logarytmicznie wypukły, a to wystarcza dla rozkładów na $\{0,1,2,\dots\}$ (twierdzenie Warde’a i Kattiego), przesunięcie o $1$ zaś niczego nie psuje.

</details>

**Informacja Fishera** o $s$

$$\mathcal I(s)=(\log\zeta)''(s)=\mathbb{V}\log X$$

<details><summary>Wyprowadzenie</summary>

$\log f=-s\log X-\log\zeta(s)$. Druga pochodna po $s$ to $-(\log\zeta)''(s)$ i nie zależy od $X$, a pierwsza to $-\log X$ plus stała.

</details>

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Zeta_distribution) · [Random](https://www.randomservices.org/random/special/Zeta.html)
