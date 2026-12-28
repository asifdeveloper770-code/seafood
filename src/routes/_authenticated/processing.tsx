import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ClipboardCheck, Play, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { rpc, supabase, unwrap } from "@/lib/db";
import { date, kg, money, n, pct, today } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { useAccess } from "@/hooks/use-access";
import { CrudTable } from "@/components/erp/crud";
import { useAction, useData } from "@/components/erp/data";
import { DataTable } from "@/components/erp/data-table";
import { FormDialog } from "@/components/erp/form-dialog";
import { Guard } from "@/components/erp/guard";
import { opt } from "@/components/erp/lookups";
import { Kpi, PageHeader, Status } from "@/components/erp/ui";
import { batchesQuery, type Batch } from "@/components/erp/inventory-shared";

export const Route = createFileRoute("/_authenticated/processing")({
  head: () => pageHead("Processing & quality control", "Processing batches, yields and quality inspections."),
  component: () => (
    <Guard module="processing">
      <Processing />
    </Guard>
  ),
});

type Proc = {
  id: string; batch_number: string; processing_date: string; input_kg: number; output_kg: number; rejected_kg: number; wastage_kg: number; approved_kg: number; packaging_details: string; processing_cost: number; yield_pct: number | null; status: string; notes: string;
  source: { batch_number: string; commodity: { name: string } | null } | null; order: { order_number: string } | null; output: { batch_number: string } | null;
};
type Check = { id: string; name: string; description: string; sort_order: number; active: boolean };

