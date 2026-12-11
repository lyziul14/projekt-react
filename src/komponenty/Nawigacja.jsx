import { NavLink } from "react-router-dom";

export default function Nawigacja() {
  return (
    <header className="navbar">
      <NavLink to="/" className="logo">
        CELNY<span>STRZAŁ</span>
      </NavLink>

      <nav>
        <NavLink to="/" end>
          GRA
        </NavLink>
        <NavLink to="/stats">STATYSTYKI</NavLink>
        <NavLink to="/database">BAZA ZAWODNIKÓW</NavLink>
        <NavLink to="/how-to-play">JAK GRAĆ?</NavLink>
      </nav>
    </header>
  );
}