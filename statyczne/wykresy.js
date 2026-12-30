// Interaktywne wykresy gęstości. Miejsce na wykres w treści:
//   <figure class="wykres" data-rozklad="NAZWA"></figure>
'use strict';

// Schemat „bright” Paula Tola; kolejność taka, żeby dobrze wyglądało dowolne N pierwszych.
const KOLORY = ['#4477AA', '#EE6677', '#228833', '#AA3377', '#CCBB44', '#66CCEE'];

// --- funkcje pomocnicze ---

const { exp, log, sqrt, abs, PI, min, max, floor, ceil, round } = Math;

// logarytm funkcji gamma dla x > 0 (przybliżenie Lanczosa)
function lgamma(x) {
  if (x < .5) return log(PI / Math.sin(PI * x)) - lgamma(1 - x);
  const c = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059,
    12.507343278686905, -.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  const s = c.reduce((suma, ci, i) => suma + ci / (x + i), .99999999999980993);
  const t = x + 6.5;
  return .5 * log(2 * PI) + (x - .5) * log(t) - t + log(s);
}
const lbeta = (a, b) => lgamma(a) + lgamma(b) - lgamma(a + b);
const lsymbol = (n, k) => lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1);
const alog = (a, x) => a === 0 ? 0 : a * log(x);   // a·log(x), także dla a = 0, x = 0

const poisson = l => k => exp(k * log(l) - l - lgamma(k + 1));
const ujemny = (r, p) => k => exp(lgamma(k + r) - lgamma(r) - lgamma(k + 1) + r * log(1 - p) + k * log(p));
const gamma = (a, b) => x => x < 0 ? 0 : exp(a * log(b) + alog(a - 1, x) - b * x - lgamma(a));
const suma = (od, ile, f) => { let s = 0; for (let i = od; i <= ile; i++) s += f(i); return s; };

function zeta(s) {
  const N = 1000;   // suma i poprawka Eulera–Maclaurina na ogon
  return suma(1, N - 1, k => k ** -s) + N ** (1 - s) / (s - 1) + N ** -s / 2;
}

// --- rozkłady ---
//
// parametry: [symbol, najmniejsza wartość, największa, krok]
// przyklady: wartości parametrów krzywych pokazywanych na początku
// gestosc:   (parametry) => x => wartość
// nosnik:    dyskretne; najmniejsza i największa wartość zmiennej
// okno:      zakres osi x; dla dyskretnych można pominąć, wtedy obejmuje 99,5% masy, najwyżej do `koniec`
// popraw:    pilnuje zależności między parametrami

