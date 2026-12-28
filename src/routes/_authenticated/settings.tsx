import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, Save, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { rpc, supabase, unwrap, uploadDocument } from "@/lib/db";
import { date, today } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { ROLE_LABELS, useAccess } from "@/hooks/use-access";
import { CrudTable, deleteRow, insertRow, updateRow } from "@/components/erp/crud";
import { useAction, useData } from "@/components/erp/data";
import { DataTable } from "@/components/erp/data-table";
import { FormFields, cleanValues, type FieldDef, type Values } from "@/components/erp/form-dialog";
import { Guard } from "@/components/erp/guard";
import { DOC_TYPES, opt, strOpts, useLookups } from "@/components/erp/lookups";
import { Panel, PageHeader, Status } from "@/components/erp/ui";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => pageHead("Settings", "Company, users, permissions, currencies and master data."),
  component: () => (
    <Guard module="settings">
      <Settings />
    </Guard>
  ),
});

const MODULES = ["dashboard", "commodities", "procurement", "inventory", "processing", "exports", "crm", "accounting", "hr", "payroll", "logistics", "reports", "settings", "audit"];
const ROLES = Object.keys(ROLE_LABELS).filter((r) => r !== "admin");
const NOTIF_TYPES: [string, string][] = [["low_stock", "Low inventory"], ["holding_time", "Holding time"], ["unusual_adjustment", "Unusual inventory adjustments"], ["supplier_payment_due", "Pending supplier payments"], ["customer_invoice_overdue", "Overdue customer invoices"], ["shipment_upcoming", "Upcoming shipments"], ["shipment_delayed", "Delayed shipments"], ["documents_pending", "Pending export documents"], ["quality_issue", "Processing quality issues"], ["payroll_pending_approval", "Payroll pending approval"], ["salary_payment_due", "Salary payment reminders"]];

function Settings() {
  const { can, is_admin } = useAccess();
  const edit = can("settings", "edit");
  return (
    <div>
      <PageHeader title="System settings" description="Company profile, users and permissions, currencies and master data." />
      <Tabs defaultValue="company">
        <TabsList className="flex h-auto flex-wrap">
          <TabsTrigger value="company">Company</TabsTrigger>
          {is_admin && <TabsTrigger value="users">Users & roles</TabsTrigger>}
          {is_admin && <TabsTrigger value="permissions">Permissions</TabsTrigger>}
          <TabsTrigger value="notifications">Notification preferences</TabsTrigger>
          <TabsTrigger value="finance">Financial year & currencies</TabsTrigger>
          <TabsTrigger value="master">Master data</TabsTrigger>
          <TabsTrigger value="documents">Document requirements</TabsTrigger>
          <TabsTrigger value="numbering">Document numbering</TabsTrigger>
        </TabsList>
        <TabsContent value="company" className="mt-4"><Company edit={edit} /></TabsContent>
        {is_admin && <TabsContent value="users" className="mt-4"><Users /></TabsContent>}
        {is_admin && <TabsContent value="permissions" className="mt-4"><Permissions /></TabsContent>}
        <TabsContent value="notifications" className="mt-4"><NotifPrefs edit={edit} /></TabsContent>
        <TabsContent value="finance" className="mt-4"><Finance edit={edit} /></TabsContent>
        <TabsContent value="master" className="mt-4"><Master edit={edit} /></TabsContent>
        <TabsContent value="documents" className="mt-4"><DocReqs edit={edit} /></TabsContent>
        <TabsContent value="numbering" className="mt-4"><Numbering edit={edit} /></TabsContent>
      </Tabs>
    </div>
  );
}

