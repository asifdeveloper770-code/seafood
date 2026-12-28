-- Grants, row-level security and guard triggers
do $$
declare
  r record;
  vm text;
  em text;
begin
  for r in
    select * from (values
      ('company_settings',        null::text[], array['settings']),
      ('financial_years',         null, array['settings','accounting']),
      ('currencies',              null, array['settings']),
      ('exchange_rates',          null, array['settings','accounting']),
      ('countries',               null, array['settings']),
      ('units',                   null, array['settings']),
      ('departments',             null, array['settings','hr']),
      ('payment_methods',         null, array['settings']),
      ('deduction_rules',         null, array['settings','payroll']),
      ('doc_sequences',           null, array['settings']),
      ('document_requirements',   null, array['settings','exports']),
      ('notification_preferences',null, array['settings']),
      ('role_permissions',        null, array['settings']),
      ('warehouses',              null, array['settings','inventory']),
      ('commodity_grades',        null, array['commodities','settings']),
      ('commodities',             null, array['commodities']),
      ('chart_of_accounts',       array['accounting','reports','payroll'], array['accounting']),
      ('bank_accounts',           array['accounting','payroll','exports','logistics'], array['accounting']),
      ('journal_entries',         array['accounting'], null),
      ('journal_entry_lines',     array['accounting'], null),
      ('suppliers',               array['procurement','accounting','inventory'], array['procurement']),
      ('purchase_orders',         array['procurement','accounting','inventory'], null),
      ('purchase_order_items',    array['procurement','accounting','inventory'], null),
      ('goods_receipts',          array['procurement','accounting','inventory','logistics'], null),
      ('goods_receipt_items',     array['procurement','accounting','inventory'], null),
      ('inventory_batches',       array['inventory','procurement','exports','processing','accounting','commodities'], null),
      ('inventory_movements',     array['inventory','procurement','exports','processing','accounting'], null),
      ('stock_allocations',       array['inventory','exports','processing','accounting'], null),
      ('customers',               array['crm','exports','accounting'], array['crm']),
      ('customer_communications', array['crm','exports'], array['crm']),
      ('inquiries',               array['crm','exports'], array['crm']),
      ('export_orders',           array['exports','crm','accounting','inventory','logistics','processing'], null),
      ('export_order_items',      array['exports','crm','accounting','inventory','processing'], null),
      ('shipments',               array['exports','crm','accounting','inventory','logistics'], null),
      ('shipment_events',         array['exports','crm','accounting','inventory'], null),
      ('shipment_documents',      array['exports','crm','accounting'], array['exports']),
      ('shipment_expenses',       array['exports','accounting'], null),
      ('processing_batches',      array['processing','inventory','exports'], null),
      ('qc_checklist_items',      array['processing','inventory','exports'], array['processing']),
      ('quality_inspections',     array['processing','inventory','exports','procurement'], null),
      ('invoices',                null, null),
      ('invoice_items',           null, null),
      ('supplier_payments',       array['accounting','procurement'], null),
      ('customer_payments',       array['accounting','crm','exports'], null),
      ('expenses',                array['accounting'], null),
      ('employees',               array['hr','payroll'], array['hr']),
      ('employee_documents',      array['hr'], array['hr']),
      ('attendance',              array['hr','payroll'], array['hr']),
      ('leaves',                  array['hr','payroll'], array['hr']),
      ('employee_loans',          array['hr','payroll'], null),
      ('payroll_runs',            array['payroll','hr'], null),
      ('payroll',                 array['payroll','hr'], null),
      ('transport_vendors',       array['logistics','exports','procurement','inventory'], array['logistics']),
      ('vehicles',                array['logistics','exports','procurement','inventory'], array['logistics']),
      ('drivers',                 array['logistics','exports','procurement','inventory'], array['logistics']),
      ('transport_trips',         array['logistics','exports','procurement','inventory'], null),
      ('notifications',           null, null),
      ('audit_logs',              array['audit'], null)
    ) as t(tbl, view_mods, edit_mods)
  loop
    execute format('grant select on public.%I to authenticated', r.tbl);
    execute format('grant all on public.%I to service_role', r.tbl);
    execute format('alter table public.%I enable row level security', r.tbl);
    if r.tbl in ('invoices','invoice_items','notifications') then
      continue; -- custom policies below
    end if;
    if r.view_mods is null then
      execute format('create policy "read %s" on public.%I for select to authenticated using (true)', r.tbl, r.tbl);
    else
      vm := quote_literal(r.view_mods::text) || '::text[]';
      execute format('create policy "read %s" on public.%I for select to authenticated using ((select public.has_any_perm(%s, ''view'')))', r.tbl, r.tbl, vm);
    end if;
    if r.edit_mods is not null then
      em := quote_literal(r.edit_mods::text) || '::text[]';
      execute format('grant insert, update, delete on public.%I to authenticated', r.tbl);
      execute format('create policy "insert %s" on public.%I for insert to authenticated with check ((select public.has_any_perm(%s, ''edit'')))', r.tbl, r.tbl, em);
      execute format('create policy "update %s" on public.%I for update to authenticated using ((select public.has_any_perm(%s, ''edit''))) with check ((select public.has_any_perm(%s, ''edit'')))', r.tbl, r.tbl, em, em);
      execute format('create policy "delete %s" on public.%I for delete to authenticated using ((select public.has_any_perm(%s, ''edit'')))', r.tbl, r.tbl, em);
    end if;
  end loop;
