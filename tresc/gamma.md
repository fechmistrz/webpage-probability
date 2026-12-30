---
title: Rozkład gamma
opis: Czas oczekiwania na α-te zdarzenie w procesie Poissona.
---

Dla $\alpha,\beta,x>0$:

$$f(x)=\frac{\beta^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\beta x}$$

Tutaj $\beta$ jest **intensywnością**. Część źródeł używa skali $\theta=1/\beta$.

<figure class="wykres" data-rozklad="gamma"></figure>

## Skąd się bierze

Dla całkowitego $\alpha$ to suma $\alpha$ niezależnych zmiennych [wykładniczych](wykladniczy.html) z parametrem $\beta$, czyli czas oczekiwania na $\alpha$-te zdarzenie (rozkład Erlanga). Wzór ma sens także dla $\alpha$ niecałkowitych.

<details><summary>Wyprowadzenie gęstości</summary>

Indukcja. Dla $\alpha=1$ to gęstość wykładnicza. Dodając kolejną zmienną, liczymy [splot](podstawy.html#gęstość-sumy-i-ilorazu):

$$\int_0^z\frac{\beta^\alpha x^{\alpha-1}e^{-\beta x}}{(\alpha-1)!}\cdot\beta e^{-\beta(z-x)}\,\mathrm dx=\frac{\beta^{\alpha+1}e^{-\beta z}}{(\alpha-1)!}\int_0^zx^{\alpha-1}\,\mathrm dx=\frac{\beta^{\alpha+1}z^\alpha e^{-\beta z}}{\alpha!}.$$

</details>

## Wzory

**Funkcja charakterystyczna**

$$\varphi_X(t)=\left(1-\frac{\mathrm it}\beta\right)^{-\alpha}$$

<details><summary>Wyprowadzenie</summary>

Dla rzeczywistego $t<\beta$

$$\mathbb{E}\,e^{tX}=\frac{\beta^\alpha}{\Gamma(\alpha)}\int_0^\infty x^{\alpha-1}e^{-(\beta-t)x}\,\mathrm dx=\left(\frac\beta{\beta-t}\right)^\alpha.$$

Obie strony są analityczne w półpłaszczyźnie $\operatorname{Re}t<\beta$, więc wolno podstawić $\mathrm it$.

</details>

**Miary**

$$\mathbb{E}X=\frac\alpha\beta,\qquad \mathbb{V}X=\frac\alpha{\beta^2},\qquad \gamma=\frac2{\sqrt\alpha},\qquad \kappa=\frac6\alpha$$

<details><summary>Wyprowadzenie</summary>

$K(t)=-\alpha\log(1-t/\beta)$ to $\alpha$ razy funkcja dla rozkładu wykładniczego, więc [kumulanty](podstawy.html#kumulanty) to $c_n=\alpha\,(n-1)!/\beta^n$. Stąd

$$\gamma=\frac{2\alpha/\beta^3}{(\alpha/\beta^2)^{3/2}}=\frac2{\sqrt\alpha},\qquad \kappa=\frac{6\alpha/\beta^4}{\alpha^2/\beta^4}=\frac6\alpha.$$

</details>

**Informacja Fishera** o parze $(\alpha,\beta)$

$$\mathcal I(\alpha,\beta)=\begin{pmatrix}\psi'(\alpha)&-1/\beta\\-1/\beta&\alpha/\beta^2\end{pmatrix},\qquad \psi=(\log\Gamma)'$$

<details><summary>Wyprowadzenie</summary>

Drugie pochodne $\log f=\alpha\log\beta-\log\Gamma(\alpha)+(\alpha-1)\log x-\beta x$ nie zależą od $x$. Bierzemy je z minusem.

</details>

## Związki

- Suma niezależnych gamm o wspólnym $\beta$ jest gammą, kształty się dodają (widać z $\varphi$).
- $\alpha=1$: [wykładniczy](wykladniczy.html). $\alpha=k/2$, $\beta=1/2$: [chi-kwadrat](chi-kwadrat.html).
- Dla niezależnych $X\sim\mathrm{Gamma}(\alpha_1,\beta)$ i $Y\sim\mathrm{Gamma}(\alpha_2,\beta)$ ułamek $X/(X+Y)$ ma [rozkład beta](beta.html) i jest niezależny od $X+Y$.
- [Poisson](poisson.html) o losowej intensywności z gammy: [ujemny dwumianowy](ujemny-dwumianowy.html).
- Dla $\alpha\to\infty$ po unormowaniu zbiega do [normalnej](normalny.html).

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Gamma_distribution) · [MathWorld](https://mathworld.wolfram.com/GammaDistribution.html) · [Encyclopedia of Mathematics](https://encyclopediaofmath.org/wiki/Gamma-distribution) · [NIST](https://www.itl.nist.gov/div898/handbook/eda/section3/eda366b.htm) · [Book of Statistical Proofs](https://statproofbook.github.io/D/gam) · [Random](https://www.randomservices.org/random/special/Gamma.html)
