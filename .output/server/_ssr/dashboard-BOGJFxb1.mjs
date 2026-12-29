import { o as __toESM } from "../_runtime.mjs";
import { r as rpc } from "./db-Dmn-gQeR.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as cva } from "../_libs/class-variance-authority.mjs";
import { a as Clock, i as Landmark, n as Scale, o as CircleDollarSign, r as Package, s as Banknote, t as TrendingUp } from "../_libs/lucide-react6.mjs";
import { n as Boxes, t as Ship } from "../_libs/lucide-react8.mjs";
import { n as Truck, r as Factory, t as Users } from "../_libs/lucide-react15.mjs";
import { t as PackageCheck } from "../_libs/lucide-react19.mjs";
import { t as Receipt } from "../_libs/lucide-react23.mjs";
import { t as Trash2 } from "../_libs/lucide-react26.mjs";
import { t as TriangleAlert } from "../_libs/lucide-react27.mjs";
import { t as Wallet } from "../_libs/lucide-react30.mjs";
import { t as Input } from "./input-8rrR9Z54.mjs";
import { d as pct, l as n, n as compactMoney, o as kg, s as money, u as num } from "./format-Cx2qdv2-.mjs";
import { a as PageHeader, d as useData, i as Kpi, o as Panel } from "./ui-BVgrBanT.mjs";
import { t as Guard } from "./guard-CgihcNVP.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-I7r6YVIG~settings-C7GR_nnv~route-DEqmwIG2~dashboard-BOG~ke2no304+[...].mjs";
import { t as Route } from "./dashboard-BOhyuLmZ.mjs";
import { a as YAxis, c as Line, d as Pie, f as Cell, h as Legend, i as LineChart, l as CartesianGrid, m as Tooltip, n as PieChart, o as XAxis, p as ResponsiveContainer, r as BarChart, s as Area, t as AreaChart, u as Bar } from "../_libs/recharts~dashboard-BOGJFxb1+[...].mjs";
import { t as Toggle$1 } from "../_libs/radix-ui__react-toggle.mjs";
import { n as ToggleGroupItem$1, t as ToggleGroup$1 } from "../_libs/radix-ui__react-toggle-group.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-BOGJFxb1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var toggleVariants = cva("inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium cursor-pointer transition-colors hover:bg-muted hover:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed data-[state=on]:bg-accent data-[state=on]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-transparent",
			outline: "border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground"
		},
		size: {
			default: "h-9 px-2 min-w-9",
			sm: "h-8 px-1.5 min-w-8",
			lg: "h-10 px-2.5 min-w-10"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Toggle = import_react.forwardRef(({ className, variant, size, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle$1, {
	ref,
	className: cn(toggleVariants({
		variant,
		size,
		className
	})),
	...props
}));
Toggle.displayName = Toggle$1.displayName;
var ToggleGroupContext = import_react.createContext({
	size: "default",
	variant: "default"
});
var ToggleGroup = import_react.forwardRef(({ className, variant, size, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroup$1, {
	ref,
	className: cn("flex items-center justify-center gap-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroupContext.Provider, {
		value: {
			variant,
			size
		},
		children
	})
}));
ToggleGroup.displayName = ToggleGroup$1.displayName;
var ToggleGroupItem = import_react.forwardRef(({ className, children, variant, size, ...props }, ref) => {
	const context = import_react.useContext(ToggleGroupContext);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroupItem$1, {
		ref,
		className: cn(toggleVariants({
			variant: context.variant || variant,
			size: context.size || size
		}), className),
		...props,
		children
	});
});
ToggleGroupItem.displayName = ToggleGroupItem$1.displayName;
var iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function rangeDates(range, from, to) {
	const now = /* @__PURE__ */ new Date();
	const t = iso(now);
	switch (range) {
		case "today": return [t, t];
		case "week": {
			const d = new Date(now);
			d.setDate(d.getDate() - (d.getDay() + 6) % 7);
			return [iso(d), t];
		}
		case "month": return [iso(new Date(now.getFullYear(), now.getMonth(), 1)), t];
		case "quarter": return [iso(new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1)), t];
		case "custom": return [from || iso(new Date(now.getFullYear(), 0, 1)), to || t];
		default: return [iso(new Date(now.getFullYear(), 0, 1)), t];
	}
}
var COLORS = [
	"var(--chart-1)",
	"var(--chart-2)",
	"var(--chart-3)",
	"var(--chart-4)",
	"var(--chart-5)",
	"var(--muted-foreground)"
];
var axis = {
	fontSize: 11,
	fill: "var(--muted-foreground)"
};
var tip = { contentStyle: {
	borderRadius: 8,
	border: "1px solid var(--border)",
	fontSize: 12
} };
var short = (v) => Math.abs(v) >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : Math.abs(v) >= 1e3 ? `${(v / 1e3).toFixed(0)}k` : String(v);
function Dashboard() {
	const s = Route.useSearch();
	const navigate = Route.useNavigate();
	const range = s.range ?? "year";
	const [from, to] = rangeDates(range, s.from, s.to);
	const m = useData([
		"dashboard",
		from,
		to
	], () => rpc("dashboard_metrics", {
		p_from: from,
		p_to: to
	}));
	const f = m.finance;
	const att = m.hr.attendance;
	const attTotal = Object.values(att).reduce((a, b) => a + n(b), 0);
	const presentRate = attTotal ? (n(att["Present"]) + n(att["Late"]) + n(att["Half-day"]) * .5) / attTotal * 100 : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Executive dashboard",
				description: `Figures calculated from posted records · ${from} to ${to}`,
				demo: true,
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroup, {
						type: "single",
						variant: "outline",
						size: "sm",
						value: range,
						onValueChange: (v) => v && void navigate({ search: (p) => ({
							...p,
							range: v
						}) }),
						"aria-label": "Date range",
						children: [
							["today", "Today"],
							["week", "Week"],
							["month", "Month"],
							["quarter", "Quarter"],
							["year", "Year"],
							["custom", "Custom"]
						].map(([v, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroupItem, {
							value: v,
							className: "px-3 text-xs",
							children: l
						}, v))
					}), range === "custom" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "date",
							"aria-label": "From date",
							className: "h-8 w-36",
							value: from,
							onChange: (e) => void navigate({ search: (p) => ({
								...p,
								from: e.target.value
							}) })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "date",
							"aria-label": "To date",
							className: "h-8 w-36",
							value: to,
							onChange: (e) => void navigate({ search: (p) => ({
								...p,
								to: e.target.value
							}) })
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				title: "Financial",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Total sales revenue",
						value: compactMoney(f.revenue),
						icon: CircleDollarSign,
						tone: "teal",
						sub: money(f.revenue)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Export revenue",
						value: compactMoney(f.export_revenue),
						icon: Ship,
						tone: "teal",
						sub: "Invoiced, at invoice-date rates"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Procurement costs",
						value: compactMoney(f.procurement),
						icon: Package,
						sub: "Goods received incl. transport"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Operating expenses",
						value: compactMoney(f.opex),
						icon: Receipt,
						sub: "Salaries, rent, freight, utilities…"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Gross profit",
						value: compactMoney(f.gross_profit),
						icon: TrendingUp,
						tone: "success",
						sub: `Revenue less cost of goods sold`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Net profit",
						value: compactMoney(f.net_profit),
						icon: TrendingUp,
						tone: f.net_profit >= 0 ? "success" : "danger",
						sub: f.revenue ? `${pct(f.net_profit / f.revenue * 100)} net margin` : void 0
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Customer receivables",
						value: compactMoney(f.receivables),
						icon: Banknote,
						tone: "warning",
						sub: "Outstanding export invoices"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Supplier payables",
						value: compactMoney(f.payables),
						icon: Wallet,
						tone: "warning",
						sub: "Unpaid supplier bills"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Cash and bank",
						value: compactMoney(f.cash),
						icon: Landmark,
						sub: "All cash and bank accounts"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 xl:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Monthly revenue and profitability (last 12 months)",
					className: "xl:col-span-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-72",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
							data: m.monthly,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									stroke: "var(--border)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "month",
									tick: axis
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									tick: axis,
									tickFormatter: short,
									width: 48
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									...tip,
									formatter: (v) => money(v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 12 } }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
									type: "monotone",
									dataKey: "revenue",
									name: "Revenue",
									stroke: "var(--chart-1)",
									fill: "var(--chart-1)",
									fillOpacity: .15
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
									type: "monotone",
									dataKey: "profit",
									name: "Net profit",
									stroke: "var(--chart-2)",
									fill: "var(--chart-2)",
									fillOpacity: .1
								})
							]
						}) })
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Export revenue by country",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-72",
						children: m.country_exports.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
								data: m.country_exports,
								dataKey: "revenue",
								nameKey: "name",
								innerRadius: 55,
								outerRadius: 90,
								paddingAngle: 2,
								children: m.country_exports.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: COLORS[i % COLORS.length] }, i))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
								...tip,
								formatter: (v) => money(v)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 12 } })
						] }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyChart, {})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				title: "Inventory",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Seafood stock on hand",
						value: kg(m.inventory.total_kg),
						icon: Boxes,
						tone: "teal",
						sub: `Valued at ${compactMoney(m.inventory.stock_value)}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Crab inventory",
						value: kg(m.inventory.crab_kg),
						icon: Scale
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Being processed",
						value: kg(m.inventory.processing_kg),
						icon: Factory
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Allocated to export orders",
						value: kg(m.inventory.allocated_kg),
						icon: PackageCheck
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "In transit",
						value: kg(m.inventory.in_transit_kg),
						icon: Truck
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Wastage and damage",
						value: kg(m.inventory.wastage_kg),
						icon: Trash2,
						tone: "danger",
						sub: "Stock write-offs and processing loss in period"
					})
				]
			}),
			m.inventory.low_stock.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 rounded-lg border border-warning/50 bg-warning/10 p-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4 text-warning-foreground" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: "Low stock:"
					}),
					m.inventory.low_stock.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "rounded bg-card px-2 py-0.5 text-xs",
						children: [
							l.name,
							" — ",
							kg(l.on_hand),
							" (min ",
							kg(l.min),
							")"
						]
					}, l.name)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/inventory",
						className: "ml-auto text-xs font-medium text-teal hover:underline",
						children: "View inventory"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 xl:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Procurement versus sales",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-64",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
							data: m.monthly,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									stroke: "var(--border)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "month",
									tick: axis
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									tick: axis,
									tickFormatter: short,
									width: 48
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									...tip,
									formatter: (v) => money(v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 12 } }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "procurement",
									name: "Procurement",
									fill: "var(--chart-2)",
									radius: [
										3,
										3,
										0,
										0
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "revenue",
									name: "Sales",
									fill: "var(--chart-1)",
									radius: [
										3,
										3,
										0,
										0
									]
								})
							]
						}) })
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Monthly exports (KG dispatched)",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-64",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
							data: m.monthly,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									stroke: "var(--border)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "month",
									tick: axis
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									tick: axis,
									tickFormatter: short,
									width: 48
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									...tip,
									formatter: (v) => kg(v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
									type: "monotone",
									dataKey: "export_kg",
									name: "Exported",
									stroke: "var(--chart-1)",
									strokeWidth: 2,
									dot: { r: 3 }
								})
							]
						}) })
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				title: "Exports",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Total shipments",
						value: num(m.exports.total),
						icon: Ship,
						tone: "teal",
						sub: `Order value ${compactMoney(m.exports.order_value)}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "In progress",
						value: num(m.exports.in_progress),
						icon: Clock
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Delivered",
						value: num(m.exports.delivered),
						icon: PackageCheck,
						tone: "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Pending dispatch",
						value: num(m.exports.pending),
						icon: TriangleAlert,
						tone: "warning"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Exported quantity",
						value: kg(m.exports.exported_kg),
						icon: Scale
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Avg. shipment profit",
						value: compactMoney(m.exports.avg_profit),
						icon: TrendingUp,
						tone: "success",
						sub: `${pct(m.exports.avg_margin)} average margin`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 xl:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Commodity-wise sales",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-64",
						children: m.commodity_sales.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
							data: m.commodity_sales,
							layout: "vertical",
							margin: { left: 20 },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									stroke: "var(--border)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									type: "number",
									tick: axis,
									tickFormatter: short
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									type: "category",
									dataKey: "name",
									tick: axis,
									width: 140
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									...tip,
									formatter: (v) => money(v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "revenue",
									name: "Revenue",
									fill: "var(--chart-1)",
									radius: [
										0,
										3,
										3,
										0
									]
								})
							]
						}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyChart, {})
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Monthly profitability",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-64",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
							data: m.monthly,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									stroke: "var(--border)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "month",
									tick: axis
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									tick: axis,
									tickFormatter: short,
									width: 48
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									...tip,
									formatter: (v) => money(v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 12 } }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "cogs",
									name: "Cost of goods",
									stackId: "c",
									fill: "var(--chart-2)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "opex",
									name: "Operating expenses",
									stackId: "c",
									fill: "var(--chart-4)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "profit",
									name: "Net profit",
									fill: "var(--chart-3)",
									radius: [
										3,
										3,
										0,
										0
									]
								})
							]
						}) })
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				title: "People",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Total employees",
						value: num(m.hr.total),
						icon: Users
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Active employees",
						value: num(m.hr.active),
						icon: Users,
						tone: "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Monthly salary cost",
						value: compactMoney(m.hr.monthly_salary),
						icon: Wallet,
						sub: "Basic + allowances"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Attendance rate",
						value: pct(presentRate),
						icon: Clock,
						sub: `${num(att["Absent"])} absences in period`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Pending salary payments",
						value: compactMoney(m.hr.pending_salary),
						icon: Banknote,
						tone: "warning"
					})
				]
			})
		]
	});
}
function Section({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground",
		children: title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5",
		children
	})] });
}
function EmptyChart() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid h-full place-items-center text-sm text-muted-foreground",
		children: "No data in this period"
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "dashboard",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dashboard, {})
});
//#endregion
export { SplitComponent as component };
