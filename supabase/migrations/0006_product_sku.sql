-- Product SKUs: J-0001, J-0002, …
--
-- Names no longer carry the colour ("Light Brown Balaka Silk" is now
-- "Balaka Silk"), so several products share a name. The SKU is the
-- unambiguous handle staff and customers quote.
--
-- The database assigns it: existing rows are numbered in storefront
-- order (category, then product sort order), and every new product
-- takes the next number from a sequence, so the admin form needs no
-- SKU field and two admins can't hand out the same code.

create sequence if not exists public.product_sku_seq;

alter table public.products add column if not exists sku text;

with ordered as (
  select p.id,
         row_number() over (
           order by c.sort_order, c.name, p.sort_order, p.created_at, p.id
         ) as rn
    from public.products p
    join public.categories c on c.id = p.category_id
   where p.sku is null
)
update public.products p
   set sku = 'J-' || lpad(o.rn::text, 4, '0')
  from ordered o
 where o.id = p.id;

-- Continue after the highest number handed out.
select setval(
  'public.product_sku_seq',
  greatest(coalesce((select max(substring(sku from 3)::int) from public.products), 0), 1),
  coalesce((select max(substring(sku from 3)::int) from public.products), 0) > 0
);

alter table public.products
  alter column sku set default ('J-' || lpad(nextval('public.product_sku_seq')::text, 4, '0')),
  alter column sku set not null;

alter table public.products
  drop constraint if exists products_sku_key,
  add constraint products_sku_key unique (sku);

-- Admins insert through RLS as `authenticated`; the default calls nextval().
grant usage on sequence public.product_sku_seq to authenticated, service_role;

comment on column public.products.sku is
  'J-XXXX product code, assigned by the database. Unique; never reused.';