end $$;

-- profiles / roles
grant select, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "read profiles" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));
create policy "update profiles" on public.profiles for update to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()))
  with check (id = (select auth.uid()) or (select public.is_admin()));

grant select, insert, delete on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "read user_roles" on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));
create policy "insert user_roles" on public.user_roles for insert to authenticated
  with check ((select public.is_admin()));
create policy "delete user_roles" on public.user_roles for delete to authenticated
  using ((select public.is_admin()) and not (user_id = (select auth.uid()) and role = 'admin'));

-- invoices: finance sees all; export/sales see sales invoices; procurement sees supplier bills
create policy "read invoices" on public.invoices for select to authenticated using (
  (select public.has_perm('accounting','view'))
  or (type = 'Sales' and (select public.has_any_perm(array['exports','crm'],'view')))
  or (type = 'Purchase' and (select public.has_perm('procurement','view'))));
create policy "read invoice_items" on public.invoice_items for select to authenticated using (
  invoice_id in (select id from public.invoices));

-- notifications: visible to roles that can see the module they relate to
create policy "read notifications" on public.notifications for select to authenticated
  using (public.has_perm(module, 'view'));
grant select, insert, delete on public.notification_reads to authenticated;
grant all on public.notification_reads to service_role;
alter table public.notification_reads enable row level security;
create policy "own reads select" on public.notification_reads for select to authenticated using (user_id = (select auth.uid()));
create policy "own reads insert" on public.notification_reads for insert to authenticated with check (user_id = (select auth.uid()));
create policy "own reads delete" on public.notification_reads for delete to authenticated using (user_id = (select auth.uid()));

-- purchase orders: editable directly only while Draft; approval and receiving go through functions
grant insert, update, delete on public.purchase_orders, public.purchase_order_items to authenticated;
create policy "insert purchase_orders" on public.purchase_orders for insert to authenticated
  with check ((select public.has_perm('procurement','edit')) and status = 'Draft');
create policy "update purchase_orders" on public.purchase_orders for update to authenticated
  using ((select public.has_perm('procurement','edit')) and status = 'Draft')
  with check ((select public.has_perm('procurement','edit')) and status = 'Draft');
create policy "delete purchase_orders" on public.purchase_orders for delete to authenticated
  using ((select public.has_perm('procurement','edit')) and status = 'Draft');
