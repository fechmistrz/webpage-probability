---
title: Rozkład normalny
opis: Król rozkładów – granica sum wielu niezależnych składników.
---

Normalny jest królem rozkładów, jak lew jest królem dżungli.

$$f(x)=\frac1{\sigma\sqrt{2\pi}}\exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)$$

Dystrybuanta jest nieelementarna. Dla $\mu=0$, $\sigma=1$ oznaczamy ją $\Phi$, a w ogólności $F(x)=\Phi\big(\frac{x-\mu}\sigma\big)$.

<figure class="wykres" data-rozklad="normalny"></figure>

## Skąd się bierze

**Z sumowania.** Jeśli $X_1,X_2,\dots$ są niezależne, o tym samym rozkładzie, ze średnią $m$ i skończoną wariancją $s^2>0$, to

$$\frac{X_1+\dots+X_n-nm}{s\sqrt n}\ \longrightarrow\ \mathcal N(0,1).$$

<details><summary>Szkic dowodu centralnego twierdzenia granicznego</summary>

Można założyć $m=0$, $s=1$. Wtedy $\varphi_X(t)=1-t^2/2+o(t^2)$, więc funkcja charakterystyczna unormowanej sumy to

$$\varphi_X\left(\frac t{\sqrt n}\right)^n=\left(1-\frac{t^2}{2n}+o\Big(\frac1n\Big)\right)^n\longrightarrow e^{-t^2/2}.$$

Z twierdzenia Lévy’ego o ciągłości wynika zbieżność rozkładów. Kumulantami widać to jeszcze prościej, o ile wszystkie istnieją: $c_k$ unormowanej sumy to $n^{1-k/2}c_k(X)$, co dla $k\ge3$ dąży do zera.

</details>

**Z symetrii.** Strzelamy do tarczy. Jeśli odchylenia $X$ w poziomie i $Y$ w pionie są niezależne, mają ciągłą, dodatnią gęstość, a łączna gęstość zależy tylko od odległości od środka, to obie współrzędne muszą być normalne (Herschel i Maxwell).

<details><summary>Dowód</summary>

Mamy $f(x)g(y)=h(x^2+y^2)$. Podstawiając $y=0$, a potem $x=0$, widzimy, że $f$ i $g$ są proporcjonalne do $h(x^2)$ i $h(y^2)$. Dla $L(r)=\log\big(h(r)/h(0)\big)$ zostaje równanie

$$L(u)+L(v)=L(u+v),\qquad u,v\ge0,$$

którego jedyne ciągłe rozwiązania to $L(r)=-cr$. Zatem $f(x)\propto e^{-cx^2}$, przy czym $c>0$, bo gęstość jest całkowalna.

</details>

**Skąd $\sqrt{2\pi}$**

<details><summary>Całka Gaussa</summary>

Podnosimy do kwadratu i przechodzimy do współrzędnych biegunowych:

$$\left(\int_{-\infty}^\infty e^{-x^2/2}\,\mathrm dx\right)^2=\iint e^{-(x^2+y^2)/2}\,\mathrm dx\,\mathrm dy=\int_0^{2\pi}\!\!\int_0^\infty e^{-r^2/2}\,r\,\mathrm dr\,\mathrm d\theta=2\pi.$$

</details>

## Wzory

**Funkcja charakterystyczna**

$$\varphi_X(t)=\exp\left(\mathrm i\mu t-\frac{\sigma^2t^2}2\right)$$

<details><summary>Wyprowadzenie</summary>

Dla $Z\sim\mathcal N(0,1)$ dopełniamy do kwadratu: $tx-\frac{x^2}2=\frac{t^2}2-\frac{(x-t)^2}2$, więc

$$\mathbb{E}\,e^{tZ}=e^{t^2/2}\int_{-\infty}^\infty\frac{e^{-(x-t)^2/2}}{\sqrt{2\pi}}\,\mathrm dx=e^{t^2/2}.$$

Obie strony są funkcjami całkowitymi zmiennej $t$, więc wolno podstawić $\mathrm it$ i dostać $e^{-t^2/2}$. Na koniec $X=\mu+\sigma Z$.

</details>

**Miary**

$$\mathbb{E}X=\mu,\qquad \mathbb{V}X=\sigma^2,\qquad \gamma=0,\qquad \kappa=0$$

<details><summary>Wyprowadzenie</summary>

$K(t)=\mu t+\sigma^2t^2/2$ jest wielomianem stopnia dwa, więc wszystkie [kumulanty](podstawy.html#kumulanty) od trzeciego wzwyż znikają. Twierdzenie Marcinkiewicza mówi, że poza stałymi żaden inny rozkład nie ma wielomianowego $K$.

Momenty centralne to $\mu_{2m}=(2m-1)!!\,\sigma^{2m}$, bo $e^{t^2/2}=\sum_m\frac{t^{2m}}{2^mm!}$ i $\frac{(2m)!}{2^mm!}=(2m-1)!!$.

</details>

**Informacja Fishera**

$$\mathcal I(\mu)=\frac1{\sigma^2},\qquad \mathcal I(\sigma^2)=\frac1{2\sigma^4}$$

<details><summary>Wyprowadzenie</summary>

Niech $v=\sigma^2$ i $\log f=-\frac12\log v-\frac{(x-\mu)^2}{2v}+\text{const}$. Informacja to [wariancja pochodnej](podstawy.html#informacja-fishera-inaczej):

$$\partial_\mu\log f=\frac{X-\mu}v,\qquad\text{wariancja }\frac v{v^2}=\frac1v;$$

$$\partial_v\log f=-\frac1{2v}+\frac{(X-\mu)^2}{2v^2},\qquad\text{wariancja }\frac{\mathbb{V}(X-\mu)^2}{4v^4}=\frac{3v^2-v^2}{4v^4}=\frac1{2v^2}.$$

</details>

## Związki

- Suma niezależnych normalnych jest normalna: średnie i wariancje się dodają.
- Suma kwadratów standardowych normalnych: [chi-kwadrat](chi-kwadrat.html).
- Iloraz dwóch niezależnych standardowych: [Cauchy](cauchy.html).
- Granica [dwumianowego](dwumianowy.html), [Poissona](poisson.html), [gammy](gamma.html) i [t-Studenta](student.html).
- Spośród rozkładów o danej wariancji ma największą entropię.

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Normal_distribution) · [MathWorld](https://mathworld.wolfram.com/NormalDistribution.html) · [Encyclopedia of Mathematics](https://encyclopediaofmath.org/wiki/Normal_distribution) · [NIST](https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm) · [Book of Statistical Proofs](https://statproofbook.github.io/D/norm) · [Random](https://www.randomservices.org/random/special/Normal.html)
