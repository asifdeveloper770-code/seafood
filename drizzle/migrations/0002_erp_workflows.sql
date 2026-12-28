-- Workflow functions: every stock and money movement goes through these.
create or replace function public.acct(_code text) returns uuid language sql stable set search_path = public as $$
  select id from public.chart_of_accounts where code = _code
$$;

create or replace function public.next_doc_number(_type text) returns text
language plpgsql security definer set search_path = public as $$
declare v text;
begin
  update public.doc_sequences set next_number = next_number + 1 where doc_type = _type
  returning prefix || lpad((next_number - 1)::text, padding, '0') into v;
  if v is null then raise exception 'No document numbering configured for %', _type; end if;
  return v;
end $$;

-- lines: [{code|account_id, debit, credit, memo}]
create or replace function public._post_journal(p_date date, p_desc text, p_ref_type text, p_ref_id uuid, p_lines jsonb)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_id uuid; v_dr numeric := 0; v_cr numeric := 0; l jsonb; v_acc uuid; d numeric; c numeric;
begin
  if p_date is null then raise exception 'Journal date is required'; end if;
  for l in select * from jsonb_array_elements(p_lines) loop
    d := round(coalesce((l->>'debit')::numeric, 0), 2); c := round(coalesce((l->>'credit')::numeric, 0), 2);
    if d < 0 or c < 0 then raise exception 'Journal amounts cannot be negative'; end if;
    v_dr := v_dr + d; v_cr := v_cr + c;
  end loop;
  if v_dr <> v_cr then raise exception 'Journal entry is not balanced: debits % vs credits %', v_dr, v_cr; end if;
  if v_dr = 0 then raise exception 'Journal entry has no amounts'; end if;
  insert into public.journal_entries (entry_number, entry_date, description, reference_type, reference_id, created_by)
  values (public.next_doc_number('journal'), p_date, coalesce(p_desc, ''), coalesce(p_ref_type, 'Manual'), p_ref_id, auth.uid())
  returning id into v_id;
  for l in select * from jsonb_array_elements(p_lines) loop
    d := round(coalesce((l->>'debit')::numeric, 0), 2); c := round(coalesce((l->>'credit')::numeric, 0), 2);
    if d = 0 and c = 0 then continue; end if;
    v_acc := coalesce(nullif(l->>'account_id', '')::uuid, public.acct(l->>'code'));
    if v_acc is null then raise exception 'Unknown account in journal line'; end if;
    insert into public.journal_entry_lines (journal_entry_id, account_id, debit, credit, memo)
    values (v_id, v_acc, d, c, coalesce(l->>'memo', ''));
  end loop;
  return v_id;
end $$;

create or replace function public._bank_gl(p_bank uuid) returns uuid language plpgsql stable security definer set search_path = public as $$
declare v uuid;
begin
  select account_id into v from public.bank_accounts where id = p_bank and active;
  if v is null then raise exception 'Select a valid cash or bank account'; end if;
  return v;
end $$;

-- ================= PROCUREMENT =================
create or replace function public.set_po_status(p_po uuid, p_status text) returns void
language plpgsql security definer set search_path = public as $$
declare v_status text;
begin
  perform public.require_perm(array['procurement'], 'edit');
  perform set_config('app.rpc', 'on', true);
  select status into v_status from public.purchase_orders where id = p_po for update;
  if v_status is null then raise exception 'Purchase order not found'; end if;
  if p_status = 'Approved' then
    if v_status <> 'Draft' then raise exception 'Only draft purchase orders can be approved'; end if;
    if not exists (select 1 from public.purchase_order_items where purchase_order_id = p_po) then
      raise exception 'Add at least one item before approving'; end if;
  elsif p_status = 'Cancelled' then
    if v_status not in ('Draft','Approved') then raise exception 'Purchase orders with received goods cannot be cancelled'; end if;
  else raise exception 'Unsupported status %', p_status;
  end if;
  update public.purchase_orders set status = p_status where id = p_po;
end $$;

-- items: [{po_item_id, received_kg, rejected_kg, grade}]
create or replace function public.receive_goods(p_po uuid, p_warehouse uuid, p_date date, p_items jsonb,
  p_transport numeric default 0, p_other numeric default 0, p_notes text default '')
returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_po public.purchase_orders; v_grn uuid; it jsonb; v_item public.purchase_order_items;
  v_recv numeric; v_rej numeric; v_acc numeric; v_goods numeric := 0; v_total_acc numeric := 0; v_total_rej numeric := 0;
  v_over numeric := 0; v_batch uuid; v_unit numeric; v_onhand numeric; v_avg numeric; v_inv uuid; v_je uuid;
  v_terms int; v_hold int; v_overhead numeric;
begin
  perform public.require_perm(array['procurement','inventory'], 'edit');
  perform set_config('app.rpc', 'on', true);
  select * into v_po from public.purchase_orders where id = p_po for update;
  if v_po.id is null then raise exception 'Purchase order not found'; end if;
  if v_po.status not in ('Approved','Partially Received') then raise exception 'Only approved purchase orders can be received'; end if;
  if not exists (select 1 from public.warehouses where id = p_warehouse and active) then raise exception 'Select a warehouse'; end if;
  p_transport := coalesce(p_transport, 0); p_other := coalesce(p_other, 0);
  if p_transport < 0 or p_other < 0 then raise exception 'Costs cannot be negative'; end if;

  for it in select * from jsonb_array_elements(p_items) loop
    select * into v_item from public.purchase_order_items where id = (it->>'po_item_id')::uuid and purchase_order_id = p_po;
    if v_item.id is null then raise exception 'Invalid purchase order item'; end if;
    v_recv := coalesce((it->>'received_kg')::numeric, 0); v_rej := coalesce((it->>'rejected_kg')::numeric, 0);
    if v_recv < 0 or v_rej < 0 or v_rej > v_recv then raise exception 'Rejected quantity cannot exceed received quantity'; end if;
    v_total_acc := v_total_acc + (v_recv - v_rej); v_total_rej := v_total_rej + v_rej;
    v_goods := v_goods + round((v_recv - v_rej) * v_item.rate_per_kg, 2);
  end loop;
  if v_total_acc + v_total_rej <= 0 then raise exception 'Enter the quantities received'; end if;
  v_overhead := case when v_total_acc > 0 then p_transport + p_other else 0 end;
  if v_total_acc > 0 then v_over := v_overhead / v_total_acc; end if;

  insert into public.goods_receipts (grn_number, purchase_order_id, supplier_id, warehouse_id, receipt_date, goods_amount,
    transport_cost, other_cost, total_cost, quality_status, notes, created_by)
  values (public.next_doc_number('grn'), p_po, v_po.supplier_id, p_warehouse, p_date, v_goods, p_transport, p_other,
    v_goods + v_overhead, case when v_total_acc = 0 then 'Rejected' when v_total_rej > 0 then 'Partially Rejected' else 'Passed' end,
    coalesce(p_notes, ''), auth.uid())
  returning id into v_grn;

  for it in select * from jsonb_array_elements(p_items) loop
    select * into v_item from public.purchase_order_items where id = (it->>'po_item_id')::uuid;
    v_recv := coalesce((it->>'received_kg')::numeric, 0); v_rej := coalesce((it->>'rejected_kg')::numeric, 0);
    if v_recv = 0 then continue; end if;
    v_acc := v_recv - v_rej; v_batch := null;
    if v_acc > 0 then
      v_unit := round(v_item.rate_per_kg + v_over, 4);
      select coalesce(sum(quantity_kg), 0) into v_onhand from public.inventory_batches where commodity_id = v_item.commodity_id;
      select average_cost, holding_days into v_avg, v_hold from public.commodities where id = v_item.commodity_id;
      insert into public.inventory_batches (batch_number, commodity_id, warehouse_id, supplier_id, goods_receipt_id, grade, condition,
        received_date, expiry_date, initial_kg, quantity_kg, unit_cost)
      values (public.next_doc_number('batch'), v_item.commodity_id, p_warehouse, v_po.supplier_id, v_grn,
        coalesce(nullif(it->>'grade', ''), v_item.grade), 'Live', p_date, p_date + coalesce(v_hold, 7), v_acc, v_acc, v_unit)
      returning id into v_batch;
      insert into public.inventory_movements (batch_id, commodity_id, warehouse_id, movement_type, quantity_kg, unit_cost,
        reference_type, reference_id, reason, movement_date, created_by)
      values (v_batch, v_item.commodity_id, p_warehouse, 'Inward', v_acc, v_unit, 'Goods Receipt', v_grn, 'Goods received from supplier', p_date, auth.uid());
      update public.commodities set average_cost = round((v_onhand * v_avg + v_acc * v_unit) / (v_onhand + v_acc), 4),
        purchase_price = v_item.rate_per_kg where id = v_item.commodity_id;
    end if;
    insert into public.goods_receipt_items (goods_receipt_id, po_item_id, commodity_id, received_kg, rejected_kg, accepted_kg, rate_per_kg, grade, batch_id)
    values (v_grn, v_item.id, v_item.commodity_id, v_recv, v_rej, v_acc, v_item.rate_per_kg, coalesce(nullif(it->>'grade', ''), v_item.grade), v_batch);
    update public.purchase_order_items set received_kg = received_kg + v_acc where id = v_item.id;
  end loop;

  update public.purchase_orders set status = case when not exists (
      select 1 from public.purchase_order_items where purchase_order_id = p_po and received_kg < quantity_kg)
    then 'Received' else 'Partially Received' end where id = p_po;

  insert into public.quality_inspections (inspection_number, goods_receipt_id, inspection_date, inspector, status, remarks, created_by)
  values (public.next_doc_number('inspection'), v_grn, p_date, 'Receiving QC',
    case when v_total_acc = 0 then 'Failed' else 'Passed' end,
    case when v_total_rej > 0 then v_total_rej || ' KG rejected at receiving' else 'All received stock accepted' end, auth.uid());

  if v_total_acc > 0 then
    select payment_terms_days into v_terms from public.suppliers where id = v_po.supplier_id;
    v_je := public._post_journal(p_date, 'Goods received against ' || v_po.po_number, 'Goods Receipt', v_grn, jsonb_build_array(
      jsonb_build_object('code', '1200', 'debit', v_goods + v_overhead, 'memo', 'Inventory received'),
      jsonb_build_object('code', '2000', 'credit', v_goods, 'memo', 'Supplier payable'),
      jsonb_build_object('code', '2100', 'credit', v_overhead, 'memo', 'Transport and procurement expenses')));
    insert into public.invoices (invoice_number, type, supplier_id, goods_receipt_id, invoice_date, due_date, currency_code, exchange_rate, total, journal_entry_id, created_by)
    values (public.next_doc_number('supplier_bill'), 'Purchase', v_po.supplier_id, v_grn, p_date, p_date + coalesce(v_terms, 15), 'PKR', 1, v_goods, v_je, auth.uid())
    returning id into v_inv;
    insert into public.invoice_items (invoice_id, commodity_id, description, quantity_kg, rate, amount)
    select v_inv, commodity_id, 'Accepted stock', accepted_kg, rate_per_kg, round(accepted_kg * rate_per_kg, 2)
    from public.goods_receipt_items where goods_receipt_id = v_grn and accepted_kg > 0;
  end if;
  return v_grn;