create policy "insert purchase_order_items" on public.purchase_order_items for insert to authenticated
  with check ((select public.has_perm('procurement','edit')) and received_kg = 0
    and exists (select 1 from public.purchase_orders p where p.id = purchase_order_id and p.status = 'Draft'));
create policy "update purchase_order_items" on public.purchase_order_items for update to authenticated
  using ((select public.has_perm('procurement','edit'))
    and exists (select 1 from public.purchase_orders p where p.id = purchase_order_id and p.status = 'Draft'))
  with check ((select public.has_perm('procurement','edit')) and received_kg = 0);
create policy "delete purchase_order_items" on public.purchase_order_items for delete to authenticated
  using ((select public.has_perm('procurement','edit'))
    and exists (select 1 from public.purchase_orders p where p.id = purchase_order_id and p.status = 'Draft'));

-- export orders: header editable until dispatch, items while Draft / Order Confirmed, delete only Draft
grant insert, update, delete on public.export_orders, public.export_order_items to authenticated;
grant update on public.shipments to authenticated;
create policy "insert export_orders" on public.export_orders for insert to authenticated
  with check ((select public.has_perm('exports','edit')) and status = 'Draft');
create policy "update export_orders" on public.export_orders for update to authenticated
  using ((select public.has_perm('exports','edit')) and dispatched_at is null and status <> 'Cancelled')
  with check ((select public.has_perm('exports','edit')));
create policy "delete export_orders" on public.export_orders for delete to authenticated
  using ((select public.has_perm('exports','edit')) and status = 'Draft');
create policy "insert export_order_items" on public.export_order_items for insert to authenticated
  with check ((select public.has_perm('exports','edit'))
    and exists (select 1 from public.export_orders o where o.id = export_order_id and o.status in ('Draft','Order Confirmed')));
create policy "update export_order_items" on public.export_order_items for update to authenticated
  using ((select public.has_perm('exports','edit'))
    and exists (select 1 from public.export_orders o where o.id = export_order_id and o.status in ('Draft','Order Confirmed'))
    and not exists (select 1 from public.stock_allocations a where a.export_order_item_id = export_order_items.id and a.status = 'Reserved'))
  with check ((select public.has_perm('exports','edit')));
create policy "delete export_order_items" on public.export_order_items for delete to authenticated
  using ((select public.has_perm('exports','edit'))
    and exists (select 1 from public.export_orders o where o.id = export_order_id and o.status in ('Draft','Order Confirmed'))
    and not exists (select 1 from public.stock_allocations a where a.export_order_item_id = export_order_items.id));
create policy "update shipments" on public.shipments for update to authenticated
  using ((select public.has_perm('exports','edit'))) with check ((select public.has_perm('exports','edit')));

-- transport trips: editable until the cost has been paid and posted
grant insert, update, delete on public.transport_trips to authenticated;
create policy "insert transport_trips" on public.transport_trips for insert to authenticated
  with check ((select public.has_perm('logistics','edit')) and not paid and journal_entry_id is null);
create policy "update transport_trips" on public.transport_trips for update to authenticated
  using ((select public.has_perm('logistics','edit')) and not paid)
  with check ((select public.has_perm('logistics','edit')) and not paid and journal_entry_id is null);
create policy "delete transport_trips" on public.transport_trips for delete to authenticated
  using ((select public.has_perm('logistics','edit')) and not paid);

-- helper functions are for signed-in users only
revoke execute on function public.has_perm(text, text) from public, anon;
revoke execute on function public.has_any_perm(text[], text) from public, anon;
revoke execute on function public.is_admin() from public, anon;
revoke execute on function public.require_perm(text[], text) from public, anon;
grant execute on function public.has_perm(text, text) to authenticated, service_role;
grant execute on function public.has_any_perm(text[], text) to authenticated, service_role;
grant execute on function public.is_admin() to authenticated, service_role;
grant execute on function public.require_perm(text[], text) to authenticated, service_role;

