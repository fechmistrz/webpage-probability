---
title: Rozkład beta-dwumianowy
opis: Liczba czarnych kul wyciągniętych z urny Pólyi.
---

W urnie jest $\alpha$ kul czarnych i $\beta$ zielonych ($\alpha,\beta\in\mathbb R_+$). Ciągniemy $n$-krotnie, za każdym razem zwracając kulę i dokładając drugą tego samego koloru. Ile wyciągniemy czarnych kul?

$$P(X=k)=\binom nk\frac{\mathrm B(k+\alpha,n-k+\beta)}{\mathrm B(\alpha,\beta)}$$

<figure class="wykres" data-rozklad="beta-dwumianowy"></figure>

## Skąd się bierze

Na dwa sposoby, które okazują się tym samym.

1. **Urna Pólyi**, jak wyżej: wylosowany kolor staje się bardziej prawdopodobny.
2. **Moneta o nieznanym $p$**: najpierw losujemy $p$ z [rozkładu beta](beta.html) o parametrach $\alpha,\beta$, a potem rzucamy nią $n$ razy.

<details><summary>Wzór z urny</summary>

Prawdopodobieństwo ciągu, w którym najpierw idzie $k$ czarnych, a potem $n-k$ zielonych, to

$$\frac{\alpha(\alpha+1)\cdots(\alpha+k-1)\cdot\beta(\beta+1)\cdots(\beta+n-k-1)}{(\alpha+\beta)(\alpha+\beta+1)\cdots(\alpha+\beta+n-1)}=\frac{\alpha^{\overline k}\,\beta^{\overline{n-k}}}{(\alpha+\beta)^{\overline n}}.$$

Inna kolejność kolorów tylko przestawia czynniki w liczniku, więc wszystkie $\binom nk$ ciągów są równie prawdopodobne. Z $x^{\overline m}=\Gamma(x+m)/\Gamma(x)$ ułamek jest równy $\mathrm B(\alpha+k,\beta+n-k)/\mathrm B(\alpha,\beta)$.

</details>

<details><summary>Wzór z losowej monety</summary>

$$\int_0^1\binom nkp^k(1-p)^{n-k}\,\frac{p^{\alpha-1}(1-p)^{\beta-1}}{\mathrm B(\alpha,\beta)}\,\mathrm dp=\binom nk\frac{\mathrm B(\alpha+k,\beta+n-k)}{\mathrm B(\alpha,\beta)}.$$

Zgodność obu opisów to szczególny przypadek twierdzenia de Finettiego o ciągach wymienialnych.

</details>

## Wzory

**Miary**

$$\mathbb{E}X=\frac{n\alpha}{\alpha+\beta},\qquad \mathbb{V}X=\frac{n\alpha\beta(\alpha+\beta+n)}{(\alpha+\beta)^2(\alpha+\beta+1)}$$

<details><summary>Wyprowadzenie</summary>

Warunkujemy po $p$ i korzystamy z [wzoru na wariancję](podstawy.html#warunkowanie). Niech $s=\alpha+\beta$. Dla rozkładu beta

$$\mathbb{E}\,p=\frac\alpha s,\qquad \mathbb{E}[p(1-p)]=\frac{\alpha\beta}{s(s+1)},\qquad \mathbb{V}\,p=\frac{\alpha\beta}{s^2(s+1)}.$$

Zatem $\mathbb{E}X=n\,\mathbb{E}\,p$ oraz

$$\mathbb{V}X=\mathbb{E}[np(1-p)]+\mathbb{V}[np]=\frac{n\alpha\beta}{s(s+1)}+\frac{n^2\alpha\beta}{s^2(s+1)}=\frac{n\alpha\beta(s+n)}{s^2(s+1)}.$$

</details>

Wariancja jest $\dfrac{\alpha+\beta+n}{\alpha+\beta+1}$ razy większa niż dwumianowa o tej samej średniej.

## Związki

- $\alpha=\beta=1$: jednostajny na $\{0,\dots,n\}$. Niewiedza o monecie przenosi się na niewiedzę o wyniku.
- $\alpha,\beta\to\infty$ przy stałym $\alpha/(\alpha+\beta)=p$: [dwumianowy](dwumianowy.html), bo dołożona kula przestaje cokolwiek zmieniać.
- Udział czarnych kul w urnie zbiega przy $n\to\infty$ do zmiennej o [rozkładzie beta](beta.html).
- Ta sama losowa moneta, ale rzucana do $r$-tego sukcesu: [odwrotny Markowa–Pólyi](markow-polya.html).

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/Beta-binomial_distribution) · [MathWorld](https://mathworld.wolfram.com/BetaBinomialDistribution.html) · [Book of Statistical Proofs](https://statproofbook.github.io/D/betabin) · [Random: urna Pólyi](https://www.randomservices.org/random/urn/Polya.html) · [Random: proces beta-Bernoulliego](https://www.randomservices.org/random/bernoulli/BetaBernoulli.html)
