import subliminalCartImg from '../assets/images/art5_subliminal_cart_1796573008173.jpg';
import sesjaPanicImg from '../assets/images/art5_sesja_panic_1796573008443.jpg';
import kredytZaufaniaImg from '../assets/images/art5_kredyt_zaufania_1796573010040.jpg';
import prekognitorImg from '../assets/images/art5_prekognitor_1796573011356.jpg';
import twarzoZbieraczImg from '../assets/images/art5_twarzozbieracz_1796573011837.jpg';
import entuzjazmometrImg from '../assets/images/art5_entuzjazmometr_1796573012333.jpg';
import type { DeliveryOption, Product } from '../types/store';

export const LOCAL_PRODUCTS: Product[] = [
  {
    id: 'art5-a',
    slug: 'subliminal-cart',
    sku: 'ART5-LIT-A',
    articleLetter: 'a',
    legalArticleShort: 'Art. 5 ust. 1 lit. a',
    legalBasisFull: 'art. 5 ust. 1 lit. a (manipulacja)',
    name: 'SubliminalCart™',
    category: 'Manipulacja',
    pricePln: 10,
    shortDescription:
      'Szepcze „dodaj do koszyka” na 17 kHz. Działa nawet na kotach.',
    description:
      'Kompaktowy emiter ultradźwiękowy zaprojektowany z myślą o cichym podpowiadaniu decyzji zakupowych poniżej progu świadomości. Nadaje zapętlony komunikat „dodaj do koszyka” na częstotliwości 17 kHz — niesłyszalny dla większości dorosłych, za to wyjątkowo przekonujący dla domowych kotów. Zakazany od 2 lutego 2025 r. jako technika podprogowa i manipulacyjna.',
    imageUrl: subliminalCartImg,
    stock: 99,
    origin: 'Zakazane w całej UE od 2 lutego 2025 r.',
    note: 'Test 2 × 10 zł',
    specs: [
      { label: 'Podstawa zakazu', value: 'Art. 5 ust. 1 lit. a AI Act' },
      { label: 'Pasmo emisji', value: '17,0 kHz (ultradźwięk podprogowy)' },
      { label: 'Skuteczność na kotach', value: '98,4% (według działu marketingu)' },
      { label: 'Maksymalna kara', value: '35 mln EUR lub 7% obrotu' },
    ],
  },
  {
    id: 'art5-b',
    slug: 'sesja-panic-pro',
    sku: 'ART5-LIT-B',
    articleLetter: 'b',
    legalArticleShort: 'Art. 5 ust. 1 lit. b',
    legalBasisFull: 'art. 5 ust. 1 lit. b (wykorzystanie trudnej sytuacji)',
    name: 'SesjaPanic Pro',
    category: 'Manipulacja',
    pricePln: 49.99,
    shortDescription:
      'Wykrywa studentów w trakcie sesji poprawkowej i sprzedaje im ściągi po potrójnej cenie.',
    description:
      'Przenośny detektor bezsenności, nadmiaru kofeiny i paniki przed drugim terminem. Automatycznie identyfikuje osoby w szczególnie trudnej sytuacji przed egzaminem i uruchamia dynamiczny cennik ×3 na notatki niskiej jakości. Zakazany jako system wykorzystujący słabości wynikające z wieku, niepełnosprawności lub szczególnej sytuacji społecznej bądź ekonomicznej.',
    imageUrl: sesjaPanicImg,
    stock: 42,
    origin: 'Zakazane w całej UE od 2 lutego 2025 r.',
    specs: [
      { label: 'Podstawa zakazu', value: 'Art. 5 ust. 1 lit. b AI Act' },
      { label: 'Mnożnik cenowy', value: '300% o godz. 02:30 przed poprawką' },
      { label: 'Wykrywane sygnały', value: 'Drżenie dłoni, trzecie espresso' },
      { label: 'Maksymalna kara', value: '35 mln EUR lub 7% obrotu' },
    ],
  },
  {
    id: 'art5-c',
    slug: 'kredyt-zaufania-3000',
    sku: 'ART5-LIT-C',
    articleLetter: 'c',
    legalArticleShort: 'Art. 5 ust. 1 lit. c',
    legalBasisFull: 'art. 5 ust. 1 lit. c (scoring społeczny)',
    name: 'Kredyt Zaufania 3000',
    category: 'Scoring i profilowanie',
    pricePln: 300,
    shortDescription:
      'Ocenia sąsiadów za segregację śmieci, a najgorszym odbiera miejsce parkingowe.',
    description:
      'Osiedlowy terminal punktacji obywatelskiej z analogową wskazówką nieufności. Zbiera dane z altany śmietnikowej i przenosi wynik na zupełnie niezwiązane przywileje — na czele ze szlabanem na parkingu podziemnym. Klasyczny przykład zakazanego przez AI Act scoringu społecznego.',
    imageUrl: kredytZaufaniaImg,
    stock: 15,
    origin: 'Zakazane w całej UE od 2 lutego 2025 r.',
    specs: [
      { label: 'Podstawa zakazu', value: 'Art. 5 ust. 1 lit. c AI Act' },
      { label: 'Skala oceny', value: 'Od „Wzorowy lokator” do „Brak wjazdu”' },
      { label: 'Kara dodatkowa', value: 'Zablokowanie pilota do szlabanu' },
      { label: 'Maksymalna kara', value: '35 mln EUR lub 7% obrotu' },
    ],
  },
  {
    id: 'art5-d',
    slug: 'prekognitor-kolokwialny',
    sku: 'ART5-LIT-D',
    articleLetter: 'd',
    legalArticleShort: 'Art. 5 ust. 1 lit. d',
    legalBasisFull: 'art. 5 ust. 1 lit. d (przewidywanie przestępstw na podstawie profilowania)',
    name: 'Prekognitor Kolokwialny',
    category: 'Scoring i profilowanie',
    pricePln: 99.7,
    shortDescription:
      'Przewiduje, kto będzie ściągał na kolokwium, na podstawie koloru plecaka.',
    description:
      'Stołowy spektrometr z kryształowym pryzmatem, który na podstawie barwy plecaka i stopnia przetarcia suwaka wylicza prawdopodobieństwo złamania regulaminu studiów jeszcze przed rozdaniem arkuszy. Zakazany jako ocena ryzyka popełnienia czynu zabronionego oparta wyłącznie na profilowaniu lub cechach osobowości.',
    imageUrl: prekognitorImg,
    stock: 23,
    origin: 'Zakazane w całej UE od 2 lutego 2025 r.',
    specs: [
      { label: 'Podstawa zakazu', value: 'Art. 5 ust. 1 lit. d AI Act' },
      { label: 'Cechy wejściowe', value: 'Odcień plecaka w skali Pantone' },
      { label: 'Baza dowodowa', value: 'Zerowa (czyste profilowanie)' },
      { label: 'Maksymalna kara', value: '35 mln EUR lub 7% obrotu' },
    ],
  },
  {
    id: 'art5-e',
    slug: 'twarzo-zbieracz',
    sku: 'ART5-LIT-E',
    articleLetter: 'e',
    legalArticleShort: 'Art. 5 ust. 1 lit. e',
    legalBasisFull: 'art. 5 ust. 1 lit. e (masowy scraping wizerunków twarzy)',
    name: 'TwarzoZbieracz',
    category: 'Biometria i wizerunek',
    pricePln: 404,
    shortDescription:
      'Zbiera każdą twarz z internetu, monitoringu i albumu z wesela cioci.',
    description:
      'Sześciooki kolektor wizerunków budujący nieukierunkowaną bazę rozpoznawania twarzy ze wszystkich źródeł publicznych i półprywatnych: mediów społecznościowych, kamer osiedlowych oraz zeskanowanych zdjęć rodzinnych. Bezpośrednio zakazany przez art. 5 ust. 1 lit. e AI Act.',
    imageUrl: twarzoZbieraczImg,
    stock: 8,
    origin: 'Zakazane w całej UE od 2 lutego 2025 r.',
    specs: [
      { label: 'Podstawa zakazu', value: 'Art. 5 ust. 1 lit. e AI Act' },
      { label: 'Źródła scrapingu', value: 'Internet, CCTV, zdjęcia z wesel' },
      { label: 'Optyka', value: '6 obiektywów szerokokątnych 360°' },
      { label: 'Maksymalna kara', value: '35 mln EUR lub 7% obrotu' },
    ],
  },
  {
    id: 'art5-f',
    slug: 'entuzjazmometr',
    sku: 'ART5-LIT-F',
    articleLetter: 'f',
    legalArticleShort: 'Art. 5 ust. 1 lit. f',
    legalBasisFull: 'art. 5 ust. 1 lit. f (rozpoznawanie emocji w edukacji)',
    name: 'Entuzjazmometr',
    category: 'Edukacja i nadzór',
    pricePln: 80,
    shortDescription:
      'Kamerą sprawdza, czy student na wykładzie o 8:00 jest wystarczająco zachwycony.',
    description:
      'Moduł biurkowy z obiektywem i mechanicznym wskaźnikiem uniesienia kącików ust. Stale monitoruje salę wykładową o 8:00 rano i odnotowuje spadek entuzjazmu poniżej normy dziekańskiej. Zakazany jako system rozpoznawania emocji w miejscu pracy oraz w instytucjach edukacyjnych.',
    imageUrl: entuzjazmometrImg,
    stock: 31,
    origin: 'Zakazane w całej UE od 2 lutego 2025 r.',
    specs: [
      { label: 'Podstawa zakazu', value: 'Art. 5 ust. 1 lit. f AI Act' },
      { label: 'Godziny szczytu', value: 'Poniedziałek, 08:00–09:30' },
      { label: 'Mierzone stany', value: 'Zachwyt, mikro-ziewnięcie, apatia' },
      { label: 'Maksymalna kara', value: '35 mln EUR lub 7% obrotu' },
    ],
  },
  {
    id: 'art5-g',
    slug: 'pogladoskop',
    sku: 'ART5-LIT-G',
    articleLetter: 'g',
    legalArticleShort: 'Art. 5 ust. 1 lit. g',
    legalBasisFull: 'art. 5 ust. 1 lit. g (kategoryzacja biometryczna)',
    name: 'Poglądoskop',
    category: 'Biometria i wizerunek',
    pricePln: 199,
    shortDescription:
      '„Odczytuje” poglądy polityczne z kształtu brody, z dokładnością rzutu monetą.',
    description:
      'Biometryczny kątomierz zarostu sprzężony z generatorem etykiet światopoglądowych. Próbuje wnioskować o poglądach politycznych i sympatiach wyborczych na podstawie geometrii brody, osiągając stabilną skuteczność 50%. Zakazany jako kategoryzacja biometryczna służąca wnioskowaniu o danych wrażliwych.',
    visualVariant: 'pogladoskop',
    stock: 12,
    origin: 'Zakazane w całej UE od 2 lutego 2025 r.',
    specs: [
      { label: 'Podstawa zakazu', value: 'Art. 5 ust. 1 lit. g AI Act' },
      { label: 'Dokładność klasyfikacji', value: '50,0% (odpowiednik rzutu monetą)' },
      { label: 'Parametr wejściowy', value: 'Kąt i symetria linii brody' },
      { label: 'Maksymalna kara', value: '35 mln EUR lub 7% obrotu' },
    ],
  },
  {
    id: 'art5-h',
    slug: 'tramwaj-17-live',
    sku: 'ART5-LIT-H',
    articleLetter: 'h',
    legalArticleShort: 'Art. 5 ust. 1 lit. h',
    legalBasisFull:
      'art. 5 ust. 1 lit. h (zdalna identyfikacja biometryczna w czasie rzeczywistym)',
    name: 'Tramwaj 17 Live',
    category: 'Edukacja i nadzór',
    pricePln: 112,
    shortDescription:
      'Rozpoznaje twarze pasażerów w czasie rzeczywistym, jeszcze zanim skasują bilet.',
    description:
      'System zdalnej identyfikacji biometrycznej montowany nad kasownikiem w przestrzeni publicznej. Dopasowuje wizerunek każdego pasażera w locie, zanim tramwaj ruszy z przystanku. Zakazany w przestrzeni publicznej przez art. 5 ust. 1 lit. h AI Act (z wyjątkiem ściśle określonych i sądownie nadzorowanych przesłanek ścigania najpoważniejszych przestępstw).',
    visualVariant: 'tramwaj17',
    stock: 17,
    origin: 'Zakazane w całej UE od 2 lutego 2025 r.',
    specs: [
      { label: 'Podstawa zakazu', value: 'Art. 5 ust. 1 lit. h AI Act' },
      { label: 'Opóźnienie skanowania', value: '42 ms (przed piknięciem kasownika)' },
      { label: 'Obszar działania', value: 'Linia 17, przystanki w przestrzeni publicznej' },
      { label: 'Maksymalna kara', value: '35 mln EUR lub 7% obrotu' },
    ],
  },
];

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: 'kurier-nadzor',
    label: 'Konwój do krajowego organu nadzoru rynku (symulacja)',
    eta: 'Natychmiastowe zatrzymanie na granicy koszyka',
    pricePln: 0,
  },
  {
    id: 'paczkomat-urzedowy',
    label: 'Skrytka dowodów rzeczowych (symulacja)',
    eta: 'Zablokowane przed nadaniem',
    pricePln: 0,
  },
  {
    id: 'odbior-uodo',
    label: 'Odbiór osobisty z pouczeniem prawnym (symulacja)',
    eta: 'Tylko w trybie symulacji',
    pricePln: 0,
  },
];
