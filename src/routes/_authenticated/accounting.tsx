import { Fragment, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownToLine, ArrowRightLeft, ArrowUpFromLine, ChevronDown, ChevronRight, Plus, Trash2, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { rpc, supabase, unwrap } from "@/lib/db";
import { date, fc, money, n, today } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { useAccess } from "@/hooks/use-access";
import { ConfirmButton } from "@/components/erp/confirm";
import { CrudTable } from "@/components/erp/crud";
import { useAction, useData } from "@/components/erp/data";
import { DataTable } from "@/components/erp/data-table";
import { FinancialStatements } from "@/components/erp/financial-statements";
import { FormDialog } from "@/components/erp/form-dialog";
import { Guard } from "@/components/erp/guard";
import { opt, strOpts, useLookups } from "@/components/erp/lookups";
import { PayButton } from "@/components/erp/payments";
import { Kpi, PageHeader, Panel, Status } from "@/components/erp/ui";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/accounting")({
  head: () => pageHead("Accounting", "Double-entry general ledger, receivables, payables, cash and bank."),
  component: () => (
    <Guard module="accounting">
      <Accounting />
    </Guard>
  ),
});

const REVERSIBLE = ["Manual", "Bank Deposit", "Bank Withdrawal", "Bank Transfer"];
type Bank = { id: string; name: string; bank_name: string; account_number: string; account_type: string; currency_code: string; account_id: string; active: boolean };
type Acc = { id: string; code: string; name: string; type: string; description: string; is_system: boolean; active: boolean };

