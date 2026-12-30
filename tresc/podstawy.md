---
title: Przybornik
opis: Zmienne losowe, momenty, kumulanty, funkcje charakterystyczne i informacja Fishera.
---

## Zmienne losowe

Niech $X$ będzie zmienną losową na przestrzeni probabilistycznej $\Omega$ z $\sigma$-ciałem $\mathcal F$ oraz miarą $P$.

- **Wartość oczekiwana:** $\mathbb{E}X = \int_\Omega X \,\mathrm dP$.
- **Moment centralny rzędu $n$:** $\mu_n = \mathbb{E}[(X - \mathbb{E}X)^n]$.
- **Wariancja** $\mathbb{V}X = \mu_2$, a jej pierwiastek $\sigma$ to **odchylenie standardowe**.
- **Skośność** $\gamma = \mu_3/\sigma^3$: zero dla rozkładów symetrycznych, dodatnia, gdy dłuższy jest prawy ogon.
- **Kurtoza** $\kappa = \mu_4/\sigma^4 - 3$. Odejmujemy trójkę, żeby [rozkład normalny](normalny.html) miał zero.
- **Funkcja charakterystyczna** $\varphi_X(t) = \mathbb{E}[\exp(\mathrm itX)]$. Istnieje zawsze i wyznacza rozkład jednoznacznie.
- **Informacja Fishera** o parametrze $\theta$:

$$\mathcal I(\theta) = \int (\partial_\theta \log f(x,\theta))^2 f(x,\theta)\,\mathrm dx.$$

Rozkłady występują w „wersji probabilistów”, nie „statystyków”. Skrót „nz” znaczy „niezależne”, a „$\sim$” czytamy „ma rozkład”.

## Kumulanty

To narzędzie oszczędza najwięcej rachunków. Funkcja tworząca kumulanty i same kumulanty $c_n$ są określone wzorem

$$K(t) = \log \mathbb{E}\,e^{tX} = \sum_{n\ge1} c_n \frac{t^n}{n!}, \qquad c_n = K^{(n)}(0).$$

Pierwsze cztery dają wszystko, czego tu szukamy:

$$c_1 = \mathbb{E}X,\quad c_2 = \mathbb{V}X,\quad c_3=\mu_3,\quad c_4=\mu_4-3\sigma^4,$$

$$\gamma = \frac{c_3}{c_2^{3/2}}, \qquad \kappa = \frac{c_4}{c_2^2}.$$

<details><summary>Dlaczego</summary>

Przesunięcie $X$ o stałą $a$ dodaje do $K(t)$ składnik $at$, więc zmienia tylko $c_1$. Niech więc $\mathbb{E}X=0$. Wtedy

$$\mathbb{E}\,e^{tX} = 1 + \mu_2\frac{t^2}{2} + \mu_3\frac{t^3}{6}+\mu_4\frac{t^4}{24} + \dots$$

i z rozwinięcia $\log(1+z)=z-z^2/2+\dots$ mamy

$$K(t) = \mu_2\frac{t^2}{2} + \mu_3\frac{t^3}{6} + \left(\frac{\mu_4}{24} - \frac{\mu_2^2}{8}\right)t^4+\dots,$$

czyli $c_4 = \mu_4 - 3\mu_2^2$.

</details>

**Kumulanty sum się dodają:** dla niezależnych $X, Y$ jest $c_n(X+Y) = c_n(X)+c_n(Y)$, bo $\mathbb{E}\,e^{t(X+Y)}=\mathbb{E}\,e^{tX}\,\mathbb{E}\,e^{tY}$. Ponadto $c_n(aX) = a^n c_n(X)$.

Gdy $\mathbb{E}\,e^{tX}$ jest nieskończone, zamiast $K(t)$ bierze się $\log\varphi_X(t)$, o ile momenty istnieją.

## Momenty silniowe

Dla zmiennych o wartościach naturalnych wygodna jest funkcja tworząca $G(z)=\mathbb{E}\,z^X$. Pochodne w jedynce dają

$$G^{(m)}(1) = \mathbb{E}[X(X-1)\cdots(X-m+1)] = \mathbb{E}\,X^{\underline m},$$