end $$;

create or replace function public.record_supplier_payment(p_invoice uuid, p_amount numeric, p_date date, p_bank uuid,
  p_method text default 'Bank Transfer', p_reference text default '')
returns uuid language plpgsql security definer set search_path = public as $$
declare v_inv public.invoices; v_je uuid; v_id uuid; v_no text;
begin
  perform public.require_perm(array['accounting'], 'edit');
  select * into v_inv from public.invoices where id = p_invoice and type = 'Purchase' for update;
  if v_inv.id is null then raise exception 'Supplier bill not found'; end if;
  if v_inv.status = 'Void' then raise exception 'This bill is void'; end if;
  p_amount := round(p_amount, 2);
  if p_amount <= 0 or p_amount > v_inv.total - v_inv.paid then raise exception 'Payment must be between 0 and the outstanding balance of %', v_inv.total - v_inv.paid; end if;
  v_no := public.next_doc_number('supplier_payment');
  v_je := public._post_journal(p_date, 'Supplier payment ' || v_no || ' for ' || v_inv.invoice_number, 'Supplier Payment', p_invoice, jsonb_build_array(
    jsonb_build_object('code', '2000', 'debit', p_amount),
    jsonb_build_object('account_id', public._bank_gl(p_bank), 'credit', p_amount)));
  insert into public.supplier_payments (payment_number, supplier_id, invoice_id, payment_date, amount, bank_account_id, method, reference, journal_entry_id, created_by)
  values (v_no, v_inv.supplier_id, p_invoice, p_date, p_amount, p_bank, coalesce(p_method, ''), coalesce(p_reference, ''), v_je, auth.uid())
  returning id into v_id;
  update public.invoices set paid = paid + p_amount,
    status = case when paid + p_amount >= total then 'Paid' else 'Partially Paid' end where id = p_invoice;
  return v_id;
end $$;

-- ================= INVENTORY =================
-- p_qty: for Wastage/Damaged a positive quantity to remove; for Adjustment a signed correction.
create or replace function public.stock_adjust(p_batch uuid, p_type text, p_qty numeric, p_reason text, p_date date default current_date)
returns void language plpgsql security definer set search_path = public as $$
declare b public.inventory_batches; v_delta numeric; v_val numeric;
begin
  perform public.require_perm(array['inventory'], 'edit');
  if p_type not in ('Adjustment','Wastage','Damaged') then raise exception 'Unsupported movement type'; end if;
  if coalesce(trim(p_reason), '') = '' then raise exception 'A reason is required for stock adjustments'; end if;
  select * into b from public.inventory_batches where id = p_batch for update;
  if b.id is null then raise exception 'Batch not found'; end if;
  v_delta := case when p_type = 'Adjustment' then p_qty else -abs(p_qty) end;
  if v_delta = 0 then raise exception 'Quantity must not be zero'; end if;
  if b.quantity_kg + v_delta < 0 then raise exception 'Not enough stock: only % KG on hand', b.quantity_kg; end if;
  if b.quantity_kg + v_delta < b.reserved_kg then
    raise exception '% KG of this batch is reserved for export orders; release the allocation first', b.reserved_kg; end if;
  update public.inventory_batches set quantity_kg = quantity_kg + v_delta,
    status = case when quantity_kg + v_delta = 0 then 'Depleted' else 'Available' end where id = p_batch;
  insert into public.inventory_movements (batch_id, commodity_id, warehouse_id, movement_type, quantity_kg, unit_cost, reference_type, reason, movement_date, created_by)
  values (p_batch, b.commodity_id, b.warehouse_id, p_type, v_delta, b.unit_cost, 'Stock Adjustment', p_reason, p_date, auth.uid());
  v_val := round(abs(v_delta) * b.unit_cost, 2);
  if v_val > 0 then
    if v_delta < 0 then
      perform public._post_journal(p_date, p_type || ' on batch ' || b.batch_number || ': ' || p_reason, 'Stock Adjustment', p_batch, jsonb_build_array(
        jsonb_build_object('code', '5100', 'debit', v_val), jsonb_build_object('code', '1200', 'credit', v_val)));
    else
      perform public._post_journal(p_date, 'Stock gain on batch ' || b.batch_number || ': ' || p_reason, 'Stock Adjustment', p_batch, jsonb_build_array(
        jsonb_build_object('code', '1200', 'debit', v_val), jsonb_build_object('code', '5100', 'credit', v_val)));
    end if;
  end if;
end $$;

