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
    update public.purchase_order_items set received_kg = received_kg + v_recv where id = v_item.id;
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
      b.grade, 'Processed', p_date, p_date + 365, p.approved_kg, p.approved_kg, v_unit, v_punit)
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

-- ============ DEMO TRANSACTIONS (run through the same workflow functions the app uses) ============
create function public._seed_receipt(p_date date, p_sup text, p_wh text, p_items jsonb, p_transport numeric) returns uuid
language plpgsql set search_path = public as $$
declare v_po uuid; x jsonb; v_items jsonb;
begin
  insert into purchase_orders (supplier_id, order_date, expected_date, status, notes)
  values ((select id from suppliers where code = p_sup), p_date - 3, p_date, 'Draft', 'Demo purchase order') returning id into v_po;
  for x in select * from jsonb_array_elements(p_items) loop
    insert into purchase_order_items (purchase_order_id, commodity_id, quantity_kg, rate_per_kg, grade)
    values (v_po, (select id from commodities where sku = x->>'sku'), (x->>'kg')::numeric, (x->>'rate')::numeric, 'A');
  end loop;
  perform set_po_status(v_po, 'Approved');
  select jsonb_agg(jsonb_build_object('po_item_id', i.id, 'received_kg', i.quantity_kg, 'rejected_kg', coalesce((x2->>'rej')::numeric, 0)))
    into v_items from purchase_order_items i join commodities c on c.id = i.commodity_id
    join jsonb_array_elements(p_items) x2 on x2->>'sku' = c.sku where i.purchase_order_id = v_po;
  return receive_goods(v_po, (select id from warehouses where code = p_wh), p_date, v_items, p_transport, 0, 'Demo goods receipt');
end $$;
create function public._seed_batch(p_grn uuid, p_sku text) returns uuid language sql set search_path = public as $$
  select b.id from inventory_batches b join commodities c on c.id = b.commodity_id
  where b.goods_receipt_id = p_grn and c.sku = p_sku and b.source_batch_id is null
$$;
create function public._seed_process(p_batch uuid, p_input numeric, p_date date, p_output numeric, p_rej numeric, p_cost numeric, p_pack text) returns uuid
language plpgsql set search_path = public as $$
declare v_id uuid; v_out uuid;
begin
  v_id := start_processing(p_batch, p_input, p_date, null, 'Demo processing batch');
  perform complete_processing(v_id, p_output, p_rej, p_pack, p_cost);
  perform submit_inspection(v_id, 'Passed', 'Zeeshan Haider',
    (select jsonb_agg(jsonb_build_object('item', name, 'pass', true, 'note', '') order by sort_order) from qc_checklist_items), 'Meets export specification', p_date + 2);
  select output_batch_id into v_out from processing_batches where id = v_id;
  return v_out;
end $$;
create function public._seed_order(p_date date, p_cust text, p_cur text, p_rate numeric, p_items jsonb, p_method text, p_dest_port text, p_etd date, p_eta date, p_pack text) returns uuid
language plpgsql set search_path = public as $$
declare v_o uuid; x jsonb; v_c customers;
begin
  select * into v_c from customers where code = p_cust;
  insert into export_orders (customer_id, destination_country_id, order_date, currency_code, exchange_rate, status, payment_terms, notes)
  values (v_c.id, v_c.country_id, p_date, p_cur, p_rate, 'Draft', 'TT ' || v_c.payment_terms_days || ' days from invoice', 'Demo export order') returning id into v_o;
  for x in select * from jsonb_array_elements(p_items) loop
    insert into export_order_items (export_order_id, commodity_id, grade, quantity_kg, price_per_kg, packaging)
    values (v_o, (select id from commodities where sku = x->>'sku'), 'A', (x->>'kg')::numeric, (x->>'price')::numeric, p_pack);
  end loop;
  update shipments set export_port = case when p_method = 'Air' then 'Jinnah International Airport, Karachi' else 'Port Qasim, Karachi' end,
    destination_port = p_dest_port, shipping_method = p_method,
    freight_forwarder = case when p_method = 'Air' then 'Indus Global Freight Forwarders' else 'Arabian Sea Logistics' end,
    shipping_company = case when p_method = 'Air' then 'Demo Air Cargo' else 'Demo Ocean Line' end,
    container_no = case when p_method = 'Sea' then 'DEMU' || (1000000 + (extract(doy from p_date)::int * 7919) % 8999999)::text else '' end,
    awb_bl_no = case when p_method = 'Air' then 'AWB-000-' else 'BL-DEMO-' end || to_char(p_date, 'YYMMDD'),
    packaging_info = p_pack, etd = p_etd, eta = p_eta where export_order_id = v_o;
  perform set_export_status(v_o, 'Order Confirmed', 'Purchase order received from buyer', p_date::timestamptz + interval '9 hours 30 minutes');
  return v_o;
end $$;
create function public._seed_alloc(p_order uuid, p_sku text, p_batch uuid, p_kg numeric) returns void language plpgsql set search_path = public as $$
begin
  perform allocate_stock((select i.id from export_order_items i join commodities c on c.id = i.commodity_id where i.export_order_id = p_order and c.sku = p_sku), p_batch, p_kg);
end $$;
create function public._seed_docs(p_order uuid, p_types text[] default null) returns void language sql set search_path = public as $$
  insert into shipment_documents (export_order_id, doc_type, file_name, file_path)
  select p_order, d, 'Demo record - no file attached', null from required_documents(p_order) d where p_types is null or d = any(p_types)
$$;
create function public._seed_advance(p_order uuid, p_statuses text[], p_days numeric[]) returns void language plpgsql set search_path = public as $$
declare i int; v_date date;
begin
  select order_date into v_date from export_orders where id = p_order;
  for i in 1..array_length(p_statuses, 1) loop
    perform set_export_status(p_order, p_statuses[i], '', v_date::timestamptz + (p_days[i] || ' days')::interval + interval '10 hours' + (i || ' minutes')::interval);
  end loop;
end $$;
create function public._seed_costs(p_order uuid, p_date date, p_pack numeric, p_freight numeric, p_customs numeric, p_docs numeric) returns void language plpgsql set search_path = public as $$
declare v_bank uuid := (select id from bank_accounts where name = 'HBL Current Account');
begin
  perform add_shipment_expense(p_order, 'Packaging', 'Crates, ice packs and cartons', p_pack, p_date - 1, v_bank);
  perform add_shipment_expense(p_order, 'Freight', 'Freight charges', p_freight, p_date, v_bank);
  perform add_shipment_expense(p_order, 'Customs & Clearance', 'Clearing agent and terminal charges', p_customs, p_date, v_bank);
  perform add_shipment_expense(p_order, 'Documentation', 'Certificates and courier', p_docs, p_date, v_bank);
end $$;
create function public._seed_pay_bill(p_grn uuid, p_date date, p_frac numeric) returns void language plpgsql set search_path = public as $$
declare v_inv invoices;
begin
  select * into v_inv from invoices where goods_receipt_id = p_grn;
  perform record_supplier_payment(v_inv.id, round(v_inv.total * p_frac), p_date, (select id from bank_accounts where name = 'HBL Current Account'), 'Bank Transfer', 'Demo payment');