a stąd $\mathbb{V}X = \mathbb{E}[X(X-1)] + \mathbb{E}X - (\mathbb{E}X)^2$. Dolna kreska oznacza silnię dolną, górna rosnącą: $x^{\overline m} = x(x+1)\cdots(x+m-1)$.

## Warunkowanie

Gdy parametr rozkładu $X$ sam jest losowy i zależy od $Y$:

$$\mathbb{E}X = \mathbb{E}\big[\mathbb{E}[X\mid Y]\big], \qquad \mathbb{V}X = \mathbb{E}\big[\mathbb{V}[X\mid Y]\big] + \mathbb{V}\big[\mathbb{E}[X\mid Y]\big].$$

<details><summary>Dowód wzoru na wariancję</summary>

Ponieważ $\mathbb{E}[X^2\mid Y] = \mathbb{V}[X\mid Y] + \mathbb{E}[X\mid Y]^2$, więc

$$\mathbb{V}X = \mathbb{E}\big[\mathbb{V}[X\mid Y]\big] + \mathbb{E}\big[\mathbb{E}[X\mid Y]^2\big] - \big(\mathbb{E}\,\mathbb{E}[X\mid Y]\big)^2,$$

a dwa ostatnie składniki to wariancja zmiennej $\mathbb{E}[X\mid Y]$.

</details>

## Gęstość sumy i ilorazu

Dla niezależnych $X$, $Y$ o gęstościach $f$, $g$:

$$f_{X+Y}(z) = \int f(z-y)\,g(y)\,\mathrm dy, \qquad f_{X/Y}(z) = \int |y|\,f(zy)\,g(y)\,\mathrm dy.$$

<details><summary>Dowód wzoru na iloraz</summary>

Przy ustalonym $Y=y$ zmienna $X/y$ ma gęstość $|y|f(zy)$. Wystarczy uśrednić po $y$. Suma podobnie: $X+y$ ma gęstość $f(z-y)$.

</details>

## Informacja Fishera inaczej

Pochodna $S=\partial_\theta\log f(X,\theta)$ ma średnią zero, więc informacja jest jej wariancją. Zwykle najszybciej liczy się ją z drugiej pochodnej:

$$\mathcal I(\theta) = \mathbb{V}\,S = -\mathbb{E}\,\partial_\theta^2\log f(X,\theta).$$

<details><summary>Dowód</summary>

Zakładamy, że nośnik nie zależy od $\theta$ i że wolno różniczkować pod całką. Z $\int f\,\mathrm dx=1$ dostajemy

$$0 = \int \partial_\theta f\,\mathrm dx = \int (\partial_\theta\log f)\, f\,\mathrm dx = \mathbb{E}\,S.$$

Druga pochodna tej równości daje

$$0 = \int (\partial_\theta^2\log f)\, f\,\mathrm dx + \int (\partial_\theta \log f)^2 f\,\mathrm dx.$$

</details>

Dla $n$ niezależnych obserwacji informacje się dodają.

## Funkcje gamma i beta

$$\Gamma(a) = \int_0^\infty x^{a-1}e^{-x}\,\mathrm dx, \qquad \mathrm B(a,b) = \int_0^1 x^{a-1}(1-x)^{b-1}\,\mathrm dx = \frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}.$$

Z całkowania przez części $\Gamma(a+1)=a\,\Gamma(a)$, a więc $\Gamma(n+1)=n!$. Najczęściej używana postać to $\int_0^\infty x^{a-1}e^{-bx}\,\mathrm dx = \Gamma(a)\,b^{-a}$. Probabilistyczny dowód wzoru na $\mathrm B(a,b)$ jest przy [rozkładzie beta](beta.html).

## Linki

- Kumulanty: [definicja](https://statproofbook.github.io/D/cgf) w Book of Statistical Proofs
- Wartość oczekiwana i wariancja przez warunkowanie: [dowód pierwszego wzoru](https://statproofbook.github.io/P/mean-tot), [dowód drugiego](https://statproofbook.github.io/P/var-tot)
- [Statistical Distribution](https://mathworld.wolfram.com/StatisticalDistribution.html) i [Skewness](https://mathworld.wolfram.com/Skewness.html) (z tabelą skośności), MathWorld
