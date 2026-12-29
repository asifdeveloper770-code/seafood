import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { a as supabase, d as require_react, l as require_jsx_runtime } from "./utils-BXy3gMoN.js";
import { c as useData, d as useAccess, i as PageHeader, o as Status, r as Kpi, s as useAction } from "./ui-C1Q-XUYN.js";
import { i as unwrap, r as rpc } from "./db-Bn6e-sDw.js";
import { L as createLucideIcon } from "./dist-CyeHULZt.js";
import { t as ArrowRightLeft } from "./arrow-right-left-CM592cxL.js";
import { t as DataTable } from "./data-table-BXhQO_JZ.js";
import { t as Guard } from "./guard-CuVAat6E.js";
import { t as Button } from "./button-8IxZYsIb.js";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CmgDLysT.js";
import { f as today, l as n, o as kg, r as date, s as money } from "./format-Cx2qdv2-.js";
import { a as useLookups, i as strOpts, o as FormDialog, r as opt } from "./lookups-3FvI5Q-E.js";
import { t as CrudTable } from "./crud-DcnKTXux.js";
import { n as batchesQuery, t as TraceDialog } from "./inventory-shared-BB3blFvD.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var GitBranch = createLucideIcon("git-branch", [
	["path", {
		d: "M15 6a9 9 0 0 0-9 9V3",
		key: "1cii5b"
	}],
	["circle", {
		cx: "18",
		cy: "6",
		r: "3",
		key: "1h7g24"
	}],
	["circle", {
		cx: "6",
		cy: "18",
		r: "3",
		key: "fqmcym"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var SlidersHorizontal = createLucideIcon("sliders-horizontal", [
	["path", {
		d: "M10 5H3",
		key: "1qgfaw"
	}],
	["path", {
		d: "M12 19H3",
		key: "yhmn1j"
	}],
	["path", {
		d: "M14 3v4",
		key: "1sua03"
	}],
	["path", {
		d: "M16 17v4",
		key: "1q0r14"
	}],
	["path", {
		d: "M21 12h-9",
		key: "1o4lsq"
	}],
	["path", {
		d: "M21 19h-5",
		key: "1rlt1p"
	}],
	["path", {
		d: "M21 5h-7",
		key: "1oszz2"
	}],
	["path", {
		d: "M8 10v4",
		key: "tgpxqk"
	}],
	["path", {
		d: "M8 12H3",
		key: "a7s4jb"
	}]
]);
//#endregion
//#region src/routes/_authenticated/inventory.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Inventory() {
	const { can } = useAccess();
	const edit = can("inventory", "edit");
	const lk = useLookups();
	const batches = useData(["batches"], batchesQuery);
	const moves = useData(["movements"], () => unwrap(supabase.from("inventory_movements").select("id, movement_type, quantity_kg, unit_cost, reference_type, reason, movement_date, created_at, batch:inventory_batches(batch_number), commodity:commodities(name), warehouse:warehouses(name)").order("created_at", { ascending: false }).limit(1e3)));
	const [showEmpty, setShowEmpty] = (0, import_react.useState)(false);
	const [adjust, setAdjust] = (0, import_react.useState)(null);
	const [transfer, setTransfer] = (0, import_react.useState)(null);
	const [trace, setTrace] = (0, import_react.useState)(null);
	const doAdjust = useAction((v) => rpc("stock_adjust", {
		p_batch: adjust?.id,
		p_type: v["type"],
		p_qty: v["qty"],
		p_reason: v["reason"],
		p_date: v["date"]
	}), "Stock movement recorded and posted");
	const doTransfer = useAction((v) => rpc("stock_transfer", {
		p_batch: transfer?.id,
		p_to_warehouse: v["to"],
		p_qty: v["qty"],
		p_date: v["date"],
		p_reason: v["reason"]
	}), "Stock transferred");
	const live = batches.filter((b) => showEmpty || n(b.quantity_kg) > 0);
	const totalKg = batches.reduce((s, b) => s + n(b.quantity_kg), 0);
	const reserved = batches.reduce((s, b) => s + n(b.reserved_kg), 0);
	const value = batches.reduce((s, b) => s + n(b.quantity_kg) * n(b.unit_cost), 0);
	const soon = batches.filter((b) => n(b.quantity_kg) > 0 && b.expiry_date && b.expiry_date <= new Date(Date.now() + 1728e5).toISOString().slice(0, 10)).length;
	const whStock = /* @__PURE__ */ new Map();
	for (const b of batches) whStock.set(b.warehouse?.id ?? "", (whStock.get(b.warehouse?.id ?? "") ?? 0) + n(b.quantity_kg));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Inventory & warehouses",
			description: "Batch and lot tracking across warehouses. Stock can never go negative or be allocated twice.",
			demo: true
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Stock on hand",
					value: kg(totalKg),
					tone: "teal"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Reserved for exports",
					value: kg(reserved),
					sub: `${kg(totalKg - reserved)} free`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Stock valuation",
					value: money(value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Holding-time alerts",
					value: soon,
					tone: soon ? "warning" : "default",
					sub: "Batches at or near their limit"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "batches",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
					className: "flex-wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "batches",
							children: "Batches"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "movements",
							children: "Stock movements"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "warehouses",
							children: "Warehouses"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "batches",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: live,
						rowKey: (r) => r.id,
						exportName: "inventory-batches",
						filters: [{
							label: "Warehouse",
							options: lk.warehouses.map((w) => w.name),
							value: (r) => r.warehouse?.name
						}, {
							label: "Commodity",
							options: lk.commodities.map((c) => c.name),
							value: (r) => r.commodity?.name
						}],
						toolbar: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => setShowEmpty(!showEmpty),
							children: showEmpty ? "Hide depleted" : "Show depleted"
						}),
						columns: [
							{
								header: "Batch",
								value: (r) => r.batch_number,
								className: "font-mono text-xs"
							},
							{
								header: "Commodity",
								value: (r) => r.commodity?.name,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: r.commodity?.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										"Grade ",
										r.grade,
										" · ",
										r.condition
									]
								})] })
							},
							{
								header: "Warehouse",
								value: (r) => r.warehouse?.name
							},
							{
								header: "Source",
								value: (r) => r.supplier?.name
							},
							{
								header: "Received",
								value: (r) => date(r.received_date)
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
								header: "Free",
								align: "right",
								value: (r) => n(r.quantity_kg) - n(r.reserved_kg),
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: kg(n(r.quantity_kg) - n(r.reserved_kg)) })
							},
							{
								header: "Unit cost",
								align: "right",
								value: (r) => n(r.unit_cost),
								cell: (r) => money(r.unit_cost)
							},
							{
								header: "Value",
								align: "right",
								value: (r) => n(r.quantity_kg) * n(r.unit_cost),
								cell: (r) => money(n(r.quantity_kg) * n(r.unit_cost))
							},
							{
								header: "Holding until",
								value: (r) => date(r.expiry_date),
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: n(r.quantity_kg) > 0 && r.expiry_date && r.expiry_date < today() ? "font-medium text-destructive" : "",
									children: date(r.expiry_date)
								})
							},
							{
								header: "Status",
								value: (r) => r.status,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.status })
							},
							{
								header: "Actions",
								value: () => "",
								align: "right",
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-end gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "icon",
										"aria-label": `Trace batch ${r.batch_number}`,
										onClick: () => setTrace(r),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "size-4" })
									}), edit && n(r.quantity_kg) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "icon",
										"aria-label": `Adjust batch ${r.batch_number}`,
										onClick: () => setAdjust(r),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "size-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "icon",
										"aria-label": `Transfer batch ${r.batch_number}`,
										onClick: () => setTransfer(r),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "size-4" })
									})] })]
								})
							}
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "movements",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: moves,
						rowKey: (r) => r.id,
						exportName: "stock-movements",
						filters: [{
							label: "Type",
							options: [
								"Inward",
								"Transfer In",
								"Transfer Out",
								"Processing Out",
								"Processing In",
								"Export Dispatch",
								"Adjustment",
								"Wastage",
								"Damaged"
							],
							value: (r) => r.movement_type
						}],
						columns: [
							{
								header: "Date",
								value: (r) => date(r.movement_date)
							},
							{
								header: "Type",
								value: (r) => r.movement_type,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.movement_type })
							},
							{
								header: "Batch",
								value: (r) => r.batch?.batch_number,
								className: "font-mono text-xs"
							},
							{
								header: "Commodity",
								value: (r) => r.commodity?.name
							},
							{
								header: "Warehouse",
								value: (r) => r.warehouse?.name
							},
							{
								header: "Quantity",
								align: "right",
								value: (r) => n(r.quantity_kg),
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: n(r.quantity_kg) < 0 ? "text-destructive" : "text-success",
									children: [n(r.quantity_kg) > 0 ? "+" : "", kg(r.quantity_kg)]
								})
							},
							{
								header: "Value",
								align: "right",
								value: (r) => n(r.quantity_kg) * n(r.unit_cost),
								cell: (r) => money(Math.abs(n(r.quantity_kg) * n(r.unit_cost)))
							},
							{
								header: "Reference",
								value: (r) => r.reference_type
							},
							{
								header: "Reason",
								value: (r) => r.reason
							}
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "warehouses",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
						tableName: "warehouses",
						order: "code",
						ascending: true,
						title: "Warehouse",
						exportName: "warehouses",
						canEdit: can("settings", "edit") || edit,
						fields: [
							{
								name: "code",
								label: "Code",
								required: true
							},
							{
								name: "name",
								label: "Name",
								required: true
							},
							{
								name: "location",
								label: "Location"
							},
							{
								name: "warehouse_type",
								label: "Type",
								type: "select",
								options: strOpts([
									"Live Holding Tanks",
									"Cold Storage",
									"Processing Plant / Cold Storage",
									"Export Cold Storage",
									"Dry Store"
								])
							},
							{
								name: "capacity_kg",
								label: "Capacity (KG)",
								type: "number"
							},
							{
								name: "active",
								label: "Active",
								type: "switch"
							}
						],
						defaults: {
							code: "",
							name: "",
							location: "",
							warehouse_type: "Cold Storage",
							capacity_kg: 0,
							active: true
						},
						columns: [
							{
								header: "Code",
								value: (r) => r.code,
								className: "font-mono text-xs"
							},
							{
								header: "Warehouse",
								value: (r) => r.name
							},
							{
								header: "Location",
								value: (r) => r.location
							},
							{
								header: "Type",
								value: (r) => r.warehouse_type
							},
							{
								header: "Stock",
								align: "right",
								value: (r) => whStock.get(r.id) ?? 0,
								cell: (r) => kg(whStock.get(r.id) ?? 0)
							},
							{
								header: "Utilisation",
								align: "right",
								value: (r) => r.capacity_kg ? (whStock.get(r.id) ?? 0) / r.capacity_kg * 100 : 0,
								cell: (r) => r.capacity_kg ? `${((whStock.get(r.id) ?? 0) / r.capacity_kg * 100).toFixed(1)}%` : "—"
							},
							{
								header: "Status",
								value: (r) => r.active ? "Active" : "Inactive",
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.active ? "Active" : "Inactive" })
							}
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
			open: !!adjust,
			onOpenChange: (o) => !o && setAdjust(null),
			title: `Adjust stock — batch ${adjust?.batch_number ?? ""}`,
			description: adjust ? `${adjust.commodity?.name}: ${kg(adjust.quantity_kg)} on hand, ${kg(adjust.reserved_kg)} reserved. The value is written off (or added back) in the accounts.` : void 0,
			fields: [
				{
					name: "type",
					label: "Movement type",
					type: "select",
					required: true,
					options: strOpts([
						"Wastage",
						"Damaged",
						"Adjustment"
					])
				},
				{
					name: "qty",
					label: "Quantity (KG)",
					type: "number",
					required: true,
					help: "Wastage/Damaged: quantity removed. Adjustment: use a negative number to reduce stock, positive to add."
				},
				{
					name: "date",
					label: "Date",
					type: "date",
					required: true
				},
				{
					name: "reason",
					label: "Reason",
					type: "textarea",
					required: true
				}
			],
			initial: {
				type: "Wastage",
				qty: "",
				date: today(),
				reason: ""
			},
			onSubmit: (v) => doAdjust.mutateAsync(v),
			submitLabel: "Record movement"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
			open: !!transfer,
			onOpenChange: (o) => !o && setTransfer(null),
			title: `Transfer stock — batch ${transfer?.batch_number ?? ""}`,
			description: transfer ? `${kg(n(transfer.quantity_kg) - n(transfer.reserved_kg))} free to transfer from ${transfer.warehouse?.name}.` : void 0,
			fields: [
				{
					name: "to",
					label: "Destination warehouse",
					type: "select",
					required: true,
					options: opt(lk.warehouses.filter((w) => w.id !== transfer?.warehouse?.id && w.active), (w) => w.id, (w) => w.name)
				},
				{
					name: "qty",
					label: "Quantity (KG)",
					type: "number",
					required: true
				},
				{
					name: "date",
					label: "Date",
					type: "date",
					required: true
				},
				{
					name: "reason",
					label: "Note"
				}
			],
			initial: {
				to: "",
				qty: transfer ? n(transfer.quantity_kg) - n(transfer.reserved_kg) : "",
				date: today(),
				reason: ""
			},
			onSubmit: (v) => doTransfer.mutateAsync(v),
			submitLabel: "Transfer"
		}),
		trace && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TraceDialog, {
			batch: trace,
			onClose: () => setTrace(null)
		})
	] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "inventory",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inventory, {})
});
//#endregion
export { SplitComponent as component };
