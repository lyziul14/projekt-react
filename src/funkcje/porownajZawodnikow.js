function porownajLiczbe(moja, szukana, tolerancja) {
  if (moja === szukana) {
    return { wartosc: moja, kolor: "green", strzalka: "" };
  }

  const roznica = Math.abs(moja - szukana);
  return {
    wartosc: moja,
    kolor: roznica <= tolerancja ? "yellow" : "red",
    strzalka: szukana > moja ? "↑" : "↓",
  };
}

export function porownajZawodnikow(strzal, cel) {
  return {
    zawodnik: strzal,
    pozycja: {
      wartosc: strzal.pozycja,
      kolor: strzal.pozycja === cel.pozycja ? "green" : "red",
      strzalka: "",
    },
    wiek: porownajLiczbe(strzal.wiek, cel.wiek, 2),
    gole: porownajLiczbe(strzal.gole, cel.gole, 2),
    asysty: porownajLiczbe(strzal.asysty, cel.asysty, 2),
    numer: porownajLiczbe(strzal.numer, cel.numer, 3),
    trafiony: strzal.id === cel.id,
  };
}