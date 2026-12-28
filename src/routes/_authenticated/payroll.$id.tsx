import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, FileDown, Pencil, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { rpc, supabase, unwrap } from "@/lib/db";
import { date, money, monthLabel, n, today } from "@/lib/format";
import { exportDocumentPdf } from "@/lib/export";
import { pageHead } from "@/lib/head";
import { useAccess } from "@/hooks/use-access";
import { ConfirmButton } from "@/components/erp/confirm";
import { useAction, useData } from "@/components/erp/data";
import { DataTable } from "@/components/erp/data-table";
import { FormDialog } from "@/components/erp/form-dialog";
import { Guard } from "@/components/erp/guard";
import { opt, useLookups } from "@/components/erp/lookups";
import { Kpi, PageHeader, Status } from "@/components/erp/ui";

export const Route = createFileRoute("/_authenticated/payroll/$id")({
  head: () => pageHead("Payroll run"),
  component: () => (
    <Guard module="payroll">
      <PayrollRun />
    </Guard>
  ),
});

type Slip = {
  id: string; working_days: number; present_days: number; absent_days: number; half_days: number; unpaid_leave_days: number; overtime_hours: number; basic: number; allowances: number; bonus: number; overtime_pay: number;
  absence_deduction: number; statutory_deductions: number; loan_deduction: number; other_deductions: number; gross: number; net: number; breakdown: unknown; payment_status: string;
  employee: { full_name: string; employee_code: string; designation: string; cnic: string; bank_name: string; bank_account_no: string; department: { name: string } | null } | null;
};

