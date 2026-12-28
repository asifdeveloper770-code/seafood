import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { rpc, supabase, unwrap } from "@/lib/db";
import { date, fc, money, n, today } from "@/lib/format";
import { exportCsv, exportPdf, exportXlsx } from "@/lib/export";
import { useData } from "./data";
import { DataTable } from "./data-table";
import { Panel } from "./ui";
import { cn } from "@/lib/utils";

type Bal = { account_id: string; code: string; name: string; type: string; opening: number; debit: number; credit: number };
type Line = { label: string; amount: number | null; strong?: boolean; indent?: boolean };

const fyStart = () => {
  const d = new Date();
  return `${d.getMonth() >= 6 ? d.getFullYear() : d.getFullYear() - 1}-07-01`;
};

function Statement({ title, lines, period }: { title: string; lines: Line[]; period: string }) {
  const cols = [{ header: "Line", value: (l: Line) => l.label }, { header: "Amount (PKR)", value: (l: Line) => (l.amount == null ? "" : Math.round(l.amount)) }];
  return (
    <Panel title={`${title} · ${period}`} actions={
      <div className="flex gap-1">
        <Button size="sm" variant="outline" onClick={() => void exportPdf(title, cols, lines, period)}><Download className="size-4" /> PDF</Button>
        <Button size="sm" variant="outline" onClick={() => void exportXlsx(title, cols, lines)}>Excel</Button>
        <Button size="sm" variant="outline" onClick={() => exportCsv(title, cols, lines)}>CSV</Button>
      </div>
    }>
      <div className="mx-auto max-w-2xl text-sm">
        {lines.map((l, i) => (
          <div key={i} className={cn("flex justify-between border-b py-1.5 tabular last:border-0", l.strong && "font-semibold", l.indent && "pl-5 text-muted-foreground", l.amount == null && "pt-4 text-xs uppercase tracking-wide text-muted-foreground")}>
            <span>{l.label}</span>
            <span>{l.amount == null ? "" : money(l.amount)}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function FinancialStatements() {
  const [from, setFrom] = useState(fyStart());
  const [to, setTo] = useState(today());
  const bals = useData<Bal[]>(["balances", from, to], () => rpc<Bal[]>("account_balances", { p_from: from, p_to: to }));
  const cash = useData<{ category: string; inflow: number; outflow: number }[]>(["cashflow", from, to], () => rpc("cash_flow", { p_from: from, p_to: to }));
  const open = useData(["open-invoices"], () => unwrap(supabase.from("invoices").select("id, invoice_number, type, due_date, invoice_date, total, paid, currency_code, exchange_rate, customer:customers(company_name), supplier:suppliers(name)").in("status", ["Unpaid", "Partially Paid"])));
  const rates = useData(["latest-rates"], async () => {
    const r = await unwrap(supabase.from("exchange_rates").select("currency_code, rate, rate_date").order("rate_date", { ascending: false }));
    const m: Record<string, number> = {};
    for (const x of r) if (!(x.currency_code in m)) m[x.currency_code] = n(x.rate);
    return m;
  });
  const period = `${date(from)} – ${date(to)}`;
  const act = (b: Bal) => n(b.debit) - n(b.credit);
  const closing = (b: Bal) => n(b.opening) + act(b);
  const by = (t: string) => bals.filter((b) => b.type === t);
  const sum = (xs: Bal[], f: (b: Bal) => number) => xs.reduce((s, b) => s + f(b), 0);

  const rev = by("Revenue"), cogs = by("Cost of Goods Sold"), opex = by("Operating Expense");
  const tRev = -sum(rev, act), tCogs = sum(cogs, act), tOpex = sum(opex, act);
  const pl: Line[] = [
    { label: "Revenue", amount: null }, ...rev.filter((b) => act(b)).map((b) => ({ label: `${b.code} ${b.name}`, amount: -act(b), indent: true })), { label: "Total revenue", amount: tRev, strong: true },
    { label: "Cost of goods sold", amount: null }, ...cogs.filter((b) => act(b)).map((b) => ({ label: `${b.code} ${b.name}`, amount: act(b), indent: true })), { label: "Gross profit", amount: tRev - tCogs, strong: true },
    { label: "Operating expenses", amount: null }, ...opex.filter((b) => act(b)).map((b) => ({ label: `${b.code} ${b.name}`, amount: act(b), indent: true })), { label: "Total operating expenses", amount: tOpex, strong: true },
    { label: "Net profit", amount: tRev - tCogs - tOpex, strong: true },
  ];

  const assets = by("Asset"), liab = by("Liability"), eq = by("Equity");
  const retained = -sum([...rev, ...cogs, ...opex], closing);
  const unrealized = open.filter((i) => i.type === "Sales" && i.currency_code !== "PKR").reduce((s, i) => s + (n(i.total) - n(i.paid)) * ((rates[i.currency_code] ?? n(i.exchange_rate)) - n(i.exchange_rate)), 0);
  const tA = sum(assets, closing), tL = -sum(liab, closing), tE = -sum(eq, closing) + retained;
  const bs: Line[] = [
    { label: "Assets", amount: null }, ...assets.filter((b) => closing(b)).map((b) => ({ label: `${b.code} ${b.name}`, amount: closing(b), indent: true })), { label: "Total assets", amount: tA, strong: true },
    { label: "Liabilities", amount: null }, ...liab.filter((b) => closing(b)).map((b) => ({ label: `${b.code} ${b.name}`, amount: -closing(b), indent: true })), { label: "Total liabilities", amount: tL, strong: true },
    { label: "Equity", amount: null }, ...eq.filter((b) => closing(b)).map((b) => ({ label: `${b.code} ${b.name}`, amount: -closing(b), indent: true })), { label: "Current and retained profit", amount: retained, indent: true }, { label: "Total equity", amount: tE, strong: true },
    { label: "Total liabilities and equity", amount: tL + tE, strong: true },
    { label: "Memo (not posted)", amount: null },
    { label: "Unrealized exchange gain/(loss) on open foreign-currency receivables at latest rates", amount: unrealized, indent: true },
  ];

  const tb = bals.filter((b) => closing(b) !== 0);
  const tbD = sum(tb, (b) => Math.max(closing(b), 0)), tbC = sum(tb, (b) => Math.max(-closing(b), 0));
  const tIn = cash.reduce((s, c) => s + n(c.inflow), 0), tOut = cash.reduce((s, c) => s + n(c.outflow), 0);
  const cashOpen = sum(bals.filter((b) => ["1000", "1010", "1020", "1030"].includes(b.code)), (b) => n(b.opening));
  const cf: Line[] = [
    { label: "Opening cash and bank", amount: cashOpen, strong: true },
    { label: "Inflows", amount: null }, ...cash.filter((c) => n(c.inflow)).map((c) => ({ label: c.category, amount: n(c.inflow), indent: true })), { label: "Total inflows", amount: tIn, strong: true },
    { label: "Outflows", amount: null }, ...cash.filter((c) => n(c.outflow)).map((c) => ({ label: c.category, amount: -n(c.outflow), indent: true })), { label: "Total outflows", amount: -tOut, strong: true },
    { label: "Net cash movement", amount: tIn - tOut, strong: true },
    { label: "Closing cash and bank", amount: cashOpen + tIn - tOut, strong: true },
  ];

  const aging = (type: "Sales" | "Purchase") => open.filter((i) => i.type === type).map((i) => {
    const days = Math.floor((Date.now() - new Date(`${i.due_date}T00:00:00`).getTime()) / 864e5);
    const out = (n(i.total) - n(i.paid)) * n(i.exchange_rate);
    return { id: i.id, party: type === "Sales" ? i.customer?.company_name ?? "" : i.supplier?.name ?? "", invoice: i.invoice_number, due: i.due_date, fcOut: fc(n(i.total) - n(i.paid), i.currency_code), current: days <= 0 ? out : 0, d30: days > 0 && days <= 30 ? out : 0, d60: days > 30 && days <= 60 ? out : 0, d90: days > 60 && days <= 90 ? out : 0, d90p: days > 90 ? out : 0, total: out };
  });
  type Ag = ReturnType<typeof aging>[number];
  const agingCols = [
    { header: "Party", value: (r: Ag) => r.party }, { header: "Invoice", value: (r: Ag) => r.invoice }, { header: "Due", value: (r: Ag) => date(r.due) }, { header: "Outstanding", value: (r: Ag) => r.fcOut },
    { header: "Current", align: "right" as const, value: (r: Ag) => Math.round(r.current), cell: (r: Ag) => money(r.current) },
    { header: "1–30", align: "right" as const, value: (r: Ag) => Math.round(r.d30), cell: (r: Ag) => money(r.d30) },
    { header: "31–60", align: "right" as const, value: (r: Ag) => Math.round(r.d60), cell: (r: Ag) => money(r.d60) },
    { header: "61–90", align: "right" as const, value: (r: Ag) => Math.round(r.d90), cell: (r: Ag) => money(r.d90) },
    { header: "90+", align: "right" as const, value: (r: Ag) => Math.round(r.d90p), cell: (r: Ag) => money(r.d90p) },
    { header: "Total (PKR)", align: "right" as const, value: (r: Ag) => Math.round(r.total), cell: (r: Ag) => <b>{money(r.total)}</b> },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-1"><Label htmlFor="fs-from">From</Label><Input id="fs-from" type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="w-40" /></div>
        <div className="space-y-1"><Label htmlFor="fs-to">To</Label><Input id="fs-to" type="date" value={to} onChange={(e) => setTo(e.target.value)} className="w-40" /></div>
        <p className="pb-2 text-xs text-muted-foreground">All statements are built from posted journal entries.</p>
      </div>
      <Tabs defaultValue="pl">
        <TabsList className="flex h-auto flex-wrap">
          <TabsTrigger value="pl">Profit & loss</TabsTrigger>
          <TabsTrigger value="bs">Balance sheet</TabsTrigger>
          <TabsTrigger value="cf">Cash flow</TabsTrigger>
          <TabsTrigger value="tb">Trial balance</TabsTrigger>
          <TabsTrigger value="ar">AR aging</TabsTrigger>
          <TabsTrigger value="ap">AP aging</TabsTrigger>
        </TabsList>
        <TabsContent value="pl" className="mt-4"><Statement title="Profit and loss statement" lines={pl} period={period} /></TabsContent>
        <TabsContent value="bs" className="mt-4"><Statement title="Balance sheet" lines={bs} period={`as at ${date(to)}`} /></TabsContent>
        <TabsContent value="cf" className="mt-4"><Statement title="Cash flow statement" lines={cf} period={period} /></TabsContent>
        <TabsContent value="tb" className="mt-4">
          <DataTable rows={tb} rowKey={(r) => r.account_id} exportName="trial-balance" columns={[
            { header: "Code", value: (r) => r.code }, { header: "Account", value: (r) => r.name }, { header: "Type", value: (r) => r.type },
            { header: "Debit", align: "right", value: (r) => Math.max(closing(r), 0), cell: (r) => (closing(r) > 0 ? money(closing(r)) : "") },
            { header: "Credit", align: "right", value: (r) => Math.max(-closing(r), 0), cell: (r) => (closing(r) < 0 ? money(-closing(r)) : "") },
          ]} />
          <div className={cn("mt-2 flex justify-end gap-8 text-sm font-semibold tabular", Math.round(tbD) !== Math.round(tbC) && "text-destructive")}>
            <span>Total debits {money(tbD)}</span><span>Total credits {money(tbC)}</span>
          </div>
        </TabsContent>
        <TabsContent value="ar" className="mt-4"><DataTable rows={aging("Sales")} rowKey={(r) => r.id} exportName="accounts-receivable-aging" columns={agingCols} /></TabsContent>
        <TabsContent value="ap" className="mt-4"><DataTable rows={aging("Purchase")} rowKey={(r) => r.id} exportName="accounts-payable-aging" columns={agingCols} /></TabsContent>
      </Tabs>
    </div>
  );
}
