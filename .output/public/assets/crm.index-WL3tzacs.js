import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { a as supabase, d as require_react, l as require_jsx_runtime } from "./utils-BXy3gMoN.js";
import { t as useNavigate } from "./useNavigate-YTUFdTmq.js";
import { c as useData, d as useAccess, i as PageHeader, r as Kpi, s as useAction } from "./ui-C1Q-XUYN.js";
import { i as unwrap } from "./db-Bn6e-sDw.js";
import { L as createLucideIcon } from "./dist-CyeHULZt.js";
import { k as ChevronRight } from "./dropdown-menu-ClQ8cT-R.js";
import { t as Plus } from "./plus-OK_bugpK.js";
import { t as Guard } from "./guard-CuVAat6E.js";
import { t as Button } from "./button-8IxZYsIb.js";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CmgDLysT.js";
import { a as fc, l as n, o as kg, r as date, s as money } from "./format-Cx2qdv2-.js";
import { a as useLookups, i as strOpts, o as FormDialog, r as opt } from "./lookups-3FvI5Q-E.js";
import { i as updateRow, r as insertRow, t as CrudTable } from "./crud-DcnKTXux.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronLeft = createLucideIcon("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]);
//#endregion
//#region src/routes/_authenticated/crm.index.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STAGES = [
	"New Inquiry",
	"Quotation Sent",
	"Negotiation",
	"Order Confirmed",
	"Processing",
	"Shipped",
	"Delivered",
	"Payment Received"
];
function Crm() {
	const { can } = useAccess();
	const edit = can("crm", "edit");
	const navigate = useNavigate();
	const lk = useLookups();
	const summary = useData(["v_customer_summary"], () => unwrap(supabase.from("v_customer_summary").select("*")));
	const inquiries = useData(["inquiries"], () => unwrap(supabase.from("inquiries").select("*").order("created_at", { ascending: false })));
	const sm = new Map(summary.map((s) => [s.customer_id, s]));
	const ctry = new Map(lk.countries.map((c) => [c.id, c.name]));
	const cust = new Map(lk.customers.map((c) => [c.id, c.company_name]));
	const com = new Map(lk.commodities.map((c) => [c.id, c.name]));
	const [inqOpen, setInqOpen] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const saveInq = useAction((v) => editing ? updateRow("inquiries", editing.id, v) : insertRow("inquiries", v), "Pipeline updated");
	const move = useAction(({ inq, dir }) => {
		const i = STAGES.indexOf(inq.stage) + dir;
		return updateRow("inquiries", inq.id, { stage: STAGES[Math.max(0, Math.min(STAGES.length - 1, i))] ?? inq.stage });
	}, "Stage updated");
	inquiries.filter((i) => !["Delivered", "Payment Received"].includes(i.stage)).reduce((s, i) => s + n(i.quantity_kg) * n(i.quoted_price), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Customers & CRM",
			description: "International seafood buyers, purchase history, receivables and sales pipeline.",
			demo: true
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Active buyers",
					value: lk.customers.length,
					tone: "teal"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Total revenue",
					value: money(summary.reduce((s, c) => s + n(c.revenue_pkr), 0))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Outstanding receivables",
					value: money(summary.reduce((s, c) => s + n(c.outstanding_pkr), 0)),
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Open pipeline opportunities",
					value: inquiries.filter((i) => !["Delivered", "Payment Received"].includes(i.stage)).length,
					sub: "Inquiries not yet delivered or paid"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "customers",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
					value: "customers",
					children: "Customers"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
					value: "pipeline",
					children: "Sales pipeline"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "customers",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
						tableName: "customers",
						order: "code",
						ascending: true,
						title: "Customer",
						exportName: "customers",
						canEdit: edit,
						onRowClick: (r) => void navigate({
							to: "/crm/customers/$id",
							params: { id: r.id }
						}),
						filters: [{
							label: "Country",
							options: lk.countries.map((c) => c.name),
							value: (r) => ctry.get(r.country_id ?? "")
						}],
						fields: [
							{
								name: "company_name",
								label: "Company name",
								required: true
							},
							{
								name: "contact_person",
								label: "Contact person"
							},
							{
								name: "email",
								label: "Email",
								type: "email"
							},
							{
								name: "phone",
								label: "Phone"
							},
							{
								name: "country_id",
								label: "Country",
								type: "select",
								options: opt(lk.countries, (c) => c.id, (c) => c.name)
							},
							{
								name: "category",
								label: "Buyer category",
								type: "select",
								options: strOpts([
									"Importer",
									"Importer / Wholesaler",
									"Distributor",
									"Retail Chain",
									"Restaurant Group",
									"Processor"
								])
							},
							{
								name: "currency_code",
								label: "Billing currency",
								type: "select",
								options: opt(lk.currencies, (c) => c.code, (c) => c.code)
							},
							{
								name: "payment_terms_days",
								label: "Payment terms (days)",
								type: "number"
							},
							{
								name: "preferred_commodities",
								label: "Preferred commodities",
								full: true
							},
							{
								name: "address",
								label: "Address",
								type: "textarea"
							},
							{
								name: "notes",
								label: "Customer notes",
								type: "textarea"
							},
							{
								name: "active",
								label: "Active",
								type: "switch"
							}
						],
						defaults: {
							company_name: "",
							contact_person: "",
							email: "",
							phone: "",
							country_id: "",
							category: "Importer",
							currency_code: "USD",
							payment_terms_days: 30,
							preferred_commodities: "",
							address: "",
							notes: "",
							active: true
						},
						columns: [
							{
								header: "Code",
								value: (r) => r.code,
								className: "font-mono text-xs"
							},
							{
								header: "Company",
								value: (r) => r.company_name,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: r.company_name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										r.contact_person,
										" · ",
										r.email
									]
								})] })
							},
							{
								header: "Country",
								value: (r) => ctry.get(r.country_id ?? "")
							},
							{
								header: "Category",
								value: (r) => r.category
							},
							{
								header: "Orders",
								align: "right",
								value: (r) => n(sm.get(r.id)?.total_orders)
							},
							{
								header: "Quantity",
								align: "right",
								value: (r) => n(sm.get(r.id)?.total_kg),
								cell: (r) => kg(sm.get(r.id)?.total_kg)
							},
							{
								header: "Revenue",
								align: "right",
								value: (r) => n(sm.get(r.id)?.revenue_pkr),
								cell: (r) => money(sm.get(r.id)?.revenue_pkr)
							},
							{
								header: "Outstanding",
								align: "right",
								value: (r) => n(sm.get(r.id)?.outstanding_fc),
								cell: (r) => n(sm.get(r.id)?.outstanding_fc) > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-warning-foreground",
									children: fc(sm.get(r.id)?.outstanding_fc, r.currency_code)
								}) : "—"
							},
							{
								header: "Last order",
								value: (r) => date(sm.get(r.id)?.last_order_date)
							}
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "pipeline",
					className: "mt-4",
					children: [edit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-3 flex justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							onClick: () => {
								setEditing(null);
								setInqOpen(true);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " New inquiry"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 overflow-x-auto pb-2 md:grid-cols-4 2xl:grid-cols-8",
						children: STAGES.map((st) => {
							const items = inquiries.filter((i) => i.stage === st);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-52 rounded-lg border bg-muted/40 p-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-2 flex items-center justify-between px-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
										children: st
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded bg-card px-1.5 text-xs",
										children: items.length
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2",
									children: items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-md border bg-card p-2.5 shadow-card",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "text-left text-sm font-medium hover:underline",
												onClick: () => {
													if (edit) {
														setEditing(i);
														setInqOpen(true);
													}
												},
												children: i.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: cust.get(i.customer_id)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1 text-xs tabular",
												children: [
													kg(i.quantity_kg),
													" ",
													i.commodity_id ? `· ${com.get(i.commodity_id)}` : ""
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs tabular",
												children: [
													i.currency_code,
													" ",
													n(i.quoted_price).toFixed(2),
													"/KG"
												]
											}),
											edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-2 flex justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "icon",
													variant: "ghost",
													className: "size-6",
													"aria-label": "Move back",
													disabled: st === STAGES[0],
													onClick: () => move.mutate({
														inq: i,
														dir: -1
													}),
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-3" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "icon",
													variant: "ghost",
													className: "size-6",
													"aria-label": "Move forward",
													disabled: st === STAGES[STAGES.length - 1],
													onClick: () => move.mutate({
														inq: i,
														dir: 1
													}),
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-3" })
												})]
											})
										]
									}, i.id))
								})]
							}, st);
						})
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
			open: inqOpen,
			onOpenChange: setInqOpen,
			title: editing ? "Edit inquiry" : "New inquiry",
			fields: [
				{
					name: "title",
					label: "Title",
					required: true,
					full: true
				},
				{
					name: "customer_id",
					label: "Customer",
					type: "select",
					required: true,
					options: opt(lk.customers, (c) => c.id, (c) => c.company_name)
				},
				{
					name: "commodity_id",
					label: "Commodity",
					type: "select",
					options: opt(lk.commodities, (c) => c.id, (c) => c.name)
				},
				{
					name: "quantity_kg",
					label: "Quantity (KG)",
					type: "number"
				},
				{
					name: "quoted_price",
					label: "Quoted price per KG",
					type: "number"
				},
				{
					name: "currency_code",
					label: "Currency",
					type: "select",
					options: opt(lk.currencies, (c) => c.code, (c) => c.code)
				},
				{
					name: "stage",
					label: "Stage",
					type: "select",
					options: strOpts(STAGES)
				},
				{
					name: "expected_close",
					label: "Expected close",
					type: "date"
				},
				{
					name: "notes",
					label: "Notes",
					type: "textarea"
				}
			],
			initial: editing ? {
				title: editing.title,
				customer_id: editing.customer_id,
				commodity_id: editing.commodity_id ?? "",
				quantity_kg: editing.quantity_kg,
				quoted_price: editing.quoted_price,
				currency_code: editing.currency_code,
				stage: editing.stage,
				expected_close: editing.expected_close ?? "",
				notes: editing.notes
			} : {
				title: "",
				customer_id: "",
				commodity_id: "",
				quantity_kg: 0,
				quoted_price: 0,
				currency_code: "USD",
				stage: "New Inquiry",
				expected_close: "",
				notes: ""
			},
			onSubmit: (v) => saveInq.mutateAsync(v)
		})
	] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "crm",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crm, {})
});
//#endregion
export { SplitComponent as component };
