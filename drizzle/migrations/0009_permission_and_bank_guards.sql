alter policy "insert role_permissions" on public.role_permissions with check ((select public.is_admin()));
alter policy "update role_permissions" on public.role_permissions using ((select public.is_admin())) with check ((select public.is_admin()));
alter policy "delete role_permissions" on public.role_permissions using ((select public.is_admin()));
create unique index bank_accounts_account_unique on public.bank_accounts(account_id);
create or replace function public.guard_bank_account() returns trigger language plpgsql set search_path = public as $$
begin
  if not exists(select 1 from public.chart_of_accounts where id=new.account_id and type='Asset' and active) then
    raise exception 'Bank and cash accounts must link to an active Asset account';
  end if;
  if tg_op='UPDATE' and new.account_id <> old.account_id then raise exception 'Linked ledger account cannot change; create a new bank account instead'; end if;
  return new;
end $$;
create trigger guard_bank_account before insert or update on public.bank_accounts for each row execute function public.guard_bank_account();
create or replace function public.attendance_monthly_summary() returns table(month text,present bigint,late bigint,half_day bigint,absent bigint,total bigint)
language sql stable set search_path=public as $$
select to_char(att_date,'YYYY-MM'),count(*) filter(where status='Present'),count(*) filter(where status='Late'),count(*) filter(where status='Half-day'),count(*) filter(where status='Absent'),count(*) from public.attendance group by 1 order by 1 desc
$$;
revoke execute on function public.attendance_monthly_summary() from public,anon;
grant execute on function public.attendance_monthly_summary() to authenticated,service_role;
