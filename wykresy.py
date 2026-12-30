#!/usr/bin/env python3
"""Wykresy gęstości jako SVG, bez zależności.

python3 wykresy.py          wypisuje nazwy wykresów
python3 wykresy.py NAZWA    wypisuje SVG na wyjście
"""
import sys
from math import comb, exp, factorial, floor, lgamma, log, log10, pi, sqrt


def beta_fn(a, b):
    return exp(lgamma(a) + lgamma(b) - lgamma(a + b))


# --- rozkłady dyskretne ---

def borel(a):
    return lambda k: exp(-a * k + (k - 1) * log(a * k) - lgamma(k + 1))


def dwumianowy(n, p):
    return lambda k: comb(n, k) * p**k * (1 - p)**(n - k)


def beta_dwumianowy(n, a, b):
    return lambda k: comb(n, k) * beta_fn(k + a, n - k + b) / beta_fn(a, b)


def ujemny_dwumianowy(r, p):
    return lambda k: exp(lgamma(k + r) - lgamma(r) - lgamma(k + 1)) * (1 - p)**r * p**k


def geometryczny(p):
    return lambda k: (1 - p)**(k - 1) * p


def hipergeometryczny(N, K, n):
    return lambda k: comb(K, k) * comb(N - K, n - k) / comb(N, n)


def jednostajny_dyskretny(a, b):
    return lambda k: 1 / (b - a + 1) if a <= k <= b else 0


def markow_polya(r, a, b):
    return lambda k: (exp(lgamma(r + k) - lgamma(r) - lgamma(k + 1))
                      * beta_fn(a + r, b + k) / beta_fn(a, b))


def poisson(l):
    return lambda k: exp(-l) * l**k / factorial(k)


def skellam(l1, l2):
    return lambda k: sum(poisson(l1)(m + k) * poisson(l2)(m)
                         for m in range(max(0, -k), 60))


def delaporte(l, a, b):
    ujemny = ujemny_dwumianowy(a, b / (1 + b))
    return lambda k: sum(ujemny(j) * poisson(l)(k - j) for j in range(k + 1))


def zeta(s):
    # suma do N i poprawka Eulera-Maclaurina na ogon
    N = 1000
    norma = sum(k**-s for k in range(1, N)) + N**(1 - s) / (s - 1) + N**-s / 2
    return lambda k: k**-s / norma


# --- rozkłady ciągłe ---

def jednostajny(a, b):
    return lambda x: 1 / (b - a) if a <= x <= b else 0


def normalny(m, s):
    return lambda x: exp(-(x - m)**2 / (2 * s * s)) / (s * sqrt(2 * pi))


def gamma(a, b):
    def f(x):
        if x == 0:
            return b if a == 1 else 0
        return exp(a * log(b) + (a - 1) * log(x) - b * x - lgamma(a))
    return f


def chi_kwadrat(k):
    return gamma(k / 2, 1 / 2)


def beta(a, b):
    return lambda x: x**(a - 1) * (1 - x)**(b - 1) / beta_fn(a, b)


def cauchy(x0, g):
    return lambda x: g / (pi * ((x - x0)**2 + g * g))


def laplace(m, b):
    return lambda x: exp(-abs(x - m) / b) / (2 * b)


def snedecor(u, w):
    return lambda x: (u**(u / 2) * w**(w / 2) * x**(u / 2 - 1)
                      * (u * x + w)**(-(u + w) / 2) / beta_fn(u / 2, w / 2))


def student(r):
    return lambda x: ((1 + x * x / r)**(-(r + 1) / 2)
                      * exp(lgamma((r + 1) / 2) - lgamma(r / 2)) / sqrt(r * pi))


def weibull(l, k):
    return lambda x: k / l * (x / l)**(k - 1) * exp(-(x / l)**k)


