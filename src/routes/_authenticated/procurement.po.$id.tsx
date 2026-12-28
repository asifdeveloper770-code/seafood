import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Check, PackageCheck, Pencil, Plus, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { rpc, supabase, unwrap } from "@/lib/db";
import { date, kg, money, n, today } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { useAccess } from "@/hooks/use-access";
import { ConfirmButton } from "@/components/erp/confirm";
import { useAction, useData } from "@/components/erp/data";
import { DataTable } from "@/components/erp/data-table";
import { FormDialog } from "@/components/erp/form-dialog";
import { Guard } from "@/components/erp/guard";
import { opt, useLookups } from "@/components/erp/lookups";
import { KV, PageHeader, Panel, Status } from "@/components/erp/ui";

export const Route = createFileRoute("/_authenticated/procurement/po/$id")({
  head: () => pageHead("Purchase order"),
  component: () => (
    <Guard module="procurement">
      <PurchaseOrder />
    </Guard>
  ),
});

function PurchaseOrder() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { can } = useAccess();
  const edit = can("procurement", "edit");
  const lk = useLookups();
  const po = useData(["po", id], () =>
    unwrap(supabase.from("purchase_orders").select("*, supplier:suppliers(id, name, payment_terms_days), items:purchase_order_items(id, quantity_kg, rate_per_kg, received_kg, amount, grade, commodity:commodities(id, name, sku))").eq("id", id).maybeSingle()),
  );
  const grns = useData(["po-grns", id], () =>
    unwrap(supabase.from("goods_receipts").select("id, grn_number, receipt_date, total_cost, transport_cost, other_cost, quality_status, warehouse:warehouses(name), items:goods_receipt_items(received_kg, rejected_kg, accepted_kg, rate_per_kg, commodity:commodities(name), batch:inventory_batches(batch_number))").eq("purchase_order_id", id).order("receipt_date")),
  );
  const status = useAction((s: string) => rpc("set_po_status", { p_po: id, p_status: s }), "Purchase order updated");
  const delPo = useAction(async () => { await unwrap(supabase.from("purchase_orders").delete().eq("id", id)); void navigate({ to: "/procurement" }); }, "Draft purchase order deleted");
  const delItem = useAction((itemId: string) => unwrap(supabase.from("purchase_order_items").delete().eq("id", itemId)), "Line removed");
  const addItem = useAction((v: Record<string, unknown>) => unwrap(supabase.from("purchase_order_items").insert({ purchase_order_id: id, commodity_id: String(v["commodity_id"]), quantity_kg: Number(v["quantity_kg"]), rate_per_kg: Number(v["rate_per_kg"]), grade: String(v["grade"] ?? "") })), "Line added");
  const [addOpen, setAddOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<{id:string; commodity_id:string; quantity_kg:number; rate_per_kg:number; grade:string}|null>(null);
  const [headerOpen, setHeaderOpen] = useState(false);
  const editItem = useAction((v:Record<string,unknown>) => unwrap(supabase.from("purchase_order_items").update({commodity_id:String(v["commodity_id"]),quantity_kg:Number(v["quantity_kg"]),rate_per_kg:Number(v["rate_per_kg"]),grade:String(v["grade"]??"")}).eq("id",editingItem?.id??"")),"Line updated");
  const editHeader = useAction((v:Record<string,unknown>) => unwrap(supabase.from("purchase_orders").update({supplier_id:String(v["supplier_id"]),order_date:String(v["order_date"]),expected_date:(v["expected_date"] as string|null)??null,notes:String(v["notes"]??"")}).eq("id",id)),"Purchase order updated");
  const [recvOpen, setRecvOpen] = useState(false);

  if (!po || !("id" in po)) return <p className="text-sm text-muted-foreground">Purchase order not found.</p>;
  const total = po.items.reduce((s, i) => s + n(i.amount), 0);

  return (
    <div className="space-y-4">
      <Link to="/procurement" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Procurement</Link>
      <PageHeader
        title={`Purchase order ${po.po_number}`}
        description={po.supplier?.name}
        actions={
          edit && (
            <>
              {po.status === "Draft" && (
                <>
                  <ConfirmButton title="Delete this draft purchase order?" onConfirm={() => delPo.mutateAsync(undefined)}>
                    <Button variant="outline"><Trash2 className="size-4" /> Delete draft</Button>
                  </ConfirmButton>
                  <Button onClick={() => status.mutate("Approved")}><Check className="size-4" /> Approve</Button>
                </>
              )}
              {(po.status === "Draft" || po.status === "Approved") && (
                <ConfirmButton title="Cancel this purchase order?" onConfirm={() => status.mutateAsync("Cancelled")}>
                  <Button variant="outline"><X className="size-4" /> Cancel order</Button>
                </ConfirmButton>
              )}
              {(po.status === "Approved" || po.status === "Partially Received") && (
                <Button onClick={() => setRecvOpen(true)}><PackageCheck className="size-4" /> Receive goods</Button>
              )}
            </>
          )
        }
      />
      <Panel title="Order details" actions={edit && po.status==="Draft" && <Button variant="ghost" size="sm" onClick={()=>setHeaderOpen(true)}><Pencil className="size-4"/> Edit</Button>}>
        <KV items={[["Status", <Status key="s" value={po.status} />], ["Purchase date", date(po.order_date)], ["Expected delivery", date(po.expected_date)], ["Supplier", po.supplier?.name], ["Payment terms", `${po.supplier?.payment_terms_days ?? 0} days`], ["Order value", money(total)], ["Notes", po.notes]]} />
      </Panel>
      <Panel title="Items" actions={edit && po.status === "Draft" && <Button size="sm" variant="outline" onClick={() => {setEditingItem(null);setAddOpen(true);}}><Plus className="size-4" /> Add line</Button>}>
        <DataTable
          searchable={false}
          rows={po.items}
          rowKey={(r) => r.id}
          columns={[
            { header: "Commodity", value: (r) => r.commodity?.name },
            { header: "Grade", value: (r) => r.grade },
            { header: "Quantity", align: "right", value: (r) => n(r.quantity_kg), cell: (r) => kg(r.quantity_kg) },
            { header: "Rate / KG", align: "right", value: (r) => n(r.rate_per_kg), cell: (r) => money(r.rate_per_kg) },
            { header: "Amount", align: "right", value: (r) => n(r.amount), cell: (r) => money(r.amount) },
            { header: "Received", align: "right", value: (r) => n(r.received_kg), cell: (r) => kg(r.received_kg) },
            { header: "", value: () => "", cell: (r) => edit && po.status === "Draft" ? <div className="flex"><Button variant="ghost" size="icon" aria-label="Edit line" onClick={()=>{setEditingItem({id:r.id,commodity_id:r.commodity?.id??"",quantity_kg:r.quantity_kg,rate_per_kg:r.rate_per_kg,grade:r.grade});setAddOpen(true);}}><Pencil className="size-4"/></Button><Button variant="ghost" size="icon" aria-label="Remove line" onClick={() => delItem.mutate(r.id)}><Trash2 className="size-4 text-destructive" /></Button></div> : null },
          ]}
        />
      </Panel>
      <Panel title="Goods received notes">
        <DataTable
          searchable={false}
          rows={grns.flatMap((g) => g.items.map((i, k) => ({ ...i, g, key: `${g.id}-${k}` })))}
          rowKey={(r) => r.key}
          emptyText="Nothing received yet."
          columns={[
            { header: "GRN", value: (r) => r.g.grn_number, className: "font-medium" },
            { header: "Date", value: (r) => date(r.g.receipt_date) },
            { header: "Commodity", value: (r) => r.commodity?.name },
            { header: "Received", align: "right", value: (r) => n(r.received_kg), cell: (r) => kg(r.received_kg) },
            { header: "Rejected", align: "right", value: (r) => n(r.rejected_kg), cell: (r) => kg(r.rejected_kg) },
            { header: "Accepted", align: "right", value: (r) => n(r.accepted_kg), cell: (r) => kg(r.accepted_kg) },
            { header: "Batch", value: (r) => r.batch?.batch_number ?? "—" },
            { header: "Warehouse", value: (r) => r.g.warehouse?.name },
            { header: "Transport", align: "right", value: (r) => n(r.g.transport_cost), cell: (r) => money(r.g.transport_cost) },
            { header: "Final cost (GRN)", align: "right", value: (r) => n(r.g.total_cost), cell: (r) => money(r.g.total_cost) },
          ]}
        />
      </Panel>
      <FormDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        title={editingItem ? "Edit line" : "Add line"}
        fields={[
          { name: "commodity_id", label: "Commodity", type: "select", required: true, options: opt(lk.commodities, (c) => c.id, (c) => c.name) },
          { name: "quantity_kg", label: "Quantity (KG)", type: "number", required: true },
          { name: "rate_per_kg", label: "Rate per KG (PKR)", type: "number", required: true },
          { name: "grade", label: "Grade" },
        ]}
        initial={editingItem ? {commodity_id:editingItem.commodity_id,quantity_kg:editingItem.quantity_kg,rate_per_kg:editingItem.rate_per_kg,grade:editingItem.grade} : { commodity_id: "", quantity_kg: "", rate_per_kg: "", grade: "A" }}
        onSubmit={(v) => editingItem ? editItem.mutateAsync(v) : addItem.mutateAsync(v)}
      />
      <FormDialog open={headerOpen} onOpenChange={setHeaderOpen} title="Edit purchase order" fields={[
        {name:"supplier_id",label:"Supplier",type:"select",required:true,options:opt(lk.suppliers,(x)=>x.id,(x)=>x.name)},
        {name:"order_date",label:"Purchase date",type:"date",required:true},
        {name:"expected_date",label:"Expected delivery",type:"date"},
        {name:"notes",label:"Notes",type:"textarea"}
      ]} initial={{supplier_id:po.supplier_id,order_date:po.order_date,expected_date:po.expected_date??"",notes:po.notes}} onSubmit={(v)=>editHeader.mutateAsync(v)}/>
      {recvOpen && <ReceiveDialog poId={id} items={po.items} onClose={() => setRecvOpen(false)} warehouses={lk.warehouses.filter((w) => w.active)} />}
    </div>
  );
}