end $$;
create function public._seed_collect(p_order uuid, p_inv_date date, p_pay_date date, p_rate numeric, p_frac numeric) returns void language plpgsql set search_path = public as $$
declare v_inv uuid; v_total numeric; v_usd uuid := (select id from bank_accounts where name = 'Export Proceeds (USD)'); v_hbl uuid := (select id from bank_accounts where name = 'HBL Current Account');
begin
  v_inv := generate_export_invoice(p_order, p_inv_date, null);
  if p_pay_date is null then return; end if;
  select total into v_total from invoices where id = v_inv;
  perform record_customer_payment(v_inv, round(v_total * p_frac, 2), p_rate, p_pay_date, v_usd, 'Telegraphic Transfer (TT)', 'Demo remittance');
  perform bank_transaction('Transfer', v_usd, round(v_total * p_frac * p_rate * 0.95, -3), p_pay_date + 2, 'Export proceeds converted and moved to HBL current account', v_hbl, null);
end $$;

create or replace function public.load_demo_records() returns trigger language plpgsql security definer set search_path = public as $$
declare
  hbl uuid := (select id from public.bank_accounts where name = 'HBL Current Account');
  g1 uuid; g2 uuid; g3 uuid; g4 uuid; g5 uuid; g6 uuid; g7 uuid; g8 uuid; g9 uuid; g10 uuid; g11 uuid; g12 uuid; g13 uuid; g14 uuid; g15 uuid;
  tp1 uuid; ws1 uuid; cf1 uuid; tp2 uuid; ws2 uuid; v_prc uuid;
  e1 uuid; e2 uuid; e3 uuid; e4 uuid; e5 uuid; e6 uuid; e7 uuid; e8 uuid; e9 uuid; e10 uuid;
  air text[] := array['Stock Allocated','Quality Approved','Packed','Documentation Pending','Ready for Dispatch','Dispatched','In Transit','Customs Clearance','Delivered','Completed'];
  m int; v_run uuid; v_po uuid; v_d date;
begin
  perform set_config('app.rpc', 'on', true);
-- ============ REFERENCE DATA ============
insert into public.role_permissions (role, module, can_view, can_edit)
select r::public.app_role, m, true, false from unnest(array['managing_director']) r,
  unnest(array['dashboard','commodities','procurement','inventory','processing','exports','crm','accounting','hr','payroll','logistics','reports','audit']) m;
insert into public.role_permissions (role, module, can_view, can_edit) values
  ('accounts_manager','dashboard',true,false),('accounts_manager','accounting',true,true),('accounts_manager','payroll',true,true),
  ('accounts_manager','reports',true,false),('accounts_manager','procurement',true,false),('accounts_manager','exports',true,false),
  ('accounts_manager','crm',true,false),('accounts_manager','commodities',true,false),('accounts_manager','inventory',true,false),
  ('procurement_manager','dashboard',true,false),('procurement_manager','procurement',true,true),('procurement_manager','commodities',true,true),
  ('procurement_manager','inventory',true,false),('procurement_manager','logistics',true,true),('procurement_manager','reports',true,false),
  ('warehouse_manager','dashboard',true,false),('warehouse_manager','inventory',true,true),('warehouse_manager','processing',true,true),
  ('warehouse_manager','commodities',true,false),('warehouse_manager','procurement',true,false),('warehouse_manager','logistics',true,true),
  ('warehouse_manager','exports',true,false),('warehouse_manager','reports',true,false),
  ('export_manager','dashboard',true,false),('export_manager','exports',true,true),('export_manager','crm',true,false),
  ('export_manager','inventory',true,false),('export_manager','processing',true,true),('export_manager','commodities',true,false),
  ('export_manager','logistics',true,true),('export_manager','reports',true,false),
  ('hr_manager','dashboard',true,false),('hr_manager','hr',true,true),('hr_manager','payroll',true,true),('hr_manager','reports',true,false),
  ('sales_manager','dashboard',true,false),('sales_manager','crm',true,true),('sales_manager','exports',true,false),
  ('sales_manager','commodities',true,false),('sales_manager','inventory',true,false),('sales_manager','reports',true,false),
  ('staff','dashboard',true,false),('staff','commodities',true,false),('staff','inventory',true,false),('staff','logistics',true,false);

insert into public.company_settings (id, name, tagline, address, phone, email, ntn, base_currency, demo_mode) values
  (1, 'SeaTrade Exports (Pvt.) Ltd.', 'Complete Control Over Your Seafood Export Business.', 'Plot 14, Fish Harbour Road, West Wharf, Karachi, Pakistan', '+92 21 5550 0100', 'info@seatrade-demo.example', '0000000-0', 'PKR', true);
insert into public.financial_years (name, start_date, end_date, is_current) values
  ('FY 2025-26', '2025-07-01', '2026-06-30', false), ('FY 2026-27', '2026-07-01', '2027-06-30', true);
insert into public.currencies (code, name, symbol, is_base) values
  ('PKR','Pakistani Rupee','Rs',true),('USD','US Dollar','$',false),('AED','UAE Dirham','AED',false),('CNY','Chinese Yuan','¥',false),('KRW','South Korean Won','₩',false),('EUR','Euro','€',false);
insert into public.exchange_rates (currency_code, rate_date, rate)
select 'USD', make_date(2026, m::int, 1), r from unnest(array[279.2,279.6,280.1,280.6,281.0,281.4,281.7,282.0,281.6,281.8,282.6,283.0]) with ordinality t(r, m);
insert into public.exchange_rates (currency_code, rate_date, rate)
select 'AED', make_date(2026, m::int, 1), r from unnest(array[76.0,76.1,76.3,76.4,76.5,76.6,76.7,76.8,76.7,76.7,76.9,77.1]) with ordinality t(r, m);
insert into public.exchange_rates (currency_code, rate_date, rate) values
  ('USD','2026-12-28',283.4),('AED','2026-12-28',77.2),('CNY','2026-12-28',40.1),('KRW','2026-12-28',0.196),('EUR','2026-12-28',318.5);
insert into public.countries (name, code) values ('Pakistan','PK'),('South Korea','KR'),('United Arab Emirates','AE'),('China','CN'),('Japan','JP'),('Singapore','SG'),('Malaysia','MY'),('Thailand','TH'),('Vietnam','VN'),('Saudi Arabia','SA');
insert into public.units (name, abbreviation) values ('Kilogram','KG'),('Metric Ton','MT'),('Box','BOX'),('Crate','CRT'),('Piece','PC');
insert into public.departments (name) values ('Administration'),('Procurement'),('Warehouse'),('Processing'),('Export Operations'),('Accounts'),('Sales'),('Logistics');
insert into public.payment_methods (name) values ('Bank Transfer'),('Telegraphic Transfer (TT)'),('Letter of Credit'),('Cheque'),('Cash');
insert into public.deduction_rules (name, calc_type, basis, value, min_salary) values
  ('EOBI employee contribution (sample rate)', 'fixed', 'basic', 400, 0),
  ('Income tax withholding (sample rate)', 'percent', 'gross', 2.5, 100000);
