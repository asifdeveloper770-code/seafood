import { useState, type ReactNode } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase, unwrap } from "@/lib/db";
import { DataTable, type Column, type Filter } from "./data-table";
import { FormDialog, type FieldDef, type Values } from "./form-dialog";
import { useAction, useData } from "./data";
import { ConfirmButton } from "./confirm";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const table = (name: string) => (supabase.from as any)(name);

export async function insertRow(name: string, values: Values) {
  return unwrap(table(name).insert(values).select().single());
}
export async function updateRow(name: string, id: string, values: Values, key = "id") {
  return unwrap(table(name).update(values).eq(key, id).select().single());
}
export async function deleteRow(name: string, id: string, key = "id") {
  return unwrap(table(name).delete().eq(key, id));
}

type Row = Record<string, unknown> & { id: string };

/** List + create/edit/delete for a simple master-data table. */
export function CrudTable<T extends Row>({
  tableName, select = "*", order = "created_at", ascending = false, columns, fields, defaults, canEdit, canDelete = canEdit,
  title, exportName, filters, onRowClick, rows: givenRows, toFormValues, extraActions, toolbar, idKey = "id", allowCreate = true,
}: {
  tableName: string;
  select?: string | undefined;
  order?: string | undefined;
  ascending?: boolean | undefined;
  columns: Column<T>[];
  fields: FieldDef[];
  defaults: Values;
  canEdit: boolean;
  canDelete?: boolean | undefined;
  title: string;
  exportName?: string | undefined;
  filters?: Filter<T>[] | undefined;
  onRowClick?: ((row: T) => void) | undefined;
  rows?: T[] | undefined;
  toFormValues?: ((row: T) => Values) | undefined;
  extraActions?: ((row: T) => ReactNode) | undefined;
  toolbar?: ReactNode;
  idKey?: string | undefined;
  allowCreate?: boolean | undefined;
}) {
  const fetched = useData<T[]>([tableName, select, order], () => unwrap(table(tableName).select(select).order(order, { ascending })));
  const rows = givenRows ?? fetched;
  const [editing, setEditing] = useState<T | null>(null);
  const [open, setOpen] = useState(false);
  const save = useAction((v: Values) => (editing ? updateRow(tableName, editing.id, v, idKey) : insertRow(tableName, v)), `${title} saved`);
  const del = useAction((id: string) => deleteRow(tableName, id, idKey), `${title} deleted`);

  const initial: Values = editing
    ? toFormValues ? toFormValues(editing) : Object.fromEntries(fields.map((f) => [f.name, (editing[f.name] as Values[string]) ?? ""]))
    : defaults;

  const actionCol: Column<T>[] = canEdit || extraActions
    ? [{
        header: "Actions", value: () => "", align: "right",
        cell: (r) => (
          <div className="flex justify-end gap-1" onClick={(e) => e.stopPropagation()}>
            {extraActions?.(r)}
            {canEdit && (
              <Button variant="ghost" size="icon" aria-label={`Edit ${title.toLowerCase()}`} onClick={() => { setEditing(r); setOpen(true); }}>
                <Pencil className="size-4" />
              </Button>
            )}
            {canDelete && (
              <ConfirmButton title={`Delete this ${title.toLowerCase()}?`} description="Records already used in transactions cannot be deleted." onConfirm={() => del.mutateAsync(r.id)}>
                <Button variant="ghost" size="icon" aria-label={`Delete ${title.toLowerCase()}`}><Trash2 className="size-4 text-destructive" /></Button>
              </ConfirmButton>
            )}
          </div>
        ),
      }]
    : [];

  return (
    <>
      <DataTable
        rows={rows}
        columns={[...columns, ...actionCol]}
        exportName={exportName}
        filters={filters}
        onRowClick={onRowClick}
        rowKey={(r) => r.id}
        toolbar={
          <>
            {toolbar}
            {canEdit && allowCreate && (
              <Button size="sm" onClick={() => { setEditing(null); setOpen(true); }}><Plus className="size-4" /> New {title.toLowerCase()}</Button>
            )}
          </>
        }
      />
      <FormDialog open={open} onOpenChange={setOpen} title={editing ? `Edit ${title.toLowerCase()}` : `New ${title.toLowerCase()}`} fields={fields} initial={initial} onSubmit={(v) => save.mutateAsync(v)} />
    </>
  );
}
