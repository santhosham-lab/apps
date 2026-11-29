-- Bhasha initial Supabase schema.
-- Apply only after creating the project's Supabase instance and reviewing this schema.
-- Learner-specific tables are protected by Row Level Security.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  teaching_language text not null default 'en',
  daily_goal_minutes integer not null default 5 check (daily_goal_minutes between 1 and 120),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  teaching_language text not null default 'en',
  target_language text not null,
  title text not null,
  description text,
  level text not null default 'beginner' check (level in ('beginner','elementary','intermediate','advanced')),
  status text not null default 'draft' check (status in ('draft','review','published','archived')),
  created_at timestamptz not null default now(),
  unique (teaching_language, target_language, level, title)
);

create table if not exists public.units (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (course_id, sort_order)
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid not null references public.units(id) on delete cascade,
  title text not null,
  description text,
  estimated_minutes integer not null default 5 check (estimated_minutes between 1 and 60),
  sort_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft','review','published','archived')),
  created_at timestamptz not null default now(),
  unique (unit_id, sort_order)
);

create table if not exists public.exercises (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  exercise_type text not null check (exercise_type in ('multiple_choice','matching','word_order','translation','listening','fill_blank','reading')),
  prompt text not null,
  target_text text,
  transliteration text,
  english_meaning text,
  audio_url text,
  choices jsonb not null default '[]'::jsonb,
  answer jsonb not null,
  explanation text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (lesson_id, sort_order)
);

create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed_at timestamptz,
  score integer not null default 0 check (score between 0 and 100),
  xp_earned integer not null default 0 check (xp_earned >= 0),
  attempts integer not null default 0 check (attempts >= 0),
  updated_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

create table if not exists public.daily_activity (
  user_id uuid not null references auth.users(id) on delete cascade,
  activity_date date not null,
  minutes_practised integer not null default 0 check (minutes_practised >= 0),
  xp_earned integer not null default 0 check (xp_earned >= 0),
  lessons_completed integer not null default 0 check (lessons_completed >= 0),
  primary key (user_id, activity_date)
);

create index if not exists units_course_order_idx on public.units(course_id, sort_order);
create index if not exists lessons_unit_order_idx on public.lessons(unit_id, sort_order);
create index if not exists exercises_lesson_order_idx on public.exercises(lesson_id, sort_order);
create index if not exists lesson_progress_user_idx on public.lesson_progress(user_id, updated_at desc);

alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.units enable row level security;
alter table public.lessons enable row level security;
alter table public.exercises enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.daily_activity enable row level security;

-- A learner can read and update only their own profile.
create policy "profiles_select_own" on public.profiles for select to authenticated using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Published learning content is readable by everyone, including signed-out visitors.
create policy "courses_read_published" on public.courses for select using (status = 'published');
create policy "units_read_published_course" on public.units for select using (
  exists (select 1 from public.courses c where c.id = course_id and c.status = 'published')
);
create policy "lessons_read_published_course" on public.lessons for select using (
  status = 'published' and exists (
    select 1 from public.units u join public.courses c on c.id = u.course_id
    where u.id = unit_id and c.status = 'published'
  )
);
create policy "exercises_read_published_lesson" on public.exercises for select using (
  exists (
    select 1 from public.lessons l join public.units u on u.id = l.unit_id
    join public.courses c on c.id = u.course_id
    where l.id = lesson_id and l.status = 'published' and c.status = 'published'
  )
);

-- Learners can read and write only their own progress.
create policy "lesson_progress_select_own" on public.lesson_progress for select to authenticated using (auth.uid() = user_id);
create policy "lesson_progress_insert_own" on public.lesson_progress for insert to authenticated with check (auth.uid() = user_id);
create policy "lesson_progress_update_own" on public.lesson_progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "daily_activity_select_own" on public.daily_activity for select to authenticated using (auth.uid() = user_id);
create policy "daily_activity_insert_own" on public.daily_activity for insert to authenticated with check (auth.uid() = user_id);
create policy "daily_activity_update_own" on public.daily_activity for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Course authoring is intentionally not exposed to ordinary client users.
-- Add a reviewed admin/editor role and server-side content workflow before enabling writes.


-- Create a learner profile automatically when Supabase Auth creates an account.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, new.raw_user_meta_data ->> 'display_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