insert into public.doc_sequences (doc_type, label, prefix, next_number, padding) values
  ('po','Purchase orders','PO-',1,4),('grn','Goods received notes','GRN-',1,4),('batch','Inventory batches','B-',1,5),('journal','Journal entries','JV-',1,5),
  ('supplier_bill','Supplier bills','BILL-',1,4),('supplier_payment','Supplier payments','PAY-',1,4),('sales_invoice','Export invoices','INV-',1,4),
  ('receipt','Customer receipts','RCT-',1,4),('expense','Expenses','EXP-',1,4),('export_order','Export orders','EO-',1,4),('shipment','Shipments','SHP-',1,4),
  ('processing','Processing batches','PRC-',1,4),('inspection','Quality inspections','QC-',1,4),('payroll','Payroll runs','PR-',1,3),
  ('trip','Transport trips','TRIP-',1,4),('supplier','Suppliers','SUP-',1,4),('customer','Customers','CUS-',1,4),('employee','Employees','EMP-',1,4);
insert into public.warehouses (code, name, location, warehouse_type, capacity_kg) values
  ('KHI-01','Fish Harbour Live Holding','Karachi Fish Harbour, West Wharf','Live Holding Tanks',8000),
  ('KHI-02','Korangi Processing & Cold Store','Korangi Industrial Area, Karachi','Processing Plant / Cold Storage',25000),
  ('PQA-01','Port Qasim Export Hub','Port Qasim, Karachi','Export Cold Storage',15000);
insert into public.commodity_grades (attribute, value, applies_to, sort_order) values
  ('Species','Scylla serrata (Mud Crab)','Crab',1),('Species','Portunus pelagicus (Blue Swimming Crab)','Crab',2),('Species','Portunus sanguinolentus (Three-Spot Crab)','Crab',3),
  ('Weight category','300-500 g','Crab',1),('Weight category','500-700 g','Crab',2),('Weight category','700 g - 1 kg','Crab',3),('Weight category','1 kg+','Crab',4),
  ('Size','Medium','Crab',1),('Size','Large','Crab',2),('Size','XL','Crab',3),('Size','XXL','Crab',4),
  ('Grade','A','All',1),('Grade','B','All',2),('Grade','C','All',3),
  ('Condition','Live','All',1),('Condition','Chilled','All',2),('Condition','Frozen','All',3),('Condition','Processed','All',4),
  ('Quality classification','Full meat / hard shell','Crab',1),('Quality classification','Female with roe','Crab',2),('Quality classification','Soft shell / water crab','Crab',3);
insert into public.commodities (sku, name, category, description, purchase_price, selling_price, selling_currency, grade, species, weight_category, size, condition, quality_class, quality_specs, storage_requirements, min_stock_level, holding_days) values
  ('MC-LIVE','Mud Crab (Live)','Crab','Live mud crab for air freight export',2600,23,'USD','A','Scylla serrata (Mud Crab)','500-700 g','Large','Live','Full meat / hard shell','Active, all limbs intact, hard shell, no ammonia odour','Humid holding at 16-20°C, packed in ventilated crates',500,7),
  ('BSC-LIVE','Blue Swimming Crab','Crab','Blue swimming crab, chilled whole',1150,9.5,'USD','A','Portunus pelagicus (Blue Swimming Crab)','300-500 g','Medium','Chilled','Full meat / hard shell','Fresh sea odour, intact carapace, no black spots','Chilled on ice at 0-4°C',800,7),
  ('LOB-FRZ','Spiny Lobster (Whole, Frozen)','Lobster','Whole spiny lobster, blast frozen',4600,31,'USD','A','','','Large','Frozen','','Intact tail and antennae, glazing under 10%','Frozen at -18°C or below',150,365),
  ('TP-IQF','Tiger Prawn (IQF)','Prawn','Black tiger prawn, head-on, individually quick frozen',2850,19,'USD','A','','','16/20','Frozen','','No melanosis, uniform count per kg','Frozen at -18°C or below',500,365),
  ('WS-BLK','White Shrimp (Block Frozen)','Shrimp','White shrimp, headless shell-on, block frozen',1320,10.5,'USD','B','','','31/40','Frozen','','Firm texture, no discolouration','Frozen at -18°C or below',1000,365),
  ('CF-WHL','Cuttlefish (Whole Cleaned)','Other Seafood','Whole cleaned cuttlefish, frozen',880,7.5,'USD','B','','','','Frozen','','Clean white mantle, ink sac removed','Frozen at -18°C or below',300,365);
insert into public.document_requirements (doc_type, commodity_category, country_id) values
  ('Commercial Invoice', null, null),('Packing List', null, null),('Certificate of Origin', null, null),('Health Certificate', null, null),
  ('Bill of Lading / Airway Bill', null, null),('Customs Goods Declaration', null, null),
  ('Live Aquatic Animal Quarantine Certificate', 'Crab', (select id from public.countries where name = 'South Korea')),
  ('Importer Registration Certificate', null, (select id from public.countries where name = 'China')),
  ('Halal Certificate', null, (select id from public.countries where name = 'United Arab Emirates'));
insert into public.qc_checklist_items (name, description, sort_order) values
  ('Temperature within range','Core temperature recorded and within specification',1),('Appearance and odour','No discolouration, off odours or foreign matter',2),
  ('Size and grade conformity','Count, size and grade match the order specification',3),('Net weight verification','Random cartons weighed against declared net weight',4),
  ('Packaging and labelling','Cartons sealed, labelled with batch number and dates',5);

insert into public.chart_of_accounts (code, name, type, is_system) values
  ('1000','Cash in Hand','Asset',true),('1010','HBL Current Account','Asset',true),('1020','Meezan Bank Current Account','Asset',true),('1030','Export Proceeds Account (USD)','Asset',true),
  ('1100','Accounts Receivable - Export Customers','Asset',true),('1200','Inventory','Asset',true),('1300','Employee Advances and Loans','Asset',true),('1500','Plant and Equipment','Asset',false),
  ('2000','Accounts Payable - Suppliers','Liability',true),('2100','Accrued Expenses','Liability',true),('2200','Salaries Payable','Liability',true),('2300','Payroll Deductions Payable','Liability',true),
  ('3000','Owner''s Capital','Equity',true),('3100','Retained Earnings','Equity',false),
  ('4000','Export Sales Revenue','Revenue',true),('4100','Local Sales Revenue','Revenue',false),('4900','Realized Exchange Gain / (Loss)','Revenue',true),
  ('5000','Cost of Goods Sold','Cost of Goods Sold',true),('5100','Inventory Wastage and Damage','Cost of Goods Sold',true),
  ('6000','Salaries and Wages','Operating Expense',true),('6100','Transportation','Operating Expense',true),('6110','Electricity','Operating Expense',false),
  ('6120','Warehouse Rent','Operating Expense',false),('6130','Packaging','Operating Expense',true),('6140','Freight Charges','Operating Expense',true),
  ('6150','Customs and Clearance Charges','Operating Expense',true),('6160','Export Documentation','Operating Expense',true),('6170','Administrative Expenses','Operating Expense',false),
  ('6180','Processing Costs Written Off','Operating Expense',true),('6190','Miscellaneous Expenses','Operating Expense',true),('6200','Bank Charges','Operating Expense',false);
insert into public.bank_accounts (name, bank_name, account_number, account_type, currency_code, account_id) values
  ('Cash in Hand','','', 'Cash','PKR', public.acct('1000')),
  ('HBL Current Account','Habib Bank Limited (demo)','0000-11112222-01','Bank','PKR', public.acct('1010')),
  ('Meezan Current Account','Meezan Bank (demo)','0000-33334444-01','Bank','PKR', public.acct('1020')),
  ('Export Proceeds (USD)','Habib Bank Limited (demo)','0000-55556666-USD','Bank','USD', public.acct('1030'));

