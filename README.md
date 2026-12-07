# Outlet Artykułu 5

Satyryczny symulator sklepu internetowego prezentujący katalog systemów AI zakazanych na mocy **art. 5 rozporządzenia w sprawie sztucznej inteligencji (AI Act)**.

> **Uwaga:** Jest to wyłącznie symulacja edukacyjno-satyryczna. Żaden z produktów nie istnieje, nie jest dostępny w sprzedaży i nie może zostać legalnie wprowadzony do obrotu ani oddany do użytku na terytorium Unii Europejskiej.

## Szybki start

| | |
|---|---|
| **Autorzy** | Katarzyna Lewandowska (nr indeksu: TODO) · Agnieszka Wicińska (nr indeksu: TODO) · Andrzej Leśniewski (nr indeksu: 56397) |
| **Aplikacja** | https://andrzejles.github.io/e_commerce_ai_act/ |
| **Repozytorium** | https://github.com/andrzejles/e_commerce_ai_act |
| **Stos** | React + Vite (Google AI Studio, tryb Build) · Supabase (PostgreSQL, Auth, RLS) · GitHub Pages |
| **Dostęp testowy** | konta Studenta A, Studenta B i administratora — dane logowania przekazywane prowadzącemu osobno; **hasła nie są zapisane w repozytorium** |

Projekt zaliczeniowy z przedmiotu *Generatywna Sztuczna Inteligencja* (Akademia Leona Koźmińskiego), wariant 2: *Symulator zakupów e-commerce*.

## Tło prawne (art. 5 AI Act)

- **2 lutego 2025 r.** — weszło w życie **osiem pierwotnych zakazów** praktyk w zakresie sztucznej inteligencji określonych w art. 5 ust. 1 lit. a–h rozporządzenia AI Act.
- **2 grudnia 2026 r.** — zaczęły obowiązywać **dwa dodatkowe zakazy** dodane w ramach pakietu *Digital Omnibus*, obejmujące aplikacje służące do „rozbierania” zdjęć (cyfrowego usuwania ubrań) oraz materiały przedstawiające wykorzystywanie seksualne dzieci (CSAM) generowane przez AI. **Celowo je pomijamy w katalogu**, ponieważ nie są to tematy nadające się do satyry.
- **Sankcje finansowe:** naruszenie zakazów z art. 5 AI Act podlega administracyjnej karze pieniężnej w wysokości **do 35 mln EUR albo do 7% całkowitego rocznego światowego obrotu** z poprzedniego roku obrotowego — w zależności od tego, która kwota jest wyższa.

W rezultacie w sklepie znajduje się dokładnie **osiem produktów** — po jednym dla każdej z ośmiu pierwotnych liter (a–h) art. 5 ust. 1 AI Act.

## Katalog produktów

| Produkt | Opis | Podstawa prawna | Cena |
| --- | --- | --- | ---: |
| **SubliminalCart™** | Szepcze „dodaj do koszyka” na 17 kHz. Działa nawet na kotach. | art. 5 ust. 1 lit. a (manipulacja) | 10,00 zł |
| **SesjaPanic Pro** | Wykrywa studentów w trakcie sesji poprawkowej i sprzedaje im ściągi po potrójnej cenie. | art. 5 ust. 1 lit. b (wykorzystanie trudnej sytuacji) | 49,99 zł |
| **Kredyt Zaufania 3000** | Ocenia sąsiadów za segregację śmieci, a najgorszym odbiera miejsce parkingowe. | art. 5 ust. 1 lit. c (scoring społeczny) | 300,00 zł |
| **Prekognitor Kolokwialny** | Przewiduje, kto będzie ściągał na kolokwium, na podstawie koloru plecaka. | art. 5 ust. 1 lit. d (przewidywanie przestępstw na podstawie profilowania) | 99,70 zł |
| **TwarzoZbieracz** | Zbiera każdą twarz z internetu, monitoringu i albumu z wesela cioci. | art. 5 ust. 1 lit. e (masowy scraping wizerunków twarzy) | 404,00 zł |
| **Entuzjazmometr** | Kamerą sprawdza, czy student na wykładzie o 8:00 jest wystarczająco zachwycony. | art. 5 ust. 1 lit. f (rozpoznawanie emocji w edukacji) | 80,00 zł |
| **Poglądoskop** | „Odczytuje” poglądy polityczne z kształtu brody, z dokładnością rzutu monetą. | art. 5 ust. 1 lit. g (kategoryzacja biometryczna) | 199,00 zł |
| **Tramwaj 17 Live** | Rozpoznaje twarze pasażerów w czasie rzeczywistym, jeszcze zanim skasują bilet. | art. 5 ust. 1 lit. h (zdalna identyfikacja biometryczna w czasie rzeczywistym) | 112,00 zł |

