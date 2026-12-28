-- SeaTrade ERP: core schema
create type public.app_role as enum ('admin','managing_director','accounts_manager','procurement_manager','warehouse_manager','export_manager','hr_manager','sales_manager','staff');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  created_at timestamptz not null default now()
);
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  unique (user_id, role)
);
create table public.role_permissions (
  role public.app_role not null,
  module text not null,
  can_view boolean not null default false,
  can_edit boolean not null default false,
  primary key (role, module)
);

create or replace function public.has_perm(_module text, _action text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.user_roles ur
    where ur.user_id = auth.uid()
      and (ur.role = 'admin' or exists (
        select 1 from public.role_permissions rp
        where rp.role = ur.role and rp.module = _module
          and (case when _action = 'edit' then rp.can_edit else (rp.can_view or rp.can_edit) end)))
  )
$$;
create or replace function public.has_any_perm(_modules text[], _action text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from unnest(_modules) m where public.has_perm(m, _action))
$$;
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin')
$$;
-- Guard used inside workflow functions. A null auth.uid() only happens for trusted
-- server-side callers (execute is revoked from anon), e.g. the demo data loader.
create or replace function public.require_perm(_modules text[], _action text)
returns void language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null then return; end if;
  if not public.has_any_perm(_modules, _action) then
    raise exception 'You do not have permission to perform this action' using errcode = '42501';
  end if;
end $$;

-- ============ SETTINGS ============
create table public.company_settings (
  id int primary key default 1 check (id = 1),
  name text not null default 'SeaTrade Exports',
  tagline text not null default '',
  address text not null default '',
  phone text not null default '',
  email text not null default '',
  ntn text not null default '',
  logo_path text,
  base_currency text not null default 'PKR',
  demo_mode boolean not null default true,
  updated_at timestamptz not null default now()
);
create table public.financial_years (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  start_date date not null,
  end_date date not null,
  is_current boolean not null default false
);
create table public.currencies (
  code text primary key,
  name text not null,
  symbol text not null default '',
  is_base boolean not null default false,
  active boolean not null default true
);
create table public.exchange_rates (
  id uuid primary key default gen_random_uuid(),
  currency_code text not null references public.currencies(code) on delete cascade,
  rate_date date not null default current_date,
  rate numeric(18,6) not null check (rate > 0),
  unique (currency_code, rate_date)
);
create table public.countries (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  code text not null default '',
  active boolean not null default true
);
create table public.units (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  abbreviation text not null
);
create table public.departments (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  active boolean not null default true
);
create table public.payment_methods (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  active boolean not null default true
);
create table public.deduction_rules (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  calc_type text not null default 'percent' check (calc_type in ('percent','fixed')),
  basis text not null default 'basic' check (basis in ('basic','gross')),
  value numeric(18,4) not null default 0,
  min_salary numeric(18,2) not null default 0,
  active boolean not null default true
);
create table public.doc_sequences (
  doc_type text primary key,
  label text not null,
  prefix text not null,
  next_number int not null default 1,
  padding int not null default 4
);
create table public.warehouses (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  location text not null default '',
  warehouse_type text not null default 'Cold Storage',
  capacity_kg numeric(18,2) not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create table public.commodity_grades (
  id uuid primary key default gen_random_uuid(),
  attribute text not null,
  value text not null,
  applies_to text not null default 'Crab',
  sort_order int not null default 0,
  unique (attribute, value, applies_to)
);
create table public.commodities (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique,
  name text not null,
  category text not null default 'Crab',
  description text not null default '',
  unit text not null default 'KG',
  purchase_price numeric(18,2) not null default 0,
  average_cost numeric(18,4) not null default 0,
  selling_price numeric(18,2) not null default 0,
  selling_currency text not null default 'USD',
  grade text not null default '',
  species text not null default '',
  weight_category text not null default '',
  size text not null default '',
  condition text not null default 'Live',
  quality_class text not null default '',
  quality_specs text not null default '',
  storage_requirements text not null default '',
  min_stock_level numeric(18,2) not null default 0,
  holding_days int not null default 7,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create table public.document_requirements (
  id uuid primary key default gen_random_uuid(),
  doc_type text not null,
  commodity_category text,
  country_id uuid references public.countries(id) on delete cascade,
  required boolean not null default true
);
create index on public.document_requirements (country_id);

-- ============ ACCOUNTING MASTER ============
create table public.chart_of_accounts (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  type text not null check (type in ('Asset','Liability','Equity','Revenue','Cost of Goods Sold','Operating Expense')),
  description text not null default '',
  is_system boolean not null default false,
  active boolean not null default true
);
create table public.bank_accounts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  bank_name text not null default '',
  account_number text not null default '',
  account_type text not null default 'Bank' check (account_type in ('Bank','Cash')),
  currency_code text not null default 'PKR' references public.currencies(code),
  account_id uuid not null references public.chart_of_accounts(id),
  active boolean not null default true
);
create index on public.bank_accounts (account_id);
create table public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  entry_number text not null unique,
  entry_date date not null,
  description text not null default '',
  reference_type text not null default 'Manual',
  reference_id uuid,
  status text not null default 'Posted' check (status in ('Posted','Reversed')),
  reversal_of uuid references public.journal_entries(id),
  created_by uuid,
  created_at timestamptz not null default now()
);
create index on public.journal_entries (entry_date);
create index on public.journal_entries (reference_type, reference_id);
create table public.journal_entry_lines (
  id uuid primary key default gen_random_uuid(),
  journal_entry_id uuid not null references public.journal_entries(id),
  account_id uuid not null references public.chart_of_accounts(id),
  debit numeric(18,2) not null default 0 check (debit >= 0),
  credit numeric(18,2) not null default 0 check (credit >= 0),
  memo text not null default '',
  reconciled boolean not null default false,
  check (not (debit > 0 and credit > 0))
);
create index on public.journal_entry_lines (journal_entry_id);
create index on public.journal_entry_lines (account_id);