function Processing() {
  const { can } = useAccess();
  const edit = can("processing", "edit");
  const procs = useData<Proc[]>(["processing"], () =>
    unwrap(supabase.from("processing_batches").select("id, batch_number, processing_date, input_kg, output_kg, rejected_kg, wastage_kg, approved_kg, packaging_details, processing_cost, yield_pct, status, notes, source:inventory_batches!processing_batches_source_batch_id_fkey(batch_number, commodity:commodities(name)), order:export_orders(order_number), output:inventory_batches!processing_batches_output_batch_id_fkey(batch_number)").order("processing_date", { ascending: false })) as Promise<Proc[]>,
  );
  const inspections = useData(["inspections"], () =>
    unwrap(supabase.from("quality_inspections").select("id, inspection_number, inspection_date, inspector, status, remarks, results, processing:processing_batches(batch_number), grn:goods_receipts(grn_number)").order("inspection_date", { ascending: false })),
  );
  const checklist = useData<Check[]>(["qc_checklist"], () => unwrap(supabase.from("qc_checklist_items").select("*").order("sort_order")));
  const batches = useData<Batch[]>(["batches"], batchesQuery);
  const orders = useData(["open-orders"], () => unwrap(supabase.from("export_orders").select("id, order_number, status").not("status", "in", "(Draft,Cancelled,Completed,Delivered)").is("dispatched_at", null)));
  const [startOpen, setStartOpen] = useState(false);
  const [complete, setComplete] = useState<Proc | null>(null);
  const [inspect, setInspect] = useState<Proc | null>(null);
  const start = useAction((v: Record<string, unknown>) => rpc("start_processing", { p_source_batch: v["batch"], p_input_kg: v["input"], p_date: v["date"], p_export_order: v["order"] || null, p_notes: v["notes"] }), "Processing batch started; raw material issued from stock");
  const finish = useAction((v: Record<string, unknown>) => rpc("complete_processing", { p_id: complete?.id, p_output_kg: v["output"], p_rejected_kg: v["rejected"], p_packaging: v["packaging"], p_cost: v["cost"] }), "Processing completed — awaiting quality inspection");

  const done = procs.filter((p) => p.status === "Completed");
  const avgYield = done.length ? done.reduce((s, p) => s + n(p.yield_pct), 0) / done.length : 0;
  const free = batches.filter((b) => n(b.quantity_kg) - n(b.reserved_kg) > 0);

  return (
    <div>
      <PageHeader title="Processing & quality control" description="Yield = final approved weight ÷ input weight × 100. Output batches stay linked to their raw-material batch." demo
        actions={edit && <Button onClick={() => setStartOpen(true)}><Plus className="size-4" /> Start processing batch</Button>} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="In progress" value={procs.filter((p) => p.status === "In Progress").length} />
        <Kpi label="Awaiting QC" value={procs.filter((p) => p.status === "Awaiting QC").length} tone="warning" />
        <Kpi label="Average yield" value={pct(avgYield)} tone="teal" />
        <Kpi label="Processing wastage" value={kg(procs.reduce((s, p) => s + n(p.wastage_kg) + n(p.rejected_kg), 0))} tone="danger" />
      </div>
      <Tabs defaultValue="batches">
        <TabsList className="flex-wrap">
          <TabsTrigger value="batches">Processing batches</TabsTrigger>
          <TabsTrigger value="inspections">Quality inspections</TabsTrigger>
          <TabsTrigger value="checklist">Inspection checklist</TabsTrigger>
        </TabsList>
        <TabsContent value="batches" className="mt-4">
          <DataTable
            rows={procs}
            rowKey={(r) => r.id}
            exportName="processing-batches"
            filters={[{ label: "Status", options: ["In Progress", "Awaiting QC", "Completed", "Rejected"], value: (r) => r.status }]}
            columns={[
              { header: "Batch", value: (r) => r.batch_number, className: "font-medium" },
              { header: "Date", value: (r) => date(r.processing_date) },
              { header: "Raw material", value: (r) => `${r.source?.commodity?.name ?? ""} (${r.source?.batch_number ?? ""})` },
              { header: "Export order", value: (r) => r.order?.order_number ?? "—" },
              { header: "Input", align: "right", value: (r) => n(r.input_kg), cell: (r) => kg(r.input_kg) },
              { header: "Output", align: "right", value: (r) => n(r.output_kg), cell: (r) => kg(r.output_kg) },
              { header: "Rejected", align: "right", value: (r) => n(r.rejected_kg), cell: (r) => kg(r.rejected_kg) },
              { header: "Wastage", align: "right", value: (r) => n(r.wastage_kg), cell: (r) => kg(r.wastage_kg) },
              { header: "Approved", align: "right", value: (r) => n(r.approved_kg), cell: (r) => <b>{kg(r.approved_kg)}</b> },
              { header: "Yield", align: "right", value: (r) => n(r.yield_pct), cell: (r) => (r.status === "In Progress" ? "—" : <span className={n(r.yield_pct) < 70 ? "font-medium text-destructive" : "font-medium text-success"}>{pct(r.yield_pct)}</span>) },
              { header: "Cost", align: "right", value: (r) => n(r.processing_cost), cell: (r) => money(r.processing_cost) },
              { header: "Packaging", value: (r) => r.packaging_details },
              { header: "Output batch", value: (r) => r.output?.batch_number ?? "—", className: "font-mono text-xs" },
              { header: "Status", value: (r) => r.status, cell: (r) => <Status value={r.status} /> },
              { header: "", value: () => "", cell: (r) => edit && (r.status === "In Progress" ? (
                <Button size="sm" variant="outline" onClick={() => setComplete(r)}><Play className="size-4" /> Complete</Button>
              ) : r.status === "Awaiting QC" ? (
                <Button size="sm" onClick={() => setInspect(r)}><ClipboardCheck className="size-4" /> Inspect</Button>
              ) : null) },
            ]}
          />
        </TabsContent>
        <TabsContent value="inspections" className="mt-4">
          <DataTable
            rows={inspections}
            rowKey={(r) => r.id}
            exportName="quality-inspections"
            filters={[{ label: "Result", options: ["Passed", "Failed", "Pending"], value: (r) => r.status }]}
            columns={[
              { header: "Inspection", value: (r) => r.inspection_number, className: "font-medium" },
              { header: "Date", value: (r) => date(r.inspection_date) },
              { header: "Stage", value: (r) => (r.processing ? `Processing ${r.processing.batch_number}` : `Receiving ${r.grn?.grn_number ?? ""}`) },
              { header: "Inspector", value: (r) => r.inspector },
              { header: "Checks passed", value: (r) => { const a = Array.isArray(r.results) ? (r.results as { pass?: boolean }[]) : []; return a.length ? `${a.filter((x) => x.pass).length}/${a.length}` : "—"; } },
              { header: "Result", value: (r) => r.status, cell: (r) => <Status value={r.status} /> },
              { header: "Remarks", value: (r) => r.remarks },
            ]}
          />
        </TabsContent>
        <TabsContent value="checklist" className="mt-4">
          <CrudTable<Check>
            tableName="qc_checklist_items"
            order="sort_order"
            ascending
            title="Checklist item"
            canEdit={edit}
            fields={[
              { name: "name", label: "Check", required: true },
              { name: "sort_order", label: "Order", type: "number" },
              { name: "active", label: "Active", type: "switch" },
              { name: "description", label: "What to verify", type: "textarea" },
            ]}
            defaults={{ name: "", sort_order: checklist.length + 1, active: true, description: "" }}
            columns={[
              { header: "#", value: (r) => r.sort_order },
              { header: "Check", value: (r) => r.name, className: "font-medium" },
              { header: "What to verify", value: (r) => r.description },
              { header: "Status", value: (r) => (r.active ? "Active" : "Inactive"), cell: (r) => <Status value={r.active ? "Active" : "Inactive"} /> },
            ]}
          />
        </TabsContent>
      </Tabs>
      <FormDialog
        open={startOpen}
        onOpenChange={setStartOpen}
        title="Start processing batch"
        description="Raw material is issued from the selected inventory batch."
        fields={[
          { name: "batch", label: "Raw material batch", type: "select", required: true, full: true, options: opt(free, (b) => b.id, (b) => `${b.batch_number} · ${b.commodity?.name} · ${kg(n(b.quantity_kg) - n(b.reserved_kg))} free · ${b.warehouse?.name}`) },
          { name: "input", label: "Input weight (KG)", type: "number", required: true },
          { name: "date", label: "Processing date", type: "date", required: true },
          { name: "order", label: "For export order (optional)", type: "select", options: opt(orders, (o) => o.id, (o) => `${o.order_number} (${o.status})`) },
          { name: "notes", label: "Notes", type: "textarea" },
        ]}
        initial={{ batch: "", input: "", date: today(), order: "", notes: "" }}
        onSubmit={(v) => start.mutateAsync(v)}
        submitLabel="Start processing"
      />
      <FormDialog
        open={!!complete}
        onOpenChange={(o) => !o && setComplete(null)}
        title={`Complete ${complete?.batch_number ?? ""}`}
        description={complete ? `Input weight ${kg(complete.input_kg)}. Wastage = input − output; approved = output − rejected.` : undefined}
        fields={[
          { name: "output", label: "Output weight (KG)", type: "number", required: true },
          { name: "rejected", label: "Rejected quantity (KG)", type: "number" },
          { name: "cost", label: "Processing cost (PKR)", type: "number" },
          { name: "packaging", label: "Packaging details", type: "textarea" },
        ]}
        initial={{ output: "", rejected: 0, cost: 0, packaging: "" }}
        onSubmit={(v) => finish.mutateAsync(v)}
        submitLabel="Complete processing"
      />
      {inspect && <InspectDialog proc={inspect} checklist={checklist.filter((c) => c.active)} onClose={() => setInspect(null)} />}
    </div>
  );
}

