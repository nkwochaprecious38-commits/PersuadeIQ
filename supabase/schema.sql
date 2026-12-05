-- PersuadeIQ schema. All objects are prefixed piq_ so they never collide with other tables/triggers in the project. Run once in Supabase Dashboard > SQL Editor.
create table if not exists public.piq_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text, created_at timestamptz default now()
);
create table if not exists public.piq_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null default 'trial' check (plan in ('trial','starter','growth','scale')),
  status text not null default 'active' check (status in ('active','pending','canceled','expired')),
  credits_total int not null default 15,
  current_period_end timestamptz default (now() + interval '14 days'),
  payment_ref text, created_at timestamptz default now()
);
create table if not exists public.piq_brand_rules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, banned text[] default '{}', required text[] default '{}', max_words int,
  created_at timestamptz default now()
);
create table if not exists public.piq_assets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text, channel text default 'Email', content text not null,
  score int, band text, drivers jsonb default '[]', issues jsonb default '[]',
  parent_id uuid references public.piq_assets(id) on delete set null, kind text default 'draft' check (kind in ('draft','rewrite')),
  created_at timestamptz default now()
);
create table if not exists public.piq_scans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, asset_count int default 0, avg_score numeric, created_at timestamptz default now()
);
create table if not exists public.piq_scan_items (
  id uuid primary key default gen_random_uuid(),
  scan_id uuid not null references public.piq_scans(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  channel text, content text not null, score int, band text, issues jsonb default '[]', rank int
);
create table if not exists public.piq_usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  action text not null, credits int not null default 1, created_at timestamptz default now()
);
create table if not exists public.piq_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, body text, read boolean default false, created_at timestamptz default now()
);
create table if not exists public.piq_contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text, email text not null, company text, topic text, message text, created_at timestamptz default now()
);

do $$ declare t text; begin
  foreach t in array array['piq_profiles','piq_subscriptions','piq_brand_rules','piq_assets','piq_scans','piq_scan_items','piq_usage_events','piq_notifications','piq_contact_messages'] loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;

create policy "own profile" on public.piq_profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "read own subscription" on public.piq_subscriptions for select using (auth.uid() = user_id);
-- Subscriptions are written by the signup trigger and by the server-side payment webhook (service role) only.
create policy "own brand_rules" on public.piq_brand_rules for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own assets" on public.piq_assets for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own scans" on public.piq_scans for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own scan_items" on public.piq_scan_items for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own usage read" on public.piq_usage_events for select using (auth.uid() = user_id);
create policy "own usage insert" on public.piq_usage_events for insert with check (auth.uid() = user_id);
create policy "own notifications" on public.piq_notifications for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "anyone can send contact" on public.piq_contact_messages for insert with check (true);

-- New user: profile + 14-day free trial
create or replace function public.piq_handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.piq_profiles (id, email, full_name) values (new.id, new.email, new.raw_user_meta_data->>'full_name') on conflict do nothing;
  insert into public.piq_subscriptions (user_id, plan, status, credits_total) values (new.id, 'trial', 'active', 15);
  insert into public.piq_notifications (user_id, title, body) values (new.id, 'Welcome to PersuadeIQ', 'Your 14-day trial includes 15 credits. Score your first message to get started.');
  return new;
end $$;
drop trigger if exists piq_on_auth_user_created on auth.users;
create trigger piq_on_auth_user_created after insert on auth.users for each row execute function public.piq_handle_new_user();

-- Explicit privileges (this project does not grant them by default). RLS still limits rows.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.piq_profiles, public.piq_brand_rules, public.piq_assets, public.piq_scans, public.piq_scan_items, public.piq_notifications to authenticated;
grant select on public.piq_subscriptions to authenticated;
grant select, insert on public.piq_usage_events to authenticated;
grant insert on public.piq_contact_messages to anon, authenticated;
