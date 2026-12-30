---
title: Rozkład dwumianowy
opis: Liczba sukcesów w n niezależnych próbach Bernoulliego.
---

Zlicza sukcesy w $n\in\mathbb N$ próbach Bernoulliego przy prawdopodobieństwie sukcesu $p\in(0,1)$. Niech $q=1-p$.

$$P(X=k) = \binom nk p^k q^{n-k}, \qquad k=0,1,\dots,n.$$

<figure class="wykres" data-rozklad="dwumianowy"></figure>

## Skąd się bierze

Rzucamy $n$ razy niesymetryczną monetą. Każdy konkretny ciąg z $k$ sukcesami ma prawdopodobieństwo $p^kq^{n-k}$, bo próby są niezależne, a takich ciągów jest $\binom nk$. Równoważnie $X=B_1+\dots+B_n$, gdzie $B_i$ są niezależne, równe $1$ z prawdopodobieństwem $p$ i $0$ z prawdopodobieństwem $q$. Prawie wszystko niżej wynika z tego rozkładu na sumę.

## Wzory

**Funkcja charakterystyczna**

$$\varphi_X(t) = (q+pe^{\mathrm it})^n$$

<details><summary>Wyprowadzenie</summary>

Dla jednej próby $\mathbb{E}\,e^{\mathrm itB} = q+pe^{\mathrm it}$, a funkcja charakterystyczna sumy niezależnych jest iloczynem.

</details>

**Miary**

$$\mathbb{E}X=np,\qquad \mathbb{V}X=npq,\qquad \gamma=\frac{1-2p}{\sqrt{npq}},\qquad \kappa=\frac{1-6pq}{npq}$$

<details><summary>Wyprowadzenie</summary>

Liczymy [kumulanty](podstawy.html#kumulanty) jednej próby. Niech $K(t)=\log(q+pe^t)$ i $u=K'(t)=\dfrac{pe^t}{q+pe^t}$. Wtedy $u'=u(1-u)$, więc kolejne pochodne to wielomiany od $u$:

$$\begin{aligned}
K''&=u(1-u),\\
K'''&=u(1-u)(1-2u),\\
K''''&=u(1-u)\big(1-6u(1-u)\big).
\end{aligned}$$

W zerze $u=p$. Suma $n$ prób mnoży kumulanty przez $n$:

$$c_1=np,\quad c_2=npq,\quad c_3=npq(1-2p),\quad c_4=npq(1-6pq).$$

Zostaje podstawić do $\gamma=c_3/c_2^{3/2}$ i $\kappa=c_4/c_2^2$.

</details>

**Informacja Fishera** o $p$

$$\mathcal I(p)=\frac{n}{pq}$$

<details><summary>Wyprowadzenie</summary>

Z $\log f = X\log p+(n-X)\log q+\text{const}$ mamy

$$-\mathbb{E}\,\partial_p^2\log f = \frac{\mathbb{E}X}{p^2}+\frac{n-\mathbb{E}X}{q^2} = \frac np+\frac nq=\frac n{pq}.$$

</details>

## Związki

- Gdy $n\to\infty$ i $np\to\lambda$, granicą jest [rozkład Poissona](poisson.html).
- Gdy $n\to\infty$ przy stałym $p$, zmienna $(X-np)/\sqrt{npq}$ zbiega do [normalnej](normalny.html) (de Moivre–Laplace). Widać to po $\gamma,\kappa\to0$.
- Gdy losujemy bez zwracania, dostajemy [hipergeometryczny](hipergeometryczny.html).
- Gdy samo $p$ jest losowe z rozkładu beta: [beta-dwumianowy](beta-dwumianowy.html).

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Binomial_distribution) · [MathWorld](https://mathworld.wolfram.com/BinomialDistribution.html) · [Encyclopedia of Mathematics](https://encyclopediaofmath.org/wiki/Binomial_distribution) · [NIST](https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm) · [Book of Statistical Proofs](https://statproofbook.github.io/D/bin) · [Random](https://www.randomservices.org/random/bernoulli/Binomial.html)
