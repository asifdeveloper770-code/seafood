import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, FileDown, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase, unwrap } from "@/lib/db";
import { date, fc, kg, money, n, pct, today } from "@/lib/format";
import { exportDocumentPdf } from "@/lib/export";
import { pageHead } from "@/lib/head";
import { useAccess } from "@/hooks/use-access";
import { insertRow } from "@/components/erp/crud";
import { useAction, useData } from "@/components/erp/data";
import { DataTable } from "@/components/erp/data-table";
import { FormDialog } from "@/components/erp/form-dialog";
import { Guard } from "@/components/erp/guard";
import { strOpts } from "@/components/erp/lookups";
import { PayButton } from "@/components/erp/payments";
import { Kpi, KV, PageHeader, Panel, Status } from "@/components/erp/ui";

export const Route = createFileRoute("/_authenticated/crm/customers/$id")({
  head: () => pageHead("Customer profile"),
  component: () => (
    <Guard module="crm">
      <CustomerPage />
    </Guard>
  ),
});

function CustomerPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { can } = useAccess();
  const c = useData(["customer", id], () => unwrap(supabase.from("customers").select("*, country:countries(name)").eq("id", id).maybeSingle()));
  const sum = useData(["customer-sum", id], () => unwrap(supabase.from("v_customer_summary").select("*").eq("customer_id", id).maybeSingle()));
  const orders = useData(["customer-orders", id], () => unwrap(supabase.from("v_export_profitability").select("*").eq("customer_id", id).order("order_date", { ascending: false })));
  const invoices = useData(["customer-invoices", id], () => unwrap(supabase.from("invoices").select("id, invoice_number, invoice_date, due_date, total, paid, status, currency_code, exchange_rate, type").eq("customer_id", id).order("invoice_date")));
  const payments = useData(["customer-payments", id], () => unwrap(supabase.from("customer_payments").select("id, receipt_number, payment_date, amount, currency_code, exchange_rate, amount_pkr, fx_gain_loss, method, invoice:invoices(invoice_number)").eq("customer_id", id).order("payment_date")));
  const comms = useData(["comms", id], () => unwrap(supabase.from("customer_communications").select("*").eq("customer_id", id).order("comm_date", { ascending: false })));
  const company = useData(["company-full"], () => unwrap(supabase.from("company_settings").select("*").maybeSingle()));
  const [commOpen, setCommOpen] = useState(false);
  const addComm = useAction((v: Record<string, unknown>) => insertRow("customer_communications", { ...(v as Record<string, string>), customer_id: id }), "Communication logged");
  if (!c || !("id" in c)) return <p className="text-sm text-muted-foreground">Customer not found.</p>;
  const s = sum && "customer_id" in sum ? sum : null;
  const revenue = n(s?.revenue_pkr);

  async function statement() {
    if (!c || !("id" in c)) return;
    const co = company && "name" in company ? company : null;
    const lines = [
      ...invoices.map((i) => ({ d: i.invoice_date, ref: i.invoice_number, desc: "Export invoice", dr: n(i.total), cr: 0 })),
      ...payments.map((p) => ({ d: p.payment_date, ref: p.receipt_number, desc: `Payment received (${p.method})`, dr: 0, cr: n(p.amount) })),
    ].sort((a, b) => a.d.localeCompare(b.d));
    let bal = 0;
    await exportDocumentPdf({
      title: "Customer statement", number: `STMT-${c.code}`,
      company: { name: co?.name ?? "", address: co?.address ?? "", phone: co?.phone ?? "", email: co?.email ?? "" },
      partyTitle: "Customer", partyLines: [c.company_name, c.contact_person, c.address, c.country?.name ?? ""],
      meta: [["Statement date", date(today())], ["Currency", c.currency_code], ["Payment terms", `${c.payment_terms_days} days`]],
      table: { head: ["Date", "Reference", "Description", "Invoiced", "Received", "Balance"], body: lines.map((l) => { bal += l.dr - l.cr; return [date(l.d), l.ref, l.desc, l.dr ? l.dr.toFixed(2) : "", l.cr ? l.cr.toFixed(2) : "", bal.toFixed(2)]; }) },
      totals: [["Balance due", fc(bal, c.currency_code)]],
    });
  }

  return (
    <div className="space-y-4">
      <Link to="/crm" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Customers</Link>
      <PageHeader title={c.company_name} description={`${c.code} · ${c.category} · ${c.country?.name ?? ""}`} demo actions={<Button variant="outline" onClick={() => void statement()}><FileDown className="size-4" /> Statement (PDF)</Button>} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Kpi label="Total orders" value={n(s?.total_orders)} />
        <Kpi label="Quantity purchased" value={kg(s?.total_kg)} />
        <Kpi label="Total revenue" value={money(revenue)} tone="teal" />
        <Kpi label="Customer profitability" value={money(s?.profit_pkr)} sub={revenue ? `${pct((n(s?.profit_pkr) / revenue) * 100)} margin` : undefined} tone="success" />
        <Kpi label="Outstanding" value={fc(s?.outstanding_fc, c.currency_code)} sub={`${n(s?.open_invoices)} open invoice(s) · last order ${date(s?.last_order_date)}`} tone="warning" />
      </div>
      <Panel title="Profile">
        <KV items={[["Contact person", c.contact_person], ["Email", c.email], ["Phone", c.phone], ["Address", c.address], ["Payment terms", `${c.payment_terms_days} days`], ["Billing currency", c.currency_code], ["Preferred commodities", c.preferred_commodities], ["Notes", c.notes]]} />
      </Panel>
      <Panel title="Purchase history">
        <DataTable rows={orders} rowKey={(r) => r.export_order_id ?? ""} exportName={`orders-${c.code}`} onRowClick={(r) => void navigate({ to: "/exports/$id", params: { id: r.export_order_id ?? "" } })} columns={[
          { header: "Order", value: (r) => r.order_number, className: "font-medium" },
          { header: "Date", value: (r) => date(r.order_date) },
          { header: "Quantity", align: "right", value: (r) => n(r.total_kg), cell: (r) => kg(r.total_kg) },
          { header: "Value", align: "right", value: (r) => n(r.total_fc), cell: (r) => fc(r.total_fc, r.currency_code ?? "") },
          { header: "Profit", align: "right", value: (r) => n(r.gross_profit), cell: (r) => money(r.gross_profit) },
          { header: "Status", value: (r) => r.status, cell: (r) => <Status value={r.status} /> },
        ]} />
      </Panel>
      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Invoices">
          <DataTable rows={invoices} rowKey={(r) => r.id} searchable={false} columns={[
            { header: "Invoice", value: (r) => r.invoice_number },
            { header: "Due", value: (r) => date(r.due_date) },
            { header: "Total", align: "right", value: (r) => n(r.total), cell: (r) => fc(r.total, r.currency_code) },
            { header: "Outstanding", align: "right", value: (r) => n(r.total) - n(r.paid), cell: (r) => fc(n(r.total) - n(r.paid), r.currency_code) },
            { header: "Status", value: (r) => r.status, cell: (r) => <Status value={r.status !== "Paid" && r.due_date < today() ? "Overdue" : r.status} /> },
            { header: "", value: () => "", cell: (r) => (can("accounting", "edit") ? <PayButton inv={r} /> : null) },
          ]} />
        </Panel>
        <Panel title="Payment history">
          <DataTable rows={payments} rowKey={(r) => r.id} searchable={false} emptyText="No payments yet." columns={[
            { header: "Receipt", value: (r) => r.receipt_number },
            { header: "Date", value: (r) => date(r.payment_date) },
            { header: "Amount", align: "right", value: (r) => n(r.amount), cell: (r) => fc(r.amount, r.currency_code) },
            { header: "Rate", align: "right", value: (r) => n(r.exchange_rate) },
            { header: "PKR", align: "right", value: (r) => n(r.amount_pkr), cell: (r) => money(r.amount_pkr) },
            { header: "FX gain/(loss)", align: "right", value: (r) => n(r.fx_gain_loss), cell: (r) => <span className={n(r.fx_gain_loss) < 0 ? "text-destructive" : "text-success"}>{money(r.fx_gain_loss)}</span> },
          ]} />
        </Panel>
      </div>
      <Panel title="Communication history" actions={can("crm", "edit") && <Button size="sm" variant="outline" onClick={() => setCommOpen(true)}><Plus className="size-4" /> Log communication</Button>}>
        <div className="space-y-3">
          {comms.map((m) => (
            <div key={m.id} className="rounded-md border p-3">
              <p className="text-sm font-medium">{m.subject} <span className="text-xs font-normal text-muted-foreground">· {m.channel} · {date(m.comm_date)}</span></p>
              <p className="mt-1 text-sm text-muted-foreground">{m.summary}</p>
            </div>
          ))}
          {comms.length === 0 && <p className="text-sm text-muted-foreground">No communications logged.</p>}
        </div>
      </Panel>
      <FormDialog open={commOpen} onOpenChange={setCommOpen} title="Log communication"
        fields={[
          { name: "comm_date", label: "Date", type: "date", required: true },
          { name: "channel", label: "Channel", type: "select", options: strOpts(["Email", "Phone", "WhatsApp", "Video call", "Meeting", "Trade show"]) },
          { name: "subject", label: "Subject", required: true, full: true },
          { name: "summary", label: "Summary", type: "textarea" },
        ]}
        initial={{ comm_date: today(), channel: "Email", subject: "", summary: "" }}
        onSubmit={(v) => addComm.mutateAsync(v)} />
    </div>
  );
}