-- ============ PROCUREMENT ============
create table public.suppliers (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  contact_person text not null default '',
  phone text not null default '',
  email text not null default '',
  location text not null default '',
  address text not null default '',
  category text not null default 'Fisherman',
  payment_terms_days int not null default 15,
  notes text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create table public.purchase_orders (
  id uuid primary key default gen_random_uuid(),
  po_number text not null unique,
  supplier_id uuid not null references public.suppliers(id),
  order_date date not null default current_date,
  expected_date date,
  status text not null default 'Draft' check (status in ('Draft','Approved','Partially Received','Received','Cancelled')),
  notes text not null default '',
  created_by uuid,
  created_at timestamptz not null default now()
);
create index on public.purchase_orders (supplier_id);
create table public.purchase_order_items (
  id uuid primary key default gen_random_uuid(),
  purchase_order_id uuid not null references public.purchase_orders(id) on delete cascade,
  commodity_id uuid not null references public.commodities(id),
  quantity_kg numeric(18,2) not null check (quantity_kg > 0),
  rate_per_kg numeric(18,2) not null check (rate_per_kg >= 0),
  grade text not null default '',
  received_kg numeric(18,2) not null default 0,
  amount numeric(18,2) generated always as (quantity_kg * rate_per_kg) stored
);
create index on public.purchase_order_items (purchase_order_id);
create index on public.purchase_order_items (commodity_id);
create table public.goods_receipts (
  id uuid primary key default gen_random_uuid(),
  grn_number text not null unique,
  purchase_order_id uuid not null references public.purchase_orders(id),
  supplier_id uuid not null references public.suppliers(id),
  warehouse_id uuid not null references public.warehouses(id),
  receipt_date date not null default current_date,
  goods_amount numeric(18,2) not null default 0,
  transport_cost numeric(18,2) not null default 0,
  other_cost numeric(18,2) not null default 0,
  total_cost numeric(18,2) not null default 0,
  quality_status text not null default 'Passed',
  notes text not null default '',
  created_by uuid,
  created_at timestamptz not null default now()
);
create index on public.goods_receipts (purchase_order_id);
create index on public.goods_receipts (supplier_id);
create index on public.goods_receipts (warehouse_id);
create index on public.goods_receipts (receipt_date);

-- ============ INVENTORY ============
create table public.inventory_batches (
  id uuid primary key default gen_random_uuid(),
  batch_number text not null unique,
  commodity_id uuid not null references public.commodities(id),
  warehouse_id uuid not null references public.warehouses(id),
  supplier_id uuid references public.suppliers(id),
  goods_receipt_id uuid references public.goods_receipts(id),
  source_batch_id uuid references public.inventory_batches(id),
  processing_batch_id uuid,
  grade text not null default '',
  condition text not null default 'Live',
  received_date date not null default current_date,
  expiry_date date,
  initial_kg numeric(18,2) not null,
  quantity_kg numeric(18,2) not null check (quantity_kg >= 0),
  reserved_kg numeric(18,2) not null default 0 check (reserved_kg >= 0),
  unit_cost numeric(18,4) not null default 0,
  processing_unit_cost numeric(18,4) not null default 0,
  status text not null default 'Available',
  created_at timestamptz not null default now(),
  constraint reserved_not_above_stock check (reserved_kg <= quantity_kg)
);
create index on public.inventory_batches (commodity_id);
create index on public.inventory_batches (warehouse_id);
create index on public.inventory_batches (supplier_id);
create index on public.inventory_batches (goods_receipt_id);
create index on public.inventory_batches (source_batch_id);
create table public.goods_receipt_items (
  id uuid primary key default gen_random_uuid(),
  goods_receipt_id uuid not null references public.goods_receipts(id) on delete cascade,
  po_item_id uuid references public.purchase_order_items(id),
  commodity_id uuid not null references public.commodities(id),
  received_kg numeric(18,2) not null,
  rejected_kg numeric(18,2) not null default 0,
  accepted_kg numeric(18,2) not null,
  rate_per_kg numeric(18,2) not null,
  grade text not null default '',
  batch_id uuid references public.inventory_batches(id)
);
create index on public.goods_receipt_items (goods_receipt_id);
create index on public.goods_receipt_items (commodity_id);
create table public.inventory_movements (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references public.inventory_batches(id),
  commodity_id uuid not null references public.commodities(id),
  warehouse_id uuid not null references public.warehouses(id),
  movement_type text not null,
  quantity_kg numeric(18,2) not null,
  unit_cost numeric(18,4) not null default 0,
  reference_type text not null default '',
  reference_id uuid,
  reason text not null default '',
  movement_date date not null default current_date,
  created_by uuid,
  created_at timestamptz not null default now()
);
create index on public.inventory_movements (batch_id);
create index on public.inventory_movements (commodity_id);
create index on public.inventory_movements (movement_date);

-- ============ CRM / EXPORT ============
create table public.customers (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  company_name text not null,
  contact_person text not null default '',
  email text not null default '',
  phone text not null default '',
  country_id uuid references public.countries(id),
  address text not null default '',
  category text not null default 'Importer',
  payment_terms_days int not null default 30,
  preferred_commodities text not null default '',
  currency_code text not null default 'USD' references public.currencies(code),
  notes text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create index on public.customers (country_id);
create table public.customer_communications (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  comm_date date not null default current_date,
  channel text not null default 'Email',
  subject text not null default '',
  summary text not null default '',
  created_by uuid,
  created_at timestamptz not null default now()
);
create index on public.customer_communications (customer_id);
create table public.export_orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_id uuid not null references public.customers(id),
  destination_country_id uuid references public.countries(id),
  order_date date not null default current_date,
  currency_code text not null default 'USD' references public.currencies(code),
  exchange_rate numeric(18,6) not null default 1 check (exchange_rate > 0),
  status text not null default 'Draft',
  payment_terms text not null default '',
  notes text not null default '',
  dispatched_at timestamptz,
  created_by uuid,
  created_at timestamptz not null default now()
);
create index on public.export_orders (customer_id);
create index on public.export_orders (destination_country_id);
create index on public.export_orders (order_date);
create table public.export_order_items (
  id uuid primary key default gen_random_uuid(),
  export_order_id uuid not null references public.export_orders(id) on delete cascade,
  commodity_id uuid not null references public.commodities(id),
  grade text not null default '',
  quantity_kg numeric(18,2) not null check (quantity_kg > 0),
  price_per_kg numeric(18,4) not null check (price_per_kg >= 0),
  packaging text not null default '',
  amount numeric(18,2) generated always as (quantity_kg * price_per_kg) stored
);
create index on public.export_order_items (export_order_id);
create index on public.export_order_items (commodity_id);
create table public.stock_allocations (
  id uuid primary key default gen_random_uuid(),
  export_order_item_id uuid not null references public.export_order_items(id),
  batch_id uuid not null references public.inventory_batches(id),
  quantity_kg numeric(18,2) not null check (quantity_kg > 0),
  status text not null default 'Reserved' check (status in ('Reserved','Dispatched','Released')),
  created_by uuid,
  created_at timestamptz not null default now()
);
create index on public.stock_allocations (export_order_item_id);
create index on public.stock_allocations (batch_id);
create table public.shipments (
  id uuid primary key default gen_random_uuid(),
  export_order_id uuid not null unique references public.export_orders(id) on delete cascade,
  shipment_ref text not null default '',
  export_port text not null default '',
  destination_port text not null default '',
  shipping_method text not null default 'Air',
  freight_forwarder text not null default '',
  shipping_company text not null default '',
  container_no text not null default '',
  awb_bl_no text not null default '',
  packaging_info text not null default '',
  export_date date,
  etd date,
  eta date,
  delivered_date date
);
create table public.shipment_events (
  id uuid primary key default gen_random_uuid(),
  export_order_id uuid not null references public.export_orders(id) on delete cascade,
  status text not null,
  note text not null default '',
  event_time timestamptz not null default now(),
  created_by uuid
);
create index on public.shipment_events (export_order_id);
create table public.shipment_documents (
  id uuid primary key default gen_random_uuid(),
  export_order_id uuid not null references public.export_orders(id) on delete cascade,
  doc_type text not null,
  file_name text not null default '',
  file_path text,
  uploaded_by uuid,
  uploaded_at timestamptz not null default now()
);
create index on public.shipment_documents (export_order_id);
create table public.shipment_expenses (
  id uuid primary key default gen_random_uuid(),
  export_order_id uuid not null references public.export_orders(id),
  category text not null check (category in ('Packaging','Transportation','Freight','Customs & Clearance','Documentation','Other')),
  description text not null default '',
  amount numeric(18,2) not null check (amount > 0),
  expense_date date not null default current_date,
  bank_account_id uuid references public.bank_accounts(id),
  journal_entry_id uuid references public.journal_entries(id),
  created_by uuid,
  created_at timestamptz not null default now()
);
create index on public.shipment_expenses (export_order_id);
create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  commodity_id uuid references public.commodities(id),
  title text not null,
  quantity_kg numeric(18,2) not null default 0,
  quoted_price numeric(18,4) not null default 0,
  currency_code text not null default 'USD' references public.currencies(code),
  stage text not null default 'New Inquiry' check (stage in ('New Inquiry','Quotation Sent','Negotiation','Order Confirmed','Processing','Shipped','Delivered','Payment Received')),
  expected_close date,
  notes text not null default '',
  created_at timestamptz not null default now()
);
create index on public.inquiries (customer_id);

