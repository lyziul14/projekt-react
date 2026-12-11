import Nawigacja from "../komponenty/Nawigacja";

export default function JakGrac() {
  return (
    <>
      <Nawigacja />

      <main className="container">
        <section className="welcome">
          <h1>JAK GRAĆ?</h1>
        </section>

        <section className="game-panel">
          <h3>O CO CHODZI W GRZE?</h3>
          <p>
            Gra losuje jednego piłkarza. Masz maksymalnie 6 prób, żeby go odgadnąć.
          </p>

          <h3>PRZEBIEG RUNDY</h3>
          <ol>
            <li>Wpisz nazwisko piłkarza i wybierz go z podpowiedzi.</li>
            <li>Kliknij ZGADNIJ, żeby sprawdzić próbę.</li>
            <li>Sprawdź kolory i strzałki w tabeli i zgaduj dalej.</li>
            <li>Po wygranej albo po 6 próbach możesz kliknąć KOLEJNA RUNDA.</li>
          </ol>

          <h3>KOLUMNY</h3>
          <ul>
            <li><strong>POZYCJA</strong> – FW, MF, DF albo GK</li>
            <li><strong>WIEK</strong> – wiek zawodnika</li>
            <li><strong>GOLE</strong> – gole w sezonie</li>
            <li><strong>ASYSTY</strong> – asysty w sezonie</li>
            <li><strong>NUMER</strong> – numer na koszulce</li>
          </ul>

          <h3>KOLORY I STRZAŁKI</h3>
          <ul>
            <li><strong>Zielony</strong> – dokładne trafienie</li>
            <li><strong>Żółty</strong> – blisko celu</li>
            <li><strong>Czerwony</strong> – pudło</li>
            <li><strong>↑</strong> – szukana wartość jest wyższa</li>
            <li><strong>↓</strong> – szukana wartość jest niższa</li>
          </ul>
        </section>
      </main>
    </>
  );
}