-- Create profiles table
create table public.profiles (
  id uuid not null references auth.users on delete cascade,
  role text not null check (role in ('admin', 'agent')) default 'agent',
  created_at timestamp with time zone not null default now(),
  primary key (id)
);

alter table public.profiles enable row level security;

-- Create flight_fares table
create table public.flight_fares (
  id uuid not null default gen_random_uuid(),
  origin text not null,
  destination text not null,
  airline text not null,
  travel_date date not null,
  price numeric not null,
  currency text not null default 'INR',
  status text not null check (status in ('active', 'expired', 'hot_deal')) default 'active',
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  primary key (id)
);

alter table public.flight_fares enable row level security;

-- Create leads table
create table public.leads (
  id uuid not null default gen_random_uuid(),
  name text,
  phone text,
  route text,
  fare_id uuid references public.flight_fares,
  status text not null check (status in ('new', 'contacted', 'closed')) default 'new',
  created_at timestamp with time zone not null default now(),
  primary key (id)
);

alter table public.leads enable row level security;

-- RLS Policies

-- Profiles: 
create policy "Users can read own profile" 
  on public.profiles for select 
  using ( auth.uid() = id );

-- Flight Fares:
create policy "Public can view active fares" 
  on public.flight_fares for select 
  using ( status = 'active' or status = 'hot_deal' ); 

create policy "Admins can manage fares" 
  on public.flight_fares for all 
  using ( 
    auth.uid() in (select id from public.profiles where role = 'admin') 
  );

-- Leads:
create policy "Public can insert leads" 
  on public.leads for insert 
  with check ( true );

create policy "Admins can view all leads" 
  on public.leads for select 
  using ( 
    auth.uid() in (select id from public.profiles where role = 'admin') 
  );
  
create policy "Admins can update leads" 
  on public.leads for update
  using ( 
    auth.uid() in (select id from public.profiles where role = 'admin') 
  );
