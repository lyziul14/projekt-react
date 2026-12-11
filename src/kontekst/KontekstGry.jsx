import { createContext, useContext, useEffect, useState } from "react";
import { useZawodnicy } from "../hooki/useZawodnicy";

const KontekstGry = createContext(null);

const PUSTE_STATY = {
  rozegrane: 0,
  wygrane: 0,
  passa: 0,
  najlepszaPassa: 0,
  sumaProb: 0,
  historia: [],
};

function porownaj(moja, cel, tolerancja) {
  if (moja === cel) return { wartosc: moja, kolor: "green", strzalka: "" };
  const roznica = Math.abs(moja - cel);
  return {
    wartosc: moja,
    kolor: roznica <= tolerancja ? "yellow" : "red",
    strzalka: cel > moja ? "↑" : "↓",
  };
}

export function StanGryProvider({ children }) {
  const { zawodnicy, ladowanie, blad } = useZawodnicy();
 const [numerCelu, setNumerCelu] = useState(() =>Math.floor(Math.random() * zawodnicy.length));
  const [proby, setProby] = useState([]);
  const [statystyki, setStatystyki] = useState(() => {
    const zapis = localStorage.getItem("celnystrzal_statystyki");
    return zapis ? JSON.parse(zapis) : PUSTE_STATY;
  });

  useEffect(() => {
    localStorage.setItem("celnystrzal_statystyki", JSON.stringify(statystyki));
  }, [statystyki]);

  const szukanyPilkarz = zawodnicy[numerCelu];
  const wygrana = proby.some((p) => p.trafiony);
  const koniecRundy = wygrana || proby.length >= 6;

  function zapisz(czyWygrana, liczbaProb) {
    const nowaPassa = czyWygrana ? statystyki.passa + 1 : 0;
    setStatystyki({
      rozegrane: statystyki.rozegrane + 1,
      wygrane: czyWygrana ? statystyki.wygrane + 1 : statystyki.wygrane,
      passa: nowaPassa,
      najlepszaPassa: Math.max(nowaPassa, statystyki.najlepszaPassa),
      sumaProb: czyWygrana ? statystyki.sumaProb + liczbaProb : statystyki.sumaProb,
      historia: [
        {
          id: Date.now(),
          imie: szukanyPilkarz ? szukanyPilkarz.imie : "Nieznany",
          wygrana: czyWygrana,
          proby: liczbaProb,
        },
        ...statystyki.historia,
      ],
    });
  }

  function sprawdzStrzal(tekst) {
    if (koniecRundy || !szukanyPilkarz) {
      return { ok: false, komunikat: "Runda jest już zakończona." };
    }

    const pilkarz = zawodnicy.find(
      (z) => z.imie.toLowerCase() === tekst.trim().toLowerCase()
    );
    if (!pilkarz) {
      return { ok: false, komunikat: "Wybierz zawodnika z listy." };
    }
    if (proby.some((p) => p.zawodnik.id === pilkarz.id)) {
      return { ok: false, komunikat: "Ten zawodnik był już sprawdzany." };
    }

    const trafiony = pilkarz.id === szukanyPilkarz.id;
    const noweProby = [
      {
        zawodnik: pilkarz,
        pozycja: {
          wartosc: pilkarz.pozycja,
          kolor: pilkarz.pozycja === szukanyPilkarz.pozycja ? "green" : "red",
          strzalka: "",
        },
        wiek: porownaj(pilkarz.wiek, szukanyPilkarz.wiek, 2),
        gole: porownaj(pilkarz.gole, szukanyPilkarz.gole, 2),
        asysty: porownaj(pilkarz.asysty, szukanyPilkarz.asysty, 2),
        numer: porownaj(pilkarz.numer, szukanyPilkarz.numer, 3),
        trafiony,
      },
      ...proby,
    ];

    setProby(noweProby);

    if (trafiony) {
      zapisz(true, noweProby.length);
      return { ok: true, komunikat: `Trafiono: ${szukanyPilkarz.imie}!` };
    }
    if (noweProby.length >= 6) {
      zapisz(false, 6);
      return { ok: true, komunikat: `Koniec prób. To ${szukanyPilkarz.imie}.` };
    }
    return { ok: true, komunikat: "Zgaduj dalej." };
  }

  function kolejnaRunda() {
  setProby([]);
  setNumerCelu(Math.floor(Math.random() * zawodnicy.length));
}

  function wyczyscStatystyki() {
    setStatystyki(PUSTE_STATY);
  }

  const sredniaProb =
    statystyki.wygrane > 0
      ? (statystyki.sumaProb / statystyki.wygrane).toFixed(1)
      : "0.0";
  const skutecznosc =
    statystyki.rozegrane > 0
      ? `${Math.round((statystyki.wygrane / statystyki.rozegrane) * 100)}%`
      : "0%";

  return (
    <KontekstGry.Provider
      value={{
        zawodnicy,
        ladowanie,
        blad,
        szukanyPilkarz,
        proby,
        wygrana,
        koniecRundy,
        statystyki: { ...statystyki, sredniaProb, skutecznosc },
        sprawdzStrzal,
        kolejnaRunda,
        wyczyscStatystyki,
      }}
    >
      {children}
    </KontekstGry.Provider>
  );
}

export function useGra() {
  return useContext(KontekstGry);
}