function Company({ edit }: { edit: boolean }) {
  const c = useData(["company-full"], () => unwrap(supabase.from("company_settings").select("*").maybeSingle()));
  const fields: FieldDef[] = [
    { name: "name", label: "Company name", required: true },
    { name: "ntn", label: "NTN / tax number" },
    { name: "phone", label: "Phone" },
    { name: "email", label: "Email", type: "email" },
    { name: "tagline", label: "Tagline", full: true },
    { name: "address", label: "Address", type: "textarea" },
    { name: "demo_mode", label: "Show DEMO DATA labels", type: "switch" },
  ];
  const init: Values = c && "id" in c ? { name: c.name, ntn: c.ntn, phone: c.phone, email: c.email, tagline: c.tagline, address: c.address, demo_mode: c.demo_mode } : {};
  const [v, setV] = useState<Values>(init);
  const save = useAction(() => updateRow("company_settings", "1", { ...cleanValues(fields, v), updated_at: new Date().toISOString() }), "Company settings saved");
  const file = useRef<HTMLInputElement>(null);
  const logo = useAction(async (f: File) => {
    const path = await uploadDocument("company", f);
    await updateRow("company_settings", "1", { logo_path: path });
  }, "Logo uploaded");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const logoPath = c && "logo_path" in c ? c.logo_path : null;
  useEffect(() => {
    if (logoPath) void supabase.storage.from("documents").createSignedUrl(logoPath, 3600).then((r) => setLogoUrl(r.data?.signedUrl ?? null));
  }, [logoPath]);
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]">
      <Panel title="Company information">
        <fieldset disabled={!edit} className="space-y-4">
          <FormFields fields={fields} values={v} onChange={(k, x) => setV({ ...v, [k]: x })} />
          {edit && <Button onClick={() => save.mutate(undefined)} disabled={save.isPending}><Save className="size-4" /> Save</Button>}
        </fieldset>
      </Panel>
      <Panel title="Company logo">
        <div className="grid aspect-video place-items-center rounded-md border bg-muted">
          {logoUrl ? <img src={logoUrl} alt="Company logo" className="max-h-28 object-contain" /> : <span className="text-xs text-muted-foreground">No logo uploaded</span>}
        </div>
        <input ref={file} type="file" accept="image/*" className="hidden" aria-label="Logo file" onChange={(e) => { const f = e.target.files?.[0]; if (f) { setLogoUrl(null); logo.mutate(f); } e.target.value = ""; }} />
        {edit && <Button variant="outline" className="mt-3 w-full" onClick={() => file.current?.click()}><Upload className="size-4" /> Upload logo</Button>}
      </Panel>
    </div>
  );
}

type U = { id: string; full_name: string; email: string; created_at: string; roles: string[] };
function Users() {
  const users = useData<U[]>(["admin-users"], () => rpc<U[]>("admin_list_users"));
  const { user_id } = useAccess();
  const [pick, setPick] = useState<Record<string, string>>({});
  const add = useAction(({ uid, role }: { uid: string; role: string }) => insertRow("user_roles", { user_id: uid, role }), "Role assigned");
  const remove = useAction(async ({ uid, role }: { uid: string; role: string }) => unwrap(supabase.from("user_roles").delete().eq("user_id", uid).eq("role", role as never)), "Role removed");
  return (
    <Panel title="Users and roles">
      <p className="mb-3 text-sm text-muted-foreground">People create their own account on the sign-in page; assign their roles here. A user can hold several roles.</p>
      <DataTable rows={users} rowKey={(r) => r.id} columns={[
        { header: "User", value: (r) => r.full_name, cell: (r) => <div><p className="font-medium">{r.full_name}</p><p className="text-xs text-muted-foreground">{r.email}</p></div> },
        { header: "Joined", value: (r) => date(r.created_at) },
        { header: "Roles", value: (r) => r.roles.join(", "), cell: (r) => (
          <div className="flex flex-wrap gap-1">
            {r.roles.map((role) => (
              <span key={role} className="inline-flex items-center gap-1 rounded bg-secondary px-2 py-0.5 text-xs">
                {ROLE_LABELS[role] ?? role}
                {!(r.id === user_id && role === "admin") && <button type="button" aria-label={`Remove ${ROLE_LABELS[role] ?? role}`} onClick={() => remove.mutate({ uid: r.id, role })}><X className="size-3" /></button>}
              </span>
            ))}
          </div>
        ) },
        { header: "Add role", value: () => "", cell: (r) => (
          <div className="flex gap-1">
            <Select value={pick[r.id] ?? ""} onValueChange={(v) => setPick({ ...pick, [r.id]: v })}>
              <SelectTrigger className="h-8 w-48" aria-label={`Role for ${r.full_name}`}><SelectValue placeholder="Choose role" /></SelectTrigger>
              <SelectContent>{Object.entries(ROLE_LABELS).filter(([k]) => !r.roles.includes(k)).map(([k, l]) => <SelectItem key={k} value={k}>{l}</SelectItem>)}</SelectContent>
            </Select>
            <Button size="sm" variant="outline" disabled={!pick[r.id]} onClick={() => add.mutate({ uid: r.id, role: pick[r.id] ?? "" })}><Plus className="size-4" /></Button>
          </div>
        ) },
      ]} />
    </Panel>
  );
}