> **SubliminalCart™** celowo kosztuje **10,00 zł**, co pozwala szybko wykonać test kalkulacji koszyka `2 × 10,00 zł = 20,00 zł`.

## Struktura repozytorium

```
├── src/
│   ├── services/catalogService.ts   # katalog z bazy, zapis przez rpc('place_order'), historia
│   ├── lib/supabaseClient.ts        # klient Supabase (wyłącznie klucz publishable)
│   └── components/                  # katalog, szczegóły, koszyk, logowanie, podsumowanie, potwierdzenie, historia
├── supabase/
│   ├── migrations/                  # 01 schemat · 02 uprawnienia i RLS · 03 funkcja place_order · 04 dane przykładowe
│   └── tests/                       # testy dostępu (D0–D7) i bezpieczeństwa (T1–T9) do SQL Editora
├── docs/PROMPTY.md                  # prompty użyte w Google AI Studio
└── .github/workflows/deploy.yml     # build i publikacja na GitHub Pages
```

## Funkcje symulatora

1. **Katalog i szczegóły produktów** — katalog pobierany z tabeli `products` w Supabase; filtrowanie według obszaru zakazu, sortowanie po cenie, nazwie lub literze artykułu, karty szczegółowe ze specyfikacją, stanem magazynowym i podstawą prawną.
2. **Koszyk** — dodawanie, zmiana ilości, usuwanie pozycji, czyszczenie koszyka i suma w PLN (liczona w groszach). Przycisk „Złóż zamówienie” jest nieaktywny przy pustym koszyku. Koszyk jest zapisany w `localStorage` i przetrwa logowanie.
3. **Logowanie (Supabase Auth)** — e-mail + hasło, bez rejestracji (konta zakłada administrator). Logowanie jest wymagane dopiero przy składaniu zamówienia i przy historii.
4. **Zamówienie** — zapis wyłącznie przez funkcję bazy `place_order`: przeglądarka wysyła tylko identyfikatory produktów, ilości i sposób dostawy. Po sukcesie: potwierdzenie z numerem `ART5-…` i komunikatem o przekazaniu do krajowego organu nadzoru rynku.
5. **Historia zamówień** — zamówienia zalogowanego użytkownika z bazy, ze statusem **`Zablokowane — art. 5`** i cenami z chwili zakupu. Zamówień nie można usuwać.
6. **Symulacja błędu zapisu (`?fail=1`)** — dodanie parametru `?fail=1` do adresu strony sprawia, że funkcja bazy rzuca wyjątek **po** zapisaniu nagłówka i pozycji. Cała transakcja jest wycofywana, aplikacja pokazuje komunikat *„Transakcja wycofana. Przynajmniej baza danych przestrzega zasad”*, a koszyk zostaje zachowany.

## Ścieżka zakupu

```mermaid
flowchart TD
  subgraph PUB["Część publiczna — bez logowania (rola anon)"]
    K["Katalog<br/>8 produktów z tabeli products"] --> S["Szczegóły produktu<br/>podstawa prawna, specyfikacja"]
    K -- "Dodaj do koszyka" --> C
    S -- "Dodaj do koszyka" --> C["Koszyk w localStorage<br/>zmiana ilości, usuwanie, suma"]
  end
  C -- "Złóż zamówienie<br/>nieaktywne przy pustym koszyku" --> G{"Jest sesja?"}
  K -- "Moje zamówienia" --> G2{"Jest sesja?"}
  G -- "nie" --> L["Logowanie<br/>e-mail + hasło, Supabase Auth"]
  G2 -- "nie" --> L
  L -- "powrót, koszyk zachowany" --> Z
  L -- "powrót" --> H
  subgraph PRIV["Wymaga sesji (rola authenticated)"]
    G -- "tak" --> Z["Podsumowanie zamówienia<br/>sposób dostawy, bez danych osobowych"]
    Z -- "rpc place_order" --> D{"Zapis w jednej transakcji"}
    D -- "sukces" --> P["Potwierdzenie<br/>ART5-1001, koszyk wyczyszczony"]
    D -- "błąd" --> E["Komunikat błędu<br/>koszyk zachowany, brak zapisu"]
    P --> H["Historia zamówień<br/>tylko własne, RLS"]
    G2 -- "tak" --> H
  end
  E -. "popraw i spróbuj ponownie" .-> C
```