-- ============ PROCESSING ============
create table public.processing_batches (
  id uuid primary key default gen_random_uuid(),
  batch_number text not null unique,
  source_batch_id uuid not null references public.inventory_batches(id),
  export_order_id uuid references public.export_orders(id),
  processing_date date not null default current_date,
  input_kg numeric(18,2) not null check (input_kg > 0),
  output_kg numeric(18,2) not null default 0,
  rejected_kg numeric(18,2) not null default 0,
  wastage_kg numeric(18,2) not null default 0,
  approved_kg numeric(18,2) not null default 0,
  packaging_details text not null default '',
  processing_cost numeric(18,2) not null default 0,
  yield_pct numeric(8,2) generated always as (round(approved_kg / input_kg * 100, 2)) stored,
  status text not null default 'In Progress' check (status in ('In Progress','Awaiting QC','Completed','Rejected')),
  output_batch_id uuid references public.inventory_batches(id),
  notes text not null default '',
  created_by uuid,
  created_at timestamptz not null default now()
);
create index on public.processing_batches (source_batch_id);
create index on public.processing_batches (export_order_id);
alter table public.inventory_batches add constraint inventory_batches_processing_fk foreign key (processing_batch_id) references public.processing_batches(id);
create table public.qc_checklist_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  sort_order int not null default 0,
  active boolean not null default true
);
create table public.quality_inspections (
  id uuid primary key default gen_random_uuid(),
  inspection_number text not null unique,
  processing_batch_id uuid references public.processing_batches(id),
  goods_receipt_id uuid references public.goods_receipts(id),
  inspection_date date not null default current_date,
  inspector text not null default '',
  status text not null default 'Pending' check (status in ('Pending','Passed','Failed')),
  results jsonb not null default '[]'::jsonb,
  remarks text not null default '',
  created_by uuid,
  created_at timestamptz not null default now()
);
create index on public.quality_inspections (processing_batch_id);
create index on public.quality_inspections (goods_receipt_id);

