---
title: Rozkład Delaporte’a
opis: Rozkład Poissona, którego intensywność ma część stałą i część losową z rozkładu gamma.
---

[Poissona](poisson.html) z losowym parametrem $\lambda+\Gamma$, gdzie $\lambda>0$ jest stałą, a $\Gamma$ ma [rozkład gamma](gamma.html) z kształtem $\alpha$ i **skalą** $\beta$ (czyli intensywnością $1/\beta$, odwrotnie niż na stronie o gammie).

$$P(X=k)=\sum_{j=0}^k\frac{\Gamma(\alpha+j)}{j!\,\Gamma(\alpha)}\cdot\frac{\beta^j}{(1+\beta)^{\alpha+j}}\cdot\frac{\lambda^{k-j}e^{-\lambda}}{(k-j)!}$$

<figure class="wykres" data-rozklad="delaporte"></figure>

## Skąd się bierze

Z ubezpieczeń. Każdy kierowca powoduje szkody w tempie $\lambda$ wspólnym dla wszystkich, plus własna dokładka, inna dla każdego. Losowość dokładki opisuje gamma.

Poisson o parametrze $\lambda+\Gamma$ to suma dwóch niezależnych części: $\mathrm{Poisson}(\lambda)$ i $\mathrm{Poisson}(\Gamma)$. Ta druga ma [rozkład ujemny dwumianowy](ujemny-dwumianowy.html) z $r=\alpha$ i $p=\beta/(1+\beta)$. Wzór wyżej jest splotem obu.

## Wzory

**Miary**

$$\mathbb{E}X=\lambda+\alpha\beta,\qquad \mathbb{V}X=\lambda+\alpha\beta(1+\beta)$$

$$\gamma=\frac{\lambda+\alpha\beta(1+3\beta+2\beta^2)}{\big(\lambda+\alpha\beta(1+\beta)\big)^{3/2}},\qquad \kappa=\frac{\lambda+\alpha\beta(1+7\beta+12\beta^2+6\beta^3)}{\big(\lambda+\alpha\beta(1+\beta)\big)^2}$$

<details><summary>Wyprowadzenie</summary>

Dodajemy [kumulanty](podstawy.html#kumulanty) obu składników. Poisson wnosi $\lambda$ do każdej. Ujemny dwumianowy ma $w=p/(1-p)=\beta$, więc wnosi

$$\begin{aligned}
c_1&:\ \alpha\beta, & c_2&:\ \alpha\beta(1+\beta),\\
c_3&:\ \alpha\beta(1+\beta)(1+2\beta), & c_4&:\ \alpha\beta(1+\beta)(1+6\beta+6\beta^2).
\end{aligned}$$

Po wymnożeniu nawiasów dostajemy liczniki $\gamma$ i $\kappa$.

</details>

<details><summary>Ta sama kurtoza w innym zapisie</summary>

Często podaje się

$$\kappa=\frac{\lambda+3\lambda^2+\alpha\beta z}{\big(\lambda+\alpha\beta(1+\beta)\big)^2}-3,\qquad z=1+6\lambda+6\lambda\beta+7\beta+12\beta^2+6\beta^3+3\alpha\beta(1+\beta)^2.$$

To ten sam wzór: licznik jest równy $\mu_4=c_4+3c_2^2$, a składniki z $3c_2^2$ skracają się z odejmowaną trójką, bo

$$3\big(\lambda+\alpha\beta(1+\beta)\big)^2=3\lambda^2+\alpha\beta\big(6\lambda(1+\beta)+3\alpha\beta(1+\beta)^2\big).$$

</details>

## Związki

- $\lambda=0$: [ujemny dwumianowy](ujemny-dwumianowy.html).
- $\alpha=0$ albo $\beta\to0$: [Poisson](poisson.html).

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Delaporte_distribution)
