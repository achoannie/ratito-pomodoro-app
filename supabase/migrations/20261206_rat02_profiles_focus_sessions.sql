-- RAT-02: profiles + focus sessions
-- Run once in Supabase, SQL Editor (or `supabase db push` if you use the CLI).

-- -- profiles ---------------------------------------------
-- One row per account. The name stays in auth user_metadata too (that's what the
-- app reads today); avatar_url is filled in by RAT-04.
create table if not exists public.profiles (
    id           uuid primary key references auth.users (id) on delete cascade,
    display_name text check (char_length(display_name) <= 20),
    avatar_url   text,
    created_at   timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles: read own"   on public.profiles for select using (auth.uid() = id);
create policy "profiles: update own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- make a profile automatically when someone signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
    insert into public.profiles (id, display_name)
    values (new.id, left(new.raw_user_meta_data ->> 'name', 20));
    return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
    after insert on auth.users
    for each row execute procedure public.handle_new_user();

-- accounts that already exist (your test login) get a profile too
insert into public.profiles (id, display_name)
select id, left(raw_user_meta_data ->> 'name', 20) from auth.users
on conflict (id) do nothing;

-- -- focus_sessions ---------------------------------------
-- Every finished or given-up session. Streak and hearts are calculated from
-- these rows by the app (src/progress/rules.ts), so nothing gets out of sync.
create table if not exists public.focus_sessions (
    id          uuid primary key,                     -- made on the phone, so a retry can't save it twice
    user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
    pet_id      text not null check (pet_id in ('michi', 'perrito')),
    name        text not null default 'study' check (char_length(name) between 1 and 40),
    mode        text not null check (mode in ('countdown', 'countup', 'pomodoro')),
    focused_sec integer not null check (focused_sec between 0 and 86400),
    outcome     text not null check (outcome in ('finished', 'gave_up')),
    ended_at    timestamptz not null,
    local_day   date not null,                        -- the day on the user's phone (for the streak)
    created_at  timestamptz not null default now()
);

create index if not exists focus_sessions_user_ended on public.focus_sessions (user_id, ended_at);

alter table public.focus_sessions enable row level security;

-- you can only see and add your own sessions; no edits or deletes (so nobody can fake a streak)
create policy "sessions: read own"   on public.focus_sessions for select using (auth.uid() = user_id);
create policy "sessions: insert own" on public.focus_sessions for insert with check (auth.uid() = user_id);
