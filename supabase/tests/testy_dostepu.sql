-- =====================================================================
-- testy_dostepu.sql — krok 3: sprawdzenie RLS i ról PRZED funkcją place_order
-- Uruchamiaj blok po bloku w Supabase → SQL Editor (zaznacz blok → Run).
-- Edytor pokazuje tylko JEDEN wynik na uruchomienie, dlatego każdy blok
-- kończy się jednym zapytaniem zbiorczym albo oczekiwanym błędem.
-- Każdy blok kończy się ROLLBACK — testy nie zostawiają danych.
-- Konta testowe (Supabase → Authentication → Users), wstawione w testach:
--   e5bc8187-9a7f-4627-b381-45d969e13494  student.a@alk.edu.pl  (Student A)
--   c94faa2d-a617-4021-ad3b-00b1a82e4ac0  student.b@alk.edu.pl  (Student B)
--   50b6ce68-623d-495c-a357-25942bf716b1  admin@alk.edu.pl      (administrator)
--   1c0a877e-da77-4de0-84bf-2b76d078f2d9  zamówienie ART5-1008 Studenta A
-- Na innym projekcie Supabase podmień te identyfikatory na własne.
-- Hasła NIE są zapisane w repozytorium — dostęp testowy przekazywany osobno.
-- =====================================================================

-- D0. Czy RLS jest włączony na wszystkich tabelach w schemacie public? (oczekiwane: same "true")
select c.relname as tabela, c.relrowsecurity as rls_wlaczony
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r'
order by 1;

-- D1. Lista polityk (oczekiwane: 5 dla products, 1 dla orders, 1 dla order_items, 0 dla admins)
select tablename, policyname, cmd, roles
from pg_policies where schemaname = 'public'
order by tablename, cmd;

-- D2a. Gość (anon) widzi katalog
begin;
  set local role anon;
  select count(*) as produkty_dla_goscia from public.products;    -- oczekiwane: 8
rollback;

-- D2b. Gość nie widzi zamówień
begin;
  set local role anon;
  select count(*) from public.orders;                             -- oczekiwane: ERROR 42501 permission denied
rollback;

-- D2c. Gość nie zmieni katalogu
begin;
  set local role anon;
  update public.products set price_pln = 1 where true;            -- oczekiwane: ERROR 42501 permission denied
rollback;

-- D3. Zwykły użytkownik (B): widzi katalog, ale go nie zmieni (RLS → 0 wierszy)
begin;
  set local role authenticated;
  select set_config('request.jwt.claims', '{"sub":"c94faa2d-a617-4021-ad3b-00b1a82e4ac0","role":"authenticated"}', true);
  with zmiana as (
    update public.products set price_pln = 1 where true returning id
  )
  select (select count(*) from public.products) as produkty_dla_b,  -- oczekiwane: 8
         (select count(*) from zmiana)          as zmienione_przez_b; -- oczekiwane: 0
rollback;

-- D4. Administrator: może zmienić cenę (zmiana wycofana przez ROLLBACK)
begin;
  set local role authenticated;
  select set_config('request.jwt.claims', '{"sub":"50b6ce68-623d-495c-a357-25942bf716b1","role":"authenticated"}', true);
  update public.products set price_pln = 11.00
  where slug = 'subliminal-cart'
  returning name, price_pln;                                      -- oczekiwane: 1 wiersz, 11.00
rollback;

-- D5. Historia tylko dla właściciela.
--     Zamówienie testowe wstawiamy jako właściciel bazy (postgres), bo klient
--     nie ma prawa zapisu — w kroku 5 zrobi to funkcja place_order.
--     Liczymy tylko zamówienie testowe, więc wcześniejsze zamówienia nie psują wyniku.
-- D5a. Właściciel (A) widzi swoje zamówienie i pozycję
begin;
  insert into public.orders (id, user_id, delivery_method, total_pln)
  values ('00000000-0000-4000-8000-00000000000a', 'e5bc8187-9a7f-4627-b381-45d969e13494', 'kurier-nadzor', 20.00);
  insert into public.order_items (order_id, product_id, product_name, quantity, unit_price_pln)
  select '00000000-0000-4000-8000-00000000000a', id, name, 2, price_pln
  from public.products where slug = 'subliminal-cart';
  set local role authenticated;
  select set_config('request.jwt.claims', '{"sub":"e5bc8187-9a7f-4627-b381-45d969e13494","role":"authenticated"}', true);
  select
    (select count(*) from public.orders
      where id = '00000000-0000-4000-8000-00000000000a')       as a_widzi_zamowienie,  -- oczekiwane: 1
    (select count(*) from public.order_items
      where order_id = '00000000-0000-4000-8000-00000000000a') as a_widzi_pozycje;     -- oczekiwane: 1
rollback;

-- D5b. Inny użytkownik (B) pyta o to samo zamówienie po identyfikatorze (IDOR)
begin;
  insert into public.orders (id, user_id, delivery_method, total_pln)
  values ('00000000-0000-4000-8000-00000000000a', 'e5bc8187-9a7f-4627-b381-45d969e13494', 'kurier-nadzor', 20.00);
  insert into public.order_items (order_id, product_id, product_name, quantity, unit_price_pln)
  select '00000000-0000-4000-8000-00000000000a', id, name, 2, price_pln
  from public.products where slug = 'subliminal-cart';
  set local role authenticated;
  select set_config('request.jwt.claims', '{"sub":"c94faa2d-a617-4021-ad3b-00b1a82e4ac0","role":"authenticated"}', true);
  select
    (select count(*) from public.orders
      where id = '00000000-0000-4000-8000-00000000000a')       as b_widzi_zamowienie_a,  -- oczekiwane: 0
    (select count(*) from public.order_items
      where order_id = '00000000-0000-4000-8000-00000000000a') as b_widzi_pozycje_a;     -- oczekiwane: 0
rollback;

-- D6. Bezpośredni zapis zamówienia przez klienta jest zablokowany
begin;
  set local role authenticated;
  select set_config('request.jwt.claims', '{"sub":"c94faa2d-a617-4021-ad3b-00b1a82e4ac0","role":"authenticated"}', true);
  insert into public.orders (user_id, delivery_method, total_pln)
  values ('c94faa2d-a617-4021-ad3b-00b1a82e4ac0', 'kurier-nadzor', 0.01);                        -- oczekiwane: ERROR 42501
rollback;

-- D7. Tabela admins jest niewidoczna przez API
begin;
  set local role authenticated;
  select set_config('request.jwt.claims', '{"sub":"c94faa2d-a617-4021-ad3b-00b1a82e4ac0","role":"authenticated"}', true);
  select * from public.admins;                                    -- oczekiwane: ERROR 42501
rollback;
