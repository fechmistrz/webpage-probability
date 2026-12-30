---
title: Rozkład beta
opis: Losowy ułamek – udział jednej gammy w sumie dwóch albo k-ty z n punktów na odcinku.
---

Dla $\alpha,\beta>0$ i $x\in(0,1)$:

$$f(x)=\frac{x^{\alpha-1}(1-x)^{\beta-1}}{\mathrm B(\alpha,\beta)}$$

<figure class="wykres" data-rozklad="beta"></figure>

## Skąd się bierze

**Z porządkowania.** Rzucamy $n$ punktów niezależnie i [jednostajnie](jednostajny.html) na $[0,1]$. Położenie $k$-tego od lewej ma rozkład $\mathrm{Beta}(k,n-k+1)$.

<details><summary>Dowód</summary>

$k$-ty punkt leży w $[x,x+\mathrm dx]$, gdy $k-1$ punktów jest na lewo, jeden w środku, a $n-k$ na prawo. Szansa to

$$\frac{n!}{(k-1)!\,1!\,(n-k)!}\,x^{k-1}(1-x)^{n-k}\,\mathrm dx,$$

a współczynnik jest równy $\dfrac{\Gamma(n+1)}{\Gamma(k)\Gamma(n-k+1)}=\dfrac1{\mathrm B(k,n-k+1)}$.

</details>

**Z podziału.** Czekamy najpierw $X\sim\mathrm{Gamma}(\alpha,1)$, potem niezależnie $Y\sim\mathrm{Gamma}(\beta,1)$. Część czasu przypadająca na pierwsze czekanie, $\frac X{X+Y}$, ma rozkład $\mathrm{Beta}(\alpha,\beta)$ i nie zależy od łącznego czasu.

<details><summary>Dowód, a przy okazji wzór na funkcję beta</summary>

Niech $U=\frac X{X+Y}$, $V=X+Y$, czyli $x=uv$, $y=(1-u)v$. Jakobian ma wartość bezwzględną $v$, więc łączna gęstość $(U,V)$ to

$$\frac{(uv)^{\alpha-1}\big((1-u)v\big)^{\beta-1}e^{-v}}{\Gamma(\alpha)\Gamma(\beta)}\,v=\frac{u^{\alpha-1}(1-u)^{\beta-1}}{\Gamma(\alpha)\Gamma(\beta)}\cdot v^{\alpha+\beta-1}e^{-v}.$$

Czynniki się rozdzielają, stąd niezależność. Całka po $v$ daje $\Gamma(\alpha+\beta)$, a ponieważ gęstość $U$ całkuje się do jedynki,

$$\mathrm B(\alpha,\beta)=\frac{\Gamma(\alpha)\Gamma(\beta)}{\Gamma(\alpha+\beta)}.$$

</details>

**Z niewiedzy.** Jeśli przed eksperymentem $p$ jest $\mathrm{Beta}(\alpha,\beta)$, a w próbach Bernoulliego zobaczymy $s$ sukcesów i $f$ porażek, to po nim $p$ jest $\mathrm{Beta}(\alpha+s,\beta+f)$.

## Wzory

Skrót: $s=\alpha+\beta$, $\delta=\beta-\alpha$.

**Momenty**

$$\mathbb{E}X^n=\frac{\alpha^{\overline n}}{s^{\overline n}}=\frac{\alpha(\alpha+1)\cdots(\alpha+n-1)}{s(s+1)\cdots(s+n-1)}$$

<details><summary>Wyprowadzenie</summary>

$$\mathbb{E}X^n=\frac{\mathrm B(\alpha+n,\beta)}{\mathrm B(\alpha,\beta)}=\frac{\Gamma(\alpha+n)}{\Gamma(\alpha)}\cdot\frac{\Gamma(s)}{\Gamma(s+n)}.$$

</details>

**Miary**

$$\mathbb{E}X=\frac\alpha s,\qquad \mathbb{V}X=\frac{\alpha\beta}{s^2(s+1)}$$

$$\gamma=\frac{2\delta\sqrt{s+1}}{(s+2)\sqrt{\alpha\beta}},\qquad \kappa=\frac{6\big[\delta^2(s+1)-\alpha\beta(s+2)\big]}{\alpha\beta(s+2)(s+3)}$$

<details><summary>Wyprowadzenie</summary>

Wariancja:

$$\mathbb{V}X=\frac{\alpha(\alpha+1)}{s(s+1)}-\frac{\alpha^2}{s^2}=\frac{\alpha\big[s(\alpha+1)-\alpha(s+1)\big]}{s^2(s+1)}=\frac{\alpha(s-\alpha)}{s^2(s+1)}.$$

Momenty centralne z momentów zwykłych $m_n=\mathbb{E}X^n$:

$$\mu_3=m_3-3m_1m_2+2m_1^3=\frac{2\alpha\beta\delta}{s^3(s+1)(s+2)},$$

$$\mu_4=m_4-4m_1m_3+6m_1^2m_2-3m_1^4=\frac{3\alpha\beta\big[2s^2+\alpha\beta(s-6)\big]}{s^4(s+1)(s+2)(s+3)}.$$

Dzieląc $\mu_3$ przez $(\mathbb{V}X)^{3/2}$, dostajemy $\gamma$. Dla kurtozy

$$\kappa=\frac{3(s+1)\big[2s^2+\alpha\beta(s-6)\big]}{\alpha\beta(s+2)(s+3)}-3,$$

a po sprowadzeniu do wspólnego mianownika i podstawieniu $s^2=\delta^2+4\alpha\beta$ wychodzi podany wzór.

</details>

**Informacja Fishera** o parze $(\alpha,\beta)$

$$\mathcal I(\alpha,\beta)=\begin{pmatrix}\psi'(\alpha)-\psi'(s)&-\psi'(s)\\-\psi'(s)&\psi'(\beta)-\psi'(s)\end{pmatrix},\qquad \psi=(\log\Gamma)'$$

<details><summary>Wyprowadzenie</summary>

Od $\alpha$ i $\beta$ nieliniowo zależy w $\log f$ tylko $-\log\mathrm B(\alpha,\beta)=\log\Gamma(s)-\log\Gamma(\alpha)-\log\Gamma(\beta)$. Macierz to drugie pochodne $\log\mathrm B$.

</details>

## Związki

- $\alpha=\beta=1$: [jednostajny](jednostajny.html). $\alpha=\beta=\frac12$: rozkład arcusa sinusa.
- Losowe prawdopodobieństwo sukcesu z rozkładu beta prowadzi do [beta-dwumianowego](beta-dwumianowy.html) i [odwrotnego Markowa–Pólyi](markow-polya.html).
- Jeśli $X\sim\mathrm{Beta}(\frac u2,\frac w2)$, to $\dfrac wu\cdot\dfrac X{1-X}$ jest [F-Snedecora](snedecor.html).
- Jeśli $X\sim\mathrm{Beta}(\alpha,1)$, to $-\log X$ jest [wykładnicza](wykladniczy.html) z $\lambda=\alpha$.

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Beta_distribution) · [MathWorld](https://mathworld.wolfram.com/BetaDistribution.html) · [Encyclopedia of Mathematics](https://encyclopediaofmath.org/wiki/Beta-distribution) · [NIST](https://www.itl.nist.gov/div898/handbook/eda/section3/eda366h.htm) · [Book of Statistical Proofs](https://statproofbook.github.io/D/beta) · [Random](https://www.randomservices.org/random/special/Beta.html)
