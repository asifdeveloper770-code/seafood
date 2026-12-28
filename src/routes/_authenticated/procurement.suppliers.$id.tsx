import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase, unwrap } from "@/lib/db";
import { date, kg, money, n, pct } from "@/lib/format";
import { exportDocumentPdf } from "@/lib/export";
import { pageHead } from "@/lib/head";
import { useAccess } from "@/hooks/use-access";
import { useData } from "@/components/erp/data";
import { DataTable } from "@/components/erp/data-table";
import { Guard } from "@/components/erp/guard";
import { PayButton } from "@/components/erp/payments";
import { Kpi, KV, PageHeader, Panel, Status } from "@/components/erp/ui";

export const Route = createFileRoute("/_authenticated/procurement/suppliers/$id")({
  head: () => pageHead("Supplier ledger"),
  component: () => (
    <Guard module="procurement">
      <SupplierPage />
    </Guard>
  ),
});

function SupplierPage() {
  const { id } = Route.useParams();
  const { can } = useAccess();
  const s = useData(["supplier", id], () => unwrap(supabase.from("suppliers").select("*").eq("id", id).maybeSingle()));
  const bal = useData(["supplier-bal", id], () => unwrap(supabase.from("v_supplier_balances").select("*").eq("supplier_id", id).maybeSingle()));
  const bills = useData(["supplier-bills", id], () => unwrap(supabase.from("invoices").select("id, invoice_number, invoice_date, due_date, total, paid, status, currency_code, exchange_rate, type").eq("supplier_id", id).order("invoice_date")));
  const payments = useData(["supplier-payments", id], () => unwrap(supabase.from("supplier_payments").select("id, payment_number, payment_date, amount, method, reference, invoice:invoices(invoice_number)").eq("supplier_id", id).order("payment_date")));
  const company = useData(["company-full"], () => unwrap(supabase.from("company_settings").select("*").maybeSingle()));
  if (!s || !("id" in s)) return <p className="text-sm text-muted-foreground">Supplier not found.</p>;

  type L = { key: string; date: string; ref: string; desc: string; debit: number; credit: number; balance: number };
  const ledger: L[] = [
    ...bills.map((b) => ({ key: b.id, date: b.invoice_date, ref: b.invoice_number, desc: "Purchase bill", debit: 0, credit: n(b.total), balance: 0 })),
    ...payments.map((p) => ({ key: p.id, date: p.payment_date, ref: p.payment_number, desc: `Payment (${p.method}) for ${p.invoice?.invoice_number ?? ""}`, debit: n(p.amount), credit: 0, balance: 0 })),
  ].sort((a, b) => a.date.localeCompare(b.date) || b.credit - a.credit);
  let run = 0;
  for (const l of ledger) { run += l.credit - l.debit; l.balance = run; }
  const accepted = n(bal && "accepted_kg" in bal ? bal.accepted_kg : 0);
  const rejected = n(bal && "rejected_kg" in bal ? bal.rejected_kg : 0);

  async function statement() {
    if (!s || !("id" in s)) return;
    await exportDocumentPdf({
      title: "Supplier statement", number: `STMT-${s.code}`,
      company: { name: company && "name" in company ? company.name : "SeaTrade", address: company && "address" in company ? company.address : "", phone: company && "phone" in company ? company.phone : "", email: company && "email" in company ? company.email : "" },
      partyTitle: "Supplier", partyLines: [s.name, s.address, s.phone],
      meta: [["Statement date", date(new Date().toISOString())], ["Payment terms", `${s.payment_terms_days} days`]],
      table: { head: ["Date", "Reference", "Description", "Paid", "Billed", "Balance"], body: ledger.map((l) => [date(l.date), l.ref, l.desc, l.debit ? money(l.debit) : "", l.credit ? money(l.credit) : "", money(l.balance)]) },
      totals: [["Balance due", money(run)]],
    });
  }

  return (
    <div className="space-y-4">
      <Link to="/procurement" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Procurement</Link>
      <PageHeader title={s.name} description={`${s.code} · ${s.category} · ${s.location}`} demo actions={<Button variant="outline" onClick={() => void statement()}><FileDown className="size-4" /> Statement (PDF)</Button>} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Total purchases" value={money(bal && "total_purchases" in bal ? bal.total_purchases : 0)} />
        <Kpi label="Total paid" value={money(bal && "total_paid" in bal ? bal.total_paid : 0)} />
        <Kpi label="Outstanding balance" value={money(run)} tone={run > 0 ? "warning" : "success"} />
        <Kpi label="Quality acceptance" value={accepted + rejected ? pct((accepted / (accepted + rejected)) * 100) : "—"} sub={`${kg(accepted)} accepted · ${kg(rejected)} rejected · ${bal && "receipts" in bal ? bal.receipts : 0} deliveries`} />
      </div>
      <Panel title="Supplier details">
        <KV items={[["Contact person", s.contact_person], ["Phone", s.phone], ["Email", s.email], ["Address", s.address], ["Payment terms", `${s.payment_terms_days} days`], ["Last delivery", date(bal && "last_receipt" in bal ? bal.last_receipt : null)], ["Notes", s.notes]]} />
      </Panel>
      <Panel title="Supplier ledger">
        <DataTable rows={ledger} rowKey={(r) => r.key} exportName={`supplier-ledger-${s.code}`} columns={[
          { header: "Date", value: (r) => date(r.date) },
          { header: "Reference", value: (r) => r.ref, className: "font-medium" },
          { header: "Description", value: (r) => r.desc },
          { header: "Paid (Dr)", align: "right", value: (r) => r.debit, cell: (r) => (r.debit ? money(r.debit) : "") },
          { header: "Billed (Cr)", align: "right", value: (r) => r.credit, cell: (r) => (r.credit ? money(r.credit) : "") },
          { header: "Balance", align: "right", value: (r) => r.balance, cell: (r) => money(r.balance) },
        ]} />
      </Panel>
      <Panel title="Bills">
        <DataTable rows={bills} rowKey={(r) => r.id} searchable={false} columns={[
          { header: "Bill", value: (r) => r.invoice_number },
          { header: "Date", value: (r) => date(r.invoice_date) },
          { header: "Due", value: (r) => date(r.due_date) },
          { header: "Amount", align: "right", value: (r) => n(r.total), cell: (r) => money(r.total) },
          { header: "Outstanding", align: "right", value: (r) => n(r.total) - n(r.paid), cell: (r) => money(n(r.total) - n(r.paid)) },
          { header: "Status", value: (r) => r.status, cell: (r) => <Status value={r.status} /> },
          { header: "", value: () => "", cell: (r) => (can("accounting", "edit") ? <PayButton inv={r} /> : null) },
        ]} />
      </Panel>
    </div>
  );
}
