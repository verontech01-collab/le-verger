-- Security hardening for the existing LE VERGER tables.
-- The existing project already contains menu_items and reservations with established columns.
alter table public.menu_items enable row level security;
alter table public.reservations enable row level security;
revoke all on public.reservations from anon;
grant insert on public.reservations to anon;
grant select on public.menu_items to anon, authenticated;