function Permissions() {
  const rows = useData(["role-perms"], () => unwrap(supabase.from("role_permissions").select("*")));
  const get = (role: string, m: string) => rows.find((r) => r.role === role && r.module === m);
  const set = useAction(async ({ role, module, field, value }: { role: string; module: string; field: "can_view" | "can_edit"; value: boolean }) => {
    const cur = get(role, module);
    const next = { can_view: cur?.can_view ?? false, can_edit: cur?.can_edit ?? false, [field]: value };
    if (field === "can_edit" && value) next.can_view = true;
    if (field === "can_view" && !value) next.can_edit = false;
    await unwrap(supabase.from("role_permissions").upsert({ role: role as never, module, ...next }, { onConflict: "role,module" }));
  }, "Permission updated");
  return (
    <Panel title="Role permissions">
      <p className="mb-3 text-sm text-muted-foreground">Administrators always have full access. Changes take effect immediately and are enforced by the database for every request.</p>
      <div className="overflow-x-auto rounded-md border">
        <table className="w-full text-xs">
          <thead className="bg-muted/60">
            <tr>
              <th className="p-2 text-left">Module</th>
              {ROLES.map((r) => <th key={r} className="p-2 text-center font-semibold">{ROLE_LABELS[r]}</th>)}
            </tr>
          </thead>
          <tbody>
            {MODULES.map((m) => (
              <tr key={m} className="border-t">
                <td className="p-2 font-medium capitalize">{m}</td>
                {ROLES.map((r) => {
                  const p = get(r, m);
                  return (
                    <td key={r} className="p-2 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <label className="flex items-center gap-1"><Checkbox aria-label={`${ROLE_LABELS[r]} view ${m}`} checked={p?.can_view ?? false} onCheckedChange={(c) => set.mutate({ role: r, module: m, field: "can_view", value: c === true })} />View</label>
                        <label className="flex items-center gap-1"><Checkbox aria-label={`${ROLE_LABELS[r]} edit ${m}`} checked={p?.can_edit ?? false} onCheckedChange={(c) => set.mutate({ role: r, module: m, field: "can_edit", value: c === true })} />Edit</label>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

function NotifPrefs({ edit }: { edit: boolean }) {
  const rows = useData(["notif-prefs"], () => unwrap(supabase.from("notification_preferences").select("*")));
  const enabled = (role: string, t: string) => rows.find((r) => r.role === role && r.type === t)?.enabled ?? true;
  const set = useAction(({ role, type, value }: { role: string; type: string; value: boolean }) => unwrap(supabase.from("notification_preferences").upsert({ role: role as never, type, enabled: value }, { onConflict: "role,type" })), "Preference saved");
  const roles = Object.keys(ROLE_LABELS);
  return (
    <Panel title="Notification preferences by role">
      <p className="mb-3 text-sm text-muted-foreground">A role only sees alerts for modules it can view. Untick to mute an alert type for that role.</p>
      <div className="overflow-x-auto rounded-md border">
        <table className="w-full text-xs">
          <thead className="bg-muted/60"><tr><th className="p-2 text-left">Alert</th>{roles.map((r) => <th key={r} className="p-2 text-center">{ROLE_LABELS[r]}</th>)}</tr></thead>
          <tbody>
            {NOTIF_TYPES.map(([t, l]) => (
              <tr key={t} className="border-t">
                <td className="p-2 font-medium">{l}</td>
                {roles.map((r) => <td key={r} className="p-2 text-center"><Checkbox aria-label={`${l} for ${ROLE_LABELS[r]}`} disabled={!edit} checked={enabled(r, t)} onCheckedChange={(c) => set.mutate({ role: r, type: t, value: c === true })} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

type FY = { id: string; name: string; start_date: string; end_date: string; is_current: boolean };
type Cur = { id: string; code: string; name: string; symbol: string; is_base: boolean; active: boolean };
type Rate = { id: string; currency_code: string; rate_date: string; rate: number };
function Finance({ edit }: { edit: boolean }) {
  const lk = useLookups();
  const currencies = useData<Cur[]>(["currencies-all"], async () => (await unwrap(supabase.from("currencies").select("*").order("code"))).map((c) => ({ ...c, id: c.code })));
  return (
    <div className="space-y-6">
      <Panel title="Financial years">
        <CrudTable<FY> tableName="financial_years" order="start_date" title="Financial year" canEdit={edit}
          fields={[{ name: "name", label: "Name", required: true }, { name: "start_date", label: "Start", type: "date", required: true }, { name: "end_date", label: "End", type: "date", required: true }, { name: "is_current", label: "Current year", type: "switch" }]}
          defaults={{ name: "", start_date: "", end_date: "", is_current: false }}
          columns={[{ header: "Year", value: (r) => r.name }, { header: "Start", value: (r) => date(r.start_date) }, { header: "End", value: (r) => date(r.end_date) }, { header: "Current", value: (r) => (r.is_current ? "Yes" : ""), cell: (r) => (r.is_current ? <Status value="Active" /> : "") }]} />
      </Panel>
      <Panel title="Currencies (base currency: PKR)">
        <CurrencyTable rows={currencies} edit={edit} />
      </Panel>
      <Panel title="Exchange rates (PKR per unit) — transaction-date rates">
        <CrudTable<Rate> tableName="exchange_rates" order="rate_date" title="Exchange rate" exportName="exchange-rates" canEdit={edit}
          filters={[{ label: "Currency", options: lk.currencies.map((c) => c.code), value: (r) => r.currency_code }]}
          fields={[{ name: "currency_code", label: "Currency", type: "select", required: true, options: opt(lk.currencies.filter((c) => c.code !== "PKR"), (c) => c.code, (c) => c.code) }, { name: "rate_date", label: "Date", type: "date", required: true }, { name: "rate", label: "Rate (PKR)", type: "number", required: true }]}
          defaults={{ currency_code: "USD", rate_date: today(), rate: "" }}
          columns={[{ header: "Currency", value: (r) => r.currency_code }, { header: "Date", value: (r) => date(r.rate_date) }, { header: "Rate", align: "right", value: (r) => r.rate }]} />
      </Panel>
    </div>
  );
}
function CurrencyTable({ rows, edit }: { rows: Cur[]; edit: boolean }) {
  const add = useAction((v: Values) => insertRow("currencies", v), "Currency added");
  const toggle = useAction((c: Cur) => updateRow("currencies", c.code, { active: !c.active }, "code"), "Currency updated");
  const del = useAction((c: Cur) => deleteRow("currencies", c.code, "code"), "Currency removed");
  const [v, setV] = useState<Values>({ code: "", name: "", symbol: "" });
  const fields: FieldDef[] = [{ name: "code", label: "Code (e.g. GBP)", required: true }, { name: "name", label: "Name", required: true }, { name: "symbol", label: "Symbol" }];
  return (
    <div className="space-y-3">
      <DataTable rows={rows} rowKey={(r) => r.code} searchable={false} columns={[
        { header: "Code", value: (r) => r.code }, { header: "Name", value: (r) => r.name }, { header: "Symbol", value: (r) => r.symbol },
        { header: "Status", value: (r) => (r.is_base ? "Base" : r.active ? "Active" : "Inactive"), cell: (r) => <Status value={r.is_base ? "Base currency" : r.active ? "Active" : "Inactive"} /> },
        { header: "", value: () => "", cell: (r) => edit && !r.is_base ? <div className="flex gap-1"><Button size="sm" variant="ghost" onClick={() => toggle.mutate(r)}>{r.active ? "Deactivate" : "Activate"}</Button><Button size="sm" variant="ghost" onClick={() => del.mutate(r)}>Delete</Button></div> : null },
      ]} />
      {edit && (
        <div className="flex flex-wrap items-end gap-2 rounded-md border p-3">
          <div className="flex-1"><FormFields fields={fields} values={v} onChange={(k, x) => setV({ ...v, [k]: x })} /></div>
          <Button disabled={!v["code"] || !v["name"]} onClick={() => add.mutate({ code: String(v["code"]).toUpperCase(), name: v["name"] ?? "", symbol: v["symbol"] ?? "" }, { onSuccess: () => setV({ code: "", name: "", symbol: "" }) })}><Plus className="size-4" /> Add currency</Button>
        </div>
      )}
    </div>
  );
}

type Simple = { id: string; name: string; active: boolean };
type Country = { id: string; name: string; code: string; active: boolean };
type Unit = { id: string; name: string; abbreviation: string };
type Rule = { id: string; name: string; calc_type: string; basis: string; value: number; min_salary: number; active: boolean };
function Master({ edit }: { edit: boolean }) {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Panel title="Countries">
        <CrudTable<Country> tableName="countries" order="name" ascending title="Country" canEdit={edit}
          fields={[{ name: "name", label: "Country", required: true }, { name: "code", label: "ISO code" }, { name: "active", label: "Active", type: "switch" }]}
          defaults={{ name: "", code: "", active: true }} columns={[{ header: "Country", value: (r) => r.name }, { header: "Code", value: (r) => r.code }]} />
      </Panel>
      <Panel title="Departments">
        <CrudTable<Simple> tableName="departments" order="name" ascending title="Department" canEdit={edit}
          fields={[{ name: "name", label: "Department", required: true }, { name: "active", label: "Active", type: "switch" }]}
          defaults={{ name: "", active: true }} columns={[{ header: "Department", value: (r) => r.name }]} />
      </Panel>
      <Panel title="Units of measurement">
        <CrudTable<Unit> tableName="units" order="name" ascending title="Unit" canEdit={edit}
          fields={[{ name: "name", label: "Unit", required: true }, { name: "abbreviation", label: "Abbreviation", required: true }]}
          defaults={{ name: "", abbreviation: "" }} columns={[{ header: "Unit", value: (r) => r.name }, { header: "Abbreviation", value: (r) => r.abbreviation }]} />
      </Panel>
      <Panel title="Payment methods">
        <CrudTable<Simple> tableName="payment_methods" order="name" ascending title="Payment method" canEdit={edit}
          fields={[{ name: "name", label: "Method", required: true }, { name: "active", label: "Active", type: "switch" }]}
          defaults={{ name: "", active: true }} columns={[{ header: "Method", value: (r) => r.name }]} />
      </Panel>
      <Panel title="Tax configurations (payroll deductions)" className="xl:col-span-2">
        <CrudTable<Rule> tableName="deduction_rules" order="name" ascending title="Tax rule" canEdit={edit || false}
          fields={[{ name: "name", label: "Name", required: true, full: true }, { name: "calc_type", label: "Calculation", type: "select", options: [{ value: "percent", label: "Percentage" }, { value: "fixed", label: "Fixed" }] }, { name: "basis", label: "Basis", type: "select", options: [{ value: "basic", label: "Basic" }, { value: "gross", label: "Gross" }] }, { name: "value", label: "Rate / amount", type: "number" }, { name: "min_salary", label: "Threshold (PKR)", type: "number" }, { name: "active", label: "Active", type: "switch" }]}
          defaults={{ name: "", calc_type: "percent", basis: "gross", value: 0, min_salary: 0, active: true }}
          columns={[{ header: "Rule", value: (r) => r.name }, { header: "Calculation", value: (r) => (r.calc_type === "percent" ? `${r.value}% of ${r.basis}` : `PKR ${r.value}`) }, { header: "Threshold", value: (r) => r.min_salary }]} />
      </Panel>
      <div className="flex flex-wrap gap-3 text-sm xl:col-span-2">
        <span className="text-muted-foreground">Also configured in their modules:</span>
        <Link to="/commodities" className="text-teal hover:underline">Commodities & product grades</Link>
        <Link to="/inventory" className="text-teal hover:underline">Warehouses</Link>
        <Link to="/accounting" className="text-teal hover:underline">Chart of accounts & bank accounts</Link>
      </div>
    </div>
  );
}

type Req = { id: string; doc_type: string; commodity_category: string | null; country_id: string | null; required: boolean };
function DocReqs({ edit }: { edit: boolean }) {
  const lk = useLookups();
  const ctry = new Map(lk.countries.map((c) => [c.id, c.name]));
  return (
    <Panel title="Export document requirements">
      <p className="mb-3 text-sm text-muted-foreground">Set which documents each shipment needs by destination country and commodity category. Leave country or category blank to apply to all. Orders cannot reach "Ready for Dispatch" until the required documents are uploaded.</p>
      <CrudTable<Req> tableName="document_requirements" order="doc_type" ascending title="Requirement" canEdit={edit}
        toFormValues={(r) => ({ doc_type: r.doc_type, country_id: r.country_id ?? "", commodity_category: r.commodity_category ?? "", required: r.required })}
        fields={[
          { name: "doc_type", label: "Document", type: "select", required: true, options: strOpts(DOC_TYPES) },
          { name: "country_id", label: "Destination country", type: "select", options: [{ value: "", label: "All countries" }, ...opt(lk.countries, (c) => c.id, (c) => c.name)] },
          { name: "commodity_category", label: "Commodity category", type: "select", options: [{ value: "", label: "All categories" }, ...strOpts(["Crab", "Lobster", "Shrimp", "Prawn", "Other Seafood"])] },
          { name: "required", label: "Required", type: "switch" },
        ]}
        defaults={{ doc_type: "Health Certificate", country_id: "", commodity_category: "", required: true }}
        columns={[{ header: "Document", value: (r) => r.doc_type }, { header: "Country", value: (r) => (r.country_id ? ctry.get(r.country_id) : "All countries") }, { header: "Commodity", value: (r) => r.commodity_category || "All categories" }, { header: "Required", value: (r) => (r.required ? "Yes" : "No") }]} />
    </Panel>
  );
}

type Seq = { id: string; doc_type: string; label: string; prefix: string; next_number: number; padding: number };
function Numbering({ edit }: { edit: boolean }) {
  const rows = useData<Seq[]>(["doc-seq"], async () => (await unwrap(supabase.from("doc_sequences").select("*").order("label"))).map((r) => ({ ...r, id: r.doc_type })));
  return (
    <Panel title="Document numbering">
      <CrudTable<Seq> tableName="doc_sequences" order="label" ascending title="Numbering" rows={rows} idKey="doc_type" allowCreate={false} canEdit={edit} canDelete={false}
        fields={[{ name: "prefix", label: "Prefix", required: true }, { name: "next_number", label: "Next number", type: "number" }, { name: "padding", label: "Digits", type: "number" }]}
        defaults={{ prefix: "", next_number: 1, padding: 4 }}
        columns={[{ header: "Document", value: (r) => r.label }, { header: "Prefix", value: (r) => r.prefix }, { header: "Next number", value: (r) => `${r.prefix}${String(r.next_number).padStart(r.padding, "0")}` }]} />
    </Panel>
  );
}
