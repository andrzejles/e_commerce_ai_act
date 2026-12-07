-- =====================================================================
-- 03_place_order.sql — jedyna droga zapisu zamówienia
--
-- Wywołanie z przeglądarki (supabase-js):
--   const { data: orderId, error } = await supabase.rpc('place_order', {
--     p_items: [{ product_id: '…uuid…', quantity: 2 }, …],
--     p_delivery_method: 'kurier-nadzor'
--   });
--
-- Co robi funkcja:
--   1. ustala właściciela z sesji (auth.uid()) — nie z parametrów klienta,
--   2. odrzuca pusty koszyk, nieprawidłowe ilości (1–99) i nieznany sposób dostawy,
--   3. scala duplikaty tego samego produktu,
--   4. blokuje wiersze produktów (FOR UPDATE), sprawdza, czy istnieją,
--      są aktywne i czy wystarcza stanu magazynowego,
--   5. pobiera AKTUALNE ceny z katalogu (cena z klienta jest ignorowana),
--   6. zapisuje nagłówek, pozycje i zmniejsza stan magazynowy w jednej
--      transakcji — każdy wyjątek wycofuje WSZYSTKIE zmiany.
--
-- p_simulate_failure = true: celowy błąd PO zapisaniu nagłówka, pozycji
-- i zmniejszeniu stanów. Test "wymuszony błąd nie zostawia częściowego zamówienia".
-- Bezpieczny: może zepsuć tylko własne wywołanie użytkownika.
-- =====================================================================

create or replace function public.place_order(
  p_items jsonb,
  p_delivery_method text default 'kurier-nadzor',
  p_simulate_failure boolean default false
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user       uuid := auth.uid();
  v_order      uuid;
  v_requested  int;
  v_found      int;
  v_too_many   boolean;
  v_no_stock   boolean;
begin
  -- 1. Sesja wymagana
  if v_user is null then
    raise exception 'Zaloguj się, aby złożyć zamówienie' using errcode = '28000';
  end if;

  -- 2. Walidacja wejścia
  if p_items is null
     or jsonb_typeof(p_items) <> 'array'
     or jsonb_array_length(p_items) = 0 then
    raise exception 'Koszyk jest pusty' using errcode = '22023';
  end if;
  if jsonb_array_length(p_items) > 50 then
    raise exception 'Zbyt wiele pozycji w koszyku' using errcode = '22023';
  end if;
  if p_delivery_method is null
     or p_delivery_method not in ('kurier-nadzor', 'paczkomat-urzedowy', 'odbior-uodo') then
    raise exception 'Nieznany sposób dostawy' using errcode = '22023';
  end if;

  -- CASE gwarantuje kolejność: najpierw format, potem rzutowanie
  if exists (
    select 1
    from jsonb_array_elements(p_items) e
    where jsonb_typeof(e) <> 'object'
       or case
            when (e->>'product_id') ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
             and (e->>'quantity')   ~  '^[0-9]{1,2}$'
            then (e->>'quantity')::int not between 1 and 99
            else true
          end
  ) then
    raise exception 'Nieprawidłowa pozycja koszyka (product_id lub ilość 1–99)' using errcode = '22023';
  end if;

  -- 3–4. Zablokuj wiersze produktów na czas transakcji, scal duplikaty, sprawdź dostępność
  perform 1
  from public.products p
  where p.id in (select (e->>'product_id')::uuid from jsonb_array_elements(p_items) e)
  for update;

  with items as (
    select (e->>'product_id')::uuid as product_id,
           sum((e->>'quantity')::int) as quantity
    from jsonb_array_elements(p_items) e
    group by 1
  )
  select count(*),
         count(p.id) filter (where p.active),
         coalesce(bool_or(i.quantity > 99), false),
         coalesce(bool_or(p.id is not null and i.quantity > p.stock), false)
    into v_requested, v_found, v_too_many, v_no_stock
  from items i
  left join public.products p on p.id = i.product_id;

  if v_found <> v_requested then
    raise exception 'Co najmniej jeden produkt jest niedostępny' using errcode = 'P0002';
  end if;
  if v_too_many then
    raise exception 'Maksymalnie 99 sztuk jednego produktu' using errcode = '22023';
  end if;
  if v_no_stock then
    raise exception 'Niewystarczający stan magazynowy' using errcode = 'P0003';
  end if;

  -- 5–6. Zapis nagłówka, pozycji (ceny z katalogu) i zmniejszenie stanów
  insert into public.orders (user_id, delivery_method, total_pln)
  values (v_user, p_delivery_method, 0)
  returning id into v_order;

  insert into public.order_items (order_id, product_id, product_name, quantity, unit_price_pln)
  select v_order, p.id, p.name, i.quantity, p.price_pln
  from (
    select (e->>'product_id')::uuid as product_id,
           sum((e->>'quantity')::int)::int as quantity
    from jsonb_array_elements(p_items) e
    group by 1
  ) i
  join public.products p on p.id = i.product_id;

  update public.products p
     set stock = p.stock - oi.quantity
    from public.order_items oi
   where oi.order_id = v_order
     and p.id = oi.product_id;

  update public.orders o
     set total_pln = (select sum(oi.quantity * oi.unit_price_pln)
                      from public.order_items oi
                      where oi.order_id = v_order)
   where o.id = v_order;

  -- Test atomowości: błąd po zapisaniu wszystkiego → pełne wycofanie
  if p_simulate_failure then
    raise exception 'Transakcja wycofana. Przynajmniej baza danych przestrzega zasad'
      using errcode = 'P0001';
  end if;

  return v_order;
end;
$$;

-- Supabase domyślnie nadaje EXECUTE rolom anon/authenticated — zawężamy.
revoke execute on function public.place_order(jsonb, text, boolean) from public, anon;
grant  execute on function public.place_order(jsonb, text, boolean) to authenticated;