-- ============ RECEIVABLES / PAYABLES ============
create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  invoice_number text not null unique,
  type text not null check (type in ('Sales','Purchase')),
  customer_id uuid references public.customers(id),
  supplier_id uuid references public.suppliers(id),
  export_order_id uuid references public.export_orders(id),
  goods_receipt_id uuid references public.goods_receipts(id),
  invoice_date date not null,
  due_date date not null,
  currency_code text not null default 'PKR' references public.currencies(code),
  exchange_rate numeric(18,6) not null default 1,
  total numeric(18,2) not null,
  paid numeric(18,2) not null default 0,
  status text not null default 'Unpaid' check (status in ('Unpaid','Partially Paid','Paid','Void')),
  journal_entry_id uuid references public.journal_entries(id),
  created_by uuid,
  created_at timestamptz not null default now(),
  check (paid <= total)
);
create index on public.invoices (customer_id);
create index on public.invoices (supplier_id);
create index on public.invoices (export_order_id);
create index on public.invoices (goods_receipt_id);
create table public.invoice_items (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references public.invoices(id) on delete cascade,
  commodity_id uuid references public.commodities(id),
  description text not null default '',
  quantity_kg numeric(18,2) not null default 0,
  rate numeric(18,4) not null default 0,
  amount numeric(18,2) not null default 0
);
create index on public.invoice_items (invoice_id);
create table public.supplier_payments (
  id uuid primary key default gen_random_uuid(),
  payment_number text not null unique,
  supplier_id uuid not null references public.suppliers(id),
  invoice_id uuid references public.invoices(id),
  payment_date date not null,
  amount numeric(18,2) not null check (amount > 0),
  bank_account_id uuid not null references public.bank_accounts(id),
  method text not null default 'Bank Transfer',
  reference text not null default '',
  journal_entry_id uuid references public.journal_entries(id),
  created_by uuid,
  created_at timestamptz not null default now()
);
create index on public.supplier_payments (supplier_id);
create index on public.supplier_payments (invoice_id);
create table public.customer_payments (
  id uuid primary key default gen_random_uuid(),
  receipt_number text not null unique,
  customer_id uuid not null references public.customers(id),
  invoice_id uuid references public.invoices(id),
  payment_date date not null,
  amount numeric(18,2) not null check (amount > 0),
  currency_code text not null references public.currencies(code),
  exchange_rate numeric(18,6) not null,
  amount_pkr numeric(18,2) not null,
  fx_gain_loss numeric(18,2) not null default 0,
  bank_account_id uuid not null references public.bank_accounts(id),
  method text not null default 'Bank Transfer',
  reference text not null default '',
  journal_entry_id uuid references public.journal_entries(id),
  created_by uuid,
  created_at timestamptz not null default now()
);
create index on public.customer_payments (customer_id);
create index on public.customer_payments (invoice_id);
create table public.expenses (
  id uuid primary key default gen_random_uuid(),
  expense_number text not null unique,
  expense_date date not null,
  account_id uuid not null references public.chart_of_accounts(id),
  description text not null default '',
  payee text not null default '',
  amount numeric(18,2) not null check (amount > 0),
  bank_account_id uuid not null references public.bank_accounts(id),
  journal_entry_id uuid references public.journal_entries(id),
  created_by uuid,
  created_at timestamptz not null default now()
);
create index on public.expenses (account_id);
create index on public.expenses (expense_date);

