-- =====================================================================
-- 04_seed.sql — 8 fikcyjnych produktów (art. 5 ust. 1 lit. a–h AI Act)
-- Wygenerowane z src/data/products.ts (LOCAL_PRODUCTS) — te same nazwy,
-- ceny, opisy i specyfikacje co w prototypie. SubliminalCart™ = 10,00 zł.
-- image_url to ścieżki względne; na GitHub Pages pliki kopiuje do dist/
-- wtyczka 'copy-unbundled-src-assets' z vite.config.ts.
-- =====================================================================

insert into public.products (
  slug, sku, article_letter, legal_article_short, legal_basis_full, name, category,
  price_pln, short_description, description, image_url, visual_variant, stock,
  origin, specs, note
) values
  ('subliminal-cart', 'ART5-LIT-A', 'a', 'Art. 5 ust. 1 lit. a',
   'art. 5 ust. 1 lit. a (manipulacja)', 'SubliminalCart™', 'Manipulacja', 10.00,
   'Szepcze „dodaj do koszyka” na 17 kHz. Działa nawet na kotach.',
   'Kompaktowy emiter ultradźwiękowy zaprojektowany z myślą o cichym podpowiadaniu decyzji zakupowych poniżej progu świadomości. Nadaje zapętlony komunikat „dodaj do koszyka” na częstotliwości 17 kHz — niesłyszalny dla większości dorosłych, za to wyjątkowo przekonujący dla domowych kotów. Zakazany od 2 lutego 2025 r. jako technika podprogowa i manipulacyjna.',
   'src/assets/images/art5_subliminal_cart_1796573008173.jpg', null, 99, 'Zakazane w całej UE od 2 lutego 2025 r.',
   '[{"label":"Podstawa zakazu","value":"Art. 5 ust. 1 lit. a AI Act"},{"label":"Pasmo emisji","value":"17,0 kHz (ultradźwięk podprogowy)"},{"label":"Skuteczność na kotach","value":"98,4% (według działu marketingu)"},{"label":"Maksymalna kara","value":"35 mln EUR lub 7% obrotu"}]'::jsonb, 'Test 2 × 10 zł'),
  ('sesja-panic-pro', 'ART5-LIT-B', 'b', 'Art. 5 ust. 1 lit. b',
   'art. 5 ust. 1 lit. b (wykorzystanie trudnej sytuacji)', 'SesjaPanic Pro', 'Manipulacja', 49.99,
   'Wykrywa studentów w trakcie sesji poprawkowej i sprzedaje im ściągi po potrójnej cenie.',
   'Przenośny detektor bezsenności, nadmiaru kofeiny i paniki przed drugim terminem. Automatycznie identyfikuje osoby w szczególnie trudnej sytuacji przed egzaminem i uruchamia dynamiczny cennik ×3 na notatki niskiej jakości. Zakazany jako system wykorzystujący słabości wynikające z wieku, niepełnosprawności lub szczególnej sytuacji społecznej bądź ekonomicznej.',
   'src/assets/images/art5_sesja_panic_1796573008443.jpg', null, 42, 'Zakazane w całej UE od 2 lutego 2025 r.',
   '[{"label":"Podstawa zakazu","value":"Art. 5 ust. 1 lit. b AI Act"},{"label":"Mnożnik cenowy","value":"300% o godz. 02:30 przed poprawką"},{"label":"Wykrywane sygnały","value":"Drżenie dłoni, trzecie espresso"},{"label":"Maksymalna kara","value":"35 mln EUR lub 7% obrotu"}]'::jsonb, null),
  ('kredyt-zaufania-3000', 'ART5-LIT-C', 'c', 'Art. 5 ust. 1 lit. c',
   'art. 5 ust. 1 lit. c (scoring społeczny)', 'Kredyt Zaufania 3000', 'Scoring i profilowanie', 300.00,
   'Ocenia sąsiadów za segregację śmieci, a najgorszym odbiera miejsce parkingowe.',
   'Osiedlowy terminal punktacji obywatelskiej z analogową wskazówką nieufności. Zbiera dane z altany śmietnikowej i przenosi wynik na zupełnie niezwiązane przywileje — na czele ze szlabanem na parkingu podziemnym. Klasyczny przykład zakazanego przez AI Act scoringu społecznego.',
   'src/assets/images/art5_kredyt_zaufania_1796573010040.jpg', null, 15, 'Zakazane w całej UE od 2 lutego 2025 r.',
   '[{"label":"Podstawa zakazu","value":"Art. 5 ust. 1 lit. c AI Act"},{"label":"Skala oceny","value":"Od „Wzorowy lokator” do „Brak wjazdu”"},{"label":"Kara dodatkowa","value":"Zablokowanie pilota do szlabanu"},{"label":"Maksymalna kara","value":"35 mln EUR lub 7% obrotu"}]'::jsonb, null),
  ('prekognitor-kolokwialny', 'ART5-LIT-D', 'd', 'Art. 5 ust. 1 lit. d',
   'art. 5 ust. 1 lit. d (przewidywanie przestępstw na podstawie profilowania)', 'Prekognitor Kolokwialny', 'Scoring i profilowanie', 99.70,
   'Przewiduje, kto będzie ściągał na kolokwium, na podstawie koloru plecaka.',
   'Stołowy spektrometr z kryształowym pryzmatem, który na podstawie barwy plecaka i stopnia przetarcia suwaka wylicza prawdopodobieństwo złamania regulaminu studiów jeszcze przed rozdaniem arkuszy. Zakazany jako ocena ryzyka popełnienia czynu zabronionego oparta wyłącznie na profilowaniu lub cechach osobowości.',
   'src/assets/images/art5_prekognitor_1796573011356.jpg', null, 23, 'Zakazane w całej UE od 2 lutego 2025 r.',
   '[{"label":"Podstawa zakazu","value":"Art. 5 ust. 1 lit. d AI Act"},{"label":"Cechy wejściowe","value":"Odcień plecaka w skali Pantone"},{"label":"Baza dowodowa","value":"Zerowa (czyste profilowanie)"},{"label":"Maksymalna kara","value":"35 mln EUR lub 7% obrotu"}]'::jsonb, null),
  ('twarzo-zbieracz', 'ART5-LIT-E', 'e', 'Art. 5 ust. 1 lit. e',
   'art. 5 ust. 1 lit. e (masowy scraping wizerunków twarzy)', 'TwarzoZbieracz', 'Biometria i wizerunek', 404.00,
   'Zbiera każdą twarz z internetu, monitoringu i albumu z wesela cioci.',
   'Sześciooki kolektor wizerunków budujący nieukierunkowaną bazę rozpoznawania twarzy ze wszystkich źródeł publicznych i półprywatnych: mediów społecznościowych, kamer osiedlowych oraz zeskanowanych zdjęć rodzinnych. Bezpośrednio zakazany przez art. 5 ust. 1 lit. e AI Act.',
   'src/assets/images/art5_twarzozbieracz_1796573011837.jpg', null, 8, 'Zakazane w całej UE od 2 lutego 2025 r.',
   '[{"label":"Podstawa zakazu","value":"Art. 5 ust. 1 lit. e AI Act"},{"label":"Źródła scrapingu","value":"Internet, CCTV, zdjęcia z wesel"},{"label":"Optyka","value":"6 obiektywów szerokokątnych 360°"},{"label":"Maksymalna kara","value":"35 mln EUR lub 7% obrotu"}]'::jsonb, null),
  ('entuzjazmometr', 'ART5-LIT-F', 'f', 'Art. 5 ust. 1 lit. f',
   'art. 5 ust. 1 lit. f (rozpoznawanie emocji w edukacji)', 'Entuzjazmometr', 'Edukacja i nadzór', 80.00,
   'Kamerą sprawdza, czy student na wykładzie o 8:00 jest wystarczająco zachwycony.',
   'Moduł biurkowy z obiektywem i mechanicznym wskaźnikiem uniesienia kącików ust. Stale monitoruje salę wykładową o 8:00 rano i odnotowuje spadek entuzjazmu poniżej normy dziekańskiej. Zakazany jako system rozpoznawania emocji w miejscu pracy oraz w instytucjach edukacyjnych.',
   'src/assets/images/art5_entuzjazmometr_1796573012333.jpg', null, 31, 'Zakazane w całej UE od 2 lutego 2025 r.',
   '[{"label":"Podstawa zakazu","value":"Art. 5 ust. 1 lit. f AI Act"},{"label":"Godziny szczytu","value":"Poniedziałek, 08:00–09:30"},{"label":"Mierzone stany","value":"Zachwyt, mikro-ziewnięcie, apatia"},{"label":"Maksymalna kara","value":"35 mln EUR lub 7% obrotu"}]'::jsonb, null),
  ('pogladoskop', 'ART5-LIT-G', 'g', 'Art. 5 ust. 1 lit. g',
   'art. 5 ust. 1 lit. g (kategoryzacja biometryczna)', 'Poglądoskop', 'Biometria i wizerunek', 199.00,
   '„Odczytuje” poglądy polityczne z kształtu brody, z dokładnością rzutu monetą.',
   'Biometryczny kątomierz zarostu sprzężony z generatorem etykiet światopoglądowych. Próbuje wnioskować o poglądach politycznych i sympatiach wyborczych na podstawie geometrii brody, osiągając stabilną skuteczność 50%. Zakazany jako kategoryzacja biometryczna służąca wnioskowaniu o danych wrażliwych.',
   null, 'pogladoskop', 12, 'Zakazane w całej UE od 2 lutego 2025 r.',
   '[{"label":"Podstawa zakazu","value":"Art. 5 ust. 1 lit. g AI Act"},{"label":"Dokładność klasyfikacji","value":"50,0% (odpowiednik rzutu monetą)"},{"label":"Parametr wejściowy","value":"Kąt i symetria linii brody"},{"label":"Maksymalna kara","value":"35 mln EUR lub 7% obrotu"}]'::jsonb, null),
  ('tramwaj-17-live', 'ART5-LIT-H', 'h', 'Art. 5 ust. 1 lit. h',
   'art. 5 ust. 1 lit. h (zdalna identyfikacja biometryczna w czasie rzeczywistym)', 'Tramwaj 17 Live', 'Edukacja i nadzór', 112.00,
   'Rozpoznaje twarze pasażerów w czasie rzeczywistym, jeszcze zanim skasują bilet.',
   'System zdalnej identyfikacji biometrycznej montowany nad kasownikiem w przestrzeni publicznej. Dopasowuje wizerunek każdego pasażera w locie, zanim tramwaj ruszy z przystanku. Zakazany w przestrzeni publicznej przez art. 5 ust. 1 lit. h AI Act (z wyjątkiem ściśle określonych i sądownie nadzorowanych przesłanek ścigania najpoważniejszych przestępstw).',
   null, 'tramwaj17', 17, 'Zakazane w całej UE od 2 lutego 2025 r.',
   '[{"label":"Podstawa zakazu","value":"Art. 5 ust. 1 lit. h AI Act"},{"label":"Opóźnienie skanowania","value":"42 ms (przed piknięciem kasownika)"},{"label":"Obszar działania","value":"Linia 17, przystanki w przestrzeni publicznej"},{"label":"Maksymalna kara","value":"35 mln EUR lub 7% obrotu"}]'::jsonb, null);

-- Nadanie roli administratora (po utworzeniu konta w Authentication → Users):
-- insert into public.admins (user_id)
-- select id from auth.users where email = 'admin.outlet@example.com';
