import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Option } from "./form-dialog";

export type Line = { commodity_id: string; quantity_kg: string; rate: string; grade: string };
export const emptyLine = (): Line => ({ commodity_id: "", quantity_kg: "", rate: "", grade: "A" });

export function LinesEditor({ lines, setLines, commodities, rateLabel, onCommodity }: { lines: Line[]; setLines: (l: Line[]) => void; commodities: Option[]; rateLabel: string; onCommodity?: ((id: string) => string) | undefined }) {
  const upd = (i: number, patch: Partial<Line>) => setLines(lines.map((l, j) => (j === i ? { ...l, ...patch } : l)));
  const total = lines.reduce((s, l) => s + Number(l.quantity_kg || 0) * Number(l.rate || 0), 0);
  return (
    <div className="space-y-2">
      <div className="hidden grid-cols-[2fr_1fr_1fr_0.6fr_auto] gap-2 text-xs font-medium text-muted-foreground sm:grid">
        <span>Commodity</span><span>Quantity (KG)</span><span>{rateLabel}</span><span>Grade</span><span className="w-9" />
      </div>
      {lines.map((l, i) => (
        <div key={i} className="grid grid-cols-2 gap-2 sm:grid-cols-[2fr_1fr_1fr_0.6fr_auto]">
          <Select value={l.commodity_id} onValueChange={(v) => upd(i, { commodity_id: v, ...(onCommodity && !l.rate ? { rate: onCommodity(v) } : {}) })}>
            <SelectTrigger className="col-span-2 sm:col-span-1" aria-label={`Line ${i + 1} commodity`}><SelectValue placeholder="Select commodity" /></SelectTrigger>
            <SelectContent>{commodities.map((c) => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}</SelectContent>
          </Select>
          <Input type="number" step="any" min={0} aria-label={`Line ${i + 1} quantity`} placeholder="KG" value={l.quantity_kg} onChange={(e) => upd(i, { quantity_kg: e.target.value })} />
          <Input type="number" step="any" min={0} aria-label={`Line ${i + 1} rate`} placeholder={rateLabel} value={l.rate} onChange={(e) => upd(i, { rate: e.target.value })} />
          <Input aria-label={`Line ${i + 1} grade`} value={l.grade} onChange={(e) => upd(i, { grade: e.target.value })} />
          <Button type="button" variant="ghost" size="icon" aria-label={`Remove line ${i + 1}`} disabled={lines.length === 1} onClick={() => setLines(lines.filter((_, j) => j !== i))}><Trash2 className="size-4" /></Button>
        </div>
      ))}
      <div className="flex items-center justify-between">
        <Button type="button" variant="outline" size="sm" onClick={() => setLines([...lines, emptyLine()])}><Plus className="size-4" /> Add line</Button>
        <span className="text-sm font-medium tabular">Total: {total.toLocaleString("en-US", { maximumFractionDigits: 2 })}</span>
      </div>
    </div>
  );
}

export const validLines = (lines: Line[]) => lines.filter((l) => l.commodity_id && Number(l.quantity_kg) > 0);
