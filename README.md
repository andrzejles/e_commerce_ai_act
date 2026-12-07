# Outlet Artykułu 5

Satyryczny symulator sklepu internetowego prezentujący katalog systemów AI zakazanych na mocy **art. 5 rozporządzenia w sprawie sztucznej inteligencji (AI Act)**.

> **Uwaga:** Jest to wyłącznie symulacja edukacyjno-satyryczna. Żaden z produktów nie istnieje, nie jest dostępny w sprzedaży i nie może zostać legalnie wprowadzony do obrotu ani oddany do użytku na terytorium Unii Europejskiej.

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

## Funkcje symulatora i scenariusze testowe

1. **Katalog i szczegóły produktów** — filtrowanie według obszaru regulacyjnego, sortowanie po cenie/literze artykułu oraz karty szczegółowe ze specyfikacją i podstawą prawną.
2. **Koszyk** — zmiana ilości, usuwanie pojedynczych pozycji, czyszczenie koszyka, przeliczanie sumy w PLN oraz informacja o „gratisie” (*kara do 35 mln EUR lub 7% światowego obrotu*).
3. **Potwierdzenie i historia zamówień** — każde zatwierdzone zamówienie otrzymuje numer i komunikat o przekazaniu do krajowego organu nadzoru rynku, a w historii widnieje ze statusem **`Zablokowane — art. 5`**.
4. **Symulacja błędu zapisu (`?fail=1`)** — dodanie parametru `?fail=1` do adresu URL (lub włączenie przełącznika testowego w podsumowaniu) powoduje wycofanie transakcji z komunikatem: *„Transakcja wycofana. Przynajmniej baza danych przestrzega zasad”* oraz zachowanie zawartości koszyka.
5. **Gotowość do podpięcia Supabase** — pobieranie katalogu (`fetchCatalog`) oraz zapis zamówień (`submitSimulatedOrder`) są wydzielone w pliku `src/services/catalogService.ts` wraz z typami wierszy i gotowymi szablonami zapytań Supabase.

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

