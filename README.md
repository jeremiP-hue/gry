# Mój projekt w React

## Wyślij własną wiadomość

1. W katalogu projektu wpisz w PowerShellu `npm.cmd run dev`.
2. Otwórz [stronę z grami](http://127.0.0.1:5173). Wybierz na przykład **sushi go** i **Mama**.
3. Kliknij **Wyślij wiadomość**. Pod przyciskiem zobaczysz `Odebrano: Gra: sushi go. Wygrany: Mama.`.

## Co się dzieje po kliknięciu?

1. W [mama.jsx](./mama.jsx) zmienna `wiadomosc` łączy wybraną grę i zwycięzcę w jedno zdanie. Przycisk przekazuje to zdanie do funkcji `wyslijWiadomosc`. [Kod przycisku](./src/PrzyciskWiadomosci.jsx)
2. Funkcja `wyslijWiadomosc` wysyła Twój tekst z przeglądarki do serwera. Jej kod znajdziesz w [src/komunikacja.js](./src/komunikacja.js).
3. Na serwerze `odpowiedzNaWiadomosc` dodaje do tekstu słowo „Odebrano” i odsyła wynik. Tutaj możesz zmienić odpowiedź. [api/index.js](./api/index.js)
4. React wyświetla wynik pod przyciskiem.

## Napisz swoją stronę

W [mama.jsx](./mama.jsx) znajdź `<option>sushi go</option>`. Dodaj pod spodem `<option>szachy</option>` i zapisz plik. Teraz na liście gier możesz wybrać szachy. Kolory i rozmiar tekstu zmienisz w [src/styles.css](./src/styles.css).

## Uruchomienie na innym komputerze

Zainstaluj Node.js 24 lub nowszy. W katalogu projektu wpisz `npm.cmd ci`, żeby pobrać biblioteki, a potem `npm.cmd run dev`, żeby uruchomić stronę i serwer.

## Supabase i Vercel

W Supabase masz tabelę `wyniki_gier`. Kolumna `gra` przechowuje nazwę gry, a `wygrany` nazwę zwycięzcy. Przykładowy przycisk tylko wymienia wiadomości z serwerem.

Kod połączenia z bazą jest w [server/supabase.js](./server/supabase.js). W nowej kopii projektu skopiuj `.env.example` do `.env.local`. Z panelu **Connect** w Supabase przepisz adres do `SUPABASE_URL`, a klucz publiczny do `SUPABASE_PUBLISHABLE_KEY`. Po zmianie tych wartości uruchom serwer ponownie.

Projekt na Vercelu nazywa się `progaramy`. Żeby połączyć z nim nową kopię kodu, użyj `npx.cmd vercel login` i `npx.cmd vercel link`. Polecenie `npx.cmd vercel deploy` tworzy wersję do obejrzenia przed publikacją. Ustawienia połączenia z bazą znajdziesz na Vercelu w **Environment Variables**.

Żeby sprawdzić gotową wersję na swoim komputerze, zatrzymaj serwer skrótem Ctrl+C. Wpisz `npm.cmd run build`, a potem `npm.cmd start`. Otwórz [zbudowaną stronę](http://127.0.0.1:3001).
