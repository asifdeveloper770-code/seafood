import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase, unwrap } from "@/lib/db";
import { date, fc, kg, money, n, pct, today } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { useAccess } from "@/hooks/use-access";
import { useAction, useData } from "@/components/erp/data";
import { DataTable } from "@/components/erp/data-table";
import { FormDialog } from "@/components/erp/form-dialog";
import { Guard } from "@/components/erp/guard";
import { LinesEditor, emptyLine, validLines, type Line } from "@/components/erp/lines-editor";
import { EXPORT_STATUSES, opt, useLookups } from "@/components/erp/lookups";
import { Kpi, PageHeader, Status } from "@/components/erp/ui";

export const Route = createFileRoute("/_authenticated/exports/")({
  head: () => pageHead("Exports & shipments", "Export orders, shipments, documentation and profitability."),
  component: () => (
    <Guard module="exports">
      <Exports />
    </Guard>
  ),
});


function Exports() {
  const { can } = useAccess();
  const edit = can("exports", "edit");
  const navigate = useNavigate();
  const lk = useLookups();
  const rows = useData(["export-orders"], () =>
    unwrap(supabase.from("v_export_profitability").select("*").order("order_date", { ascending: false })),
  );
  const ship = useData(["shipments"], () => unwrap(supabase.from("shipments").select("export_order_id, shipment_ref, shipping_method, etd, eta, destination_port")));
  const sm = new Map(ship.map((s) => [s.export_order_id, s]));
  const cust = new Map(lk.customers.map((c) => [c.id, c.company_name]));
  const ctry = new Map(lk.countries.map((c) => [c.id, c.name]));
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([emptyLine()]);
  const create = useAction(async (v: Record<string, unknown>) => {
    const ls = validLines(lines);
    const c = lk.customers.find((x) => x.id === v["customer_id"]);
    const o = await unwrap(supabase.from("export_orders").insert({
      customer_id: String(v["customer_id"]), destination_country_id: (v["destination_country_id"] as string | null) ?? c?.country_id ?? null, order_date: String(v["order_date"]),
      currency_code: String(v["currency_code"]), exchange_rate: Number(v["exchange_rate"]), payment_terms: String(v["payment_terms"] ?? ""), notes: String(v["notes"] ?? ""), status: "Draft",
    }).select("id").single());
    await unwrap(supabase.from("export_order_items").insert(ls.map((l) => ({ export_order_id: o.id, commodity_id: l.commodity_id, quantity_kg: Number(l.quantity_kg), price_per_kg: Number(l.rate || 0), grade: l.grade }))));
    void navigate({ to: "/exports/$id", params: { id: o.id } });
  }, "Export order created");
  const [rate, setRate] = useState<Record<string, number>>({});
  async function openNew() {
    const r = await unwrap(supabase.from("exchange_rates").select("currency_code, rate, rate_date").order("rate_date", { ascending: false }));
    const m: Record<string, number> = { PKR: 1 };
    for (const x of r) if (!(x.currency_code in m)) m[x.currency_code] = n(x.rate);
    setRate(m);
    setLines([emptyLine()]);
    setOpen(true);
  }

  const active = rows.filter((r) => r.status !== "Draft" && r.status !== "Cancelled");
  const shipped = active.filter((r) => r.dispatched_at);
  return (
    <div>
      <PageHeader title="Exports & shipments" description="Customer order → stock reserved → processing → QC → packing → documents → dispatch → delivery." demo
        actions={edit && <Button onClick={() => void openNew()}><Plus className="size-4" /> New export order</Button>} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Active orders" value={active.filter((r) => !["Delivered", "Completed"].includes(r.status ?? "")).length} tone="teal" />
        <Kpi label="Awaiting dispatch" value={active.filter((r) => !r.dispatched_at).length} tone="warning" />
        <Kpi label="Shipped quantity" value={kg(shipped.reduce((s, r) => s + n(r.total_kg), 0))} />
        <Kpi label="Avg. margin (shipped)" value={pct(shipped.length ? shipped.reduce((s, r) => s + n(r.margin_pct), 0) / shipped.length : 0)} tone="success" />
      </div>
      <DataTable
        rows={rows}
        rowKey={(r) => r.export_order_id ?? ""}
        exportName="export-orders"
        onRowClick={(r) => void navigate({ to: "/exports/$id", params: { id: r.export_order_id ?? "" } })}
        filters={[
          { label: "Status", options: EXPORT_STATUSES, value: (r) => r.status },
          { label: "Country", options: lk.countries.map((c) => c.name), value: (r) => ctry.get(r.destination_country_id ?? "") },
        ]}
        columns={[
          { header: "Order", value: (r) => r.order_number, className: "font-medium" },
          { header: "Shipment", value: (r) => sm.get(r.export_order_id ?? "")?.shipment_ref, className: "font-mono text-xs" },
          { header: "Date", value: (r) => date(r.order_date) },
          { header: "Buyer", value: (r) => cust.get(r.customer_id ?? "") },
          { header: "Destination", value: (r) => ctry.get(r.destination_country_id ?? "") },
          { header: "Method", value: (r) => sm.get(r.export_order_id ?? "")?.shipping_method },
          { header: "ETD", value: (r) => date(sm.get(r.export_order_id ?? "")?.etd) },
          { header: "Quantity", align: "right", value: (r) => n(r.total_kg), cell: (r) => kg(r.total_kg) },
          { header: "Invoice value", align: "right", value: (r) => n(r.total_fc), cell: (r) => fc(r.total_fc, r.currency_code ?? "") },
          { header: "Revenue (PKR)", align: "right", value: (r) => n(r.revenue_pkr), cell: (r) => money(r.revenue_pkr) },
          { header: "Gross profit", align: "right", value: (r) => n(r.gross_profit), cell: (r) => (n(r.total_cost) > 0 ? money(r.gross_profit) : "—") },
          { header: "Margin", align: "right", value: (r) => n(r.margin_pct), cell: (r) => (n(r.total_cost) > 0 ? pct(r.margin_pct) : "—") },
          { header: "Status", value: (r) => r.status, cell: (r) => <Status value={r.status} /> },
        ]}
      />
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        wide
        title="New export order"
        description="Orders start as drafts. Confirm the order, then allocate stock."
        fields={[
          { name: "customer_id", label: "International buyer", type: "select", required: true, options: opt(lk.customers, (c) => c.id, (c) => c.company_name) },
          { name: "destination_country_id", label: "Destination country", type: "select", options: opt(lk.countries, (c) => c.id, (c) => c.name), help: "Defaults to the buyer's country" },
          { name: "order_date", label: "Order date", type: "date", required: true },
          { name: "currency_code", label: "Currency", type: "select", required: true, options: opt(lk.currencies, (c) => c.code, (c) => `${c.code} — ${c.name}`) },
          { name: "exchange_rate", label: "Exchange rate to PKR", type: "number", required: true, help: `Latest rates: ${Object.entries(rate).filter(([k]) => k !== "PKR").map(([k, v]) => `${k} ${v}`).join(", ")}` },
          { name: "payment_terms", label: "Payment terms" },
          { name: "notes", label: "Notes", type: "textarea" },
        ]}
        initial={{ customer_id: "", destination_country_id: "", order_date: today(), currency_code: "USD", exchange_rate: rate["USD"] ?? 280, payment_terms: "TT 30 days from invoice", notes: "" }}
        onSubmit={(v) => {
          if (!validLines(lines).length) { toast.error("Add at least one commodity line with a quantity."); return Promise.reject(new Error("no lines")); }
          return create.mutateAsync(v);
        }}
        submitLabel="Create export order"
      >
        <LinesEditor lines={lines} setLines={setLines} rateLabel="Price per KG (order currency)" commodities={opt(lk.commodities.filter((c) => c.active), (c) => c.id, (c) => c.name)} onCommodity={(id) => String(lk.commodities.find((c) => c.id === id)?.selling_price ?? "")} />
      </FormDialog>
    </div>
  );
}