const ROZKLADY = {
  'borel': {
    dyskretny: true, koniec: 20,
    parametry: [['α', .01, .99, .01]], przyklady: [[.2], [.5], [.8]],
    gestosc: a => k => exp(-a * k + (k - 1) * log(a * k) - lgamma(k + 1)),
    nosnik: () => [1, Infinity],
  },
  'dwumianowy': {
    dyskretny: true,
    parametry: [['n', 1, 60, 1], ['p', .01, .99, .01]], przyklady: [[20, .2], [20, .5], [20, .8]],
    gestosc: (n, p) => k => exp(lsymbol(n, k) + k * log(p) + (n - k) * log(1 - p)),
    nosnik: n => [0, n], okno: n => [0, n],
  },
  'beta-dwumianowy': {
    dyskretny: true,
    parametry: [['n', 1, 40, 1], ['α', .1, 20, .1], ['β', .1, 20, .1]],
    przyklady: [[10, 1, 1], [10, 2, 5], [10, .5, .5]],
    gestosc: (n, a, b) => k => exp(lsymbol(n, k) + lbeta(k + a, n - k + b) - lbeta(a, b)),
    nosnik: n => [0, n], okno: n => [0, n],
  },
  'ujemny-dwumianowy': {
    dyskretny: true, koniec: 60,
    parametry: [['r', .5, 20, .5], ['p', .01, .95, .01]], przyklady: [[1, .5], [5, .5], [10, .5]],
    gestosc: ujemny,
    nosnik: () => [0, Infinity],
  },
  'geometryczny': {
    dyskretny: true, koniec: 40,
    parametry: [['p', .02, .99, .01]], przyklady: [[.2], [.5], [.8]],
    gestosc: p => k => p * (1 - p) ** (k - 1),
    nosnik: () => [1, Infinity],
  },
  'hipergeometryczny': {
    dyskretny: true,
    parametry: [['N', 1, 100, 1], ['K', 0, 100, 1], ['n', 1, 40, 1]],
    przyklady: [[50, 10, 10], [50, 25, 10], [50, 40, 10]],
    popraw: (N, K, n) => [N, min(K, N), min(n, N)],
    gestosc: (N, K, n) => k => exp(lsymbol(K, k) + lsymbol(N - K, n - k) - lsymbol(N, n)),
    nosnik: (N, K, n) => [max(0, n + K - N), min(n, K)], okno: (N, K, n) => [0, n],
  },
  'jednostajny-dyskretny': {
    dyskretny: true,
    parametry: [['a', -10, 20, 1], ['b', -10, 20, 1]], przyklady: [[1, 6], [0, 9]],
    popraw: (a, b) => [a, max(a, b)],
    gestosc: (a, b) => () => 1 / (b - a + 1),
    nosnik: (a, b) => [a, b], okno: (a, b) => [min(0, a), b],
  },
  'markow-polya': {
    dyskretny: true, koniec: 30,
    parametry: [['r', .5, 20, .5], ['α', .1, 20, .1], ['β', .1, 20, .1]],
    przyklady: [[3, 4, 2], [3, 4, 4], [6, 4, 4]],
    gestosc: (r, a, b) => k => exp(lgamma(r + k) - lgamma(r) - lgamma(k + 1) + lbeta(a + r, b + k) - lbeta(a, b)),
    nosnik: () => [0, Infinity],
  },
  'poisson': {
    dyskretny: true, koniec: 60,
    parametry: [['λ', .1, 30, .1]], przyklady: [[1], [4], [10]],
    gestosc: poisson,
    nosnik: () => [0, Infinity],
  },
  'skellam': {
    dyskretny: true,
    parametry: [['λ₁', .1, 15, .1], ['λ₂', .1, 15, .1]], przyklady: [[1, 1], [3, 3], [3, 1]],
    gestosc: (l1, l2) => k => suma(max(0, -k), 80, m => poisson(l1)(m + k) * poisson(l2)(m)),
    nosnik: () => [-Infinity, Infinity],
    okno: (l1, l2) => [floor(l1 - l2 - 3 * sqrt(l1 + l2)), ceil(l1 - l2 + 3 * sqrt(l1 + l2))],
  },
  'delaporte': {
    dyskretny: true, koniec: 60,
    parametry: [['λ', .1, 15, .1], ['α', .1, 10, .1], ['β', .1, 5, .1]],
    przyklady: [[1, 1, 1], [1, 2, 2], [4, 1, 1]],
    gestosc: (l, a, b) => k => suma(0, k, j => ujemny(a, b / (1 + b))(j) * poisson(l)(k - j)),
    nosnik: () => [0, Infinity],
  },
  'zeta': {
    dyskretny: true, koniec: 12,
    parametry: [['s', 1.05, 6, .05]], przyklady: [[1.5], [2], [3]],
    gestosc: s => { const norma = zeta(s); return k => k ** -s / norma; },
    nosnik: () => [1, Infinity],
  },
  'jednostajny': {
    parametry: [['a', -5, 5, .1], ['b', -5, 5, .1]], przyklady: [[0, 1], [0, 2], [1, 4]],
    popraw: (a, b) => a < b ? [a, b] : a < 5 ? [a, round(10 * a + 1) / 10] : [4.9, 5],
    gestosc: (a, b) => x => x >= a && x <= b ? 1 / (b - a) : 0,
    okno: (a, b) => [a - .5, b + .5],
  },
  'normalny': {
    parametry: [['μ', -5, 5, .1], ['σ', .1, 5, .1]], przyklady: [[0, 1], [0, 2], [-2, .5]],
    gestosc: (m, s) => x => exp(-((x - m) ** 2) / (2 * s * s)) / (s * sqrt(2 * PI)),
    okno: (m, s) => [m - 3 * s, m + 3 * s],
  },
  'chi-kwadrat': {
    parametry: [['k', 1, 30, 1]], przyklady: [[2], [3], [5]],
    gestosc: k => gamma(k / 2, 1 / 2),
    okno: k => [0, k + 3 * sqrt(2 * k)],
  },
  'wykladniczy': {
    parametry: [['λ', .1, 5, .1]], przyklady: [[.5], [1], [1.5]],
    gestosc: l => gamma(1, l),
    okno: l => [0, 3 / l],
  },
  'beta': {
    parametry: [['α', .1, 20, .1], ['β', .1, 20, .1]], przyklady: [[2, 2], [2, 5], [5, 1]],
    gestosc: (a, b) => x => exp(alog(a - 1, x) + alog(b - 1, 1 - x) - lbeta(a, b)),
    okno: () => [0, 1],
  },
  'gamma': {
    parametry: [['α', .1, 20, .1], ['β', .1, 5, .1]], przyklady: [[1, .5], [3, .5], [5, 1]],
    gestosc: gamma,
    okno: (a, b) => [0, (a + 3 * sqrt(a)) / b],
  },
  'cauchy': {
    parametry: [['x₀', -5, 5, .1], ['γ', .1, 5, .1]], przyklady: [[0, .5], [0, 1], [-2, 1]],
    gestosc: (x0, g) => x => g / (PI * ((x - x0) ** 2 + g * g)),
    okno: (x0, g) => [x0 - 5 * g, x0 + 5 * g],
  },
  'laplace': {
    parametry: [['μ', -5, 5, .1], ['b', .1, 5, .1]], przyklady: [[0, 1], [0, 2], [-2, 1]],
    gestosc: (m, b) => x => exp(-abs(x - m) / b) / (2 * b),
    okno: (m, b) => [m - 4 * b, m + 4 * b],
  },
  'snedecor': {
    parametry: [['u', 1, 60, 1], ['w', 1, 60, 1]], przyklady: [[2, 2], [5, 4], [20, 20]],
    gestosc: (u, w) => x => exp((u * log(u) + w * log(w)) / 2 + alog(u / 2 - 1, x)
      - (u + w) / 2 * log(u * x + w) - lbeta(u / 2, w / 2)),
    okno: () => [0, 4],
  },
  'student': {
    parametry: [['r', 1, 60, 1]], przyklady: [[1], [3], [30]],
    gestosc: r => x => exp(lgamma((r + 1) / 2) - lgamma(r / 2) - (r + 1) / 2 * log(1 + x * x / r)) / sqrt(r * PI),
    okno: () => [-5, 5],
  },
  'weibull': {
    parametry: [['λ', .1, 5, .1], ['k', .1, 10, .1]], przyklady: [[1, 1], [1, 2], [1, 5]],
    gestosc: (l, k) => x => exp(log(k / l) + alog(k - 1, x / l) - (x / l) ** k),
    okno: (l, k) => [0, l * min(4, 4 ** (1 / k))],
  },
};