insert into public.suppliers (code, name, contact_person, phone, email, location, address, category, payment_terms_days, notes) values
  ('SUP-0001','Al-Bahar Fisheries','Haji Abdul Karim','+92 300 5550101','albahar@demo.example','Karachi Fish Harbour','Jetty 3, Karachi Fish Harbour','Boat Owner',15,'Fictional demo record'),
  ('SUP-0002','Keti Bandar Crab Collectors','Ghulam Mustafa','+92 301 5550102','ketibandar@demo.example','Keti Bandar, Thatta','Main Bazaar, Keti Bandar','Collector',15,'Fictional demo record'),
  ('SUP-0003','Ibrahim Hyderi Seafood Traders','Muhammad Ibrahim','+92 302 5550103','ihtraders@demo.example','Ibrahim Hyderi, Karachi','Fishermen Colony, Ibrahim Hyderi','Trader',10,'Fictional demo record'),
  ('SUP-0004','Makran Coast Marine Supplies','Dad Rahim Baloch','+92 303 5550104','makran@demo.example','Gwadar, Balochistan','Fish Harbour Road, Gwadar','Boat Owner',20,'Fictional demo record'),
  ('SUP-0005','Pasni Lobster Cooperative','Naseer Ahmed','+92 304 5550105','pasni@demo.example','Pasni, Balochistan','Jetty Road, Pasni','Cooperative',20,'Fictional demo record'),
  ('SUP-0006','Sindh Delta Shrimp Farms','Aijaz Memon','+92 305 5550106','sinddelta@demo.example','Thatta, Sindh','Gharo Link Road, Thatta','Aquaculture Farm',15,'Fictional demo record'),
  ('SUP-0007','Rehri Goth Mud Crab Suppliers','Abdul Sattar','+92 306 5550107','rehri@demo.example','Rehri Goth, Karachi','Coastal Belt, Rehri Goth','Collector',7,'Fictional demo record'),
  ('SUP-0008','Ormara Deep Sea Catch','Yar Muhammad','+92 307 5550108','ormara@demo.example','Ormara, Balochistan','Harbour Area, Ormara','Boat Owner',20,'Fictional demo record'),
  ('SUP-0009','Shah Bandar Prawn Traders','Qadir Bux','+92 308 5550109','shahbandar@demo.example','Shah Bandar, Sujawal','Creek Side, Shah Bandar','Trader',15,'Fictional demo record'),
  ('SUP-0010','Jiwani Marine Products','Abdul Wahid','+92 309 5550110','jiwani@demo.example','Jiwani, Balochistan','Bandar Road, Jiwani','Boat Owner',20,'Fictional demo record');
insert into public.customers (code, company_name, contact_person, email, phone, country_id, address, category, payment_terms_days, preferred_commodities, currency_code, notes) values
  ('CUS-0001','Haneul Seafood Trading Co.','Kim Min-jun','mj.kim@haneul-demo.example','+82 2 5550 0111',(select id from public.countries where name='South Korea'),'Noryangjin Market District, Seoul','Importer / Wholesaler',21,'Live mud crab','USD','Fictional demo record'),
  ('CUS-0002','Busan Ocean Foods Ltd.','Park Seo-yeon','sy.park@busanocean-demo.example','+82 51 5550 0112',(select id from public.countries where name='South Korea'),'Jagalchi Market, Busan','Importer',30,'Live mud crab, white shrimp','USD','Fictional demo record'),
  ('CUS-0003','Gulf Pearl Seafood LLC','Ahmed Al Mansoori','ahmed@gulfpearl-demo.example','+971 4 555 0113',(select id from public.countries where name='United Arab Emirates'),'Deira Waterfront Market, Dubai','Distributor',30,'Tiger prawn, lobster','AED','Fictional demo record'),
  ('CUS-0004','Guangzhou Golden Tide Import Co.','Chen Wei','chen.wei@goldentide-demo.example','+86 20 5550 0114',(select id from public.countries where name='China'),'Huangsha Aquatic Market, Guangzhou','Importer / Wholesaler',30,'Live mud crab, blue swimming crab','USD','Fictional demo record'),
  ('CUS-0005','Shanghai Blue Harbour Trading','Li Na','li.na@blueharbour-demo.example','+86 21 5550 0115',(select id from public.countries where name='China'),'Jiangyang Seafood Market, Shanghai','Importer',30,'Mud crab, blue swimming crab, shrimp','USD','Fictional demo record');

insert into public.employees (employee_code, full_name, phone, email, cnic, address, department_id, designation, joining_date, basic_salary, allowances, overtime_rate, bank_name, bank_account_no, emergency_contact_name, emergency_contact_phone)
select code, nm, '+92 3' || lpad((100000000 + n * 1234567)::text, 9, '0'), lower(replace(nm, ' ', '.')) || '@seatrade-demo.example',
  '42101-' || lpad((1000000 + n * 345678)::text, 7, '0') || '-' || (n % 9 + 1), 'Karachi (demo address)',
  (select id from public.departments where name = dept), desig, jd::date, basic, allow, round(basic / 208.0 * 1.5), 'HBL (demo)', '0000-' || lpad((70000000 + n * 91)::text, 8, '0'), 'Family contact (demo)', '+92 300 0000' || lpad(n::text, 3, '0')
from (values
  (1,'EMP-0001','Imran Qureshi','Administration','General Manager','2019-03-01',200000,25000),
  (2,'EMP-0002','Sana Malik','Administration','Admin Officer','2022-06-15',55000,5000),
  (3,'EMP-0003','Bilal Ahmed','Procurement','Procurement Manager','2020-01-10',110000,12000),
  (4,'EMP-0004','Yasir Baloch','Procurement','Procurement Officer','2023-02-01',52000,5000),
  (5,'EMP-0005','Kamran Sheikh','Warehouse','Warehouse Manager','2020-08-20',100000,10000),
  (6,'EMP-0006','Asif Jokhio','Warehouse','Cold Store Supervisor','2021-11-05',50000,5000),
  (7,'EMP-0007','Ghulam Rasool','Warehouse','Warehouse Helper','2023-09-12',37000,3000),
  (8,'EMP-0008','Farhan Siddiqui','Processing','Processing Supervisor','2021-04-18',65000,6000),
  (9,'EMP-0009','Naseem Bibi','Processing','Processing Worker','2022-10-03',37000,3000),
  (10,'EMP-0010','Rubina Khatoon','Processing','Processing Worker','2024-01-22',37000,3000),
  (11,'EMP-0011','Zeeshan Haider','Processing','Quality Control Inspector','2022-03-14',60000,6000),
  (12,'EMP-0012','Hamza Farooqui','Export Operations','Export Manager','2019-09-01',130000,15000),
  (13,'EMP-0013','Ayesha Raza','Export Operations','Export Documentation Officer','2023-05-08',62000,6000),
  (14,'EMP-0014','Tariq Mehmood','Accounts','Accounts Manager','2020-02-17',120000,12000),
  (15,'EMP-0015','Maria Yousuf','Accounts','Accountant','2023-07-01',58000,5000),
  (16,'EMP-0016','Usman Ghani','Sales','Sales Manager','2020-05-25',125000,15000),
  (17,'EMP-0017','Hira Naveed','Sales','Sales Executive','2024-03-11',55000,5000),
  (18,'EMP-0018','Nadeem Abbasi','Logistics','Logistics Coordinator','2021-08-30',60000,6000),
  (19,'EMP-0019','Shahid Khan','Logistics','Driver','2022-12-05',40000,4000),
  (20,'EMP-0020','Rashid Mirani','Logistics','Driver','2024-06-19',40000,4000)
) as t(n, code, nm, dept, desig, jd, basic, allow);

