import { useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Circle, FileDown, FileText, PackagePlus, Pencil, Plus, Receipt, Trash2, Undo2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { openDocument, rpc, supabase, unwrap, uploadDocument } from "@/lib/db";
import { date, dateTime, fc, kg, money, n, pct, today } from "@/lib/format";
import { exportDocumentPdf } from "@/lib/export";
import { pageHead } from "@/lib/head";
import { useAccess } from "@/hooks/use-access";
import { ConfirmButton } from "@/components/erp/confirm";
import { useAction, useData } from "@/components/erp/data";
import { DataTable } from "@/components/erp/data-table";
import { FormDialog } from "@/components/erp/form-dialog";
import { Guard } from "@/components/erp/guard";
import { batchesQuery, type Batch } from "@/components/erp/inventory-shared";
import { DOC_TYPES, EXPORT_STATUSES, opt, strOpts, useLookups } from "@/components/erp/lookups";
import { PayButton } from "@/components/erp/payments";
import { KV, PageHeader, Panel, Status } from "@/components/erp/ui";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/exports/$id")({
  head: () => pageHead("Export order"),
  component: () => (
    <Guard module="exports">
      <ExportOrder />
    </Guard>
  ),
});

const FLOW = EXPORT_STATUSES.filter((s) => s !== "Cancelled");