// --- rysowanie ---

const W = 560, H = 260, LEWY = 46, PRAWY = 12, GORA = 10, DOL = 26, PROBEK = 600;

const liczba = x => String(Number(x.toPrecision(4))).replace('.', ',').replace('-', '−');

// okrągły krok podziałki: 1, 2 lub 5 razy potęga dziesiątki
function krok(zakres, ile) {
  const surowy = zakres / ile;
  const rzad = 10 ** floor(Math.log10(surowy));
  return [1, 2, 5, 10].map(m => m * rzad).find(d => d >= surowy * .999);
}

function podzialka(od, ile, d) {
  const wynik = [];
  for (let i = ceil(od / d - 1e-9); i * d <= ile + d * 1e-9; i++) wynik.push(i * d);
  return wynik;
}

function element(nazwa, atrybuty = {}, ...dzieci) {
  const e = document.createElement(nazwa);
  Object.assign(e, atrybuty);
  e.append(...dzieci);
  return e;
}

function oknoKrzywej(R, p) {
  if (R.okno) return R.okno(...p);
  const f = R.gestosc(...p);
  const [k0] = R.nosnik(...p);
  let k = k0;
  for (let masa = f(k); masa < .995 && k < R.koniec; masa += f(k)) k++;
  return [k0, k];
}