function PayrollRun() {
  const { id } = Route.useParams();
  const { can } = useAccess();
  const edit = can("payroll", "edit");
  const lk = useLookups();
  const run = useData(["payroll-run", id], () => unwrap(supabase.from("payroll_runs").select("*").eq("id", id).maybeSingle()));
  const slips = useData<Slip[]>(["payslips", id], () => unwrap(supabase.from("payroll").select("*, employee:employees(full_name, employee_code, designation, cnic, bank_name, bank_account_no, department:departments(name))").eq("payroll_run_id", id)) as Promise<Slip[]>);
  const company = useData(["company-full"], () => unwrap(supabase.from("company_settings").select("*").maybeSingle()));
  const [adj, setAdj] = useState<Slip | null>(null);
  const [payOpen, setPayOpen] = useState(false);
  const approve = useAction(() => rpc("approve_payroll", { p_run: id }), "Payroll approved and salary expense posted");
  const regen = useAction(() => rpc("generate_payroll", { p_month: run && "period_month" in run ? run.period_month : today() }), "Payroll recalculated");
  const pay = useAction((v: Record<string, unknown>) => rpc("pay_payroll", { p_run: id, p_bank: v["bank"], p_date: v["date"] }), "Salaries paid and posted");
  const update = useAction((v: Record<string, unknown>) => rpc("update_payslip", { p_id: adj?.id, p_bonus: v["bonus"], p_other_deductions: v["other"] }), "Payslip updated");
  if (!run || !("id" in run)) return <p className="text-sm text-muted-foreground">Payroll run not found.</p>;
  const sorted = [...slips].sort((a, b) => (a.employee?.employee_code ?? "").localeCompare(b.employee?.employee_code ?? ""));

  async function slipPdf(s: Slip) {
    if (!run || !("id" in run)) return;
    const c = company && "name" in company ? company : null;
    const br = Array.isArray(s.breakdown) ? (s.breakdown as { name: string; amount: number }[]) : [];
    await exportDocumentPdf({
      title: "Salary slip", number: `${run.run_number}-${s.employee?.employee_code ?? ""}`,
      company: { name: c?.name ?? "", address: c?.address ?? "", phone: c?.phone ?? "", email: c?.email ?? "" },
      partyTitle: "Employee", partyLines: [`${s.employee?.full_name ?? ""} (${s.employee?.employee_code ?? ""})`, `${s.employee?.designation ?? ""} · ${s.employee?.department?.name ?? ""}`, `CNIC ${s.employee?.cnic ?? ""}`, `${s.employee?.bank_name ?? ""} ${s.employee?.bank_account_no ?? ""}`],
      meta: [["Pay period", monthLabel(run.period_month)], ["Working days", String(s.working_days)], ["Days present", String(s.present_days)], ["Absent / unpaid leave", `${s.absent_days} / ${s.unpaid_leave_days}`], ["Overtime hours", String(s.overtime_hours)], ["Status", s.payment_status]],
      table: {
        head: ["Earnings", "Amount", "Deductions", "Amount"],
        body: (() => {
          const earn: [string, number][] = [["Basic salary", n(s.basic)], ["Allowances", n(s.allowances)], ["Overtime", n(s.overtime_pay)], ["Bonus", n(s.bonus)]];
          const ded: [string, number][] = [["Absence / unpaid leave", n(s.absence_deduction)], ...br.map((b): [string, number] => [b.name, n(b.amount)]), ["Advance / loan recovery", n(s.loan_deduction)], ["Other deductions", n(s.other_deductions)]];
          const rows = Math.max(earn.length, ded.length);
          return Array.from({ length: rows }, (_, i) => [earn[i]?.[0] ?? "", earn[i] ? money(earn[i]?.[1]) : "", ded[i]?.[0] ?? "", ded[i] ? money(ded[i]?.[1]) : ""]);
        })(),
      },
      totals: [["Gross salary", money(s.gross)], ["Total deductions", money(n(s.gross) - n(s.net))], ["Net salary", money(s.net)]],
      footer: "This is a system-generated salary slip.",
    });
  }

  return (
    <div className="space-y-4">
      <Link to="/payroll" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Payroll</Link>
      <PageHeader title={`Payroll ${monthLabel(run.period_month)}`} description={`${run.run_number} · ${slips.length} employees`} demo
        actions={edit && (
          <>
            {run.status === "Draft" && (
              <>
                <Button variant="outline" onClick={() => regen.mutate(undefined)}>Recalculate</Button>
                <ConfirmButton title="Approve this payroll?" description="Salary expense and payables are posted to the accounts. Payslips can no longer be adjusted." onConfirm={() => approve.mutateAsync(undefined)}>
                  <Button><Check className="size-4" /> Approve payroll</Button>
                </ConfirmButton>
              </>
            )}
            {run.status === "Approved" && <Button onClick={() => setPayOpen(true)}><Wallet className="size-4" /> Record salary payment</Button>}
          </>
        )} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Kpi label="Status" value={<Status value={run.status} />} sub={run.approved_at ? `Approved ${date(run.approved_at)}` : undefined} />
        <Kpi label="Gross" value={money(run.total_gross)} />
        <Kpi label="Deductions" value={money(run.total_deductions)} />
        <Kpi label="Net pay" value={money(run.total_net)} tone="teal" />
        <Kpi label="Paid on" value={date(run.paid_date)} />
      </div>
      <DataTable rows={sorted} rowKey={(r) => r.id} exportName={`payroll-${run.period_month.slice(0, 7)}`} columns={[
        { header: "Employee", value: (r) => r.employee?.full_name, cell: (r) => <div><p className="font-medium">{r.employee?.full_name}</p><p className="text-xs text-muted-foreground">{r.employee?.employee_code} · {r.employee?.department?.name}</p></div> },
        { header: "Present", align: "right", value: (r) => `${n(r.present_days)}/${r.working_days}` },
        { header: "Absent", align: "right", value: (r) => n(r.absent_days) + n(r.unpaid_leave_days) },
        { header: "OT h", align: "right", value: (r) => n(r.overtime_hours) },
        { header: "Basic", align: "right", value: (r) => n(r.basic), cell: (r) => money(r.basic) },
        { header: "Allowances", align: "right", value: (r) => n(r.allowances), cell: (r) => money(r.allowances) },
        { header: "Overtime", align: "right", value: (r) => n(r.overtime_pay), cell: (r) => money(r.overtime_pay) },
        { header: "Bonus", align: "right", value: (r) => n(r.bonus), cell: (r) => money(r.bonus) },
        { header: "Absence ded.", align: "right", value: (r) => n(r.absence_deduction), cell: (r) => money(r.absence_deduction) },
        { header: "Gross", align: "right", value: (r) => n(r.gross), cell: (r) => money(r.gross) },
        { header: "Tax & statutory", align: "right", value: (r) => n(r.statutory_deductions), cell: (r) => money(r.statutory_deductions) },
        { header: "Advance rec.", align: "right", value: (r) => n(r.loan_deduction), cell: (r) => money(r.loan_deduction) },
        { header: "Other ded.", align: "right", value: (r) => n(r.other_deductions), cell: (r) => money(r.other_deductions) },
        { header: "Net", align: "right", value: (r) => n(r.net), cell: (r) => <b>{money(r.net)}</b> },
        { header: "Payment", value: (r) => r.payment_status, cell: (r) => <Status value={r.payment_status} /> },
        { header: "", value: () => "", cell: (r) => (
          <div className="flex gap-1">
            {edit && run.status === "Draft" && <Button size="icon" variant="ghost" aria-label={`Adjust ${r.employee?.full_name ?? ""}`} onClick={() => setAdj(r)}><Pencil className="size-4" /></Button>}
            <Button size="sm" variant="ghost" onClick={() => void slipPdf(r)}><FileDown className="size-4" /> Slip</Button>
          </div>
        ) },
      ]} />
      <FormDialog open={!!adj} onOpenChange={(o) => !o && setAdj(null)} title={`Adjust payslip — ${adj?.employee?.full_name ?? ""}`}
        fields={[{ name: "bonus", label: "Bonus (PKR)", type: "number" }, { name: "other", label: "Other authorised deductions (PKR)", type: "number" }]}
        initial={{ bonus: adj?.bonus ?? 0, other: adj?.other_deductions ?? 0 }}
        onSubmit={(v) => update.mutateAsync(v)} />
      <FormDialog open={payOpen} onOpenChange={setPayOpen} title="Record salary payment" description={`Net salaries of ${money(run.total_net)} are paid and posted.`}
        fields={[
          { name: "bank", label: "Paid from", type: "select", required: true, options: opt(lk.banks, (b) => b.id, (b) => b.name) },
          { name: "date", label: "Payment date", type: "date", required: true },
        ]}
        initial={{ bank: lk.banks.find((b) => b.account_type === "Bank")?.id ?? "", date: today() }}
        onSubmit={(v) => pay.mutateAsync(v)} submitLabel="Pay salaries" />
    </div>
  );
}
