# Mój projekt w React

## Wyślij własną wiadomość

1. W katalogu projektu wpisz w PowerShellu `npm.cmd run dev`.
2. Otwórz [stronę z grami](http://127.0.0.1:5173). Wybierz na przykład **sushi go** i **Mama**.
3. Kliknij **Wyślij wiadomość**. Gdy baza zapisze wynik, pod przyciskiem zobaczysz `Zapisano: Gra: sushi go. Wygrany: Mama.`.

## Co się dzieje po kliknięciu?

1. Kliknięcie przycisku uruchamia `poKliknieciu`. Ta funkcja bierze grę i zwycięzcę z Twoich list. [Kod formularza i przycisku](./mama.jsx)
2. Funkcja `wyslijWynik` wysyła oba pola na adres `/api/wyniki`. Jeśli wybierzesz „sushi go” i „Mama”, serwer dostanie `{"gra":"sushi go","imie":"Mama"}`. [Kod wysyłania](./src/komunikacja.js)
3. Na serwerze `odbierzWynik` sprawdza oba pola i dodaje wiersz do tabeli `wyniki_gier` w Supabase. Potem wysyła potwierdzenie. [Kod serwera](./api/index.js)
4. React wyświetla wynik pod przyciskiem.

## Napisz swoją stronę

W [mama.jsx](./mama.jsx) znajdź `<option>sushi go</option>`. Dodaj pod spodem `<option>szachy</option>` i zapisz plik. Teraz na liście gier możesz wybrać szachy. Kolory i rozmiar tekstu zmienisz w [src/styles.css](./src/styles.css).

## Uruchomienie na innym komputerze

Zainstaluj Node.js 24 lub nowszy. W katalogu projektu wpisz `npm.cmd ci`, żeby pobrać biblioteki, a potem `npm.cmd run dev`, żeby uruchomić stronę i serwer.

## Supabase i Vercel

W Supabase masz tabelę `wyniki_gier`. Kolumna `gra` przechowuje nazwę gry, a do kolumny `wygrany` backend wpisuje imię z formularza. Wyniki zobaczysz w **Table Editor → wyniki_gier**.

Kod połączenia z bazą jest w [server/supabase.js](./server/supabase.js). Backend odczytuje adres bazy z `SUPABASE_URL` i klucz projektu z `SUPABASE_PUBLISHABLE_KEY`. Osobny klucz `WYNIKI_KLUCZ_ZAPISU` pozwala mu dodawać wyniki. Na nowym komputerze połącz katalog z projektem Vercel i wykonaj `npx.cmd vercel env pull .env.local`. Potem uruchom serwer ponownie.

Projekt na Vercelu nazywa się `progaramy`. Żeby połączyć z nim nową kopię kodu, użyj `npx.cmd vercel login` i `npx.cmd vercel link`. Polecenie `npx.cmd vercel deploy` tworzy wersję do obejrzenia przed publikacją. Ustawienia połączenia z bazą znajdziesz na Vercelu w **Environment Variables**.

Żeby sprawdzić gotową wersję na swoim komputerze, zatrzymaj serwer skrótem Ctrl+C. Wpisz `npm.cmd run build`, a potem `npm.cmd start`. Otwórz [zbudowaną stronę](http://127.0.0.1:3001).
