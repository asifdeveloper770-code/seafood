-- Protect system account codes used by workflow functions.
create or replace function public.guard_system_account() returns trigger language plpgsql set search_path = public as $$
begin
  if tg_op = 'DELETE' then
    if old.is_system then raise exception 'System accounts are used by workflows and cannot be deleted'; end if;
    return old;
  end if;
  if old.is_system and (new.code <> old.code or new.type <> old.type or not new.active or not new.is_system) then
    raise exception 'System account codes and types are used by workflows and cannot be changed';
  end if;
  return new;
end $$;
create trigger guard_system_account before update or delete on public.chart_of_accounts for each row execute function public.guard_system_account();

-- Prevent order economics changing after invoicing, even before dispatch.
create or replace function public.guard_invoiced_order() returns trigger language plpgsql set search_path = public as $$
begin
  if coalesce(current_setting('app.rpc', true), '') = 'on' then return new; end if;
  if exists (select 1 from public.invoices where export_order_id = old.id and status <> 'Void')
    and (new.currency_code <> old.currency_code or new.exchange_rate <> old.exchange_rate or new.customer_id <> old.customer_id) then
    raise exception 'Currency, rate and customer cannot change after the order has been invoiced';
  end if;
  return new;
end $$;
create trigger guard_invoiced_order before update on public.export_orders for each row execute function public.guard_invoiced_order();
create or replace function public.guard_invoiced_items() returns trigger language plpgsql set search_path = public as $$
declare oid uuid;
begin
  oid := case when tg_op = 'DELETE' then old.export_order_id else new.export_order_id end;
  if exists (select 1 from public.invoices where export_order_id = oid and status <> 'Void') then
    raise exception 'Order lines cannot change after the order has been invoiced';
  end if;
  return coalesce(new, old);
end $$;
create trigger guard_invoiced_items before insert or update or delete on public.export_order_items for each row execute function public.guard_invoiced_items();

-- Index all remaining foreign keys automatically without changing access rules.
do $$
declare r record;
begin
  for r in
    select con.conrelid::regclass as tbl, att.attname as col
    from pg_constraint con
    join pg_class cl on cl.oid = con.conrelid
    join pg_namespace ns on ns.oid = cl.relnamespace
    join pg_attribute att on att.attrelid = con.conrelid and att.attnum = con.conkey[1]
    where con.contype = 'f' and ns.nspname = 'public'
      and not exists (select 1 from pg_index ix where ix.indrelid = con.conrelid and ix.indkey[0] = con.conkey[1])
  loop execute format('create index on %s (%I)', r.tbl, r.col); end loop;
end $$;
