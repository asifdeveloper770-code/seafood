import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-DSzeReva.mjs";
import { i as unwrap } from "./db-Dmn-gQeR.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-D-6iHynp.mjs";
import { t as ArrowLeft } from "../_libs/lucide-react4.mjs";
import { t as FileDown } from "../_libs/lucide-react16.mjs";
import { t as Plus } from "../_libs/lucide-react22.mjs";
import { c as exportDocumentPdf, t as DataTable } from "./data-table-DAANfGjB.mjs";
import { a as fc, d as pct, f as today, l as n, o as kg, r as date, s as money } from "./format-Cx2qdv2-.mjs";
import { a as PageHeader, c as Status, d as useData, i as Kpi, l as useAccess, o as Panel, r as KV, u as useAction } from "./ui-BVgrBanT.mjs";
import { c as strOpts, r as FormDialog } from "./lookups-tCHa6Z6P.mjs";
import { r as insertRow } from "./crud-BUxkH4Wk.mjs";
import { t as Guard } from "./guard-CgihcNVP.mjs";
import { t as PayButton } from "./payments-ClQgAX3t.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-I7r6YVIG~settings-C7GR_nnv~route-DEqmwIG2~dashboard-BOG~ke2no304+[...].mjs";
import { t as useNavigate } from "../_libs/tanstack__react-router4.mjs";
import { t as Route } from "./crm.customers._id-C4Rj4qcg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/crm.customers._id-CSI2s6Y-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CustomerPage() {
	const { id } = Route.useParams();
	const navigate = useNavigate();
	const { can } = useAccess();
	const c = useData(["customer", id], () => unwrap(supabase.from("customers").select("*, country:countries(name)").eq("id", id).maybeSingle()));
	const sum = useData(["customer-sum", id], () => unwrap(supabase.from("v_customer_summary").select("*").eq("customer_id", id).maybeSingle()));
	const orders = useData(["customer-orders", id], () => unwrap(supabase.from("v_export_profitability").select("*").eq("customer_id", id).order("order_date", { ascending: false })));
	const invoices = useData(["customer-invoices", id], () => unwrap(supabase.from("invoices").select("id, invoice_number, invoice_date, due_date, total, paid, status, currency_code, exchange_rate, type").eq("customer_id", id).order("invoice_date")));
	const payments = useData(["customer-payments", id], () => unwrap(supabase.from("customer_payments").select("id, receipt_number, payment_date, amount, currency_code, exchange_rate, amount_pkr, fx_gain_loss, method, invoice:invoices(invoice_number)").eq("customer_id", id).order("payment_date")));
	const comms = useData(["comms", id], () => unwrap(supabase.from("customer_communications").select("*").eq("customer_id", id).order("comm_date", { ascending: false })));
	const company = useData(["company-full"], () => unwrap(supabase.from("company_settings").select("*").maybeSingle()));
	const [commOpen, setCommOpen] = (0, import_react.useState)(false);
	const addComm = useAction((v) => insertRow("customer_communications", {
		...v,
		customer_id: id
	}), "Communication logged");
	if (!c || !("id" in c)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "Customer not found."
	});
	const s = sum && "customer_id" in sum ? sum : null;
	const revenue = n(s?.revenue_pkr);
	async function statement() {
		if (!c || !("id" in c)) return;
		const co = company && "name" in company ? company : null;
		const lines = [...invoices.map((i) => ({
			d: i.invoice_date,
			ref: i.invoice_number,
			desc: "Export invoice",
			dr: n(i.total),
			cr: 0
		})), ...payments.map((p) => ({
			d: p.payment_date,
			ref: p.receipt_number,
			desc: `Payment received (${p.method})`,
			dr: 0,
			cr: n(p.amount)
		}))].sort((a, b) => a.d.localeCompare(b.d));
		let bal = 0;
		await exportDocumentPdf({
			title: "Customer statement",
			number: `STMT-${c.code}`,
			company: {
				name: co?.name ?? "",
				address: co?.address ?? "",
				phone: co?.phone ?? "",
				email: co?.email ?? ""
			},
			partyTitle: "Customer",
			partyLines: [
				c.company_name,
				c.contact_person,
				c.address,
				c.country?.name ?? ""
			],
			meta: [
				["Statement date", date(today())],
				["Currency", c.currency_code],
				["Payment terms", `${c.payment_terms_days} days`]
			],
			table: {
				head: [
					"Date",
					"Reference",
					"Description",
					"Invoiced",
					"Received",
					"Balance"
				],
				body: lines.map((l) => {
					bal += l.dr - l.cr;
					return [
						date(l.d),
						l.ref,
						l.desc,
						l.dr ? l.dr.toFixed(2) : "",
						l.cr ? l.cr.toFixed(2) : "",
						bal.toFixed(2)
					];
				})
			},
			totals: [["Balance due", fc(bal, c.currency_code)]]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/crm",
				className: "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Customers"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: c.company_name,
				description: `${c.code} · ${c.category} · ${c.country?.name ?? ""}`,
				demo: true,
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					onClick: () => void statement(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-4" }), " Statement (PDF)"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3 lg:grid-cols-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Total orders",
						value: n(s?.total_orders)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Quantity purchased",
						value: kg(s?.total_kg)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Total revenue",
						value: money(revenue),
						tone: "teal"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Customer profitability",
						value: money(s?.profit_pkr),
						sub: revenue ? `${pct(n(s?.profit_pkr) / revenue * 100)} margin` : void 0,
						tone: "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Outstanding",
						value: fc(s?.outstanding_fc, c.currency_code),
						sub: `${n(s?.open_invoices)} open invoice(s) · last order ${date(s?.last_order_date)}`,
						tone: "warning"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Profile",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV, { items: [
					["Contact person", c.contact_person],
					["Email", c.email],
					["Phone", c.phone],
					["Address", c.address],
					["Payment terms", `${c.payment_terms_days} days`],
					["Billing currency", c.currency_code],
					["Preferred commodities", c.preferred_commodities],
					["Notes", c.notes]
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Purchase history",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows: orders,
					rowKey: (r) => r.export_order_id ?? "",
					exportName: `orders-${c.code}`,
					onRowClick: (r) => void navigate({
						to: "/exports/$id",
						params: { id: r.export_order_id ?? "" }
					}),
					columns: [
						{
							header: "Order",
							value: (r) => r.order_number,
							className: "font-medium"
						},
						{
							header: "Date",
							value: (r) => date(r.order_date)
						},
						{
							header: "Quantity",
							align: "right",
							value: (r) => n(r.total_kg),
							cell: (r) => kg(r.total_kg)
						},
						{
							header: "Value",
							align: "right",
							value: (r) => n(r.total_fc),
							cell: (r) => fc(r.total_fc, r.currency_code ?? "")
						},
						{
							header: "Profit",
							align: "right",
							value: (r) => n(r.gross_profit),
							cell: (r) => money(r.gross_profit)
						},
						{
							header: "Status",
							value: (r) => r.status,
							cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.status })
						}
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 xl:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Invoices",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: invoices,
						rowKey: (r) => r.id,
						searchable: false,
						columns: [
							{
								header: "Invoice",
								value: (r) => r.invoice_number
							},
							{
								header: "Due",
								value: (r) => date(r.due_date)
							},
							{
								header: "Total",
								align: "right",
								value: (r) => n(r.total),
								cell: (r) => fc(r.total, r.currency_code)
							},
							{
								header: "Outstanding",
								align: "right",
								value: (r) => n(r.total) - n(r.paid),
								cell: (r) => fc(n(r.total) - n(r.paid), r.currency_code)
							},
							{
								header: "Status",
								value: (r) => r.status,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.status !== "Paid" && r.due_date < today() ? "Overdue" : r.status })
							},
							{
								header: "",
								value: () => "",
								cell: (r) => can("accounting", "edit") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PayButton, { inv: r }) : null
							}
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Payment history",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: payments,
						rowKey: (r) => r.id,
						searchable: false,
						emptyText: "No payments yet.",
						columns: [
							{
								header: "Receipt",
								value: (r) => r.receipt_number
							},
							{
								header: "Date",
								value: (r) => date(r.payment_date)
							},
							{
								header: "Amount",
								align: "right",
								value: (r) => n(r.amount),
								cell: (r) => fc(r.amount, r.currency_code)
							},
							{
								header: "Rate",
								align: "right",
								value: (r) => n(r.exchange_rate)
							},
							{
								header: "PKR",
								align: "right",
								value: (r) => n(r.amount_pkr),
								cell: (r) => money(r.amount_pkr)
							},
							{
								header: "FX gain/(loss)",
								align: "right",
								value: (r) => n(r.fx_gain_loss),
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: n(r.fx_gain_loss) < 0 ? "text-destructive" : "text-success",
									children: money(r.fx_gain_loss)
								})
							}
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Communication history",
				actions: can("crm", "edit") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					variant: "outline",
					onClick: () => setCommOpen(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Log communication"]
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [comms.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-md border p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-medium",
							children: [
								m.subject,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-normal text-muted-foreground",
									children: [
										"· ",
										m.channel,
										" · ",
										date(m.comm_date)
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: m.summary
						})]
					}, m.id)), comms.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "No communications logged."
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
				open: commOpen,
				onOpenChange: setCommOpen,
				title: "Log communication",
				fields: [
					{
						name: "comm_date",
						label: "Date",
						type: "date",
						required: true
					},
					{
						name: "channel",
						label: "Channel",
						type: "select",
						options: strOpts([
							"Email",
							"Phone",
							"WhatsApp",
							"Video call",
							"Meeting",
							"Trade show"
						])
					},
					{
						name: "subject",
						label: "Subject",
						required: true,
						full: true
					},
					{
						name: "summary",
						label: "Summary",
						type: "textarea"
					}
				],
				initial: {
					comm_date: today(),
					channel: "Email",
					subject: "",
					summary: ""
				},
				onSubmit: (v) => addComm.mutateAsync(v)
			})
		]
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "crm",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerPage, {})
});
//#endregion
export { SplitComponent as component };
