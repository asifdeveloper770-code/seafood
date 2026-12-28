import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase, unwrap } from "@/lib/db";
import { date, fc, kg, money, n } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { useAccess } from "@/hooks/use-access";
import { CrudTable, insertRow, updateRow } from "@/components/erp/crud";
import { useAction, useData } from "@/components/erp/data";
import { FormDialog } from "@/components/erp/form-dialog";
import { Guard } from "@/components/erp/guard";
import { opt, strOpts, useLookups } from "@/components/erp/lookups";
import { Kpi, PageHeader } from "@/components/erp/ui";

export const Route = createFileRoute("/_authenticated/crm/")({
  head: () => pageHead("Customers & CRM", "International buyers, sales pipeline and communications."),
  component: () => (
    <Guard module="crm">
      <Crm />
    </Guard>
  ),
});

const STAGES = ["New Inquiry", "Quotation Sent", "Negotiation", "Order Confirmed", "Processing", "Shipped", "Delivered", "Payment Received"];
type Customer = { id: string; code: string; company_name: string; contact_person: string; email: string; phone: string; country_id: string | null; address: string; category: string; payment_terms_days: number; preferred_commodities: string; currency_code: string; notes: string; active: boolean };
type Inquiry = { id: string; customer_id: string; commodity_id: string | null; title: string; quantity_kg: number; quoted_price: number; currency_code: string; stage: string; expected_close: string | null; notes: string };

