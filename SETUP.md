# Konfiguracja fiszek online

Aplikacja może działać lokalnie bez konta. Supabase jest potrzebny do logowania i synchronizacji talii, a Google Gemini do automatycznego odczytu i tłumaczenia słówek ze zdjęcia. Klucz Google jest przechowywany jako sekret funkcji Supabase i nigdy nie trafia do przeglądarki.

## 1. Utwórz bazę i klucze Supabase

1. Utwórz projekt w [Supabase](https://supabase.com/).
2. W SQL Editorze projektu uruchom zawartość pliku `supabase/schema.sql`. Włącza on RLS i ogranicza dostęp do rekordów właściciela.
3. W ustawieniach API skopiuj adres projektu oraz klucz publiczny `anon`/`publishable`. **Nie umieszczaj klucza `service_role` w aplikacji.**
4. W repozytorium GitHub włącz **Settings → Pages → Build and deployment → Source: GitHub Actions**. To jednorazowe ustawienie właściciela repozytorium.
5. Aby włączyć logowanie i konta, dodaj zmienne Actions `SUPABASE_URL` i `SUPABASE_ANON_KEY`, a następnie wypchnij zmiany na `main` lub `master`. Bez zmiennych każdy może otworzyć publiczną stronę, ale logowanie i tworzenie kont pozostaną wyłączone do czasu konfiguracji Supabase.
6. W ustawieniach Supabase Auth → URL Configuration dodaj publiczny adres GitHub Pages. Jeżeli włączyłeś potwierdzanie e-maili, użytkownicy potwierdzą konto przed pierwszym logowaniem.

Adres Supabase i klucz publiczny są częścią publicznej konfiguracji strony — jest to oczekiwane dla aplikacji przeglądarkowej. Nie są kluczami administracyjnymi; prywatność danych zapewniają polityki RLS uruchamiane przez skrypt SQL.
Jeżeli przeglądarka zawiera talie ze starszej, lokalnej wersji aplikacji, przy pierwszym logowaniu możesz świadomie przenieść je na konto. Aplikacja nie przenosi ich bez potwierdzenia, ponieważ wcześniej nie były przypisane do użytkownika.

## 2. Włącz fiszki ze zdjęcia z pomocą AI

1. Utwórz klucz Gemini API w [Google AI Studio](https://aistudio.google.com/apikey) i sprawdź limity usługi.
2. Zainstaluj [Supabase CLI](https://supabase.com/docs/guides/cli), zaloguj się i połącz folder z projektem:

   ```powershell
   supabase login
   supabase link --project-ref twoj-project-ref
   ```

3. W folderze projektu ustaw klucz jako sekret i opublikuj funkcję:

   ```powershell
   supabase secrets set GOOGLE_GEMINI_API_KEY=twoj_klucz_gemini
   supabase functions deploy recognize-flashcards
   ```

Funkcję można też wdrażać automatycznie z GitHuba. W **Settings → Secrets and variables → Actions → Secrets** dodaj `SUPABASE_ACCESS_TOKEN` (token dostępu utworzony w ustawieniach konta Supabase). Workflow wdrożeniowy użyje go do publikacji funkcji po wypchnięciu zmian lub po ręcznym uruchomieniu workflow. Nie umieszczaj tokenu w kodzie ani nie wysyłaj go w wiadomości.

Zdjęcie jest wysyłane z przeglądarki do funkcji Supabase, a następnie do Google Gemini. W oknie importu wybierz polski, angielski lub oba języki: przy jednym AI tłumaczy słówka, a przy obu dopasowuje istniejące pary niezależnie od kolejności, np. `today-dzisiaj` i `dzisiaj-today`. Użytkownik zawsze może poprawić lub usunąć wynik przed zapisaniem fiszek. Klucz Gemini ustawiaj wyłącznie jako sekret funkcji — nigdy w `app.js`, pliku HTML ani ustawieniach przeglądarki.

Dotychczasowy Google Cloud Vision może pozostać skonfigurowany jako awaryjny tryb OCR, gdy nie ustawiono klucza Gemini. W tym trybie aplikacja odczytuje tekst ze zdjęcia, ale nie generuje tłumaczeń.

Jeżeli nie masz dostępu do ustawień Supabase lub klucza Gemini, wybierz na ekranie startowym **Zacznij bez konta**. Talie i fiszki będą działać oraz zapisywać się na bieżącym urządzeniu; automatyczne rozpoznawanie zdjęć i synchronizacja będą niedostępne do czasu konfiguracji przez właściciela aplikacji.

## Dane i limity

Liczba talii i fiszek nie jest ograniczona przez interfejs. Dane są przechowywane jako osobne rekordy w bazie, zamiast w limicie `localStorage`; rzeczywiste limity zależą od planu i dostępnego miejsca w projekcie Supabase. Wpisywanie znaków w różnych alfabetach odbywa się przez klawiaturę systemową lub metodę wprowadzania znaków (IME); formularze akceptują Unicode.