create or replace function public.stock_transfer(p_batch uuid, p_to_warehouse uuid, p_qty numeric, p_date date default current_date, p_reason text default '')
returns uuid language plpgsql security definer set search_path = public as $$
declare b public.inventory_batches; v_new uuid;
begin
  perform public.require_perm(array['inventory'], 'edit');
  select * into b from public.inventory_batches where id = p_batch for update;
  if b.id is null then raise exception 'Batch not found'; end if;
  if p_to_warehouse = b.warehouse_id then raise exception 'Choose a different destination warehouse'; end if;
  if not exists (select 1 from public.warehouses where id = p_to_warehouse and active) then raise exception 'Destination warehouse not found'; end if;
  if p_qty <= 0 then raise exception 'Quantity must be greater than zero'; end if;
  if p_qty > b.quantity_kg - b.reserved_kg then
    raise exception 'Only % KG is free to transfer (% KG reserved for export orders)', b.quantity_kg - b.reserved_kg, b.reserved_kg; end if;
  update public.inventory_batches set quantity_kg = quantity_kg - p_qty,
    status = case when quantity_kg - p_qty = 0 then 'Depleted' else 'Available' end where id = p_batch;
  insert into public.inventory_batches (batch_number, commodity_id, warehouse_id, supplier_id, goods_receipt_id, source_batch_id, processing_batch_id,
    grade, condition, received_date, expiry_date, initial_kg, quantity_kg, unit_cost, processing_unit_cost)
  values (public.next_doc_number('batch'), b.commodity_id, p_to_warehouse, b.supplier_id, b.goods_receipt_id, b.id, b.processing_batch_id,
    b.grade, b.condition, b.received_date, b.expiry_date, p_qty, p_qty, b.unit_cost, b.processing_unit_cost)
  returning id into v_new;
  insert into public.inventory_movements (batch_id, commodity_id, warehouse_id, movement_type, quantity_kg, unit_cost, reference_type, reference_id, reason, movement_date, created_by)
  values (p_batch, b.commodity_id, b.warehouse_id, 'Transfer Out', -p_qty, b.unit_cost, 'Stock Transfer', v_new, coalesce(p_reason, ''), p_date, auth.uid()),
         (v_new, b.commodity_id, p_to_warehouse, 'Transfer In', p_qty, b.unit_cost, 'Stock Transfer', p_batch, coalesce(p_reason, ''), p_date, auth.uid());
  return v_new;
end $$;

create or replace function public.allocate_stock(p_item uuid, p_batch uuid, p_qty numeric)
returns uuid language plpgsql security definer set search_path = public as $$
declare b public.inventory_batches; i public.export_order_items; o public.export_orders; v_done numeric; v_id uuid;
begin
  perform public.require_perm(array['exports','inventory'], 'edit');
  select * into i from public.export_order_items where id = p_item;
  if i.id is null then raise exception 'Order item not found'; end if;
  select * into o from public.export_orders where id = i.export_order_id for update;
  if o.status in ('Draft','Cancelled') or o.dispatched_at is not null then
    raise exception 'Stock can only be allocated to confirmed orders that have not been dispatched'; end if;
  select * into b from public.inventory_batches where id = p_batch for update;
  if b.id is null then raise exception 'Batch not found'; end if;
  if b.commodity_id <> i.commodity_id then raise exception 'This batch holds a different commodity'; end if;
  if p_qty <= 0 then raise exception 'Quantity must be greater than zero'; end if;
  if p_qty > b.quantity_kg - b.reserved_kg then
    raise exception 'Only % KG of batch % is free; the rest is already allocated to other orders', b.quantity_kg - b.reserved_kg, b.batch_number; end if;
  select coalesce(sum(quantity_kg), 0) into v_done from public.stock_allocations where export_order_item_id = p_item and status = 'Reserved';
  if v_done + p_qty > i.quantity_kg then raise exception 'This would allocate more than the % KG ordered', i.quantity_kg; end if;
  update public.inventory_batches set reserved_kg = reserved_kg + p_qty where id = p_batch;
  insert into public.stock_allocations (export_order_item_id, batch_id, quantity_kg, created_by) values (p_item, p_batch, p_qty, auth.uid()) returning id into v_id;
  return v_id;
end $$;

create or replace function public.release_allocation(p_alloc uuid)
returns void language plpgsql security definer set search_path = public as $$
declare a public.stock_allocations;
begin
  perform public.require_perm(array['exports','inventory'], 'edit');
  select * into a from public.stock_allocations where id = p_alloc for update;
  if a.id is null or a.status <> 'Reserved' then raise exception 'Only reserved allocations can be released'; end if;
  update public.inventory_batches set reserved_kg = reserved_kg - a.quantity_kg where id = a.batch_id;
  update public.stock_allocations set status = 'Released' where id = p_alloc;
end $$;

-- ================= PROCESSING =================
create or replace function public.start_processing(p_source_batch uuid, p_input_kg numeric, p_date date default current_date,
  p_export_order uuid default null, p_notes text default '')
returns uuid language plpgsql security definer set search_path = public as $$
declare b public.inventory_batches; v_id uuid;
begin
  perform public.require_perm(array['processing'], 'edit');
  select * into b from public.inventory_batches where id = p_source_batch for update;
  if b.id is null then raise exception 'Batch not found'; end if;
  if p_input_kg <= 0 then raise exception 'Input weight must be greater than zero'; end if;
  if p_input_kg > b.quantity_kg - b.reserved_kg then
    raise exception 'Only % KG of this batch is free for processing', b.quantity_kg - b.reserved_kg; end if;
  insert into public.processing_batches (batch_number, source_batch_id, export_order_id, processing_date, input_kg, notes, created_by)
  values (public.next_doc_number('processing'), p_source_batch, p_export_order, p_date, p_input_kg, coalesce(p_notes, ''), auth.uid())
  returning id into v_id;
  update public.inventory_batches set quantity_kg = quantity_kg - p_input_kg,
    status = case when quantity_kg - p_input_kg = 0 then 'Depleted' else 'Available' end where id = p_source_batch;
  insert into public.inventory_movements (batch_id, commodity_id, warehouse_id, movement_type, quantity_kg, unit_cost, reference_type, reference_id, reason, movement_date, created_by)
  values (p_source_batch, b.commodity_id, b.warehouse_id, 'Processing Out', -p_input_kg, b.unit_cost, 'Processing', v_id, 'Issued to processing', p_date, auth.uid());
  return v_id;
end $$;

create or replace function public.complete_processing(p_id uuid, p_output_kg numeric, p_rejected_kg numeric, p_packaging text, p_cost numeric)
returns void language plpgsql security definer set search_path = public as $$
declare p public.processing_batches;
begin
  perform public.require_perm(array['processing'], 'edit');
  select * into p from public.processing_batches where id = p_id for update;
  if p.id is null or p.status <> 'In Progress' then raise exception 'Only batches in progress can be completed'; end if;
  p_rejected_kg := coalesce(p_rejected_kg, 0); p_cost := coalesce(p_cost, 0);
  if p_output_kg < 0 or p_output_kg > p.input_kg then raise exception 'Output weight must be between 0 and the input weight of % KG', p.input_kg; end if;
  if p_rejected_kg < 0 or p_rejected_kg > p_output_kg then raise exception 'Rejected quantity cannot exceed output weight'; end if;
  if p_cost < 0 then raise exception 'Processing cost cannot be negative'; end if;
  update public.processing_batches set output_kg = p_output_kg, rejected_kg = p_rejected_kg, wastage_kg = input_kg - p_output_kg,
    approved_kg = p_output_kg - p_rejected_kg, packaging_details = coalesce(p_packaging, ''), processing_cost = p_cost, status = 'Awaiting QC'
  where id = p_id;
end $$;

create or replace function public.submit_inspection(p_processing_batch uuid, p_status text, p_inspector text, p_results jsonb,
  p_remarks text default '', p_date date default current_date)