### Ekrany i dostęp

| Ekran | Logowanie | Dane | Operacja w Supabase |
|---|---|---|---|
| Katalog | nie | `products` (aktywne) | `select` — polityka dla `anon` i `authenticated` |
| Szczegóły produktu | nie | jeden wiersz `products` | `select … eq('id', …)` |
| Koszyk | nie | `localStorage` przeglądarki | brak — nic nie trafia do bazy |
| Logowanie | — | e-mail + hasło | `auth.signInWithPassword` |
| Podsumowanie zamówienia | **tak** | koszyk + sposób dostawy | brak (dopiero przy zatwierdzeniu) |
| Potwierdzenie | **tak** | zapisane zamówienie | `rpc('place_order')`, potem `select` własnego zamówienia |
| Historia zamówień | **tak** | `orders` + `order_items` | `select` — RLS zwraca tylko wiersze właściciela |

### Kiedy logowanie i dlaczego

- **Katalog, szczegóły i koszyk są publiczne.** Przeglądanie nie wymaga konta, a koszyk żyje w `localStorage`, więc nie potrzebuje bazy ani sesji.
- **Logowanie dopiero przy „Złóż zamówienie” i przy historii.** Zapis zamówienia musi mieć właściciela (`orders.user_id`), a funkcja `place_order` ustala go z sesji (`auth.uid()`). Bez sesji funkcja odrzuca wywołanie, a rola `anon` nie ma nawet prawa jej uruchomić.
- **Koszyk przetrwa logowanie.** Po zalogowaniu użytkownik wraca do podsumowania z tym samym koszykiem — logowanie nie przerywa zakupu.
- **Błąd zapisu nie gubi koszyka.** Funkcja działa w jednej transakcji: przy błędzie nie zostaje ani nagłówek, ani pozycje, a koszyk zostaje w przeglądarce do ponownej próby.
- **Wylogowanie czyści historię z ekranu.** Dane poprzedniego konta nie mogą zostać widoczne dla kolejnej osoby przy tym samym komputerze.
- **Nie zbieramy danych osobowych ani adresów.** Zgodnie z treścią zadania pomijamy płatności i adresy dostawy; e-mail pochodzi z konta w Supabase Auth.


## Architektura

| Warstwa | Technologia | Odpowiedzialność |
|---|---|---|
| Frontend | React + Vite, `@supabase/supabase-js` | katalog, koszyk, logowanie, podsumowanie, historia |
| Auth | Supabase Auth (e-mail + hasło) | sesja użytkownika |
| Baza | PostgreSQL (Supabase) + uprawnienia + RLS | produkty, zamówienia, pozycje |
| Logika zapisu | funkcja `public.place_order` | walidacja, ceny z katalogu, stan magazynowy, transakcja |
| Hosting | GitHub Pages (GitHub Actions) | statyczny frontend |

Pliki SQL: [`01_schema.sql`](supabase/migrations/01_schema.sql) · [`02_rls.sql`](supabase/migrations/02_rls.sql) · [`03_place_order.sql`](supabase/migrations/03_place_order.sql) · [`04_seed.sql`](supabase/migrations/04_seed.sql)

### Model danych

