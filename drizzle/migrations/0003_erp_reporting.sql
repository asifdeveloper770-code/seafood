-- Automatic document numbers for records created directly from forms
alter table public.purchase_orders alter column po_number set default '';
alter table public.export_orders alter column order_number set default '';
alter table public.transport_trips alter column trip_number set default '';
alter table public.suppliers alter column code set default '';
alter table public.customers alter column code set default '';
alter table public.employees alter column employee_code set default '';

create or replace function public.assign_doc_number() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(to_jsonb(new)->>tg_argv[0], '') = '' then
    new := jsonb_populate_record(new, jsonb_build_object(tg_argv[0], public.next_doc_number(tg_argv[1])));
  end if;
  return new;
end $$;
revoke execute on function public.assign_doc_number() from public, anon, authenticated;
create trigger assign_number before insert on public.purchase_orders for each row execute function public.assign_doc_number('po_number', 'po');
create trigger assign_number before insert on public.export_orders for each row execute function public.assign_doc_number('order_number', 'export_order');
create trigger assign_number before insert on public.transport_trips for each row execute function public.assign_doc_number('trip_number', 'trip');
create trigger assign_number before insert on public.suppliers for each row execute function public.assign_doc_number('code', 'supplier');
create trigger assign_number before insert on public.customers for each row execute function public.assign_doc_number('code', 'customer');
create trigger assign_number before insert on public.employees for each row execute function public.assign_doc_number('employee_code', 'employee');

create or replace function public.init_export_order() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.shipments (export_order_id, export_port, shipment_ref) values (new.id, 'Karachi', public.next_doc_number('shipment')) on conflict do nothing;
  insert into public.shipment_events (export_order_id, status, note, event_time, created_by)
  values (new.id, 'Draft', 'Export order created', new.order_date::timestamptz + interval '9 hours', auth.uid());
  return new;
end $$;