function Accounting() {
  const { can } = useAccess();
  const edit = can("accounting", "edit");
  const lk = useLookups();
  const entries = useData(["journal"], () =>
    unwrap(supabase.from("journal_entries").select("id, entry_number, entry_date, description, reference_type, status, lines:journal_entry_lines(id, debit, credit, memo, account:chart_of_accounts(code, name))").order("entry_date", { ascending: false }).order("entry_number", { ascending: false }).limit(1000)),
  );
  const balances = useData<{ account_id: string; opening: number; debit: number; credit: number }[]>(["acct-bal"], () => rpc("account_balances", { p_from: "1900-01-01", p_to: "2999-12-31" }));
  const invoices = useData(["all-invoices"], () =>
    unwrap(supabase.from("invoices").select("id, invoice_number, type, invoice_date, due_date, total, paid, status, currency_code, exchange_rate, customer:customers(company_name), supplier:suppliers(name)").order("invoice_date", { ascending: false })),
  );
  const expenses = useData(["expenses"], () => unwrap(supabase.from("expenses").select("id, expense_number, expense_date, description, payee, amount, account:chart_of_accounts(code, name), bank:bank_accounts(name)").order("expense_date", { ascending: false })));
  const rates = useData(["latest-rates"], async () => {
    const r = await unwrap(supabase.from("exchange_rates").select("currency_code, rate, rate_date").order("rate_date", { ascending: false }));
    const m: Record<string, number> = {};
    for (const x of r) if (!(x.currency_code in m)) m[x.currency_code] = n(x.rate);
    return m;
  });
  const bal = new Map(balances.map((b) => [b.account_id, n(b.opening) + n(b.debit) - n(b.credit)]));
  const [expanded, setExpanded] = useState<string | null>(null);
  const [jeOpen, setJeOpen] = useState(false);
  const [expOpen, setExpOpen] = useState(false);
  const [bankTx, setBankTx] = useState<"Deposit" | "Withdrawal" | "Transfer" | null>(null);
  const [recon, setRecon] = useState(lk.banks[1]?.id ?? lk.banks[0]?.id ?? "");
  const reverse = useAction((id: string) => rpc("reverse_journal_entry", { p_id: id, p_date: today() }), "Reversal entry posted");
  const addExp = useAction((v: Record<string, unknown>) => rpc("record_expense", { p_account: v["account"], p_amount: v["amount"], p_date: v["date"], p_bank: v["bank"], p_description: v["description"], p_payee: v["payee"] }), "Expense recorded and posted");
  const doBank = useAction((v: Record<string, unknown>) => rpc("bank_transaction", { p_type: bankTx, p_bank: v["bank"], p_amount: v["amount"], p_date: v["date"], p_description: v["description"], p_other_bank: v["other"] || null, p_contra_account: v["contra"] || null }), "Bank transaction posted");

  const sales = invoices.filter((i) => i.type === "Sales");
  const bills = invoices.filter((i) => i.type === "Purchase");
  const isOpen = (s: string) => s === "Unpaid" || s === "Partially Paid";
  const arPkr = sales.filter((i) => isOpen(i.status)).reduce((s, i) => s + (n(i.total) - n(i.paid)) * n(i.exchange_rate), 0);
  const unrealized = sales.filter((i) => isOpen(i.status) && i.currency_code !== "PKR").reduce((s, i) => s + (n(i.total) - n(i.paid)) * ((rates[i.currency_code] ?? n(i.exchange_rate)) - n(i.exchange_rate)), 0);
  const ap = bills.filter((i) => isOpen(i.status)).reduce((s, i) => s + n(i.total) - n(i.paid), 0);
  const cash = lk.banks.reduce((s, b) => s + (bal.get(b.account_id) ?? 0), 0);
  const overdue = sales.filter((i) => isOpen(i.status) && i.due_date < today()).length;
  const expenseAccounts = lk.accounts.filter((a) => a.type === "Operating Expense" || a.type === "Cost of Goods Sold");

  return (
    <div>
      <PageHeader title="Accounting" description="Double-entry bookkeeping. Every posted entry balances; posted entries are corrected only by reversal." demo
        actions={edit && (
          <>
            <Button variant="outline" onClick={() => setExpOpen(true)}><Plus className="size-4" /> Record expense</Button>
            <Button onClick={() => setJeOpen(true)}><Plus className="size-4" /> Journal entry</Button>
          </>
        )} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Kpi label="Cash and bank" value={money(cash)} tone="teal" />
        <Kpi label="Receivables" value={money(arPkr)} sub={`${overdue} overdue invoice(s)`} tone="warning" />
        <Kpi label="Unrealized FX on receivables" value={money(unrealized)} sub="At latest rates, not posted" tone={unrealized >= 0 ? "success" : "danger"} />
        <Kpi label="Payables" value={money(ap)} tone="warning" />
        <Kpi label="Journal entries" value={entries.length} />
      </div>
      <Tabs defaultValue="journal">
        <TabsList className="flex h-auto flex-wrap">
          <TabsTrigger value="journal">General ledger</TabsTrigger>
          <TabsTrigger value="ar">Receivables</TabsTrigger>
          <TabsTrigger value="ap">Payables</TabsTrigger>
          <TabsTrigger value="bank">Cash & bank</TabsTrigger>
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
          <TabsTrigger value="coa">Chart of accounts</TabsTrigger>
          <TabsTrigger value="statements">Financial statements</TabsTrigger>
        </TabsList>
        <TabsContent value="journal" className="mt-4">
          <DataTable
            rows={entries}
            rowKey={(r) => r.id}
            exportName="general-ledger"
            filters={[{ label: "Source", options: [...new Set(entries.map((e) => e.reference_type))], value: (r) => r.reference_type }]}
            onRowClick={(r) => setExpanded(expanded === r.id ? null : r.id)}
            columns={[
              { header: "", value: () => "", cell: (r) => (expanded === r.id ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />) },
              { header: "Entry", value: (r) => r.entry_number, className: "font-mono text-xs" },
              { header: "Date", value: (r) => date(r.entry_date) },
              { header: "Description", value: (r) => r.description, cell: (r) => (
                <div className="max-w-xl whitespace-normal">
                  <p>{r.description}</p>
                  {expanded === r.id && (
                    <table className="mt-2 w-full text-xs">
                      <tbody>
                        {r.lines.map((l) => (
                          <tr key={l.id} className="border-t">
                            <td className={cn("py-1", n(l.credit) > 0 && "pl-6")}>{l.account?.code} {l.account?.name}{l.memo ? <span className="text-muted-foreground"> · {l.memo}</span> : null}</td>
                            <td className="py-1 text-right tabular">{n(l.debit) ? money(l.debit) : ""}</td>
                            <td className="py-1 text-right tabular">{n(l.credit) ? money(l.credit) : ""}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              ) },
              { header: "Source", value: (r) => r.reference_type },
              { header: "Amount", align: "right", value: (r) => r.lines.reduce((s, l) => s + n(l.debit), 0), cell: (r) => money(r.lines.reduce((s, l) => s + n(l.debit), 0)) },
              { header: "Status", value: (r) => r.status, cell: (r) => <Status value={r.status} /> },
              { header: "", value: () => "", cell: (r) => edit && r.status === "Posted" && REVERSIBLE.includes(r.reference_type) ? (
                <span onClick={(e) => e.stopPropagation()}>
                  <ConfirmButton title={`Reverse ${r.entry_number}?`} description="A new entry with opposite debits and credits is posted today. The original stays in the ledger marked Reversed." onConfirm={() => reverse.mutateAsync(r.id)}>
                    <Button size="sm" variant="ghost"><Undo2 className="size-4" /> Reverse</Button>
                  </ConfirmButton>
                </span>
              ) : null },
            ]}
          />
        </TabsContent>
        <TabsContent value="ar" className="mt-4">
          <DataTable rows={sales} rowKey={(r) => r.id} exportName="customer-invoices" filters={[{ label: "Status", options: ["Unpaid", "Partially Paid", "Paid"], value: (r) => r.status }]} columns={[
            { header: "Invoice", value: (r) => r.invoice_number, className: "font-medium" },
            { header: "Customer", value: (r) => r.customer?.company_name },
            { header: "Date", value: (r) => date(r.invoice_date) },
            { header: "Due", value: (r) => date(r.due_date), cell: (r) => <span className={isOpen(r.status) && r.due_date < today() ? "font-medium text-destructive" : ""}>{date(r.due_date)}</span> },
            { header: "Total", align: "right", value: (r) => n(r.total), cell: (r) => fc(r.total, r.currency_code) },
            { header: "Received", align: "right", value: (r) => n(r.paid), cell: (r) => fc(r.paid, r.currency_code) },
            { header: "Outstanding", align: "right", value: (r) => n(r.total) - n(r.paid), cell: (r) => <b>{fc(n(r.total) - n(r.paid), r.currency_code)}</b> },
            { header: "Booked rate", align: "right", value: (r) => n(r.exchange_rate) },
            { header: "Unrealized FX", align: "right", value: (r) => (isOpen(r.status) ? (n(r.total) - n(r.paid)) * ((rates[r.currency_code] ?? n(r.exchange_rate)) - n(r.exchange_rate)) : 0), cell: (r) => (isOpen(r.status) && r.currency_code !== "PKR" ? money((n(r.total) - n(r.paid)) * ((rates[r.currency_code] ?? n(r.exchange_rate)) - n(r.exchange_rate))) : "—") },
            { header: "Status", value: (r) => r.status, cell: (r) => <Status value={isOpen(r.status) && r.due_date < today() ? "Overdue" : r.status} /> },
            { header: "", value: () => "", cell: (r) => (edit ? <PayButton inv={r} /> : null) },
          ]} />
        </TabsContent>
        <TabsContent value="ap" className="mt-4">
          <DataTable rows={bills} rowKey={(r) => r.id} exportName="supplier-bills" filters={[{ label: "Status", options: ["Unpaid", "Partially Paid", "Paid"], value: (r) => r.status }]} columns={[
            { header: "Bill", value: (r) => r.invoice_number, className: "font-medium" },
            { header: "Supplier", value: (r) => r.supplier?.name },
            { header: "Date", value: (r) => date(r.invoice_date) },
            { header: "Payment due", value: (r) => date(r.due_date), cell: (r) => <span className={isOpen(r.status) && r.due_date < today() ? "font-medium text-destructive" : ""}>{date(r.due_date)}</span> },
            { header: "Amount", align: "right", value: (r) => n(r.total), cell: (r) => money(r.total) },
            { header: "Paid", align: "right", value: (r) => n(r.paid), cell: (r) => money(r.paid) },
            { header: "Outstanding", align: "right", value: (r) => n(r.total) - n(r.paid), cell: (r) => <b>{money(n(r.total) - n(r.paid))}</b> },
            { header: "Status", value: (r) => r.status, cell: (r) => <Status value={r.status} /> },
            { header: "", value: () => "", cell: (r) => (edit ? <PayButton inv={r} /> : null) },
          ]} />
        </TabsContent>
        <TabsContent value="bank" className="mt-4 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {lk.banks.map((b) => (
              <div key={b.id} className="rounded-lg border bg-card p-4 shadow-card">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{b.account_type} · {b.currency_code}</p>
                <p className="mt-1 font-medium">{b.name}</p>
                <p className="mt-2 text-xl font-semibold tabular">{money(bal.get(b.account_id))}</p>
                <p className="text-xs text-muted-foreground">Ledger balance in PKR</p>
              </div>
            ))}
          </div>
          {edit && (
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => setBankTx("Deposit")}><ArrowDownToLine className="size-4" /> Deposit</Button>
              <Button variant="outline" onClick={() => setBankTx("Withdrawal")}><ArrowUpFromLine className="size-4" /> Withdrawal</Button>
              <Button variant="outline" onClick={() => setBankTx("Transfer")}><ArrowRightLeft className="size-4" /> Transfer</Button>
            </div>
          )}
          <Panel title="Bank and cash account setup">
            <p className="mb-3 text-xs text-muted-foreground">Create a separate Asset account in Chart of accounts first, then link it here. Each bank/cash account uses its own ledger account.</p>
            <CrudTable<Bank> tableName="bank_accounts" order="name" ascending title="Bank account" canEdit={edit} canDelete={false}
              fields={[
                { name: "name", label: "Account name", required: true },
                { name: "bank_name", label: "Bank name" },
                { name: "account_number", label: "Account number" },
                { name: "account_type", label: "Type", type: "select", required: true, options: strOpts(["Bank", "Cash"]) },
                { name: "currency_code", label: "Currency", type: "select", required: true, options: opt(lk.currencies, (c) => c.code, (c) => c.code) },
                { name: "account_id", label: "Linked ledger account", type: "select", required: true, options: opt(lk.accounts.filter((a) => a.type === "Asset"), (a) => a.id, (a) => `${a.code} ${a.name}`) },
                { name: "active", label: "Active", type: "switch" },
              ]}
              defaults={{ name: "", bank_name: "", account_number: "", account_type: "Bank", currency_code: "PKR", account_id: "", active: true }}
              columns={[{ header: "Name", value: (r) => r.name }, { header: "Bank", value: (r) => r.bank_name }, { header: "Account number", value: (r) => r.account_number }, { header: "Currency", value: (r) => r.currency_code }, { header: "Type", value: (r) => r.account_type }]} />
          </Panel>
          <Reconciliation bankId={recon} setBankId={setRecon} banks={lk.banks} edit={edit} />
        </TabsContent>
        <TabsContent value="expenses" className="mt-4">
          <DataTable rows={expenses} rowKey={(r) => r.id} exportName="expenses" filters={[{ label: "Category", options: expenseAccounts.map((a) => a.name), value: (r) => r.account?.name }]} columns={[
            { header: "Expense", value: (r) => r.expense_number, className: "font-mono text-xs" },
            { header: "Date", value: (r) => date(r.expense_date) },
            { header: "Category", value: (r) => r.account?.name },
            { header: "Description", value: (r) => r.description },
            { header: "Payee", value: (r) => r.payee },
            { header: "Paid from", value: (r) => r.bank?.name },
            { header: "Amount", align: "right", value: (r) => n(r.amount), cell: (r) => money(r.amount) },
          ]} />
        </TabsContent>
        <TabsContent value="coa" className="mt-4">
          <CrudTable<Acc>
            tableName="chart_of_accounts"
            order="code"
            ascending
            title="Account"
            exportName="chart-of-accounts"
            canEdit={edit}
            canDelete={false}
            filters={[{ label: "Type", options: ["Asset", "Liability", "Equity", "Revenue", "Cost of Goods Sold", "Operating Expense"], value: (r) => r.type }]}
            fields={[
              { name: "code", label: "Code", required: true },
              { name: "name", label: "Account name", required: true },
              { name: "type", label: "Type", type: "select", required: true, options: strOpts(["Asset", "Liability", "Equity", "Revenue", "Cost of Goods Sold", "Operating Expense"]) },
              { name: "active", label: "Active", type: "switch" },
              { name: "description", label: "Description", type: "textarea" },
            ]}
            defaults={{ code: "", name: "", type: "Operating Expense", active: true, description: "" }}
            columns={[
              { header: "Code", value: (r) => r.code, className: "font-mono text-xs" },
              { header: "Account", value: (r) => r.name },
              { header: "Type", value: (r) => r.type },
              { header: "Balance", align: "right", value: (r) => bal.get(r.id) ?? 0, cell: (r) => { const b = bal.get(r.id) ?? 0; const normal = ["Asset", "Cost of Goods Sold", "Operating Expense"].includes(r.type) ? b : -b; return money(normal); } },
              { header: "System", value: (r) => (r.is_system ? "Used by workflows" : "") },
            ]}
          />
        </TabsContent>
        <TabsContent value="statements" className="mt-4"><FinancialStatements /></TabsContent>
      </Tabs>
      {jeOpen && <JournalDialog accounts={lk.accounts} onClose={() => setJeOpen(false)} />}
      <FormDialog open={expOpen} onOpenChange={setExpOpen} title="Record expense"
        fields={[
          { name: "account", label: "Expense category", type: "select", required: true, options: opt(expenseAccounts, (a) => a.id, (a) => `${a.code} ${a.name}`) },
          { name: "amount", label: "Amount (PKR)", type: "number", required: true },
          { name: "date", label: "Date", type: "date", required: true },
          { name: "bank", label: "Paid from", type: "select", required: true, options: opt(lk.banks, (b) => b.id, (b) => b.name) },
          { name: "payee", label: "Payee" },
          { name: "description", label: "Description", type: "textarea" },
        ]}
        initial={{ account: "", amount: "", date: today(), bank: lk.banks.find((b) => b.account_type === "Bank")?.id ?? "", payee: "", description: "" }}
        onSubmit={(v) => addExp.mutateAsync(v)} submitLabel="Record and post" />
      <FormDialog open={!!bankTx} onOpenChange={(o) => !o && setBankTx(null)} title={`Bank ${bankTx?.toLowerCase() ?? ""}`}
        fields={[
          { name: "bank", label: bankTx === "Deposit" ? "Into account" : "From account", type: "select", required: true, options: opt(lk.banks, (b) => b.id, (b) => b.name) },
          ...(bankTx === "Transfer"
            ? [{ name: "other", label: "To account", type: "select" as const, required: true, options: opt(lk.banks, (b) => b.id, (b) => b.name) }]
            : [{ name: "contra", label: bankTx === "Deposit" ? "Source (credit account)" : "Purpose (debit account)", type: "select" as const, required: true, options: opt(lk.accounts.filter((a) => !lk.banks.some((b) => b.account_id === a.id)), (a) => a.id, (a) => `${a.code} ${a.name}`) }]),
          { name: "amount", label: "Amount (PKR)", type: "number", required: true },
          { name: "date", label: "Date", type: "date", required: true },
          { name: "description", label: "Description" },
        ]}
        initial={{ bank: "", other: "", contra: "", amount: "", date: today(), description: "" }}
        onSubmit={(v) => doBank.mutateAsync(v)} submitLabel="Post" />
    </div>
  );
}

function Reconciliation({ bankId, setBankId, banks, edit }: { bankId: string; setBankId: (s: string) => void; banks: { id: string; name: string; account_id: string }[]; edit: boolean }) {
  const bank = banks.find((b) => b.id === bankId);
  const lines = useData(["recon", bank?.account_id ?? ""], () =>
    bank ? unwrap(supabase.from("journal_entry_lines").select("id, debit, credit, reconciled, entry:journal_entries!inner(entry_number, entry_date, description)").eq("account_id", bank.account_id).order("id")) : Promise.resolve([]),
  );
  const toggle = useAction(({ id, v }: { id: string; v: boolean }) => rpc("set_reconciled", { p_line: id, p_value: v }), "Reconciliation updated");
  const sorted = [...lines].sort((a, b) => (b.entry?.entry_date ?? "").localeCompare(a.entry?.entry_date ?? ""));
  const book = lines.reduce((s, l) => s + n(l.debit) - n(l.credit), 0);
  const cleared = lines.filter((l) => l.reconciled).reduce((s, l) => s + n(l.debit) - n(l.credit), 0);
  return (
    <Panel title="Bank reconciliation" actions={
      <Select value={bankId} onValueChange={setBankId}>
        <SelectTrigger className="h-8 w-56" aria-label="Account to reconcile"><SelectValue /></SelectTrigger>
        <SelectContent>{banks.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent>
      </Select>
    }>
      <div className="mb-3 flex flex-wrap gap-6 text-sm tabular">
        <span>Book balance <b>{money(book)}</b></span>
        <span>Cleared (matched to statement) <b>{money(cleared)}</b></span>
        <span>Uncleared <b>{money(book - cleared)}</b></span>
      </div>
      <DataTable rows={sorted} rowKey={(r) => r.id} exportName="bank-reconciliation" filters={[{ label: "Cleared", options: ["Cleared", "Uncleared"], value: (r) => (r.reconciled ? "Cleared" : "Uncleared") }]} columns={[
        { header: "Cleared", value: (r) => (r.reconciled ? "Yes" : "No"), cell: (r) => <Checkbox aria-label="Cleared" disabled={!edit} checked={r.reconciled} onCheckedChange={(c) => toggle.mutate({ id: r.id, v: c === true })} /> },
        { header: "Date", value: (r) => date(r.entry?.entry_date) },
        { header: "Entry", value: (r) => r.entry?.entry_number, className: "font-mono text-xs" },
        { header: "Description", value: (r) => r.entry?.description, className: "max-w-md truncate" },
        { header: "Deposit", align: "right", value: (r) => n(r.debit), cell: (r) => (n(r.debit) ? money(r.debit) : "") },
        { header: "Withdrawal", align: "right", value: (r) => n(r.credit), cell: (r) => (n(r.credit) ? money(r.credit) : "") },
      ]} />
    </Panel>
  );
}

function JournalDialog({ accounts, onClose }: { accounts: { id: string; code: string; name: string }[]; onClose: () => void }) {
  const [d, setD] = useState(today());
  const [desc, setDesc] = useState("");
  const [lines, setLines] = useState([{ account_id: "", debit: "", credit: "", memo: "" }, { account_id: "", debit: "", credit: "", memo: "" }]);
  const dr = lines.reduce((s, l) => s + Number(l.debit || 0), 0);
  const cr = lines.reduce((s, l) => s + Number(l.credit || 0), 0);
  const balanced = dr > 0 && Math.abs(dr - cr) < 0.005;
  const post = useAction(() => rpc("create_journal_entry", { p_date: d, p_description: desc, p_lines: lines.filter((l) => l.account_id).map((l) => ({ account_id: l.account_id, debit: Number(l.debit || 0), credit: Number(l.credit || 0), memo: l.memo })) }), "Journal entry posted");
  const upd = (i: number, k: string, v: string) => setLines(lines.map((l, j) => (j === i ? { ...l, [k]: v } : l)));
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader><DialogTitle>Manual journal entry</DialogTitle></DialogHeader>
        <div className="grid gap-3 sm:grid-cols-[10rem_1fr]">
          <div className="space-y-1.5"><Label htmlFor="je-d">Date</Label><Input id="je-d" type="date" value={d} onChange={(e) => setD(e.target.value)} /></div>
          <div className="space-y-1.5"><Label htmlFor="je-desc">Description</Label><Input id="je-desc" value={desc} onChange={(e) => setDesc(e.target.value)} /></div>
        </div>
        <div className="space-y-2">
          {lines.map((l, i) => (
            <Fragment key={i}>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-[2fr_1fr_1fr_1.2fr_auto]">
                <Select value={l.account_id} onValueChange={(v) => upd(i, "account_id", v)}>
                  <SelectTrigger className="col-span-2 sm:col-span-1" aria-label={`Line ${i + 1} account`}><SelectValue placeholder="Account" /></SelectTrigger>
                  <SelectContent>{accounts.map((a) => <SelectItem key={a.id} value={a.id}>{a.code} {a.name}</SelectItem>)}</SelectContent>
                </Select>
                <Input type="number" min={0} placeholder="Debit" aria-label={`Line ${i + 1} debit`} value={l.debit} onChange={(e) => upd(i, "debit", e.target.value)} />
                <Input type="number" min={0} placeholder="Credit" aria-label={`Line ${i + 1} credit`} value={l.credit} onChange={(e) => upd(i, "credit", e.target.value)} />
                <Input placeholder="Memo" aria-label={`Line ${i + 1} memo`} value={l.memo} onChange={(e) => upd(i, "memo", e.target.value)} />
                <Button variant="ghost" size="icon" aria-label="Remove line" disabled={lines.length <= 2} onClick={() => setLines(lines.filter((_, j) => j !== i))}><Trash2 className="size-4" /></Button>
              </div>
            </Fragment>
          ))}
          <Button variant="outline" size="sm" onClick={() => setLines([...lines, { account_id: "", debit: "", credit: "", memo: "" }])}><Plus className="size-4" /> Add line</Button>
        </div>
        <div className={cn("rounded-md p-3 text-sm tabular", balanced ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive")}>
          Debits {money(dr)} · Credits {money(cr)} · {balanced ? "Balanced" : `Difference ${money(dr - cr)}`}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button disabled={!balanced || !desc || post.isPending} onClick={() => post.mutate(undefined, { onSuccess: onClose })}>Post entry</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