function ExportOrder() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { can } = useAccess();
  const edit = can("exports", "edit");
  const lk = useLookups();
  const o = useData(["export", id], () =>
    unwrap(supabase.from("export_orders").select("*, customer:customers(id, company_name, contact_person, email, phone, address, payment_terms_days), country:countries(id, name), items:export_order_items(id, quantity_kg, price_per_kg, amount, grade, packaging, commodity:commodities(id, name, sku, category), allocations:stock_allocations(id, quantity_kg, status, batch:inventory_batches(id, batch_number, unit_cost, warehouse:warehouses(name))))").eq("id", id).maybeSingle()),
  );
  const ship = useData(["shipment", id], () => unwrap(supabase.from("shipments").select("*").eq("export_order_id", id).maybeSingle()));
  const events = useData(["events", id], () => unwrap(supabase.from("shipment_events").select("*").eq("export_order_id", id).order("event_time")));
  const docs = useData(["docs", id], () => unwrap(supabase.from("shipment_documents").select("*").eq("export_order_id", id).order("uploaded_at")));
  const required = useData(["required-docs", id], () => rpc<string[]>("required_documents", { p_order: id }));
  const expenses = useData(["ship-exp", id], () => unwrap(supabase.from("shipment_expenses").select("*").eq("export_order_id", id).order("expense_date")));
  const profit = useData(["profit", id], () => unwrap(supabase.from("v_export_profitability").select("*").eq("export_order_id", id).maybeSingle()));
  const invoices = useData(["order-invoices", id], () => unwrap(supabase.from("invoices").select("id, invoice_number, invoice_date, due_date, total, paid, status, currency_code, exchange_rate, type").eq("export_order_id", id)));
  const trips = useData(["order-trips", id], () => unwrap(supabase.from("transport_trips").select("id, trip_number, trip_date, pickup_location, dropoff_location, cost, status").eq("export_order_id", id)));
  const company = useData(["company-full"], () => unwrap(supabase.from("company_settings").select("*").maybeSingle()));

  const [statusOpen, setStatusOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [shipOpen, setShipOpen] = useState(false);
  const [itemOpen, setItemOpen] = useState(false);
  const [allocItem, setAllocItem] = useState<string | null>(null);
  const [expOpen, setExpOpen] = useState(false);
  const [invOpen, setInvOpen] = useState(false);

  const setStatus = useAction((v: Record<string, unknown>) => rpc("set_export_status", { p_order: id, p_status: v["status"], p_note: v["note"] ?? "", p_time: new Date(`${String(v["date"])}T${new Date().toTimeString().slice(0, 8)}`).toISOString() }), "Shipment status updated");
  const saveHeader = useAction((v: Record<string, unknown>) => unwrap(supabase.from("export_orders").update({ destination_country_id: (v["destination_country_id"] as string) || null, currency_code: String(v["currency_code"]), exchange_rate: Number(v["exchange_rate"]), payment_terms: String(v["payment_terms"]), notes: String(v["notes"]) }).eq("id", id)), "Order updated");
  const saveShip = useAction((v: Record<string, unknown>) => unwrap(supabase.from("shipments").update(v as never).eq("export_order_id", id)), "Shipment details saved");
  const addItem = useAction((v: Record<string, unknown>) => unwrap(supabase.from("export_order_items").insert({ export_order_id: id, commodity_id: String(v["commodity_id"]), quantity_kg: Number(v["quantity_kg"]), price_per_kg: Number(v["price_per_kg"]), grade: String(v["grade"]), packaging: String(v["packaging"]) })), "Line added");
  const delItem = useAction((itemId: string) => unwrap(supabase.from("export_order_items").delete().eq("id", itemId)), "Line removed");
  const release = useAction((allocId: string) => rpc("release_allocation", { p_alloc: allocId }), "Allocation released back to free stock");
  const delOrder = useAction(async () => { await unwrap(supabase.from("export_orders").delete().eq("id", id)); void navigate({ to: "/exports" }); }, "Draft order deleted");
  const addExp = useAction((v: Record<string, unknown>) => rpc("add_shipment_expense", { p_order: id, p_category: v["category"], p_description: v["description"], p_amount: v["amount"], p_date: v["date"], p_bank: v["bank"] }), "Expense recorded and posted");
  const genInv = useAction((v: Record<string, unknown>) => rpc("generate_export_invoice", { p_order: id, p_date: v["date"], p_due: v["due"] || null }), "Export invoice generated and revenue posted");
  const delDoc = useAction(async (d: { id: string; file_path: string | null }) => {
    if (d.file_path) await supabase.storage.from("documents").remove([d.file_path]);
    await unwrap(supabase.from("shipment_documents").delete().eq("id", d.id));
  }, "Document removed");

  if (!o || !("id" in o)) return <p className="text-sm text-muted-foreground">Export order not found.</p>;
  const s = ship && "id" in ship ? ship : null;
  const p = profit && "export_order_id" in profit ? profit : null;
  const locked = o.dispatched_at != null || o.status === "Cancelled" || o.status === "Completed";
  const itemsEditable = edit && (o.status === "Draft" || o.status === "Order Confirmed");
  const curIdx = FLOW.indexOf(o.status);
  const nextStatuses = FLOW.slice(curIdx + 1);
  const total = o.items.reduce((a, i) => a + n(i.amount), 0);
  const invoice = invoices.find((i) => i.status !== "Void");
  const docTypes = new Set(docs.map((d) => d.doc_type));
  const allocItemRow = o.items.find((i) => i.id === allocItem);

  async function invoicePdf() {
    if (!invoice || !o || !("id" in o)) return;
    const c = company && "name" in company ? company : null;
    await exportDocumentPdf({
      title: "Commercial invoice", number: invoice.invoice_number,
      company: { name: c?.name ?? "", address: c?.address ?? "", phone: c?.phone ?? "", email: c?.email ?? "" },
      partyTitle: "Bill to", partyLines: [o.customer?.company_name ?? "", o.customer?.contact_person ?? "", o.customer?.address ?? "", o.country?.name ?? ""],
      meta: [["Invoice date", date(invoice.invoice_date)], ["Due date", date(invoice.due_date)], ["Order", o.order_number], ["Shipment", s?.shipment_ref ?? ""], ["Port of loading", s?.export_port ?? ""], ["Destination", s?.destination_port ?? ""], ["AWB / B/L", s?.awb_bl_no ?? ""]],
      table: { head: ["Commodity", "Grade", "Packaging", "Quantity (KG)", `Price/KG (${invoice.currency_code})`, `Amount (${invoice.currency_code})`], body: o.items.map((i) => [i.commodity?.name ?? "", i.grade, i.packaging, n(i.quantity_kg).toLocaleString(), n(i.price_per_kg).toFixed(2), n(i.amount).toLocaleString("en-US", { minimumFractionDigits: 2 })]) },
      totals: [["Total", fc(invoice.total, invoice.currency_code)], ["Paid", fc(invoice.paid, invoice.currency_code)], ["Balance due", fc(n(invoice.total) - n(invoice.paid), invoice.currency_code)]],
      footer: `${o.payment_terms} · Exchange rate at invoice: 1 ${invoice.currency_code} = ${invoice.exchange_rate} PKR`,
    });
  }

  return (
    <div className="space-y-4">
      <Link to="/exports" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Exports</Link>
      <PageHeader
        title={`Export order ${o.order_number}`}
        description={`${o.customer?.company_name ?? ""} · ${o.country?.name ?? ""} · ${s?.shipment_ref ?? ""}`}
        demo
        actions={edit && (
          <>
            {o.status === "Draft" && (
              <ConfirmButton title="Delete this draft order?" onConfirm={() => delOrder.mutateAsync(undefined)}>
                <Button variant="outline"><Trash2 className="size-4" /> Delete draft</Button>
              </ConfirmButton>
            )}
            {!o.dispatched_at && o.status !== "Cancelled" && o.status !== "Completed" && (
              <ConfirmButton title="Cancel this export order?" description="Reserved stock is released back to inventory." onConfirm={() => setStatus.mutateAsync({ status: "Cancelled", date: today(), note: "Order cancelled" })}>
                <Button variant="outline"><X className="size-4" /> Cancel order</Button>
              </ConfirmButton>
            )}
            {!invoice && o.status !== "Draft" && o.status !== "Cancelled" && (can("accounting", "edit") || edit) && (
              <Button variant="outline" onClick={() => setInvOpen(true)}><Receipt className="size-4" /> Generate invoice</Button>
            )}
            {nextStatuses.length > 0 && o.status !== "Cancelled" && <Button onClick={() => setStatusOpen(true)}>Update status</Button>}
          </>
        )}
      />

      <Panel>
        <div className="flex gap-1 overflow-x-auto pb-1">
          {FLOW.map((st, i) => (
            <div key={st} className="flex min-w-24 flex-1 flex-col items-center gap-1 text-center">
              <div className={cn("h-1.5 w-full rounded-full", o.status === "Cancelled" ? "bg-destructive/30" : i <= curIdx ? "bg-teal" : "bg-muted")} />
              <span className={cn("text-[10px] leading-tight", i === curIdx ? "font-semibold text-foreground" : "text-muted-foreground")}>{st}</span>
            </div>
          ))}
        </div>
      </Panel>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <Panel title="Order" actions={edit && !locked && <Button size="sm" variant="ghost" onClick={() => setEditOpen(true)}><Pencil className="size-4" /> Edit</Button>}>
            <KV items={[["Status", <Status key="s" value={o.status} />], ["Order date", date(o.order_date)], ["Buyer", o.customer?.company_name], ["Destination country", o.country?.name], ["Currency", o.currency_code], ["Exchange rate", `1 ${o.currency_code} = ${o.exchange_rate} PKR`], ["Total invoice value", fc(total, o.currency_code)], ["Value in PKR", money(total * n(o.exchange_rate))], ["Payment terms", o.payment_terms], ["Notes", o.notes]]} />
          </Panel>
          <Panel title="Shipment" actions={edit && <Button size="sm" variant="ghost" onClick={() => setShipOpen(true)}><Pencil className="size-4" /> Edit</Button>}>
            {s && <KV items={[["Shipment reference", s.shipment_ref], ["Shipping method", s.shipping_method], ["Export port", s.export_port], ["Destination port", s.destination_port], ["Freight forwarder", s.freight_forwarder], ["Shipping company", s.shipping_company], ["Container", s.container_no], ["AWB / Bill of lading", s.awb_bl_no], ["Packaging", s.packaging_info], ["Expected departure", date(s.etd)], ["Expected arrival", date(s.eta)], ["Export date", date(s.export_date)], ["Delivered", date(s.delivered_date)]]} />}
          </Panel>
          <Panel title="Commodities and stock allocation" actions={itemsEditable && <Button size="sm" variant="outline" onClick={() => setItemOpen(true)}><Plus className="size-4" /> Add line</Button>}>
            <div className="space-y-3">
              {o.items.map((i) => {
                const reserved = i.allocations.filter((a) => a.status !== "Released").reduce((a, x) => a + n(x.quantity_kg), 0);
                const canAlloc = edit && !locked && o.status !== "Draft" && reserved < n(i.quantity_kg);
                return (
                  <div key={i.id} className="rounded-md border">
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 p-3 sm:flex">
                      <div className="min-w-0 flex-1">
                        <p className="font-medium">{i.commodity?.name} <span className="text-xs font-normal text-muted-foreground">Grade {i.grade} · {i.packaging}</span></p>
                        <p className="text-xs text-muted-foreground tabular">{kg(i.quantity_kg)} × {o.currency_code} {n(i.price_per_kg).toFixed(2)} = <b className="text-foreground">{fc(i.amount, o.currency_code)}</b></p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className={cn("text-xs font-medium tabular", reserved >= n(i.quantity_kg) ? "text-success" : "text-warning-foreground")}>{kg(reserved)} / {kg(i.quantity_kg)} allocated</span>
                        {canAlloc && <Button size="sm" variant="outline" onClick={() => setAllocItem(i.id)}><PackagePlus className="size-4" /> Allocate</Button>}
                        {itemsEditable && i.allocations.length === 0 && <Button size="icon" variant="ghost" aria-label="Remove line" onClick={() => delItem.mutate(i.id)}><Trash2 className="size-4 text-destructive" /></Button>}
                      </div>
                    </div>
                    {i.allocations.length > 0 && (
                      <div className="border-t bg-muted/40 px-3 py-2 text-xs">
                        {i.allocations.map((a) => (
                          <div key={a.id} className="flex items-center justify-between py-0.5">
                            <span>Batch <span className="font-mono">{a.batch?.batch_number}</span> · {a.batch?.warehouse?.name} · {kg(a.quantity_kg)} · cost {money(n(a.quantity_kg) * n(a.batch?.unit_cost))}</span>
                            <span className="flex items-center gap-2">
                              <Status value={a.status} />
                              {edit && a.status === "Reserved" && !locked && <Button size="sm" variant="ghost" className="h-6 px-2" onClick={() => release.mutate(a.id)}><Undo2 className="size-3" /> Release</Button>}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              {o.status === "Draft" && <p className="text-xs text-muted-foreground">Confirm the order (Update status → Order Confirmed) to start allocating stock.</p>}
            </div>
          </Panel>
          <DocumentsPanel orderId={id} required={required} docs={docs} edit={edit} docTypes={docTypes} onDelete={(d) => delDoc.mutate(d)} />
          <Panel title="Shipment expenses" actions={(edit || can("accounting", "edit")) && o.status !== "Cancelled" && <Button size="sm" variant="outline" onClick={() => setExpOpen(true)}><Plus className="size-4" /> Add expense</Button>}>
            <DataTable searchable={false} rows={expenses} rowKey={(r) => r.id} emptyText="No shipment expenses yet." columns={[
              { header: "Date", value: (r) => date(r.expense_date) },
              { header: "Category", value: (r) => r.category },
              { header: "Description", value: (r) => r.description },
              { header: "Amount", align: "right", value: (r) => n(r.amount), cell: (r) => money(r.amount) },
            ]} />
          </Panel>
        </div>

        <div className="space-y-4">
          <Panel title="Shipment profitability">
            {p ? (
              <div className="space-y-1.5 text-sm tabular">
                <Row label="Total export revenue" value={money(p.revenue_pkr)} strong />
                <Row label="Procurement cost" value={`− ${money(p.procurement_cost)}`} />
                <Row label="Processing cost" value={`− ${money(p.processing_cost)}`} />
                <Row label="Packaging" value={`− ${money(p.packaging_cost)}`} />
                <Row label="Transportation" value={`− ${money(p.transportation_cost)}`} />
                <Row label="Freight" value={`− ${money(p.freight_cost)}`} />
                <Row label="Customs & clearance" value={`− ${money(p.customs_cost)}`} />
                <Row label="Documentation" value={`− ${money(p.documentation_cost)}`} />
                <Row label="Other" value={`− ${money(p.other_cost)}`} />
                <div className="my-2 border-t" />
                <Row label="Gross shipment profit" value={money(p.gross_profit)} strong tone={n(p.gross_profit) >= 0 ? "text-success" : "text-destructive"} />
                <Row label="Profit margin" value={pct(p.margin_pct)} strong />
                <p className="pt-2 text-xs text-muted-foreground">Procurement and processing costs come from the allocated batches, so this updates as stock is allocated and expenses are added.</p>
              </div>
            ) : null}
          </Panel>
          <Panel title="Invoice">
            {invoice ? (
              <div className="space-y-2 text-sm">
                <Row label="Invoice" value={invoice.invoice_number} strong />
                <Row label="Date / due" value={`${date(invoice.invoice_date)} → ${date(invoice.due_date)}`} />
                <Row label="Total" value={fc(invoice.total, invoice.currency_code)} />
                <Row label="Received" value={fc(invoice.paid, invoice.currency_code)} />
                <Row label="Status" value={<Status value={invoice.status !== "Paid" && invoice.due_date < today() ? "Overdue" : invoice.status} />} />
                <div className="flex flex-wrap gap-2 pt-2">
                  <Button size="sm" variant="outline" onClick={() => void invoicePdf()}><FileDown className="size-4" /> Download PDF</Button>
                  {can("accounting", "edit") && <PayButton inv={invoice} />}
                </div>
              </div>
            ) : <p className="text-sm text-muted-foreground">No invoice yet.</p>}
          </Panel>
          <Panel title="Tracking timeline">
            <ol className="relative space-y-3 border-l pl-5">
              {events.map((e) => (
                <li key={e.id}>
                  <span className={cn("absolute -left-1.5 mt-1 size-3 rounded-full", e.status === "Cancelled" ? "bg-destructive" : "bg-teal")} />
                  <p className="text-sm font-medium">{e.status}</p>
                  <p className="text-xs text-muted-foreground">{dateTime(e.event_time)}{e.note ? ` · ${e.note}` : ""}</p>
                </li>
              ))}
            </ol>
          </Panel>
          {trips.length > 0 && (
            <Panel title="Transport">
              {trips.map((t) => (
                <div key={t.id} className="flex items-center justify-between border-b py-1.5 text-xs last:border-0">
                  <span>{t.trip_number} · {date(t.trip_date)} · {t.dropoff_location}</span>
                  <span className="flex items-center gap-2">{money(t.cost)} <Status value={t.status} /></span>
                </div>
              ))}
            </Panel>
          )}
        </div>
      </div>

      <FormDialog open={statusOpen} onOpenChange={setStatusOpen} title="Update shipment status"
        description="Moving to Stock Allocated needs full allocation; Ready for Dispatch needs all required documents; Dispatched removes stock and posts cost of goods sold."
        fields={[
          { name: "status", label: "New status", type: "select", required: true, options: strOpts(nextStatuses) },
          { name: "date", label: "Date", type: "date", required: true },
          { name: "note", label: "Note", type: "textarea" },
        ]}
        initial={{ status: nextStatuses[0] ?? "", date: today(), note: "" }}
        onSubmit={(v) => setStatus.mutateAsync(v)} submitLabel="Update status" />
      <FormDialog open={editOpen} onOpenChange={setEditOpen} title="Edit order"
        fields={[
          { name: "destination_country_id", label: "Destination country", type: "select", options: opt(lk.countries, (c) => c.id, (c) => c.name) },
          { name: "currency_code", label: "Currency", type: "select", options: opt(lk.currencies, (c) => c.code, (c) => c.code) },
          { name: "exchange_rate", label: "Exchange rate to PKR", type: "number" },
          { name: "payment_terms", label: "Payment terms" },
          { name: "notes", label: "Notes", type: "textarea" },
        ]}
        initial={{ destination_country_id: o.destination_country_id ?? "", currency_code: o.currency_code, exchange_rate: o.exchange_rate, payment_terms: o.payment_terms, notes: o.notes }}
        onSubmit={(v) => saveHeader.mutateAsync(v)} />
      {s && (
        <FormDialog open={shipOpen} onOpenChange={setShipOpen} title="Shipment details" wide
          fields={[
            { name: "shipment_ref", label: "Shipment reference" },
            { name: "shipping_method", label: "Shipping method", type: "select", keepBlank: true, options: strOpts(["Air", "Sea", "Road"]) },
            { name: "export_port", label: "Export port" },
            { name: "destination_port", label: "Destination port" },
            { name: "freight_forwarder", label: "Freight forwarder", type: "select", keepBlank: true, options: strOpts([...new Set([...lk.vendors.filter((v) => v.service_type === "Freight Forwarder").map((v) => v.name), s.freight_forwarder].filter(Boolean))]) },
            { name: "shipping_company", label: "Shipping company / airline" },
            { name: "container_no", label: "Container number" },
            { name: "awb_bl_no", label: "Bill of lading / airway bill no." },
            { name: "etd", label: "Expected departure", type: "date" },
            { name: "eta", label: "Expected arrival", type: "date" },
            { name: "packaging_info", label: "Packaging information", type: "textarea" },
          ]}
          initial={{ shipment_ref: s.shipment_ref, shipping_method: s.shipping_method, export_port: s.export_port, destination_port: s.destination_port, freight_forwarder: s.freight_forwarder, shipping_company: s.shipping_company, container_no: s.container_no, awb_bl_no: s.awb_bl_no, etd: s.etd ?? "", eta: s.eta ?? "", packaging_info: s.packaging_info }}
          onSubmit={(v) => saveShip.mutateAsync(v)} />
      )}
      <FormDialog open={itemOpen} onOpenChange={setItemOpen} title="Add commodity line"
        fields={[
          { name: "commodity_id", label: "Commodity", type: "select", required: true, options: opt(lk.commodities, (c) => c.id, (c) => c.name) },
          { name: "quantity_kg", label: "Quantity (KG)", type: "number", required: true },
          { name: "price_per_kg", label: `Price per KG (${o.currency_code})`, type: "number", required: true },
          { name: "grade", label: "Grade" },
          { name: "packaging", label: "Packaging" },
        ]}
        initial={{ commodity_id: "", quantity_kg: "", price_per_kg: "", grade: "A", packaging: "" }}
        onSubmit={(v) => addItem.mutateAsync(v)} />
      {allocItemRow && <AllocateDialog item={allocItemRow} onClose={() => setAllocItem(null)} />}
      <FormDialog open={expOpen} onOpenChange={setExpOpen} title="Add shipment expense" description="Posted to the accounts and included in shipment profitability."
        fields={[
          { name: "category", label: "Category", type: "select", required: true, options: strOpts(["Packaging", "Transportation", "Freight", "Customs & Clearance", "Documentation", "Other"]) },
          { name: "amount", label: "Amount (PKR)", type: "number", required: true },
          { name: "date", label: "Date", type: "date", required: true },
          { name: "bank", label: "Paid from", type: "select", required: true, options: opt(lk.banks, (b) => b.id, (b) => b.name) },
          { name: "description", label: "Description", type: "textarea" },
        ]}
        initial={{ category: "Freight", amount: "", date: today(), bank: lk.banks.find((b) => b.account_type === "Bank" && b.currency_code === "PKR")?.id ?? "", description: "" }}
        onSubmit={(v) => addExp.mutateAsync(v)} />
      <FormDialog open={invOpen} onOpenChange={setInvOpen} title="Generate export invoice"
        description={`${fc(total, o.currency_code)} at ${o.exchange_rate} PKR = ${money(total * n(o.exchange_rate))}. Revenue and receivable are posted at this rate.`}
        fields={[
          { name: "date", label: "Invoice date", type: "date", required: true },
          { name: "due", label: "Due date", type: "date", help: `Defaults to ${o.customer?.payment_terms_days ?? 30} days (buyer's terms)` },
        ]}
        initial={{ date: today(), due: "" }}
        onSubmit={(v) => genInv.mutateAsync(v)} submitLabel="Generate invoice" />
    </div>
  );
}

function Row({ label, value, strong, tone }: { label: string; value: React.ReactNode; strong?: boolean; tone?: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-muted-foreground">{label}</span>
      <span className={cn(strong && "font-semibold", tone)}>{value}</span>
    </div>
  );
}

type Doc = { id: string; doc_type: string; file_name: string; file_path: string | null; uploaded_at: string };
function DocumentsPanel({ orderId, required, docs, edit, docTypes, onDelete }: { orderId: string; required: string[]; docs: Doc[]; edit: boolean; docTypes: Set<string>; onDelete: (d: Doc) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [type, setType] = useState(required.find((r) => !docTypes.has(r)) ?? "Other");
  const upload = useAction(async (file: File) => {
    const path = await uploadDocument(`shipments/${orderId}`, file);
    await unwrap(supabase.from("shipment_documents").insert({ export_order_id: orderId, doc_type: type, file_name: file.name, file_path: path }));
  }, "Document uploaded");
  return (
    <Panel title="Export documents" actions={edit && (
      <div className="flex items-center gap-2">
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="h-8 w-56" aria-label="Document type"><SelectValue /></SelectTrigger>
          <SelectContent>{[...new Set([...required, ...DOC_TYPES])].map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
        </Select>
        <input ref={input} type="file" className="hidden" aria-label="Upload document file" onChange={(e) => { const f = e.target.files?.[0]; if (f) upload.mutate(f); e.target.value = ""; }} />
        <Button size="sm" variant="outline" disabled={upload.isPending} onClick={() => input.current?.click()}><Upload className="size-4" /> {upload.isPending ? "Uploading…" : "Upload"}</Button>
      </div>
    )}>
      <p className="mb-3 text-xs text-muted-foreground">Required for this destination and commodity mix (configurable in Settings → Document requirements):</p>
      <div className="mb-4 grid gap-1.5 sm:grid-cols-2">
        {required.map((r) => (
          <div key={r} className="flex items-center gap-2 text-sm">
            {docTypes.has(r) ? <CheckCircle2 className="size-4 text-success" /> : <Circle className="size-4 text-muted-foreground" />}
            <span className={docTypes.has(r) ? "" : "text-muted-foreground"}>{r}</span>
          </div>
        ))}
      </div>
      <div className="divide-y rounded-md border">
        {docs.map((d) => (
          <div key={d.id} className="flex items-center justify-between gap-2 px-3 py-2 text-sm">
            <div className="min-w-0">
              <p className="font-medium">{d.doc_type}</p>
              <p className="truncate text-xs text-muted-foreground">{d.file_name} · {date(d.uploaded_at)}</p>
            </div>
            <div className="flex shrink-0 gap-1">
              {d.file_path && <Button size="sm" variant="ghost" onClick={() => openDocument(d.file_path ?? "").catch((e: Error) => toast.error(e.message))}><FileText className="size-4" /> Open</Button>}
              {edit && <Button size="icon" variant="ghost" aria-label={`Remove ${d.doc_type}`} onClick={() => onDelete(d)}><Trash2 className="size-4 text-destructive" /></Button>}
            </div>
          </div>
        ))}
        {docs.length === 0 && <p className="p-3 text-sm text-muted-foreground">No documents uploaded.</p>}
      </div>
    </Panel>
  );
}

type ItemRow = { id: string; quantity_kg: number; commodity: { id: string; name: string } | null; allocations: { quantity_kg: number; status: string }[] };
function AllocateDialog({ item, onClose }: { item: ItemRow; onClose: () => void }) {
  const batches = useData<Batch[]>(["batches"], batchesQuery);
  const avail = batches.filter((b) => b.commodity?.id === item.commodity?.id && n(b.quantity_kg) - n(b.reserved_kg) > 0);
  const remaining = n(item.quantity_kg) - item.allocations.filter((a) => a.status !== "Released").reduce((s, a) => s + n(a.quantity_kg), 0);
  const alloc = useAction((v: Record<string, unknown>) => rpc("allocate_stock", { p_item: item.id, p_batch: v["batch"], p_qty: v["qty"] }), "Stock reserved for this order");
  return (
    <FormDialog open onOpenChange={(o) => !o && onClose()} title={`Allocate stock — ${item.commodity?.name ?? ""}`}
      description={`${kg(remaining)} still to allocate. Only free stock (not reserved for another order) is offered.`}
      fields={[
        { name: "batch", label: "Batch", type: "select", required: true, full: true, options: opt(avail, (b) => b.id, (b) => `${b.batch_number} · ${b.condition} · ${b.warehouse?.name} · ${kg(n(b.quantity_kg) - n(b.reserved_kg))} free · ${money(b.unit_cost)}/KG`) },
        { name: "qty", label: "Quantity (KG)", type: "number", required: true },
      ]}
      initial={{ batch: avail[0]?.id ?? "", qty: Math.min(remaining, avail[0] ? n(avail[0].quantity_kg) - n(avail[0].reserved_kg) : remaining) }}
      onSubmit={(v) => alloc.mutateAsync(v)} submitLabel="Reserve stock" />
  );
}
