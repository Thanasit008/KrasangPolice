-- Krasang Police shared website content and administrator access.
-- Run this in Supabase SQL Editor before adding the project credentials.

create table if not exists public.site_content (
  storage_key text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

create table if not exists public.site_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.site_content enable row level security;
alter table public.site_admins enable row level security;

revoke all on public.site_content from anon, authenticated;
revoke all on public.site_admins from anon, authenticated;
grant select on public.site_content to anon, authenticated;
grant insert, select, update, delete on public.site_content to authenticated;
grant select on public.site_admins to authenticated;

create policy "Public can read website content"
  on public.site_content for select to anon, authenticated using (true);

create policy "Admins can insert website content"
  on public.site_content for insert to authenticated
  with check (exists (select 1 from public.site_admins a where a.user_id = (select auth.uid())));

create policy "Admins can update website content"
  on public.site_content for update to authenticated
  using (exists (select 1 from public.site_admins a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.site_admins a where a.user_id = (select auth.uid())));

create policy "Admins can delete website content"
  on public.site_content for delete to authenticated
  using (exists (select 1 from public.site_admins a where a.user_id = (select auth.uid())));

create policy "Admins can verify their own access"
  on public.site_admins for select to authenticated
  using (user_id = (select auth.uid()));

-- After creating an Auth user in Supabase Dashboard, grant admin access with:
-- insert into public.site_admins (user_id)
-- select id from auth.users where email = 'YOUR_ADMIN_EMAIL';