insert into public.attendance (employee_id, att_date, status, check_in, check_out, overtime_hours)
select e.id, d::date,
  case when x.h < 3 then 'Absent' when x.h < 5 then 'Half-day' when x.h < 10 then 'Late' else 'Present' end,
  case when x.h < 3 then null when x.h between 5 and 9 then time '09:40' else time '09:00' end,
  case when x.h < 3 then null when x.h < 5 then time '13:30' when x.h % 19 = 11 then time '20:00' else time '18:00' end,
  case when x.h >= 10 and x.h % 19 = 11 then 2 else 0 end
from public.employees e
cross join generate_series('2026-01-01'::timestamp, '2026-12-28'::timestamp, interval '1 day') d
cross join lateral (select ((extract(doy from d)::int * 37 + right(e.employee_code, 2)::int * 53 + extract(doy from d)::int * right(e.employee_code, 2)::int * 7) % 100) as h) x
where extract(dow from d) <> 0;

insert into public.leaves (employee_id, leave_type, start_date, end_date, reason, status) values
  ((select id from public.employees where employee_code='EMP-0004'),'Annual','2026-07-06','2026-07-10','Family visit to Turbat','Approved'),
  ((select id from public.employees where employee_code='EMP-0009'),'Sick','2026-09-14','2026-09-15','Seasonal fever','Approved'),
  ((select id from public.employees where employee_code='EMP-0015'),'Casual','2026-11-20','2026-11-20','Personal errand','Approved'),
  ((select id from public.employees where employee_code='EMP-0013'),'Annual','2027-01-05','2027-01-09','Wedding in family','Pending'),
  ((select id from public.employees where employee_code='EMP-0019'),'Casual','2026-12-30','2026-12-31','Vehicle licence renewal','Pending');

insert into public.transport_vendors (name, service_type, contact_person, phone, notes) values
  ('Coastal Reefer Transport','Transporter','Javed Iqbal','+92 311 5550201','Fictional demo record'),
  ('Karachi Cold Chain Carriers','Transporter','Salman Rafiq','+92 312 5550202','Fictional demo record'),
  ('Indus Global Freight Forwarders','Freight Forwarder','Faisal Hashmi','+92 313 5550203','Fictional demo record'),
  ('Arabian Sea Logistics','Freight Forwarder','Owais Qadri','+92 314 5550204','Fictional demo record');
insert into public.vehicles (registration_no, vehicle_type, capacity_kg, refrigerated, vendor_id) values
  ('KHI-DEMO-101','Reefer Truck',5000,true,null),('KHI-DEMO-102','Insulated Pickup',1500,true,null),
  ('KHI-DEMO-203','Reefer Truck',8000,true,(select id from public.transport_vendors where name='Coastal Reefer Transport')),
  ('KHI-DEMO-204','Reefer Container Trailer',20000,true,(select id from public.transport_vendors where name='Karachi Cold Chain Carriers'));
