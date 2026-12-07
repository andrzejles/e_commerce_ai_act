# Prompty dla Google AI Studio — Outlet Artykułu 5, Zadanie 2

Repozytorium: `andrzejles/e_commerce_ai_act` · Strona: https://andrzejles.github.io/e_commerce_ai_act/
Kolejność: schemat i dane w Supabase → prompt A1 (logowanie) → test → push → prompt A2 (katalog z bazy) → test → push → prompt B (zamówienie i historia) → test → push → testy końcowe (`supabase/tests/`).

Prompty przygotowano z pomocą asystenta AI (Claude), a następnie użyto ich w Google AI Studio (tryb Build). Zadanie 1 (prototyp) powstało z promptu startowego z treści projektu.

**Zasada kluczy:** do kodu przeglądarki trafia wyłącznie *Project URL* i klucz *publishable* (`sb_publishable_…`).
Klucza `sb_secret_…` / `service_role` nigdy nie wklejaj ani do czatu, ani do kodu, ani do GitHub Secrets.
Bezpieczeństwo zapewniają RLS i funkcja `place_order`, a nie ukrycie klucza publishable.

---

## Prompt A1 — krok 3: klient Supabase i logowanie (katalog jeszcze lokalny)

> Dodaj logowanie przez Supabase Auth. Zainstaluj `@supabase/supabase-js`. Utwórz `src/lib/supabaseClient.ts`, który bierze adres i klucz z `import.meta.env.VITE_SUPABASE_URL` oraz `import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY`, a jeśli ich brak — z pliku `src/lib/supabaseConfig.ts` (utwórz go z pustymi stałymi `SUPABASE_URL` i `SUPABASE_PUBLISHABLE_KEY`; uzupełnię je ręcznie). Gdy obu źródeł brak, pokaż czytelny komunikat o braku konfiguracji. Klient ma używać wyłącznie klucza publishable.
>
> Dodaj ekran logowania e-mail + hasło (`signInWithPassword`) bez rejestracji — konta zakłada administrator. Przywracaj sesję po odświeżeniu (`getSession` + `onAuthStateChange`). W nagłówku pokaż e-mail zalogowanej osoby i przycisk „Wyloguj”, a dla niezalogowanych przycisk „Zaloguj”. Katalog, szczegóły i koszyk działają bez logowania. Logowania wymagaj dopiero przy przejściu do zamówienia i przy wejściu w historię: niezalogowany po kliknięciu „Złóż zamówienie” widzi formularz logowania, a po zalogowaniu wraca do zamówienia z nienaruszonym koszykiem. Po wylogowaniu wyczyść historię zamówień z pamięci aplikacji. Komunikaty błędów logowania po polsku („Nieprawidłowy e-mail lub hasło”). Na tym etapie NIE zmieniaj pobierania katalogu ani zapisu zamówienia. Nie zmieniaj wyglądu ani tekstów satyrycznych. Wypisz zmienione pliki.

Po prompcie: zakładka **Code** → `src/lib/supabaseConfig.ts` → wpisz ręcznie Project URL i klucz publishable.

**Test A1:** logowanie A → odświeżenie → sesja trwa; złe hasło → komunikat; niezalogowany + „Złóż zamówienie” → ekran logowania → po zalogowaniu koszyk bez zmian; wylogowanie.

---

## Prompt A2 — krok 4: katalog z bazy

> W `src/services/catalogService.ts` zastąp ciało `fetchCatalog()` zapytaniem przez klienta z `src/lib/supabaseClient.ts`: `from('products').select('*').eq('active', true).order('article_letter')` i mapowaniem przez `mapCatalogRowToProduct`. Tabela ma dokładnie kolumny z `CatalogProductRow` plus `active` i `created_at`. `id` to UUID, `price_pln` może przyjść jako tekst lub liczba — licz sumy w groszach, żeby uniknąć błędów zaokrągleń. Kolumna `image_url` zawiera ścieżkę względną `src/assets/images/…` — zamieniaj ją na adres przez `new URL(image_url, document.baseURI).href`. `fetchProductById` ma czytać jeden wiersz po `id`. Z `src/data/products.ts` zostaw `DELIVERY_OPTIONS`, a `LOCAL_PRODUCTS` przestań używać w katalogu. Koszyk zapisany w localStorage z dawnymi identyfikatorami (`art5-a` itd.) wyczyść przy starcie, jeśli produkt nie istnieje w katalogu z bazy. Zachowaj stany ładowania, pustego katalogu („Brak produktów w outlecie”) i błędu odczytu jako trzy różne komunikaty. Przycisk „Złóż zamówienie” ma pozostać nieaktywny przy pustym koszyku. Wypisz zmienione pliki.

**Test A2:** 8 produktów z bazy (nazwy/ceny jak w Table Editor), zdjęcia widoczne; zmiana ceny w Table Editor → odświeżenie → nowa cena; 2 × SubliminalCart = 20,00 zł; usunięcie → przycisk nieaktywny.

---

## Prompt B — zamówienie przez funkcję bazy i historia

> Zapisuj zamówienia wyłącznie przez funkcję bazy: `supabase.rpc('place_order', { p_items: [{ product_id, quantity }], p_delivery_method, p_simulate_failure })`, gdzie `p_delivery_method` to `id` z `DELIVERY_OPTIONS`, a `p_simulate_failure` jest `true` tylko gdy `isFailQueryActive()`. Nie wysyłaj cen, sum ani user_id — funkcja bierze właściciela z sesji, a ceny z katalogu. Nie zapisuj niczego bezpośrednio do tabel `orders` i `order_items`. Funkcja zwraca UUID zamówienia.
>
> Zastąp `submitSimulatedOrder` i historię w localStorage. Po sukcesie pobierz zamówienie z bazy: `from('orders').select('id, order_no, delivery_method, status, total_pln, created_at, order_items(product_id, product_name, quantity, unit_price_pln)').eq('id', orderId).single()` i na tej podstawie pokaż potwierdzenie (numer zamówienia jako `ART5-` + `order_no`). Historia zamówień ma czytać te same pola dla wszystkich zamówień zalogowanego użytkownika, posortowane od najnowszych, ze stanami ładowania, pustej historii i błędu. Usuń przycisk czyszczenia historii (zamówień nie da się kasować).
>
> Usuń z formularza zamówienia pola imię i nazwisko oraz e-mail — zamiast nich pokaż e-mail z sesji i zdanie „Nie zbieramy danych osobowych — art. 5 i RODO by się nie ucieszyły”. Zostaw wybór sposobu dostawy. Po sukcesie wyczyść koszyk. Przy błędzie pokaż treść błędu z bazy i ZACHOWAJ koszyk. Zablokuj przycisk w trakcie wysyłania. Po zamówieniu odśwież katalog, bo zmienił się stan magazynowy. Wypisz zmienione pliki.

**Test B:** 2 × SubliminalCart → 20,00 zł → zamówienie → potwierdzenie `ART5-…`; odświeżenie → zamówienie w historii; `?fail=1` → komunikat „Transakcja wycofana…”, koszyk zostaje, w Table Editor brak nowego wiersza w `orders`, stan magazynowy bez zmian.

---

## Prompt naprawczy (gdy coś nie działa)

> Po zalogowaniu jako [A/B] robię [kroki]. Oczekuję [wynik]. Widzę [wynik i komunikat z konsoli, bez kluczy]. Wskaż prawdopodobną przyczynę i zaproponuj najmniejszą poprawkę. Nie zmieniaj schematu bazy ani polityk RLS. Podaj jeden test, którym sprawdzę poprawkę.
