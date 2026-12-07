-- =====================================================================
-- 01_schema.sql — Outlet Artykułu 5 (projekt zaliczeniowy, wariant 2)
-- Uruchom w Supabase → SQL Editor jako pierwszy plik.
-- Kolumny products odpowiadają interfejsowi CatalogProductRow
-- w src/services/catalogService.ts (repozytorium e_commerce_ai_act).
-- Wszystkie produkty, ceny i zamówienia są FIKCYJNE (symulacja).
-- =====================================================================

-- Katalog produktów (publiczny odczyt, edycja tylko dla administracji)
create table public.products (
  id                  uuid primary key default gen_random_uuid(),
  slug                text not null unique check (slug ~ '^[a-z0-9-]{2,60}$'),
  sku                 text not null unique check (char_length(sku) between 2 and 30),
  article_letter      text not null check (article_letter in ('a','b','c','d','e','f','g','h')),
  legal_article_short text not null,
  legal_basis_full    text not null,
  name                text not null check (char_length(btrim(name)) between 2 and 100),
  category            text not null check (category in (
                        'Manipulacja', 'Scoring i profilowanie',
                        'Biometria i wizerunek', 'Edukacja i nadzór')),
  price_pln           numeric(10,2) not null check (price_pln > 0 and price_pln < 100000),
  short_description   text not null default '' check (char_length(short_description) <= 300),
  description         text not null default '' check (char_length(description) <= 2000),
  image_url           text,
  visual_variant      text check (visual_variant in ('pogladoskop', 'tramwaj17')),
  stock               int  not null default 0 check (stock >= 0),
  origin              text not null default '',
  specs               jsonb not null default '[]'::jsonb check (jsonb_typeof(specs) = 'array'),
  note                text,
  active              boolean not null default true,   -- zamiast kasowania: ukrycie
  created_at          timestamptz not null default now()
);

-- Lista administratorów katalogu (niedostępna przez API — brak polityk RLS)
create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

-- Nagłówek zamówienia — zawsze powiązany z właścicielem (auth.users)
create table public.orders (
  id              uuid primary key default gen_random_uuid(),
  order_no        bigint generated always as identity (start with 1001) unique,  -- w UI: ART5-1001
  user_id         uuid not null references auth.users(id) on delete cascade,
  delivery_method text not null check (delivery_method in
                    ('kurier-nadzor', 'paczkomat-urzedowy', 'odbior-uodo')),
  status          text not null default 'Zablokowane — art. 5',
  total_pln       numeric(12,2) not null check (total_pln >= 0),
  created_at      timestamptz not null default now()
);
create index orders_user_created_idx on public.orders (user_id, created_at desc);

-- Pozycje zamówienia — ilość i cena jednostkowa z CHWILI zamówienia
create table public.order_items (
  order_id       uuid not null references public.orders(id) on delete cascade,
  product_id     uuid not null references public.products(id) on delete restrict,
  product_name   text not null,                          -- migawka nazwy do historii
  quantity       int  not null check (quantity between 1 and 99),
  unit_price_pln numeric(10,2) not null check (unit_price_pln > 0),
  primary key (order_id, product_id)
);
create index order_items_product_idx on public.order_items (product_id);
