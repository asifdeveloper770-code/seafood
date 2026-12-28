import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase, unwrap } from "@/lib/db";
import { date, kg, money, n, today } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { useAccess } from "@/hooks/use-access";
import { CrudTable } from "@/components/erp/crud";
import { useAction, useData } from "@/components/erp/data";
import { DataTable } from "@/components/erp/data-table";
import { FormDialog } from "@/components/erp/form-dialog";
import { Guard } from "@/components/erp/guard";
import { LinesEditor, emptyLine, validLines, type Line } from "@/components/erp/lines-editor";
import { opt, strOpts, useLookups } from "@/components/erp/lookups";
import { PayButton } from "@/components/erp/payments";
import { Kpi, PageHeader, Status } from "@/components/erp/ui";

export const Route = createFileRoute("/_authenticated/procurement/")({
  head: () => pageHead("Procurement", "Suppliers, purchase orders, goods received and supplier bills."),
  component: () => (
    <Guard module="procurement">
      <Procurement />
    </Guard>
  ),
});

type Supplier = { id: string; code: string; name: string; contact_person: string; phone: string; email: string; location: string; address: string; category: string; payment_terms_days: number; notes: string; active: boolean };

export const purchaseOrdersQuery = () =>
  unwrap(supabase.from("purchase_orders").select("id, po_number, order_date, expected_date, status, supplier:suppliers(name), items:purchase_order_items(quantity_kg, received_kg, amount)").order("order_date", { ascending: false }));

