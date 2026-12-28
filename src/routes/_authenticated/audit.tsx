import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase, unwrap } from "@/lib/db";
import { dateTime } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { useData } from "@/components/erp/data";
import { DataTable } from "@/components/erp/data-table";
import { Guard } from "@/components/erp/guard";
import { PageHeader } from "@/components/erp/ui";

export const Route = createFileRoute("/_authenticated/audit")({
  head: () => pageHead("Audit trail", "Who changed what and when."),
  component: () => (
    <Guard module="audit">
      <Audit />
    </Guard>
  ),
});

type Log = { id: string; table_name: string; record_id: string | null; action: string; changed_by: string | null; old_data: unknown; new_data: unknown; created_at: string };

function Audit() {
  const logs = useData<Log[]>(["audit"], () => unwrap(supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(1000)));
  const users = useData(["audit-users"], () => unwrap(supabase.from("profiles").select("id, full_name, email")));
  const who = new Map(users.map((u) => [u.id, u.full_name || u.email]));
  const [open, setOpen] = useState<Log | null>(null);
  const label = (l: Log) => {
    const d = (l.new_data ?? l.old_data) as Record<string, unknown> | null;
    return String(d?.["entry_number"] ?? d?.["invoice_number"] ?? d?.["order_number"] ?? d?.["po_number"] ?? d?.["grn_number"] ?? d?.["name"] ?? d?.["company_name"] ?? d?.["full_name"] ?? d?.["run_number"] ?? d?.["receipt_number"] ?? d?.["payment_number"] ?? l.record_id ?? "");
  };
  return (
    <div>
      <PageHeader title="Audit trail" description="Every change to financial, inventory, master and access records. Posted journals cannot be edited or deleted." />
      <DataTable rows={logs} rowKey={(r) => r.id} exportName="audit-trail" onRowClick={setOpen}
        filters={[{ label: "Area", options: [...new Set(logs.map((l) => l.table_name))], value: (r) => r.table_name }, { label: "Action", options: ["INSERT", "UPDATE", "DELETE"], value: (r) => r.action }]}
        columns={[
          { header: "When", value: (r) => dateTime(r.created_at) },
          { header: "User", value: (r) => (r.changed_by ? who.get(r.changed_by) ?? r.changed_by.slice(0, 8) : "System") },
          { header: "Action", value: (r) => r.action },
          { header: "Area", value: (r) => r.table_name.replace(/_/g, " ") },
          { header: "Record", value: (r) => label(r) },
        ]} />
      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-3xl">
          <DialogHeader><DialogTitle>{open?.action} · {open?.table_name}</DialogTitle></DialogHeader>
          <div className="grid gap-3 text-xs sm:grid-cols-2">
            <div><p className="mb-1 font-semibold">Before</p><pre className="overflow-auto rounded bg-muted p-2">{JSON.stringify(open?.old_data, null, 2) ?? "—"}</pre></div>
            <div><p className="mb-1 font-semibold">After</p><pre className="overflow-auto rounded bg-muted p-2">{JSON.stringify(open?.new_data, null, 2) ?? "—"}</pre></div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