function Crm() {
  const { can } = useAccess();
  const edit = can("crm", "edit");
  const navigate = useNavigate();
  const lk = useLookups();
  const summary = useData(["v_customer_summary"], () => unwrap(supabase.from("v_customer_summary").select("*")));
  const inquiries = useData<Inquiry[]>(["inquiries"], () => unwrap(supabase.from("inquiries").select("*").order("created_at", { ascending: false })));
  const sm = new Map(summary.map((s) => [s.customer_id, s]));
  const ctry = new Map(lk.countries.map((c) => [c.id, c.name]));
  const cust = new Map(lk.customers.map((c) => [c.id, c.company_name]));
  const com = new Map(lk.commodities.map((c) => [c.id, c.name]));
  const [inqOpen, setInqOpen] = useState(false);
  const [editing, setEditing] = useState<Inquiry | null>(null);
  const saveInq = useAction((v: Record<string, unknown>) => (editing ? updateRow("inquiries", editing.id, v as never) : insertRow("inquiries", v as never)), "Pipeline updated");
  const move = useAction(({ inq, dir }: { inq: Inquiry; dir: number }) => {
    const i = STAGES.indexOf(inq.stage) + dir;
    return updateRow("inquiries", inq.id, { stage: STAGES[Math.max(0, Math.min(STAGES.length - 1, i))] ?? inq.stage });
  }, "Stage updated");
  const pipelineValue = inquiries.filter((i) => !["Delivered", "Payment Received"].includes(i.stage)).reduce((s, i) => s + n(i.quantity_kg) * n(i.quoted_price), 0);

  return (
    <div>
      <PageHeader title="Customers & CRM" description="International seafood buyers, purchase history, receivables and sales pipeline." demo />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Active buyers" value={lk.customers.length} tone="teal" />
        <Kpi label="Total revenue" value={money(summary.reduce((s, c) => s + n(c.revenue_pkr), 0))} />
        <Kpi label="Outstanding receivables" value={money(summary.reduce((s, c) => s + n(c.outstanding_pkr), 0))} tone="warning" />
        <Kpi label="Open pipeline opportunities" value={inquiries.filter((i) => !["Delivered", "Payment Received"].includes(i.stage)).length} sub="Inquiries not yet delivered or paid" />
      </div>
      <Tabs defaultValue="customers">
        <TabsList>
          <TabsTrigger value="customers">Customers</TabsTrigger>
          <TabsTrigger value="pipeline">Sales pipeline</TabsTrigger>
        </TabsList>
        <TabsContent value="customers" className="mt-4">
          <CrudTable<Customer>
            tableName="customers"
            order="code"
            ascending
            title="Customer"
            exportName="customers"
            canEdit={edit}
            onRowClick={(r) => void navigate({ to: "/crm/customers/$id", params: { id: r.id } })}
            filters={[{ label: "Country", options: lk.countries.map((c) => c.name), value: (r) => ctry.get(r.country_id ?? "") }]}
            fields={[
              { name: "company_name", label: "Company name", required: true },
              { name: "contact_person", label: "Contact person" },
              { name: "email", label: "Email", type: "email" },
              { name: "phone", label: "Phone" },
              { name: "country_id", label: "Country", type: "select", options: opt(lk.countries, (c) => c.id, (c) => c.name) },
              { name: "category", label: "Buyer category", type: "select", options: strOpts(["Importer", "Importer / Wholesaler", "Distributor", "Retail Chain", "Restaurant Group", "Processor"]) },
              { name: "currency_code", label: "Billing currency", type: "select", options: opt(lk.currencies, (c) => c.code, (c) => c.code) },
              { name: "payment_terms_days", label: "Payment terms (days)", type: "number" },
              { name: "preferred_commodities", label: "Preferred commodities", full: true },
              { name: "address", label: "Address", type: "textarea" },
              { name: "notes", label: "Customer notes", type: "textarea" },
              { name: "active", label: "Active", type: "switch" },
            ]}
            defaults={{ company_name: "", contact_person: "", email: "", phone: "", country_id: "", category: "Importer", currency_code: "USD", payment_terms_days: 30, preferred_commodities: "", address: "", notes: "", active: true }}
            columns={[
              { header: "Code", value: (r) => r.code, className: "font-mono text-xs" },
              { header: "Company", value: (r) => r.company_name, cell: (r) => <div><p className="font-medium">{r.company_name}</p><p className="text-xs text-muted-foreground">{r.contact_person} · {r.email}</p></div> },
              { header: "Country", value: (r) => ctry.get(r.country_id ?? "") },
              { header: "Category", value: (r) => r.category },
              { header: "Orders", align: "right", value: (r) => n(sm.get(r.id)?.total_orders) },
              { header: "Quantity", align: "right", value: (r) => n(sm.get(r.id)?.total_kg), cell: (r) => kg(sm.get(r.id)?.total_kg) },
              { header: "Revenue", align: "right", value: (r) => n(sm.get(r.id)?.revenue_pkr), cell: (r) => money(sm.get(r.id)?.revenue_pkr) },
              { header: "Outstanding", align: "right", value: (r) => n(sm.get(r.id)?.outstanding_fc), cell: (r) => (n(sm.get(r.id)?.outstanding_fc) > 0 ? <span className="font-medium text-warning-foreground">{fc(sm.get(r.id)?.outstanding_fc, r.currency_code)}</span> : "—") },
              { header: "Last order", value: (r) => date(sm.get(r.id)?.last_order_date) },
            ]}
          />
        </TabsContent>
        <TabsContent value="pipeline" className="mt-4">
          {edit && <div className="mb-3 flex justify-end"><Button size="sm" onClick={() => { setEditing(null); setInqOpen(true); }}><Plus className="size-4" /> New inquiry</Button></div>}
          <div className="grid gap-3 overflow-x-auto pb-2 md:grid-cols-4 2xl:grid-cols-8">
            {STAGES.map((st) => {
              const items = inquiries.filter((i) => i.stage === st);
              return (
                <div key={st} className="min-w-52 rounded-lg border bg-muted/40 p-2">
                  <div className="mb-2 flex items-center justify-between px-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{st}</p>
                    <span className="rounded bg-card px-1.5 text-xs">{items.length}</span>
                  </div>
                  <div className="space-y-2">
                    {items.map((i) => (
                      <div key={i.id} className="rounded-md border bg-card p-2.5 shadow-card">
                        <button type="button" className="text-left text-sm font-medium hover:underline" onClick={() => { if (edit) { setEditing(i); setInqOpen(true); } }}>{i.title}</button>
                        <p className="text-xs text-muted-foreground">{cust.get(i.customer_id)}</p>
                        <p className="mt-1 text-xs tabular">{kg(i.quantity_kg)} {i.commodity_id ? `· ${com.get(i.commodity_id)}` : ""}</p>
                        <p className="text-xs tabular">{i.currency_code} {n(i.quoted_price).toFixed(2)}/KG</p>
                        {edit && (
                          <div className="mt-2 flex justify-between">
                            <Button size="icon" variant="ghost" className="size-6" aria-label="Move back" disabled={st === STAGES[0]} onClick={() => move.mutate({ inq: i, dir: -1 })}><ChevronLeft className="size-3" /></Button>
                            <Button size="icon" variant="ghost" className="size-6" aria-label="Move forward" disabled={st === STAGES[STAGES.length - 1]} onClick={() => move.mutate({ inq: i, dir: 1 })}><ChevronRight className="size-3" /></Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
      <FormDialog open={inqOpen} onOpenChange={setInqOpen} title={editing ? "Edit inquiry" : "New inquiry"}
        fields={[
          { name: "title", label: "Title", required: true, full: true },
          { name: "customer_id", label: "Customer", type: "select", required: true, options: opt(lk.customers, (c) => c.id, (c) => c.company_name) },
          { name: "commodity_id", label: "Commodity", type: "select", options: opt(lk.commodities, (c) => c.id, (c) => c.name) },
          { name: "quantity_kg", label: "Quantity (KG)", type: "number" },
          { name: "quoted_price", label: "Quoted price per KG", type: "number" },
          { name: "currency_code", label: "Currency", type: "select", options: opt(lk.currencies, (c) => c.code, (c) => c.code) },
          { name: "stage", label: "Stage", type: "select", options: strOpts(STAGES) },
          { name: "expected_close", label: "Expected close", type: "date" },
          { name: "notes", label: "Notes", type: "textarea" },
        ]}
        initial={editing ? { title: editing.title, customer_id: editing.customer_id, commodity_id: editing.commodity_id ?? "", quantity_kg: editing.quantity_kg, quoted_price: editing.quoted_price, currency_code: editing.currency_code, stage: editing.stage, expected_close: editing.expected_close ?? "", notes: editing.notes } : { title: "", customer_id: "", commodity_id: "", quantity_kg: 0, quoted_price: 0, currency_code: "USD", stage: "New Inquiry", expected_close: "", notes: "" }}
        onSubmit={(v) => saveInq.mutateAsync(v)} />
    </div>
  );
}
