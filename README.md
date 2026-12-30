# webpage-probability

Strona o rozkładach prawdopodobieństwa: wzory, ich wyprowadzenia (zwijane) i to, skąd który rozkład się bierze.

## Budowanie

Potrzebne: GNU make i [pandoc](https://pandoc.org).

```sh
make                                          # podgląd w ./public
DEPLOY_PROBABILITY=~/domains/.../public_html make   # zapis do podanego katalogu
```

Ścieżka nie może zawierać spacji. Make niczego nie usuwa z katalogu docelowego.

## Pliki

- `tresc/*.md` – treść; każdy plik to jedna podstrona, `index.md` to strona główna
- `statyczne/wykresy.js` – interaktywne wykresy gęstości, bez bibliotek
- `szablon.html`, `statyczne/` – szablon HTML, CSS i fonty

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
3. Jeśli ma mieć wykres, dodaj `nazwa` do `ROZKLADY` w `statyczne/wykresy.js` i wstaw `<figure class="wykres" data-rozklad="nazwa"></figure>`.

## Fonty i kolory

Zestaw z „Matematyki konkretnej”: tekst Concrete, nagłówki Computer Modern Bold (z CM Unicode, SIL OFL, `statyczne/concrete-LICENSE.txt`), wzory AMS Euler (dodatek do MathJaxa, z CDN). Kolory krzywych: schemat „bright” Paula Tola.
