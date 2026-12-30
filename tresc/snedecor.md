---
title: Rozkład F-Snedecora
opis: Iloraz dwóch niezależnych zmiennych chi-kwadrat podzielonych przez stopnie swobody.
---

Rozkład ilorazu $\dfrac{U/u}{W/w}$, gdzie $U\sim\chi^2_u$ i $W\sim\chi^2_w$ są niezależne. Dla $x>0$:

$$f(x)=\frac1{x\,\mathrm B(\frac u2,\frac w2)}\sqrt{\frac{(ux)^u\,w^w}{(ux+w)^{u+w}}}$$

<figure class="wykres" data-rozklad="snedecor"></figure>

## Skąd się bierze

Z porównywania rozrzutów. Mamy dwie niezależne próby normalne o tej samej wariancji. Każda daje jej oszacowanie, proporcjonalne do [chi-kwadrat](chi-kwadrat.html) przez stopnie swobody. Ich iloraz powinien być bliski jedynki, a rozkład $F$ mówi, jak bardzo wolno mu od niej odbiegać. Na tym stoi analiza wariancji.

<details><summary>Wyprowadzenie gęstości</summary>

Najpierw $R=U/W$. Ze [wzoru na iloraz](podstawy.html#gęstość-sumy-i-ilorazu), przy $s=\frac{u+w}2$,

$$f_R(r)=\int_0^\infty y\cdot\frac{(ry)^{u/2-1}e^{-ry/2}}{2^{u/2}\Gamma(\frac u2)}\cdot\frac{y^{w/2-1}e^{-y/2}}{2^{w/2}\Gamma(\frac w2)}\,\mathrm dy=\frac{r^{u/2-1}}{2^s\Gamma(\frac u2)\Gamma(\frac w2)}\int_0^\infty y^{s-1}e^{-(1+r)y/2}\,\mathrm dy.$$

Ostatnia całka to $\Gamma(s)\,2^s(1+r)^{-s}$, więc

$$f_R(r)=\frac{r^{u/2-1}(1+r)^{-(u+w)/2}}{\mathrm B(\frac u2,\frac w2)}.$$

Szukana zmienna to $\frac wuR$, czyli $f(x)=\frac uwf_R(\frac{ux}w)$. Po uporządkowaniu potęg wychodzi podany wzór.

</details>

## Wzory

**Momenty** dla $w>2m$

$$\mathbb{E}X^m=\left(\frac wu\right)^m\frac{u(u+2)\cdots(u+2m-2)}{(w-2)(w-4)\cdots(w-2m)}$$

<details><summary>Wyprowadzenie</summary>

Z niezależności $\mathbb{E}X^m=(\frac wu)^m\,\mathbb{E}U^m\,\mathbb{E}W^{-m}$, a z definicji funkcji gamma

$$\mathbb{E}U^m=2^m\frac{\Gamma(\frac u2+m)}{\Gamma(\frac u2)}=u(u+2)\cdots(u+2m-2),\qquad \mathbb{E}W^{-m}=2^{-m}\frac{\Gamma(\frac w2-m)}{\Gamma(\frac w2)}=\frac1{(w-2)\cdots(w-2m)}.$$

Dla $w\le2m$ wartość $\mathbb{E}W^{-m}$ jest nieskończona, bo $W$ zbyt często bywa bliskie zera.

</details>

**Miary**

$$\mathbb{E}X=\frac w{w-2}\quad(w>2),\qquad \mathbb{V}X=\frac{2w^2(u+w-2)}{u(w-2)^2(w-4)}\quad(w>4)$$

<details><summary>Wyprowadzenie</summary>

Z momentów dla $m=1,2$:

$$\mathbb{V}X=\frac{w^2(u+2)}{u(w-2)(w-4)}-\frac{w^2}{(w-2)^2}=\frac{w^2}{(w-2)^2}\cdot\frac{(u+2)(w-2)-u(w-4)}{u(w-4)},$$

a licznik ostatniego ułamka to $2(u+w-2)$.

</details>

**Skośność** dla $w>6$

$$\gamma=\frac{(2u+w-2)\sqrt{8(w-4)}}{(w-6)\sqrt{u(u+w-2)}}$$

**Kurtoza** dla $w>8$

$$\kappa=\frac{M}{u(w-6)(w-8)(u+w-2)},$$

$$M=12u(5w-22)(u+w-2)+12(w-4)(w-2)^2$$

<details><summary>Wyprowadzenie</summary>

Momenty $m_1,\dots,m_4$ podstawiamy do

$$\mu_3=m_3-3m_1m_2+2m_1^3,\qquad \mu_4=m_4-4m_1m_3+6m_1^2m_2-3m_1^4.$$

Po rozłożeniu na czynniki

$$\mu_3=\frac{8w^3(u+w-2)(2u+w-2)}{u^2(w-2)^3(w-4)(w-6)},$$

co podzielone przez $(\mathbb{V}X)^{3/2}$ daje $\gamma$. Rachunek dla $\mu_4$ jest taki sam, tylko dłuższy, i lepiej oddać go komputerowi.

</details>

**Funkcja charakterystyczna** wyraża się przez konfluentną funkcję hipergeometryczną Tricomiego $U$; funkcja tworząca momenty nie istnieje.

$$\varphi_X(t)=\frac{\Gamma(\frac{u+w}2)}{\Gamma(\frac w2)}\,U\left(\frac u2,\,1-\frac w2,\,-\frac wu\mathrm it\right)$$

<details><summary>Wyprowadzenie</summary>

Funkcja Tricomiego ma postać całkową $U(a,c,z)=\dfrac1{\Gamma(a)}\displaystyle\int_0^\infty e^{-zr}r^{a-1}(1+r)^{c-a-1}\,\mathrm dr$. Wystarczy zapisać $\mathbb{E}\exp(\mathrm it\frac wuR)$ gęstością $f_R$ i przyjąć $a=\frac u2$, $c=1-\frac w2$, $z=-\frac wu\mathrm it$.

</details>

## Związki

- $1/X$ jest F-Snedecora z zamienionymi stopniami swobody.
- Kwadrat [t-Studenta](student.html) z $r$ stopniami swobody to $F$ z $u=1$, $w=r$.
- $\dfrac{uX}{uX+w}$ ma [rozkład beta](beta.html) z parametrami $\frac u2,\frac w2$.
- Dla $w\to\infty$ zmienna $uX$ zbiega do [chi-kwadrat](chi-kwadrat.html) o $u$ stopniach swobody.

## Linki

[Wikipedia](https://en.wikipedia.org/wiki/F-distribution) · [MathWorld](https://mathworld.wolfram.com/SnedecorsF-Distribution.html) · [Encyclopedia of Mathematics](https://encyclopediaofmath.org/index.php/Fisher-F-distribution) · [NIST](https://www.itl.nist.gov/div898/handbook/eda/section3/eda3665.htm) · [Book of Statistical Proofs](https://statproofbook.github.io/D/f) · [Random](https://www.randomservices.org/random/special/Fisher.html)