insert into public.drivers (full_name, phone, license_no, vendor_id) values
  ('Shahid Khan','+92 321 5550301','DEMO-LIC-001',null),('Rashid Mirani','+92 322 5550302','DEMO-LIC-002',null),
  ('Gul Zaman','+92 323 5550303','DEMO-LIC-003',(select id from public.transport_vendors where name='Coastal Reefer Transport')),
  ('Allah Ditta','+92 324 5550304','DEMO-LIC-004',(select id from public.transport_vendors where name='Karachi Cold Chain Carriers'));


  -- opening capital
  perform public._post_journal('2026-01-01', 'Opening capital introduced by owners (demo)', 'Manual', null, jsonb_build_array(
    jsonb_build_object('code','1010','debit',25000000), jsonb_build_object('code','1000','debit',500000), jsonb_build_object('code','3000','credit',25500000)));

  -- E1: live mud crab to South Korea (Feb)
  g1 := public._seed_receipt('2026-01-30','SUP-0001','KHI-01','[{"sku":"MC-LIVE","kg":1200,"rate":2350,"rej":30}]',28000);
  e1 := public._seed_order('2026-02-01','CUS-0001','USD',279.5,'[{"sku":"MC-LIVE","kg":1100,"price":22}]','Air','Incheon International Airport','2026-02-05','2026-02-06','Ventilated styrofoam crates, 20 kg each');
  perform public._seed_alloc(e1,'MC-LIVE',public._seed_batch(g1,'MC-LIVE'),1100);
  perform public._seed_docs(e1);
  perform public._seed_advance(e1, air, array[0,1,2,2,3,4,4.5,5,6,19]);
  perform public._seed_costs(e1,'2026-02-05',95000,385000,62000,18000);
  perform public._seed_collect(e1,'2026-02-05','2026-02-25',280.1,1);
  perform public.stock_adjust(public._seed_batch(g1,'MC-LIVE'),'Wastage',70,'Mortality during holding before shipment','2026-02-06');
  perform public._seed_pay_bill(g1,'2026-02-12',1);

  -- tiger prawn purchased and processed (Feb)
  g2 := public._seed_receipt('2026-02-20','SUP-0004','KHI-02','[{"sku":"TP-IQF","kg":1000,"rate":2750,"rej":0}]',22000);
  tp1 := public._seed_process(public._seed_batch(g2,'TP-IQF'),1000,'2026-02-22',930,20,45000,'IQF, 1 kg bags in 10 kg master cartons');
  perform public._seed_pay_bill(g2,'2026-03-10',1);

  -- E2: mud crab + blue swimming crab to China (Apr)
  g3 := public._seed_receipt('2026-03-30','SUP-0002','KHI-01','[{"sku":"MC-LIVE","kg":1500,"rate":2400,"rej":20}]',30000);
  g4 := public._seed_receipt('2026-03-31','SUP-0003','KHI-01','[{"sku":"BSC-LIVE","kg":1800,"rate":1050,"rej":50}]',26000);
  e2 := public._seed_order('2026-04-01','CUS-0004','USD',280.6,'[{"sku":"MC-LIVE","kg":1400,"price":22.5},{"sku":"BSC-LIVE","kg":1700,"price":9.5}]','Air','Guangzhou Baiyun International Airport','2026-04-04','2026-04-05','Ventilated styrofoam crates, 20 kg each');
  perform public._seed_alloc(e2,'MC-LIVE',public._seed_batch(g3,'MC-LIVE'),1400);
  perform public._seed_alloc(e2,'BSC-LIVE',public._seed_batch(g4,'BSC-LIVE'),1700);
  perform public._seed_docs(e2);
  perform public._seed_advance(e2, air, array[0,1,2,2,2.5,3,3.5,4,5,31]);
  perform public._seed_costs(e2,'2026-04-04',210000,890000,118000,24000);
  perform public._seed_collect(e2,'2026-04-04','2026-05-02',281.3,1);
  perform public.stock_adjust(public._seed_batch(g3,'MC-LIVE'),'Wastage',80,'Mortality during holding before shipment','2026-04-06');
  perform public.stock_adjust(public._seed_batch(g4,'BSC-LIVE'),'Wastage',50,'Quality downgrade - not fit for export','2026-04-06');
  perform public._seed_pay_bill(g3,'2026-04-14',1);
  perform public._seed_pay_bill(g4,'2026-04-12',1);

  -- lobster and shrimp purchases (May), shrimp processed
  g5 := public._seed_receipt('2026-05-10','SUP-0005','KHI-02','[{"sku":"LOB-FRZ","kg":400,"rate":4400,"rej":10}]',18000);
  g6 := public._seed_receipt('2026-05-25','SUP-0006','KHI-02','[{"sku":"WS-BLK","kg":2500,"rate":1280,"rej":60}]',30000);
  ws1 := public._seed_process(public._seed_batch(g6,'WS-BLK'),2440,'2026-05-27',2300,40,80000,'2 kg blocks, 6 blocks per master carton');
  perform public._seed_pay_bill(g5,'2026-05-30',1);
  perform public._seed_pay_bill(g6,'2026-06-09',1);

  -- E3: prawn + lobster to UAE in AED by sea (Jun)
  e3 := public._seed_order('2026-06-05','CUS-0003','AED',76.6,'[{"sku":"TP-IQF","kg":900,"price":70},{"sku":"LOB-FRZ","kg":300,"price":125}]','Sea','Jebel Ali Port, Dubai','2026-06-12','2026-06-18','10 kg master cartons, reefer container at -18°C');
  perform public._seed_alloc(e3,'TP-IQF',tp1,900);
  perform public._seed_alloc(e3,'LOB-FRZ',public._seed_batch(g5,'LOB-FRZ'),300);
  perform public._seed_docs(e3);
  perform public._seed_advance(e3, array['Stock Allocated','Processing','Quality Approved','Packed','Documentation Pending','Ready for Dispatch','Dispatched','In Transit','Customs Clearance','Delivered','Completed'], array[0,1,2,3,4,6,7,8,13,14,36]);
  perform public._seed_costs(e3,'2026-06-12',64000,310000,96000,22000);
  perform public._seed_collect(e3,'2026-06-12','2026-07-10',76.9,1);

  -- E4: mud crab + shrimp to South Korea (Aug)
  g7 := public._seed_receipt('2026-07-30','SUP-0007','KHI-01','[{"sku":"MC-LIVE","kg":1600,"rate":2500,"rej":25}]',31000);
  e4 := public._seed_order('2026-08-01','CUS-0002','USD',282.0,'[{"sku":"MC-LIVE","kg":1500,"price":23},{"sku":"WS-BLK","kg":1500,"price":10.5}]','Air','Gimhae International Airport, Busan','2026-08-04','2026-08-05','Live crates and frozen master cartons');
  perform public._seed_alloc(e4,'MC-LIVE',public._seed_batch(g7,'MC-LIVE'),1500);
  perform public._seed_alloc(e4,'WS-BLK',ws1,1500);
  perform public._seed_docs(e4);
  perform public._seed_advance(e4, air, array[0,1,2,2,2.5,3,3.5,4,6,34]);
  perform public._seed_costs(e4,'2026-08-04',188000,960000,124000,26000);
  perform public._seed_collect(e4,'2026-08-04','2026-09-03',281.4,1);
  perform public.stock_adjust(public._seed_batch(g7,'MC-LIVE'),'Wastage',75,'Mortality during holding before shipment','2026-08-06');
  perform public._seed_pay_bill(g7,'2026-08-07',1);

  -- cuttlefish purchased and processed (Sep)
  g8 := public._seed_receipt('2026-09-05','SUP-0008','KHI-02','[{"sku":"CF-WHL","kg":1500,"rate":880,"rej":0}]',20000);
  cf1 := public._seed_process(public._seed_batch(g8,'CF-WHL'),1500,'2026-09-07',1400,30,40000,'Whole cleaned, 10 kg cartons');
  perform public._seed_pay_bill(g8,'2026-09-25',1);

  -- E5: mud crab + blue swimming crab to China (Oct) - 60% collected, balance overdue
  g9 := public._seed_receipt('2026-09-29','SUP-0002','KHI-01','[{"sku":"MC-LIVE","kg":2000,"rate":2550,"rej":45}]',38000);
  g10 := public._seed_receipt('2026-09-30','SUP-0003','KHI-01','[{"sku":"BSC-LIVE","kg":1300,"rate":1100,"rej":30}]',24000);
  e5 := public._seed_order('2026-10-01','CUS-0005','USD',281.8,'[{"sku":"MC-LIVE","kg":1850,"price":23.2},{"sku":"BSC-LIVE","kg":1200,"price":9.6}]','Air','Shanghai Pudong International Airport','2026-10-05','2026-10-06','Ventilated styrofoam crates, 20 kg each');
  perform public._seed_alloc(e5,'MC-LIVE',public._seed_batch(g9,'MC-LIVE'),1850);
  perform public._seed_alloc(e5,'BSC-LIVE',public._seed_batch(g10,'BSC-LIVE'),1200);
  perform public._seed_docs(e5);
  perform public._seed_advance(e5, air, array[0,1,2,3,3.5,4,4.5,5,6,25]);
  perform public._seed_costs(e5,'2026-10-05',205000,915000,121000,25000);
  perform public._seed_collect(e5,'2026-10-05','2026-11-04',282.5,0.6);
  perform public.stock_adjust(public._seed_batch(g9,'MC-LIVE'),'Wastage',105,'Mortality during holding before shipment','2026-10-07');
  perform public.stock_adjust(public._seed_batch(g10,'BSC-LIVE'),'Wastage',70,'Quality downgrade - not fit for export','2026-10-07');
  perform public._seed_pay_bill(g9,'2026-10-13',1);
  perform public._seed_pay_bill(g10,'2026-10-10',1);

  -- prawn and lobster purchases (Nov)
  g11 := public._seed_receipt('2026-11-10','SUP-0009','KHI-02','[{"sku":"TP-IQF","kg":1200,"rate":2850,"rej":15}]',24000);
  tp2 := public._seed_process(public._seed_batch(g11,'TP-IQF'),1185,'2026-11-12',1100,20,52000,'IQF, 1 kg bags in 10 kg master cartons');
  g12 := public._seed_receipt('2026-11-20','SUP-0010','KHI-02','[{"sku":"LOB-FRZ","kg":500,"rate":4600,"rej":5}]',20000);
  perform public._seed_pay_bill(g11,'2026-11-25',1);
  perform public._seed_pay_bill(g12,'2026-12-01',0.5);

  -- December: orders in progress
  e8 := public._seed_order('2026-12-12','CUS-0003','AED',77.1,'[{"sku":"TP-IQF","kg":800,"price":71},{"sku":"LOB-FRZ","kg":400,"price":127}]','Sea','Jebel Ali Port, Dubai','2026-12-31','2027-01-06','10 kg master cartons, reefer container at -18°C');
  perform public._seed_alloc(e8,'TP-IQF',tp2,800);
  perform public._seed_alloc(e8,'LOB-FRZ',public._seed_batch(g5,'LOB-FRZ'),90);
  perform public._seed_alloc(e8,'LOB-FRZ',public._seed_batch(g12,'LOB-FRZ'),310);
  perform public._seed_docs(e8, array['Commercial Invoice','Packing List']);
  perform public._seed_advance(e8, array['Stock Allocated','Quality Approved','Packed','Documentation Pending'], array[1,3,6,8]);

  e7 := public._seed_order('2026-12-15','CUS-0004','USD',283.0,'[{"sku":"MC-LIVE","kg":1000,"price":23.4},{"sku":"CF-WHL","kg":1000,"price":7.5}]','Air','Guangzhou Baiyun International Airport','2026-12-23','2026-12-24','Live crates and frozen master cartons');
  g13 := public._seed_receipt('2026-12-19','SUP-0001','KHI-01','[{"sku":"MC-LIVE","kg":1100,"rate":2600,"rej":30}]',32000);
  perform public._seed_alloc(e7,'MC-LIVE',public._seed_batch(g13,'MC-LIVE'),1000);
  perform public._seed_alloc(e7,'CF-WHL',cf1,1000);
  perform public._seed_docs(e7);
  perform public._seed_advance(e7, array['Stock Allocated','Quality Approved','Packed','Documentation Pending','Ready for Dispatch','Dispatched','In Transit','Customs Clearance'], array[4,5,6,6.5,7,8,8.5,10]);
  perform public._seed_costs(e7,'2026-12-23',142000,640000,88000,21000);
  perform public._seed_collect(e7,'2026-12-23',null,null,null);
  perform public.stock_adjust(cf1,'Damaged',150,'Cold room compressor failure - product thawed','2026-12-22');
  perform public.stock_adjust(public._seed_batch(g13,'MC-LIVE'),'Wastage',70,'Mortality during holding before shipment','2026-12-24');

  e6 := public._seed_order('2026-12-20','CUS-0001','USD',283.2,'[{"sku":"MC-LIVE","kg":900,"price":23.5}]','Air','Incheon International Airport','2026-12-27','2026-12-29','Ventilated styrofoam crates, 20 kg each');
  e9 := public._seed_order('2026-12-22','CUS-0002','USD',283.3,'[{"sku":"MC-LIVE","kg":900,"price":23.6}]','Air','Gimhae International Airport, Busan','2026-12-30','2026-12-31','Ventilated styrofoam crates, 20 kg each');
  g14 := public._seed_receipt('2026-12-24','SUP-0007','KHI-01','[{"sku":"MC-LIVE","kg":1900,"rate":2650,"rej":25}]',36000);
  perform public._seed_alloc(e6,'MC-LIVE',public._seed_batch(g14,'MC-LIVE'),900);
  perform public._seed_docs(e6);
  perform public._seed_advance(e6, array['Stock Allocated','Quality Approved','Packed','Documentation Pending','Ready for Dispatch','Dispatched','In Transit'], array[4,5,6,6.2,6.5,7,7.3]);
  perform public._seed_costs(e6,'2026-12-27',82000,348000,54000,17000);
  perform public._seed_collect(e6,'2026-12-27',null,null,null);
  perform public._seed_alloc(e9,'MC-LIVE',public._seed_batch(g14,'MC-LIVE'),900);
  perform public._seed_advance(e9, array['Stock Allocated'], array[3]);

  e10 := public._seed_order('2026-12-24','CUS-0005','USD',283.3,'[{"sku":"BSC-LIVE","kg":550,"price":9.8},{"sku":"WS-BLK","kg":800,"price":10.8}]','Air','Shanghai Pudong International Airport','2027-01-08','2027-01-09','Live crates and frozen master cartons');

  g15 := public._seed_receipt('2026-12-26','SUP-0006','KHI-02','[{"sku":"WS-BLK","kg":800,"rate":1320,"rej":0},{"sku":"BSC-LIVE","kg":600,"rate":1150,"rej":10}]',30000);
  v_prc := public.start_processing(public._seed_batch(g15,'WS-BLK'),800,'2026-12-27',e10,'Demo processing batch for order in progress');
  perform public.complete_processing(v_prc,750,10,'2 kg blocks, 6 blocks per master carton',28000);
  perform public.stock_transfer(public._seed_batch(g12,'LOB-FRZ'),(select id from public.warehouses where code='PQA-01'),100,'2026-12-20','Staged at export hub for upcoming UAE shipment');

  -- purchase orders still open
  insert into public.purchase_orders (supplier_id, order_date, expected_date, status, notes)
  values ((select id from public.suppliers where code='SUP-0005'),'2026-12-27','2026-12-30','Draft','Demo purchase order awaiting delivery') returning id into v_po;
  insert into public.purchase_order_items (purchase_order_id, commodity_id, quantity_kg, rate_per_kg, grade)
  values (v_po,(select id from public.commodities where sku='MC-LIVE'),1200,2650,'A');
  perform public.set_po_status(v_po,'Approved');
  insert into public.purchase_orders (supplier_id, order_date, expected_date, status, notes)
  values ((select id from public.suppliers where code='SUP-0003'),'2026-12-28','2027-01-02','Draft','Demo draft purchase order') returning id into v_po;
  insert into public.purchase_order_items (purchase_order_id, commodity_id, quantity_kg, rate_per_kg, grade)
  values (v_po,(select id from public.commodities where sku='BSC-LIVE'),900,1150,'A');

  -- monthly operating expenses
  for m in 1..12 loop
    perform public.record_expense(public.acct('6120'),180000,make_date(2026,m,5),hbl,'Warehouse rent - Korangi cold store','Indus Cold Chain Properties (demo)');
    perform public.record_expense(public.acct('6110'),95000 + (m * 7919) % 40000,make_date(2026,m,12),hbl,'Electricity - cold storage and plant','Power utility (demo)');
    perform public.record_expense(public.acct('6170'),38000 + (m * 3571) % 9000,make_date(2026,m,20),hbl,'Office supplies, internet and telephone','Various (demo)');
    perform public.record_expense(public.acct('6190'),15000 + (m * 2311) % 8000,make_date(2026,m,25),(select id from public.bank_accounts where name='Cash in Hand'),'Sundry site expenses','Petty cash (demo)');
    perform public.record_expense(public.acct('6200'),3500,make_date(2026,m,28),hbl,'Bank service charges','HBL (demo)');
  end loop;

  -- staff advances, then payroll Jan-Nov paid and December left as a draft
  perform public.issue_employee_loan((select id from public.employees where employee_code='EMP-0007'),'Advance',60000,20000,'2026-08-10',hbl);
  perform public.issue_employee_loan((select id from public.employees where employee_code='EMP-0013'),'Loan',120000,15000,'2026-10-15',hbl);
  for m in 1..11 loop
    v_d := make_date(2026,m,1);
    v_run := public.generate_payroll(v_d);
    perform public.approve_payroll(v_run);
    perform public.pay_payroll(v_run, hbl, (v_d + interval '1 month 2 days')::date);
  end loop;
  perform public.generate_payroll('2026-12-01');

  -- logistics
  insert into public.transport_trips (trip_type, trip_date, vehicle_id, driver_id, vendor_id, pickup_location, dropoff_location, goods_receipt_id, export_order_id, cost, status, notes) values
    ('Procurement Pickup','2026-12-19',(select id from public.vehicles where registration_no='KHI-DEMO-101'),(select id from public.drivers where full_name='Shahid Khan'),null,'Jetty 3, Karachi Fish Harbour','Fish Harbour Live Holding',g13,null,32000,'Scheduled','Demo trip'),
    ('Procurement Pickup','2026-12-24',(select id from public.vehicles where registration_no='KHI-DEMO-203'),(select id from public.drivers where full_name='Gul Zaman'),(select id from public.transport_vendors where name='Coastal Reefer Transport'),'Rehri Goth landing site','Fish Harbour Live Holding',g14,null,36000,'Scheduled','Demo trip'),
    ('Export Dispatch','2026-12-23',(select id from public.vehicles where registration_no='KHI-DEMO-102'),(select id from public.drivers where full_name='Rashid Mirani'),null,'Fish Harbour Live Holding','Jinnah International Airport cargo terminal',null,e7,18000,'Scheduled','Demo trip'),
    ('Export Dispatch','2026-12-27',(select id from public.vehicles where registration_no='KHI-DEMO-102'),(select id from public.drivers where full_name='Rashid Mirani'),null,'Fish Harbour Live Holding','Jinnah International Airport cargo terminal',null,e6,18000,'Scheduled','Demo trip'),
    ('Warehouse Transfer','2026-12-20',(select id from public.vehicles where registration_no='KHI-DEMO-101'),(select id from public.drivers where full_name='Shahid Khan'),null,'Korangi Processing & Cold Store','Port Qasim Export Hub',null,null,9000,'Scheduled','Demo trip'),
    ('Export Dispatch','2026-12-31',(select id from public.vehicles where registration_no='KHI-DEMO-204'),(select id from public.drivers where full_name='Allah Ditta'),(select id from public.transport_vendors where name='Karachi Cold Chain Carriers'),'Korangi Processing & Cold Store','Port Qasim container terminal',null,e8,42000,'Scheduled','Demo trip'),
    ('Export Dispatch','2026-12-30',(select id from public.vehicles where registration_no='KHI-DEMO-102'),(select id from public.drivers where full_name='Rashid Mirani'),null,'Fish Harbour Live Holding','Jinnah International Airport cargo terminal',null,e9,18000,'Scheduled','Demo trip');
  perform public.complete_trip(t.id, 'Warehouse supervisor (demo)', case when t.trip_date < '2026-12-24' then hbl end, t.trip_date)
    from public.transport_trips t where t.trip_date <= '2026-12-27';

  -- CRM pipeline and communications
  insert into public.inquiries (customer_id, commodity_id, title, quantity_kg, quoted_price, currency_code, stage, expected_close, notes) values
    ((select id from public.customers where code='CUS-0001'),(select id from public.commodities where sku='MC-LIVE'),'Weekly live mud crab programme - Q1 2027',4000,23.8,'USD','Negotiation','2027-01-15','Buyer asking for fixed weekly allocation'),
    ((select id from public.customers where code='CUS-0002'),(select id from public.commodities where sku='WS-BLK'),'White shrimp trial container',6000,10.6,'USD','Quotation Sent','2027-01-20','Quotation sent with specification sheet'),
    ((select id from public.customers where code='CUS-0003'),(select id from public.commodities where sku='LOB-FRZ'),'Ramadan lobster order',1500,128,'AED','New Inquiry','2027-02-01','Initial inquiry by email'),
    ((select id from public.customers where code='CUS-0004'),(select id from public.commodities where sku='CF-WHL'),'Cuttlefish monthly supply',3000,7.6,'USD','Order Confirmed','2026-12-15','Converted to export order'),
    ((select id from public.customers where code='CUS-0005'),(select id from public.commodities where sku='BSC-LIVE'),'Blue swimming crab - New Year demand',1200,9.8,'USD','Processing','2026-12-24','Order confirmed, stock being arranged'),
    ((select id from public.customers where code='CUS-0001'),(select id from public.commodities where sku='MC-LIVE'),'Christmas week mud crab shipment',900,23.5,'USD','Shipped','2026-12-20','Shipment in transit'),
    ((select id from public.customers where code='CUS-0002'),(select id from public.commodities where sku='MC-LIVE'),'August mud crab and shrimp order',3000,23,'USD','Payment Received','2026-08-01','Closed and paid'),
    ((select id from public.customers where code='CUS-0005'),(select id from public.commodities where sku='MC-LIVE'),'October Golden Week order',3050,23.2,'USD','Delivered','2026-10-01','Delivered, balance payment outstanding');
  insert into public.customer_communications (customer_id, comm_date, channel, subject, summary) values
    ((select id from public.customers where code='CUS-0001'),'2026-12-18','Email','Q1 2027 programme','Buyer requested pricing for 1,000 KG per week from January.'),
    ((select id from public.customers where code='CUS-0001'),'2026-12-27','WhatsApp','Shipment dispatched','Shared airway bill and packing list for the Christmas week shipment.'),
    ((select id from public.customers where code='CUS-0002'),'2026-12-21','Phone','Order confirmation','Confirmed 900 KG live mud crab for 30 December departure.'),
    ((select id from public.customers where code='CUS-0003'),'2026-12-14','Email','Halal certificate','Buyer reminded that the Halal certificate must travel with the container.'),
    ((select id from public.customers where code='CUS-0004'),'2026-12-26','Email','Customs clearance delay','Consignment held for additional inspection in Guangzhou; importer following up.'),
    ((select id from public.customers where code='CUS-0005'),'2026-12-10','Email','Overdue balance','Payment reminder sent for the outstanding 40% of the October invoice.'),
    ((select id from public.customers where code='CUS-0005'),'2026-12-23','Video call','New Year order','Agreed prices for blue swimming crab and white shrimp.');

  update public.doc_sequences set next_number = 11 where doc_type = 'supplier';
  update public.doc_sequences set next_number = 6 where doc_type = 'customer';
  update public.doc_sequences set next_number = 21 where doc_type = 'employee';

  return new;
