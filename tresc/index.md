---
title: Rozkłady prawdopodobieństwa
opis: Rozkłady prawdopodobieństwa – skąd się biorą, wzory i ich wyprowadzenia.
glowna: true
---

Dwadzieścia trzy rozkłady, ułożone nie alfabetycznie, tylko według tego, skąd się biorą. Na każdej podstronie wynik stoi na wierzchu, a wyprowadzenie jest zwinięte pod nim. Definicje i wspólne narzędzia (kumulanty, warunkowanie, informacja Fishera) są w [przyborniku](podstawy.html).

## Rzuty monetą

Niezależne próby Bernoulliego z prawdopodobieństwem sukcesu $p$.

- [Dwumianowy](dwumianowy.html): ile sukcesów w $n$ próbach.
- [Geometryczny](geometryczny.html): która próba da pierwszy sukces.
- [Ujemny dwumianowy](ujemny-dwumianowy.html): ile sukcesów, zanim poniesiemy $r$ porażek.

## Urny i stawy

Kolejne losowania wpływają na siebie.

- [Hipergeometryczny](hipergeometryczny.html): losowanie bez zwracania.
- [Beta-dwumianowy](beta-dwumianowy.html): urna Pólyi, w której wyciągnięty kolor się umacnia.
- [Odwrotny Markowa–Pólyi](markow-polya.html): czekanie na $r$ sukcesów, gdy $p$ jest losowe.

## Zdarzenia w czasie

Proces Poissona, czyli zdarzenia pojawiające się bez pamięci i ze stałą intensywnością.

- [Poissona](poisson.html): ile zdarzeń w przedziale.
- [Wykładniczy](wykladniczy.html): ile czekamy na pierwsze.
- [Gamma](gamma.html): ile czekamy na $\alpha$-te.
- [Weibulla](weibull.html): czekanie, przy którym intensywność zmienia się z wiekiem.
- [Laplace’a](laplace.html): różnica dwóch czasów oczekiwania.
- [Skellama](skellam.html): różnica dwóch liczb zdarzeń.
- [Delaporte’a](delaporte.html): liczba zdarzeń, gdy część intensywności jest losowa.

## Dzwon i jego potomstwo

Wszystko, co można złożyć z niezależnych zmiennych normalnych.

- [Normalny](normalny.html): granica sum wielu drobnych składników.
- [Chi-kwadrat](chi-kwadrat.html): suma kwadratów $k$ standardowych normalnych.
- [F-Snedecora](snedecor.html): iloraz dwóch średnich kwadratów.
- [t-Studenta](student.html): normalna podzielona przez oszacowanie własnego odchylenia.
- [Cauchy’ego](cauchy.html): iloraz dwóch normalnych.

## Punkt wybrany na ślepo

- [Jednostajny dyskretny](jednostajny-dyskretny.html): uczciwa kość.
- [Jednostajny](jednostajny.html): punkt z odcinka.
- [Beta](beta.html): $k$-ty co do wielkości z $n$ punktów na odcinku.

## Drzewa i liczby pierwsze

- [Borela](borel.html): wielkość wymierającego rodu.
- [Zeta](zeta.html): losowa liczba naturalna, w której liczby pierwsze zachowują się niezależnie.

## Ściąga

<details><summary>Wartości oczekiwane i wariancje w jednej tabeli</summary>

