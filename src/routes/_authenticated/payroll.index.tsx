import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { rpc, supabase, unwrap } from "@/lib/db";
import { date, money, monthLabel, n, today } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { useAccess } from "@/hooks/use-access";
import { CrudTable } from "@/components/erp/crud";
import { useAction, useData } from "@/components/erp/data";
import { DataTable } from "@/components/erp/data-table";
import { FormDialog } from "@/components/erp/form-dialog";
import { Guard } from "@/components/erp/guard";
import { opt, strOpts, useLookups } from "@/components/erp/lookups";
import { Kpi, PageHeader, Status } from "@/components/erp/ui";

export const Route = createFileRoute("/_authenticated/payroll/")({
  head: () => pageHead("Payroll", "Monthly payroll runs, salary slips, advances and deduction rules."),
  component: () => (
    <Guard module="payroll">
      <Payroll />
    </Guard>
  ),
});

type Rule = { id: string; name: string; calc_type: string; basis: string; value: number; min_salary: number; active: boolean };

function Payroll() {
  const { can } = useAccess();
  const edit = can("payroll", "edit");
  const navigate = useNavigate();
  const lk = useLookups();
  const runs = useData(["payroll-runs"], () => unwrap(supabase.from("payroll_runs").select("*").order("period_month", { ascending: false })));
  const loans = useData(["loans"], () => unwrap(supabase.from("employee_loans").select("*, employee:employees(full_name, employee_code)").order("issue_date", { ascending: false })));
  const emps = useData(["employees-lite"], () => unwrap(supabase.from("employees").select("id, full_name, employee_code, status").order("employee_code")));
  const [genOpen, setGenOpen] = useState(false);
  const [loanOpen, setLoanOpen] = useState(false);
  const gen = useAction(async (v: Record<string, unknown>) => {
    const id = await rpc<string>("generate_payroll", { p_month: `${String(v["month"])}-01` });
    void navigate({ to: "/payroll/$id", params: { id } });
  }, "Payroll calculated from attendance");
  const loan = useAction((v: Record<string, unknown>) => rpc("issue_employee_loan", { p_employee: v["employee"], p_type: v["type"], p_amount: v["amount"], p_installment: v["installment"], p_date: v["date"], p_bank: v["bank"] }), "Advance issued and posted");
  const paid = runs.filter((r) => r.status === "Paid");
  return (
    <div>
      <PageHeader title="Payroll" description="Select month → attendance → salary & allowances → deductions → review & approve → slips → payment → accounting entries." demo
        actions={edit && <Button onClick={() => setGenOpen(true)}><Plus className="size-4" /> Run payroll</Button>} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Awaiting approval" value={runs.filter((r) => r.status === "Draft").length} tone="warning" />
        <Kpi label="Approved, unpaid" value={money(runs.filter((r) => r.status === "Approved").reduce((s, r) => s + n(r.total_net), 0))} tone="warning" />
        <Kpi label="Net salaries paid (all runs)" value={money(paid.reduce((s, r) => s + n(r.total_net), 0))} />
        <Kpi label="Outstanding advances" value={money(loans.reduce((s, l) => s + n(l.balance), 0))} />
      </div>
      <Tabs defaultValue="runs">
        <TabsList>
          <TabsTrigger value="runs">Payroll runs</TabsTrigger>
          <TabsTrigger value="loans">Advances & loans</TabsTrigger>
          <TabsTrigger value="rules">Tax & statutory rules</TabsTrigger>
        </TabsList>
        <TabsContent value="runs" className="mt-4">
          <DataTable rows={runs} rowKey={(r) => r.id} exportName="payroll-history" onRowClick={(r) => void navigate({ to: "/payroll/$id", params: { id: r.id } })} columns={[
            { header: "Run", value: (r) => r.run_number, className: "font-medium" },
            { header: "Month", value: (r) => monthLabel(r.period_month) },
            { header: "Gross", align: "right", value: (r) => n(r.total_gross), cell: (r) => money(r.total_gross) },
            { header: "Deductions", align: "right", value: (r) => n(r.total_deductions), cell: (r) => money(r.total_deductions) },
            { header: "Net pay", align: "right", value: (r) => n(r.total_net), cell: (r) => <b>{money(r.total_net)}</b> },
            { header: "Paid on", value: (r) => date(r.paid_date) },
            { header: "Status", value: (r) => r.status, cell: (r) => <Status value={r.status} /> },
          ]} />
        </TabsContent>
        <TabsContent value="loans" className="mt-4">
          <DataTable rows={loans} rowKey={(r) => r.id} exportName="employee-advances" toolbar={edit && <Button size="sm" onClick={() => setLoanOpen(true)}><Plus className="size-4" /> Issue advance / loan</Button>} columns={[
            { header: "Employee", value: (r) => r.employee?.full_name },
            { header: "Type", value: (r) => r.loan_type },
            { header: "Issued", value: (r) => date(r.issue_date) },
            { header: "Amount", align: "right", value: (r) => n(r.amount), cell: (r) => money(r.amount) },
            { header: "Monthly installment", align: "right", value: (r) => n(r.monthly_installment), cell: (r) => money(r.monthly_installment) },
            { header: "Balance", align: "right", value: (r) => n(r.balance), cell: (r) => <b>{money(r.balance)}</b> },
            { header: "Status", value: (r) => (n(r.balance) > 0 ? "Active" : "Repaid"), cell: (r) => <Status value={n(r.balance) > 0 ? "Active" : "Paid"} /> },
          ]} />
        </TabsContent>
        <TabsContent value="rules" className="mt-4">
          <p className="mb-3 text-sm text-muted-foreground">Rates are configurable — the sample rules below are placeholders, not official rates. They apply to payroll generated after a change.</p>
          <CrudTable<Rule>
            tableName="deduction_rules"
            order="name"
            ascending
            title="Deduction rule"
            canEdit={edit}
            fields={[
              { name: "name", label: "Rule name", required: true, full: true },
              { name: "calc_type", label: "Calculation", type: "select", options: [{ value: "percent", label: "Percentage" }, { value: "fixed", label: "Fixed amount" }] },
              { name: "basis", label: "Based on", type: "select", options: [{ value: "basic", label: "Basic salary" }, { value: "gross", label: "Gross salary" }] },
              { name: "value", label: "Rate (%) or amount (PKR)", type: "number" },
              { name: "min_salary", label: "Applies from salary of (PKR)", type: "number" },
              { name: "active", label: "Active", type: "switch" },
            ]}
            defaults={{ name: "", calc_type: "percent", basis: "gross", value: 0, min_salary: 0, active: true }}
            columns={[
              { header: "Rule", value: (r) => r.name },
              { header: "Calculation", value: (r) => (r.calc_type === "percent" ? `${r.value}% of ${r.basis}` : `${money(r.value)} fixed`) },
              { header: "Threshold", align: "right", value: (r) => n(r.min_salary), cell: (r) => money(r.min_salary) },
              { header: "Status", value: (r) => (r.active ? "Active" : "Inactive"), cell: (r) => <Status value={r.active ? "Active" : "Inactive"} /> },
            ]}
          />
        </TabsContent>
      </Tabs>
      <FormDialog open={genOpen} onOpenChange={setGenOpen} title="Run payroll" description="Salaries are calculated from attendance, approved unpaid leave, overtime, advances and the active deduction rules. Re-running a draft month recalculates it."
        fields={[{ name: "month", label: "Payroll month", type: "month", required: true }]}
        initial={{ month: today().slice(0, 7) }}
        onSubmit={(v) => gen.mutateAsync(v)} submitLabel="Calculate payroll" />
      <FormDialog open={loanOpen} onOpenChange={setLoanOpen} title="Issue advance or loan" description="Recovered automatically through payroll installments."
        fields={[
          { name: "employee", label: "Employee", type: "select", required: true, options: opt(emps.filter((e) => e.status === "Active"), (e) => e.id, (e) => `${e.full_name} (${e.employee_code})`) },
          { name: "type", label: "Type", type: "select", options: strOpts(["Advance", "Loan"]) },
          { name: "amount", label: "Amount (PKR)", type: "number", required: true },
          { name: "installment", label: "Monthly installment (PKR)", type: "number", required: true },
          { name: "date", label: "Issue date", type: "date", required: true },
          { name: "bank", label: "Paid from", type: "select", required: true, options: opt(lk.banks, (b) => b.id, (b) => b.name) },
        ]}
        initial={{ employee: "", type: "Advance", amount: "", installment: "", date: today(), bank: lk.banks.find((b) => b.account_type === "Bank")?.id ?? "" }}
        onSubmit={(v) => loan.mutateAsync(v)} submitLabel="Issue and post" />
    </div>
  );
}
