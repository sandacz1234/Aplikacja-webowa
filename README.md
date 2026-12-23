# Fiszki

Responsywna aplikacja do nauki słówek, tworzenia talii i sprawdzianów. Sekcja „Czasy angielskie” obejmuje 12 standardowych czasów, rozbudowaną teorię zastosowania i budowy zdań twierdzących, przeczących oraz pytań, wskazówki dotyczące typowych błędów i porównania podobnych konstrukcji. Każdy czas zawiera po 10 różnych ćwiczeń na każdym poziomie CEFR od A1 do C2 (60 zadań na czas). Zadania wybiera się w obrębie strony, bez jej przeładowywania. Sprawdzian oferuje pięć rodzajów pytań: wpisywanie odpowiedzi, uzupełnianie liter, wybór A–D, prawda/fałsz i tłumaczenie w odwrotnym kierunku. Każda zaznaczona forma pojawia się co najmniej raz; przy większej liczbie form niż wybranych fiszek niektóre fiszki są używane ponownie. Logowanie i synchronizacja danych działają przez Supabase. Import zdjęć wykorzystuje Google Gemini do odczytu słówek i generowania tłumaczeń; wynik można poprawić przed zapisaniem.

## Publikacja na GitHub Pages

Workflow `.github/workflows/deploy-flashcards.yml` publikuje stronę po wysłaniu zmian na `main` lub `master`. Repozytorium jest publiczne, więc opublikowaną stronę może otworzyć każdy.

Po włączeniu GitHub Pages strona będzie dostępna pod adresem:https://sandacz1234.github.io/Aplikacja-webowa/. Witryna udostępnia robotom wyszukiwarek stronę główną i mapę witryny. Pojawienie się w wynikach wyszukiwania zależy od wyszukiwarki i może zająć trochę czasu.

1. Utwórz projekt Supabase i uruchom plik `supabase/schema.sql` w SQL Editorze projektu.
2. Skopiuj URL projektu oraz publiczny klucz `anon`/publishable.
3. W repozytorium GitHub otwórz **Settings → Pages**, wybierz źródło **GitHub Actions** i zapisz. To jednorazowe ustawienie właściciela repozytorium.
4. Aby włączyć konta i synchronizację talii, otwórz **Settings → Secrets and variables → Actions → Variables** i dodaj:
   - `SUPABASE_URL` — URL projektu,
   - `SUPABASE_ANON_KEY` — publiczny klucz `anon`/publishable.
5. W **Supabase → Authentication → URL Configuration** dodaj adres GitHub Pages jako **Site URL** i do **Redirect URLs**.
6. Wypchnij zmiany na `main` lub `master`. Adres strony znajdziesz w **Settings → Pages**.

`config.js` w repozytorium jest pustym szablonem. Workflow tworzy właściwą konfigurację w artefakcie wdrożeniowym ze zmiennych repozytorium. Bez tych zmiennych użytkownik może skorzystać z trybu offline; logowanie i synchronizacja wymagają jednorazowej konfiguracji Supabase przez właściciela. Automatyczne tworzenie fiszek ze zdjęcia wymaga też wdrożonej funkcji i sekretu Gemini. Użytkownicy nie wpisują własnych danych Supabase. Nie umieszczaj w aplikacji ani zmiennych GitHub Actions klucza `service_role` ani prywatnego klucza Google Gemini/Vision. Publiczny klucz Supabase jest przeznaczony do aplikacji przeglądarkowej; dostęp do danych ograniczają polityki RLS.

## Fiszki ze zdjęcia z pomocą AI

Aby włączyć analizę zdjęć przez AI, wykonaj instrukcje w `SETUP.md`. Klucz Gemini przechowuj wyłącznie jako sekret funkcji Supabase.

## Uruchomienie lokalne

Możesz uruchomić stronę lokalnie przez serwer statyczny, np. `npx serve .`. Logowanie wymaga skonfigurowanego projektu Supabase; lokalny `config.js` pozostaje pusty.
