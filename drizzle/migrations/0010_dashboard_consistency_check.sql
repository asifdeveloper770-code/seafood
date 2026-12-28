do $$
declare m jsonb; rev numeric; inv numeric;
begin
  m := public.dashboard_metrics('2026-01-01','2026-12-31');
  select coalesce(sum(l.credit-l.debit),0) into rev from public.journal_entry_lines l join public.journal_entries e on e.id=l.journal_entry_id join public.chart_of_accounts a on a.id=l.account_id where a.type='Revenue' and e.entry_date between '2026-01-01' and '2026-12-31';
  assert (m->'finance'->>'revenue')::numeric = rev, 'Dashboard revenue differs from ledger';
  select sum(quantity_kg) into inv from public.inventory_batches;
  assert (m->'inventory'->>'total_kg')::numeric = inv, 'Dashboard stock differs from batches';
end $$;