end $$;


create table public.demo_data_loads(id uuid primary key default gen_random_uuid(), label text not null, loaded_at timestamptz default now());
grant all on public.demo_data_loads to service_role;
alter table public.demo_data_loads enable row level security;
create trigger load_demo after insert on public.demo_data_loads for each row execute function public.load_demo_records();
revoke execute on function public.load_demo_records() from public, anon, authenticated;

revoke execute on function public._seed_receipt(date,text,text,jsonb,numeric) from public, anon, authenticated;
revoke execute on function public._seed_batch(uuid,text) from public, anon, authenticated;
revoke execute on function public._seed_process(uuid,numeric,date,numeric,numeric,numeric,text) from public, anon, authenticated;
revoke execute on function public._seed_order(date,text,text,numeric,jsonb,text,text,date,date,text) from public, anon, authenticated;
revoke execute on function public._seed_alloc(uuid,text,uuid,numeric) from public, anon, authenticated;
revoke execute on function public._seed_docs(uuid,text[]) from public, anon, authenticated;
revoke execute on function public._seed_advance(uuid,text[],numeric[]) from public, anon, authenticated;
revoke execute on function public._seed_costs(uuid,date,numeric,numeric,numeric,numeric) from public, anon, authenticated;
revoke execute on function public._seed_pay_bill(uuid,date,numeric) from public, anon, authenticated;
revoke execute on function public._seed_collect(uuid,date,date,numeric,numeric) from public, anon, authenticated;