```mermaid
erDiagram
  AUTH_USERS ||--o{ ORDERS : "składa"
  ORDERS ||--|{ ORDER_ITEMS : "zawiera"
  PRODUCTS ||--o{ ORDER_ITEMS : "występuje w"
  AUTH_USERS {
    uuid id PK
    text email
  }
  PRODUCTS {
    uuid id PK
    text slug UK
    text sku UK
    text article_letter "a–h"
    text name
    text category
    numeric price_pln "> 0"
    int stock ">= 0"
    jsonb specs
    boolean active
  }
  ORDERS {
    uuid id PK
    bigint order_no UK "ART5-1001…"
    uuid user_id FK
    text delivery_method
    text status
    numeric total_pln
    timestamptz created_at
  }
  ORDER_ITEMS {
    uuid order_id PK, FK
    uuid product_id PK, FK
    text product_name "migawka"
    int quantity "1–99"
    numeric unit_price_pln "cena z chwili zamówienia"
  }
```

| Wymaganie z treści zadania | Realizacja w `01_schema.sql` |
|---|---|
| Tabela produktów | `products` — kolumny zgodne z `CatalogProductRow` w aplikacji |
| Zamówienie powiązane z użytkownikiem | `orders.user_id` → `auth.users(id)` (`not null`, `on delete cascade`) |
| Pozycja powiązana z zamówieniem | `order_items.order_id` → `orders(id)` (`on delete cascade`) |
| Pozycja powiązana z produktem | `order_items.product_id` → `products(id)` (`on delete restrict` — produktu z historii zamówień nie da się skasować, można go ukryć przez `active = false`) |
| Ilość | `quantity int check (quantity between 1 and 99)` |
| Cena jednostkowa z chwili zamówienia | `unit_price_pln` kopiowana z katalogu przy zapisie; późniejsza zmiana ceny w `products` nie zmienia historii (podobnie `product_name`) |
| Co najmniej 6 fikcyjnych produktów | `04_seed.sql` — 8 produktów (art. 5 ust. 1 lit. a–h), SubliminalCart™ za 10,00 zł |
| Jeden produkt w zamówieniu tylko raz | klucz główny `(order_id, product_id)`; duplikaty z koszyka scala funkcja zapisu |

## Reguły dostępu

Dostęp działa na dwóch poziomach:

- **Uprawnienia (`GRANT`)** decydują, czy dana rola w ogóle może sięgnąć do tabeli przez API. Od 30 maja 2026 r. nowe projekty Supabase nie nadają ich automatycznie, dlatego `02_rls.sql` zawiera jawne `GRANT` dla ról `anon` i `authenticated`.
- **Row Level Security (RLS)** decyduje, które **wiersze** dana osoba zobaczy lub zmieni. RLS jest włączony na wszystkich tabelach w schemacie `public`.

| Tabela | Gość (`anon`) | Zalogowany | Właściciel | Administrator |
|---|---|---|---|---|
| `products` | odczyt aktywnych | odczyt aktywnych | — | dodawanie, edycja, usuwanie |
| `orders` | brak dostępu | brak cudzych wierszy | odczyt własnych | — |
| `order_items` | brak dostępu | brak cudzych wierszy | odczyt własnych | — |
| `admins` | brak dostępu | brak dostępu | — | — (zarządzana w SQL Editorze) |
| zapis zamówienia | brak | wyłącznie `rpc('place_order')` | | |

Klient nie ma uprawnień `INSERT/UPDATE/DELETE` do `orders` i `order_items` — jedyną drogą zapisu jest funkcja. W przeglądarce używany jest wyłącznie klucz **publishable** (`sb_publishable_…`); klucz `sb_secret_…` / `service_role` nie występuje w kodzie ani w repozytorium, a klient Supabase odrzuca go przy starcie.

## Kluczowy fragment kodu: funkcja `place_order`

Plik [`supabase/migrations/03_place_order.sql`](supabase/migrations/03_place_order.sql). Frontend wywołuje ją w `src/services/catalogService.ts` (w uproszczeniu):

```ts
const { data: orderId, error } = await client.rpc('place_order', {
  p_items: items.map((i) => ({ product_id: i.product.id, quantity: i.quantity })),
  p_delivery_method: deliveryMethodId,
  p_simulate_failure: isFailQueryActive(),   // true tylko przy ?fail=1
});
```

Najważniejsze decyzje wewnątrz funkcji:

