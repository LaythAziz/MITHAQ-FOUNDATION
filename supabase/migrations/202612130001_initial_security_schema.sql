-- MITHAQ FOUNDATION: private member records and document metadata.
-- Apply only after reviewing the policies with the institution's security owner.

create extension if not exists pgcrypto;

create table if not exists public.member_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  member_number text unique not null,
  full_name text,
  phone text,
  date_of_birth date,
  governorate text,
  district text,
  address text,
  membership_department text,
  membership_title text,
  membership_status text not null default 'profile_incomplete'
    check (membership_status in ('profile_incomplete','pending_review','approved','rejected','suspended')),
  review_note text,
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.staff_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('reviewer','admin','super_admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.member_documents (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.member_profiles(id) on delete cascade,
  document_type text not null check (document_type in ('profile_photo','national_id_front','national_id_back','voter_card')),
  storage_path text not null unique,
  review_status text not null default 'pending'
    check (review_status in ('pending','approved','rejected')),
  review_note text,
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.security_audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id),
  action text not null,
  target_member_id uuid references public.member_profiles(id),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists member_profiles_member_number_idx on public.member_profiles(member_number);
create index if not exists member_documents_member_id_idx on public.member_documents(member_id);
create index if not exists security_audit_log_created_at_idx on public.security_audit_log(created_at desc);

create or replace function public.is_mithaq_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.staff_roles
    where user_id = (select auth.uid())
  );
$$;

create or replace function public.is_mithaq_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.staff_roles
    where user_id = (select auth.uid())
      and role in ('admin','super_admin')
  );
$$;

alter table public.member_profiles enable row level security;
alter table public.staff_roles enable row level security;
alter table public.member_documents enable row level security;
alter table public.security_audit_log enable row level security;

-- Members can read only their own profile. Changes to protected fields are
-- intentionally routed through trusted server functions, not direct client UPDATE.
create policy "member reads own profile"
on public.member_profiles for select to authenticated
using (id = (select auth.uid()) or public.is_mithaq_staff());

create policy "staff reads roles"
on public.staff_roles for select to authenticated
using (user_id = (select auth.uid()) or public.is_mithaq_admin());

create policy "member reads own document metadata"
on public.member_documents for select to authenticated
using (member_id = (select auth.uid()) or public.is_mithaq_staff());

create policy "member uploads own document metadata"
on public.member_documents for insert to authenticated
with check (member_id = (select auth.uid()));

create policy "staff reviews documents"
on public.member_documents for update to authenticated
using (public.is_mithaq_staff())
with check (public.is_mithaq_staff());

create policy "admin reads audit log"
on public.security_audit_log for select to authenticated
using (public.is_mithaq_admin());

-- Private bucket: no public read access. Files should use opaque UUID-based paths.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('member-private-documents', 'member-private-documents', false, 10485760,
        array['image/jpeg','image/png','application/pdf'])
on conflict (id) do update set public = false, file_size_limit = 10485760,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "member uploads into own folder"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'member-private-documents'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "member or staff reads private documents"
on storage.objects for select to authenticated
using (
  bucket_id = 'member-private-documents'
  and (
    (storage.foldername(name))[1] = (select auth.uid())::text
    or public.is_mithaq_staff()
  )
);

-- No public signup, no public document access, and no client-side role assignment.
-- Provision member auth users and staff_roles via a trusted service-role function only.
