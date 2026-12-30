---
title: Rozkład ujemny dwumianowy
opis: Liczba sukcesów w próbach Bernoulliego przed r-tą porażką.
---

Zlicza sukcesy w próbach Bernoulliego, zanim poniesiemy $r>0$ porażek. Niech $q=1-p$.

$$P(X=k)=\binom{k+r-1}{k}q^rp^k,\qquad k=0,1,2,\dots$$

<figure class="wykres" data-rozklad="ujemny-dwumianowy"></figure>

## Skąd się bierze

Ostatnia próba to $r$-ta porażka. Wśród $k+r-1$ wcześniejszych wybieramy, które $k$ były sukcesami. Nazwa bierze się z tożsamości $\binom{k+r-1}k=(-1)^k\binom{-r}k$, czyli z dwumianu Newtona o ujemnym wykładniku.

Wzór ma sens także dla niecałkowitych $r$ i wtedy ma drugie, ciekawsze źródło: to **rozkład Poissona o losowej intensywności** z [rozkładu gamma](gamma.html). Dlatego opisuje zliczenia bardziej rozrzucone niż poissonowskie: $\mathbb{V}X>\mathbb{E}X$.

<details><summary>Mieszanka Poissona i gammy</summary>

Niech $\Lambda$ ma rozkład gamma z kształtem $r$ i intensywnością $q/p$, a $X$ przy ustalonym $\Lambda$ będzie Poissona. Wtedy

$$\begin{aligned}
P(X=k)&=\int_0^\infty\frac{\lambda^ke^{-\lambda}}{k!}\cdot\frac{(q/p)^r\lambda^{r-1}e^{-\lambda q/p}}{\Gamma(r)}\,\mathrm d\lambda\\
&=\frac{(q/p)^r}{k!\,\Gamma(r)}\int_0^\infty\lambda^{k+r-1}e^{-\lambda/p}\,\mathrm d\lambda
=\frac{\Gamma(k+r)}{k!\,\Gamma(r)}\,(q/p)^r\,p^{k+r},
\end{aligned}$$

bo $1+q/p=1/p$. Ostatnie wyrażenie to $\binom{k+r-1}kq^rp^k$.

</details>

## Wzory

**Funkcja charakterystyczna**

$$\varphi_X(t)=\left(\frac{q}{1-pe^{\mathrm it}}\right)^r$$

<details><summary>Wyprowadzenie</summary>

Uogólniony dwumian Newtona: $\displaystyle\sum_{k\ge0}\binom{k+r-1}kz^k=(1-z)^{-r}$ dla $|z|<1$. Podstawiamy $z=pe^{\mathrm it}$. Przy okazji dla $z=p$ widać, że prawdopodobieństwa sumują się do jedynki.

</details>

**Miary**

$$\mathbb{E}X=\frac{pr}q,\qquad \mathbb{V}X=\frac{pr}{q^2},\qquad \gamma=\frac{1+p}{\sqrt{pr}},\qquad \kappa=\frac{6p+q^2}{pr}$$

<details><summary>Wyprowadzenie</summary>

$K(t)=r\log q-r\log(1-pe^t)$. Jak w [rozkładzie geometrycznym](geometryczny.html) kładziemy $w=\dfrac{pe^t}{1-pe^t}$ z $w'=w(1+w)$:

$$c_1=rw,\quad c_2=rw(1+w),$$

$$c_3=rw(1+w)(1+2w),\quad c_4=rw(1+w)\big(1+6w(1+w)\big).$$

W zerze $w=p/q$, $1+w=1/q$, $1+2w=(1+p)/q$. Zatem $c_1=rp/q$, $c_2=rp/q^2$ oraz

$$\gamma=\frac{1+2w}{\sqrt{rw(1+w)}}=\frac{1+p}{\sqrt{rp}},\qquad \kappa=\frac{1+6w(1+w)}{rw(1+w)}=\frac{q^2+6p}{rp}.$$

</details>

**Informacja Fishera** o $p$

$$\mathcal I(p)=\frac r{pq^2}$$

<details><summary>Wyprowadzenie</summary>

$$-\mathbb{E}\,\partial_p^2\big[r\log q+X\log p\big]=\frac r{q^2}+\frac{\mathbb{E}X}{p^2}=\frac r{q^2}+\frac r{pq}=\frac r{pq^2}.$$

</details>

## Związki

- Dla $r=1$ dostajemy [geometryczny](geometryczny.html), liczony od zera i z zamienionymi rolami $p$ i $q$.
- Dla $r\to\infty$ przy stałej średniej granicą jest [Poisson](poisson.html).
- Gdy $p$ jest losowe z rozkładu beta: [odwrotny Markowa–Pólyi](markow-polya.html).
- Dodanie niezależnego Poissona daje [Delaporte’a](delaporte.html).

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Negative_binomial_distribution) · [MathWorld](https://mathworld.wolfram.com/NegativeBinomialDistribution.html) · [Encyclopedia of Mathematics](https://encyclopediaofmath.org/wiki/Negative_binomial_distribution) · [Random](https://www.randomservices.org/random/bernoulli/NegativeBinomial.html)

Uwaga na konwencje: MathWorld i Encyclopedia of Mathematics zliczają porażki przed $r$-tym sukcesem, czyli zamieniają $p$ z $q$.
