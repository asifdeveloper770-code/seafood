import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client--I4tNu6-.mjs";
import { i as unwrap, r as rpc } from "./db-Bfzbu74W.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-D-6iHynp.mjs";
import { t as ArrowLeft } from "../_libs/lucide-react4.mjs";
import { r as Check } from "../_libs/lucide-react10.mjs";
import { t as PackageCheck } from "../_libs/lucide-react19.mjs";
import { t as Pencil } from "../_libs/lucide-react21.mjs";
import { t as Plus } from "../_libs/lucide-react22.mjs";
import { t as Trash2 } from "../_libs/lucide-react26.mjs";
import { t as X } from "../_libs/lucide-react31.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, t as Dialog } from "./dialog-B0JGVOUV.mjs";
import { t as Input } from "./input-8rrR9Z54.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { a as SelectTrigger, i as SelectItem, n as Select, o as SelectValue, r as SelectContent, t as DataTable } from "./data-table-DAANfGjB.mjs";
import { f as today, l as n, o as kg, r as date, s as money } from "./format-Cx2qdv2-.mjs";
import { a as PageHeader, c as Status, d as useData, l as useAccess, o as Panel, r as KV, u as useAction } from "./ui-C27RgPSo.mjs";
import { t as ConfirmButton } from "./confirm-DIUBhTNG.mjs";
import { l as useLookups, r as FormDialog, s as opt } from "./lookups-C6s3F14U.mjs";
import { t as Guard } from "./guard-DN0ICbtK.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-BDBqkoj-~settings-YfgjNK_S~route-JGBNsfLu~dashboard-ujR~owy9naz2+[...].mjs";
import { t as useNavigate } from "../_libs/tanstack__react-router4.mjs";
import { t as Route } from "./procurement.po._id-Dq3Kq3_Z.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/procurement.po._id-CYw2W3Nq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PurchaseOrder() {
	const { id } = Route.useParams();
	const navigate = useNavigate();
	const { can } = useAccess();
	const edit = can("procurement", "edit");
	const lk = useLookups();
	const po = useData(["po", id], () => unwrap(supabase.from("purchase_orders").select("*, supplier:suppliers(id, name, payment_terms_days), items:purchase_order_items(id, quantity_kg, rate_per_kg, received_kg, amount, grade, commodity:commodities(id, name, sku))").eq("id", id).maybeSingle()));
	const grns = useData(["po-grns", id], () => unwrap(supabase.from("goods_receipts").select("id, grn_number, receipt_date, total_cost, transport_cost, other_cost, quality_status, warehouse:warehouses(name), items:goods_receipt_items(received_kg, rejected_kg, accepted_kg, rate_per_kg, commodity:commodities(name), batch:inventory_batches(batch_number))").eq("purchase_order_id", id).order("receipt_date")));
	const status = useAction((s) => rpc("set_po_status", {
		p_po: id,
		p_status: s
	}), "Purchase order updated");
	const delPo = useAction(async () => {
		await unwrap(supabase.from("purchase_orders").delete().eq("id", id));
		navigate({ to: "/procurement" });
	}, "Draft purchase order deleted");
	const delItem = useAction((itemId) => unwrap(supabase.from("purchase_order_items").delete().eq("id", itemId)), "Line removed");
	const addItem = useAction((v) => unwrap(supabase.from("purchase_order_items").insert({
		purchase_order_id: id,
		commodity_id: String(v["commodity_id"]),
		quantity_kg: Number(v["quantity_kg"]),
		rate_per_kg: Number(v["rate_per_kg"]),
		grade: String(v["grade"] ?? "")
	})), "Line added");
	const [addOpen, setAddOpen] = (0, import_react.useState)(false);
	const [editingItem, setEditingItem] = (0, import_react.useState)(null);
	const [headerOpen, setHeaderOpen] = (0, import_react.useState)(false);
	const editItem = useAction((v) => unwrap(supabase.from("purchase_order_items").update({
		commodity_id: String(v["commodity_id"]),
		quantity_kg: Number(v["quantity_kg"]),
		rate_per_kg: Number(v["rate_per_kg"]),
		grade: String(v["grade"] ?? "")
	}).eq("id", editingItem?.id ?? "")), "Line updated");
	const editHeader = useAction((v) => unwrap(supabase.from("purchase_orders").update({
		supplier_id: String(v["supplier_id"]),
		order_date: String(v["order_date"]),
		expected_date: v["expected_date"] ?? null,
		notes: String(v["notes"] ?? "")
	}).eq("id", id)), "Purchase order updated");
	const [recvOpen, setRecvOpen] = (0, import_react.useState)(false);
	if (!po || !("id" in po)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "Purchase order not found."
	});
	const total = po.items.reduce((s, i) => s + n(i.amount), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/procurement",
				className: "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Procurement"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: `Purchase order ${po.po_number}`,
				description: po.supplier?.name,
				actions: edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					po.status === "Draft" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmButton, {
						title: "Delete this draft purchase order?",
						onConfirm: () => delPo.mutateAsync(void 0),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), " Delete draft"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => status.mutate("Approved"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }), " Approve"]
					})] }),
					(po.status === "Draft" || po.status === "Approved") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmButton, {
						title: "Cancel this purchase order?",
						onConfirm: () => status.mutateAsync("Cancelled"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), " Cancel order"]
						})
					}),
					(po.status === "Approved" || po.status === "Partially Received") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => setRecvOpen(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCheck, { className: "size-4" }), " Receive goods"]
					})
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Order details",
				actions: edit && po.status === "Draft" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					size: "sm",
					onClick: () => setHeaderOpen(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" }), " Edit"]
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV, { items: [
					["Status", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: po.status }, "s")],
					["Purchase date", date(po.order_date)],
					["Expected delivery", date(po.expected_date)],
					["Supplier", po.supplier?.name],
					["Payment terms", `${po.supplier?.payment_terms_days ?? 0} days`],
					["Order value", money(total)],
					["Notes", po.notes]
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Items",
				actions: edit && po.status === "Draft" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					variant: "outline",
					onClick: () => {
						setEditingItem(null);
						setAddOpen(true);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Add line"]
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					searchable: false,
					rows: po.items,
					rowKey: (r) => r.id,
					columns: [
						{
							header: "Commodity",
							value: (r) => r.commodity?.name
						},
						{
							header: "Grade",
							value: (r) => r.grade
						},
						{
							header: "Quantity",
							align: "right",
							value: (r) => n(r.quantity_kg),
							cell: (r) => kg(r.quantity_kg)
						},
						{
							header: "Rate / KG",
							align: "right",
							value: (r) => n(r.rate_per_kg),
							cell: (r) => money(r.rate_per_kg)
						},
						{
							header: "Amount",
							align: "right",
							value: (r) => n(r.amount),
							cell: (r) => money(r.amount)
						},
						{
							header: "Received",
							align: "right",
							value: (r) => n(r.received_kg),
							cell: (r) => kg(r.received_kg)
						},
						{
							header: "",
							value: () => "",
							cell: (r) => edit && po.status === "Draft" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									"aria-label": "Edit line",
									onClick: () => {
										setEditingItem({
											id: r.id,
											commodity_id: r.commodity?.id ?? "",
											quantity_kg: r.quantity_kg,
											rate_per_kg: r.rate_per_kg,
											grade: r.grade
										});
										setAddOpen(true);
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									"aria-label": "Remove line",
									onClick: () => delItem.mutate(r.id),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-destructive" })
								})]
							}) : null
						}
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Goods received notes",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					searchable: false,
					rows: grns.flatMap((g) => g.items.map((i, k) => ({
						...i,
						g,
						key: `${g.id}-${k}`
					}))),
					rowKey: (r) => r.key,
					emptyText: "Nothing received yet.",
					columns: [
						{
							header: "GRN",
							value: (r) => r.g.grn_number,
							className: "font-medium"
						},
						{
							header: "Date",
							value: (r) => date(r.g.receipt_date)
						},
						{
							header: "Commodity",
							value: (r) => r.commodity?.name
						},
						{
							header: "Received",
							align: "right",
							value: (r) => n(r.received_kg),
							cell: (r) => kg(r.received_kg)
						},
						{
							header: "Rejected",
							align: "right",
							value: (r) => n(r.rejected_kg),
							cell: (r) => kg(r.rejected_kg)
						},
						{
							header: "Accepted",
							align: "right",
							value: (r) => n(r.accepted_kg),
							cell: (r) => kg(r.accepted_kg)
						},
						{
							header: "Batch",
							value: (r) => r.batch?.batch_number ?? "—"
						},
						{
							header: "Warehouse",
							value: (r) => r.g.warehouse?.name
						},
						{
							header: "Transport",
							align: "right",
							value: (r) => n(r.g.transport_cost),
							cell: (r) => money(r.g.transport_cost)
						},
						{
							header: "Final cost (GRN)",
							align: "right",
							value: (r) => n(r.g.total_cost),
							cell: (r) => money(r.g.total_cost)
						}
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
				open: addOpen,
				onOpenChange: setAddOpen,
				title: editingItem ? "Edit line" : "Add line",
				fields: [
					{
						name: "commodity_id",
						label: "Commodity",
						type: "select",
						required: true,
						options: opt(lk.commodities, (c) => c.id, (c) => c.name)
					},
					{
						name: "quantity_kg",
						label: "Quantity (KG)",
						type: "number",
						required: true
					},
					{
						name: "rate_per_kg",
						label: "Rate per KG (PKR)",
						type: "number",
						required: true
					},
					{
						name: "grade",
						label: "Grade"
					}
				],
				initial: editingItem ? {
					commodity_id: editingItem.commodity_id,
					quantity_kg: editingItem.quantity_kg,
					rate_per_kg: editingItem.rate_per_kg,
					grade: editingItem.grade
				} : {
					commodity_id: "",
					quantity_kg: "",
					rate_per_kg: "",
					grade: "A"
				},
				onSubmit: (v) => editingItem ? editItem.mutateAsync(v) : addItem.mutateAsync(v)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
				open: headerOpen,
				onOpenChange: setHeaderOpen,
				title: "Edit purchase order",
				fields: [
					{
						name: "supplier_id",
						label: "Supplier",
						type: "select",
						required: true,
						options: opt(lk.suppliers, (x) => x.id, (x) => x.name)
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
					supplier_id: po.supplier_id,
					order_date: po.order_date,
					expected_date: po.expected_date ?? "",
					notes: po.notes
				},
				onSubmit: (v) => editHeader.mutateAsync(v)
			}),
			recvOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiveDialog, {
				poId: id,
				items: po.items,
				onClose: () => setRecvOpen(false),
				warehouses: lk.warehouses.filter((w) => w.active)
			})
		]
	});
}
function ReceiveDialog({ poId, items, onClose, warehouses }) {
	const open = items.filter((i) => n(i.received_kg) < n(i.quantity_kg));
	const [rows, setRows] = (0, import_react.useState)(open.map((i) => ({
		id: i.id,
		received: String(n(i.quantity_kg) - n(i.received_kg)),
		rejected: "0",
		grade: i.grade
	})));
	const [wh, setWh] = (0, import_react.useState)(warehouses[0]?.id ?? "");
	const [dt, setDt] = (0, import_react.useState)(today());
	const [transport, setTransport] = (0, import_react.useState)("0");
	const [other, setOther] = (0, import_react.useState)("0");
	const receive = useAction(() => rpc("receive_goods", {
		p_po: poId,
		p_warehouse: wh,
		p_date: dt,
		p_items: rows.map((r) => ({
			po_item_id: r.id,
			received_kg: Number(r.received),
			rejected_kg: Number(r.rejected),
			grade: r.grade
		})),
		p_transport: Number(transport),
		p_other: Number(other),
		p_notes: ""
	}), "Goods received: stock, supplier bill and journal entry created");
	const accepted = rows.reduce((s, r) => s + Math.max(Number(r.received) - Number(r.rejected), 0), 0);
	const goods = rows.reduce((s, r) => {
		const it = items.find((i) => i.id === r.id);
		return s + Math.max(Number(r.received) - Number(r.rejected), 0) * n(it?.rate_per_kg);
	}, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90vh] overflow-y-auto sm:max-w-3xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Receive goods (goods received note)" }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Warehouse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: wh,
								onValueChange: setWh,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									"aria-label": "Warehouse",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: warehouses.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: w.id,
									children: w.name
								}, w.id)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "rd",
								children: "Receipt date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "rd",
								type: "date",
								value: dt,
								onChange: (e) => setDt(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "tc",
								children: "Transportation cost (PKR)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "tc",
								type: "number",
								min: 0,
								value: transport,
								onChange: (e) => setTransport(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "oc",
								children: "Additional procurement expenses (PKR)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "oc",
								type: "number",
								min: 0,
								value: other,
								onChange: (e) => setOther(e.target.value)
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium",
						children: "Quality inspection at receiving"
					}), rows.map((r, i) => {
						const it = open[i];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 items-end gap-2 rounded-md border p-2 sm:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "col-span-2 sm:col-span-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium",
										children: it?.commodity?.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: ["Open: ", kg(n(it?.quantity_kg) - n(it?.received_kg))]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: `rc-${i}`,
										className: "text-xs",
										children: "Received KG"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: `rc-${i}`,
										type: "number",
										min: 0,
										value: r.received,
										onChange: (e) => setRows(rows.map((x, j) => j === i ? {
											...x,
											received: e.target.value
										} : x))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: `rj-${i}`,
										className: "text-xs",
										children: "Rejected KG"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: `rj-${i}`,
										type: "number",
										min: 0,
										value: r.rejected,
										onChange: (e) => setRows(rows.map((x, j) => j === i ? {
											...x,
											rejected: e.target.value
										} : x))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: `gr-${i}`,
										className: "text-xs",
										children: "Quality grade"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: `gr-${i}`,
										value: r.grade,
										onChange: (e) => setRows(rows.map((x, j) => j === i ? {
											...x,
											grade: e.target.value
										} : x))
									})]
								})
							]
						}, r.id);
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-md bg-muted p-3 text-sm tabular",
					children: [
						"Accepted: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: kg(accepted) }),
						" · Goods: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: money(goods) }),
						" · Final procurement cost: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: money(goods + Number(transport || 0) + Number(other || 0)) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: "Accepted stock goes into a new inventory batch; a supplier bill and balanced journal entry are created automatically."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: onClose,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: receive.isPending || !wh,
					onClick: () => receive.mutate(void 0, { onSuccess: onClose }),
					children: receive.isPending ? "Saving…" : "Record receipt"
				})] })
			]
		})
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "procurement",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PurchaseOrder, {})
});
//#endregion
export { SplitComponent as component };