function wykres(figure) {
  const R = ROZKLADY[figure.dataset.rozklad];
  const przyklady = () => R.przyklady.map((p, i) => ({ p: [...p], kolor: i }));
  const opis = c => R.parametry.map(([s], i) => `${s} = ${liczba(c.p[i])}`).join('; ');
  const probka = c => {
    const e = element('i');
    e.style.background = KOLORY[c.kolor];
    return e;
  };
  let krzywe = przyklady(), wybrana = krzywe[0], uklad = null;

  const plotno = element('div', { className: 'plotno', tabIndex: 0 });
  plotno.setAttribute('role', 'img');
  plotno.setAttribute('aria-label', 'Wykres gęstości; strzałki w lewo i w prawo odczytują wartości');
  const rysunek = element('div');
  const dymek = element('div', { className: 'dymek', hidden: true });
  plotno.append(rysunek, dymek);
  const legenda = element('div', { className: 'krzywe' });
  const akcje = element('div', { className: 'krzywe' });
  const suwaki = element('div', { className: 'suwaki' });
  figure.append(plotno, legenda, akcje, suwaki);

  function rysuj() {
    const okna = krzywe.map(c => oknoKrzywej(R, c.p));
    let x0 = min(...okna.map(o => o[0])), x1 = max(...okna.map(o => o[1]));
    if (x0 === x1) x1++;
    let dx = krok(x1 - x0, 12);
    if (R.dyskretny) {
      dx = max(1, dx);
    } else {
      x0 = floor(x0 / dx + 1e-9) * dx;
      x1 = ceil(x1 / dx - 1e-9) * dx;
    }

    let szczyt = 0;
    const dane = krzywe.map(c => {
      const f = R.gestosc(...c.p);
      let xs;
      if (R.dyskretny) {
        const [a, b] = R.nosnik(...c.p);
        xs = [];
        for (let k = max(a, x0); k <= min(b, x1); k++) xs.push(k);
      } else {
        xs = Array.from({ length: PROBEK + 1 }, (_, i) => x0 + (x1 - x0) * i / PROBEK);
      }
      const ys = xs.map(f);
      // Przy asymptocie pionowej o skali decyduje reszta krzywej.
      const nieskonczone = ys.flatMap((y, i) => y === Infinity ? [i] : []);
      ys.forEach((y, i) => {
        if (nieskonczone.every(j => abs(i - j) > PROBEK / 50)) szczyt = max(szczyt, y);
      });
      return { c, f, xs, ys };
    });
    const dy = krok(szczyt, 5);
    const ymax = ceil(szczyt / dy - 1e-9) * dy;

    const zapas = R.dyskretny ? .4 : 0;
    const X = x => LEWY + (x - x0 + zapas) / (x1 - x0 + 2 * zapas) * (W - LEWY - PRAWY);
    const Y = y => H - DOL - min(y / ymax, 2) * (H - GORA - DOL);
    uklad = { x0, x1, X, dane, zapas };

    const id = `obszar-${figure.dataset.rozklad}`;
    const o = [`<svg viewBox="0 0 ${W} ${H}"><clipPath id="${id}"><rect x="${LEWY}" y="${GORA - 5}" `
      + `width="${W - LEWY - PRAWY}" height="${H - GORA - DOL + 10}"/></clipPath>`];
    for (const y of podzialka(0, ymax, dy)) {
      o.push(`<path d="M${LEWY} ${Y(y)}H${W - PRAWY}" stroke="${y === 0 ? '#888' : '#e4e4e4'}"/>`
        + `<text x="${LEWY - 6}" y="${Y(y) + 4}" text-anchor="end">${liczba(y)}</text>`);
    }
    for (const x of podzialka(x0, x1, dx)) {
      o.push(`<text x="${X(x)}" y="${H - 7}" text-anchor="middle">${liczba(x)}</text>`);
    }
    o.push(`<path class="celownik" stroke="#999" visibility="hidden"/><g clip-path="url(#${id})">`);
    const naWierzchu = [...dane].sort((a, b) => (a.c === wybrana) - (b.c === wybrana));
    for (const { c, xs, ys } of naWierzchu) {
      const punkty = xs.map((x, i) => [X(x).toFixed(1), Y(ys[i]).toFixed(1)]);
      const grubosc = (c === wybrana ? 3 : 2) - (R.dyskretny ? .8 : 0);
      o.push(`<path d="M${punkty.map(p => p.join(' ')).join('L')}" fill="none" `
        + `stroke="${KOLORY[c.kolor]}" stroke-width="${grubosc}" stroke-linejoin="round"/>`);
      if (R.dyskretny) {
        const r = c === wybrana ? 4.5 : 3.5;
        o.push(...punkty.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${KOLORY[c.kolor]}"/>`));
      }
    }
    o.push('</g></svg>');
    rysunek.innerHTML = o.join('');
    dymek.hidden = true;
  }

  function pokazLegende() {
    const guziki = krzywe.map(c => {
      const b = element('button', { type: 'button', onclick: () => { wybrana = c; wszystko(); } }, probka(c), opis(c));
      b.setAttribute('aria-pressed', c === wybrana);
      return b;
    });
    const akcja = (tekst, onclick, disabled = false) =>
      element('button', { type: 'button', className: 'akcja', onclick, disabled }, tekst);
    legenda.replaceChildren(...guziki);
    akcje.replaceChildren(
      akcja('dodaj', () => {
        const wolny = KOLORY.findIndex((_, i) => krzywe.every(c => c.kolor !== i));
        wybrana = { p: [...wybrana.p], kolor: wolny };
        krzywe.push(wybrana);
        wszystko();
      }, krzywe.length === KOLORY.length),
      akcja('usuń', () => {
        const i = krzywe.indexOf(wybrana);
        krzywe.splice(i, 1);
        wybrana = krzywe[min(i, krzywe.length - 1)];
        wszystko();
      }, krzywe.length === 1),
      akcja('przykłady', () => {
        krzywe = przyklady();
        wybrana = krzywe[0];
        wszystko();
      }));
  }

  function pokazSuwaki() {
    const pola = [];
    const ustaw = (i, wartosc) => {
      const [, od, ile] = R.parametry[i];
      if (Number.isFinite(wartosc)) wybrana.p[i] = min(ile, max(od, wartosc));
      if (R.popraw) wybrana.p = R.popraw(...wybrana.p);
      pola.forEach((para, j) => para.forEach(e => { e.value = wybrana.p[j]; }));
      rysuj();
      pokazLegende();
    };
    suwaki.replaceChildren(...R.parametry.map(([symbol, od, ile, co], i) => {
      const wspolne = { min: od, max: ile, step: co, value: wybrana.p[i] };
      const suwak = element('input', { type: 'range', ...wspolne, oninput: () => ustaw(i, suwak.valueAsNumber) });
      const pole = element('input', { type: 'number', ...wspolne, onchange: () => ustaw(i, pole.valueAsNumber) });
      suwak.setAttribute('aria-label', symbol);
      pole.setAttribute('aria-label', symbol);
      pola.push([suwak, pole]);
      return element('div', {}, element('span', {}, symbol), suwak, pole);
    }));
  }

  function odczyt(x) {
    const { x0, x1, X, dane } = uklad;
    x = min(x1, max(x0, x));
    if (R.dyskretny) x = round(x);
    odczyt.x = x;
    const celownik = rysunek.querySelector('.celownik');
    celownik.setAttribute('d', `M${X(x)} ${GORA}V${H - DOL}`);
    celownik.setAttribute('visibility', 'visible');
    dymek.replaceChildren(element('div', {}, `${R.dyskretny ? 'k' : 'x'} = ${liczba(Number(x.toPrecision(3)))}`),
      ...dane.map(({ c, f }) => {
        const [a, b] = R.dyskretny ? R.nosnik(...c.p) : [x, x];
        const y = x < a || x > b ? 0 : f(x);
        return element('div', {}, probka(c), y === Infinity ? '∞' : liczba(y < 5e-5 ? 0 : Number(y.toPrecision(3))));
      }));
    dymek.hidden = false;
    const naPrawo = X(x) < W / 2;
    dymek.style.left = naPrawo ? `${(X(x) + 8) / W * 100}%` : '';
    dymek.style.right = naPrawo ? '' : `${(W - X(x) + 8) / W * 100}%`;
  }
  const schowaj = () => {
    dymek.hidden = true;
    rysunek.querySelector('.celownik').setAttribute('visibility', 'hidden');
  };
  const zMyszy = e => {
    const r = rysunek.getBoundingClientRect();
    const { x0, x1, zapas } = uklad;
    const u = ((e.clientX - r.left) / r.width * W - LEWY) / (W - LEWY - PRAWY);
    odczyt(x0 - zapas + u * (x1 - x0 + 2 * zapas));
  };
  plotno.onpointermove = plotno.onpointerdown = zMyszy;
  plotno.onpointerleave = plotno.onblur = schowaj;
  plotno.onkeydown = e => {
    const strona = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!strona) return;
    e.preventDefault();
    const { x0, x1 } = uklad;
    odczyt((odczyt.x ?? x0) + strona * (R.dyskretny ? 1 : (x1 - x0) / 50));
  };

  function wszystko() {
    rysuj();
    pokazLegende();
    pokazSuwaki();
  }
  wszystko();
}

document.querySelectorAll('figure.wykres').forEach(wykres);
