create table if not exists reservations (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table reservations enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = current_schema()
      and tablename = 'reservations'
      and policyname = 'reservations_no_public_access'
  ) then
    create policy reservations_no_public_access on reservations
      for all to public
      using (false)
      with check (false);
  end if;
end
$$;
