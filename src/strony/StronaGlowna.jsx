import { useState } from "react";
import Nawigacja from "../komponenty/Nawigacja";
import { useGra } from "../kontekst/KontekstGry";

export default function StronaGlowna() {
  const {
    zawodnicy,
    ladowanie,
    blad,
    szukanyPilkarz,
    proby,
    wygrana,
    koniecRundy,
    sprawdzStrzal,
    kolejnaRunda,
  } = useGra();

  const [tekst, setTekst] = useState("");
  const [komunikat, setKomunikat] = useState("Wybierz zawodnika z listy.");

  const podpowiedzi = tekst.trim()
    ? zawodnicy
        .filter((z) => z.imie.toLowerCase().includes(tekst.trim().toLowerCase()))
        .slice(0, 6)
    : [];

  function wyslij(e) {
    e.preventDefault();
    const wynik = sprawdzStrzal(tekst);
    setKomunikat(wynik.komunikat);
    if (wynik.ok) {
      setTekst("");
    }
  }

  function nowaRunda() {
    kolejnaRunda();
    setTekst("");
    setKomunikat("Wybierz zawodnika z listy.");
  }

  return (
    <>
      <Nawigacja />

      <main className="container">
        <section className="game-panel">
          {ladowanie && <p className="search-hint">Ładowanie zawodników...</p>}
          

          <div className="game-top">
            <div className="attempt-counter">
              <span>POZOSTAŁE PRÓBY</span>
              <strong>{6 - proby.length} / 6</strong>
            </div>
          </div>

          <form className="search-area" onSubmit={wyslij}>
            <label htmlFor="player">WPISZ NAZWISKO PIŁKARZA</label>

            <div className="search-box">
              <input
                type="text"
                id="player"
                value={tekst}
                onChange={(e) => setTekst(e.target.value)}
                placeholder="Np. Lamine Yamal..."
                disabled={koniecRundy || zawodnicy.length === 0}
                autoComplete="off"
              />

              <button type="submit" disabled={koniecRundy || zawodnicy.length === 0}>
                ZGADNIJ
              </button>
            </div>

            {podpowiedzi.length > 0 && !koniecRundy && (
              <div className="suggestions-list">
                {podpowiedzi.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    className="suggestion-item"
                    onClick={() => setTekst(z.imie)}
                  >
                    <strong>{z.imie}</strong>
                  </button>
                ))}
              </div>
            )}

            {!koniecRundy && <p className="search-hint">{komunikat}</p>}
          </form>

          {koniecRundy && szukanyPilkarz && (
            <div className={`round-result-card ${wygrana ? "win" : "lose"}`}>
              <div>
                <strong>
                  {wygrana
                    ? `Wygrana w ${proby.length}/6 próbach!`
                    : "Przegrana! Szukany zawodnik to:"}
                </strong>
                <h3>{szukanyPilkarz.imie}</h3>
                <p>
                  Pozycja: {szukanyPilkarz.pozycja} | Wiek: {szukanyPilkarz.wiek} |
                  Gole: {szukanyPilkarz.gole} | Asysty: {szukanyPilkarz.asysty} |
                  Numer: {szukanyPilkarz.numer}
                </p>
              </div>

              <button type="button" className="round-next-btn" onClick={nowaRunda}>
                KOLEJNA RUNDA
              </button>
            </div>
          )}

          <div className="table-area">
            <div className="table-heading">
              <h3>TWOJE STRZAŁY</h3>
            </div>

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

                {proby.map((w, i) => (
                  <div className="table-row" key={`${w.zawodnik.id}-${i}`}>
                    <div className="player-name">
                      <strong>{w.zawodnik.imie}</strong>
                    </div>

                    <div className={`cell ${w.pozycja.kolor}`}>{w.pozycja.wartosc}</div>
                    <div className={`cell ${w.wiek.kolor}`}>
                      {w.wiek.wartosc} {w.wiek.strzalka}
                    </div>
                    <div className={`cell ${w.gole.kolor}`}>
                      {w.gole.wartosc} {w.gole.strzalka}
                    </div>
                    <div className={`cell ${w.asysty.kolor}`}>
                      {w.asysty.wartosc} {w.asysty.strzalka}
                    </div>
                    <div className={`cell ${w.numer.kolor}`}>
                      {w.numer.wartosc} {w.numer.strzalka}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="legend">
              <div>
                <i className="legend-green"></i> Trafione
              </div>
              <div>
                <i className="legend-yellow"></i> Blisko
              </div>
              <div>
                <i className="legend-red"></i> Nietrafione
              </div>
              <div>↑ WIĘCEJ</div>
              <div>↓ MNIEJ</div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}