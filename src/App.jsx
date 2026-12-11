import { BrowserRouter, Route, Routes } from "react-router-dom";
import { StanGryProvider } from "./kontekst/KontekstGry";
import StronaGlowna from "./strony/StronaGlowna";
import Statystyki from "./strony/Statystyki";
import BazaZawodnikow from "./strony/BazaZawodnikow";
import JakGrac from "./strony/JakGrac";

export default function App() {
  return (
    <StanGryProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<StronaGlowna />} />
          <Route path="/stats" element={<Statystyki />} />
          <Route path="/database" element={<BazaZawodnikow />} />
          <Route path="/how-to-play" element={<JakGrac />} />
        </Routes>
      </BrowserRouter>
    </StanGryProvider>
  );
}