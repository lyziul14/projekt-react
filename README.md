Dokumentacja projektu:
Celny Strzał to gra przeglądarkowa w React, w której gracz w maksymalnie 6 próbach odgaduje wylosowanego piłkarza na podstawie porównania jego statystyk. Aplikacja pobiera dane zawodników z zewnętrznego API oraz zapisuje historię i statystyki rozgrywek.

Funkcje aplikacji:
- Odgadywanie zawodnika z limitem 6 prób i podpowiedziami przy wpisywaniu nazwiska
- Kolorowe porównywanie atrybutów (pozycja, wiek, gole, asysty, numer na koszulce) oraz strzałki w górę lub w dół
- Baza zawodników z filtrowaniem po pozycji i nazwisku
- Podstrona zawierająca statystyki gier m.in. rozegrane gry, skuteczność, passę, historię odgadywanych zawodników

Instalacja i uruchomienie:
- Pobierz projekt z GitHuba (możesz kliknąć przycisk Code a następnie Download ZIP i wypakować, albo sklonować przez Git) i otwórz folder projektu w VS Code
- Otwórz terminal w VS Code i wpisz npm install, żeby pobrać potrzebne paczki np. React Router
- Po zakończeniu instalacji wpisz npm run dev i kliknij link w terminalu do localhost, który otworzy aplikację w przeglądarce

Konfiguracja:
- Aplikacja korzysta z zewnętrznego API: sportapi.ai oraz klucza API wpisanego w pliku useZawodnicy.js
- Pobranie zawodników jak i statystyki rozgrywek są zapisywane w localStorage – po zmianie danych lub klucza można wyczyścić localStorage w przeglądarce

<img width="245" height="517" alt="1" src="https://github.com/user-attachments/assets/15c31cc2-9d4a-4f58-a2c5-7ca442f5ad85" />

Struktura folderów i komponentów:
- `src/funkcje/` – pomocnicze funkcje logiki gry (`porownajZawodnikow.js` odpowiedzialny za porównywanie statystyk i dobór kolorów oraz strzałek)
- `src/hooki/` – własne hooki Reacta (`useZawodnicy.js` pobierający, przetwarzający i zapisujący dane zawodników z API w localStorage)
- `src/komponenty/` – komponenty wielokrotnego użytku (`Nawigacja.jsx` z paskiem nawigacji między podstronami)
- `src/kontekst/` – globalny stan aplikacji oparty o Context API (`KontekstGry.jsx` zarządzający rundą, próbami i statystykami)
- `src/strony/` – główne podstrony aplikacji:
  - `StronaGlowna.jsx` – główny widok gry i zgadywania piłkarza
  - `BazaZawodnikow.jsx` – lista wszystkich zawodników z wyszukiwarką i filtrem pozycji
  - `Statystyki.jsx` – podsumowanie wyników, passy i historia rozegranych rund
  - `JakGrac.jsx` – instrukcja i zasady rozgrywki
- `src/App.jsx` i `src/App.css` – główny komponent aplikacji z routingiem oraz arkusz stylów

Biblioteki:
- `react` oraz `react-dom` – tworzenie komponentów interfejsu oraz zarządzanie stanem aplikacji (`useState`, `useEffect`, `useContext`)
- `react-router-dom` – obsługa podstron i nawigacji po aplikacji bez przeładowywania strony

Najważniejsze komponenty:

<img width="1917" height="902" alt="2" src="https://github.com/user-attachments/assets/7ae3af75-5e63-4473-9746-923c79696941" />

StronaGlowna (src/strony/StronaGlowna.jsx) – główny widok gry, gdzie wpisuje się nazwisko piłkarza, wybiera podpowiedź z listy, śledzi liczbę prób i ogląda tabelę z kolorowymi porównaniami statystyk oraz strzałkami.

<img width="1895" height="895" alt="image" src="https://github.com/user-attachments/assets/0eb29272-45a1-4fbc-8438-7c6a157606d2" />

BazaZawodnikow (src/strony/BazaZawodnikow.jsx) – podstrona z listą dostępnych piłkarzy, która pozwala filtrować ich po wpisanej frazie i wybranej pozycji na boisku.

<img width="1912" height="895" alt="4" src="https://github.com/user-attachments/assets/c5a3df6b-1665-44f9-8719-cfc3845cd138" />

Statystyki (src/strony/Statystyki.jsx) – podstrona pokazująca rozegrane mecze, skuteczność, aktualną i najlepszą passę, średnią liczbę prób oraz historię odgadywanych zawodników, z opcją wyczyszczenia wyników.

Znane błędy:
- Dane z API powoli się wczytują i brakuje w nim części statystyk, które przyjmują wtedy wartość 0

Co chciałbym dodać w przyszłości:
- opublikowanie aplikacji w internecie, żeby każdy mógł zagrać bez pobierania jej lokalnie
- Więcej zawodników i podpowiedzi ich dotyczących np. liga, kluby, narodowość

Co było najtrudniejsze:
- Najtrudniejsze było dopasowanie danych pobieranych z API do formatu potrzebnego w grze oraz pilnowanie, żeby brakujące pola lub błędy nie psuły działania aplikacji – rozwiązałem to przez hook useZawodnicy.js, który porządkuje dane, pilnuje wartości i zapisuje wynik w localStorage.
