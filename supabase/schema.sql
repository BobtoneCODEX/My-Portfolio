create extension if not exists "pgcrypto";

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.admin_users where user_id=auth.uid()); $$;

create table if not exists public.profiles (
 id uuid primary key default gen_random_uuid(), full_name text not null default '', title text not null default '', intro text not null default '',
 location text not null default '', email text not null default '', availability text not null default '', about text not null default '',
 github_url text not null default '', linkedin_url text not null default '', x_url text not null default '', cv_url text not null default '',
 avatar_url text not null default '', updated_at timestamptz not null default now()
);
create table if not exists public.projects (
 id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique, description text not null default '',
 overview text not null default '', problem text not null default '', features text[] not null default '{}', technologies text[] not null default '{}',
 category text not null default 'Development', thumbnail_url text not null default '', screenshots text[] not null default '{}',
 github_url text not null default '', demo_url text not null default '', challenges text not null default '', solutions text not null default '',
 featured boolean not null default false, published boolean not null default false, sort_order integer not null default 0,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.skills (
 id uuid primary key default gen_random_uuid(), name text not null, category text not null default 'Other',
 description text not null default '', icon_url text not null default '', sort_order integer not null default 0, created_at timestamptz not null default now()
);
create table if not exists public.contact_messages (
 id uuid primary key default gen_random_uuid(), name text not null, email text not null, message text not null,
 created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.skills enable row level security;
alter table public.contact_messages enable row level security;

drop policy if exists "Admins can read admin list" on public.admin_users;
create policy "Admins can read admin list" on public.admin_users for select to authenticated using(public.is_admin());
drop policy if exists "Public can read profiles" on public.profiles;
create policy "Public can read profiles" on public.profiles for select to anon,authenticated using(true);
drop policy if exists "Admins can manage profiles" on public.profiles;
create policy "Admins can manage profiles" on public.profiles for all to authenticated using(public.is_admin()) with check(public.is_admin());
drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects" on public.projects for select to anon,authenticated using(published=true or public.is_admin());
drop policy if exists "Admins can manage projects" on public.projects;
create policy "Admins can manage projects" on public.projects for all to authenticated using(public.is_admin()) with check(public.is_admin());
drop policy if exists "Public can read skills" on public.skills;
create policy "Public can read skills" on public.skills for select to anon,authenticated using(true);
drop policy if exists "Admins can manage skills" on public.skills;
create policy "Admins can manage skills" on public.skills for all to authenticated using(public.is_admin()) with check(public.is_admin());
drop policy if exists "Anyone can submit contact message" on public.contact_messages;
create policy "Anyone can submit contact message" on public.contact_messages for insert to anon,authenticated with check(length(name) between 1 and 120 and length(email) between 3 and 254 and length(message) between 1 and 5000);
drop policy if exists "Admins can read contact messages" on public.contact_messages;
create policy "Admins can read contact messages" on public.contact_messages for select to authenticated using(public.is_admin());

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('portfolio-media','portfolio-media',true,10485760,array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict(id) do nothing;
drop policy if exists "Public can view portfolio media" on storage.objects;
create policy "Public can view portfolio media" on storage.objects for select to anon,authenticated using(bucket_id='portfolio-media');
drop policy if exists "Admins can upload portfolio media" on storage.objects;
create policy "Admins can upload portfolio media" on storage.objects for insert to authenticated with check(bucket_id='portfolio-media' and public.is_admin());
drop policy if exists "Admins can update portfolio media" on storage.objects;
create policy "Admins can update portfolio media" on storage.objects for update to authenticated using(bucket_id='portfolio-media' and public.is_admin()) with check(bucket_id='portfolio-media' and public.is_admin());
drop policy if exists "Admins can delete portfolio media" on storage.objects;
create policy "Admins can delete portfolio media" on storage.objects for delete to authenticated using(bucket_id='portfolio-media' and public.is_admin());

-- Bootstrap: create an admin in Authentication, copy its UUID, then run:
-- insert into public.admin_users(user_id) values('YOUR_AUTH_USER_UUID');
-- Disable public sign-ups after creating your admin. Never expose the service-role key.
