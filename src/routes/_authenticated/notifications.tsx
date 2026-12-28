import { createFileRoute, useRouter } from "@tanstack/react-router";
import { AlertTriangle, CheckCheck, Info, OctagonAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase, unwrap } from "@/lib/db";
import { dateTime } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { useAccess } from "@/hooks/use-access";
import { useAction } from "@/components/erp/data";
import { DataTable } from "@/components/erp/data-table";
import { PageHeader } from "@/components/erp/ui";
import { cn } from "@/lib/utils";
import { useNotifications } from "@/components/erp/notifications";

export const Route = createFileRoute("/_authenticated/notifications")({
  head: () => pageHead("Notifications", "Alerts for stock, payments, shipments, quality and payroll."),
  component: Notifications,
});

const LABEL: Record<string, string> = {
  low_stock: "Low inventory", holding_time: "Holding time", unusual_adjustment: "Unusual adjustment", supplier_payment_due: "Supplier payment", customer_invoice_overdue: "Overdue invoice",
  shipment_upcoming: "Upcoming shipment", shipment_delayed: "Delayed shipment", documents_pending: "Pending documents", quality_issue: "Quality issue", payroll_pending_approval: "Payroll approval", salary_payment_due: "Salary payment",
};

function Notifications() {
  const list = useNotifications();
  const router = useRouter();
  const { user_id } = useAccess();
  const markAll = useAction(async () => {
    const unread = list.filter((n) => !n.is_read);
    if (unread.length) await unwrap(supabase.from("notification_reads").upsert(unread.map((n) => ({ notification_id: n.id, user_id })), { onConflict: "notification_id,user_id" }));
  }, "All alerts marked as read");
  const markOne = useAction((id: string) => unwrap(supabase.from("notification_reads").upsert({ notification_id: id, user_id }, { onConflict: "notification_id,user_id" })), "Marked as read");
  return (
    <div>
      <PageHeader title="Notification center" description="Alerts are generated from live records and filtered by your role's access and notification preferences." actions={<Button variant="outline" onClick={() => markAll.mutate(undefined)}><CheckCheck className="size-4" /> Mark all read</Button>} />
      <DataTable
        rows={list}
        rowKey={(r) => r.id}
        exportName="alerts"
        filters={[{ label: "Type", options: [...new Set(list.map((n) => LABEL[n.type] ?? n.type))], value: (r) => LABEL[r.type] ?? r.type }, { label: "Severity", options: ["critical", "warning", "info"], value: (r) => r.severity }]}
        onRowClick={(r) => { if (!r.is_read) markOne.mutate(r.id); router.history.push(r.link); }}
        columns={[
          { header: "", value: (r) => r.severity, cell: (r) => r.severity === "critical" ? <OctagonAlert className="size-4 text-destructive" /> : r.severity === "warning" ? <AlertTriangle className="size-4 text-warning-foreground" /> : <Info className="size-4 text-teal" /> },
          { header: "Alert", value: (r) => r.title, cell: (r) => <div className={cn("whitespace-normal", !r.is_read && "font-semibold")}><p>{r.title}</p><p className="text-xs font-normal text-muted-foreground">{r.message}</p></div> },
          { header: "Type", value: (r) => LABEL[r.type] ?? r.type },
          { header: "Raised", value: (r) => dateTime(r.created_at) },
          { header: "Read", value: (r) => (r.is_read ? "Read" : "Unread") },
        ]}
      />
    </div>
  );
}
