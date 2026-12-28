alter policy "read role_permissions" on public.role_permissions using ((select public.is_admin()));
alter policy "read notification_preferences" on public.notification_preferences using ((select public.has_perm('settings','view')));
alter policy "read financial_years" on public.financial_years using ((select public.has_any_perm(array['settings','accounting','reports'],'view')));
alter policy "read deduction_rules" on public.deduction_rules using ((select public.has_any_perm(array['settings','payroll'],'view')));
alter policy "read company_settings" on public.company_settings using ((select public.has_perm('dashboard','view')));
alter policy "read doc_sequences" on public.doc_sequences using ((select public.has_perm('settings','view')));
alter policy "read warehouses" on public.warehouses using ((select public.has_any_perm(array['settings','inventory','procurement','exports','processing','logistics'],'view')));
alter policy "read commodities" on public.commodities using ((select public.has_any_perm(array['commodities','inventory','procurement','exports','processing','crm'],'view')));
alter policy "erp documents read" on storage.objects using (bucket_id = 'documents' and (
    ((storage.foldername(name))[1] = 'shipments' and public.has_any_perm(array['exports','accounting','crm'], 'view'))
    or ((storage.foldername(name))[1] = 'employees' and public.has_perm('hr', 'view'))
    or ((storage.foldername(name))[1] = 'company' and public.has_perm('dashboard','view'))));
-- Serialize first-account setup so concurrent signups cannot both become Administrator.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  perform pg_advisory_xact_lock(918273645);
  insert into public.profiles (id, full_name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(coalesce(new.email,''), '@', 1)), coalesce(new.email, '')) on conflict (id) do nothing;
  if not exists (select 1 from public.user_roles) then
    insert into public.user_roles (user_id, role) values (new.id, 'admin');
  else insert into public.user_roles (user_id, role) values (new.id, 'staff') on conflict do nothing;
  end if;
  return new;
end $$;