| Rozkład | $\mathbb{E}X$ | $\mathbb{V}X$ |
|:---|:---|:---|
| [dwumianowy](dwumianowy.html) | $np$ | $npq$ |
| [geometryczny](geometryczny.html) | $1/p$ | $q/p^2$ |
| [ujemny dwumianowy](ujemny-dwumianowy.html) | $pr/q$ | $pr/q^2$ |
| [hipergeometryczny](hipergeometryczny.html) | $\dfrac{nK}{N}$ | $\dfrac{nK(N-K)(N-n)}{N^2(N-1)}$ |
| [beta-dwumianowy](beta-dwumianowy.html) | $\dfrac{n\alpha}{\alpha+\beta}$ | $\dfrac{n\alpha\beta(\alpha+\beta+n)}{(\alpha+\beta)^2(\alpha+\beta+1)}$ |
| [Markowa–Pólyi](markow-polya.html) | $\dfrac{r\beta}{\alpha-1}$ | $\dfrac{r\beta(\alpha+r-1)(\alpha+\beta-1)}{(\alpha-2)(\alpha-1)^2}$ |
| [Poissona](poisson.html) | $\lambda$ | $\lambda$ |
| [wykładniczy](wykladniczy.html) | $1/\lambda$ | $1/\lambda^2$ |
| [gamma](gamma.html) | $\alpha/\beta$ | $\alpha/\beta^2$ |
| [Weibulla](weibull.html) | $\lambda\Gamma(1+\tfrac1k)$ | $\lambda^2\Gamma(1+\tfrac2k)-(\mathbb{E}X)^2$ |
| [Laplace’a](laplace.html) | $\mu$ | $2b^2$ |
| [Skellama](skellam.html) | $\lambda_1-\lambda_2$ | $\lambda_1+\lambda_2$ |
| [Delaporte’a](delaporte.html) | $\lambda+\alpha\beta$ | $\lambda+\alpha\beta(1+\beta)$ |
| [normalny](normalny.html) | $\mu$ | $\sigma^2$ |
| [chi-kwadrat](chi-kwadrat.html) | $k$ | $2k$ |
| [F-Snedecora](snedecor.html) | $\dfrac{w}{w-2}$ | $\dfrac{2w^2(u+w-2)}{u(w-2)^2(w-4)}$ |
| [t-Studenta](student.html) | $0$ | $\dfrac{r}{r-2}$ |
| [Cauchy’ego](cauchy.html) | nie istnieje | nie istnieje |
| [jednostajny dyskretny](jednostajny-dyskretny.html) | $\dfrac{a+b}{2}$ | $\dfrac{n^2-1}{12}$ |
| [jednostajny](jednostajny.html) | $\dfrac{a+b}{2}$ | $\dfrac{(b-a)^2}{12}$ |
| [beta](beta.html) | $\dfrac{\alpha}{\alpha+\beta}$ | $\dfrac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}$ |
| [Borela](borel.html) | $\dfrac{1}{1-\alpha}$ | $\dfrac{\alpha}{(1-\alpha)^3}$ |
| [zeta](zeta.html) | $\dfrac{\zeta(s-1)}{\zeta(s)}$ | $\dfrac{\zeta(s-2)}{\zeta(s)}-\dfrac{\zeta(s-1)^2}{\zeta(s)^2}$ |

Wartości niektórych istnieją tylko dla dostatecznie dużych parametrów; warunki są na podstronach.

</details>

## Gdzie indziej

- [List of probability distributions](https://en.wikipedia.org/wiki/List_of_probability_distributions), Wikipedia
- [Discrete Distribution](https://mathworld.wolfram.com/DiscreteDistribution.html) i [Continuous Distribution](https://mathworld.wolfram.com/ContinuousDistribution.html), MathWorld
- [Probability distribution](https://encyclopediaofmath.org/wiki/Probability_distribution), Encyclopedia of Mathematics
- [Gallery of Distributions](https://www.itl.nist.gov/div898/handbook/eda/section3/eda366.htm), NIST/SEMATECH e-Handbook
- [The Book of Statistical Proofs](https://statproofbook.github.io/I/ToC): dowody krok po kroku
- [Random](https://www.randomservices.org/random/), Kyle Siegrist: podręcznik z symulacjami
- [Univariate Distribution Relationships](https://www.math.wm.edu/~leemis/chart/UDR/UDR.html), Leemis i McQueston: mapa zależności między 76 rozkładami