returns uuid language plpgsql security definer set search_path = public as $$
declare p public.processing_batches; b public.inventory_batches; v_new uuid; v_insp uuid; v_unit numeric; v_punit numeric; v_val numeric;
begin
  perform public.require_perm(array['processing'], 'edit');
  if p_status not in ('Passed','Failed') then raise exception 'Inspection result must be Passed or Failed'; end if;
  select * into p from public.processing_batches where id = p_processing_batch for update;
  if p.id is null or p.status <> 'Awaiting QC' then raise exception 'This batch is not awaiting quality inspection'; end if;
  select * into b from public.inventory_batches where id = p.source_batch_id;
  insert into public.quality_inspections (inspection_number, processing_batch_id, inspection_date, inspector, status, results, remarks, created_by)
  values (public.next_doc_number('inspection'), p.id, p_date, coalesce(p_inspector, ''), p_status, coalesce(p_results, '[]'::jsonb), coalesce(p_remarks, ''), auth.uid())
  returning id into v_insp;
  if p_status = 'Passed' then
    if p.approved_kg <= 0 then raise exception 'No approved quantity to release into stock'; end if;
    v_unit := round((p.input_kg * b.unit_cost + p.processing_cost) / p.approved_kg, 4);
    v_punit := round((p.input_kg * b.processing_unit_cost + p.processing_cost) / p.approved_kg, 4);
    insert into public.inventory_batches (batch_number, commodity_id, warehouse_id, supplier_id, goods_receipt_id, source_batch_id, processing_batch_id,
      grade, condition, received_date, expiry_date, initial_kg, quantity_kg, unit_cost, processing_unit_cost)
    values (public.next_doc_number('batch'), b.commodity_id, b.warehouse_id, b.supplier_id, b.goods_receipt_id, b.id, p.id,
      b.grade, 'Processed', p_date, p_date + 30, p.approved_kg, p.approved_kg, v_unit, v_punit)
    returning id into v_new;
    insert into public.inventory_movements (batch_id, commodity_id, warehouse_id, movement_type, quantity_kg, unit_cost, reference_type, reference_id, reason, movement_date, created_by)
    values (v_new, b.commodity_id, b.warehouse_id, 'Processing In', p.approved_kg, v_unit, 'Processing', p.id, 'Quality approved output', p_date, auth.uid());
    if p.processing_cost > 0 then
      perform public._post_journal(p_date, 'Processing cost for ' || p.batch_number, 'Processing', p.id, jsonb_build_array(
        jsonb_build_object('code', '1200', 'debit', p.processing_cost), jsonb_build_object('code', '2100', 'credit', p.processing_cost)));
    end if;
    update public.processing_batches set status = 'Completed', output_batch_id = v_new where id = p.id;
  else
    v_val := round(p.input_kg * b.unit_cost, 2);
    if v_val > 0 then
      perform public._post_journal(p_date, 'Processing batch ' || p.batch_number || ' failed quality inspection', 'Processing', p.id, jsonb_build_array(
        jsonb_build_object('code', '5100', 'debit', v_val), jsonb_build_object('code', '1200', 'credit', v_val),
        jsonb_build_object('code', '6180', 'debit', p.processing_cost), jsonb_build_object('code', '2100', 'credit', p.processing_cost)));
    end if;
    update public.processing_batches set status = 'Rejected', rejected_kg = output_kg, approved_kg = 0 where id = p.id;
  end if;
  return v_insp;
end $$;

-- ================= EXPORTS =================
create or replace function public.export_statuses() returns text[] language sql immutable as $$
  select array['Draft','Order Confirmed','Stock Allocated','Processing','Quality Approved','Packed','Documentation Pending',
    'Ready for Dispatch','Dispatched','In Transit','Customs Clearance','Delivered','Completed']
$$;

create or replace function public.required_documents(p_order uuid) returns setof text
language sql stable set search_path = public as $$
  select distinct r.doc_type
  from public.document_requirements r
  join public.export_orders o on o.id = p_order
  where r.required
    and (r.country_id is null or r.country_id = o.destination_country_id)
    and (r.commodity_category is null or r.commodity_category = '' or exists (
      select 1 from public.export_order_items i join public.commodities c on c.id = i.commodity_id
      where i.export_order_id = o.id and c.category = r.commodity_category))
$$;

create or replace function public.set_export_status(p_order uuid, p_status text, p_note text default '', p_time timestamptz default now())
returns void language plpgsql security definer set search_path = public as $$
declare
  o public.export_orders; v_list text[] := public.export_statuses(); v_old int; v_new int; v_missing text; v_cogs numeric := 0; a record;
begin
  perform public.require_perm(array['exports'], 'edit');
  perform set_config('app.rpc', 'on', true);
  select * into o from public.export_orders where id = p_order for update;
  if o.id is null then raise exception 'Export order not found'; end if;
  if o.status in ('Cancelled','Completed') then raise exception 'This order is % and can no longer change', lower(o.status); end if;

  if p_status = 'Cancelled' then
    if o.dispatched_at is not null then raise exception 'Dispatched orders cannot be cancelled'; end if;
    if exists (select 1 from public.invoices where export_order_id = p_order and status <> 'Void') then
      raise exception 'This order already has an invoice and cannot be cancelled'; end if;
    for a in select sa.* from public.stock_allocations sa join public.export_order_items i on i.id = sa.export_order_item_id
             where i.export_order_id = p_order and sa.status = 'Reserved' loop
      update public.inventory_batches set reserved_kg = reserved_kg - a.quantity_kg where id = a.batch_id;
      update public.stock_allocations set status = 'Released' where id = a.id;
    end loop;
  else
    v_old := array_position(v_list, o.status); v_new := array_position(v_list, p_status);
    if v_new is null then raise exception 'Unknown status %', p_status; end if;
    if v_new <= v_old then raise exception 'Order is already at "%"; choose a later stage', o.status; end if;
    if not exists (select 1 from public.export_order_items where export_order_id = p_order) then
      raise exception 'Add at least one commodity line before confirming the order'; end if;
    if v_new >= array_position(v_list, 'Stock Allocated') and o.dispatched_at is null then
      if exists (select 1 from public.export_order_items i where i.export_order_id = p_order and i.quantity_kg <> coalesce((
          select sum(sa.quantity_kg) from public.stock_allocations sa where sa.export_order_item_id = i.id and sa.status = 'Reserved'), 0)) then
        raise exception 'Allocate stock for the full ordered quantity before moving to "%"', p_status; end if;
    end if;
    if v_new >= array_position(v_list, 'Ready for Dispatch') and o.dispatched_at is null then
      select string_agg(d, ', ') into v_missing from public.required_documents(p_order) d
      where not exists (select 1 from public.shipment_documents sd where sd.export_order_id = p_order and sd.doc_type = d);
      if v_missing is not null then raise exception 'Required export documents are missing: %', v_missing; end if;
    end if;
    if v_new >= array_position(v_list, 'Dispatched') and o.dispatched_at is null then
      for a in select sa.id, sa.batch_id, sa.quantity_kg, b.unit_cost, b.commodity_id, b.warehouse_id
               from public.stock_allocations sa join public.export_order_items i on i.id = sa.export_order_item_id
               join public.inventory_batches b on b.id = sa.batch_id
               where i.export_order_id = p_order and sa.status = 'Reserved' order by sa.created_at for update of b loop
        update public.inventory_batches set quantity_kg = quantity_kg - a.quantity_kg, reserved_kg = reserved_kg - a.quantity_kg,
          status = case when quantity_kg - a.quantity_kg = 0 then 'Depleted' else 'Available' end where id = a.batch_id;
        update public.stock_allocations set status = 'Dispatched' where id = a.id;
        insert into public.inventory_movements (batch_id, commodity_id, warehouse_id, movement_type, quantity_kg, unit_cost, reference_type, reference_id, reason, movement_date, created_by)
        values (a.batch_id, a.commodity_id, a.warehouse_id, 'Export Dispatch', -a.quantity_kg, a.unit_cost, 'Export Order', p_order, 'Dispatched on ' || o.order_number, p_time::date, auth.uid());
        v_cogs := v_cogs + round(a.quantity_kg * a.unit_cost, 2);
      end loop;
      if v_cogs > 0 then
        perform public._post_journal(p_time::date, 'Cost of goods dispatched on ' || o.order_number, 'Export Dispatch', p_order, jsonb_build_array(
          jsonb_build_object('code', '5000', 'debit', v_cogs), jsonb_build_object('code', '1200', 'credit', v_cogs)));
      end if;
      update public.export_orders set dispatched_at = p_time where id = p_order;
      update public.shipments set export_date = coalesce(export_date, p_time::date) where export_order_id = p_order;
    end if;
    if v_new >= array_position(v_list, 'Delivered') then
      update public.shipments set delivered_date = coalesce(delivered_date, p_time::date) where export_order_id = p_order;
    end if;
  end if;
  update public.export_orders set status = p_status where id = p_order;
  insert into public.shipment_events (export_order_id, status, note, event_time, created_by)
  values (p_order, p_status, coalesce(p_note, ''), p_time, auth.uid());
