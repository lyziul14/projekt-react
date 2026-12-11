import { useEffect, useState } from "react";

const KLUCZ_API = "sk_live_c2f1f192a3c5a6edc7d4a091a081bacd6fd4238e";
const KLUCZ_CACHE = "celnystrzal_slugi_v4";
const DZIEN = 24 * 60 * 60 * 1000;

const SLUGI = [
  "lamine-yamal", "kylian-mbappe", "raphinha", "erling-haaland", "jude-bellingham",
  "harry-kane", "michael-olise", "jamal-musiala", "fermin-lopez", "serge-gnabry",
  "florian-wirtz", "pedri", "federico-valverde", "vinicius-junior", "bukayo-saka",
  "phil-foden", "cole-palmer", "declan-rice", "pau-cubarsi", "alexander-isak",
  "rayan-cherki", "joao-pedro", "nico-williams", "dani-olmo", "alex-baena",
  "khvicha-kvaratskhelia", "ousmane-dembele", "achraf-hakimi", "christian-pulisic",
  "luis-diaz", "adrien-rabiot", "desire-doue", "florian-thauvin", "patrik-schick",
  "antonio-nusa", "niclas-fullkrug", "ronald-araujo", "virgil-van-dijk",
  "joan-garcia", "thibaut-courtois", "manuel-neuer",
];

const POZYCJE = {
  forward: "FW",
  midfielder: "MF",
  defender: "DF",
  goalkeeper: "GK",
};

function przerob(json, slug) {
  const g = json.player || json;
  const s = json.stats || json.season || {};
  const imie = g.full_name || g.name;
  if (!imie) return null;

  const rokUrodzenia = new Date(g.date_of_birth).getFullYear();
  const wiek = new Date().getFullYear() - rokUrodzenia;

  return {
    id: g.id || slug,
    imie,
    pozycja: POZYCJE[(g.position || "").toLowerCase()] || "FW",
    wiek: wiek || 0,
    gole: Number(s.goals || 0),
    asysty: Number(s.assists || 0),
    numer: Number(g.jersey_number || 0),
  };
}

export function useZawodnicy() {
  const zapis = JSON.parse(localStorage.getItem(KLUCZ_CACHE) || "null");
  const waznyCache = zapis && Date.now() - zapis.czas < DZIEN ? zapis.lista : null;

  const [zawodnicy, setZawodnicy] = useState(waznyCache || []);
  const [ladowanie, setLadowanie] = useState(!waznyCache);
  const [blad, setBlad] = useState("");

  useEffect(() => {
    if (waznyCache) return;

    async function pobierz() {
      setLadowanie(true);
      setBlad("");

      try {
        const lista = [];
        for (const slug of SLUGI) {
          const res = await fetch(`/api/sportapi/players/${slug}`, {
            headers: { "X-Api-Key": KLUCZ_API },
          });
          if (!res.ok) continue;
          const gracz = przerob(await res.json(), slug);
          if (gracz) lista.push(gracz);
        }

        setZawodnicy(lista);
        if (lista.length > 0) {
          localStorage.setItem(KLUCZ_CACHE, JSON.stringify({ czas: Date.now(), lista }));
        } else {
          setBlad("Brak zawodników z API.");
        }
      } catch {
        setBlad("Błąd pobierania zawodników.");
      }

      setLadowanie(false);
    }

    pobierz();
  }, []);

  return { zawodnicy, ladowanie, blad };
}