type Item = { id: string; quantity_kg: number; received_kg: number; rate_per_kg: number; grade: string; commodity: { name: string } | null };

function ReceiveDialog({ poId, items, onClose, warehouses }: { poId: string; items: Item[]; onClose: () => void; warehouses: { id: string; name: string }[] }) {
  const open = items.filter((i) => n(i.received_kg) < n(i.quantity_kg));
  const [rows, setRows] = useState(open.map((i) => ({ id: i.id, received: String(n(i.quantity_kg) - n(i.received_kg)), rejected: "0", grade: i.grade })));
  const [wh, setWh] = useState(warehouses[0]?.id ?? "");
  const [dt, setDt] = useState(today());
  const [transport, setTransport] = useState("0");
  const [other, setOther] = useState("0");
  const receive = useAction(
    () => rpc("receive_goods", { p_po: poId, p_warehouse: wh, p_date: dt, p_items: rows.map((r) => ({ po_item_id: r.id, received_kg: Number(r.received), rejected_kg: Number(r.rejected), grade: r.grade })), p_transport: Number(transport), p_other: Number(other), p_notes: "" }),
    "Goods received: stock, supplier bill and journal entry created",
  );
  const accepted = rows.reduce((s, r) => s + Math.max(Number(r.received) - Number(r.rejected), 0), 0);
  const goods = rows.reduce((s, r) => { const it = items.find((i) => i.id === r.id); return s + Math.max(Number(r.received) - Number(r.rejected), 0) * n(it?.rate_per_kg); }, 0);
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader><DialogTitle>Receive goods (goods received note)</DialogTitle></DialogHeader>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Warehouse</Label>
            <Select value={wh} onValueChange={setWh}><SelectTrigger aria-label="Warehouse"><SelectValue /></SelectTrigger>
              <SelectContent>{warehouses.map((w) => <SelectItem key={w.id} value={w.id}>{w.name}</SelectItem>)}</SelectContent></Select>
          </div>
          <div className="space-y-1.5"><Label htmlFor="rd">Receipt date</Label><Input id="rd" type="date" value={dt} onChange={(e) => setDt(e.target.value)} /></div>
          <div className="space-y-1.5"><Label htmlFor="tc">Transportation cost (PKR)</Label><Input id="tc" type="number" min={0} value={transport} onChange={(e) => setTransport(e.target.value)} /></div>
          <div className="space-y-1.5"><Label htmlFor="oc">Additional procurement expenses (PKR)</Label><Input id="oc" type="number" min={0} value={other} onChange={(e) => setOther(e.target.value)} /></div>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium">Quality inspection at receiving</p>
          {rows.map((r, i) => {
            const it = open[i];
            return (
              <div key={r.id} className="grid grid-cols-2 items-end gap-2 rounded-md border p-2 sm:grid-cols-4">
                <div className="col-span-2 sm:col-span-1"><p className="text-sm font-medium">{it?.commodity?.name}</p><p className="text-xs text-muted-foreground">Open: {kg(n(it?.quantity_kg) - n(it?.received_kg))}</p></div>
                <div className="space-y-1"><Label htmlFor={`rc-${i}`} className="text-xs">Received KG</Label><Input id={`rc-${i}`} type="number" min={0} value={r.received} onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, received: e.target.value } : x)))} /></div>
                <div className="space-y-1"><Label htmlFor={`rj-${i}`} className="text-xs">Rejected KG</Label><Input id={`rj-${i}`} type="number" min={0} value={r.rejected} onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, rejected: e.target.value } : x)))} /></div>
                <div className="space-y-1"><Label htmlFor={`gr-${i}`} className="text-xs">Quality grade</Label><Input id={`gr-${i}`} value={r.grade} onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, grade: e.target.value } : x)))} /></div>
              </div>
            );
          })}
        </div>
        <div className="rounded-md bg-muted p-3 text-sm tabular">
          Accepted: <b>{kg(accepted)}</b> · Goods: <b>{money(goods)}</b> · Final procurement cost: <b>{money(goods + Number(transport || 0) + Number(other || 0))}</b>
          <p className="mt-1 text-xs text-muted-foreground">Accepted stock goes into a new inventory batch; a supplier bill and balanced journal entry are created automatically.</p>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button disabled={receive.isPending || !wh} onClick={() => receive.mutate(undefined, { onSuccess: onClose })}>{receive.isPending ? "Saving…" : "Record receipt"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
