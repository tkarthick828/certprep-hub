-- Optional Supabase migration to enable shared Community Certificate Requests & Upvoting
-- Until this script is executed in the Supabase SQL Editor, CertPrep Hub automatically
-- stores submitted requests in `site_feedback` (category = 'Cert Request') + localStorage.

create table if not exists public.cert_requests (
  id uuid primary key default gen_random_uuid(),
  exam_name text not null check (char_length(trim(exam_name)) between 2 and 120),
  normalized_name text not null unique,
  provider text not null default 'Other',
  notes text,
  contact_email text,
  user_id uuid references auth.users (id) on delete set null,
  upvotes integer not null default 1 check (upvotes >= 1),
  status text not null default 'requested' check (status in ('requested', 'planned', 'in_progress', 'live')),
  created_at timestamptz not null default now()
);

create index if not exists idx_cert_requests_upvotes
  on public.cert_requests (upvotes desc, created_at desc);

alter table public.cert_requests enable row level security;

drop policy if exists "Public read cert requests" on public.cert_requests;
create policy "Public read cert requests"
  on public.cert_requests
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Anyone can request a certificate" on public.cert_requests;
create policy "Anyone can request a certificate"
  on public.cert_requests
  for insert
  to anon, authenticated
  with check (char_length(trim(exam_name)) >= 2);

-- Atomic upvote increment RPC so both guests and signed-in learners can upvote safely
create or replace function public.increment_cert_request_upvote(target_id uuid)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  new_count integer;
begin
  update public.cert_requests
  set upvotes = upvotes + 1
  where id = target_id
  returning upvotes into new_count;

  return coalesce(new_count, 0);
end;
$$;

grant execute on function public.increment_cert_request_upvote(uuid) to anon, authenticated;