-- ===== status guard: workflow statuses only change through the workflow functions =====
create or replace function public.guard_status() returns trigger language plpgsql set search_path = public as $$
begin
  if coalesce(current_setting('app.rpc', true), '') = 'on' then return new; end if;
  if tg_op = 'INSERT' then
    if new.status <> 'Draft' then raise exception 'New records must start as Draft'; end if;
  elsif new.status is distinct from old.status then
    raise exception 'Status can only be changed through the workflow actions';
  end if;
  return new;
end $$;
create trigger guard_status before insert or update on public.purchase_orders for each row execute function public.guard_status();
create trigger guard_status before insert or update on public.export_orders for each row execute function public.guard_status();
create trigger guard_status before insert or update on public.payroll_runs for each row execute function public.guard_status();

-- ===== posted journals are immutable =====
create or replace function public.guard_journal() returns trigger language plpgsql set search_path = public as $$
begin
  if tg_op = 'DELETE' then
    raise exception 'Posted financial transactions cannot be deleted. Use a reversal entry.';
  end if;
  if tg_table_name = 'journal_entries' then
    if (to_jsonb(new) - 'status') is distinct from (to_jsonb(old) - 'status')
       or not (old.status = 'Posted' and new.status = 'Reversed') then
      raise exception 'Posted financial transactions cannot be modified. Use a reversal entry.';
    end if;
  else
    if (to_jsonb(new) - 'reconciled') is distinct from (to_jsonb(old) - 'reconciled') then
      raise exception 'Posted journal lines cannot be modified. Use a reversal entry.';
    end if;
  end if;
  return new;
end $$;
create trigger guard_journal before update or delete on public.journal_entries for each row execute function public.guard_journal();
create trigger guard_journal before update or delete on public.journal_entry_lines for each row execute function public.guard_journal();

-- ===== audit trail =====
create or replace function public.audit_row() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.audit_logs (table_name, record_id, action, changed_by, old_data, new_data)
  values (tg_table_name,
          coalesce(to_jsonb(case when tg_op = 'DELETE' then old else new end)->>'id', ''),
          tg_op, auth.uid(),
          case when tg_op in ('UPDATE','DELETE') then to_jsonb(old) end,
          case when tg_op in ('INSERT','UPDATE') then to_jsonb(new) end);
  return coalesce(new, old);
end $$;
revoke execute on function public.audit_row() from public, anon, authenticated;
do $$
declare t text;
begin
  foreach t in array array['commodities','suppliers','customers','purchase_orders','goods_receipts','export_orders',
    'employees','journal_entries','invoices','supplier_payments','customer_payments','expenses','payroll_runs',
    'bank_accounts','user_roles','role_permissions','chart_of_accounts','processing_batches','company_settings',
    'exchange_rates','deduction_rules','employee_loans','shipment_expenses']
  loop
    execute format('create trigger audit_row after insert or update or delete on public.%I for each row execute function public.audit_row()', t);
  end loop;
end $$;

-- ===== new accounts: profile + role (first account becomes Administrator) =====
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(coalesce(new.email,''), '@', 1)), coalesce(new.email, ''))
  on conflict (id) do nothing;
  if not exists (select 1 from public.user_roles) then
    insert into public.user_roles (user_id, role) values (new.id, 'admin');
  else
    insert into public.user_roles (user_id, role) values (new.id, 'staff') on conflict do nothing;
  end if;
  return new;
end $$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ===== every export order gets its shipment record and first timeline entry =====
create or replace function public.init_export_order() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.shipments (export_order_id, export_port) values (new.id, 'Karachi') on conflict do nothing;
  insert into public.shipment_events (export_order_id, status, note, event_time, created_by)
  values (new.id, 'Draft', 'Export order created', new.order_date::timestamptz + interval '9 hours', auth.uid());
  return new;
end $$;
revoke execute on function public.init_export_order() from public, anon, authenticated;
create trigger init_export_order after insert on public.export_orders for each row execute function public.init_export_order();
