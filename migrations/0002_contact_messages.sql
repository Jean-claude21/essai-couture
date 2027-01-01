create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table contact_messages enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = current_schema()
      and tablename = 'contact_messages'
      and policyname = 'contact_messages_no_public_access'
  ) then
    create policy contact_messages_no_public_access on contact_messages
      for all to public
      using (false)
      with check (false);
  end if;
end
$$;