```sql
v_user uuid := auth.uid();              -- właściciel z sesji, nie z parametru klienta
...
insert into public.order_items (order_id, product_id, product_name, quantity, unit_price_pln)
select v_order, p.id, p.name, i.quantity, p.price_pln   -- cena z katalogu, nie z koszyka
from (...scalone pozycje koszyka...) i
join public.products p on p.id = i.product_id;
```

| Zabezpieczenie | Przed czym chroni |
|---|---|
| właściciel z `auth.uid()` | podszyciem się pod innego użytkownika |
| ceny pobierane z `products` | manipulacją ceną w żądaniu (cena wysłana przez klienta jest ignorowana) |
| walidacja ilości (1–99), scalanie duplikatów, sprawdzenie stanu magazynowego z blokadą `FOR UPDATE` | niepoprawnym lub sprzecznym zamówieniem |
| jedna transakcja (funkcja PL/pgSQL) | częściowym zamówieniem — każdy wyjątek wycofuje nagłówek, pozycje i zmianę stanu |
| `security definer` + `set search_path = ''` + `execute` tylko dla `authenticated` | wywołaniem przez gościa i podmianą obiektów w ścieżce wyszukiwania |

**Jak sprawdzono poprawność:** testy SQL w [`supabase/tests/`](supabase/tests/) (uruchamiane blok po bloku w SQL Editorze) oraz testy na opublikowanej stronie — wyniki poniżej. Najmocniejszy dowód atomowości to `?fail=1`: funkcja zapisuje wszystko, po czym rzuca wyjątek, a w bazie nie zostaje ani nagłówek, ani pozycje, ani zmiana stanu magazynowego.

## Uruchomienie

1. **Supabase:** nowy projekt → SQL Editor → uruchom kolejno `01_schema.sql`, `02_rls.sql`, `03_place_order.sql`, `04_seed.sql`.
2. **Konta:** Authentication → Users → utwórz konta A, B i administratora (*Auto Confirm User*); administratora dodaj do `public.admins` (polecenie na końcu `04_seed.sql`). W ustawieniach logowania wyłącz samodzielną rejestrację.
3. **Adres strony:** Authentication → URL Configuration → Site URL: `https://andrzejles.github.io/e_commerce_ai_act/`.
4. **Klucze:** Project URL i klucz publishable wpisz jako zmienne `VITE_SUPABASE_URL` i `VITE_SUPABASE_PUBLISHABLE_KEY` — w GitHub (Settings → Secrets and variables → Actions) lub lokalnie w `.env.local` (wzór: `.env.example`).
5. **Lokalnie:** `npm install && npm run dev`.
6. **Publikacja:** push do gałęzi `main` uruchamia [`deploy.yml`](.github/workflows/deploy.yml), który buduje aplikację i publikuje ją na GitHub Pages.

## Scenariusz demonstracji

**Typowa ścieżka**
1. Jako gość otwórz katalog → dodaj SubliminalCart™ (10 zł) → w koszyku zwiększ ilość do 2 → suma **20,00 zł**.
2. Usuń produkt → przycisk „Złóż zamówienie” staje się nieaktywny. Dodaj produkt ponownie (2 szt.).
3. Kliknij „Złóż zamówienie” → pojawia się logowanie → zaloguj się jako Student A → wracasz do podsumowania z nienaruszonym koszykiem.
4. Złóż zamówienie → potwierdzenie `ART5-…` → koszyk pusty.
5. Odśwież stronę → **Historia** pokazuje zamówienie z cenami z chwili zakupu.

**Przypadki błędu**
6. Otwórz `https://andrzejles.github.io/e_commerce_ai_act/?fail=1`, dodaj produkt i złóż zamówienie → komunikat *„Transakcja wycofana…”*, koszyk zachowany, historia i stan magazynowy bez zmian.
7. Wyloguj się, zaloguj jako Student B → historia pokazuje tylko zamówienia B. Próba pobrania zamówienia A po jego identyfikatorze (np. w SQL Editorze, test T2, albo przez API z sesji B) zwraca pusty wynik.
8. Na żywo: zmień cenę produktu w Table Editor → katalog pokazuje nową cenę, a historia zamówień — starą.

## Wyniki testów

### Na opublikowanej stronie (7 grudnia 2026 r.)

