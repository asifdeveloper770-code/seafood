import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { a as supabase, d as require_react, l as require_jsx_runtime } from "./utils-DUqdwNLx.js";
import { c as useData, d as useAccess, i as PageHeader, o as Status, r as Kpi, s as useAction } from "./ui-DD0MRfP-.js";
import { i as unwrap, r as rpc } from "./db-CTt_lIus.js";
import { L as createLucideIcon } from "./dist-Cm_wjukO.js";
import { t as DataTable } from "./data-table-C6P4JZh4.js";
import { t as Plus } from "./plus-rYuOYiMw.js";
import { t as Guard } from "./guard-_0CYJyi5.js";
import { t as Input } from "./input-aPI4ZUQa.js";
import { t as Button } from "./button-D5Z5VzgK.js";
import { t as Checkbox } from "./checkbox-EYskQSmT.js";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, t as Dialog } from "./dialog-CENnCh11.js";
import { t as Label } from "./label-NyrdXPKg.js";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-DIa0NCCF.js";
import { d as pct, f as today, l as n, o as kg, r as date, s as money } from "./format-Cx2qdv2-.js";
import { l as Textarea, o as FormDialog, r as opt } from "./lookups-K1HwQtw8.js";
import { t as CrudTable } from "./crud-CSNLHNQi.js";
import { n as batchesQuery } from "./inventory-shared-Bj6kXQWw.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ClipboardCheck = createLucideIcon("clipboard-check", [
	["rect", {
		width: "8",
		height: "4",
		x: "8",
		y: "2",
		rx: "1",
		ry: "1",
		key: "tgr4d6"
	}],
	["path", {
		d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
		key: "116196"
	}],
	["path", {
		d: "m9 14 2 2 4-4",
		key: "df797q"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Play = createLucideIcon("play", [["path", {
	d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
	key: "10ikf1"
}]]);
//#endregion
//#region src/routes/_authenticated/processing.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Processing() {
	const { can } = useAccess();
	const edit = can("processing", "edit");
	const procs = useData(["processing"], () => unwrap(supabase.from("processing_batches").select("id, batch_number, processing_date, input_kg, output_kg, rejected_kg, wastage_kg, approved_kg, packaging_details, processing_cost, yield_pct, status, notes, source:inventory_batches!processing_batches_source_batch_id_fkey(batch_number, commodity:commodities(name)), order:export_orders(order_number), output:inventory_batches!processing_batches_output_batch_id_fkey(batch_number)").order("processing_date", { ascending: false })));
	const inspections = useData(["inspections"], () => unwrap(supabase.from("quality_inspections").select("id, inspection_number, inspection_date, inspector, status, remarks, results, processing:processing_batches(batch_number), grn:goods_receipts(grn_number)").order("inspection_date", { ascending: false })));
	const checklist = useData(["qc_checklist"], () => unwrap(supabase.from("qc_checklist_items").select("*").order("sort_order")));
	const batches = useData(["batches"], batchesQuery);
	const orders = useData(["open-orders"], () => unwrap(supabase.from("export_orders").select("id, order_number, status").not("status", "in", "(Draft,Cancelled,Completed,Delivered)").is("dispatched_at", null)));
	const [startOpen, setStartOpen] = (0, import_react.useState)(false);
	const [complete, setComplete] = (0, import_react.useState)(null);
	const [inspect, setInspect] = (0, import_react.useState)(null);
	const start = useAction((v) => rpc("start_processing", {
		p_source_batch: v["batch"],
		p_input_kg: v["input"],
		p_date: v["date"],
		p_export_order: v["order"] || null,
		p_notes: v["notes"]
	}), "Processing batch started; raw material issued from stock");
	const finish = useAction((v) => rpc("complete_processing", {
		p_id: complete?.id,
		p_output_kg: v["output"],
		p_rejected_kg: v["rejected"],
		p_packaging: v["packaging"],
		p_cost: v["cost"]
	}), "Processing completed — awaiting quality inspection");
	const done = procs.filter((p) => p.status === "Completed");
	const avgYield = done.length ? done.reduce((s, p) => s + n(p.yield_pct), 0) / done.length : 0;
	const free = batches.filter((b) => n(b.quantity_kg) - n(b.reserved_kg) > 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Processing & quality control",
			description: "Yield = final approved weight ÷ input weight × 100. Output batches stay linked to their raw-material batch.",
			demo: true,
			actions: edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setStartOpen(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Start processing batch"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "In progress",
					value: procs.filter((p) => p.status === "In Progress").length
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Awaiting QC",
					value: procs.filter((p) => p.status === "Awaiting QC").length,
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Average yield",
					value: pct(avgYield),
					tone: "teal"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Processing wastage",
					value: kg(procs.reduce((s, p) => s + n(p.wastage_kg) + n(p.rejected_kg), 0)),
					tone: "danger"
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
							children: "Processing batches"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "inspections",
							children: "Quality inspections"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "checklist",
							children: "Inspection checklist"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "batches",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: procs,
						rowKey: (r) => r.id,
						exportName: "processing-batches",
						filters: [{
							label: "Status",
							options: [
								"In Progress",
								"Awaiting QC",
								"Completed",
								"Rejected"
							],
							value: (r) => r.status
						}],
						columns: [
							{
								header: "Batch",
								value: (r) => r.batch_number,
								className: "font-medium"
							},
							{
								header: "Date",
								value: (r) => date(r.processing_date)
							},
							{
								header: "Raw material",
								value: (r) => `${r.source?.commodity?.name ?? ""} (${r.source?.batch_number ?? ""})`
							},
							{
								header: "Export order",
								value: (r) => r.order?.order_number ?? "—"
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
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: kg(r.approved_kg) })
							},
							{
								header: "Yield",
								align: "right",
								value: (r) => n(r.yield_pct),
								cell: (r) => r.status === "In Progress" ? "—" : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: n(r.yield_pct) < 70 ? "font-medium text-destructive" : "font-medium text-success",
									children: pct(r.yield_pct)
								})
							},
							{
								header: "Cost",
								align: "right",
								value: (r) => n(r.processing_cost),
								cell: (r) => money(r.processing_cost)
							},
							{
								header: "Packaging",
								value: (r) => r.packaging_details
							},
							{
								header: "Output batch",
								value: (r) => r.output?.batch_number ?? "—",
								className: "font-mono text-xs"
							},
							{
								header: "Status",
								value: (r) => r.status,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.status })
							},
							{
								header: "",
								value: () => "",
								cell: (r) => edit && (r.status === "In Progress" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => setComplete(r),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" }), " Complete"]
								}) : r.status === "Awaiting QC" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									onClick: () => setInspect(r),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "size-4" }), " Inspect"]
								}) : null)
							}
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "inspections",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: inspections,
						rowKey: (r) => r.id,
						exportName: "quality-inspections",
						filters: [{
							label: "Result",
							options: [
								"Passed",
								"Failed",
								"Pending"
							],
							value: (r) => r.status
						}],
						columns: [
							{
								header: "Inspection",
								value: (r) => r.inspection_number,
								className: "font-medium"
							},
							{
								header: "Date",
								value: (r) => date(r.inspection_date)
							},
							{
								header: "Stage",
								value: (r) => r.processing ? `Processing ${r.processing.batch_number}` : `Receiving ${r.grn?.grn_number ?? ""}`
							},
							{
								header: "Inspector",
								value: (r) => r.inspector
							},
							{
								header: "Checks passed",
								value: (r) => {
									const a = Array.isArray(r.results) ? r.results : [];
									return a.length ? `${a.filter((x) => x.pass).length}/${a.length}` : "—";
								}
							},
							{
								header: "Result",
								value: (r) => r.status,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.status })
							},
							{
								header: "Remarks",
								value: (r) => r.remarks
							}
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "checklist",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
						tableName: "qc_checklist_items",
						order: "sort_order",
						ascending: true,
						title: "Checklist item",
						canEdit: edit,
						fields: [
							{
								name: "name",
								label: "Check",
								required: true
							},
							{
								name: "sort_order",
								label: "Order",
								type: "number"
							},
							{
								name: "active",
								label: "Active",
								type: "switch"
							},
							{
								name: "description",
								label: "What to verify",
								type: "textarea"
							}
						],
						defaults: {
							name: "",
							sort_order: checklist.length + 1,
							active: true,
							description: ""
						},
						columns: [
							{
								header: "#",
								value: (r) => r.sort_order
							},
							{
								header: "Check",
								value: (r) => r.name,
								className: "font-medium"
							},
							{
								header: "What to verify",
								value: (r) => r.description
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
			open: startOpen,
			onOpenChange: setStartOpen,
			title: "Start processing batch",
			description: "Raw material is issued from the selected inventory batch.",
			fields: [
				{
					name: "batch",
					label: "Raw material batch",
					type: "select",
					required: true,
					full: true,
					options: opt(free, (b) => b.id, (b) => `${b.batch_number} · ${b.commodity?.name} · ${kg(n(b.quantity_kg) - n(b.reserved_kg))} free · ${b.warehouse?.name}`)
				},
				{
					name: "input",
					label: "Input weight (KG)",
					type: "number",
					required: true
				},
				{
					name: "date",
					label: "Processing date",
					type: "date",
					required: true
				},
				{
					name: "order",
					label: "For export order (optional)",
					type: "select",
					options: opt(orders, (o) => o.id, (o) => `${o.order_number} (${o.status})`)
				},
				{
					name: "notes",
					label: "Notes",
					type: "textarea"
				}
			],
			initial: {
				batch: "",
				input: "",
				date: today(),
				order: "",
				notes: ""
			},
			onSubmit: (v) => start.mutateAsync(v),
			submitLabel: "Start processing"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
			open: !!complete,
			onOpenChange: (o) => !o && setComplete(null),
			title: `Complete ${complete?.batch_number ?? ""}`,
			description: complete ? `Input weight ${kg(complete.input_kg)}. Wastage = input − output; approved = output − rejected.` : void 0,
			fields: [
				{
					name: "output",
					label: "Output weight (KG)",
					type: "number",
					required: true
				},
				{
					name: "rejected",
					label: "Rejected quantity (KG)",
					type: "number"
				},
				{
					name: "cost",
					label: "Processing cost (PKR)",
					type: "number"
				},
				{
					name: "packaging",
					label: "Packaging details",
					type: "textarea"
				}
			],
			initial: {
				output: "",
				rejected: 0,
				cost: 0,
				packaging: ""
			},
			onSubmit: (v) => finish.mutateAsync(v),
			submitLabel: "Complete processing"
		}),
		inspect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InspectDialog, {
			proc: inspect,
			checklist: checklist.filter((c) => c.active),
			onClose: () => setInspect(null)
		})
	] });
}
function InspectDialog({ proc, checklist, onClose }) {
	const [results, setResults] = (0, import_react.useState)(checklist.map((c) => ({
		item: c.name,
		pass: true,
		note: ""
	})));
	const [inspector, setInspector] = (0, import_react.useState)("");
	const [remarks, setRemarks] = (0, import_react.useState)("");
	const allPass = results.every((r) => r.pass);
	const submit = useAction((status) => rpc("submit_inspection", {
		p_processing_batch: proc.id,
		p_status: status,
		p_inspector: inspector,
		p_results: results,
		p_remarks: remarks,
		p_date: today()
	}), allPass ? "Inspection passed — approved stock released to inventory" : "Inspection recorded as failed — batch written off");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90vh] overflow-y-auto sm:max-w-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Quality inspection — ", proc.batch_number] }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"Approved quantity ",
						kg(proc.approved_kg),
						" · yield ",
						pct(proc.yield_pct)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2",
					children: results.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 rounded-md border p-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								id: `qc-${i}`,
								checked: r.pass,
								onCheckedChange: (c) => setResults(results.map((x, j) => j === i ? {
									...x,
									pass: c === true
								} : x))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: `qc-${i}`,
								className: "flex-1",
								children: r.item
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								"aria-label": `${r.item} note`,
								placeholder: "Note",
								className: "h-8 w-40",
								value: r.note,
								onChange: (e) => setResults(results.map((x, j) => j === i ? {
									...x,
									note: e.target.value
								} : x))
							})
						]
					}, r.item))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "insp",
						children: "Inspector"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "insp",
						value: inspector,
						onChange: (e) => setInspector(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "rem",
						children: "Remarks"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						id: "rem",
						value: remarks,
						onChange: (e) => setRemarks(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					disabled: submit.isPending || !inspector,
					onClick: () => submit.mutate("Failed", { onSuccess: onClose }),
					children: "Fail batch"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: submit.isPending || !inspector || !allPass,
					onClick: () => submit.mutate("Passed", { onSuccess: onClose }),
					children: "Approve"
				})] })
			]
		})
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "processing",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Processing, {})
});
//#endregion
export { SplitComponent as component };
