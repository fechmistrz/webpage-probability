---
title: Rozkład Borela
opis: Łączna liczebność rodu, w którym każdy ma poissonowską liczbę dzieci.
---

Rozkład z 1942 roku. Zlicza potomstwo organizmu (razem z nim samym) w kolonii o dzietności zgodnej z [rozkładem Poissona](poisson.html) z parametrem $\alpha\in(0,1)$.

$$P(X=k)=\frac{(\alpha k)^{k-1}}{k!}e^{-\alpha k},\qquad k=1,2,3,\dots$$

<figure class="wykres" data-rozklad="borel"></figure>

## Skąd się bierze

Zaczynamy od jednego organizmu. Każdy, niezależnie od pozostałych, ma $\mathrm{Poisson}(\alpha)$ dzieci. Ponieważ $\alpha<1$, ród prawie na pewno wymiera, a $X$ to liczba wszystkich, którzy kiedykolwiek żyli. Ta sama liczba opisuje kolejkę: ilu klientów obsłuży kasa bez przerwy, jeśli podczas jednej obsługi przychodzi średnio $\alpha$ nowych.

<details><summary>Wyprowadzenie wzoru (inwersja Lagrange’a)</summary>

Założyciel ma $N$ dzieci, a z każdego wyrasta niezależna kopia całego rodu: $X=1+X_1+\dots+X_N$. Dla funkcji tworzącej $G(z)=\mathbb{E}\,z^X$ oznacza to

$$G(z)=z\,\phi(G(z)),\qquad \phi(w)=e^{\alpha(w-1)}.$$

Inwersja Lagrange’a mówi, że wtedy $[z^k]G=\frac1k[w^{k-1}]\phi(w)^k$. Zatem

$$P(X=k)=\frac1k[w^{k-1}]e^{\alpha k(w-1)}=\frac1k\cdot\frac{(\alpha k)^{k-1}}{(k-1)!}e^{-\alpha k}.$$

Czynnik $k^{k-1}$ to liczba drzew ukorzenionych o $k$ etykietowanych wierzchołkach (wzór Cayleya). To nie przypadek: $G$ jest przeskalowaną funkcją tworzącą takich drzew.

</details>

## Wzory

**Miary**

$$\mathbb{E}X=\frac1{1-\alpha},\qquad \mathbb{V}X=\frac\alpha{(1-\alpha)^3}$$

<details><summary>Wyprowadzenie</summary>

Z $X=1+X_1+\dots+X_N$, warunkując po $N$, dostajemy równania

$$\mathbb{E}X=1+\alpha\,\mathbb{E}X,\qquad \mathbb{V}X=\mathbb{E}[N]\,\mathbb{V}X+\mathbb{V}[N]\,(\mathbb{E}X)^2=\alpha\,\mathbb{V}X+\frac\alpha{(1-\alpha)^2}.$$

Rozwiązujemy każde z nich.

</details>

**Skośność i kurtoza**

$$\gamma=\frac{1+2\alpha}{\sqrt{\alpha(1-\alpha)}},\qquad \kappa=\frac{1+8\alpha+6\alpha^2}{\alpha(1-\alpha)}$$

<details><summary>Wyprowadzenie</summary>

Równanie na $G$ zapisane dla $K(t)=\log G(e^t)$ to $K=t+\alpha(e^K-1)$. Niech $s=\alpha e^{K}$. Różniczkując, dostajemy $K'=1+sK'$, czyli

$$K'=\frac1{1-s},\qquad s'=sK'=\frac s{1-s}.$$

Dalej mechanicznie:

$$K''=\frac s{(1-s)^3},\qquad K'''=\frac{s(1+2s)}{(1-s)^5},\qquad K''''=\frac{s(1+8s+6s^2)}{(1-s)^7}.$$

W zerze $K=0$, więc $s=\alpha$. Podstawiamy do $\gamma=c_3/c_2^{3/2}$ i $\kappa=c_4/c_2^2$.

</details>

## Związki

- Gdy zaczynamy od $m$ założycieli, suma $m$ niezależnych Borela ma rozkład Borela–Tannera.
- Przy $\alpha=1$ ród nadal wymiera, ale $\mathbb{E}X=\infty$. Przy $\alpha>1$ z dodatnim prawdopodobieństwem żyje wiecznie.

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Borel_distribution) · [Random: procesy gałązkowe](https://www.randomservices.org/random/markov/Branching.html)