| Test | Wynik |
|---|---|
| Katalog wczytany z bazy (8 produktów, stany zgodne z bazą, zdjęcia) | ✅ |
| 2 × SubliminalCart™ = 20,00 zł; pusty koszyk → „Złóż zamówienie” nieaktywny | ✅ |
| Gość przy „Złóż zamówienie” → ekran logowania, koszyk zachowany po zalogowaniu | ✅ |
| Student A składa zamówienie → potwierdzenie ART5-1008, koszyk wyczyszczony | ✅ |
| Odświeżenie strony → ART5-1008 w historii A z ceną z chwili zakupu | ✅ |
| `?fail=1` → komunikat błędu, koszyk zachowany; liczba zamówień A 4 → 4, stan SubliminalCart™ 95 → 95 | ✅ |
| Student B pobiera zamówienie A po `id` (`orders`, `order_items`) przez API | ✅ 0 wierszy |
| Student B próbuje zmienić / usunąć zamówienie A | ✅ 403 `permission denied` |
| Student B próbuje zmienić cenę produktu | ✅ 0 zmienionych wierszy |
| Student A zapisuje zamówienie bezpośrednio do `orders` (z pominięciem funkcji) | ✅ 403 `permission denied` |
| Gość: odczyt zamówień, wywołanie `place_order`, zmiana ceny, zapis zamówienia | ✅ 401 `permission denied` |
| W kodzie przeglądarki tylko klucz publishable, brak klucza tajnego | ✅ |

### W bazie — [`supabase/tests/`](supabase/tests/)

| Test | Oczekiwane | Wynik |
|---|---|---|
| D0 RLS włączony na wszystkich tabelach | 4 × `true` | |
| D1 lista polityk | 5 dla `products`, po 1 dla `orders` i `order_items` | |
| D2 gość: katalog / zamówienia / edycja | 8 produktów / `permission denied` / `permission denied` | |
| D3 Student B edytuje katalog | 8 widocznych, 0 zmienionych | |
| D4 administrator zmienia cenę | 1 wiersz | |
| D5 A widzi swoje zamówienie, B nie | 1 / 0 | |
| D6 bezpośredni zapis zamówienia | `permission denied` | |
| D7 tabela `admins` przez API | `permission denied` | |
| T1 typowe zamówienie 2 × 10 zł | `total_pln = 20.00` | |
| T2 B czyta zamówienie A po `id` | 0 wierszy | |
| T3 bezpośredni `INSERT` do `orders` | `permission denied` | |
| T4 podmiana ceny w żądaniu | cena z katalogu | |
| T5 wymuszony błąd zapisu | liczba zamówień bez zmian, 0 osieroconych pozycji | |
| T6 pusty koszyk | „Koszyk jest pusty” | |
| T7 gość: katalog / edycja / `place_order` | 8 / `permission denied` / `permission denied` | |
| T8 Student B edytuje katalog | 0 zmienionych wierszy | |
| T9 zamówienie ponad stan magazynowy | „Niewystarczający stan magazynowy” | |

## Źródła danych i narzędzia

- **Dane produktów:** fikcyjne, przygotowane na potrzeby projektu ([`04_seed.sql`](supabase/migrations/04_seed.sql)); nazwy, opisy i ceny są satyrą, a nie ofertą.
- **Zdjęcia produktów:** wygenerowane z pomocą AI w Google AI Studio; przechowywane w repozytorium (`src/assets/images/`), a w bazie zapisana jest tylko ich ścieżka (`image_url`). Poglądoskop i Tramwaj 17 Live mają grafikę rysowaną kodem (`visual_variant`).
- **Tło prawne:** rozporządzenie (UE) 2024/1689 (AI Act), art. 5 ust. 1 lit. a–h, oraz zmiany z pakietu *Digital Omnibus*.
- **Narzędzia:** Google AI Studio (tryb Build), Supabase, GitHub Pages i GitHub Actions; przy projektowaniu, kodowaniu i testach korzystano z asystentów AI (Google AI Studio, Claude).
- **Prompty** użyte w Google AI Studio: [`docs/PROMPTY.md`](docs/PROMPTY.md).
- **Dostęp testowy:** dane logowania kont A, B i administratora przekazywane prowadzącemu osobno — hasła i klucze prywatne nie są przechowywane w repozytorium ani w kodzie przeglądarki.
