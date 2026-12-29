import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client--I4tNu6-.mjs";
import { i as unwrap } from "./db-Bfzbu74W.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-D-6iHynp.mjs";
import { t as Plus } from "../_libs/lucide-react22.mjs";
import { t as DataTable } from "./data-table-DAANfGjB.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-B2zMFGs3.mjs";
import { f as today, l as n, o as kg, r as date, s as money } from "./format-Cx2qdv2-.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as PageHeader, c as Status, d as useData, i as Kpi, l as useAccess, u as useAction } from "./ui-C27RgPSo.mjs";
import { c as strOpts, l as useLookups, r as FormDialog, s as opt } from "./lookups-C6s3F14U.mjs";
import { t as CrudTable } from "./crud-CkXKbpO3.mjs";
import { t as Guard } from "./guard-DN0ICbtK.mjs";
import { t as PayButton } from "./payments-QsLqRCj7.mjs";
import { t as useNavigate } from "../_libs/tanstack__react-router4.mjs";
import { n as emptyLine, r as validLines, t as LinesEditor } from "./lines-editor-BjTrkk-3.mjs";
import { n as purchaseOrdersQuery } from "./procurement.index-DD2D3plu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/procurement.index-tIKi75CC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Procurement() {
	const { can } = useAccess();
	const edit = can("procurement", "edit");
	const navigate = useNavigate();
	const lk = useLookups();
	const balances = useData(["v_supplier_balances"], () => unwrap(supabase.from("v_supplier_balances").select("*")));
	const pos = useData(["purchase_orders"], purchaseOrdersQuery);
	const grns = useData(["goods_receipts"], () => unwrap(supabase.from("goods_receipts").select("id, grn_number, receipt_date, goods_amount, transport_cost, other_cost, total_cost, quality_status, purchase_order_id, supplier:suppliers(name), warehouse:warehouses(name), po:purchase_orders(po_number), items:goods_receipt_items(received_kg, rejected_kg, accepted_kg, rate_per_kg, commodity:commodities(name))").order("receipt_date", { ascending: false })));
	const bills = useData(["supplier_bills"], () => unwrap(supabase.from("invoices").select("id, invoice_number, invoice_date, due_date, total, paid, status, currency_code, exchange_rate, type, supplier:suppliers(name)").eq("type", "Purchase").order("invoice_date", { ascending: false })));
	const bal = new Map(balances.map((b) => [b.supplier_id, b]));
	const [poOpen, setPoOpen] = (0, import_react.useState)(false);
	const [lines, setLines] = (0, import_react.useState)([emptyLine()]);
	const createPo = useAction(async (v) => {
		const ls = validLines(lines);
		if (!ls.length) throw new Error("Add at least one commodity line with a quantity.");
		const po = await unwrap(supabase.from("purchase_orders").insert({
			supplier_id: String(v["supplier_id"]),
			order_date: String(v["order_date"]),
			expected_date: v["expected_date"] ?? null,
			notes: String(v["notes"] ?? ""),
			status: "Draft"
		}).select("id").single());
		await unwrap(supabase.from("purchase_order_items").insert(ls.map((l) => ({
			purchase_order_id: po.id,
			commodity_id: l.commodity_id,
			quantity_kg: Number(l.quantity_kg),
			rate_per_kg: Number(l.rate || 0),
			grade: l.grade
		}))));
		navigate({
			to: "/procurement/po/$id",
			params: { id: po.id }
		});
	}, "Purchase order created");
	const totalOutstanding = balances.reduce((s, b) => s + n(b.outstanding), 0);
	const openPos = pos.filter((p) => p.status === "Approved" || p.status === "Partially Received").length;
	const monthStart = today().slice(0, 8) + "01";
	const monthSpend = grns.filter((g) => g.receipt_date >= monthStart).reduce((s, g) => s + n(g.total_cost), 0);
	const recvKg = grns.reduce((s, g) => s + g.items.reduce((a, i) => a + n(i.received_kg), 0), 0);
	const rejKg = grns.reduce((s, g) => s + g.items.reduce((a, i) => a + n(i.rejected_kg), 0), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Procurement",
			description: "Supplier registration, purchase orders, goods received notes and supplier payables.",
			demo: true,
			actions: edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => {
					setLines([emptyLine()]);
					setPoOpen(true);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " New purchase order"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Open purchase orders",
					value: openPos
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Procurement this month",
					value: money(monthSpend)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Supplier payables",
					value: money(totalOutstanding),
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Rejection rate at receiving",
					value: recvKg ? `${(rejKg / recvKg * 100).toFixed(1)}%` : "—",
					sub: `${kg(rejKg)} rejected of ${kg(recvKg)}`
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "pos",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
					className: "flex-wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "pos",
							children: "Purchase orders"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "grn",
							children: "Goods received"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "bills",
							children: "Supplier bills"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "suppliers",
							children: "Suppliers"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "pos",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: pos,
						rowKey: (r) => r.id,
						exportName: "purchase-orders",
						onRowClick: (r) => void navigate({
							to: "/procurement/po/$id",
							params: { id: r.id }
						}),
						filters: [{
							label: "Status",
							options: [
								"Draft",
								"Approved",
								"Partially Received",
								"Received",
								"Cancelled"
							],
							value: (r) => r.status
						}],
						columns: [
							{
								header: "PO number",
								value: (r) => r.po_number,
								className: "font-medium"
							},
							{
								header: "Date",
								value: (r) => date(r.order_date)
							},
							{
								header: "Supplier",
								value: (r) => r.supplier?.name
							},
							{
								header: "Expected",
								value: (r) => date(r.expected_date)
							},
							{
								header: "Ordered",
								align: "right",
								value: (r) => r.items.reduce((s, i) => s + n(i.quantity_kg), 0),
								cell: (r) => kg(r.items.reduce((s, i) => s + n(i.quantity_kg), 0))
							},
							{
								header: "Received",
								align: "right",
								value: (r) => r.items.reduce((s, i) => s + n(i.received_kg), 0),
								cell: (r) => kg(r.items.reduce((s, i) => s + n(i.received_kg), 0))
							},
							{
								header: "Value",
								align: "right",
								value: (r) => r.items.reduce((s, i) => s + n(i.amount), 0),
								cell: (r) => money(r.items.reduce((s, i) => s + n(i.amount), 0))
							},
							{
								header: "Status",
								value: (r) => r.status,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.status })
							}
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "grn",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: grns,
						rowKey: (r) => r.id,
						exportName: "goods-received-notes",
						onRowClick: (r) => void navigate({
							to: "/procurement/po/$id",
							params: { id: r.purchase_order_id }
						}),
						columns: [
							{
								header: "GRN",
								value: (r) => r.grn_number,
								className: "font-medium"
							},
							{
								header: "Date",
								value: (r) => date(r.receipt_date)
							},
							{
								header: "Supplier",
								value: (r) => r.supplier?.name
							},
							{
								header: "PO",
								value: (r) => r.po?.po_number
							},
							{
								header: "Commodity",
								value: (r) => r.items.map((i) => i.commodity?.name).join(", ")
							},
							{
								header: "Purchased",
								align: "right",
								value: (r) => r.items.reduce((s, i) => s + n(i.received_kg), 0),
								cell: (r) => kg(r.items.reduce((s, i) => s + n(i.received_kg), 0))
							},
							{
								header: "Rejected",
								align: "right",
								value: (r) => r.items.reduce((s, i) => s + n(i.rejected_kg), 0),
								cell: (r) => kg(r.items.reduce((s, i) => s + n(i.rejected_kg), 0))
							},
							{
								header: "Accepted",
								align: "right",
								value: (r) => r.items.reduce((s, i) => s + n(i.accepted_kg), 0),
								cell: (r) => kg(r.items.reduce((s, i) => s + n(i.accepted_kg), 0))
							},
							{
								header: "Goods",
								align: "right",
								value: (r) => n(r.goods_amount),
								cell: (r) => money(r.goods_amount)
							},
							{
								header: "Transport + other",
								align: "right",
								value: (r) => n(r.transport_cost) + n(r.other_cost),
								cell: (r) => money(n(r.transport_cost) + n(r.other_cost))
							},
							{
								header: "Final cost",
								align: "right",
								value: (r) => n(r.total_cost),
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium",
									children: money(r.total_cost)
								})
							},
							{
								header: "Warehouse",
								value: (r) => r.warehouse?.name
							},
							{
								header: "Quality",
								value: (r) => r.quality_status,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.quality_status === "Passed" ? "Passed" : r.quality_status })
							}
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "bills",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: bills,
						rowKey: (r) => r.id,
						exportName: "supplier-bills",
						filters: [{
							label: "Status",
							options: [
								"Unpaid",
								"Partially Paid",
								"Paid"
							],
							value: (r) => r.status
						}],
						columns: [
							{
								header: "Bill",
								value: (r) => r.invoice_number,
								className: "font-medium"
							},
							{
								header: "Supplier",
								value: (r) => r.supplier?.name
							},
							{
								header: "Date",
								value: (r) => date(r.invoice_date)
							},
							{
								header: "Due",
								value: (r) => date(r.due_date),
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: r.status !== "Paid" && r.due_date < today() ? "font-medium text-destructive" : "",
									children: date(r.due_date)
								})
							},
							{
								header: "Amount",
								align: "right",
								value: (r) => n(r.total),
								cell: (r) => money(r.total)
							},
							{
								header: "Paid",
								align: "right",
								value: (r) => n(r.paid),
								cell: (r) => money(r.paid)
							},
							{
								header: "Outstanding",
								align: "right",
								value: (r) => n(r.total) - n(r.paid),
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium",
									children: money(n(r.total) - n(r.paid))
								})
							},
							{
								header: "Status",
								value: (r) => r.status,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.status })
							},
							{
								header: "",
								value: () => "",
								cell: (r) => can("accounting", "edit") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PayButton, { inv: r }) : null
							}
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "suppliers",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
						tableName: "suppliers",
						order: "code",
						ascending: true,
						title: "Supplier",
						exportName: "suppliers",
						canEdit: edit,
						canDelete: edit,
						onRowClick: (r) => void navigate({
							to: "/procurement/suppliers/$id",
							params: { id: r.id }
						}),
						filters: [{
							label: "Category",
							options: [
								"Boat Owner",
								"Collector",
								"Trader",
								"Cooperative",
								"Aquaculture Farm",
								"Fisherman"
							],
							value: (r) => r.category
						}],
						fields: [
							{
								name: "name",
								label: "Supplier name",
								required: true
							},
							{
								name: "category",
								label: "Category",
								type: "select",
								options: strOpts([
									"Boat Owner",
									"Collector",
									"Trader",
									"Cooperative",
									"Aquaculture Farm",
									"Fisherman"
								])
							},
							{
								name: "contact_person",
								label: "Contact person"
							},
							{
								name: "phone",
								label: "Phone"
							},
							{
								name: "email",
								label: "Email",
								type: "email"
							},
							{
								name: "location",
								label: "Location"
							},
							{
								name: "payment_terms_days",
								label: "Payment terms (days)",
								type: "number"
							},
							{
								name: "active",
								label: "Active",
								type: "switch"
							},
							{
								name: "address",
								label: "Address",
								type: "textarea"
							},
							{
								name: "notes",
								label: "Notes",
								type: "textarea"
							}
						],
						defaults: {
							name: "",
							category: "Boat Owner",
							contact_person: "",
							phone: "",
							email: "",
							location: "",
							payment_terms_days: 15,
							active: true,
							address: "",
							notes: ""
						},
						columns: [
							{
								header: "Code",
								value: (r) => r.code,
								className: "font-mono text-xs"
							},
							{
								header: "Supplier",
								value: (r) => r.name,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: r.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										r.contact_person,
										" · ",
										r.phone
									]
								})] })
							},
							{
								header: "Location",
								value: (r) => r.location
							},
							{
								header: "Category",
								value: (r) => r.category
							},
							{
								header: "Terms",
								value: (r) => `${r.payment_terms_days} days`
							},
							{
								header: "Purchases",
								align: "right",
								value: (r) => n(bal.get(r.id)?.total_purchases),
								cell: (r) => money(bal.get(r.id)?.total_purchases)
							},
							{
								header: "Outstanding",
								align: "right",
								value: (r) => n(bal.get(r.id)?.outstanding),
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: n(bal.get(r.id)?.outstanding) > 0 ? "font-medium text-warning-foreground" : "",
									children: money(bal.get(r.id)?.outstanding)
								})
							}
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
			open: poOpen,
			onOpenChange: setPoOpen,
			wide: true,
			title: "New purchase order",
			description: "Purchase orders start as drafts. Approve them before receiving goods.",
			fields: [
				{
					name: "supplier_id",
					label: "Supplier",
					type: "select",
					required: true,
					options: opt(lk.suppliers.filter((s) => s.active), (s) => s.id, (s) => `${s.name} (${s.code})`)
				},
				{
					name: "order_date",
					label: "Purchase date",
					type: "date",
					required: true
				},
				{
					name: "expected_date",
					label: "Expected delivery",
					type: "date"
				},
				{
					name: "notes",
					label: "Notes",
					type: "textarea"
				}
			],
			initial: {
				supplier_id: "",
				order_date: today(),
				expected_date: "",
				notes: ""
			},
			onSubmit: (v) => {
				if (!validLines(lines).length) {
					toast.error("Add at least one commodity line with a quantity.");
					return Promise.reject(/* @__PURE__ */ new Error("no lines"));
				}
				return createPo.mutateAsync(v);
			},
			submitLabel: "Create purchase order",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinesEditor, {
				lines,
				setLines,
				rateLabel: "Rate per KG (PKR)",
				commodities: opt(lk.commodities.filter((c) => c.active), (c) => c.id, (c) => c.name),
				onCommodity: () => ""
			})
		})
	] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "procurement",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Procurement, {})
});
//#endregion
export { SplitComponent as component };
