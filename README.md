# webpage-probability

Strona o rozkładach prawdopodobieństwa: wzory, ich wyprowadzenia (zwijane) i to, skąd który rozkład się bierze.

## Budowanie

Potrzebne: GNU make, [pandoc](https://pandoc.org) i Python 3 (bez dodatkowych bibliotek).

```sh
make                                          # podgląd w ./public
DEPLOY_PROBABILITY=~/domains/.../public_html make   # zapis do podanego katalogu
```

Ścieżka nie może zawierać spacji. Make niczego nie usuwa z katalogu docelowego.

## Pliki

- `tresc/*.md` – treść; każdy plik to jedna podstrona, `index.md` to strona główna
- `wykresy.py` – wykresy gęstości (SVG)
- `szablon.html`, `statyczne/` – szablon HTML, CSS i font

Wzory pisze się jak w LaTeX-u: `$…$` w tekście, `$$…$$` w osobnym wierszu. Renderuje je MathJax z CDN.

Wyprowadzenie do rozwinięcia (puste wiersze są konieczne):

```html
<details><summary>Wyprowadzenie</summary>

Treść w Markdownie, wzory też.

</details>
```

## Nowy rozkład

1. Dodaj `tresc/nazwa.md` z nagłówkiem `title` i `opis`.
2. Dopisz go do `tresc/index.md`.
3. Jeśli ma mieć wykres, dodaj `nazwa` do słownika `WYKRESY` w `wykresy.py` i wstaw `![](wykresy/nazwa.svg)`.

Font [Alegreya](https://github.com/huertatipografica/Alegreya): licencja SIL OFL 1.1 (`statyczne/alegreya-LICENSE.txt`).
