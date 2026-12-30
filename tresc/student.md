---
title: Rozkład t-Studenta
opis: Zmienna normalna podzielona przez oszacowanie własnego odchylenia standardowego.
---

Rozkład zmiennej $T=\dfrac U{\sqrt{Z/r}}$ dla niezależnych $U\sim\mathcal N(0,1)$ i $Z\sim\chi^2_r$.

$$f(x)=\frac{\Gamma(\frac{r+1}2)}{\sqrt{r\pi}\;\Gamma(\frac r2)}\left(1+\frac{x^2}r\right)^{-(r+1)/2}$$

<figure class="wykres" data-rozklad="student"></figure>

## Skąd się bierze

Mamy próbę $X_1,\dots,X_n$ z $\mathcal N(\mu,\sigma^2)$. Gdybyśmy znali $\sigma$, zmienna $\sqrt n(\bar X-\mu)/\sigma$ byłaby po prostu [normalna](normalny.html). Nie znamy, więc wstawiamy oszacowanie $S$ z tej samej próby. Mianownik zaczyna się wahać i ogony grubieją:

$$\frac{\sqrt n(\bar X-\mu)}S\sim t_{n-1},\qquad S^2=\frac1{n-1}\sum(X_i-\bar X)^2.$$

<details><summary>Dlaczego $n-1$ stopni swobody</summary>

Dzielimy licznik i mianownik przez $\sigma$. W liczniku zostaje $\mathcal N(0,1)$, a $(n-1)S^2/\sigma^2$ jest [chi-kwadrat](chi-kwadrat.html) o $n-1$ stopniach swobody i nie zależy od $\bar X$. Dowód obu faktów (obrót układu współrzędnych) jest na tamtej stronie.

</details>

<details><summary>Wyprowadzenie gęstości</summary>

Przy ustalonym $Z=z$ zmienna $T$ jest normalna o wariancji $r/z$. Uśredniamy:

$$f(x)=\int_0^\infty\sqrt{\frac z{2\pi r}}\,e^{-zx^2/(2r)}\cdot\frac{z^{r/2-1}e^{-z/2}}{2^{r/2}\Gamma(\frac r2)}\,\mathrm dz=\frac1{\sqrt{2\pi r}\,2^{r/2}\Gamma(\frac r2)}\int_0^\infty z^{\frac{r+1}2-1}e^{-\frac z2(1+x^2/r)}\,\mathrm dz.$$

Całka jest równa $\Gamma(\frac{r+1}2)\,2^{(r+1)/2}(1+x^2/r)^{-(r+1)/2}$. Dwójki się skracają.

</details>

## Wzory

**Momenty** dla $0<k<r$

$$\mathbb{E}\,T^k=0\ \ (k\text{ nieparzyste}),\qquad \mathbb{E}\,T^k=\prod_{i=1}^{k/2}\frac{r(2i-1)}{r-2i}\ \ (k\text{ parzyste})$$

<details><summary>Wyprowadzenie</summary>

Nieparzyste znikają z symetrii. Dla $k=2m$ z niezależności $\mathbb{E}\,T^{2m}=\mathbb{E}\,U^{2m}\cdot r^m\,\mathbb{E}Z^{-m}$, gdzie

$$\mathbb{E}\,U^{2m}=1\cdot3\cdots(2m-1),\qquad \mathbb{E}Z^{-m}=2^{-m}\frac{\Gamma(\frac r2-m)}{\Gamma(\frac r2)}=\frac1{(r-2)(r-4)\cdots(r-2m)}.$$

Momenty rzędu $k\ge r$ nie istnieją, bo gęstość maleje tylko jak $|x|^{-r-1}$.

</details>

**Miary**

$$\mathbb{E}\,T=0\ (r>1),\qquad \mathbb{V}\,T=\frac r{r-2}\ (r>2),\qquad \gamma=0\ (r>3),\qquad \kappa=\frac6{r-4}\ (r>4)$$

<details><summary>Wyprowadzenie</summary>

$\mu_2=\dfrac r{r-2}$ i $\mu_4=\dfrac{3r^2}{(r-2)(r-4)}$, więc $\kappa=\dfrac{3(r-2)}{r-4}-3=\dfrac6{r-4}$.

</details>

**Funkcja charakterystyczna** zależy od zmodyfikowanej funkcji Bessela drugiego rodzaju $K_\nu$; funkcja tworząca momenty nie istnieje.

$$\varphi_T(t)=\frac{(\sqrt r\,|t|)^{r/2}\,K_{r/2}(\sqrt r\,|t|)}{2^{r/2-1}\,\Gamma(\frac r2)}$$

<details><summary>Wyprowadzenie</summary>

Warunkując po $Z$, dostajemy $\varphi_T(t)=\mathbb{E}\exp\left(-\dfrac{rt^2}{2Z}\right)$, czyli

$$\frac1{2^{r/2}\Gamma(\frac r2)}\int_0^\infty z^{r/2-1}\exp\left(-\frac z2-\frac{rt^2}{2z}\right)\mathrm dz.$$

Dla $a>0$ znana jest całka $\displaystyle\int_0^\infty z^{\nu-1}e^{-\frac12(z+a^2/z)}\,\mathrm dz=2a^\nu K_\nu(a)$. Bierzemy $\nu=\frac r2$, $a=\sqrt r\,|t|$.

</details>

## Związki

- $r=1$: [Cauchy](cauchy.html). $r\to\infty$: [normalny](normalny.html), bo $(1+x^2/r)^{-(r+1)/2}\to e^{-x^2/2}$.
- $T^2$ jest [F-Snedecora](snedecor.html) z $u=1$, $w=r$.

„Student” to pseudonim Williama Gosseta, który pracował w browarze Guinnessa i badał małe próby.

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Student%27s_t-distribution) · [MathWorld](https://mathworld.wolfram.com/Studentst-Distribution.html) · [Encyclopedia of Mathematics](https://encyclopediaofmath.org/wiki/Student_distribution) · [NIST](https://www.itl.nist.gov/div898/handbook/eda/section3/eda3664.htm) · [Book of Statistical Proofs](https://statproofbook.github.io/D/t) · [Random](https://www.randomservices.org/random/special/Student.html)
