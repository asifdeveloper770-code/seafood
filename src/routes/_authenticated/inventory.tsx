import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRightLeft, GitBranch, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { rpc, supabase, unwrap } from "@/lib/db";
import { date, kg, money, n, today } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { useAccess } from "@/hooks/use-access";
import { CrudTable } from "@/components/erp/crud";
import { useAction, useData } from "@/components/erp/data";
import { DataTable } from "@/components/erp/data-table";
import { FormDialog } from "@/components/erp/form-dialog";
import { Guard } from "@/components/erp/guard";
import { opt, strOpts, useLookups } from "@/components/erp/lookups";
import { Kpi, PageHeader, Status } from "@/components/erp/ui";
import { batchesQuery, TraceDialog, type Batch } from "@/components/erp/inventory-shared";

export const Route = createFileRoute("/_authenticated/inventory")({
  head: () => pageHead("Inventory", "Batches, warehouses, stock movements and traceability."),
  component: () => (
    <Guard module="inventory">
      <Inventory />
    </Guard>
  ),
});

type Wh = { id: string; code: string; name: string; location: string; warehouse_type: string; capacity_kg: number; active: boolean };

function Inventory() {
  const { can } = useAccess();
  const edit = can("inventory", "edit");
  const lk = useLookups();
  const batches = useData<Batch[]>(["batches"], batchesQuery);
  const moves = useData(["movements"], () =>
    unwrap(supabase.from("inventory_movements").select("id, movement_type, quantity_kg, unit_cost, reference_type, reason, movement_date, created_at, batch:inventory_batches(batch_number), commodity:commodities(name), warehouse:warehouses(name)").order("created_at", { ascending: false }).limit(1000)),
  );
  const [showEmpty, setShowEmpty] = useState(false);
  const [adjust, setAdjust] = useState<Batch | null>(null);
  const [transfer, setTransfer] = useState<Batch | null>(null);
  const [trace, setTrace] = useState<Batch | null>(null);
  const doAdjust = useAction((v: Record<string, unknown>) => rpc("stock_adjust", { p_batch: adjust?.id, p_type: v["type"], p_qty: v["qty"], p_reason: v["reason"], p_date: v["date"] }), "Stock movement recorded and posted");
  const doTransfer = useAction((v: Record<string, unknown>) => rpc("stock_transfer", { p_batch: transfer?.id, p_to_warehouse: v["to"], p_qty: v["qty"], p_date: v["date"], p_reason: v["reason"] }), "Stock transferred");

  const live = batches.filter((b) => showEmpty || n(b.quantity_kg) > 0);
  const totalKg = batches.reduce((s, b) => s + n(b.quantity_kg), 0);
  const reserved = batches.reduce((s, b) => s + n(b.reserved_kg), 0);
  const value = batches.reduce((s, b) => s + n(b.quantity_kg) * n(b.unit_cost), 0);
  const soon = batches.filter((b) => n(b.quantity_kg) > 0 && b.expiry_date && b.expiry_date <= new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10)).length;
  const whStock = new Map<string, number>();
  for (const b of batches) whStock.set(b.warehouse?.id ?? "", (whStock.get(b.warehouse?.id ?? "") ?? 0) + n(b.quantity_kg));

  return (
    <div>
      <PageHeader title="Inventory & warehouses" description="Batch and lot tracking across warehouses. Stock can never go negative or be allocated twice." demo />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Stock on hand" value={kg(totalKg)} tone="teal" />
        <Kpi label="Reserved for exports" value={kg(reserved)} sub={`${kg(totalKg - reserved)} free`} />
        <Kpi label="Stock valuation" value={money(value)} />
        <Kpi label="Holding-time alerts" value={soon} tone={soon ? "warning" : "default"} sub="Batches at or near their limit" />
      </div>
      <Tabs defaultValue="batches">
        <TabsList className="flex-wrap">
          <TabsTrigger value="batches">Batches</TabsTrigger>
          <TabsTrigger value="movements">Stock movements</TabsTrigger>
          <TabsTrigger value="warehouses">Warehouses</TabsTrigger>
        </TabsList>
        <TabsContent value="batches" className="mt-4">
          <DataTable
            rows={live}
            rowKey={(r) => r.id}
            exportName="inventory-batches"
            filters={[
              { label: "Warehouse", options: lk.warehouses.map((w) => w.name), value: (r) => r.warehouse?.name },
              { label: "Commodity", options: lk.commodities.map((c) => c.name), value: (r) => r.commodity?.name },
            ]}
            toolbar={<Button variant="outline" size="sm" onClick={() => setShowEmpty(!showEmpty)}>{showEmpty ? "Hide depleted" : "Show depleted"}</Button>}
            columns={[
              { header: "Batch", value: (r) => r.batch_number, className: "font-mono text-xs" },
              { header: "Commodity", value: (r) => r.commodity?.name, cell: (r) => <div><p className="font-medium">{r.commodity?.name}</p><p className="text-xs text-muted-foreground">Grade {r.grade} · {r.condition}</p></div> },
              { header: "Warehouse", value: (r) => r.warehouse?.name },
              { header: "Source", value: (r) => r.supplier?.name },
              { header: "Received", value: (r) => date(r.received_date) },
              { header: "On hand", align: "right", value: (r) => n(r.quantity_kg), cell: (r) => kg(r.quantity_kg) },
              { header: "Reserved", align: "right", value: (r) => n(r.reserved_kg), cell: (r) => kg(r.reserved_kg) },
              { header: "Free", align: "right", value: (r) => n(r.quantity_kg) - n(r.reserved_kg), cell: (r) => <b>{kg(n(r.quantity_kg) - n(r.reserved_kg))}</b> },
              { header: "Unit cost", align: "right", value: (r) => n(r.unit_cost), cell: (r) => money(r.unit_cost) },
              { header: "Value", align: "right", value: (r) => n(r.quantity_kg) * n(r.unit_cost), cell: (r) => money(n(r.quantity_kg) * n(r.unit_cost)) },
              { header: "Holding until", value: (r) => date(r.expiry_date), cell: (r) => <span className={n(r.quantity_kg) > 0 && r.expiry_date && r.expiry_date < today() ? "font-medium text-destructive" : ""}>{date(r.expiry_date)}</span> },
              { header: "Status", value: (r) => r.status, cell: (r) => <Status value={r.status} /> },
              { header: "Actions", value: () => "", align: "right", cell: (r) => (
                <div className="flex justify-end gap-1">
                  <Button variant="ghost" size="icon" aria-label={`Trace batch ${r.batch_number}`} onClick={() => setTrace(r)}><GitBranch className="size-4" /></Button>
                  {edit && n(r.quantity_kg) > 0 && (
                    <>
                      <Button variant="ghost" size="icon" aria-label={`Adjust batch ${r.batch_number}`} onClick={() => setAdjust(r)}><SlidersHorizontal className="size-4" /></Button>
                      <Button variant="ghost" size="icon" aria-label={`Transfer batch ${r.batch_number}`} onClick={() => setTransfer(r)}><ArrowRightLeft className="size-4" /></Button>
                    </>
                  )}
                </div>
              ) },
            ]}
          />
        </TabsContent>
        <TabsContent value="movements" className="mt-4">
          <DataTable
            rows={moves}
            rowKey={(r) => r.id}
            exportName="stock-movements"
            filters={[{ label: "Type", options: ["Inward", "Transfer In", "Transfer Out", "Processing Out", "Processing In", "Export Dispatch", "Adjustment", "Wastage", "Damaged"], value: (r) => r.movement_type }]}
            columns={[
              { header: "Date", value: (r) => date(r.movement_date) },
              { header: "Type", value: (r) => r.movement_type, cell: (r) => <Status value={r.movement_type} /> },
              { header: "Batch", value: (r) => r.batch?.batch_number, className: "font-mono text-xs" },
              { header: "Commodity", value: (r) => r.commodity?.name },
              { header: "Warehouse", value: (r) => r.warehouse?.name },
              { header: "Quantity", align: "right", value: (r) => n(r.quantity_kg), cell: (r) => <span className={n(r.quantity_kg) < 0 ? "text-destructive" : "text-success"}>{n(r.quantity_kg) > 0 ? "+" : ""}{kg(r.quantity_kg)}</span> },
              { header: "Value", align: "right", value: (r) => n(r.quantity_kg) * n(r.unit_cost), cell: (r) => money(Math.abs(n(r.quantity_kg) * n(r.unit_cost))) },
              { header: "Reference", value: (r) => r.reference_type },
              { header: "Reason", value: (r) => r.reason },
            ]}
          />
        </TabsContent>
        <TabsContent value="warehouses" className="mt-4">
          <CrudTable<Wh>
            tableName="warehouses"
            order="code"
            ascending
            title="Warehouse"
            exportName="warehouses"
            canEdit={can("settings", "edit") || edit}
            fields={[
              { name: "code", label: "Code", required: true },
              { name: "name", label: "Name", required: true },
              { name: "location", label: "Location" },
              { name: "warehouse_type", label: "Type", type: "select", options: strOpts(["Live Holding Tanks", "Cold Storage", "Processing Plant / Cold Storage", "Export Cold Storage", "Dry Store"]) },
              { name: "capacity_kg", label: "Capacity (KG)", type: "number" },
              { name: "active", label: "Active", type: "switch" },
            ]}
            defaults={{ code: "", name: "", location: "", warehouse_type: "Cold Storage", capacity_kg: 0, active: true }}
            columns={[
              { header: "Code", value: (r) => r.code, className: "font-mono text-xs" },
              { header: "Warehouse", value: (r) => r.name },
              { header: "Location", value: (r) => r.location },
              { header: "Type", value: (r) => r.warehouse_type },
              { header: "Stock", align: "right", value: (r) => whStock.get(r.id) ?? 0, cell: (r) => kg(whStock.get(r.id) ?? 0) },
              { header: "Utilisation", align: "right", value: (r) => (r.capacity_kg ? ((whStock.get(r.id) ?? 0) / r.capacity_kg) * 100 : 0), cell: (r) => (r.capacity_kg ? `${(((whStock.get(r.id) ?? 0) / r.capacity_kg) * 100).toFixed(1)}%` : "—") },
              { header: "Status", value: (r) => (r.active ? "Active" : "Inactive"), cell: (r) => <Status value={r.active ? "Active" : "Inactive"} /> },
            ]}
          />
        </TabsContent>
      </Tabs>
      <FormDialog
        open={!!adjust}
        onOpenChange={(o) => !o && setAdjust(null)}
        title={`Adjust stock — batch ${adjust?.batch_number ?? ""}`}
        description={adjust ? `${adjust.commodity?.name}: ${kg(adjust.quantity_kg)} on hand, ${kg(adjust.reserved_kg)} reserved. The value is written off (or added back) in the accounts.` : undefined}
        fields={[
          { name: "type", label: "Movement type", type: "select", required: true, options: strOpts(["Wastage", "Damaged", "Adjustment"]) },
          { name: "qty", label: "Quantity (KG)", type: "number", required: true, help: "Wastage/Damaged: quantity removed. Adjustment: use a negative number to reduce stock, positive to add." },
          { name: "date", label: "Date", type: "date", required: true },
          { name: "reason", label: "Reason", type: "textarea", required: true },
        ]}
        initial={{ type: "Wastage", qty: "", date: today(), reason: "" }}
        onSubmit={(v) => doAdjust.mutateAsync(v)}
        submitLabel="Record movement"
      />
      <FormDialog
        open={!!transfer}
        onOpenChange={(o) => !o && setTransfer(null)}
        title={`Transfer stock — batch ${transfer?.batch_number ?? ""}`}
        description={transfer ? `${kg(n(transfer.quantity_kg) - n(transfer.reserved_kg))} free to transfer from ${transfer.warehouse?.name}.` : undefined}
        fields={[
          { name: "to", label: "Destination warehouse", type: "select", required: true, options: opt(lk.warehouses.filter((w) => w.id !== transfer?.warehouse?.id && w.active), (w) => w.id, (w) => w.name) },
          { name: "qty", label: "Quantity (KG)", type: "number", required: true },
          { name: "date", label: "Date", type: "date", required: true },
          { name: "reason", label: "Note" },
        ]}
        initial={{ to: "", qty: transfer ? n(transfer.quantity_kg) - n(transfer.reserved_kg) : "", date: today(), reason: "" }}
        onSubmit={(v) => doTransfer.mutateAsync(v)}
        submitLabel="Transfer"
      />
      {trace && <TraceDialog batch={trace} onClose={() => setTrace(null)} />}
    </div>
  );
}

