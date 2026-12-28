import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const NONE = "__none";
export type Option = { value: string; label: string };
export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "number" | "date" | "email" | "select" | "textarea" | "switch" | "time" | "month" | undefined;
  options?: Option[] | undefined;
  required?: boolean | undefined;
  step?: string | undefined;
  min?: number | undefined;
  placeholder?: string | undefined;
  full?: boolean | undefined;
  help?: string | undefined;
  /** Keep a blank choice as an empty string instead of no value. */
  keepBlank?: boolean | undefined;
};
export type Values = Record<string, string | number | boolean | null>;

export function FormFields({ fields, values, onChange }: { fields: FieldDef[]; values: Values; onChange: (name: string, v: string | boolean) => void }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {fields.map((f) => {
        const id = `f-${f.name}`;
        const v = values[f.name];
        return (
          <div key={f.name} className={cn("space-y-1.5", (f.full || f.type === "textarea") && "sm:col-span-2")}>
            {f.type === "switch" ? (
              <div className="flex items-center gap-3 pt-6">
                <Switch id={id} checked={Boolean(v)} onCheckedChange={(c) => onChange(f.name, c)} />
                <Label htmlFor={id}>{f.label}</Label>
              </div>
            ) : (
              <>
                <Label htmlFor={id}>{f.label}{f.required && <span className="text-destructive"> *</span>}</Label>
                {f.type === "select" ? (
                  <Select value={v == null || v === "" ? ((f.options ?? []).some((o) => o.value === "") ? NONE : "") : String(v)} onValueChange={(x) => onChange(f.name, x === NONE ? "" : x)}>
                    <SelectTrigger id={id} aria-label={f.label}><SelectValue placeholder={f.placeholder ?? "Select…"} /></SelectTrigger>
                    <SelectContent>
                      {(f.options ?? []).map((o) => (
                        <SelectItem key={o.value || NONE} value={o.value || NONE}>{o.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : f.type === "textarea" ? (
                  <Textarea id={id} value={v == null ? "" : String(v)} onChange={(e) => onChange(f.name, e.target.value)} rows={3} placeholder={f.placeholder} />
                ) : (
                  <Input id={id} type={f.type ?? "text"} step={f.step ?? (f.type === "number" ? "any" : undefined)} min={f.min} value={v == null ? "" : String(v)} onChange={(e) => onChange(f.name, e.target.value)} placeholder={f.placeholder} />
                )}
              </>
            )}
            {f.help && <p className="text-xs text-muted-foreground">{f.help}</p>}
          </div>
        );
      })}
    </div>
  );
}

/** Casts form strings back to numbers for number fields and blanks to null. */
export function cleanValues(fields: FieldDef[], values: Values): Values {
  const out: Values = {};
  for (const f of fields) {
    const v = values[f.name];
    if (f.type === "number") out[f.name] = v === "" || v == null ? 0 : Number(v);
    else if (f.type === "switch") out[f.name] = Boolean(v);
    else if ((f.type === "date" || f.type === "select" || f.type === "time" || f.type === "month") && (v === "" || v == null)) out[f.name] = f.keepBlank ? "" : null;
    else out[f.name] = v == null ? "" : v;
  }
  return out;
}

export function FormDialog({
  open, onOpenChange, title, description, fields, initial, onSubmit, submitLabel = "Save", children, wide,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  title: string;
  description?: string | undefined;
  fields: FieldDef[];
  initial: Values;
  onSubmit: (v: Values) => Promise<unknown>;
  submitLabel?: string | undefined;
  children?: ReactNode;
  wide?: boolean | undefined;
}) {
  const [values, setValues] = useState<Values>(initial);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (open) setValues(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  const missing = fields.filter((f) => f.required && (values[f.name] === "" || values[f.name] == null));
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={cn("max-h-[90vh] overflow-y-auto", wide ? "sm:max-w-3xl" : "sm:max-w-xl")}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (missing.length) return;
            setBusy(true);
            try {
              await onSubmit(cleanValues(fields, values));
              onOpenChange(false);
            } catch {
              // the action hook shows the error
            } finally {
              setBusy(false);
            }
          }}
          className="space-y-4"
        >
          <FormFields fields={fields} values={values} onChange={(k, v) => setValues((p) => ({ ...p, [k]: v }))} />
          {children}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={busy || missing.length > 0}>{busy ? "Saving…" : submitLabel}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
