import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-DSzeReva.mjs";
import { i as unwrap, r as rpc } from "./db-Dmn-gQeR.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-D-6iHynp.mjs";
import { i as Download } from "../_libs/lucide-react11.mjs";
import { t as Input } from "./input-8rrR9Z54.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { l as exportPdf, s as exportCsv, t as DataTable, u as exportXlsx } from "./data-table-DAANfGjB.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-B2zMFGs3.mjs";
import { a as fc, f as today, l as n, r as date, s as money } from "./format-Cx2qdv2-.mjs";
import { d as useData, o as Panel } from "./ui-BVgrBanT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/financial-statements-CiFzBlyo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var fyStart = () => {
	const d = /* @__PURE__ */ new Date();
	return `${d.getMonth() >= 6 ? d.getFullYear() : d.getFullYear() - 1}-07-01`;
};
function Statement({ title, lines, period }) {
	const cols = [{
		header: "Line",
		value: (l) => l.label
	}, {
		header: "Amount (PKR)",
		value: (l) => l.amount == null ? "" : Math.round(l.amount)
	}];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: `${title} · ${period}`,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					variant: "outline",
					onClick: () => void exportPdf(title, cols, lines, period),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), " PDF"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "outline",
					onClick: () => void exportXlsx(title, cols, lines),
					children: "Excel"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "outline",
					onClick: () => exportCsv(title, cols, lines),
					children: "CSV"
				})
			]
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-2xl text-sm",
			children: lines.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("flex justify-between border-b py-1.5 tabular last:border-0", l.strong && "font-semibold", l.indent && "pl-5 text-muted-foreground", l.amount == null && "pt-4 text-xs uppercase tracking-wide text-muted-foreground"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: l.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: l.amount == null ? "" : money(l.amount) })]
			}, i))
		})
	});
}
function FinancialStatements() {
	const [from, setFrom] = (0, import_react.useState)(fyStart());
	const [to, setTo] = (0, import_react.useState)(today());
	const bals = useData([
		"balances",
		from,
		to
	], () => rpc("account_balances", {
		p_from: from,
		p_to: to
	}));
	const cash = useData([
		"cashflow",
		from,
		to
	], () => rpc("cash_flow", {
		p_from: from,
		p_to: to
	}));
	const open = useData(["open-invoices"], () => unwrap(supabase.from("invoices").select("id, invoice_number, type, due_date, invoice_date, total, paid, currency_code, exchange_rate, customer:customers(company_name), supplier:suppliers(name)").in("status", ["Unpaid", "Partially Paid"])));
	const rates = useData(["latest-rates"], async () => {
		const r = await unwrap(supabase.from("exchange_rates").select("currency_code, rate, rate_date").order("rate_date", { ascending: false }));
		const m = {};
		for (const x of r) if (!(x.currency_code in m)) m[x.currency_code] = n(x.rate);
		return m;
	});
	const period = `${date(from)} – ${date(to)}`;
	const act = (b) => n(b.debit) - n(b.credit);
	const closing = (b) => n(b.opening) + act(b);
	const by = (t) => bals.filter((b) => b.type === t);
	const sum = (xs, f) => xs.reduce((s, b) => s + f(b), 0);
	const rev = by("Revenue"), cogs = by("Cost of Goods Sold"), opex = by("Operating Expense");
	const tRev = -sum(rev, act), tCogs = sum(cogs, act), tOpex = sum(opex, act);
	const pl = [
		{
			label: "Revenue",
			amount: null
		},
		...rev.filter((b) => act(b)).map((b) => ({
			label: `${b.code} ${b.name}`,
			amount: -act(b),
			indent: true
		})),
		{
			label: "Total revenue",
			amount: tRev,
			strong: true
		},
		{
			label: "Cost of goods sold",
			amount: null
		},
		...cogs.filter((b) => act(b)).map((b) => ({
			label: `${b.code} ${b.name}`,
			amount: act(b),
			indent: true
		})),
		{
			label: "Gross profit",
			amount: tRev - tCogs,
			strong: true
		},
		{
			label: "Operating expenses",
			amount: null
		},
		...opex.filter((b) => act(b)).map((b) => ({
			label: `${b.code} ${b.name}`,
			amount: act(b),
			indent: true
		})),
		{
			label: "Total operating expenses",
			amount: tOpex,
			strong: true
		},
		{
			label: "Net profit",
			amount: tRev - tCogs - tOpex,
			strong: true
		}
	];
	const assets = by("Asset"), liab = by("Liability"), eq = by("Equity");
	const retained = -sum([
		...rev,
		...cogs,
		...opex
	], closing);
	const unrealized = open.filter((i) => i.type === "Sales" && i.currency_code !== "PKR").reduce((s, i) => s + (n(i.total) - n(i.paid)) * ((rates[i.currency_code] ?? n(i.exchange_rate)) - n(i.exchange_rate)), 0);
	const tA = sum(assets, closing), tL = -sum(liab, closing), tE = -sum(eq, closing) + retained;
	const bs = [
		{
			label: "Assets",
			amount: null
		},
		...assets.filter((b) => closing(b)).map((b) => ({
			label: `${b.code} ${b.name}`,
			amount: closing(b),
			indent: true
		})),
		{
			label: "Total assets",
			amount: tA,
			strong: true
		},
		{
			label: "Liabilities",
			amount: null
		},
		...liab.filter((b) => closing(b)).map((b) => ({
			label: `${b.code} ${b.name}`,
			amount: -closing(b),
			indent: true
		})),
		{
			label: "Total liabilities",
			amount: tL,
			strong: true
		},
		{
			label: "Equity",
			amount: null
		},
		...eq.filter((b) => closing(b)).map((b) => ({
			label: `${b.code} ${b.name}`,
			amount: -closing(b),
			indent: true
		})),
		{
			label: "Current and retained profit",
			amount: retained,
			indent: true
		},
		{
			label: "Total equity",
			amount: tE,
			strong: true
		},
		{
			label: "Total liabilities and equity",
			amount: tL + tE,
			strong: true
		},
		{
			label: "Memo (not posted)",
			amount: null
		},
		{
			label: "Unrealized exchange gain/(loss) on open foreign-currency receivables at latest rates",
			amount: unrealized,
			indent: true
		}
	];
	const tb = bals.filter((b) => closing(b) !== 0);
	const tbD = sum(tb, (b) => Math.max(closing(b), 0)), tbC = sum(tb, (b) => Math.max(-closing(b), 0));
	const tIn = cash.reduce((s, c) => s + n(c.inflow), 0), tOut = cash.reduce((s, c) => s + n(c.outflow), 0);
	const cashOpen = sum(bals.filter((b) => [
		"1000",
		"1010",
		"1020",
		"1030"
	].includes(b.code)), (b) => n(b.opening));
	const cf = [
		{
			label: "Opening cash and bank",
			amount: cashOpen,
			strong: true
		},
		{
			label: "Inflows",
			amount: null
		},
		...cash.filter((c) => n(c.inflow)).map((c) => ({
			label: c.category,
			amount: n(c.inflow),
			indent: true
		})),
		{
			label: "Total inflows",
			amount: tIn,
			strong: true
		},
		{
			label: "Outflows",
			amount: null
		},
		...cash.filter((c) => n(c.outflow)).map((c) => ({
			label: c.category,
			amount: -n(c.outflow),
			indent: true
		})),
		{
			label: "Total outflows",
			amount: -tOut,
			strong: true
		},
		{
			label: "Net cash movement",
			amount: tIn - tOut,
			strong: true
		},
		{
			label: "Closing cash and bank",
			amount: cashOpen + tIn - tOut,
			strong: true
		}
	];
	const aging = (type) => open.filter((i) => i.type === type).map((i) => {
		const days = Math.floor((Date.now() - (/* @__PURE__ */ new Date(`${i.due_date}T00:00:00`)).getTime()) / 864e5);
		const out = (n(i.total) - n(i.paid)) * n(i.exchange_rate);
		return {
			id: i.id,
			party: type === "Sales" ? i.customer?.company_name ?? "" : i.supplier?.name ?? "",
			invoice: i.invoice_number,
			due: i.due_date,
			fcOut: fc(n(i.total) - n(i.paid), i.currency_code),
			current: days <= 0 ? out : 0,
			d30: days > 0 && days <= 30 ? out : 0,
			d60: days > 30 && days <= 60 ? out : 0,
			d90: days > 60 && days <= 90 ? out : 0,
			d90p: days > 90 ? out : 0,
			total: out
		};
	});
	const agingCols = [
		{
			header: "Party",
			value: (r) => r.party
		},
		{
			header: "Invoice",
			value: (r) => r.invoice
		},
		{
			header: "Due",
			value: (r) => date(r.due)
		},
		{
			header: "Outstanding",
			value: (r) => r.fcOut
		},
		{
			header: "Current",
			align: "right",
			value: (r) => Math.round(r.current),
			cell: (r) => money(r.current)
		},
		{
			header: "1–30",
			align: "right",
			value: (r) => Math.round(r.d30),
			cell: (r) => money(r.d30)
		},
		{
			header: "31–60",
			align: "right",
			value: (r) => Math.round(r.d60),
			cell: (r) => money(r.d60)
		},
		{
			header: "61–90",
			align: "right",
			value: (r) => Math.round(r.d90),
			cell: (r) => money(r.d90)
		},
		{
			header: "90+",
			align: "right",
			value: (r) => Math.round(r.d90p),
			cell: (r) => money(r.d90p)
		},
		{
			header: "Total (PKR)",
			align: "right",
			value: (r) => Math.round(r.total),
			cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: money(r.total) })
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "fs-from",
						children: "From"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "fs-from",
						type: "date",
						value: from,
						onChange: (e) => setFrom(e.target.value),
						className: "w-40"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "fs-to",
						children: "To"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "fs-to",
						type: "date",
						value: to,
						onChange: (e) => setTo(e.target.value),
						className: "w-40"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "pb-2 text-xs text-muted-foreground",
					children: "All statements are built from posted journal entries."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "pl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
					className: "flex h-auto flex-wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "pl",
							children: "Profit & loss"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "bs",
							children: "Balance sheet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "cf",
							children: "Cash flow"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "tb",
							children: "Trial balance"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "ar",
							children: "AR aging"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "ap",
							children: "AP aging"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "pl",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Statement, {
						title: "Profit and loss statement",
						lines: pl,
						period
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "bs",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Statement, {
						title: "Balance sheet",
						lines: bs,
						period: `as at ${date(to)}`
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "cf",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Statement, {
						title: "Cash flow statement",
						lines: cf,
						period
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "tb",
					className: "mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: tb,
						rowKey: (r) => r.account_id,
						exportName: "trial-balance",
						columns: [
							{
								header: "Code",
								value: (r) => r.code
							},
							{
								header: "Account",
								value: (r) => r.name
							},
							{
								header: "Type",
								value: (r) => r.type
							},
							{
								header: "Debit",
								align: "right",
								value: (r) => Math.max(closing(r), 0),
								cell: (r) => closing(r) > 0 ? money(closing(r)) : ""
							},
							{
								header: "Credit",
								align: "right",
								value: (r) => Math.max(-closing(r), 0),
								cell: (r) => closing(r) < 0 ? money(-closing(r)) : ""
							}
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("mt-2 flex justify-end gap-8 text-sm font-semibold tabular", Math.round(tbD) !== Math.round(tbC) && "text-destructive"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Total debits ", money(tbD)] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Total credits ", money(tbC)] })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "ar",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: aging("Sales"),
						rowKey: (r) => r.id,
						exportName: "accounts-receivable-aging",
						columns: agingCols
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "ap",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: aging("Purchase"),
						rowKey: (r) => r.id,
						exportName: "accounts-payable-aging",
						columns: agingCols
					})
				})
			]
		})]
	});
}
//#endregion
export { FinancialStatements as t };