-- ============ HR / PAYROLL ============
create table public.employees (
  id uuid primary key default gen_random_uuid(),
  employee_code text not null unique,
  full_name text not null,
  phone text not null default '',
  email text not null default '',
  cnic text not null default '',
  address text not null default '',
  department_id uuid references public.departments(id),
  designation text not null default '',
  joining_date date not null default current_date,
  status text not null default 'Active' check (status in ('Active','On Leave','Resigned','Terminated')),
  basic_salary numeric(18,2) not null default 0,
  allowances numeric(18,2) not null default 0,
  overtime_rate numeric(18,2) not null default 0,
  bank_name text not null default '',
  bank_account_no text not null default '',
  emergency_contact_name text not null default '',
  emergency_contact_phone text not null default '',
  created_at timestamptz not null default now()
);
create index on public.employees (department_id);
create table public.employee_documents (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references public.employees(id) on delete cascade,
  doc_type text not null default 'Other',
  file_name text not null,
  file_path text not null,
  uploaded_at timestamptz not null default now()
);
create index on public.employee_documents (employee_id);
create table public.attendance (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references public.employees(id) on delete cascade,
  att_date date not null default current_date,
  status text not null default 'Present' check (status in ('Present','Absent','Half-day','Late','Leave','Holiday')),
  check_in time,
  check_out time,
  overtime_hours numeric(6,2) not null default 0,
  notes text not null default '',
  unique (employee_id, att_date)
);
create index on public.attendance (att_date);
create table public.leaves (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references public.employees(id) on delete cascade,
  leave_type text not null default 'Annual' check (leave_type in ('Annual','Sick','Casual','Unpaid')),
  start_date date not null,
  end_date date not null,
  reason text not null default '',
  status text not null default 'Pending' check (status in ('Pending','Approved','Rejected')),
  decided_by uuid,
  created_at timestamptz not null default now(),
  check (end_date >= start_date)
);
create index on public.leaves (employee_id);
create table public.employee_loans (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references public.employees(id),
  loan_type text not null default 'Advance' check (loan_type in ('Advance','Loan')),
  amount numeric(18,2) not null check (amount > 0),
  monthly_installment numeric(18,2) not null check (monthly_installment > 0),
  balance numeric(18,2) not null check (balance >= 0),
  issue_date date not null,
  journal_entry_id uuid references public.journal_entries(id),
  created_at timestamptz not null default now()
);
create index on public.employee_loans (employee_id);
create table public.payroll_runs (
  id uuid primary key default gen_random_uuid(),
  run_number text not null unique,
  period_month date not null unique,
  status text not null default 'Draft' check (status in ('Draft','Approved','Paid')),
  total_gross numeric(18,2) not null default 0,
  total_deductions numeric(18,2) not null default 0,
  total_net numeric(18,2) not null default 0,
  approved_by uuid,
  approved_at timestamptz,
  paid_date date,
  bank_account_id uuid references public.bank_accounts(id),
  accrual_journal_id uuid references public.journal_entries(id),
  payment_journal_id uuid references public.journal_entries(id),
  created_by uuid,
  created_at timestamptz not null default now()
);
create table public.payroll (
  id uuid primary key default gen_random_uuid(),
  payroll_run_id uuid not null references public.payroll_runs(id) on delete cascade,
  employee_id uuid not null references public.employees(id),
  working_days int not null default 0,
  present_days numeric(6,2) not null default 0,
  absent_days numeric(6,2) not null default 0,
  half_days numeric(6,2) not null default 0,
  unpaid_leave_days numeric(6,2) not null default 0,
  overtime_hours numeric(8,2) not null default 0,
  basic numeric(18,2) not null default 0,
  allowances numeric(18,2) not null default 0,
  bonus numeric(18,2) not null default 0,
  overtime_pay numeric(18,2) not null default 0,
  absence_deduction numeric(18,2) not null default 0,
  statutory_deductions numeric(18,2) not null default 0,
  loan_deduction numeric(18,2) not null default 0,
  other_deductions numeric(18,2) not null default 0,
  gross numeric(18,2) not null default 0,
  net numeric(18,2) not null default 0,
  breakdown jsonb not null default '[]'::jsonb,
  payment_status text not null default 'Pending',
  unique (payroll_run_id, employee_id)
);
create index on public.payroll (employee_id);

