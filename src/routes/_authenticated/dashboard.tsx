import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import {
  AlertTriangle, Banknote, Boxes, CircleDollarSign, Factory, Package, PackageCheck, Scale, Ship, TrendingUp, Truck, Users, Wallet, Clock, Trash2, Landmark, Receipt,
} from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Area, AreaChart } from "recharts";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { rpc } from "@/lib/db";
import { compactMoney, kg, money, num, pct, n } from "@/lib/format";
import { useData } from "@/components/erp/data";
import { Kpi, PageHeader, Panel } from "@/components/erp/ui";
import { Guard } from "@/components/erp/guard";
import { pageHead } from "@/lib/head";

const search = z.object({
  range: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
});

export const Route = createFileRoute("/_authenticated/dashboard")({
  validateSearch: search,
  head: () => pageHead("Dashboard", "Executive KPIs for sales, stock, exports and people."),
  component: () => (
    <Guard module="dashboard">
      <Dashboard />
    </Guard>
  ),
});

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function rangeDates(range: string, from?: string, to?: string): [string, string] {
  const now = new Date();
  const t = iso(now);
  switch (range) {
    case "today": return [t, t];
    case "week": { const d = new Date(now); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return [iso(d), t]; }
    case "month": return [iso(new Date(now.getFullYear(), now.getMonth(), 1)), t];
    case "quarter": return [iso(new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1)), t];
    case "custom": return [from || iso(new Date(now.getFullYear(), 0, 1)), to || t];
    default: return [iso(new Date(now.getFullYear(), 0, 1)), t];
  }
}

type Metrics = {
  finance: Record<"revenue" | "export_revenue" | "procurement" | "opex" | "cogs" | "gross_profit" | "net_profit" | "receivables" | "payables" | "cash", number>;
  inventory: { total_kg: number; crab_kg: number; stock_value: number; processing_kg: number; allocated_kg: number; in_transit_kg: number; wastage_kg: number; low_stock: { name: string; on_hand: number; min: number }[] };
  exports: { total: number; in_progress: number; delivered: number; pending: number; exported_kg: number; order_value: number; avg_profit: number; avg_margin: number };
  hr: { total: number; active: number; monthly_salary: number; pending_salary: number; attendance: Record<string, number> };
  monthly: { month: string; revenue: number; cogs: number; opex: number; profit: number; procurement: number; export_kg: number }[];
  commodity_sales: { name: string; revenue: number; kg: number }[];
  country_exports: { name: string; revenue: number; kg: number }[];
};

const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)", "var(--muted-foreground)"];
const axis = { fontSize: 11, fill: "var(--muted-foreground)" };
const tip = { contentStyle: { borderRadius: 8, border: "1px solid var(--border)", fontSize: 12 } };
const short = (v: number) => (Math.abs(v) >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : Math.abs(v) >= 1e3 ? `${(v / 1e3).toFixed(0)}k` : String(v));

