---
title: Rozkład Cauchy’ego
opis: Rozkład bez wartości oczekiwanej – iloraz dwóch zmiennych normalnych.
---

Dla $\gamma>0$ (tutaj $\gamma$ to skala, nie skośność) i $x_0\in\mathbb R$:

$$f(x)=\frac\gamma{\pi\big((x-x_0)^2+\gamma^2\big)},\qquad F(x)=\frac12+\frac1\pi\operatorname{arctg}\frac{x-x_0}\gamma$$

<figure class="wykres" data-rozklad="cauchy"></figure>

## Skąd się bierze

**Z latarni.** Latarnia stoi w odległości $\gamma$ od prostego brzegu, naprzeciw punktu $x_0$, i świeci w losowym kierunku. Miejsce, w którym promień trafia w brzeg, ma rozkład Cauchy’ego.

<details><summary>Dowód</summary>

Kąt $\Theta$ od prostopadłej jest jednostajny na $(-\frac\pi2,\frac\pi2)$, a $X=x_0+\gamma\operatorname{tg}\Theta$. Zatem

$$P(X\le x)=P\left(\Theta\le\operatorname{arctg}\frac{x-x_0}\gamma\right)=\frac12+\frac1\pi\operatorname{arctg}\frac{x-x_0}\gamma,$$

a pochodna to podana gęstość.

</details>

**Z ilorazu.** Jeśli $Y,Z\sim\mathcal N(0,1)$ są niezależne, to $Y/Z$ jest Cauchy’ego z $x_0=0$, $\gamma=1$.

<details><summary>Dowód</summary>

Ze [wzoru na gęstość ilorazu](podstawy.html#gęstość-sumy-i-ilorazu)

$$f(x)=\int_{-\infty}^\infty|z|\,\frac{e^{-x^2z^2/2}}{\sqrt{2\pi}}\cdot\frac{e^{-z^2/2}}{\sqrt{2\pi}}\,\mathrm dz=\frac1\pi\int_0^\infty ze^{-(1+x^2)z^2/2}\,\mathrm dz=\frac1{\pi(1+x^2)}.$$

To zresztą ta sama latarnia: kierunek wektora $(Z,Y)$ jest jednostajny.

</details>

## Wzory

**Miary:** $\mathbb{E}X$, $\mathbb{V}X$, skośność, kurtoza i funkcja tworząca momenty nie istnieją. Środek i rozrzut opisują mediana $x_0$ oraz $\gamma$, połowa odległości między kwartylami.

<details><summary>Dlaczego</summary>

Dla $x_0=0$, $\gamma=1$

$$\mathbb{E}\,|X|=\frac2\pi\int_0^\infty\frac x{1+x^2}\,\mathrm dx=\frac1\pi\Big[\log(1+x^2)\Big]_0^\infty=\infty.$$

Symetria nie ratuje sprawy: $\int_{-A}^{A}xf\,\mathrm dx=0$, ale $\int_{-A}^{2A}xf\,\mathrm dx\to\frac{\log2}\pi$, więc całka zależy od sposobu obcinania.

</details>

**Funkcja charakterystyczna** za to istnieje, jak zawsze:

$$\varphi_X(t)=\exp(\mathrm ix_0t-\gamma|t|)$$

<details><summary>Wyprowadzenie</summary>

[Rozkład Laplace’a](laplace.html) z $\mu=0$, $b=1$ ma gęstość $\frac12e^{-|x|}$ i funkcję charakterystyczną $\frac1{1+t^2}$. Jest ona całkowalna, więc działa wzór na odwrócenie:

$$\frac12e^{-|x|}=\frac1{2\pi}\int_{-\infty}^\infty\frac{e^{-\mathrm itx}}{1+t^2}\,\mathrm dt.$$

Mnożymy przez $2$ i zamieniamy nazwy $x$ i $t$: $\displaystyle e^{-|t|}=\int_{-\infty}^\infty\frac{e^{-\mathrm itx}}{\pi(1+x^2)}\,\mathrm dx$. Znak w wykładniku nie ma znaczenia, bo gęstość jest parzysta.

</details>

Funkcja $\varphi$ ma w zerze szpic, a to właśnie znak braku wartości oczekiwanej.

**Średnia nie pomaga.** Średnia arytmetyczna $n$ niezależnych zmiennych Cauchy’ego ma dokładnie ten sam rozkład co jedna z nich.

<details><summary>Dowód</summary>

$\varphi_{\bar X}(t)=\varphi_X(t/n)^n=\exp\big(n(\mathrm ix_0t/n-\gamma|t|/n)\big)=\varphi_X(t).$

</details>

**Informacja Fishera**

$$\mathcal I(x_0)=\mathcal I(\gamma)=\frac1{2\gamma^2}$$

<details><summary>Wyprowadzenie</summary>

Wracamy do latarni: $X-x_0=\gamma\operatorname{tg}\Theta$ z jednostajnym $\Theta$. Wtedy

$$\partial_{x_0}\log f=\frac{2(X-x_0)}{\gamma^2+(X-x_0)^2}=\frac{\sin2\Theta}\gamma,\qquad \partial_\gamma\log f=\frac1\gamma-\frac{2\gamma}{\gamma^2+(X-x_0)^2}=-\frac{\cos2\Theta}\gamma.$$

Średnia z $\sin^2$ i z $\cos^2$ po pełnym okresie to $\frac12$.

</details>

## Związki

- [t-Studenta](student.html) z jednym stopniem swobody.
- Obok [normalnego](normalny.html) podstawowy przykład rozkładu stabilnego: suma niezależnych jest znowu Cauchy’ego, a parametry się dodają.
- Jeśli $X$ jest Cauchy’ego z $x_0=0$, $\gamma=1$, to $1/X$ też.

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Cauchy_distribution) · [MathWorld](https://mathworld.wolfram.com/CauchyDistribution.html) · [Encyclopedia of Mathematics](https://encyclopediaofmath.org/wiki/Cauchy_distribution) · [NIST](https://www.itl.nist.gov/div898/handbook/eda/section3/eda3663.htm) · [Random](https://www.randomservices.org/random/special/Cauchy.html)
