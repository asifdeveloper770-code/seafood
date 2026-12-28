import { Link } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { rpc, supabase, unwrap } from "@/lib/db";
import { date, kg } from "@/lib/format";
import { useData } from "./data";

export type Batch = {
  id: string; batch_number: string; grade: string; condition: string; received_date: string; expiry_date: string | null; initial_kg: number; quantity_kg: number; reserved_kg: number; unit_cost: number; status: string;
  commodity: { id: string; name: string; category: string } | null; warehouse: { id: string; name: string } | null; supplier: { name: string } | null;
};
export const batchesQuery = () =>
  unwrap(supabase.from("inventory_batches").select("id, batch_number, grade, condition, received_date, expiry_date, initial_kg, quantity_kg, reserved_kg, unit_cost, status, commodity:commodities(id, name, category), warehouse:warehouses(id, name), supplier:suppliers(name)").order("received_date", { ascending: false }).order("batch_number", { ascending: false }));

type Trace = {
  origin: { batch_number: string; condition: string; received_date: string; initial_kg: number; warehouse: string; supplier: string | null; grn: string | null; po: string | null; processing: string | null; yield_pct: number | null }[];
  derived: { batch_number: string; condition: string; quantity_kg: number; initial_kg: number; warehouse: string }[];
  exports: { order_id: string; order_number: string; customer: string; country: string; quantity_kg: number; status: string; order_status: string; batch_number: string }[];
};

export function TraceDialog({ batch, onClose }: { batch: { id: string; batch_number: string }; onClose: () => void }) {
  const t = useData<Trace>(["trace", batch.id], () => rpc<Trace>("batch_trace", { p_batch: batch.id }));
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader><DialogTitle>Traceability — batch {batch.batch_number}</DialogTitle></DialogHeader>
        <ol className="relative space-y-4 border-l pl-5">
          {t.origin.map((o) => (
            <li key={o.batch_number}>
              <span className="absolute -left-1.5 mt-1.5 size-3 rounded-full bg-teal" />
              <p className="text-sm font-medium">Batch {o.batch_number} · {o.condition} · {kg(o.initial_kg)}</p>
              <p className="text-xs text-muted-foreground">
                {o.processing ? `Processed in ${o.processing} (yield ${o.yield_pct ?? 0}%) · ` : ""}
                {o.supplier ? `Purchased from ${o.supplier}` : ""}{o.po ? ` on ${o.po}` : ""}{o.grn ? ` / ${o.grn}` : ""} · {o.warehouse} · {date(o.received_date)}
              </p>
            </li>
          ))}
          {t.derived.map((d) => (
            <li key={d.batch_number}>
              <span className="absolute -left-1.5 mt-1.5 size-3 rounded-full bg-chart-2" />
              <p className="text-sm font-medium">Derived batch {d.batch_number} · {d.condition}</p>
              <p className="text-xs text-muted-foreground">{kg(d.initial_kg)} created · {kg(d.quantity_kg)} remaining · {d.warehouse}</p>
            </li>
          ))}
          {t.exports.map((e, i) => (
            <li key={`${e.order_id}-${i}`}>
              <span className="absolute -left-1.5 mt-1.5 size-3 rounded-full bg-success" />
              <p className="text-sm font-medium">
                <Link to="/exports/$id" params={{ id: e.order_id }} className="text-teal hover:underline">{e.order_number}</Link> · {e.customer} ({e.country})
              </p>
              <p className="text-xs text-muted-foreground">{kg(e.quantity_kg)} from batch {e.batch_number} · allocation {e.status.toLowerCase()} · order {e.order_status}</p>
            </li>
          ))}
          {t.exports.length === 0 && <li className="text-xs text-muted-foreground">Not yet allocated to any export order.</li>}
        </ol>
      </DialogContent>
    </Dialog>
  );
}