-- ===== reporting views (they respect each user's access rules) =====
create view public.v_commodity_stock with (security_invoker = true) as
select c.id as commodity_id,
  coalesce(sum(b.quantity_kg), 0) as on_hand_kg,
  coalesce(sum(b.reserved_kg), 0) as reserved_kg,
  coalesce(sum(b.quantity_kg - b.reserved_kg), 0) as available_kg,
  coalesce(round(sum(b.quantity_kg * b.unit_cost), 2), 0) as stock_value
from public.commodities c left join public.inventory_batches b on b.commodity_id = c.id
group by c.id;

create view public.v_supplier_balances with (security_invoker = true) as
select s.id as supplier_id,
  coalesce(i.purchases, 0) as total_purchases, coalesce(i.paid, 0) as total_paid,
  coalesce(i.purchases, 0) - coalesce(i.paid, 0) as outstanding,
  coalesce(g.receipts, 0) as receipts, coalesce(g.accepted_kg, 0) as accepted_kg, coalesce(g.rejected_kg, 0) as rejected_kg,
  g.last_receipt
from public.suppliers s
left join lateral (select sum(total) purchases, sum(paid) paid from public.invoices where supplier_id = s.id and type = 'Purchase' and status <> 'Void') i on true
left join lateral (select count(distinct gr.id) receipts, sum(gi.accepted_kg) accepted_kg, sum(gi.rejected_kg) rejected_kg, max(gr.receipt_date) last_receipt
  from public.goods_receipts gr join public.goods_receipt_items gi on gi.goods_receipt_id = gr.id where gr.supplier_id = s.id) g on true;

create view public.v_export_profitability with (security_invoker = true) as
select x.*,
  x.procurement_cost + x.processing_cost + x.packaging_cost + x.transportation_cost + x.freight_cost + x.customs_cost + x.documentation_cost + x.other_cost as total_cost,
  x.revenue_pkr - (x.procurement_cost + x.processing_cost + x.packaging_cost + x.transportation_cost + x.freight_cost + x.customs_cost + x.documentation_cost + x.other_cost) as gross_profit,
  case when x.revenue_pkr > 0 then round((x.revenue_pkr - (x.procurement_cost + x.processing_cost + x.packaging_cost + x.transportation_cost + x.freight_cost + x.customs_cost + x.documentation_cost + x.other_cost)) / x.revenue_pkr * 100, 2) else 0 end as margin_pct
from (
  select o.id as export_order_id, o.order_number, o.customer_id, o.destination_country_id, o.order_date, o.status, o.currency_code, o.exchange_rate, o.dispatched_at,
    coalesce(it.total_fc, 0) as total_fc, coalesce(it.total_kg, 0) as total_kg,
    round(coalesce(it.total_fc, 0) * o.exchange_rate, 2) as revenue_pkr,
    round(coalesce(al.procurement_cost, 0), 2) as procurement_cost,
    round(coalesce(al.processing_cost, 0), 2) as processing_cost,
    coalesce(ex.packaging, 0) as packaging_cost,
    coalesce(ex.transportation, 0) + coalesce(tr.cost, 0) as transportation_cost,
    coalesce(ex.freight, 0) as freight_cost,
    coalesce(ex.customs, 0) as customs_cost,
    coalesce(ex.documentation, 0) as documentation_cost,
    coalesce(ex.other, 0) as other_cost
  from public.export_orders o
  left join lateral (select sum(amount) total_fc, sum(quantity_kg) total_kg from public.export_order_items where export_order_id = o.id) it on true
  left join lateral (
    select sum(sa.quantity_kg * (b.unit_cost - b.processing_unit_cost)) procurement_cost, sum(sa.quantity_kg * b.processing_unit_cost) processing_cost
    from public.stock_allocations sa join public.export_order_items i on i.id = sa.export_order_item_id
    join public.inventory_batches b on b.id = sa.batch_id
    where i.export_order_id = o.id and sa.status in ('Reserved','Dispatched')) al on true
  left join lateral (
    select sum(amount) filter (where category = 'Packaging') packaging, sum(amount) filter (where category = 'Transportation') transportation,
      sum(amount) filter (where category = 'Freight') freight, sum(amount) filter (where category = 'Customs & Clearance') customs,
      sum(amount) filter (where category = 'Documentation') documentation, sum(amount) filter (where category = 'Other') other
    from public.shipment_expenses where export_order_id = o.id) ex on true
  left join lateral (select sum(cost) cost from public.transport_trips where export_order_id = o.id and status <> 'Cancelled') tr on true
) x;

create view public.v_customer_summary with (security_invoker = true) as
select c.id as customer_id,
  coalesce(o.total_orders, 0) as total_orders, coalesce(o.total_kg, 0) as total_kg, coalesce(o.revenue_pkr, 0) as revenue_pkr,
  coalesce(o.profit_pkr, 0) as profit_pkr, o.last_order_date,
  coalesce(i.outstanding_fc, 0) as outstanding_fc, coalesce(i.outstanding_pkr, 0) as outstanding_pkr, coalesce(i.open_invoices, 0) as open_invoices
from public.customers c
left join lateral (select count(*) total_orders, sum(total_kg) total_kg, sum(revenue_pkr) revenue_pkr, sum(gross_profit) profit_pkr, max(order_date) last_order_date
  from public.v_export_profitability p where p.customer_id = c.id and p.status not in ('Draft','Cancelled')) o on true
left join lateral (select sum(total - paid) outstanding_fc, sum(round((total - paid) * exchange_rate, 2)) outstanding_pkr, count(*) open_invoices
  from public.invoices where customer_id = c.id and type = 'Sales' and status in ('Unpaid','Partially Paid')) i on true;

grant select on public.v_commodity_stock, public.v_supplier_balances, public.v_export_profitability, public.v_customer_summary to authenticated, service_role;

-- ===== financial reporting =====
create or replace function public.account_balances(p_from date, p_to date)
returns table (account_id uuid, code text, name text, type text, opening numeric, debit numeric, credit numeric)
language sql stable set search_path = public as $$
  select a.id, a.code, a.name, a.type,
    coalesce(sum(l.debit - l.credit) filter (where e.entry_date < p_from), 0),
    coalesce(sum(l.debit) filter (where e.entry_date between p_from and p_to), 0),
    coalesce(sum(l.credit) filter (where e.entry_date between p_from and p_to), 0)
  from public.chart_of_accounts a
  left join public.journal_entry_lines l on l.account_id = a.id
  left join public.journal_entries e on e.id = l.journal_entry_id and e.entry_date <= p_to
  where l.id is null or e.id is not null
  group by a.id, a.code, a.name, a.type
  order by a.code
$$;

create or replace function public.cash_flow(p_from date, p_to date)
returns table (category text, inflow numeric, outflow numeric)
language sql stable set search_path = public as $$
  select e.reference_type, coalesce(sum(l.debit), 0), coalesce(sum(l.credit), 0)
  from public.journal_entry_lines l
  join public.journal_entries e on e.id = l.journal_entry_id
  where l.account_id in (select account_id from public.bank_accounts)
    and e.entry_date between p_from and p_to and e.reference_type <> 'Bank Transfer'
  group by e.reference_type order by 1
$$;

create or replace function public.batch_trace(p_batch uuid) returns jsonb
language sql stable set search_path = public as $$
  with recursive up as (
    select b.*, 0 as depth from public.inventory_batches b where b.id = p_batch
    union all
    select b.*, up.depth + 1 from public.inventory_batches b join up on b.id = up.source_batch_id
  ), down as (
    select b.*, 0 as depth from public.inventory_batches b where b.id = p_batch
    union all
    select b.*, down.depth + 1 from public.inventory_batches b join down on b.source_batch_id = down.id
  ), fam as (select id from up union select id from down)
  select jsonb_build_object(
    'origin', (select coalesce(jsonb_agg(jsonb_build_object('batch_number', u.batch_number, 'condition', u.condition, 'received_date', u.received_date,
        'initial_kg', u.initial_kg, 'warehouse', w.name, 'supplier', s.name, 'grn', g.grn_number, 'po', po.po_number,
        'processing', pb.batch_number, 'yield_pct', pb.yield_pct) order by u.depth desc), '[]'::jsonb)
      from up u left join public.warehouses w on w.id = u.warehouse_id left join public.suppliers s on s.id = u.supplier_id
      left join public.goods_receipts g on g.id = u.goods_receipt_id left join public.purchase_orders po on po.id = g.purchase_order_id
      left join public.processing_batches pb on pb.id = u.processing_batch_id),
    'derived', (select coalesce(jsonb_agg(jsonb_build_object('batch_number', d.batch_number, 'condition', d.condition, 'quantity_kg', d.quantity_kg,
        'initial_kg', d.initial_kg, 'warehouse', w.name) order by d.depth), '[]'::jsonb)
      from down d left join public.warehouses w on w.id = d.warehouse_id where d.depth > 0),
    'exports', (select coalesce(jsonb_agg(jsonb_build_object('order_id', o.id, 'order_number', o.order_number, 'customer', c.company_name, 'country', co.name,
        'quantity_kg', sa.quantity_kg, 'status', sa.status, 'order_status', o.status, 'batch_number', b.batch_number)), '[]'::jsonb)
      from public.stock_allocations sa join public.inventory_batches b on b.id = sa.batch_id
      join public.export_order_items i on i.id = sa.export_order_item_id join public.export_orders o on o.id = i.export_order_id
      join public.customers c on c.id = o.customer_id left join public.countries co on co.id = o.destination_country_id
      where sa.batch_id in (select id from fam) and sa.status <> 'Released'))
$$;

create or replace function public.dashboard_metrics(p_from date, p_to date) returns jsonb
language plpgsql stable set search_path = public as $$
declare
  v_rev numeric; v_exp_rev numeric; v_cogs numeric; v_opex numeric; v_proc numeric; v_ar numeric; v_ap numeric; v_cash numeric;
  v_inv jsonb; v_exp jsonb; v_hr jsonb; v_monthly jsonb; v_commodity jsonb; v_country jsonb; v_low jsonb; v_att jsonb;
  v_chart_from date := (date_trunc('month', p_to) - interval '11 months')::date;
begin
  select coalesce(sum(l.credit - l.debit) filter (where a.type = 'Revenue'), 0),
         coalesce(sum(l.credit - l.debit) filter (where a.code = '4000'), 0),
         coalesce(sum(l.debit - l.credit) filter (where a.type = 'Cost of Goods Sold'), 0),
         coalesce(sum(l.debit - l.credit) filter (where a.type = 'Operating Expense'), 0)
    into v_rev, v_exp_rev, v_cogs, v_opex
  from public.journal_entry_lines l join public.journal_entries e on e.id = l.journal_entry_id
  join public.chart_of_accounts a on a.id = l.account_id
  where e.entry_date between p_from and p_to;

  select coalesce(sum(total_cost), 0) into v_proc from public.goods_receipts where receipt_date between p_from and p_to;
  select coalesce(sum(round((total - paid) * exchange_rate, 2)), 0) into v_ar from public.invoices where type = 'Sales' and status in ('Unpaid','Partially Paid');
  select coalesce(sum(total - paid), 0) into v_ap from public.invoices where type = 'Purchase' and status in ('Unpaid','Partially Paid');
  select coalesce(sum(l.debit - l.credit), 0) into v_cash from public.journal_entry_lines l
    where l.account_id in (select account_id from public.bank_accounts);

  select coalesce(jsonb_agg(jsonb_build_object('name', c.name, 'on_hand', s.on_hand_kg, 'min', c.min_stock_level) order by c.name), '[]'::jsonb) into v_low
  from public.commodities c join public.v_commodity_stock s on s.commodity_id = c.id
  where c.active and c.min_stock_level > 0 and s.on_hand_kg < c.min_stock_level;

  select jsonb_build_object(
    'total_kg', (select coalesce(sum(quantity_kg), 0) from public.inventory_batches),
    'crab_kg', (select coalesce(sum(b.quantity_kg), 0) from public.inventory_batches b join public.commodities c on c.id = b.commodity_id where c.category ilike '%crab%'),
    'stock_value', (select coalesce(round(sum(quantity_kg * unit_cost), 2), 0) from public.inventory_batches),
    'processing_kg', (select coalesce(sum(input_kg), 0) from public.processing_batches where status in ('In Progress','Awaiting QC')),
    'allocated_kg', (select coalesce(sum(reserved_kg), 0) from public.inventory_batches),
    'in_transit_kg', (select coalesce(sum(i.quantity_kg), 0) from public.export_order_items i join public.export_orders o on o.id = i.export_order_id
        where o.status in ('Dispatched','In Transit','Customs Clearance')),
    'wastage_kg', (select coalesce(sum(abs(quantity_kg)), 0) from public.inventory_movements
        where movement_type in ('Wastage','Damaged') and movement_date between p_from and p_to)
      + (select coalesce(sum(wastage_kg + rejected_kg), 0) from public.processing_batches
        where status in ('Completed','Rejected') and processing_date between p_from and p_to),
    'low_stock', v_low) into v_inv;

  select jsonb_build_object(
    'total', count(*) filter (where o.status not in ('Draft','Cancelled')),
    'in_progress', count(*) filter (where o.status not in ('Draft','Cancelled','Delivered','Completed')),
    'delivered', count(*) filter (where o.status in ('Delivered','Completed')),
    'pending', count(*) filter (where o.status not in ('Draft','Cancelled') and o.dispatched_at is null),
    'exported_kg', coalesce(sum(p.total_kg) filter (where o.dispatched_at is not null), 0),
    'order_value', coalesce(sum(p.revenue_pkr) filter (where o.status not in ('Draft','Cancelled')), 0),
    'avg_profit', coalesce(round(avg(p.gross_profit) filter (where o.dispatched_at is not null), 2), 0),
    'avg_margin', coalesce(round(avg(p.margin_pct) filter (where o.dispatched_at is not null), 2), 0))
    into v_exp
  from public.export_orders o join public.v_export_profitability p on p.export_order_id = o.id
  where o.order_date between p_from and p_to;

  select coalesce(jsonb_object_agg(status, n), '{}'::jsonb) into v_att
  from (select status, count(*) n from public.attendance where att_date between p_from and p_to group by status) t;

  select jsonb_build_object(
    'total', (select count(*) from public.employees),
    'active', (select count(*) from public.employees where status = 'Active'),
    'monthly_salary', (select coalesce(sum(basic_salary + allowances), 0) from public.employees where status in ('Active','On Leave')),
    'pending_salary', (select coalesce(sum(total_net), 0) from public.payroll_runs where status <> 'Paid'),
    'attendance', v_att) into v_hr;

  select coalesce(jsonb_agg(jsonb_build_object('month', to_char(m, 'Mon YY'), 'revenue', coalesce(j.rev, 0), 'cogs', coalesce(j.cogs, 0),
      'opex', coalesce(j.opex, 0), 'profit', coalesce(j.rev, 0) - coalesce(j.cogs, 0) - coalesce(j.opex, 0),
      'procurement', coalesce(g.amt, 0), 'export_kg', coalesce(x.kg, 0)) order by m), '[]'::jsonb) into v_monthly
  from generate_series(v_chart_from::timestamp, date_trunc('month', p_to::timestamp), interval '1 month') m
  left join (select date_trunc('month', e.entry_date) mm,
      sum(l.credit - l.debit) filter (where a.type = 'Revenue') rev,
      sum(l.debit - l.credit) filter (where a.type = 'Cost of Goods Sold') cogs,
      sum(l.debit - l.credit) filter (where a.type = 'Operating Expense') opex
    from public.journal_entry_lines l join public.journal_entries e on e.id = l.journal_entry_id
    join public.chart_of_accounts a on a.id = l.account_id where e.entry_date >= v_chart_from and e.entry_date <= p_to group by 1) j on j.mm = m
  left join (select date_trunc('month', receipt_date) mm, sum(total_cost) amt from public.goods_receipts
    where receipt_date >= v_chart_from and receipt_date <= p_to group by 1) g on g.mm = m
  left join (select date_trunc('month', o.dispatched_at) mm, sum(i.quantity_kg) kg from public.export_orders o
    join public.export_order_items i on i.export_order_id = o.id
    where o.dispatched_at >= v_chart_from and o.dispatched_at::date <= p_to group by 1) x on x.mm = m;

  select coalesce(jsonb_agg(jsonb_build_object('name', name, 'revenue', rev, 'kg', kg) order by rev desc), '[]'::jsonb) into v_commodity
  from (select c.name, round(sum(i.amount * o.exchange_rate), 2) rev, sum(i.quantity_kg) kg
    from public.export_order_items i join public.export_orders o on o.id = i.export_order_id join public.commodities c on c.id = i.commodity_id
    where o.status not in ('Draft','Cancelled') and o.order_date between p_from and p_to group by c.name) t;

  select coalesce(jsonb_agg(jsonb_build_object('name', name, 'revenue', rev, 'kg', kg) order by rev desc), '[]'::jsonb) into v_country
  from (select coalesce(co.name, 'Unspecified') name, sum(p.revenue_pkr) rev, sum(p.total_kg) kg
    from public.v_export_profitability p left join public.countries co on co.id = p.destination_country_id
    where p.status not in ('Draft','Cancelled') and p.order_date between p_from and p_to group by 1) t;

  return jsonb_build_object(
    'finance', jsonb_build_object('revenue', v_rev, 'export_revenue', v_exp_rev, 'procurement', v_proc, 'opex', v_opex, 'cogs', v_cogs,
      'gross_profit', v_rev - v_cogs, 'net_profit', v_rev - v_cogs - v_opex, 'receivables', v_ar, 'payables', v_ap, 'cash', v_cash),
    'inventory', v_inv, 'exports', v_exp, 'hr', v_hr, 'monthly', v_monthly, 'commodity_sales', v_commodity, 'country_exports', v_country);
end $$;

do $$
declare f record;
begin
  for f in select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
           where n.nspname = 'public' and p.proname in ('account_balances','cash_flow','batch_trace','dashboard_metrics') loop
    execute format('revoke execute on function %s from public, anon', f.sig);
    execute format('grant execute on function %s to authenticated, service_role', f.sig);
  end loop;
end $$;

-- ===== document storage: files are private and follow module permissions =====
create policy "erp documents read" on storage.objects for select to authenticated
  using (bucket_id = 'documents' and (
    ((storage.foldername(name))[1] = 'shipments' and public.has_any_perm(array['exports','accounting','crm'], 'view'))
    or ((storage.foldername(name))[1] = 'employees' and public.has_perm('hr', 'view'))
    or ((storage.foldername(name))[1] = 'company')));
create policy "erp documents insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'documents' and (
    ((storage.foldername(name))[1] = 'shipments' and public.has_perm('exports', 'edit'))
    or ((storage.foldername(name))[1] = 'employees' and public.has_perm('hr', 'edit'))
    or ((storage.foldername(name))[1] = 'company' and public.has_perm('settings', 'edit'))));
create policy "erp documents delete" on storage.objects for delete to authenticated
  using (bucket_id = 'documents' and (
    ((storage.foldername(name))[1] = 'shipments' and public.has_perm('exports', 'edit'))
    or ((storage.foldername(name))[1] = 'employees' and public.has_perm('hr', 'edit'))
    or ((storage.foldername(name))[1] = 'company' and public.has_perm('settings', 'edit'))));
