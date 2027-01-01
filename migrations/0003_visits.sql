-- Totals only: how many visits began in each hour. Nothing about who.
create table if not exists visit_hours (
  hour timestamptz primary key,
  visits integer not null default 0 check (visits >= 0)
);

alter table visit_hours enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = current_schema()
      and tablename = 'visit_hours'
      and policyname = 'visit_hours_no_public_access'
  ) then
    create policy visit_hours_no_public_access on visit_hours
      for all to public
      using (false)
      with check (false);
  end if;
end
$$;
