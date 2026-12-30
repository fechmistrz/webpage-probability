---
title: Rozkład geometryczny
opis: Numer pierwszej udanej próby Bernoulliego.
---

Proces Bernoulliego z $0<p<1$ dopiero w $k$-tej próbie zakończy się sukcesem. Niech $q=1-p$.

$$P(X=k)=q^{k-1}p,\qquad k=1,2,3,\dots$$

<figure class="wykres" data-rozklad="geometryczny"></figure>

## Skąd się bierze

Najpierw $k-1$ porażek, potem sukces. To jedyny rozkład na $\{1,2,\dots\}$ **bez pamięci**: po $m$ nieudanych próbach czekamy dalej tak, jakbyśmy dopiero zaczynali,

$$P(X>m+n\mid X>m)=P(X>n).$$

<details><summary>Dlaczego jedyny</summary>

Oznaczmy $G(n)=P(X>n)$. Brak pamięci to $G(m+n)=G(m)G(n)$, więc $G(n)=G(1)^n=q^n$ dla $q=G(1)$, a stąd $P(X=n)=G(n-1)-G(n)=q^{n-1}(1-q)$.

</details>

## Wzory

**Funkcja charakterystyczna**

$$\varphi_X(t)=\frac{pe^{\mathrm it}}{1-qe^{\mathrm it}}$$

<details><summary>Wyprowadzenie</summary>

Szereg geometryczny: $\displaystyle\sum_{k\ge1}q^{k-1}p\,e^{\mathrm itk}=pe^{\mathrm it}\sum_{j\ge0}(qe^{\mathrm it})^j.$

</details>

**Miary**

$$\mathbb{E}X=\frac1p,\qquad \mathbb{V}X=\frac q{p^2},\qquad \gamma=\frac{2-p}{\sqrt q},\qquad \kappa=6+\frac{p^2}q$$

<details><summary>Wyprowadzenie</summary>

Samą wartość oczekiwaną widać od razu: $\mathbb{E}X=\sum_{n\ge0}P(X>n)=\sum_n q^n=1/p$.

Resztę dają [kumulanty](podstawy.html#kumulanty). Mamy $K(t)=\log p+t-\log(1-qe^t)$. Niech $w=\dfrac{qe^t}{1-qe^t}$. Wtedy $K'=1+w$ oraz $w'=w(1+w)$, więc

$$\begin{aligned}
K''&=w(1+w),\\
K'''&=w(1+w)(1+2w),\\
K''''&=w(1+w)\big(1+6w(1+w)\big).
\end{aligned}$$

W zerze $w=q/p$, $1+w=1/p$, $w(1+w)=q/p^2$ i $1+2w=(1+q)/p$. Zatem

$$c_2=\frac q{p^2},\qquad \gamma=\frac{c_3}{c_2^{3/2}}=\frac{1+2w}{\sqrt{w(1+w)}}=\frac{1+q}{\sqrt q},\qquad \kappa=\frac{1}{w(1+w)}+6=\frac{p^2}q+6.$$

</details>

**Informacja Fishera** o $p$

$$\mathcal I(p)=\frac1{p^2q}$$

<details><summary>Wyprowadzenie</summary>

$$-\mathbb{E}\,\partial_p^2\big[\log p+(X-1)\log q\big]=\frac1{p^2}+\frac{\mathbb{E}X-1}{q^2}=\frac1{p^2}+\frac1{pq}=\frac1{p^2q}.$$

</details>

## Związki

- Suma $r$ niezależnych geometrycznych (liczonych od zera) to [ujemny dwumianowy](ujemny-dwumianowy.html).
- Ciągły odpowiednik to [wykładniczy](wykladniczy.html): gdy próby wykonujemy co $1/n$ sekundy z prawdopodobieństwem $\lambda/n$, czas oczekiwania w granicy jest wykładniczy. Odwrotnie, sufit zmiennej wykładniczej jest geometryczny z $q=e^{-\lambda}$.
- Wykładniki liczb pierwszych w liczbie losowanej z [rozkładu zeta](zeta.html) są geometryczne.

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Geometric_distribution) · [MathWorld](https://mathworld.wolfram.com/GeometricDistribution.html) · [Encyclopedia of Mathematics](https://encyclopediaofmath.org/wiki/Geometric_distribution) · [Random](https://www.randomservices.org/random/bernoulli/Geometric.html)

Uwaga na konwencje: część źródeł liczy porażki przed sukcesem, czyli $X-1$.
