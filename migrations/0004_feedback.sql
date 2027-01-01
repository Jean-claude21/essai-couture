-- What people say of the application, without who said it. Kept twelve months (store.ts).
create table if not exists feedback (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('problem', 'idea', 'liked')),
  words text not null check (char_length(words) between 3 and 2000),
  page text not null,
  created_at timestamptz not null default now()
);
create index if not exists feedback_created on feedback (created_at);

alter table feedback enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = current_schema()
      and tablename = 'feedback'
      and policyname = 'feedback_no_public_access'
  ) then
    create policy feedback_no_public_access on feedback
      for all to public
      using (false)
      with check (false);
  end if;
end
$$;
