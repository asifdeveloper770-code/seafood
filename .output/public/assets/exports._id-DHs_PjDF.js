import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { a as supabase, d as require_react, i as toast, l as require_jsx_runtime, t as cn } from "./utils-DUqdwNLx.js";
import { t as Link } from "./link-Ex2TWnb0.js";
import { t as useNavigate } from "./useNavigate-BKJouCC7.js";
import { a as Panel, c as useData, d as useAccess, i as PageHeader, n as KV, o as Status, s as useAction } from "./ui-DD0MRfP-.js";
import { a as uploadDocument, i as unwrap, n as openDocument, r as rpc } from "./db-CTt_lIus.js";
import { c as Route } from "./index-Djog5RYD.js";
import { L as createLucideIcon } from "./dist-Cm_wjukO.js";
import { t as ArrowLeft } from "./arrow-left-DCCjePEM.js";
import { O as Circle } from "./dropdown-menu-VNXQtvAd.js";
import { c as SelectItem, l as SelectTrigger, o as Select, p as FileText, r as exportDocumentPdf, s as SelectContent, t as DataTable, u as SelectValue } from "./data-table-C6P4JZh4.js";
import { t as CircleCheck } from "./circle-check-XOI2vzeX.js";
import { t as FileDown } from "./file-down-D6KSqL7H.js";
import { n as Pencil, t as ConfirmButton } from "./confirm-D-dV28ND.js";
import { t as Plus } from "./plus-rYuOYiMw.js";
import { t as Receipt } from "./receipt-BuB1CC-9.js";
import { t as Guard } from "./guard-_0CYJyi5.js";
import { t as Trash2 } from "./trash-2-CDdywH_z.js";
import { t as Undo2 } from "./undo-2-BndItKq5.js";
import { t as Upload } from "./upload-B9JN-QVv.js";
import { u as X } from "./dist-CbFI1a34.js";
import { t as Button } from "./button-D5Z5VzgK.js";
import { a as fc, d as pct, f as today, i as dateTime, l as n, o as kg, r as date, s as money } from "./format-Cx2qdv2-.js";
import { a as useLookups, i as strOpts, n as EXPORT_STATUSES, o as FormDialog, r as opt, t as DOC_TYPES } from "./lookups-K1HwQtw8.js";
import { t as PayButton } from "./payments-EehfF_El.js";
import { n as batchesQuery } from "./inventory-shared-Bj6kXQWw.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var PackagePlus = createLucideIcon("package-plus", [
	["path", {
		d: "M16 16h6",
		key: "100bgy"
	}],
	["path", {
		d: "M19 13v6",
		key: "85cyf1"
	}],
	["path", {
		d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",
		key: "e7tb2h"
	}],
	["path", {
		d: "m7.5 4.27 9 5.15",
		key: "1c824w"
	}],
	["polyline", {
		points: "3.29 7 12 12 20.71 7",
		key: "ousv84"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "22",
		y2: "12",
		key: "a4e8g8"
	}]
]);
//#endregion
//#region src/routes/_authenticated/exports.$id.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FLOW = EXPORT_STATUSES.filter((s) => s !== "Cancelled");
function ExportOrder() {
	const { id } = Route.useParams();
	const navigate = useNavigate();
	const { can } = useAccess();
	const edit = can("exports", "edit");
	const lk = useLookups();
	const o = useData(["export", id], () => unwrap(supabase.from("export_orders").select("*, customer:customers(id, company_name, contact_person, email, phone, address, payment_terms_days), country:countries(id, name), items:export_order_items(id, quantity_kg, price_per_kg, amount, grade, packaging, commodity:commodities(id, name, sku, category), allocations:stock_allocations(id, quantity_kg, status, batch:inventory_batches(id, batch_number, unit_cost, warehouse:warehouses(name))))").eq("id", id).maybeSingle()));
	const ship = useData(["shipment", id], () => unwrap(supabase.from("shipments").select("*").eq("export_order_id", id).maybeSingle()));
	const events = useData(["events", id], () => unwrap(supabase.from("shipment_events").select("*").eq("export_order_id", id).order("event_time")));
	const docs = useData(["docs", id], () => unwrap(supabase.from("shipment_documents").select("*").eq("export_order_id", id).order("uploaded_at")));
	const required = useData(["required-docs", id], () => rpc("required_documents", { p_order: id }));
	const expenses = useData(["ship-exp", id], () => unwrap(supabase.from("shipment_expenses").select("*").eq("export_order_id", id).order("expense_date")));
	const profit = useData(["profit", id], () => unwrap(supabase.from("v_export_profitability").select("*").eq("export_order_id", id).maybeSingle()));
	const invoices = useData(["order-invoices", id], () => unwrap(supabase.from("invoices").select("id, invoice_number, invoice_date, due_date, total, paid, status, currency_code, exchange_rate, type").eq("export_order_id", id)));
	const trips = useData(["order-trips", id], () => unwrap(supabase.from("transport_trips").select("id, trip_number, trip_date, pickup_location, dropoff_location, cost, status").eq("export_order_id", id)));
	const company = useData(["company-full"], () => unwrap(supabase.from("company_settings").select("*").maybeSingle()));
	const [statusOpen, setStatusOpen] = (0, import_react.useState)(false);
	const [editOpen, setEditOpen] = (0, import_react.useState)(false);
	const [shipOpen, setShipOpen] = (0, import_react.useState)(false);
	const [itemOpen, setItemOpen] = (0, import_react.useState)(false);
	const [allocItem, setAllocItem] = (0, import_react.useState)(null);
	const [expOpen, setExpOpen] = (0, import_react.useState)(false);
	const [invOpen, setInvOpen] = (0, import_react.useState)(false);
	const setStatus = useAction((v) => rpc("set_export_status", {
		p_order: id,
		p_status: v["status"],
		p_note: v["note"] ?? "",
		p_time: (/* @__PURE__ */ new Date(`${String(v["date"])}T${(/* @__PURE__ */ new Date()).toTimeString().slice(0, 8)}`)).toISOString()
	}), "Shipment status updated");
	const saveHeader = useAction((v) => unwrap(supabase.from("export_orders").update({
		destination_country_id: v["destination_country_id"] || null,
		currency_code: String(v["currency_code"]),
		exchange_rate: Number(v["exchange_rate"]),
		payment_terms: String(v["payment_terms"]),
		notes: String(v["notes"])
	}).eq("id", id)), "Order updated");
	const saveShip = useAction((v) => unwrap(supabase.from("shipments").update(v).eq("export_order_id", id)), "Shipment details saved");
	const addItem = useAction((v) => unwrap(supabase.from("export_order_items").insert({
		export_order_id: id,
		commodity_id: String(v["commodity_id"]),
		quantity_kg: Number(v["quantity_kg"]),
		price_per_kg: Number(v["price_per_kg"]),
		grade: String(v["grade"]),
		packaging: String(v["packaging"])
	})), "Line added");
	const delItem = useAction((itemId) => unwrap(supabase.from("export_order_items").delete().eq("id", itemId)), "Line removed");
	const release = useAction((allocId) => rpc("release_allocation", { p_alloc: allocId }), "Allocation released back to free stock");
	const delOrder = useAction(async () => {
		await unwrap(supabase.from("export_orders").delete().eq("id", id));
		navigate({ to: "/exports" });
	}, "Draft order deleted");
	const addExp = useAction((v) => rpc("add_shipment_expense", {
		p_order: id,
		p_category: v["category"],
		p_description: v["description"],
		p_amount: v["amount"],
		p_date: v["date"],
		p_bank: v["bank"]
	}), "Expense recorded and posted");
	const genInv = useAction((v) => rpc("generate_export_invoice", {
		p_order: id,
		p_date: v["date"],
		p_due: v["due"] || null
	}), "Export invoice generated and revenue posted");
	const delDoc = useAction(async (d) => {
		if (d.file_path) await supabase.storage.from("documents").remove([d.file_path]);
		await unwrap(supabase.from("shipment_documents").delete().eq("id", d.id));
	}, "Document removed");
	if (!o || !("id" in o)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "Export order not found."
	});
	const s = ship && "id" in ship ? ship : null;
	const p = profit && "export_order_id" in profit ? profit : null;
	const locked = o.dispatched_at != null || o.status === "Cancelled" || o.status === "Completed";
	const itemsEditable = edit && (o.status === "Draft" || o.status === "Order Confirmed");
	const curIdx = FLOW.indexOf(o.status);
	const nextStatuses = FLOW.slice(curIdx + 1);
	const total = o.items.reduce((a, i) => a + n(i.amount), 0);
	const invoice = invoices.find((i) => i.status !== "Void");
	const docTypes = new Set(docs.map((d) => d.doc_type));
	const allocItemRow = o.items.find((i) => i.id === allocItem);
	async function invoicePdf() {
		if (!invoice || !o || !("id" in o)) return;
		const c = company && "name" in company ? company : null;
		await exportDocumentPdf({
			title: "Commercial invoice",
			number: invoice.invoice_number,
			company: {
				name: c?.name ?? "",
				address: c?.address ?? "",
				phone: c?.phone ?? "",
				email: c?.email ?? ""
			},
			partyTitle: "Bill to",
			partyLines: [
				o.customer?.company_name ?? "",
				o.customer?.contact_person ?? "",
				o.customer?.address ?? "",
				o.country?.name ?? ""
			],
			meta: [
				["Invoice date", date(invoice.invoice_date)],
				["Due date", date(invoice.due_date)],
				["Order", o.order_number],
				["Shipment", s?.shipment_ref ?? ""],
				["Port of loading", s?.export_port ?? ""],
				["Destination", s?.destination_port ?? ""],
				["AWB / B/L", s?.awb_bl_no ?? ""]
			],
			table: {
				head: [
					"Commodity",
					"Grade",
					"Packaging",
					"Quantity (KG)",
					`Price/KG (${invoice.currency_code})`,
					`Amount (${invoice.currency_code})`
				],
				body: o.items.map((i) => [
					i.commodity?.name ?? "",
					i.grade,
					i.packaging,
					n(i.quantity_kg).toLocaleString(),
					n(i.price_per_kg).toFixed(2),
					n(i.amount).toLocaleString("en-US", { minimumFractionDigits: 2 })
				])
			},
			totals: [
				["Total", fc(invoice.total, invoice.currency_code)],
				["Paid", fc(invoice.paid, invoice.currency_code)],
				["Balance due", fc(n(invoice.total) - n(invoice.paid), invoice.currency_code)]
			],
			footer: `${o.payment_terms} · Exchange rate at invoice: 1 ${invoice.currency_code} = ${invoice.exchange_rate} PKR`
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/exports",
				className: "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Exports"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: `Export order ${o.order_number}`,
				description: `${o.customer?.company_name ?? ""} · ${o.country?.name ?? ""} · ${s?.shipment_ref ?? ""}`,
				demo: true,
				actions: edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					o.status === "Draft" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmButton, {
						title: "Delete this draft order?",
						onConfirm: () => delOrder.mutateAsync(void 0),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), " Delete draft"]
						})
					}),
					!o.dispatched_at && o.status !== "Cancelled" && o.status !== "Completed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmButton, {
						title: "Cancel this export order?",
						description: "Reserved stock is released back to inventory.",
						onConfirm: () => setStatus.mutateAsync({
							status: "Cancelled",
							date: today(),
							note: "Order cancelled"
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), " Cancel order"]
						})
					}),
					!invoice && o.status !== "Draft" && o.status !== "Cancelled" && (can("accounting", "edit") || edit) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						onClick: () => setInvOpen(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "size-4" }), " Generate invoice"]
					}),
					nextStatuses.length > 0 && o.status !== "Cancelled" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setStatusOpen(true),
						children: "Update status"
					})
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-1 overflow-x-auto pb-1",
				children: FLOW.map((st, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-24 flex-1 flex-col items-center gap-1 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("h-1.5 w-full rounded-full", o.status === "Cancelled" ? "bg-destructive/30" : i <= curIdx ? "bg-teal" : "bg-muted") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("text-[10px] leading-tight", i === curIdx ? "font-semibold text-foreground" : "text-muted-foreground"),
						children: st
					})]
				}, st))
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 xl:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 xl:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
							title: "Order",
							actions: edit && !locked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => setEditOpen(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" }), " Edit"]
							}),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV, { items: [
								["Status", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: o.status }, "s")],
								["Order date", date(o.order_date)],
								["Buyer", o.customer?.company_name],
								["Destination country", o.country?.name],
								["Currency", o.currency_code],
								["Exchange rate", `1 ${o.currency_code} = ${o.exchange_rate} PKR`],
								["Total invoice value", fc(total, o.currency_code)],
								["Value in PKR", money(total * n(o.exchange_rate))],
								["Payment terms", o.payment_terms],
								["Notes", o.notes]
							] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
							title: "Shipment",
							actions: edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => setShipOpen(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" }), " Edit"]
							}),
							children: s && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV, { items: [
								["Shipment reference", s.shipment_ref],
								["Shipping method", s.shipping_method],
								["Export port", s.export_port],
								["Destination port", s.destination_port],
								["Freight forwarder", s.freight_forwarder],
								["Shipping company", s.shipping_company],
								["Container", s.container_no],
								["AWB / Bill of lading", s.awb_bl_no],
								["Packaging", s.packaging_info],
								["Expected departure", date(s.etd)],
								["Expected arrival", date(s.eta)],
								["Export date", date(s.export_date)],
								["Delivered", date(s.delivered_date)]
							] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
							title: "Commodities and stock allocation",
							actions: itemsEditable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => setItemOpen(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Add line"]
							}),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [o.items.map((i) => {
									const reserved = i.allocations.filter((a) => a.status !== "Released").reduce((a, x) => a + n(x.quantity_kg), 0);
									const canAlloc = edit && !locked && o.status !== "Draft" && reserved < n(i.quantity_kg);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-md border",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 p-3 sm:flex",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "font-medium",
													children: [
														i.commodity?.name,
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-xs font-normal text-muted-foreground",
															children: [
																"Grade ",
																i.grade,
																" · ",
																i.packaging
															]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-muted-foreground tabular",
													children: [
														kg(i.quantity_kg),
														" × ",
														o.currency_code,
														" ",
														n(i.price_per_kg).toFixed(2),
														" = ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
															className: "text-foreground",
															children: fc(i.amount, o.currency_code)
														})
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex shrink-0 items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: cn("text-xs font-medium tabular", reserved >= n(i.quantity_kg) ? "text-success" : "text-warning-foreground"),
														children: [
															kg(reserved),
															" / ",
															kg(i.quantity_kg),
															" allocated"
														]
													}),
													canAlloc && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
														size: "sm",
														variant: "outline",
														onClick: () => setAllocItem(i.id),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackagePlus, { className: "size-4" }), " Allocate"]
													}),
													itemsEditable && i.allocations.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "icon",
														variant: "ghost",
														"aria-label": "Remove line",
														onClick: () => delItem.mutate(i.id),
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-destructive" })
													})
												]
											})]
										}), i.allocations.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "border-t bg-muted/40 px-3 py-2 text-xs",
											children: i.allocations.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between py-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"Batch ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono",
														children: a.batch?.batch_number
													}),
													" · ",
													a.batch?.warehouse?.name,
													" · ",
													kg(a.quantity_kg),
													" · cost ",
													money(n(a.quantity_kg) * n(a.batch?.unit_cost))
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: a.status }), edit && a.status === "Reserved" && !locked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
														size: "sm",
														variant: "ghost",
														className: "h-6 px-2",
														onClick: () => release.mutate(a.id),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, { className: "size-3" }), " Release"]
													})]
												})]
											}, a.id))
										})]
									}, i.id);
								}), o.status === "Draft" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Confirm the order (Update status → Order Confirmed) to start allocating stock."
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentsPanel, {
							orderId: id,
							required,
							docs,
							edit,
							docTypes,
							onDelete: (d) => delDoc.mutate(d)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
							title: "Shipment expenses",
							actions: (edit || can("accounting", "edit")) && o.status !== "Cancelled" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => setExpOpen(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Add expense"]
							}),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
								searchable: false,
								rows: expenses,
								rowKey: (r) => r.id,
								emptyText: "No shipment expenses yet.",
								columns: [
									{
										header: "Date",
										value: (r) => date(r.expense_date)
									},
									{
										header: "Category",
										value: (r) => r.category
									},
									{
										header: "Description",
										value: (r) => r.description
									},
									{
										header: "Amount",
										align: "right",
										value: (r) => n(r.amount),
										cell: (r) => money(r.amount)
									}
								]
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
							title: "Shipment profitability",
							children: p ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5 text-sm tabular",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Total export revenue",
										value: money(p.revenue_pkr),
										strong: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Procurement cost",
										value: `− ${money(p.procurement_cost)}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Processing cost",
										value: `− ${money(p.processing_cost)}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Packaging",
										value: `− ${money(p.packaging_cost)}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Transportation",
										value: `− ${money(p.transportation_cost)}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Freight",
										value: `− ${money(p.freight_cost)}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Customs & clearance",
										value: `− ${money(p.customs_cost)}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Documentation",
										value: `− ${money(p.documentation_cost)}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Other",
										value: `− ${money(p.other_cost)}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-2 border-t" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Gross shipment profit",
										value: money(p.gross_profit),
										strong: true,
										tone: n(p.gross_profit) >= 0 ? "text-success" : "text-destructive"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Profit margin",
										value: pct(p.margin_pct),
										strong: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "pt-2 text-xs text-muted-foreground",
										children: "Procurement and processing costs come from the allocated batches, so this updates as stock is allocated and expenses are added."
									})
								]
							}) : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
							title: "Invoice",
							children: invoice ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Invoice",
										value: invoice.invoice_number,
										strong: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Date / due",
										value: `${date(invoice.invoice_date)} → ${date(invoice.due_date)}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Total",
										value: fc(invoice.total, invoice.currency_code)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Received",
										value: fc(invoice.paid, invoice.currency_code)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Status",
										value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: invoice.status !== "Paid" && invoice.due_date < today() ? "Overdue" : invoice.status })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-2 pt-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => void invoicePdf(),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-4" }), " Download PDF"]
										}), can("accounting", "edit") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PayButton, { inv: invoice })]
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "No invoice yet."
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
							title: "Tracking timeline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "relative space-y-3 border-l pl-5",
								children: events.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("absolute -left-1.5 mt-1 size-3 rounded-full", e.status === "Cancelled" ? "bg-destructive" : "bg-teal") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium",
										children: e.status
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [dateTime(e.event_time), e.note ? ` · ${e.note}` : ""]
									})
								] }, e.id))
							})
						}),
						trips.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
							title: "Transport",
							children: trips.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between border-b py-1.5 text-xs last:border-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									t.trip_number,
									" · ",
									date(t.trip_date),
									" · ",
									t.dropoff_location
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2",
									children: [
										money(t.cost),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: t.status })
									]
								})]
							}, t.id))
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
				open: statusOpen,
				onOpenChange: setStatusOpen,
				title: "Update shipment status",
				description: "Moving to Stock Allocated needs full allocation; Ready for Dispatch needs all required documents; Dispatched removes stock and posts cost of goods sold.",
				fields: [
					{
						name: "status",
						label: "New status",
						type: "select",
						required: true,
						options: strOpts(nextStatuses)
					},
					{
						name: "date",
						label: "Date",
						type: "date",
						required: true
					},
					{
						name: "note",
						label: "Note",
						type: "textarea"
					}
				],
				initial: {
					status: nextStatuses[0] ?? "",
					date: today(),
					note: ""
				},
				onSubmit: (v) => setStatus.mutateAsync(v),
				submitLabel: "Update status"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
				open: editOpen,
				onOpenChange: setEditOpen,
				title: "Edit order",
				fields: [
					{
						name: "destination_country_id",
						label: "Destination country",
						type: "select",
						options: opt(lk.countries, (c) => c.id, (c) => c.name)
					},
					{
						name: "currency_code",
						label: "Currency",
						type: "select",
						options: opt(lk.currencies, (c) => c.code, (c) => c.code)
					},
					{
						name: "exchange_rate",
						label: "Exchange rate to PKR",
						type: "number"
					},
					{
						name: "payment_terms",
						label: "Payment terms"
					},
					{
						name: "notes",
						label: "Notes",
						type: "textarea"
					}
				],
				initial: {
					destination_country_id: o.destination_country_id ?? "",
					currency_code: o.currency_code,
					exchange_rate: o.exchange_rate,
					payment_terms: o.payment_terms,
					notes: o.notes
				},
				onSubmit: (v) => saveHeader.mutateAsync(v)
			}),
			s && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
				open: shipOpen,
				onOpenChange: setShipOpen,
				title: "Shipment details",
				wide: true,
				fields: [
					{
						name: "shipment_ref",
						label: "Shipment reference"
					},
					{
						name: "shipping_method",
						label: "Shipping method",
						type: "select",
						keepBlank: true,
						options: strOpts([
							"Air",
							"Sea",
							"Road"
						])
					},
					{
						name: "export_port",
						label: "Export port"
					},
					{
						name: "destination_port",
						label: "Destination port"
					},
					{
						name: "freight_forwarder",
						label: "Freight forwarder",
						type: "select",
						keepBlank: true,
						options: strOpts([...new Set([...lk.vendors.filter((v) => v.service_type === "Freight Forwarder").map((v) => v.name), s.freight_forwarder].filter(Boolean))])
					},
					{
						name: "shipping_company",
						label: "Shipping company / airline"
					},
					{
						name: "container_no",
						label: "Container number"
					},
					{
						name: "awb_bl_no",
						label: "Bill of lading / airway bill no."
					},
					{
						name: "etd",
						label: "Expected departure",
						type: "date"
					},
					{
						name: "eta",
						label: "Expected arrival",
						type: "date"
					},
					{
						name: "packaging_info",
						label: "Packaging information",
						type: "textarea"
					}
				],
				initial: {
					shipment_ref: s.shipment_ref,
					shipping_method: s.shipping_method,
					export_port: s.export_port,
					destination_port: s.destination_port,
					freight_forwarder: s.freight_forwarder,
					shipping_company: s.shipping_company,
					container_no: s.container_no,
					awb_bl_no: s.awb_bl_no,
					etd: s.etd ?? "",
					eta: s.eta ?? "",
					packaging_info: s.packaging_info
				},
				onSubmit: (v) => saveShip.mutateAsync(v)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
				open: itemOpen,
				onOpenChange: setItemOpen,
				title: "Add commodity line",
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
						name: "price_per_kg",
						label: `Price per KG (${o.currency_code})`,
						type: "number",
						required: true
					},
					{
						name: "grade",
						label: "Grade"
					},
					{
						name: "packaging",
						label: "Packaging"
					}
				],
				initial: {
					commodity_id: "",
					quantity_kg: "",
					price_per_kg: "",
					grade: "A",
					packaging: ""
				},
				onSubmit: (v) => addItem.mutateAsync(v)
			}),
			allocItemRow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AllocateDialog, {
				item: allocItemRow,
				onClose: () => setAllocItem(null)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
				open: expOpen,
				onOpenChange: setExpOpen,
				title: "Add shipment expense",
				description: "Posted to the accounts and included in shipment profitability.",
				fields: [
					{
						name: "category",
						label: "Category",
						type: "select",
						required: true,
						options: strOpts([
							"Packaging",
							"Transportation",
							"Freight",
							"Customs & Clearance",
							"Documentation",
							"Other"
						])
					},
					{
						name: "amount",
						label: "Amount (PKR)",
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
						name: "bank",
						label: "Paid from",
						type: "select",
						required: true,
						options: opt(lk.banks, (b) => b.id, (b) => b.name)
					},
					{
						name: "description",
						label: "Description",
						type: "textarea"
					}
				],
				initial: {
					category: "Freight",
					amount: "",
					date: today(),
					bank: lk.banks.find((b) => b.account_type === "Bank" && b.currency_code === "PKR")?.id ?? "",
					description: ""
				},
				onSubmit: (v) => addExp.mutateAsync(v)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
				open: invOpen,
				onOpenChange: setInvOpen,
				title: "Generate export invoice",
				description: `${fc(total, o.currency_code)} at ${o.exchange_rate} PKR = ${money(total * n(o.exchange_rate))}. Revenue and receivable are posted at this rate.`,
				fields: [{
					name: "date",
					label: "Invoice date",
					type: "date",
					required: true
				}, {
					name: "due",
					label: "Due date",
					type: "date",
					help: `Defaults to ${o.customer?.payment_terms_days ?? 30} days (buyer's terms)`
				}],
				initial: {
					date: today(),
					due: ""
				},
				onSubmit: (v) => genInv.mutateAsync(v),
				submitLabel: "Generate invoice"
			})
		]
	});
}
function Row({ label, value, strong, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn(strong && "font-semibold", tone),
			children: value
		})]
	});
}
function DocumentsPanel({ orderId, required, docs, edit, docTypes, onDelete }) {
	const input = (0, import_react.useRef)(null);
	const [type, setType] = (0, import_react.useState)(required.find((r) => !docTypes.has(r)) ?? "Other");
	const upload = useAction(async (file) => {
		const path = await uploadDocument(`shipments/${orderId}`, file);
		await unwrap(supabase.from("shipment_documents").insert({
			export_order_id: orderId,
			doc_type: type,
			file_name: file.name,
			file_path: path
		}));
	}, "Document uploaded");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		title: "Export documents",
		actions: edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: type,
					onValueChange: setType,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						className: "h-8 w-56",
						"aria-label": "Document type",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: [.../* @__PURE__ */ new Set([...required, ...DOC_TYPES])].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: d,
						children: d
					}, d)) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: input,
					type: "file",
					className: "hidden",
					"aria-label": "Upload document file",
					onChange: (e) => {
						const f = e.target.files?.[0];
						if (f) upload.mutate(f);
						e.target.value = "";
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					variant: "outline",
					disabled: upload.isPending,
					onClick: () => input.current?.click(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }),
						" ",
						upload.isPending ? "Uploading…" : "Upload"
					]
				})
			]
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-3 text-xs text-muted-foreground",
				children: "Required for this destination and commodity mix (configurable in Settings → Document requirements):"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-4 grid gap-1.5 sm:grid-cols-2",
				children: required.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-sm",
					children: [docTypes.has(r) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 text-success" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: docTypes.has(r) ? "" : "text-muted-foreground",
						children: r
					})]
				}, r))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "divide-y rounded-md border",
				children: [docs.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 px-3 py-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: d.doc_type
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "truncate text-xs text-muted-foreground",
							children: [
								d.file_name,
								" · ",
								date(d.uploaded_at)
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 gap-1",
						children: [d.file_path && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "ghost",
							onClick: () => openDocument(d.file_path ?? "").catch((e) => toast.error(e.message)),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" }), " Open"]
						}), edit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "icon",
							variant: "ghost",
							"aria-label": `Remove ${d.doc_type}`,
							onClick: () => onDelete(d),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-destructive" })
						})]
					})]
				}, d.id)), docs.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "p-3 text-sm text-muted-foreground",
					children: "No documents uploaded."
				})]
			})
		]
	});
}
function AllocateDialog({ item, onClose }) {
	const avail = useData(["batches"], batchesQuery).filter((b) => b.commodity?.id === item.commodity?.id && n(b.quantity_kg) - n(b.reserved_kg) > 0);
	const remaining = n(item.quantity_kg) - item.allocations.filter((a) => a.status !== "Released").reduce((s, a) => s + n(a.quantity_kg), 0);
	const alloc = useAction((v) => rpc("allocate_stock", {
		p_item: item.id,
		p_batch: v["batch"],
		p_qty: v["qty"]
	}), "Stock reserved for this order");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		title: `Allocate stock — ${item.commodity?.name ?? ""}`,
		description: `${kg(remaining)} still to allocate. Only free stock (not reserved for another order) is offered.`,
		fields: [{
			name: "batch",
			label: "Batch",
			type: "select",
			required: true,
			full: true,
			options: opt(avail, (b) => b.id, (b) => `${b.batch_number} · ${b.condition} · ${b.warehouse?.name} · ${kg(n(b.quantity_kg) - n(b.reserved_kg))} free · ${money(b.unit_cost)}/KG`)
		}, {
			name: "qty",
			label: "Quantity (KG)",
			type: "number",
			required: true
		}],
		initial: {
			batch: avail[0]?.id ?? "",
			qty: Math.min(remaining, avail[0] ? n(avail[0].quantity_kg) - n(avail[0].reserved_kg) : remaining)
		},
		onSubmit: (v) => alloc.mutateAsync(v),
		submitLabel: "Reserve stock"
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "exports",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExportOrder, {})
});
//#endregion
export { SplitComponent as component };
