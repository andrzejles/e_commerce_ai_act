-- =====================================================================
-- 02_rls.sql — Row Level Security i uprawnienia
-- Zasady:
--   * katalog (products): odczyt publiczny (anon + zalogowani), edycja tylko admin
--   * zamówienia i pozycje: odczyt WYŁĄCZNIE właściciel
--   * klient NIE może bezpośrednio zapisywać zamówień — tylko przez public.place_order()
-- =====================================================================

alter table public.products    enable row level security;
alter table public.admins      enable row level security;
alter table public.orders      enable row level security;
alter table public.order_items enable row level security;

-- Jawne uprawnienia dla ról API. Od 30.05.2026 nowe projekty Supabase NIE nadają ich
-- automatycznie ("Automatically expose new tables" wyłączone), więc bez tych linii
-- przeglądarka dostaje "permission denied". Uprawnienie otwiera tabelę dla roli,
-- a dopiero RLS (polityki niżej) decyduje, które WIERSZE dana osoba zobaczy lub zmieni.
grant usage on schema public to anon, authenticated;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;    -- RLS: tylko admin
grant select on public.orders, public.order_items to authenticated;  -- RLS: tylko właściciel
-- Brak INSERT/UPDATE/DELETE na orders i order_items: zapis wyłącznie przez place_order().

-- Pomocnicza funkcja: czy bieżący użytkownik jest administratorem?
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins a where a.user_id = (select auth.uid())
  );
$$;
revoke execute on function public.is_admin() from public, anon;
grant  execute on function public.is_admin() to authenticated;

-- ---------- products ----------
create policy "katalog: odczyt dla gosci"
  on public.products for select to anon
  using (active);

create policy "katalog: odczyt dla zalogowanych"
  on public.products for select to authenticated
  using (active or (select public.is_admin()));

create policy "katalog: dodawanie tylko admin"
  on public.products for insert to authenticated
  with check ((select public.is_admin()));

create policy "katalog: edycja tylko admin"
  on public.products for update to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "katalog: usuwanie tylko admin"
  on public.products for delete to authenticated
  using ((select public.is_admin()));

-- ---------- admins ----------
-- Brak polityk = brak dostępu przez API. Dodatkowo odbieramy uprawnienia.
revoke all on public.admins from anon, authenticated;

-- ---------- orders ----------
create policy "zamowienia: odczyt tylko wlasciciel"
  on public.orders for select to authenticated
  using (user_id = (select auth.uid()));

-- ---------- order_items ----------
create policy "pozycje: odczyt tylko wlasciciel zamowienia"
  on public.order_items for select to authenticated
  using (exists (
    select 1 from public.orders o
    where o.id = order_items.order_id
      and o.user_id = (select auth.uid())
  ));

-- Obrona w głąb: nawet bez polityk INSERT/UPDATE/DELETE odbieramy prawa zapisu,
-- żeby bezpośredni zapis z przeglądarki kończył się "permission denied".
revoke insert, update, delete on public.orders, public.order_items from anon, authenticated;
revoke all on public.orders, public.order_items from anon;
revoke insert, update, delete on public.products from anon;