-- ============ LOGISTICS ============
create table public.transport_vendors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  service_type text not null default 'Transporter',
  contact_person text not null default '',
  phone text not null default '',
  notes text not null default '',
  active boolean not null default true
);
create table public.vehicles (
  id uuid primary key default gen_random_uuid(),
  registration_no text not null unique,
  vehicle_type text not null default 'Reefer Truck',
  capacity_kg numeric(18,2) not null default 0,
  refrigerated boolean not null default true,
  vendor_id uuid references public.transport_vendors(id),
  status text not null default 'Available'
);
create index on public.vehicles (vendor_id);
create table public.drivers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null default '',
  license_no text not null default '',
  vendor_id uuid references public.transport_vendors(id),
  active boolean not null default true
);
create index on public.drivers (vendor_id);
create table public.transport_trips (
  id uuid primary key default gen_random_uuid(),
  trip_number text not null unique,
  trip_type text not null default 'Procurement Pickup' check (trip_type in ('Procurement Pickup','Warehouse Transfer','Export Dispatch')),
  trip_date date not null default current_date,
  vehicle_id uuid references public.vehicles(id),
  driver_id uuid references public.drivers(id),
  vendor_id uuid references public.transport_vendors(id),
  pickup_location text not null default '',
  dropoff_location text not null default '',
  goods_receipt_id uuid references public.goods_receipts(id),
  export_order_id uuid references public.export_orders(id),
  cost numeric(18,2) not null default 0,
  status text not null default 'Scheduled' check (status in ('Scheduled','In Transit','Delivered','Cancelled')),
  delivered_at timestamptz,
  received_by text not null default '',
  paid boolean not null default false,
  journal_entry_id uuid references public.journal_entries(id),
  notes text not null default '',
  created_at timestamptz not null default now()
);
create index on public.transport_trips (vehicle_id);
create index on public.transport_trips (driver_id);
create index on public.transport_trips (vendor_id);
create index on public.transport_trips (goods_receipt_id);
create index on public.transport_trips (export_order_id);

-- ============ SYSTEM ============
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  dedupe_key text not null unique,
  type text not null,
  module text not null,
  severity text not null default 'info',
  title text not null,
  message text not null default '',
  link text not null default '',
  created_at timestamptz not null default now()
);
create table public.notification_reads (
  notification_id uuid not null references public.notifications(id) on delete cascade,
  user_id uuid not null,
  read_at timestamptz not null default now(),
  primary key (notification_id, user_id)
);
create index on public.notification_reads (user_id);
create table public.notification_preferences (
  role public.app_role not null,
  type text not null,
  enabled boolean not null default true,
  primary key (role, type)
);
create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  table_name text not null,
  record_id text,
  action text not null,
  changed_by uuid,
  old_data jsonb,
  new_data jsonb,
  created_at timestamptz not null default now()
);
create index on public.audit_logs (table_name, created_at desc);
create index on public.audit_logs (created_at desc);