function Procurement() {
  const { can } = useAccess();
  const edit = can("procurement", "edit");
  const navigate = useNavigate();
  const lk = useLookups();
  const balances = useData(["v_supplier_balances"], () => unwrap(supabase.from("v_supplier_balances").select("*")));
  const pos = useData(["purchase_orders"], purchaseOrdersQuery);
  const grns = useData(["goods_receipts"], () =>
    unwrap(supabase.from("goods_receipts").select("id, grn_number, receipt_date, goods_amount, transport_cost, other_cost, total_cost, quality_status, purchase_order_id, supplier:suppliers(name), warehouse:warehouses(name), po:purchase_orders(po_number), items:goods_receipt_items(received_kg, rejected_kg, accepted_kg, rate_per_kg, commodity:commodities(name))").order("receipt_date", { ascending: false })),
  );
  const bills = useData(["supplier_bills"], () =>
    unwrap(supabase.from("invoices").select("id, invoice_number, invoice_date, due_date, total, paid, status, currency_code, exchange_rate, type, supplier:suppliers(name)").eq("type", "Purchase").order("invoice_date", { ascending: false })),
  );
  const bal = new Map(balances.map((b) => [b.supplier_id, b]));
  const [poOpen, setPoOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([emptyLine()]);
  const createPo = useAction(async (v: Record<string, unknown>) => {
    const ls = validLines(lines);
    if (!ls.length) throw new Error("Add at least one commodity line with a quantity.");
    const po = await unwrap(supabase.from("purchase_orders").insert({ supplier_id: String(v["supplier_id"]), order_date: String(v["order_date"]), expected_date: (v["expected_date"] as string | null) ?? null, notes: String(v["notes"] ?? ""), status: "Draft" }).select("id").single());
    await unwrap(supabase.from("purchase_order_items").insert(ls.map((l) => ({ purchase_order_id: po.id, commodity_id: l.commodity_id, quantity_kg: Number(l.quantity_kg), rate_per_kg: Number(l.rate || 0), grade: l.grade }))));
    void navigate({ to: "/procurement/po/$id", params: { id: po.id } });
  }, "Purchase order created");

  const totalOutstanding = balances.reduce((s, b) => s + n(b.outstanding), 0);
  const openPos = pos.filter((p) => p.status === "Approved" || p.status === "Partially Received").length;
  const monthStart = today().slice(0, 8) + "01";
  const monthSpend = grns.filter((g) => g.receipt_date >= monthStart).reduce((s, g) => s + n(g.total_cost), 0);
  const recvKg = grns.reduce((s, g) => s + g.items.reduce((a, i) => a + n(i.received_kg), 0), 0);
  const rejKg = grns.reduce((s, g) => s + g.items.reduce((a, i) => a + n(i.rejected_kg), 0), 0);

  return (
    <div>
      <PageHeader title="Procurement" description="Supplier registration, purchase orders, goods received notes and supplier payables." demo
        actions={edit && <Button onClick={() => { setLines([emptyLine()]); setPoOpen(true); }}><Plus className="size-4" /> New purchase order</Button>} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Open purchase orders" value={openPos} />
        <Kpi label="Procurement this month" value={money(monthSpend)} />
        <Kpi label="Supplier payables" value={money(totalOutstanding)} tone="warning" />
        <Kpi label="Rejection rate at receiving" value={recvKg ? `${((rejKg / recvKg) * 100).toFixed(1)}%` : "—"} sub={`${kg(rejKg)} rejected of ${kg(recvKg)}`} />
      </div>
      <Tabs defaultValue="pos">
        <TabsList className="flex-wrap">
          <TabsTrigger value="pos">Purchase orders</TabsTrigger>
          <TabsTrigger value="grn">Goods received</TabsTrigger>
          <TabsTrigger value="bills">Supplier bills</TabsTrigger>
          <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
        </TabsList>
        <TabsContent value="pos" className="mt-4">
          <DataTable
            rows={pos}
            rowKey={(r) => r.id}
            exportName="purchase-orders"
            onRowClick={(r) => void navigate({ to: "/procurement/po/$id", params: { id: r.id } })}
            filters={[{ label: "Status", options: ["Draft", "Approved", "Partially Received", "Received", "Cancelled"], value: (r) => r.status }]}
            columns={[
              { header: "PO number", value: (r) => r.po_number, className: "font-medium" },
              { header: "Date", value: (r) => date(r.order_date) },
              { header: "Supplier", value: (r) => r.supplier?.name },
              { header: "Expected", value: (r) => date(r.expected_date) },
              { header: "Ordered", align: "right", value: (r) => r.items.reduce((s, i) => s + n(i.quantity_kg), 0), cell: (r) => kg(r.items.reduce((s, i) => s + n(i.quantity_kg), 0)) },
              { header: "Received", align: "right", value: (r) => r.items.reduce((s, i) => s + n(i.received_kg), 0), cell: (r) => kg(r.items.reduce((s, i) => s + n(i.received_kg), 0)) },
              { header: "Value", align: "right", value: (r) => r.items.reduce((s, i) => s + n(i.amount), 0), cell: (r) => money(r.items.reduce((s, i) => s + n(i.amount), 0)) },
              { header: "Status", value: (r) => r.status, cell: (r) => <Status value={r.status} /> },
            ]}
          />
        </TabsContent>
        <TabsContent value="grn" className="mt-4">
          <DataTable
            rows={grns}
            rowKey={(r) => r.id}
            exportName="goods-received-notes"
            onRowClick={(r) => void navigate({ to: "/procurement/po/$id", params: { id: r.purchase_order_id } })}
            columns={[
              { header: "GRN", value: (r) => r.grn_number, className: "font-medium" },
              { header: "Date", value: (r) => date(r.receipt_date) },
              { header: "Supplier", value: (r) => r.supplier?.name },
              { header: "PO", value: (r) => r.po?.po_number },
              { header: "Commodity", value: (r) => r.items.map((i) => i.commodity?.name).join(", ") },
              { header: "Purchased", align: "right", value: (r) => r.items.reduce((s, i) => s + n(i.received_kg), 0), cell: (r) => kg(r.items.reduce((s, i) => s + n(i.received_kg), 0)) },
              { header: "Rejected", align: "right", value: (r) => r.items.reduce((s, i) => s + n(i.rejected_kg), 0), cell: (r) => kg(r.items.reduce((s, i) => s + n(i.rejected_kg), 0)) },
              { header: "Accepted", align: "right", value: (r) => r.items.reduce((s, i) => s + n(i.accepted_kg), 0), cell: (r) => kg(r.items.reduce((s, i) => s + n(i.accepted_kg), 0)) },
              { header: "Goods", align: "right", value: (r) => n(r.goods_amount), cell: (r) => money(r.goods_amount) },
              { header: "Transport + other", align: "right", value: (r) => n(r.transport_cost) + n(r.other_cost), cell: (r) => money(n(r.transport_cost) + n(r.other_cost)) },
              { header: "Final cost", align: "right", value: (r) => n(r.total_cost), cell: (r) => <span className="font-medium">{money(r.total_cost)}</span> },
              { header: "Warehouse", value: (r) => r.warehouse?.name },
              { header: "Quality", value: (r) => r.quality_status, cell: (r) => <Status value={r.quality_status === "Passed" ? "Passed" : r.quality_status} /> },
            ]}
          />
        </TabsContent>
        <TabsContent value="bills" className="mt-4">
          <DataTable
            rows={bills}
            rowKey={(r) => r.id}
            exportName="supplier-bills"
            filters={[{ label: "Status", options: ["Unpaid", "Partially Paid", "Paid"], value: (r) => r.status }]}
            columns={[
              { header: "Bill", value: (r) => r.invoice_number, className: "font-medium" },
              { header: "Supplier", value: (r) => r.supplier?.name },
              { header: "Date", value: (r) => date(r.invoice_date) },
              { header: "Due", value: (r) => date(r.due_date), cell: (r) => <span className={r.status !== "Paid" && r.due_date < today() ? "font-medium text-destructive" : ""}>{date(r.due_date)}</span> },
              { header: "Amount", align: "right", value: (r) => n(r.total), cell: (r) => money(r.total) },
              { header: "Paid", align: "right", value: (r) => n(r.paid), cell: (r) => money(r.paid) },
              { header: "Outstanding", align: "right", value: (r) => n(r.total) - n(r.paid), cell: (r) => <span className="font-medium">{money(n(r.total) - n(r.paid))}</span> },
              { header: "Status", value: (r) => r.status, cell: (r) => <Status value={r.status} /> },
              { header: "", value: () => "", cell: (r) => (can("accounting", "edit") ? <PayButton inv={r} /> : null) },
            ]}
          />
        </TabsContent>
        <TabsContent value="suppliers" className="mt-4">
          <CrudTable<Supplier>
            tableName="suppliers"
            order="code"
            ascending
            title="Supplier"
            exportName="suppliers"
            canEdit={edit}
            canDelete={edit}
            onRowClick={(r) => void navigate({ to: "/procurement/suppliers/$id", params: { id: r.id } })}
            filters={[{ label: "Category", options: ["Boat Owner", "Collector", "Trader", "Cooperative", "Aquaculture Farm", "Fisherman"], value: (r) => r.category }]}
            fields={[
              { name: "name", label: "Supplier name", required: true },
              { name: "category", label: "Category", type: "select", options: strOpts(["Boat Owner", "Collector", "Trader", "Cooperative", "Aquaculture Farm", "Fisherman"]) },
              { name: "contact_person", label: "Contact person" },
              { name: "phone", label: "Phone" },
              { name: "email", label: "Email", type: "email" },
              { name: "location", label: "Location" },
              { name: "payment_terms_days", label: "Payment terms (days)", type: "number" },
              { name: "active", label: "Active", type: "switch" },
              { name: "address", label: "Address", type: "textarea" },
              { name: "notes", label: "Notes", type: "textarea" },
            ]}
            defaults={{ name: "", category: "Boat Owner", contact_person: "", phone: "", email: "", location: "", payment_terms_days: 15, active: true, address: "", notes: "" }}
            columns={[
              { header: "Code", value: (r) => r.code, className: "font-mono text-xs" },
              { header: "Supplier", value: (r) => r.name, cell: (r) => <div><p className="font-medium">{r.name}</p><p className="text-xs text-muted-foreground">{r.contact_person} · {r.phone}</p></div> },
              { header: "Location", value: (r) => r.location },
              { header: "Category", value: (r) => r.category },
              { header: "Terms", value: (r) => `${r.payment_terms_days} days` },
              { header: "Purchases", align: "right", value: (r) => n(bal.get(r.id)?.total_purchases), cell: (r) => money(bal.get(r.id)?.total_purchases) },
              { header: "Outstanding", align: "right", value: (r) => n(bal.get(r.id)?.outstanding), cell: (r) => <span className={n(bal.get(r.id)?.outstanding) > 0 ? "font-medium text-warning-foreground" : ""}>{money(bal.get(r.id)?.outstanding)}</span> },
            ]}
          />
        </TabsContent>
      </Tabs>
      <FormDialog
        open={poOpen}
        onOpenChange={setPoOpen}
        wide
        title="New purchase order"
        description="Purchase orders start as drafts. Approve them before receiving goods."
        fields={[
          { name: "supplier_id", label: "Supplier", type: "select", required: true, options: opt(lk.suppliers.filter((s) => s.active), (s) => s.id, (s) => `${s.name} (${s.code})`) },
          { name: "order_date", label: "Purchase date", type: "date", required: true },
          { name: "expected_date", label: "Expected delivery", type: "date" },
          { name: "notes", label: "Notes", type: "textarea" },
        ]}
        initial={{ supplier_id: "", order_date: today(), expected_date: "", notes: "" }}
        onSubmit={(v) => {
          if (!validLines(lines).length) { toast.error("Add at least one commodity line with a quantity."); return Promise.reject(new Error("no lines")); }
          return createPo.mutateAsync(v);
        }}
        submitLabel="Create purchase order"
      >
        <LinesEditor lines={lines} setLines={setLines} rateLabel="Rate per KG (PKR)" commodities={opt(lk.commodities.filter((c) => c.active), (c) => c.id, (c) => c.name)} onCommodity={() => ""} />
      </FormDialog>
    </div>
  );
}
