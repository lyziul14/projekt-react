import Nawigacja from "../komponenty/Nawigacja";
import { useGra } from "../kontekst/KontekstGry";

export default function Statystyki() {
  const { statystyki, wyczyscStatystyki } = useGra();
  const ostatniMecz = statystyki.historia[0];
  const przegrane = statystyki.rozegrane - statystyki.wygrane;

  return (
    <>
      <Nawigacja />

      <main className="container">
        <section className="welcome">
          <h1>STATYSTYKI</h1>
          <button type="button" className="mode active" onClick={wyczyscStatystyki}>
            WYCZYŚĆ WYNIKI
          </button>
        </section>

        <section className="bottom-stats">
          <div className="stat-card">
            <div>
              <small>ROZEGRANE GRY</small>
              <strong>{statystyki.rozegrane}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div>
              <small>WYGRANE</small>
              <strong>{statystyki.wygrane}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div>
              <small>PRZEGRANE</small>
              <strong>{przegrane}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div>
              <small>SKUTECZNOŚĆ</small>
              <strong>{statystyki.skutecznosc}</strong>
            </div>
          </div>
        </section>

        <section className="bottom-stats">
          <div className="stat-card">
            <div>
              <small>ŚREDNIA PRÓB</small>
              <strong>{statystyki.sredniaProb}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div>
              <small>AKTUALNA PASSA</small>
              <strong>{statystyki.passa}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div>
              <small>NAJLEPSZA PASSA</small>
              <strong>{statystyki.najlepszaPassa}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div>
              <small>OSTATNIA RUNDA</small>
              <strong>
                {ostatniMecz
                  ? `${ostatniMecz.imie} (${ostatniMecz.wygrana ? "Wygrana" : "Przegrana"})`
                  : "Brak"}
              </strong>
            </div>
          </div>
        </section>

        <section className="game-panel">
          <h3>HISTORIA RUND</h3>

          {statystyki.historia.length === 0 ? (
            <p className="search-hint">Brak rozegranych rund.</p>
          ) : (
            statystyki.historia.map((wpis) => (
              <div key={wpis.id} className="history-item">
                <div>
                  <strong>{wpis.imie}</strong>
                </div>
                <div>
                  {wpis.wygrana ? `WYGRANA (${wpis.proby}/6)` : "PRZEGRANA"}
                </div>
              </div>
            ))
          )}
        </section>
      </main>
    </>
  );
}