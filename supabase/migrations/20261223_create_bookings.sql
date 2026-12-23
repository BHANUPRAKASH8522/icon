-- Production-ready bookings CRM table for Icon Talks
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  full_name text not null,
  phone_number text not null,
  event_type text not null,
  event_date date not null,
  event_location text not null,
  preferred_service text not null,
  message text not null default '',
  status text not null default 'new'
    check (status in ('new', 'contacted', 'confirmed', 'completed', 'cancelled')),
  source text not null default 'website_booking_form'
);

-- Indexes for fast CRM filtering and sorting
create index if not exists bookings_created_at_idx on public.bookings (created_at desc);
create index if not exists bookings_event_date_idx on public.bookings (event_date asc);
create index if not exists bookings_status_idx on public.bookings (status);

-- Keep updated_at current on row updates
create or replace function public.set_bookings_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_bookings_updated_at on public.bookings;
create trigger trg_bookings_updated_at
  before update on public.bookings
  for each row
  execute function public.set_bookings_updated_at();

-- Row Level Security
alter table public.bookings enable row level security;

-- Allow public website visitors (anon/authenticated) to submit new bookings,
-- while keeping existing rows private (no public SELECT/UPDATE/DELETE).
drop policy if exists "Allow public booking inserts" on public.bookings;
create policy "Allow public booking inserts"
  on public.bookings
  for insert
  to anon, authenticated
  with check (true);