function InspectDialog({ proc, checklist, onClose }: { proc: Proc; checklist: Check[]; onClose: () => void }) {
  const [results, setResults] = useState(checklist.map((c) => ({ item: c.name, pass: true, note: "" })));
  const [inspector, setInspector] = useState("");
  const [remarks, setRemarks] = useState("");
  const allPass = results.every((r) => r.pass);
  const submit = useAction(
    (status: string) => rpc("submit_inspection", { p_processing_batch: proc.id, p_status: status, p_inspector: inspector, p_results: results, p_remarks: remarks, p_date: today() }),
    allPass ? "Inspection passed — approved stock released to inventory" : "Inspection recorded as failed — batch written off",
  );
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader><DialogTitle>Quality inspection — {proc.batch_number}</DialogTitle></DialogHeader>
        <p className="text-sm text-muted-foreground">Approved quantity {kg(proc.approved_kg)} · yield {pct(proc.yield_pct)}</p>
        <div className="space-y-2">
          {results.map((r, i) => (
            <div key={r.item} className="flex items-center gap-3 rounded-md border p-2">
              <Checkbox id={`qc-${i}`} checked={r.pass} onCheckedChange={(c) => setResults(results.map((x, j) => (j === i ? { ...x, pass: c === true } : x)))} />
              <Label htmlFor={`qc-${i}`} className="flex-1">{r.item}</Label>
              <Input aria-label={`${r.item} note`} placeholder="Note" className="h-8 w-40" value={r.note} onChange={(e) => setResults(results.map((x, j) => (j === i ? { ...x, note: e.target.value } : x)))} />
            </div>
          ))}
        </div>
        <div className="space-y-1.5"><Label htmlFor="insp">Inspector</Label><Input id="insp" value={inspector} onChange={(e) => setInspector(e.target.value)} /></div>
        <div className="space-y-1.5"><Label htmlFor="rem">Remarks</Label><Textarea id="rem" value={remarks} onChange={(e) => setRemarks(e.target.value)} /></div>
        <DialogFooter>
          <Button variant="outline" disabled={submit.isPending || !inspector} onClick={() => submit.mutate("Failed", { onSuccess: onClose })}>Fail batch</Button>
          <Button disabled={submit.isPending || !inspector || !allPass} onClick={() => submit.mutate("Passed", { onSuccess: onClose })}>Approve</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