# nazwa: (dyskretny?, początek, koniec, [(opis, gęstość), ...])
WYKRESY = {
    "borel": (True, 1, 12, [("α = 0,2", borel(.2)), ("α = 0,5", borel(.5)), ("α = 0,8", borel(.8))]),
    "dwumianowy": (True, 0, 20, [("n = 20, p = 0,2", dwumianowy(20, .2)), ("n = 20, p = 0,5", dwumianowy(20, .5)), ("n = 20, p = 0,8", dwumianowy(20, .8))]),
    "beta-dwumianowy": (True, 0, 10, [("n = 10, α = 1, β = 1", beta_dwumianowy(10, 1, 1)), ("n = 10, α = 2, β = 5", beta_dwumianowy(10, 2, 5)), ("n = 10, α = 0,5, β = 0,5", beta_dwumianowy(10, .5, .5))]),
    "ujemny-dwumianowy": (True, 0, 20, [("r = 1, p = 0,5", ujemny_dwumianowy(1, .5)), ("r = 5, p = 0,5", ujemny_dwumianowy(5, .5)), ("r = 10, p = 0,5", ujemny_dwumianowy(10, .5))]),
    "geometryczny": (True, 1, 12, [("p = 0,2", geometryczny(.2)), ("p = 0,5", geometryczny(.5)), ("p = 0,8", geometryczny(.8))]),
    "hipergeometryczny": (True, 0, 10, [("N = 50, K = 10, n = 10", hipergeometryczny(50, 10, 10)), ("N = 50, K = 25, n = 10", hipergeometryczny(50, 25, 10)), ("N = 50, K = 40, n = 10", hipergeometryczny(50, 40, 10))]),
    "jednostajny-dyskretny": (True, 0, 10, [("a = 1, b = 6", jednostajny_dyskretny(1, 6)), ("a = 0, b = 9", jednostajny_dyskretny(0, 9))]),
    "markow-polya": (True, 0, 15, [("r = 3, α = 4, β = 2", markow_polya(3, 4, 2)), ("r = 3, α = 4, β = 4", markow_polya(3, 4, 4)), ("r = 6, α = 4, β = 4", markow_polya(6, 4, 4))]),
    "poisson": (True, 0, 20, [("λ = 1", poisson(1)), ("λ = 4", poisson(4)), ("λ = 10", poisson(10))]),
    "skellam": (True, -8, 8, [("λ₁ = 1, λ₂ = 1", skellam(1, 1)), ("λ₁ = 3, λ₂ = 3", skellam(3, 3)), ("λ₁ = 3, λ₂ = 1", skellam(3, 1))]),
    "delaporte": (True, 0, 15, [("λ = 1, α = 1, β = 1", delaporte(1, 1, 1)), ("λ = 1, α = 2, β = 2", delaporte(1, 2, 2)), ("λ = 4, α = 1, β = 1", delaporte(4, 1, 1))]),
    "zeta": (True, 1, 10, [("s = 1,5", zeta(1.5)), ("s = 2", zeta(2)), ("s = 3", zeta(3))]),
    "jednostajny": (False, -1, 5, [("a = 0, b = 1", jednostajny(0, 1)), ("a = 0, b = 2", jednostajny(0, 2)), ("a = 1, b = 4", jednostajny(1, 4))]),
    "normalny": (False, -5, 5, [("μ = 0, σ = 1", normalny(0, 1)), ("μ = 0, σ = 2", normalny(0, 2)), ("μ = −2, σ = 0,5", normalny(-2, .5))]),
    "chi-kwadrat": (False, 0, 10, [("k = 2", chi_kwadrat(2)), ("k = 3", chi_kwadrat(3)), ("k = 5", chi_kwadrat(5))]),
    "wykladniczy": (False, 0, 5, [("λ = 0,5", gamma(1, .5)), ("λ = 1", gamma(1, 1)), ("λ = 1,5", gamma(1, 1.5))]),
    "beta": (False, 0, 1, [("α = 2, β = 2", beta(2, 2)), ("α = 2, β = 5", beta(2, 5)), ("α = 5, β = 1", beta(5, 1))]),
    "gamma": (False, 0, 12, [("α = 1, β = 0,5", gamma(1, .5)), ("α = 3, β = 0,5", gamma(3, .5)), ("α = 5, β = 1", gamma(5, 1))]),
    "cauchy": (False, -5, 5, [("x₀ = 0, γ = 0,5", cauchy(0, .5)), ("x₀ = 0, γ = 1", cauchy(0, 1)), ("x₀ = −2, γ = 1", cauchy(-2, 1))]),
    "laplace": (False, -6, 6, [("μ = 0, b = 1", laplace(0, 1)), ("μ = 0, b = 2", laplace(0, 2)), ("μ = −2, b = 1", laplace(-2, 1))]),
    "snedecor": (False, 0, 4, [("u = 2, w = 2", snedecor(2, 2)), ("u = 5, w = 4", snedecor(5, 4)), ("u = 20, w = 20", snedecor(20, 20))]),
    "student": (False, -5, 5, [("r = 1", student(1)), ("r = 3", student(3)), ("r = 30", student(30))]),
    "weibull": (False, 0, 3, [("λ = 1, k = 1", weibull(1, 1)), ("λ = 1, k = 2", weibull(1, 2)), ("λ = 1, k = 5", weibull(1, 5))]),
}

