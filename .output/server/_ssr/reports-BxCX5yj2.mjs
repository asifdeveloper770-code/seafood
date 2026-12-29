import { t as supabase } from "./client-DSzeReva.mjs";
import { r as rpc, t as allRows } from "./db-Dmn-gQeR.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as DataTable } from "./data-table-DAANfGjB.mjs";
import { c as monthLabel, d as pct, l as n, o as kg, r as date, s as money } from "./format-Cx2qdv2-.mjs";
import { a as PageHeader, c as Status, d as useData, l as useAccess, o as Panel } from "./ui-BVgrBanT.mjs";
import { t as FinancialStatements } from "./financial-statements-CiFzBlyo.mjs";
import { t as Guard } from "./guard-CgihcNVP.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-I7r6YVIG~settings-C7GR_nnv~route-DEqmwIG2~dashboard-BOG~ke2no304+[...].mjs";
import { t as Route } from "./reports-LPncIFZ-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reports-BxCX5yj2.js
var import_jsx_runtime = require_jsx_runtime();
var groupBy = (xs, key, agg) => {
	const m = /* @__PURE__ */ new Map();
	for (const x of xs) m.set(key(x), [...m.get(key(x)) ?? [], x]);
	return [...m.entries()].map(([k, v]) => ({
		...agg(v),
		key: k
	}));
};
var T = ({ rows, cols, name }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
	rows,
	columns: cols,
	rowKey: (r) => r.key,
	exportName: name
});
var mcol = (h, k) => ({
	header: h,
	align: "right",
	value: (r) => Math.round(n(r[k])),
	cell: (r) => money(r[k])
});
var kcol = (h, k) => ({
	header: h,
	align: "right",
	value: (r) => n(r[k]),
	cell: (r) => kg(r[k])
});
var useReceipts = () => useData(["rep-receipts"], () => allRows(supabase.from("goods_receipt_items").select("received_kg, rejected_kg, accepted_kg, rate_per_kg, commodity:commodities(name), grn:goods_receipts!inner(receipt_date, total_cost, transport_cost, other_cost, supplier:suppliers(name))")));
var useOrders = () => useData(["rep-orders"], () => allRows(supabase.from("v_export_profitability").select("*")));
var useLk = () => useData(["rep-lk"], async () => ({
	countries: await allRows(supabase.from("countries").select("id, name")),
	customers: await allRows(supabase.from("customers").select("id, company_name"))
}));
function SupplierPurchases() {
	const rows = useReceipts();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(T, {
		name: "supplier-wise-purchases",
		rows: groupBy(rows, (r) => r.grn?.supplier?.name ?? "", (xs) => ({
			kg: xs.reduce((s, x) => s + n(x.accepted_kg), 0),
			rej: xs.reduce((s, x) => s + n(x.rejected_kg), 0),
			amt: xs.reduce((s, x) => s + n(x.accepted_kg) * n(x.rate_per_kg), 0),
			cnt: xs.length
		})),
		cols: [
			{
				header: "Supplier",
				value: (r) => r.key
			},
			{
				header: "Deliveries",
				align: "right",
				value: (r) => n(r["cnt"])
			},
			kcol("Accepted", "kg"),
			kcol("Rejected", "rej"),
			mcol("Purchase value", "amt")
		]
	});
}
function CommodityPurchases() {
	const rows = useReceipts();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(T, {
		name: "commodity-wise-purchases",
		rows: groupBy(rows, (r) => r.commodity?.name ?? "", (xs) => {
			const q = xs.reduce((s, x) => s + n(x.accepted_kg), 0);
			const a = xs.reduce((s, x) => s + n(x.accepted_kg) * n(x.rate_per_kg), 0);
			return {
				kg: q,
				amt: a,
				avg: q ? a / q : 0
			};
		}),
		cols: [
			{
				header: "Commodity",
				value: (r) => r.key
			},
			kcol("Accepted quantity", "kg"),
			mcol("Purchase value", "amt"),
			mcol("Average rate / KG", "avg")
		]
	});
}
function DailyPurchases() {
	const g = groupBy(useReceipts(), (r) => r.grn?.receipt_date ?? "", (xs) => ({
		rec: xs.reduce((s, x) => s + n(x.received_kg), 0),
		acc: xs.reduce((s, x) => s + n(x.accepted_kg), 0),
		amt: xs.reduce((s, x) => s + n(x.accepted_kg) * n(x.rate_per_kg), 0)
	})).sort((a, b) => b.key.localeCompare(a.key));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(T, {
		name: "daily-purchase-quantities",
		rows: g,
		cols: [
			{
				header: "Date",
				value: (r) => date(r.key)
			},
			kcol("Received", "rec"),
			kcol("Accepted", "acc"),
			mcol("Value", "amt")
		]
	});
}
function MonthlyProcurement() {
	const g = groupBy(useData(["rep-grn"], () => allRows(supabase.from("goods_receipts").select("receipt_date, goods_amount, transport_cost, other_cost, total_cost"))), (r) => r.receipt_date.slice(0, 7), (xs) => ({
		goods: xs.reduce((s, x) => s + n(x.goods_amount), 0),
		tr: xs.reduce((s, x) => s + n(x.transport_cost) + n(x.other_cost), 0),
		tot: xs.reduce((s, x) => s + n(x.total_cost), 0)
	})).sort((a, b) => b.key.localeCompare(a.key));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(T, {
		name: "monthly-procurement-expenses",
		rows: g,
		cols: [
			{
				header: "Month",
				value: (r) => monthLabel(`${r.key}-01`)
			},
			mcol("Goods", "goods"),
			mcol("Transport & other", "tr"),
			mcol("Total procurement cost", "tot")
		]
	});
}
function CurrentStock() {
	const rows = useData(["rep-stock"], async () => {
		const [c, s] = await Promise.all([allRows(supabase.from("commodities").select("id, name, min_stock_level")), allRows(supabase.from("v_commodity_stock").select("*"))]);
		return c.map((x) => {
			const st = s.find((y) => y.commodity_id === x.id);
			return {
				key: x.name,
				on: n(st?.on_hand_kg),
				res: n(st?.reserved_kg),
				av: n(st?.available_kg),
				val: n(st?.stock_value),
				min: n(x.min_stock_level)
			};
		});
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(T, {
		name: "current-stock-valuation",
		rows,
		cols: [
			{
				header: "Commodity",
				value: (r) => r.key
			},
			kcol("On hand", "on"),
			kcol("Reserved", "res"),
			kcol("Available", "av"),
			kcol("Minimum", "min"),
			mcol("Stock valuation", "val"),
			{
				header: "Alert",
				value: (r) => n(r["on"]) < n(r["min"]) ? "Low stock" : "",
				cell: (r) => n(r["on"]) < n(r["min"]) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: "Low stock" }) : ""
			}
		]
	});
}
function BatchStock() {
	const rows = useData(["rep-batches"], () => allRows(supabase.from("inventory_batches").select("id, batch_number, grade, condition, received_date, expiry_date, quantity_kg, reserved_kg, unit_cost, commodity:commodities(name), warehouse:warehouses(name), supplier:suppliers(name)").gt("quantity_kg", 0).order("batch_number")));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
		rows,
		rowKey: (r) => r.id,
		exportName: "batch-wise-stock",
		columns: [
			{
				header: "Batch",
				value: (r) => r.batch_number
			},
			{
				header: "Commodity",
				value: (r) => r.commodity?.name
			},
			{
				header: "Grade",
				value: (r) => `${r.grade} ${r.condition}`
			},
			{
				header: "Warehouse",
				value: (r) => r.warehouse?.name
			},
			{
				header: "Supplier",
				value: (r) => r.supplier?.name
			},
			{
				header: "Received",
				value: (r) => date(r.received_date)
			},
			{
				header: "Holding until",
				value: (r) => date(r.expiry_date)
			},
			{
				header: "On hand",
				align: "right",
				value: (r) => n(r.quantity_kg),
				cell: (r) => kg(r.quantity_kg)
			},
			{
				header: "Reserved",
				align: "right",
				value: (r) => n(r.reserved_kg),
				cell: (r) => kg(r.reserved_kg)
			},
			{
				header: "Value",
				align: "right",
				value: (r) => Math.round(n(r.quantity_kg) * n(r.unit_cost)),
				cell: (r) => money(n(r.quantity_kg) * n(r.unit_cost))
			}
		]
	});
}
function StockMovement() {
	const g = groupBy(useData(["rep-moves"], () => allRows(supabase.from("inventory_movements").select("movement_type, quantity_kg, unit_cost, commodity:commodities(name)"))), (r) => `${r.commodity?.name ?? ""}`, (xs) => {
		const t = (ty) => xs.filter((x) => ty.includes(x.movement_type)).reduce((s, x) => s + n(x.quantity_kg), 0);
		return {
			in: t(["Inward", "Processing In"]),
			out: -t(["Export Dispatch", "Processing Out"]),
			tr: t(["Transfer In", "Transfer Out"]),
			loss: -t([
				"Wastage",
				"Damaged",
				"Adjustment"
			]),
			net: xs.reduce((s, x) => s + n(x.quantity_kg), 0)
		};
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(T, {
		name: "stock-movement-summary",
		rows: g,
		cols: [
			{
				header: "Commodity",
				value: (r) => r.key
			},
			kcol("Inward (purchased + processed)", "in"),
			kcol("Outward (dispatched + to processing)", "out"),
			kcol("Wastage / adjustments", "loss"),
			kcol("Net change", "net")
		]
	});
}
function Wastage() {
	const rows = useData(["rep-waste"], () => allRows(supabase.from("inventory_movements").select("id, movement_date, movement_type, quantity_kg, unit_cost, reason, commodity:commodities(name), batch:inventory_batches(batch_number)").in("movement_type", [
		"Wastage",
		"Damaged",
		"Adjustment"
	]).order("movement_date", { ascending: false })));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
		rows,
		rowKey: (r) => r.id,
		exportName: "wastage-report",
		columns: [
			{
				header: "Date",
				value: (r) => date(r.movement_date)
			},
			{
				header: "Type",
				value: (r) => r.movement_type
			},
			{
				header: "Batch",
				value: (r) => r.batch?.batch_number
			},
			{
				header: "Commodity",
				value: (r) => r.commodity?.name
			},
			{
				header: "Quantity",
				align: "right",
				value: (r) => n(r.quantity_kg),
				cell: (r) => kg(r.quantity_kg)
			},
			{
				header: "Value",
				align: "right",
				value: (r) => Math.round(Math.abs(n(r.quantity_kg) * n(r.unit_cost))),
				cell: (r) => money(Math.abs(n(r.quantity_kg) * n(r.unit_cost)))
			},
			{
				header: "Reason",
				value: (r) => r.reason
			}
		]
	});
}
function Yield() {
	const rows = useData(["rep-yield"], () => allRows(supabase.from("processing_batches").select("id, batch_number, processing_date, input_kg, output_kg, rejected_kg, wastage_kg, approved_kg, yield_pct, processing_cost, status").order("processing_date", { ascending: false })));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
		rows,
		rowKey: (r) => r.id,
		exportName: "processing-yield",
		columns: [
			{
				header: "Batch",
				value: (r) => r.batch_number
			},
			{
				header: "Date",
				value: (r) => date(r.processing_date)
			},
			{
				header: "Input",
				align: "right",
				value: (r) => n(r.input_kg),
				cell: (r) => kg(r.input_kg)
			},
			{
				header: "Output",
				align: "right",
				value: (r) => n(r.output_kg),
				cell: (r) => kg(r.output_kg)
			},
			{
				header: "Rejected",
				align: "right",
				value: (r) => n(r.rejected_kg),
				cell: (r) => kg(r.rejected_kg)
			},
			{
				header: "Wastage",
				align: "right",
				value: (r) => n(r.wastage_kg),
				cell: (r) => kg(r.wastage_kg)
			},
			{
				header: "Approved",
				align: "right",
				value: (r) => n(r.approved_kg),
				cell: (r) => kg(r.approved_kg)
			},
			{
				header: "Yield",
				align: "right",
				value: (r) => n(r.yield_pct),
				cell: (r) => pct(r.yield_pct)
			},
			{
				header: "Cost",
				align: "right",
				value: (r) => n(r.processing_cost),
				cell: (r) => money(r.processing_cost)
			},
			{
				header: "Status",
				value: (r) => r.status
			}
		]
	});
}
function CountryExports() {
	const o = useOrders();
	const lk = useLk();
	const g = groupBy(o.filter((x) => x.status !== "Draft" && x.status !== "Cancelled"), (x) => lk.countries.find((c) => c.id === x.destination_country_id)?.name ?? "—", (xs) => ({
		cnt: xs.length,
		kg: xs.reduce((s, x) => s + n(x.total_kg), 0),
		rev: xs.reduce((s, x) => s + n(x.revenue_pkr), 0),
		gp: xs.reduce((s, x) => s + n(x.gross_profit), 0)
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(T, {
		name: "country-wise-exports",
		rows: g,
		cols: [
			{
				header: "Country",
				value: (r) => r.key
			},
			{
				header: "Orders",
				align: "right",
				value: (r) => n(r["cnt"])
			},
			kcol("Quantity", "kg"),
			mcol("Revenue", "rev"),
			mcol("Gross profit", "gp")
		]
	});
}
function CommodityExports() {
	const g = groupBy(useData(["rep-eoi"], () => allRows(supabase.from("export_order_items").select("quantity_kg, amount, commodity:commodities(name), order:export_orders!inner(status, exchange_rate)"))).filter((r) => r.order && !["Draft", "Cancelled"].includes(r.order.status)), (r) => r.commodity?.name ?? "", (xs) => ({
		kg: xs.reduce((s, x) => s + n(x.quantity_kg), 0),
		rev: xs.reduce((s, x) => s + n(x.amount) * n(x.order?.exchange_rate), 0)
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(T, {
		name: "commodity-wise-exports",
		rows: g,
		cols: [
			{
				header: "Commodity",
				value: (r) => r.key
			},
			kcol("Quantity", "kg"),
			mcol("Revenue", "rev")
		]
	});
}
function MonthlyExports() {
	const g = groupBy(useOrders().filter((x) => x.dispatched_at), (x) => (x.dispatched_at ?? "").slice(0, 7), (xs) => ({
		cnt: xs.length,
		kg: xs.reduce((s, x) => s + n(x.total_kg), 0),
		rev: xs.reduce((s, x) => s + n(x.revenue_pkr), 0)
	})).sort((a, b) => b.key.localeCompare(a.key));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(T, {
		name: "monthly-export-quantities",
		rows: g,
		cols: [
			{
				header: "Month",
				value: (r) => monthLabel(`${r.key}-01`)
			},
			{
				header: "Shipments",
				align: "right",
				value: (r) => n(r["cnt"])
			},
			kcol("Exported quantity", "kg"),
			mcol("Export revenue", "rev")
		]
	});
}
function Profitability({ pending = false }) {
	const o = useOrders();
	const lk = useLk();
	const rows = o.filter((x) => pending ? !x.dispatched_at && !["Draft", "Cancelled"].includes(x.status ?? "") : x.status !== "Cancelled" && x.status !== "Draft");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
		rows,
		rowKey: (r) => r.export_order_id ?? "",
		exportName: pending ? "pending-shipments" : "shipment-profitability",
		columns: [
			{
				header: "Order",
				value: (r) => r.order_number,
				cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/exports/$id",
					params: { id: r.export_order_id ?? "" },
					className: "font-medium text-teal hover:underline",
					children: r.order_number
				})
			},
			{
				header: "Date",
				value: (r) => date(r.order_date)
			},
			{
				header: "Buyer",
				value: (r) => lk.customers.find((c) => c.id === r.customer_id)?.company_name
			},
			{
				header: "Status",
				value: (r) => r.status
			},
			{
				header: "Quantity",
				align: "right",
				value: (r) => n(r.total_kg),
				cell: (r) => kg(r.total_kg)
			},
			{
				header: "Revenue",
				align: "right",
				value: (r) => Math.round(n(r.revenue_pkr)),
				cell: (r) => money(r.revenue_pkr)
			},
			{
				header: "Procurement",
				align: "right",
				value: (r) => Math.round(n(r.procurement_cost)),
				cell: (r) => money(r.procurement_cost)
			},
			{
				header: "Processing",
				align: "right",
				value: (r) => Math.round(n(r.processing_cost)),
				cell: (r) => money(r.processing_cost)
			},
			{
				header: "Logistics & export costs",
				align: "right",
				value: (r) => Math.round(n(r.packaging_cost) + n(r.transportation_cost) + n(r.freight_cost) + n(r.customs_cost) + n(r.documentation_cost) + n(r.other_cost)),
				cell: (r) => money(n(r.packaging_cost) + n(r.transportation_cost) + n(r.freight_cost) + n(r.customs_cost) + n(r.documentation_cost) + n(r.other_cost))
			},
			{
				header: "Gross profit",
				align: "right",
				value: (r) => Math.round(n(r.gross_profit)),
				cell: (r) => money(r.gross_profit)
			},
			{
				header: "Margin",
				align: "right",
				value: (r) => n(r.margin_pct),
				cell: (r) => pct(r.margin_pct)
			}
		]
	});
}
function ExportRevenue() {
	const rows = useData(["rep-sales-inv"], () => allRows(supabase.from("invoices").select("id, invoice_number, invoice_date, currency_code, exchange_rate, total, paid, status, customer:customers(company_name)").eq("type", "Sales").order("invoice_date", { ascending: false })));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
		rows,
		rowKey: (r) => r.id,
		exportName: "export-revenue",
		columns: [
			{
				header: "Invoice",
				value: (r) => r.invoice_number
			},
			{
				header: "Date",
				value: (r) => date(r.invoice_date)
			},
			{
				header: "Customer",
				value: (r) => r.customer?.company_name
			},
			{
				header: "Amount",
				align: "right",
				value: (r) => `${r.currency_code} ${n(r.total).toFixed(2)}`
			},
			{
				header: "Rate",
				align: "right",
				value: (r) => n(r.exchange_rate)
			},
			{
				header: "Revenue (PKR)",
				align: "right",
				value: (r) => Math.round(n(r.total) * n(r.exchange_rate)),
				cell: (r) => money(n(r.total) * n(r.exchange_rate))
			},
			{
				header: "Status",
				value: (r) => r.status
			}
		]
	});
}
function SalaryExpenditure() {
	const g = groupBy(useData(["rep-pay"], () => allRows(supabase.from("payroll").select("gross, net, statutory_deductions, employee:employees(department:departments(name)), run:payroll_runs!inner(period_month, status)"))), (r) => r.employee?.department?.name ?? "", (xs) => ({
		gross: xs.reduce((s, x) => s + n(x.gross), 0),
		tax: xs.reduce((s, x) => s + n(x.statutory_deductions), 0),
		net: xs.reduce((s, x) => s + n(x.net), 0)
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(T, {
		name: "salary-expenditure-by-department",
		rows: g,
		cols: [
			{
				header: "Department",
				value: (r) => r.key
			},
			mcol("Gross salaries", "gross"),
			mcol("Tax & statutory", "tax"),
			mcol("Net paid / payable", "net")
		]
	});
}
function LeaveReport() {
	const g = groupBy(useData(["rep-leave"], () => allRows(supabase.from("leaves").select("leave_type, start_date, end_date, status, employee:employees(full_name)").eq("status", "Approved"))), (r) => r.employee?.full_name ?? "", (xs) => {
		const d = (t) => xs.filter((x) => x.leave_type === t).reduce((s, x) => s + Math.round((new Date(x.end_date).getTime() - new Date(x.start_date).getTime()) / 864e5) + 1, 0);
		return {
			an: d("Annual"),
			si: d("Sick"),
			ca: d("Casual"),
			un: d("Unpaid")
		};
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(T, {
		name: "leave-report",
		rows: g,
		cols: [
			{
				header: "Employee",
				value: (r) => r.key
			},
			{
				header: "Annual",
				align: "right",
				value: (r) => n(r["an"])
			},
			{
				header: "Sick",
				align: "right",
				value: (r) => n(r["si"])
			},
			{
				header: "Casual",
				align: "right",
				value: (r) => n(r["ca"])
			},
			{
				header: "Unpaid",
				align: "right",
				value: (r) => n(r["un"])
			}
		]
	});
}
function PayrollHistory() {
	const rows = useData(["rep-runs"], () => allRows(supabase.from("payroll_runs").select("*").order("period_month", { ascending: false })));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
		rows,
		rowKey: (r) => r.id,
		exportName: "payroll-history",
		columns: [
			{
				header: "Run",
				value: (r) => r.run_number
			},
			{
				header: "Month",
				value: (r) => monthLabel(r.period_month)
			},
			{
				header: "Gross",
				align: "right",
				value: (r) => n(r.total_gross),
				cell: (r) => money(r.total_gross)
			},
			{
				header: "Deductions",
				align: "right",
				value: (r) => n(r.total_deductions),
				cell: (r) => money(r.total_deductions)
			},
			{
				header: "Net",
				align: "right",
				value: (r) => n(r.total_net),
				cell: (r) => money(r.total_net)
			},
			{
				header: "Status",
				value: (r) => r.status
			},
			{
				header: "Paid",
				value: (r) => date(r.paid_date)
			}
		]
	});
}
function AttendanceSummary() {
	const g = useData(["rep-att"], () => rpc("attendance_monthly_summary")).map((x) => ({
		key: x.month,
		p: n(x.present),
		l: n(x.late),
		h: n(x.half_day),
		a: n(x.absent),
		rate: n(x.total) ? (n(x.present) + n(x.late) + n(x.half_day) * .5) / n(x.total) * 100 : 0
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(T, {
		name: "attendance-summary",
		rows: g,
		cols: [
			{
				header: "Month",
				value: (r) => monthLabel(`${r.key}-01`)
			},
			{
				header: "Present",
				align: "right",
				value: (r) => n(r["p"])
			},
			{
				header: "Late",
				align: "right",
				value: (r) => n(r["l"])
			},
			{
				header: "Half-day",
				align: "right",
				value: (r) => n(r["h"])
			},
			{
				header: "Absent",
				align: "right",
				value: (r) => n(r["a"])
			},
			{
				header: "Attendance rate",
				align: "right",
				value: (r) => Math.round(n(r["rate"]) * 10) / 10,
				cell: (r) => pct(r["rate"])
			}
		]
	});
}
var DEFS = [
	{
		id: "supplier-purchases",
		group: "Procurement",
		title: "Supplier-wise purchases",
		module: "procurement",
		C: SupplierPurchases
	},
	{
		id: "commodity-purchases",
		group: "Procurement",
		title: "Commodity-wise purchases",
		module: "procurement",
		C: CommodityPurchases
	},
	{
		id: "daily-purchases",
		group: "Procurement",
		title: "Daily purchase quantities",
		module: "procurement",
		C: DailyPurchases
	},
	{
		id: "monthly-procurement",
		group: "Procurement",
		title: "Monthly procurement expenses",
		module: "procurement",
		C: MonthlyProcurement
	},
	{
		id: "current-stock",
		group: "Inventory",
		title: "Current stock & valuation",
		module: "inventory",
		C: CurrentStock
	},
	{
		id: "stock-movement",
		group: "Inventory",
		title: "Stock movement",
		module: "inventory",
		C: StockMovement
	},
	{
		id: "batch-stock",
		group: "Inventory",
		title: "Batch-wise stock",
		module: "inventory",
		C: BatchStock
	},
	{
		id: "wastage",
		group: "Inventory",
		title: "Wastage",
		module: "inventory",
		C: Wastage
	},
	{
		id: "yield",
		group: "Inventory",
		title: "Processing yield",
		module: "processing",
		C: Yield
	},
	{
		id: "country-exports",
		group: "Exports",
		title: "Country-wise exports",
		module: "exports",
		C: CountryExports
	},
	{
		id: "commodity-exports",
		group: "Exports",
		title: "Commodity-wise exports",
		module: "exports",
		C: CommodityExports
	},
	{
		id: "monthly-exports",
		group: "Exports",
		title: "Monthly export quantities",
		module: "exports",
		C: MonthlyExports
	},
	{
		id: "profitability",
		group: "Exports",
		title: "Shipment profitability",
		module: "exports",
		C: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Profitability, {})
	},
	{
		id: "export-revenue",
		group: "Exports",
		title: "Export revenue",
		module: "accounting",
		C: ExportRevenue
	},
	{
		id: "pending-shipments",
		group: "Exports",
		title: "Pending shipments",
		module: "exports",
		C: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Profitability, { pending: true })
	},
	{
		id: "finance",
		group: "Finance",
		title: "Financial statements & aging",
		module: "accounting",
		C: FinancialStatements
	},
	{
		id: "salary",
		group: "HR",
		title: "Salary expenditure",
		module: "payroll",
		C: SalaryExpenditure
	},
	{
		id: "attendance",
		group: "HR",
		title: "Attendance",
		module: "hr",
		C: AttendanceSummary
	},
	{
		id: "leave",
		group: "HR",
		title: "Leave",
		module: "hr",
		C: LeaveReport
	},
	{
		id: "payroll-history",
		group: "HR",
		title: "Payroll history",
		module: "payroll",
		C: PayrollHistory
	}
];
function Reports() {
	const { r } = Route.useSearch();
	const { can } = useAccess();
	const defs = DEFS.filter((d) => can(d.module));
	const cur = defs.find((d) => d.id === r) ?? defs[0];
	const groups = [...new Set(defs.map((d) => d.group))];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Reports & business intelligence",
		description: "Every report is calculated from live records and can be exported to Excel, CSV or PDF.",
		demo: true
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-[15rem_minmax(0,1fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			className: "space-y-4 rounded-lg border bg-card p-3 shadow-card",
			"aria-label": "Reports",
			children: groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-1 px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
				children: g
			}), defs.filter((d) => d.group === g).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/reports",
				search: { r: d.id },
				className: cn("block rounded-md px-2 py-1.5 text-sm hover:bg-muted", cur?.id === d.id && "bg-accent font-medium text-accent-foreground"),
				children: d.title
			}, d.id))] }, g))
		}), cur ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: cur.title,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(cur.C, {})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "No reports available for your role."
		})]
	})] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "reports",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reports, {})
});
//#endregion
export { SplitComponent as component };
