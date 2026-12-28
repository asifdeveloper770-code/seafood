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
  from (select c.name, round(sum(i.amount * inv.exchange_rate), 2) rev, sum(i.quantity_kg) kg
    from public.export_order_items i join public.export_orders o on o.id = i.export_order_id join public.commodities c on c.id = i.commodity_id
    join public.invoices inv on inv.export_order_id = o.id and inv.type = 'Sales' and inv.status <> 'Void'
    where inv.invoice_date between p_from and p_to group by c.name) t;

  select coalesce(jsonb_agg(jsonb_build_object('name', name, 'revenue', rev, 'kg', kg) order by rev desc), '[]'::jsonb) into v_country
  from (select coalesce(co.name, 'Unspecified') name, sum(round(inv.total * inv.exchange_rate,2)) rev, sum(p.total_kg) kg
    from public.v_export_profitability p left join public.countries co on co.id = p.destination_country_id
    join public.invoices inv on inv.export_order_id = p.export_order_id and inv.type = 'Sales' and inv.status <> 'Void'
    where inv.invoice_date between p_from and p_to group by 1) t;

  return jsonb_build_object(
    'finance', jsonb_build_object('revenue', v_rev, 'export_revenue', v_exp_rev, 'procurement', v_proc, 'opex', v_opex, 'cogs', v_cogs,
      'gross_profit', v_rev - v_cogs, 'net_profit', v_rev - v_cogs - v_opex, 'receivables', v_ar, 'payables', v_ap, 'cash', v_cash),
    'inventory', v_inv, 'exports', v_exp, 'hr', v_hr, 'monthly', v_monthly, 'commodity_sales', v_commodity, 'country_exports', v_country);
end $$;