end $$;

create or replace function public.generate_export_invoice(p_order uuid, p_date date default current_date, p_due date default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare o public.export_orders; v_total numeric; v_terms int; v_je uuid; v_id uuid; v_no text;
begin
  perform public.require_perm(array['exports','accounting'], 'edit');
  select * into o from public.export_orders where id = p_order for update;
  if o.id is null then raise exception 'Export order not found'; end if;
  if o.status in ('Draft','Cancelled') then raise exception 'Confirm the order before generating its invoice'; end if;
  if exists (select 1 from public.invoices where export_order_id = p_order and status <> 'Void') then
    raise exception 'An invoice already exists for this order'; end if;
  select coalesce(sum(amount), 0) into v_total from public.export_order_items where export_order_id = p_order;
  if v_total <= 0 then raise exception 'The order has no value to invoice'; end if;
  select payment_terms_days into v_terms from public.customers where id = o.customer_id;
  v_no := public.next_doc_number('sales_invoice');
  v_je := public._post_journal(p_date, 'Export invoice ' || v_no || ' (' || o.currency_code || ' ' || v_total || ' @ ' || o.exchange_rate || ')',
    'Export Invoice', p_order, jsonb_build_array(
      jsonb_build_object('code', '1100', 'debit', round(v_total * o.exchange_rate, 2)),
      jsonb_build_object('code', '4000', 'credit', round(v_total * o.exchange_rate, 2))));
  insert into public.invoices (invoice_number, type, customer_id, export_order_id, invoice_date, due_date, currency_code, exchange_rate, total, journal_entry_id, created_by)
  values (v_no, 'Sales', o.customer_id, p_order, p_date, coalesce(p_due, p_date + coalesce(v_terms, 30)), o.currency_code, o.exchange_rate, v_total, v_je, auth.uid())
  returning id into v_id;
  insert into public.invoice_items (invoice_id, commodity_id, description, quantity_kg, rate, amount)
  select v_id, i.commodity_id, c.name || case when i.grade <> '' then ' - ' || i.grade else '' end, i.quantity_kg, i.price_per_kg, i.amount
  from public.export_order_items i join public.commodities c on c.id = i.commodity_id where i.export_order_id = p_order;
  return v_id;
end $$;

create or replace function public.record_customer_payment(p_invoice uuid, p_amount numeric, p_rate numeric, p_date date, p_bank uuid,
  p_method text default 'Bank Transfer', p_reference text default '')
returns uuid language plpgsql security definer set search_path = public as $$
declare v_inv public.invoices; v_recv numeric; v_ar numeric; v_fx numeric; v_je uuid; v_id uuid; v_no text;
begin
  perform public.require_perm(array['accounting'], 'edit');
  select * into v_inv from public.invoices where id = p_invoice and type = 'Sales' for update;
  if v_inv.id is null then raise exception 'Customer invoice not found'; end if;
  if v_inv.status = 'Void' then raise exception 'This invoice is void'; end if;
  p_amount := round(p_amount, 2);
  if p_amount <= 0 or p_amount > v_inv.total - v_inv.paid then raise exception 'Payment must be between 0 and the outstanding balance of % %', v_inv.currency_code, v_inv.total - v_inv.paid; end if;
  if coalesce(p_rate, 0) <= 0 then raise exception 'Enter the exchange rate on the payment date'; end if;
  v_recv := round(p_amount * p_rate, 2); v_ar := round(p_amount * v_inv.exchange_rate, 2); v_fx := v_recv - v_ar;
  v_no := public.next_doc_number('receipt');
  v_je := public._post_journal(p_date, 'Receipt ' || v_no || ' against ' || v_inv.invoice_number || ' (' || v_inv.currency_code || ' ' || p_amount || ' @ ' || p_rate || ')',
    'Customer Payment', p_invoice, jsonb_build_array(
      jsonb_build_object('account_id', public._bank_gl(p_bank), 'debit', v_recv),
      jsonb_build_object('code', '1100', 'credit', v_ar),
      jsonb_build_object('code', '4900', 'credit', greatest(v_fx, 0), 'debit', greatest(-v_fx, 0), 'memo', 'Realized exchange difference')));
  insert into public.customer_payments (receipt_number, customer_id, invoice_id, payment_date, amount, currency_code, exchange_rate, amount_pkr, fx_gain_loss, bank_account_id, method, reference, journal_entry_id, created_by)
  values (v_no, v_inv.customer_id, p_invoice, p_date, p_amount, v_inv.currency_code, p_rate, v_recv, v_fx, p_bank, coalesce(p_method, ''), coalesce(p_reference, ''), v_je, auth.uid())
  returning id into v_id;
  update public.invoices set paid = paid + p_amount,
    status = case when paid + p_amount >= total then 'Paid' else 'Partially Paid' end where id = p_invoice;
  return v_id;
end $$;

create or replace function public.add_shipment_expense(p_order uuid, p_category text, p_description text, p_amount numeric, p_date date, p_bank uuid)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_code text; v_je uuid; v_id uuid; v_no text;
begin
  perform public.require_perm(array['exports','accounting'], 'edit');
  select order_number into v_no from public.export_orders where id = p_order;
  if v_no is null then raise exception 'Export order not found'; end if;
  v_code := case p_category when 'Packaging' then '6130' when 'Transportation' then '6100' when 'Freight' then '6140'
    when 'Customs & Clearance' then '6150' when 'Documentation' then '6160' when 'Other' then '6190' end;
  if v_code is null then raise exception 'Unknown expense category'; end if;
  if coalesce(p_amount, 0) <= 0 then raise exception 'Amount must be greater than zero'; end if;
  v_je := public._post_journal(p_date, p_category || ' for ' || v_no || case when coalesce(p_description, '') <> '' then ': ' || p_description else '' end,
    'Shipment Expense', p_order, jsonb_build_array(
      jsonb_build_object('code', v_code, 'debit', p_amount), jsonb_build_object('account_id', public._bank_gl(p_bank), 'credit', p_amount)));
  insert into public.shipment_expenses (export_order_id, category, description, amount, expense_date, bank_account_id, journal_entry_id, created_by)
  values (p_order, p_category, coalesce(p_description, ''), round(p_amount, 2), p_date, p_bank, v_je, auth.uid()) returning id into v_id;
  return v_id;
end $$;

-- ================= ACCOUNTING =================
create or replace function public.record_expense(p_account uuid, p_amount numeric, p_date date, p_bank uuid, p_description text default '', p_payee text default '')
returns uuid language plpgsql security definer set search_path = public as $$
declare v_type text; v_je uuid; v_id uuid; v_no text;
begin
  perform public.require_perm(array['accounting'], 'edit');
  select type into v_type from public.chart_of_accounts where id = p_account;
  if v_type is null or v_type not in ('Operating Expense','Cost of Goods Sold') then raise exception 'Choose an expense account'; end if;
  if coalesce(p_amount, 0) <= 0 then raise exception 'Amount must be greater than zero'; end if;
  v_no := public.next_doc_number('expense');
  v_je := public._post_journal(p_date, 'Expense ' || v_no || case when coalesce(p_description, '') <> '' then ': ' || p_description else '' end, 'Expense', null, jsonb_build_array(
    jsonb_build_object('account_id', p_account, 'debit', p_amount), jsonb_build_object('account_id', public._bank_gl(p_bank), 'credit', p_amount)));
  insert into public.expenses (expense_number, expense_date, account_id, description, payee, amount, bank_account_id, journal_entry_id, created_by)
  values (v_no, p_date, p_account, coalesce(p_description, ''), coalesce(p_payee, ''), round(p_amount, 2), p_bank, v_je, auth.uid()) returning id into v_id;
  return v_id;
end $$;

create or replace function public.create_journal_entry(p_date date, p_description text, p_lines jsonb)
returns uuid language plpgsql security definer set search_path = public as $$
begin
  perform public.require_perm(array['accounting'], 'edit');
  if coalesce(trim(p_description), '') = '' then raise exception 'A description is required'; end if;
  return public._post_journal(p_date, p_description, 'Manual', null, p_lines);
end $$;

create or replace function public.reverse_journal_entry(p_id uuid, p_date date default current_date)
returns uuid language plpgsql security definer set search_path = public as $$
declare e public.journal_entries; v_new uuid;
begin
  perform public.require_perm(array['accounting'], 'edit');
  select * into e from public.journal_entries where id = p_id for update;
  if e.id is null then raise exception 'Journal entry not found'; end if;
  if e.status = 'Reversed' then raise exception 'This entry has already been reversed'; end if;
  if e.reference_type not in ('Manual','Bank Deposit','Bank Withdrawal','Bank Transfer') then
    raise exception 'Entries created by % are reversed from the document they belong to, not from the journal', lower(e.reference_type); end if;
  insert into public.journal_entries (entry_number, entry_date, description, reference_type, reference_id, reversal_of, created_by)
  values (public.next_doc_number('journal'), p_date, 'Reversal of ' || e.entry_number || ': ' || e.description, 'Reversal', e.id, e.id, auth.uid())
  returning id into v_new;
  insert into public.journal_entry_lines (journal_entry_id, account_id, debit, credit, memo)
  select v_new, account_id, credit, debit, memo from public.journal_entry_lines where journal_entry_id = p_id;
  update public.journal_entries set status = 'Reversed' where id = p_id;
  return v_new;
end $$;

create or replace function public.bank_transaction(p_type text, p_bank uuid, p_amount numeric, p_date date, p_description text default '',
  p_other_bank uuid default null, p_contra_account uuid default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_gl uuid := public._bank_gl(p_bank); v_other uuid;
begin
  perform public.require_perm(array['accounting'], 'edit');
  if coalesce(p_amount, 0) <= 0 then raise exception 'Amount must be greater than zero'; end if;
  if p_type = 'Transfer' then
    if p_other_bank is null or p_other_bank = p_bank then raise exception 'Choose a different destination account'; end if;
    v_other := public._bank_gl(p_other_bank);
    return public._post_journal(p_date, coalesce(nullif(p_description, ''), 'Transfer between accounts'), 'Bank Transfer', p_bank, jsonb_build_array(
      jsonb_build_object('account_id', v_other, 'debit', p_amount), jsonb_build_object('account_id', v_gl, 'credit', p_amount)));
  end if;
  if p_contra_account is null or not exists (select 1 from public.chart_of_accounts where id = p_contra_account) then
    raise exception 'Choose the account this money relates to'; end if;
  if p_type = 'Deposit' then
    return public._post_journal(p_date, coalesce(nullif(p_description, ''), 'Deposit'), 'Bank Deposit', p_bank, jsonb_build_array(
      jsonb_build_object('account_id', v_gl, 'debit', p_amount), jsonb_build_object('account_id', p_contra_account, 'credit', p_amount)));
  elsif p_type = 'Withdrawal' then
    return public._post_journal(p_date, coalesce(nullif(p_description, ''), 'Withdrawal'), 'Bank Withdrawal', p_bank, jsonb_build_array(
      jsonb_build_object('account_id', p_contra_account, 'debit', p_amount), jsonb_build_object('account_id', v_gl, 'credit', p_amount)));
  end if;
  raise exception 'Unsupported transaction type';
end $$;

create or replace function public.set_reconciled(p_line uuid, p_value boolean)
returns void language plpgsql security definer set search_path = public as $$
begin
  perform public.require_perm(array['accounting'], 'edit');
  update public.journal_entry_lines set reconciled = p_value where id = p_line;
end $$;

-- ================= HR / PAYROLL =================
create or replace function public.issue_employee_loan(p_employee uuid, p_type text, p_amount numeric, p_installment numeric, p_date date, p_bank uuid)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_name text; v_je uuid; v_id uuid;
begin
  perform public.require_perm(array['payroll'], 'edit');
  select full_name into v_name from public.employees where id = p_employee;
  if v_name is null then raise exception 'Employee not found'; end if;
  if coalesce(p_amount, 0) <= 0 or coalesce(p_installment, 0) <= 0 or p_installment > p_amount then
    raise exception 'Enter an amount and a monthly installment no larger than the amount'; end if;
  v_je := public._post_journal(p_date, p_type || ' issued to ' || v_name, 'Employee Loan', p_employee, jsonb_build_array(
    jsonb_build_object('code', '1300', 'debit', p_amount), jsonb_build_object('account_id', public._bank_gl(p_bank), 'credit', p_amount)));
  insert into public.employee_loans (employee_id, loan_type, amount, monthly_installment, balance, issue_date, journal_entry_id)
  values (p_employee, p_type, round(p_amount, 2), round(p_installment, 2), round(p_amount, 2), p_date, v_je) returning id into v_id;
  return v_id;
end $$;

create or replace function public._calc_payslip(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
declare s public.payroll; v_gross numeric; v_stat numeric := 0; v_break jsonb := '[]'::jsonb; r public.deduction_rules; v_base numeric; v_amt numeric;
begin
  select * into s from public.payroll where id = p_id;
  v_gross := greatest(s.basic + s.allowances + s.bonus + s.overtime_pay - s.absence_deduction, 0);
  for r in select * from public.deduction_rules where active order by name loop
    v_base := case when r.basis = 'gross' then v_gross else s.basic end;
    if v_base < r.min_salary then continue; end if;
    v_amt := round(case when r.calc_type = 'percent' then v_base * r.value / 100 else r.value end, 2);
    if v_amt <= 0 then continue; end if;
    v_stat := v_stat + v_amt;
    v_break := v_break || jsonb_build_object('name', r.name, 'amount', v_amt);
  end loop;
  update public.payroll set gross = v_gross, statutory_deductions = v_stat, breakdown = v_break,
    net = greatest(v_gross - v_stat - loan_deduction - other_deductions, 0) where id = p_id;
end $$;

create or replace function public.generate_payroll(p_month date)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_start date := date_trunc('month', p_month)::date; v_end date := (date_trunc('month', p_month) + interval '1 month - 1 day')::date;
  v_run public.payroll_runs; v_run_id uuid; e public.employees; v_work int; v_abs numeric; v_half numeric; v_ot numeric; v_unpaid numeric;
  v_loan numeric; v_per_day numeric; v_slip uuid; v_present numeric;
begin
  perform public.require_perm(array['payroll'], 'edit');
  perform set_config('app.rpc', 'on', true);
  select * into v_run from public.payroll_runs where period_month = v_start for update;
  if v_run.id is not null and v_run.status <> 'Draft' then raise exception 'Payroll for this month is already %', lower(v_run.status); end if;
  if v_run.id is null then
    insert into public.payroll_runs (run_number, period_month, status, created_by) values (public.next_doc_number('payroll'), v_start, 'Draft', auth.uid())
    returning id into v_run_id;
  else
    v_run_id := v_run.id;
    delete from public.payroll where payroll_run_id = v_run_id;
    update public.payroll_runs set created_at = now() where id = v_run_id;
  end if;
  select count(*) into v_work from generate_series(v_start, v_end, interval '1 day') d where extract(dow from d) <> 0;
  for e in select * from public.employees where status in ('Active','On Leave') and joining_date <= v_end order by employee_code loop
    select coalesce(sum((status = 'Absent')::int), 0), coalesce(sum((status = 'Half-day')::int), 0), coalesce(sum(overtime_hours), 0),
           coalesce(sum((status in ('Present','Late'))::int), 0)
      into v_abs, v_half, v_ot, v_present
      from public.attendance where employee_id = e.id and att_date between v_start and v_end;
    select coalesce(sum((select count(*) from generate_series(greatest(l.start_date, v_start), least(l.end_date, v_end), interval '1 day') d where extract(dow from d) <> 0)), 0)
      into v_unpaid from public.leaves l where l.employee_id = e.id and l.status = 'Approved' and l.leave_type = 'Unpaid'
      and l.start_date <= v_end and l.end_date >= v_start;
    select coalesce(sum(least(monthly_installment, balance)), 0) into v_loan from public.employee_loans where employee_id = e.id and balance > 0 and issue_date <= v_end;
    v_per_day := case when v_work > 0 then e.basic_salary / v_work else 0 end;
    insert into public.payroll (payroll_run_id, employee_id, working_days, present_days, absent_days, half_days, unpaid_leave_days, overtime_hours,
      basic, allowances, overtime_pay, absence_deduction, loan_deduction)
    values (v_run_id, e.id, v_work, v_present + v_half * 0.5, v_abs, v_half, v_unpaid, v_ot, e.basic_salary, e.allowances,
      round(v_ot * e.overtime_rate, 2), round(v_per_day * (v_abs + v_half * 0.5 + v_unpaid), 2), v_loan)
    returning id into v_slip;
    perform public._calc_payslip(v_slip);
  end loop;
  update public.payroll_runs r set total_gross = t.g, total_net = t.n, total_deductions = t.g - t.n
  from (select coalesce(sum(gross), 0) g, coalesce(sum(net), 0) n from public.payroll where payroll_run_id = v_run_id) t where r.id = v_run_id;
  return v_run_id;
end $$;

create or replace function public.update_payslip(p_id uuid, p_bonus numeric, p_other_deductions numeric)
returns void language plpgsql security definer set search_path = public as $$
declare v_run uuid; v_status text;
begin
  perform public.require_perm(array['payroll'], 'edit');
  select p.payroll_run_id, r.status into v_run, v_status from public.payroll p join public.payroll_runs r on r.id = p.payroll_run_id where p.id = p_id;
  if v_status is distinct from 'Draft' then raise exception 'Only draft payroll can be adjusted'; end if;
  if coalesce(p_bonus, 0) < 0 or coalesce(p_other_deductions, 0) < 0 then raise exception 'Amounts cannot be negative'; end if;
  update public.payroll set bonus = coalesce(p_bonus, 0), other_deductions = coalesce(p_other_deductions, 0) where id = p_id;
  perform public._calc_payslip(p_id);
  update public.payroll_runs r set total_gross = t.g, total_net = t.n, total_deductions = t.g - t.n
  from (select coalesce(sum(gross), 0) g, coalesce(sum(net), 0) n from public.payroll where payroll_run_id = v_run) t where r.id = v_run;
end $$;

create or replace function public.approve_payroll(p_run uuid)
returns void language plpgsql security definer set search_path = public as $$
declare r public.payroll_runs; t record; v_je uuid; v_end date;
begin
  perform public.require_perm(array['payroll'], 'edit');
  perform set_config('app.rpc', 'on', true);
  select * into r from public.payroll_runs where id = p_run for update;
  if r.id is null or r.status <> 'Draft' then raise exception 'Only draft payroll can be approved'; end if;
  v_end := (r.period_month + interval '1 month - 1 day')::date;
  select coalesce(sum(gross), 0) g, coalesce(sum(net), 0) n, coalesce(sum(statutory_deductions + other_deductions), 0) s, coalesce(sum(loan_deduction), 0) l
    into t from public.payroll where payroll_run_id = p_run;
  if t.g <= 0 then raise exception 'There is nothing to approve in this payroll'; end if;
  -- net can be floored at zero for an employee; book any difference as deductions payable
  v_je := public._post_journal(v_end, 'Payroll ' || r.run_number || ' for ' || to_char(r.period_month, 'Mon YYYY'), 'Payroll', p_run, jsonb_build_array(
    jsonb_build_object('code', '6000', 'debit', t.g, 'memo', 'Salaries and wages'),
    jsonb_build_object('code', '2200', 'credit', t.n, 'memo', 'Net salaries payable'),
    jsonb_build_object('code', '1300', 'credit', t.l, 'memo', 'Advance and loan recoveries'),
    jsonb_build_object('code', '2300', 'credit', t.g - t.n - t.l, 'memo', 'Statutory and other deductions')));
  update public.employee_loans l set balance = l.balance - least(l.monthly_installment, l.balance)
  where l.balance > 0 and l.issue_date <= v_end and l.created_at <= r.created_at
    and exists (select 1 from public.payroll p where p.payroll_run_id = p_run and p.employee_id = l.employee_id and p.loan_deduction > 0);
  update public.payroll_runs set status = 'Approved', approved_by = auth.uid(), approved_at = now(), accrual_journal_id = v_je,
    total_gross = t.g, total_net = t.n, total_deductions = t.g - t.n where id = p_run;
end $$;

create or replace function public.pay_payroll(p_run uuid, p_bank uuid, p_date date default current_date)
returns void language plpgsql security definer set search_path = public as $$
declare r public.payroll_runs; v_je uuid;
begin
  perform public.require_perm(array['payroll','accounting'], 'edit');
  perform set_config('app.rpc', 'on', true);
  select * into r from public.payroll_runs where id = p_run for update;
  if r.id is null or r.status <> 'Approved' then raise exception 'Payroll must be approved before it is paid'; end if;
  v_je := public._post_journal(p_date, 'Salary payment ' || r.run_number || ' for ' || to_char(r.period_month, 'Mon YYYY'), 'Payroll Payment', p_run, jsonb_build_array(
    jsonb_build_object('code', '2200', 'debit', r.total_net), jsonb_build_object('account_id', public._bank_gl(p_bank), 'credit', r.total_net)));
  update public.payroll set payment_status = 'Paid' where payroll_run_id = p_run;
  update public.payroll_runs set status = 'Paid', paid_date = p_date, bank_account_id = p_bank, payment_journal_id = v_je where id = p_run;
end $$;

-- ================= LOGISTICS =================
create or replace function public.complete_trip(p_trip uuid, p_received_by text default '', p_bank uuid default null, p_date date default current_date)
returns void language plpgsql security definer set search_path = public as $$
declare t public.transport_trips; v_je uuid;
begin
  perform public.require_perm(array['logistics'], 'edit');
  select * into t from public.transport_trips where id = p_trip for update;
  if t.id is null then raise exception 'Trip not found'; end if;
  if t.status = 'Cancelled' then raise exception 'This trip was cancelled'; end if;
  if t.paid then raise exception 'This trip has already been paid'; end if;
  if p_bank is not null and t.cost > 0 then
    -- procurement pickups settle the transport accrual raised at goods receipt; other trips are a direct expense
    v_je := public._post_journal(p_date, 'Transport cost for trip ' || t.trip_number, 'Transport Trip', p_trip, jsonb_build_array(
      jsonb_build_object('code', case when t.trip_type = 'Procurement Pickup' and t.goods_receipt_id is not null then '2100' else '6100' end, 'debit', t.cost),
      jsonb_build_object('account_id', public._bank_gl(p_bank), 'credit', t.cost)));
  end if;
  update public.transport_trips set status = 'Delivered', delivered_at = coalesce(delivered_at, p_date::timestamptz + interval '12 hours'),
    received_by = case when coalesce(p_received_by, '') <> '' then p_received_by else received_by end,
    paid = (v_je is not null), journal_entry_id = v_je where id = p_trip;
end $$;

-- ================= ACCESS / ADMIN =================
create or replace function public.my_access() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'user_id', auth.uid(),
    'full_name', (select full_name from public.profiles where id = auth.uid()),
    'email', (select email from public.profiles where id = auth.uid()),
    'roles', coalesce((select jsonb_agg(role) from public.user_roles where user_id = auth.uid()), '[]'::jsonb),
    'is_admin', public.is_admin(),
    'permissions', coalesce((select jsonb_object_agg(m, jsonb_build_object('view', public.has_perm(m, 'view'), 'edit', public.has_perm(m, 'edit')))
      from unnest(array['dashboard','commodities','procurement','inventory','processing','exports','crm','accounting','hr','payroll','logistics','reports','settings','audit']) m), '{}'::jsonb))
$$;

create or replace function public.admin_list_users() returns table (id uuid, full_name text, email text, created_at timestamptz, roles public.app_role[])
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Only administrators can manage users' using errcode = '42501'; end if;
  return query select p.id, p.full_name, p.email, p.created_at,
    coalesce((select array_agg(ur.role order by ur.role) from public.user_roles ur where ur.user_id = p.id), '{}')
  from public.profiles p order by p.created_at;
end $$;

-- ================= NOTIFICATIONS =================
create or replace function public.refresh_notifications() returns void
language plpgsql security definer set search_path = public as $$
begin
  create temp table _n (dedupe_key text, type text, module text, severity text, title text, message text, link text) on commit drop;

  insert into _n select 'low_stock:' || c.id, 'low_stock', 'inventory', 'warning', 'Low stock: ' || c.name,
      round(coalesce(s.q, 0)) || ' KG on hand, minimum is ' || round(c.min_stock_level) || ' KG', '/inventory'
    from public.commodities c left join (select commodity_id, sum(quantity_kg) q from public.inventory_batches group by 1) s on s.commodity_id = c.id
    where c.active and c.min_stock_level > 0 and coalesce(s.q, 0) < c.min_stock_level;

  insert into _n select 'holding:' || b.id, 'holding_time', 'inventory', 'warning', 'Holding time alert: batch ' || b.batch_number,
      c.name || ' (' || round(b.quantity_kg) || ' KG) ' || case when b.expiry_date < current_date then 'passed' else 'reaches' end || ' its holding limit on ' || to_char(b.expiry_date, 'DD Mon YYYY'), '/inventory'
    from public.inventory_batches b join public.commodities c on c.id = b.commodity_id
    where b.quantity_kg > 0 and b.expiry_date is not null and b.expiry_date <= current_date + 2;

  insert into _n select 'adjust:' || m.id, 'unusual_adjustment', 'inventory', 'warning', 'Unusual stock adjustment on batch ' || b.batch_number,
      m.movement_type || ' of ' || abs(m.quantity_kg) || ' KG: ' || m.reason, '/inventory'
    from public.inventory_movements m join public.inventory_batches b on b.id = m.batch_id
    where m.movement_type in ('Adjustment','Wastage','Damaged') and m.movement_date >= current_date - 30
      and (abs(m.quantity_kg) >= 100 or abs(m.quantity_kg) >= b.initial_kg * 0.2);

  insert into _n select 'ap_due:' || i.id, 'supplier_payment_due', 'accounting', case when i.due_date < current_date then 'critical' else 'warning' end,
      'Supplier payment ' || case when i.due_date < current_date then 'overdue' else 'due soon' end || ': ' || s.name,
      i.invoice_number || ' - PKR ' || to_char(i.total - i.paid, 'FM999,999,999,990') || ' due ' || to_char(i.due_date, 'DD Mon YYYY'), '/accounting'
    from public.invoices i join public.suppliers s on s.id = i.supplier_id
    where i.type = 'Purchase' and i.status in ('Unpaid','Partially Paid') and i.due_date <= current_date + 7;

  insert into _n select 'ar_overdue:' || i.id, 'customer_invoice_overdue', 'accounting', 'critical', 'Overdue invoice: ' || c.company_name,
      i.invoice_number || ' - ' || i.currency_code || ' ' || to_char(i.total - i.paid, 'FM999,999,999,990.00') || ' was due ' || to_char(i.due_date, 'DD Mon YYYY'), '/accounting'
    from public.invoices i join public.customers c on c.id = i.customer_id
    where i.type = 'Sales' and i.status in ('Unpaid','Partially Paid') and i.due_date < current_date;

  insert into _n select 'ship_upcoming:' || o.id, 'shipment_upcoming', 'exports', 'info', 'Upcoming shipment: ' || o.order_number,
      'Planned departure ' || to_char(s.etd, 'DD Mon YYYY') || ', currently "' || o.status || '"', '/exports/' || o.id
    from public.export_orders o join public.shipments s on s.export_order_id = o.id
    where o.dispatched_at is null and o.status not in ('Draft','Cancelled') and s.etd between current_date and current_date + 7;

  insert into _n select 'ship_delayed:' || o.id, 'shipment_delayed', 'exports', 'critical', 'Delayed shipment: ' || o.order_number,
      case when o.dispatched_at is null then 'Planned departure ' || to_char(s.etd, 'DD Mon YYYY') || ' has passed and the order is still "' || o.status || '"'
           else 'Expected arrival ' || to_char(s.eta, 'DD Mon YYYY') || ' has passed without delivery confirmation' end, '/exports/' || o.id
    from public.export_orders o join public.shipments s on s.export_order_id = o.id
    where o.status not in ('Draft','Cancelled','Delivered','Completed')
      and ((o.dispatched_at is null and s.etd < current_date) or (o.dispatched_at is not null and s.eta < current_date));

  insert into _n select 'docs:' || o.id, 'documents_pending', 'exports', 'warning', 'Export documents pending: ' || o.order_number,
      'Missing: ' || (select string_agg(d, ', ') from public.required_documents(o.id) d
        where not exists (select 1 from public.shipment_documents sd where sd.export_order_id = o.id and sd.doc_type = d)), '/exports/' || o.id
    from public.export_orders o
    where o.dispatched_at is null and o.status in ('Quality Approved','Packed','Documentation Pending')
      and exists (select 1 from public.required_documents(o.id) d
        where not exists (select 1 from public.shipment_documents sd where sd.export_order_id = o.id and sd.doc_type = d));

  insert into _n select 'qc:' || p.id, 'quality_issue', 'processing', 'critical', 'Quality issue: processing batch ' || p.batch_number,
      case when p.status = 'Rejected' then 'Batch failed quality inspection' else 'Yield of ' || p.yield_pct || '% is below 70%' end, '/processing'
    from public.processing_batches p
    where p.processing_date >= current_date - 30 and (p.status = 'Rejected' or (p.status = 'Completed' and p.yield_pct < 70));

  insert into _n select 'payroll_approval:' || r.id, 'payroll_pending_approval', 'payroll', 'warning', 'Payroll awaiting approval',
      to_char(r.period_month, 'Mon YYYY') || ' payroll (' || r.run_number || ') is still a draft', '/payroll/' || r.id
    from public.payroll_runs r where r.status = 'Draft';

  insert into _n select 'salary_due:' || r.id, 'salary_payment_due', 'payroll', 'warning', 'Salaries not yet paid',
      to_char(r.period_month, 'Mon YYYY') || ' payroll is approved - PKR ' || to_char(r.total_net, 'FM999,999,999,990') || ' to pay', '/payroll/' || r.id
    from public.payroll_runs r where r.status = 'Approved';

  delete from public.notifications n where not exists (select 1 from _n where _n.dedupe_key = n.dedupe_key);
  insert into public.notifications (dedupe_key, type, module, severity, title, message, link)
  select dedupe_key, type, module, severity, title, coalesce(message, ''), link from _n
  on conflict (dedupe_key) do update set severity = excluded.severity, title = excluded.title, message = excluded.message, link = excluded.link;
  drop table _n;
end $$;

create or replace function public.my_notifications() returns table (id uuid, type text, module text, severity text, title text, message text, link text, created_at timestamptz, is_read boolean)
language sql stable security definer set search_path = public as $$
  select n.id, n.type, n.module, n.severity, n.title, n.message, n.link, n.created_at,
    exists (select 1 from public.notification_reads r where r.notification_id = n.id and r.user_id = auth.uid())
  from public.notifications n
  where public.has_perm(n.module, 'view')
    and exists (select 1 from public.user_roles ur where ur.user_id = auth.uid()
      and coalesce((select np.enabled from public.notification_preferences np where np.role = ur.role and np.type = n.type), true))
  order by case n.severity when 'critical' then 0 when 'warning' then 1 else 2 end, n.created_at desc
$$;

-- execute rights: signed-in users only (each function checks the caller's permissions itself)
do $$
declare f record;
begin
  for f in select p.oid::regprocedure as sig, p.proname from pg_proc p join pg_namespace n on n.oid = p.pronamespace
           where n.nspname = 'public' and p.prokind = 'f' loop
    execute format('revoke execute on function %s from public, anon', f.sig);
    if left(f.proname, 1) = '_' or f.proname in ('audit_row','handle_new_user','init_export_order','guard_status','guard_journal','next_doc_number') then
      execute format('revoke execute on function %s from authenticated', f.sig);
      execute format('grant execute on function %s to service_role', f.sig);
    else
      execute format('grant execute on function %s to authenticated, service_role', f.sig);
    end if;
  end loop;
end $$;
