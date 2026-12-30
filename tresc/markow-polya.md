---
title: Rozkład odwrotny Markowa–Pólyi
opis: Liczba porażek przed r-tym sukcesem, gdy prawdopodobieństwo sukcesu jest losowe.
---

Zlicza porażki przed $r>0$ sukcesami w próbach Bernoulliego, gdzie stałe prawdopodobieństwo sukcesu pochodzi z [rozkładu beta](beta.html) o parametrach $\alpha,\beta$. Po angielsku zwykle *beta negative binomial*.

$$P(X=k)=\frac{\Gamma(r+k)}{k!\,\Gamma(r)}\cdot\frac{\mathrm B(\alpha+r,\beta+k)}{\mathrm B(\alpha,\beta)},\qquad k=0,1,2,\dots$$

<figure class="wykres" data-rozklad="markow-polya"></figure>

## Skąd się bierze

Losujemy monetę, a potem rzucamy nią do skutku. Równoważnie: z urny Pólyi (zob. [beta-dwumianowy](beta-dwumianowy.html)) ciągniemy, aż $r$ razy wypadnie kolor czarny. Stąd „odwrotny” w nazwie: ustalona jest liczba sukcesów, nie prób.

<details><summary>Wyprowadzenie wzoru</summary>

Przy ustalonym $p$ mamy [ujemny dwumianowy](ujemny-dwumianowy.html) $\binom{k+r-1}kp^r(1-p)^k$. Uśredniamy po $p$:

$$\binom{k+r-1}k\int_0^1p^r(1-p)^k\,\frac{p^{\alpha-1}(1-p)^{\beta-1}}{\mathrm B(\alpha,\beta)}\,\mathrm dp=\frac{\Gamma(r+k)}{k!\,\Gamma(r)}\cdot\frac{\mathrm B(\alpha+r,\beta+k)}{\mathrm B(\alpha,\beta)}.$$

</details>

## Wzory

**Miary.** Dla $\alpha\le1$ wartość oczekiwana jest nieskończona, a dla $\alpha\le2$ wariancja.

$$\mathbb{E}X=\frac{r\beta}{\alpha-1},\qquad \mathbb{V}X=\frac{r(\alpha+r-1)\beta(\alpha+\beta-1)}{(\alpha-2)(\alpha-1)^2}$$

<details><summary>Wyprowadzenie</summary>

Niech $R=(1-p)/p$. Przy ustalonym $p$ średnia to $rR$, a wariancja $r(1-p)/p^2=r(R+R^2)$. Momenty $R$ liczymy wprost z funkcji beta:

$$\mathbb{E}R=\frac{\mathrm B(\alpha-1,\beta+1)}{\mathrm B(\alpha,\beta)}=\frac\beta{\alpha-1},\qquad \mathbb{E}R^2=\frac{\mathrm B(\alpha-2,\beta+2)}{\mathrm B(\alpha,\beta)}=\frac{\beta(\beta+1)}{(\alpha-1)(\alpha-2)}.$$

Stąd

$$\mathbb{E}[R+R^2]=\frac{\beta(\alpha+\beta-1)}{(\alpha-1)(\alpha-2)},\qquad \mathbb{V}R=\frac{\beta(\alpha+\beta-1)}{(\alpha-1)^2(\alpha-2)}.$$

[Wzór na wariancję](podstawy.html#warunkowanie) daje

$$\mathbb{V}X=r\,\mathbb{E}[R+R^2]+r^2\,\mathbb{V}R=\frac{r\beta(\alpha+\beta-1)}{(\alpha-1)^2(\alpha-2)}\big[(\alpha-1)+r\big].$$

Dla małych $\alpha$ winne są monety prawie bez szans na sukces: gęstość beta przy zerze zachowuje się jak $p^{\alpha-1}$, więc $\mathbb{E}[1/p]=\infty$ dla $\alpha\le1$.

</details>

**Skośność** dla $\alpha>3$

$$\gamma=\frac{(\alpha+2r-1)(\alpha+2\beta-1)\sqrt{\alpha-2}}{(\alpha-3)\sqrt{r(\alpha+r-1)\beta(\alpha+\beta-1)}}$$

<details><summary>Wyprowadzenie</summary>

[Momenty silniowe](podstawy.html#momenty-silniowe) ujemnego dwumianowego przy ustalonym $p$ to $r^{\overline m}R^m$, więc

$$\mathbb{E}\,X^{\underline m}=r^{\overline m}\,\mathbb{E}R^m=\frac{r^{\overline m}\,\beta^{\overline m}}{(\alpha-1)(\alpha-2)\cdots(\alpha-m)}.$$

Oznaczmy je $M_m$. Trzeci moment centralny to

$$\mu_3=M_3+3M_2+M_1-3M_1(M_2+M_1)+2M_1^3.$$

Po sprowadzeniu do wspólnego mianownika licznik rozkłada się na czynniki:

$$\mu_3=\frac{r\beta(\alpha+r-1)(\alpha+\beta-1)(\alpha+2r-1)(\alpha+2\beta-1)}{(\alpha-1)^3(\alpha-2)(\alpha-3)}.$$

Dzielimy przez $(\mathbb{V}X)^{3/2}$.

</details>

Wzór na prawdopodobieństwo i wszystkie miary są symetryczne względem zamiany $r\leftrightarrow\beta$.

## Związki

- $\alpha,\beta\to\infty$ przy stałym $\alpha/(\alpha+\beta)$: [ujemny dwumianowy](ujemny-dwumianowy.html).
- $r=1$: geometryczny o losowym $p$, zwany rozkładem Waringa, a dla $\beta=1$ rozkładem Yule’a–Simona.

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Beta_negative_binomial_distribution) · [MathWorld: Pólya Distribution](https://mathworld.wolfram.com/PolyaDistribution.html) · [Random: proces beta-Bernoulliego](https://www.randomservices.org/random/bernoulli/BetaBernoulli.html)
