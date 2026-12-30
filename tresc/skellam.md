---
title: Rozkład Skellama
opis: Różnica dwóch niezależnych zmiennych o rozkładach Poissona.
---

Opisuje różnicę niezależnych zmiennych o [rozkładach Poissona](poisson.html) z parametrami $\lambda_1,\lambda_2>0$.

$$P(X=k)=e^{-\lambda_1-\lambda_2}\,\lambda_1^k\sum_{m=0}^\infty\frac{(\lambda_1\lambda_2)^m}{m!\,(m+k)!},\qquad k\in\mathbb Z$$

Dla ujemnych $k$ pomijamy składniki, w których $m+k<0$.

<figure class="wykres" data-rozklad="skellam"></figure>

## Skąd się bierze

$X=N_1-N_2$: różnica goli w meczu, w którym obie drużyny strzelają niezależnie, albo różnica zliczeń fotonów w dwóch pikselach.

<details><summary>Wyprowadzenie wzoru</summary>

Sumujemy po wartości $m$ odjemnika $N_2$:

$$P(X=k)=\sum_mP(N_1=m+k)\,P(N_2=m)=\sum_m\frac{\lambda_1^{m+k}e^{-\lambda_1}}{(m+k)!}\cdot\frac{\lambda_2^me^{-\lambda_2}}{m!}.$$

Szereg jest zmodyfikowaną funkcją Bessela $I_\nu(x)=\sum_m\frac{(x/2)^{2m+\nu}}{m!\,(m+\nu)!}$, więc krócej

$$P(X=k)=e^{-\lambda_1-\lambda_2}\left(\frac{\lambda_1}{\lambda_2}\right)^{k/2}I_{|k|}\big(2\sqrt{\lambda_1\lambda_2}\big).$$

</details>

## Wzory

**Funkcja charakterystyczna**

$$\varphi_X(t)=\exp\big(-(\lambda_1+\lambda_2)+\lambda_1e^{\mathrm it}+\lambda_2e^{-\mathrm it}\big)$$

<details><summary>Wyprowadzenie</summary>

$\varphi_X(t)=\varphi_{N_1}(t)\,\varphi_{N_2}(-t)=\exp\big(\lambda_1(e^{\mathrm it}-1)\big)\exp\big(\lambda_2(e^{-\mathrm it}-1)\big)$.

</details>

**Miary**

$$\mathbb{E}X=\lambda_1-\lambda_2,\qquad \mathbb{V}X=\lambda_1+\lambda_2,\qquad \gamma=\frac{\lambda_1-\lambda_2}{(\lambda_1+\lambda_2)^{3/2}},\qquad \kappa=\frac1{\lambda_1+\lambda_2}$$

<details><summary>Wyprowadzenie</summary>

Wszystkie [kumulanty](podstawy.html#kumulanty) Poissona są równe $\lambda$, a zmiana znaku mnoży $c_n$ przez $(-1)^n$. Zatem

$$c_n(X)=\lambda_1+(-1)^n\lambda_2,$$

czyli na przemian $\mathbb{E}X$ i $\mathbb{V}X$. Stąd $\gamma=\mathbb{E}X/(\mathbb{V}X)^{3/2}$ i $\kappa=1/\mathbb{V}X$.

</details>

## Związki

- Suma niezależnych Skellama jest Skellama; parametry się dodają.
- Dla dużych $\lambda_1+\lambda_2$ przypomina [normalny](normalny.html).
- To położenie po czasie $1$ cząstki, która skacze o $+1$ z intensywnością $\lambda_1$ i o $-1$ z intensywnością $\lambda_2$.
- Ciągły kuzyn, różnica dwóch *czasów* zamiast dwóch *liczb* zdarzeń, to [Laplace](laplace.html).

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Skellam_distribution)