function Dashboard() {
  const s = Route.useSearch();
  const navigate = Route.useNavigate();
  const range = s.range ?? "year";
  const [from, to] = rangeDates(range, s.from, s.to);
  const m = useData<Metrics>(["dashboard", from, to], () => rpc<Metrics>("dashboard_metrics", { p_from: from, p_to: to }));
  const f = m.finance;
  const att = m.hr.attendance;
  const attTotal = Object.values(att).reduce((a, b) => a + n(b), 0);
  const presentRate = attTotal ? ((n(att["Present"]) + n(att["Late"]) + n(att["Half-day"]) * 0.5) / attTotal) * 100 : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Executive dashboard"
        description={`Figures calculated from posted records · ${from} to ${to}`}
        demo
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <ToggleGroup type="single" variant="outline" size="sm" value={range} onValueChange={(v) => v && void navigate({ search: (p) => ({ ...p, range: v }) })} aria-label="Date range">
              {[["today", "Today"], ["week", "Week"], ["month", "Month"], ["quarter", "Quarter"], ["year", "Year"], ["custom", "Custom"]].map(([v, l]) => (
                <ToggleGroupItem key={v} value={v as string} className="px-3 text-xs">{l}</ToggleGroupItem>
              ))}
            </ToggleGroup>
            {range === "custom" && (
              <div className="flex items-center gap-1">
                <Input type="date" aria-label="From date" className="h-8 w-36" value={from} onChange={(e) => void navigate({ search: (p) => ({ ...p, from: e.target.value }) })} />
                <Input type="date" aria-label="To date" className="h-8 w-36" value={to} onChange={(e) => void navigate({ search: (p) => ({ ...p, to: e.target.value }) })} />
              </div>
            )}
          </div>
        }
      />

      <Section title="Financial">
        <Kpi label="Total sales revenue" value={compactMoney(f.revenue)} icon={CircleDollarSign} tone="teal" sub={money(f.revenue)} />
        <Kpi label="Export revenue" value={compactMoney(f.export_revenue)} icon={Ship} tone="teal" sub="Invoiced, at invoice-date rates" />
        <Kpi label="Procurement costs" value={compactMoney(f.procurement)} icon={Package} sub="Goods received incl. transport" />
        <Kpi label="Operating expenses" value={compactMoney(f.opex)} icon={Receipt} sub="Salaries, rent, freight, utilities…" />
        <Kpi label="Gross profit" value={compactMoney(f.gross_profit)} icon={TrendingUp} tone="success" sub={`Revenue less cost of goods sold`} />
        <Kpi label="Net profit" value={compactMoney(f.net_profit)} icon={TrendingUp} tone={f.net_profit >= 0 ? "success" : "danger"} sub={f.revenue ? `${pct((f.net_profit / f.revenue) * 100)} net margin` : undefined} />
        <Kpi label="Customer receivables" value={compactMoney(f.receivables)} icon={Banknote} tone="warning" sub="Outstanding export invoices" />
        <Kpi label="Supplier payables" value={compactMoney(f.payables)} icon={Wallet} tone="warning" sub="Unpaid supplier bills" />
        <Kpi label="Cash and bank" value={compactMoney(f.cash)} icon={Landmark} sub="All cash and bank accounts" />
      </Section>

      <div className="grid gap-4 xl:grid-cols-3">
        <Panel title="Monthly revenue and profitability (last 12 months)" className="xl:col-span-2">
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={m.monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={axis} />
                <YAxis tick={axis} tickFormatter={short} width={48} />
                <Tooltip {...tip} formatter={(v: number) => money(v)} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="revenue" name="Revenue" stroke="var(--chart-1)" fill="var(--chart-1)" fillOpacity={0.15} />
                <Area type="monotone" dataKey="profit" name="Net profit" stroke="var(--chart-2)" fill="var(--chart-2)" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title="Export revenue by country">
          <div className="h-72">
            {m.country_exports.length ? (
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={m.country_exports} dataKey="revenue" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>
                    {m.country_exports.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip {...tip} formatter={(v: number) => money(v)} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            ) : <EmptyChart />}
          </div>
        </Panel>
      </div>

      <Section title="Inventory">
        <Kpi label="Seafood stock on hand" value={kg(m.inventory.total_kg)} icon={Boxes} tone="teal" sub={`Valued at ${compactMoney(m.inventory.stock_value)}`} />
        <Kpi label="Crab inventory" value={kg(m.inventory.crab_kg)} icon={Scale} />
        <Kpi label="Being processed" value={kg(m.inventory.processing_kg)} icon={Factory} />
        <Kpi label="Allocated to export orders" value={kg(m.inventory.allocated_kg)} icon={PackageCheck} />
        <Kpi label="In transit" value={kg(m.inventory.in_transit_kg)} icon={Truck} />
        <Kpi label="Wastage and damage" value={kg(m.inventory.wastage_kg)} icon={Trash2} tone="danger" sub="Stock write-offs and processing loss in period" />
      </Section>
      {m.inventory.low_stock.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-warning/50 bg-warning/10 p-3 text-sm">
          <AlertTriangle className="size-4 text-warning-foreground" />
          <span className="font-medium">Low stock:</span>
          {m.inventory.low_stock.map((l) => <span key={l.name} className="rounded bg-card px-2 py-0.5 text-xs">{l.name} — {kg(l.on_hand)} (min {kg(l.min)})</span>)}
          <Link to="/inventory" className="ml-auto text-xs font-medium text-teal hover:underline">View inventory</Link>
        </div>
      )}

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Procurement versus sales">
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={m.monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={axis} />
                <YAxis tick={axis} tickFormatter={short} width={48} />
                <Tooltip {...tip} formatter={(v: number) => money(v)} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="procurement" name="Procurement" fill="var(--chart-2)" radius={[3, 3, 0, 0]} />
                <Bar dataKey="revenue" name="Sales" fill="var(--chart-1)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title="Monthly exports (KG dispatched)">
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={m.monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={axis} />
                <YAxis tick={axis} tickFormatter={short} width={48} />
                <Tooltip {...tip} formatter={(v: number) => kg(v)} />
                <Line type="monotone" dataKey="export_kg" name="Exported" stroke="var(--chart-1)" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <Section title="Exports">
        <Kpi label="Total shipments" value={num(m.exports.total)} icon={Ship} tone="teal" sub={`Order value ${compactMoney(m.exports.order_value)}`} />
        <Kpi label="In progress" value={num(m.exports.in_progress)} icon={Clock} />
        <Kpi label="Delivered" value={num(m.exports.delivered)} icon={PackageCheck} tone="success" />
        <Kpi label="Pending dispatch" value={num(m.exports.pending)} icon={AlertTriangle} tone="warning" />
        <Kpi label="Exported quantity" value={kg(m.exports.exported_kg)} icon={Scale} />
        <Kpi label="Avg. shipment profit" value={compactMoney(m.exports.avg_profit)} icon={TrendingUp} tone="success" sub={`${pct(m.exports.avg_margin)} average margin`} />
      </Section>

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Commodity-wise sales">
          <div className="h-64">
            {m.commodity_sales.length ? (
              <ResponsiveContainer>
                <BarChart data={m.commodity_sales} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis type="number" tick={axis} tickFormatter={short} />
                  <YAxis type="category" dataKey="name" tick={axis} width={140} />
                  <Tooltip {...tip} formatter={(v: number) => money(v)} />
                  <Bar dataKey="revenue" name="Revenue" fill="var(--chart-1)" radius={[0, 3, 3, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : <EmptyChart />}
          </div>
        </Panel>
        <Panel title="Monthly profitability">
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={m.monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={axis} />
                <YAxis tick={axis} tickFormatter={short} width={48} />
                <Tooltip {...tip} formatter={(v: number) => money(v)} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="cogs" name="Cost of goods" stackId="c" fill="var(--chart-2)" />
                <Bar dataKey="opex" name="Operating expenses" stackId="c" fill="var(--chart-4)" />
                <Bar dataKey="profit" name="Net profit" fill="var(--chart-3)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <Section title="People">
        <Kpi label="Total employees" value={num(m.hr.total)} icon={Users} />
        <Kpi label="Active employees" value={num(m.hr.active)} icon={Users} tone="success" />
        <Kpi label="Monthly salary cost" value={compactMoney(m.hr.monthly_salary)} icon={Wallet} sub="Basic + allowances" />
        <Kpi label="Attendance rate" value={pct(presentRate)} icon={Clock} sub={`${num(att["Absent"])} absences in period`} />
        <Kpi label="Pending salary payments" value={compactMoney(m.hr.pending_salary)} icon={Banknote} tone="warning" />
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">{children}</div>
    </section>
  );
}
function EmptyChart() {
  return <div className="grid h-full place-items-center text-sm text-muted-foreground">No data in this period</div>;
}
