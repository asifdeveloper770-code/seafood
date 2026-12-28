-- Integration assertions. All test writes are inside subtransactions rolled back by the sentinel exception.
do $$
declare b uuid; a uuid; item uuid; invoice_id uuid; run_id uuid; proc uuid; original numeric; wrong boolean;
begin
  assert (select coalesce(sum(debit-credit),0) = 0 from public.journal_entry_lines), 'Journal does not balance';
  assert not exists (select 1 from public.inventory_batches where quantity_kg < 0 or reserved_kg > quantity_kg), 'Stock constraints violated';
  assert not exists (select 1 from public.processing_batches where status='Completed' and abs(yield_pct - round(approved_kg/input_kg*100,2)) > 0.01), 'Yield formula incorrect';
  assert not exists (select 1 from public.v_export_profitability where abs(gross_profit-(revenue_pkr-total_cost))>0.01), 'Profit formula incorrect';
  assert not exists (select 1 from public.customer_payments p join public.invoices i on i.id=p.invoice_id where abs(p.fx_gain_loss-(p.amount_pkr-round(p.amount*i.exchange_rate,2)))>0.01), 'FX formula incorrect';
  select id, quantity_kg into b, original from public.inventory_batches where quantity_kg-reserved_kg > 0 order by batch_number desc limit 1;
  begin
    wrong := false;
    begin perform public.stock_adjust(b,'Wastage',original+100,'Test negative inventory');
    exception when others then wrong := true; end;
    assert wrong, 'Negative inventory was allowed';
    raise exception 'ROLLBACK_TEST';
  exception when raise_exception then if sqlerrm <> 'ROLLBACK_TEST' then raise; end if; end;
  select sa.id, sa.batch_id, sa.export_order_item_id into a,b,item from public.stock_allocations sa where sa.status='Reserved' limit 1;
  begin
    wrong := false;
    begin perform public.allocate_stock(item,b,100000);
    exception when others then wrong := true; end;
    assert wrong, 'Double/excess allocation was allowed';
    raise exception 'ROLLBACK_TEST';
  exception when raise_exception then if sqlerrm <> 'ROLLBACK_TEST' then raise; end if; end;
  begin
    wrong := false;
    begin perform public.create_journal_entry(current_date,'Unbalanced test','[{"code":"1000","debit":100},{"code":"3000","credit":90}]');
    exception when others then wrong := true; end;
    assert wrong, 'Unbalanced journal was allowed';
    raise exception 'ROLLBACK_TEST';
  exception when raise_exception then if sqlerrm <> 'ROLLBACK_TEST' then raise; end if; end;
  begin
    wrong := false;
    begin update public.journal_entries set description='bad' where id=(select id from public.journal_entries limit 1);
    exception when others then wrong := true; end;
    assert wrong, 'Posted journal was mutable';
    raise exception 'ROLLBACK_TEST';
  exception when raise_exception then if sqlerrm <> 'ROLLBACK_TEST' then raise; end if; end;
  select id into run_id from public.payroll_runs where status='Draft' limit 1;
  begin
    wrong := false;
    begin perform public.pay_payroll(run_id,(select id from public.bank_accounts limit 1),current_date);
    exception when others then wrong := true; end;
    assert wrong, 'Unapproved payroll payment was allowed';
    raise exception 'ROLLBACK_TEST';
  exception when raise_exception then if sqlerrm <> 'ROLLBACK_TEST' then raise; end if; end;
end $$;
-- Dashboard aggregation is tested against the same stored records, not a hard-coded KPI.
do $$
declare m jsonb; rev numeric; inv numeric;
begin
  m := public.dashboard_metrics('2026-01-01','2026-12-31');
  select coalesce(sum(l.credit-l.debit),0) into rev from public.journal_entry_lines l join public.journal_entries e on e.id=l.journal_entry_id join public.chart_of_accounts a on a.id=l.account_id where a.type='Revenue' and e.entry_date between '2026-01-01' and '2026-12-31';
  assert (m->'finance'->>'revenue')::numeric = rev, 'Dashboard revenue differs from ledger';
  select sum(quantity_kg) into inv from public.inventory_batches;
  assert (m->'inventory'->>'total_kg')::numeric = inv, 'Dashboard stock differs from batches';
end $$;