STYLE = [("#1f6fd6", ""), ("#e0662b", "9 5"), ("#0a9f77", "2 4")]
W, H, LEWY, PRAWY, GORA, DOL = 560, 300, 46, 12, 62, 28


def krok(zakres, ile):
    """Okrągły krok podziałki: 1, 2 lub 5 razy potęga dziesiątki."""
    surowy = zakres / ile
    rzad = 10 ** floor(log10(surowy))
    return next(m * rzad for m in (1, 2, 5, 10) if m * rzad >= surowy * .999)


def liczba(x):
    return f"{round(x, 10):g}".replace(".", ",").replace("-", "−")


def svg(nazwa):
    dyskretny, x0, x1, krzywe = WYKRESY[nazwa]
    if dyskretny:
        xs = list(range(x0, x1 + 1))
    else:
        xs = [x0 + (x1 - x0) * i / 600 for i in range(601)]
    dane = [[f(x) for x in xs] for _, f in krzywe]
    ymax = max(map(max, dane)) * 1.05
    margines = .3 if dyskretny else 0
    x0, x1 = x0 - margines, x1 + margines

    def X(x):
        return LEWY + (x - x0) / (x1 - x0) * (W - LEWY - PRAWY)

    def Y(y):
        return H - DOL - y / ymax * (H - GORA - DOL)

    o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" '
         'font-family="Georgia, serif" font-size="13" fill="#444">']
    dy = krok(ymax, 5)
    for i in range(floor(ymax / dy) + 1):
        y = Y(i * dy)
        o.append(f'<path d="M{LEWY} {y:.1f}H{W - PRAWY}" stroke="{"#888" if i == 0 else "#e4e4e4"}"/>'
                 f'<text x="{LEWY - 6}" y="{y + 4:.1f}" text-anchor="end">{liczba(i * dy)}</text>')
    dx = krok(x1 - x0, 13)
    if dyskretny:
        dx = max(1, dx)
    i = -floor(-x0 / dx)
    while i * dx <= x1:
        o.append(f'<text x="{X(i * dx):.1f}" y="{H - 8}" text-anchor="middle">{liczba(i * dx)}</text>')
        i += 1
    for nr, ((opis, _), ys, (kolor, kreski)) in enumerate(zip(krzywe, dane, STYLE)):
        linia = "M" + "L".join(f"{X(x):.1f} {Y(y):.1f}" for x, y in zip(xs, ys))
        o.append(f'<path d="{linia}" fill="none" stroke="{kolor}" '
                 f'stroke-width="{1.2 if dyskretny else 2.2}" stroke-dasharray="{kreski}"/>')
        if dyskretny:
            o += [f'<circle cx="{X(x):.1f}" cy="{Y(y):.1f}" r="3.5" fill="{kolor}"/>'
                  for x, y in zip(xs, ys)]
        ly = 14 + 17 * nr
        o.append(f'<path d="M{W - 210} {ly}h28" stroke="{kolor}" stroke-width="2.2" '
                 f'stroke-dasharray="{kreski}"/><text x="{W - 174}" y="{ly + 4}">{opis}</text>')
    o.append("</svg>")
    return "\n".join(o)


if __name__ == "__main__":
    print(svg(sys.argv[1]) if len(sys.argv) > 1 else "\n".join(WYKRESY))
