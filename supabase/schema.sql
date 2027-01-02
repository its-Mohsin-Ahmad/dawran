-- DAWRAN Luxury E-Commerce Supabase Schema

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  full_name text not null,
  phone text,
  role text not null default 'customer',
  status text not null default 'Active',
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id text primary key,
  name text not null,
  slug text unique not null,
  description text,
  active boolean not null default true,
  sort_order int not null default 1
);

create table if not exists public.products (
  id text primary key,
  name text not null,
  slug text unique,
  sku text,
  category text,
  brand text default 'DAWRAN',
  price numeric not null default 0,
  sale_price numeric,
  stock int not null default 15,
  status text not null default 'Published',
  image text,
  images jsonb default '[]'::jsonb,
  colors jsonb default '[]'::jsonb,
  description text,
  featured boolean default false,
  new_arrival boolean default false,
  best_seller boolean default false,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id text primary key,
  customer_name text not null,
  customer_email text not null,
  phone text,
  address text,
  city text,
  items jsonb not null default '[]'::jsonb,
  total numeric not null default 0,
  payment_method text not null default 'COD',
  payment_status text not null default 'Pending',
  payment_screenshot text,
  status text not null default 'Pending',
  notes text,
  order_date text,
  created_at timestamptz not null default now()
);

create table if not exists public.conversations (
  id text primary key,
  customer_name text not null,
  customer_email text not null,
  last_message text,
  last_time text,
  unread int not null default 0,
  pinned boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.messages (
  id text primary key,
  conversation_id text references public.conversations(id) on delete cascade,
  sender text not null,
  body text not null,
  sent_time text,
  created_at timestamptz not null default now()
);

create table if not exists public.coupons (
  id text primary key,
  code text unique not null,
  type text not null default 'Percentage',
  value numeric not null default 10,
  min_order numeric not null default 0,
  expiry text,
  usage_limit int not null default 100,
  used_count int not null default 0,
  active boolean not null default true
);

create table if not exists public.reviews (
  id text primary key,
  customer text not null,
  product text not null,
  rating int not null default 5,
  body text not null,
  review_date text,
  verified boolean not null default true,
  status text not null default 'Approved',
  admin_reply text
);

create table if not exists public.notifications (
  id text primary key,
  title text not null,
  message text not null,
  time_label text,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.store_settings (
  id text primary key default 'default',
  store_name text not null default 'DAWRAN — LUXURY LIFESTYLE',
  currency text not null default 'PKR',
  support_email text not null default 'concierge@dawran.pk',
  support_phone text not null default '+92 300 0000000',
  delivery_charge numeric not null default 350,
  free_shipping_threshold numeric not null default 25000
);

-- Enable Row Level Security with permissive policies for storefront & admin sync
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.coupons enable row level security;
alter table public.reviews enable row level security;
alter table public.notifications enable row level security;
alter table public.store_settings enable row level security;

do $$
declare
  t text;
begin
  for t in select unnest(array[
    'profiles','categories','products','orders','conversations',
    'messages','coupons','reviews','notifications','store_settings'
  ]) loop
    execute format('drop policy if exists "Allow public read/write %I" on public.%I;', t, t);
    execute format('create policy "Allow public read/write %I" on public.%I for all using (true) with check (true);', t, t);
  end loop;
end $$;
