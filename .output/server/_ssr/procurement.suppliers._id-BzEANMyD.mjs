import { t as supabase } from "./client--I4tNu6-.mjs";
import { i as unwrap } from "./db-Bfzbu74W.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-D-6iHynp.mjs";
import { t as ArrowLeft } from "../_libs/lucide-react4.mjs";
import { t as FileDown } from "../_libs/lucide-react16.mjs";
import { c as exportDocumentPdf, t as DataTable } from "./data-table-DAANfGjB.mjs";
import { d as pct, l as n, o as kg, r as date, s as money } from "./format-Cx2qdv2-.mjs";
import { a as PageHeader, c as Status, d as useData, i as Kpi, l as useAccess, o as Panel, r as KV } from "./ui-C27RgPSo.mjs";
import { t as Guard } from "./guard-DN0ICbtK.mjs";
import { t as PayButton } from "./payments-QsLqRCj7.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-BDBqkoj-~settings-YfgjNK_S~route-JGBNsfLu~dashboard-ujR~owy9naz2+[...].mjs";
import { t as Route } from "./procurement.suppliers._id-0lq4FW7Q.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/procurement.suppliers._id-BzEANMyD.js
var import_jsx_runtime = require_jsx_runtime();
function SupplierPage() {
	const { id } = Route.useParams();
	const { can } = useAccess();
	const s = useData(["supplier", id], () => unwrap(supabase.from("suppliers").select("*").eq("id", id).maybeSingle()));
	const bal = useData(["supplier-bal", id], () => unwrap(supabase.from("v_supplier_balances").select("*").eq("supplier_id", id).maybeSingle()));
	const bills = useData(["supplier-bills", id], () => unwrap(supabase.from("invoices").select("id, invoice_number, invoice_date, due_date, total, paid, status, currency_code, exchange_rate, type").eq("supplier_id", id).order("invoice_date")));
	const payments = useData(["supplier-payments", id], () => unwrap(supabase.from("supplier_payments").select("id, payment_number, payment_date, amount, method, reference, invoice:invoices(invoice_number)").eq("supplier_id", id).order("payment_date")));
	const company = useData(["company-full"], () => unwrap(supabase.from("company_settings").select("*").maybeSingle()));
	if (!s || !("id" in s)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "Supplier not found."
	});
	const ledger = [...bills.map((b) => ({
		key: b.id,
		date: b.invoice_date,
		ref: b.invoice_number,
		desc: "Purchase bill",
		debit: 0,
		credit: n(b.total),
		balance: 0
	})), ...payments.map((p) => ({
		key: p.id,
		date: p.payment_date,
		ref: p.payment_number,
		desc: `Payment (${p.method}) for ${p.invoice?.invoice_number ?? ""}`,
		debit: n(p.amount),
		credit: 0,
		balance: 0
	}))].sort((a, b) => a.date.localeCompare(b.date) || b.credit - a.credit);
	let run = 0;
	for (const l of ledger) {
		run += l.credit - l.debit;
		l.balance = run;
	}
	const accepted = n(bal && "accepted_kg" in bal ? bal.accepted_kg : 0);
	const rejected = n(bal && "rejected_kg" in bal ? bal.rejected_kg : 0);
	async function statement() {
		if (!s || !("id" in s)) return;
		await exportDocumentPdf({
			title: "Supplier statement",
			number: `STMT-${s.code}`,
			company: {
				name: company && "name" in company ? company.name : "SeaTrade",
				address: company && "address" in company ? company.address : "",
				phone: company && "phone" in company ? company.phone : "",
				email: company && "email" in company ? company.email : ""
			},
			partyTitle: "Supplier",
			partyLines: [
				s.name,
				s.address,
				s.phone
			],
			meta: [["Statement date", date((/* @__PURE__ */ new Date()).toISOString())], ["Payment terms", `${s.payment_terms_days} days`]],
			table: {
				head: [
					"Date",
					"Reference",
					"Description",
					"Paid",
					"Billed",
					"Balance"
				],
				body: ledger.map((l) => [
					date(l.date),
					l.ref,
					l.desc,
					l.debit ? money(l.debit) : "",
					l.credit ? money(l.credit) : "",
					money(l.balance)
				])
			},
			totals: [["Balance due", money(run)]]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/procurement",
				className: "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Procurement"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: s.name,
				description: `${s.code} · ${s.category} · ${s.location}`,
				demo: true,
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					onClick: () => void statement(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-4" }), " Statement (PDF)"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Total purchases",
						value: money(bal && "total_purchases" in bal ? bal.total_purchases : 0)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Total paid",
						value: money(bal && "total_paid" in bal ? bal.total_paid : 0)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Outstanding balance",
						value: money(run),
						tone: run > 0 ? "warning" : "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Quality acceptance",
						value: accepted + rejected ? pct(accepted / (accepted + rejected) * 100) : "—",
						sub: `${kg(accepted)} accepted · ${kg(rejected)} rejected · ${bal && "receipts" in bal ? bal.receipts : 0} deliveries`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Supplier details",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV, { items: [
					["Contact person", s.contact_person],
					["Phone", s.phone],
					["Email", s.email],
					["Address", s.address],
					["Payment terms", `${s.payment_terms_days} days`],
					["Last delivery", date(bal && "last_receipt" in bal ? bal.last_receipt : null)],
					["Notes", s.notes]
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Supplier ledger",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows: ledger,
					rowKey: (r) => r.key,
					exportName: `supplier-ledger-${s.code}`,
					columns: [
						{
							header: "Date",
							value: (r) => date(r.date)
						},
						{
							header: "Reference",
							value: (r) => r.ref,
							className: "font-medium"
						},
						{
							header: "Description",
							value: (r) => r.desc
						},
						{
							header: "Paid (Dr)",
							align: "right",
							value: (r) => r.debit,
							cell: (r) => r.debit ? money(r.debit) : ""
						},
						{
							header: "Billed (Cr)",
							align: "right",
							value: (r) => r.credit,
							cell: (r) => r.credit ? money(r.credit) : ""
						},
						{
							header: "Balance",
							align: "right",
							value: (r) => r.balance,
							cell: (r) => money(r.balance)
						}
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Bills",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows: bills,
					rowKey: (r) => r.id,
					searchable: false,
					columns: [
						{
							header: "Bill",
							value: (r) => r.invoice_number
						},
						{
							header: "Date",
							value: (r) => date(r.invoice_date)
						},
						{
							header: "Due",
							value: (r) => date(r.due_date)
						},
						{
							header: "Amount",
							align: "right",
							value: (r) => n(r.total),
							cell: (r) => money(r.total)
						},
						{
							header: "Outstanding",
							align: "right",
							value: (r) => n(r.total) - n(r.paid),
							cell: (r) => money(n(r.total) - n(r.paid))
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
			})
		]
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "procurement",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SupplierPage, {})
});
//#endregion
export { SplitComponent as component };
