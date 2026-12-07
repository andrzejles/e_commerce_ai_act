-- =====================================================================
-- testy_bezpieczenstwa.sql — testy RLS i funkcji place_order w SQL Editor
--
-- Każdy blok symuluje zapytanie z przeglądarki zalogowanego użytkownika
-- (rola "authenticated" + identyfikator w JWT) i kończy się ROLLBACK,
-- więc testy nie zostawiają danych — poza blokiem T1, który celowo COMMITuje.
-- Wyniki (zrzuty) wklej do README → "Wyniki testów".
-- Edytor Supabase pokazuje tylko OSTATNI wynik uruchomienia — uruchamiaj blok po bloku.
-- Konta testowe (Supabase → Authentication → Users), wstawione w testach:
--   e5bc8187-9a7f-4627-b381-45d969e13494  student.a@alk.edu.pl  (Student A)
--   c94faa2d-a617-4021-ad3b-00b1a82e4ac0  student.b@alk.edu.pl  (Student B)
--   50b6ce68-623d-495c-a357-25942bf716b1  admin@alk.edu.pl      (administrator)
--   1c0a877e-da77-4de0-84bf-2b76d078f2d9  zamówienie ART5-1008 Studenta A
-- Na innym projekcie Supabase podmień te identyfikatory na własne.
-- Hasła NIE są zapisane w repozytorium — dostęp testowy przekazywany osobno.
-- =====================================================================

-- T1. Typowa ścieżka: A składa zamówienie (2 × produkt za 10 zł) → total_pln = 20.00
begin;
  set local role authenticated;
  select set_config('request.jwt.claims', '{"sub":"e5bc8187-9a7f-4627-b381-45d969e13494","role":"authenticated"}', true);
  select public.place_order(jsonb_build_array(
    jsonb_build_object('product_id', (select id from public.products where price_pln = 10.00 limit 1),
                       'quantity', 2)
  )) as nowe_zamowienie_a;
  select id, order_no, total_pln from public.orders order by created_at desc limit 1;   -- oczekiwane: total_pln = 20.00
commit;

-- T2. IDOR: B próbuje odczytać zamówienie A po jego identyfikatorze → 0 wierszy
begin;
  set local role authenticated;
  select set_config('request.jwt.claims', '{"sub":"c94faa2d-a617-4021-ad3b-00b1a82e4ac0","role":"authenticated"}', true);
  select
    (select count(*) from public.orders
      where id = '1c0a877e-da77-4de0-84bf-2b76d078f2d9')                   as b_widzi_zamowienie_a,  -- oczekiwane: 0
    (select count(*) from public.order_items
      where order_id = '1c0a877e-da77-4de0-84bf-2b76d078f2d9')             as b_widzi_pozycje_a;     -- oczekiwane: 0
rollback;

-- T3. Bezpośredni zapis z pominięciem funkcji → błąd "permission denied"
begin;
  set local role authenticated;
  select set_config('request.jwt.claims', '{"sub":"c94faa2d-a617-4021-ad3b-00b1a82e4ac0","role":"authenticated"}', true);
  insert into public.orders (user_id, delivery_method, total_pln) values ('c94faa2d-a617-4021-ad3b-00b1a82e4ac0', 'kurier-nadzor', 0.01);   -- oczekiwane: ERROR 42501
rollback;

-- T4. Manipulacja ceną: klient dopisuje "price_pln": 0.01 → ignorowane, zapis po cenie z katalogu
begin;
  set local role authenticated;
  select set_config('request.jwt.claims', '{"sub":"c94faa2d-a617-4021-ad3b-00b1a82e4ac0","role":"authenticated"}', true);
  select public.place_order(jsonb_build_array(
    jsonb_build_object('product_id', (select id from public.products where price_pln = 404.00 limit 1),
                       'quantity', 1, 'price_pln', 0.01)
  ));
  select total_pln from public.orders order by created_at desc limit 1;    -- oczekiwane: 404.00
rollback;

-- T5. Wymuszony błąd zapisu → brak częściowego zamówienia
--     Bez BEGIN/ROLLBACK — wycofanie ma wynikać z samej funkcji, nie z naszego ROLLBACK.
--     Uruchom trzy kroki OSOBNO (zaznacz fragment → Run).
-- krok 1
select count(*) as zamowienia_przed from public.orders;
-- krok 2 (funkcja zapisze nagłówek i pozycje, po czym rzuci wyjątek)
select set_config('request.jwt.claims', '{"sub":"c94faa2d-a617-4021-ad3b-00b1a82e4ac0","role":"authenticated"}', false);
set role authenticated;
select public.place_order(
  jsonb_build_array(jsonb_build_object(
    'product_id', (select id from public.products where price_pln = 10.00 limit 1), 'quantity', 1)),
  p_simulate_failure => true);                                         -- oczekiwane: ERROR P0001
-- krok 3
reset role;
select count(*) as zamowienia_po from public.orders;                   -- oczekiwane: = zamowienia_przed
select count(*) as osierocone_pozycje
from public.order_items oi
where not exists (select 1 from public.orders o where o.id = oi.order_id);  -- oczekiwane: 0
-- Ten sam test z przeglądarki: aplikacja z parametrem ?fail=1 (patrz PROMPTY.md, prompt 3).

-- T6. Pusty koszyk i nieprawidłowa ilość → błędy walidacji
begin;
  set local role authenticated;
  select set_config('request.jwt.claims', '{"sub":"c94faa2d-a617-4021-ad3b-00b1a82e4ac0","role":"authenticated"}', true);
  select public.place_order('[]'::jsonb);                              -- oczekiwane: "Koszyk jest pusty"
rollback;

-- T7. Gość (anon) widzi katalog, ale nie może złożyć zamówienia ani edytować produktów
begin;
  set local role anon;
  select count(*) as produkty_dla_goscia from public.products;         -- oczekiwane: 8
rollback;
begin;
  set local role anon;
  update public.products set price_pln = 1 where true;                 -- oczekiwane: ERROR 42501
rollback;
begin;
  set local role anon;
  select public.place_order('[{"product_id":"00000000-0000-0000-0000-000000000000","quantity":1}]');
                                                                       -- oczekiwane: ERROR 42501
rollback;

-- T8. Zwykły użytkownik nie edytuje katalogu (RLS → 0 zmienionych wierszy)
begin;
  set local role authenticated;
  select set_config('request.jwt.claims', '{"sub":"c94faa2d-a617-4021-ad3b-00b1a82e4ac0","role":"authenticated"}', true);
  with zmiana as (
    update public.products set price_pln = 1 where true returning id
  )
  select count(*) as zmienione_przez_b from zmiana;                    -- oczekiwane: 0
rollback;

-- T9. Stan magazynowy: zamówienie ponad stan → błąd; po T5 stan nie zmalał
begin;
  set local role authenticated;
  select set_config('request.jwt.claims', '{"sub":"c94faa2d-a617-4021-ad3b-00b1a82e4ac0","role":"authenticated"}', true);
  select public.place_order(jsonb_build_array(jsonb_build_object(
    'product_id', (select id from public.products where slug = 'twarzo-zbieracz'), 'quantity', 99)));
                                                                       -- oczekiwane: "Niewystarczający stan magazynowy"
rollback;
select slug, stock from public.products where slug = 'subliminal-cart';  -- oczekiwane: 99 − 2 (tylko T1)
