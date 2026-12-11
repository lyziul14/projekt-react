import { useState } from "react";
import Nawigacja from "../komponenty/Nawigacja";
import { useGra } from "../kontekst/KontekstGry";

export default function BazaZawodnikow() {
  const { zawodnicy, ladowanie } = useGra();
  const [filtrTekst, setFiltrTekst] = useState("");
  const [filtrPozycja, setFiltrPozycja] = useState("ALL");

  const widoczni = zawodnicy.filter((z) => {
    const pasujePozycja = filtrPozycja === "ALL" || z.pozycja === filtrPozycja;
    const fraza = filtrTekst.trim().toLowerCase();
    const pasujeTekst = !fraza || z.imie.toLowerCase().includes(fraza);
    return pasujePozycja && pasujeTekst;
  });

  return (
    <>
      <Nawigacja />

      <main className="container">
        <section className="welcome">
          <h1>BAZA ZAWODNIKÓW</h1>
        </section>

        <section className="game-panel">
          <div className="search-area">
            <label htmlFor="baza-szukaj">SZUKAJ PO NAZWISKU</label>
            <div className="search-box">
              <input
                id="baza-szukaj"
                type="text"
                value={filtrTekst}
                onChange={(e) => setFiltrTekst(e.target.value)}
                placeholder="Np. Yamal..."
              />
            </div>
          </div>

          <div className="mode-switch">
            {["ALL", "FW", "MF", "DF", "GK"].map((poz) => (
              <button
                key={poz}
                type="button"
                className={`mode ${filtrPozycja === poz ? "active" : ""}`}
                onClick={() => setFiltrPozycja(poz)}
              >
                {poz === "ALL" ? "WSZYSTKIE" : poz}
              </button>
            ))}
          </div>

          <div className="table-area">
            {ladowanie ? (
              <p className="search-hint">Ładowanie zawodników...</p>
            ) : (
              <div className="table-scroll">
                <div className="guess-table">
                  <div className="table-row table-header">
                    <div>PIŁKARZ</div>
                    <div>POZYCJA</div>
                    <div>WIEK</div>
                    <div>GOLE</div>
                    <div>ASYSTY</div>
                    <div>NUMER</div>
                  </div>

                  {widoczni.map((z) => (
                    <div className="table-row" key={z.id}>
                      <div className="player-name">
                        <strong>{z.imie}</strong>
                      </div>
                      <div className="cell">{z.pozycja}</div>
                      <div className="cell">{z.wiek}</div>
                      <div className="cell">{z.gole}</div>
                      <div className="cell">{z.asysty}</div>
                      <div className="cell">{z.numer}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}