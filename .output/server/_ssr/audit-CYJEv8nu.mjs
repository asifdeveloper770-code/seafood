import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client--I4tNu6-.mjs";
import { i as unwrap } from "./db-Bfzbu74W.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, t as Dialog } from "./dialog-B0JGVOUV.mjs";
import { t as DataTable } from "./data-table-DAANfGjB.mjs";
import { i as dateTime } from "./format-Cx2qdv2-.mjs";
import { a as PageHeader, d as useData } from "./ui-C27RgPSo.mjs";
import { t as Guard } from "./guard-DN0ICbtK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/audit-CYJEv8nu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Audit() {
	const logs = useData(["audit"], () => unwrap(supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(1e3)));
	const users = useData(["audit-users"], () => unwrap(supabase.from("profiles").select("id, full_name, email")));
	const who = new Map(users.map((u) => [u.id, u.full_name || u.email]));
	const [open, setOpen] = (0, import_react.useState)(null);
	const label = (l) => {
		const d = l.new_data ?? l.old_data;
		return String(d?.["entry_number"] ?? d?.["invoice_number"] ?? d?.["order_number"] ?? d?.["po_number"] ?? d?.["grn_number"] ?? d?.["name"] ?? d?.["company_name"] ?? d?.["full_name"] ?? d?.["run_number"] ?? d?.["receipt_number"] ?? d?.["payment_number"] ?? l.record_id ?? "");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Audit trail",
			description: "Every change to financial, inventory, master and access records. Posted journals cannot be edited or deleted."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			rows: logs,
			rowKey: (r) => r.id,
			exportName: "audit-trail",
			onRowClick: setOpen,
			filters: [{
				label: "Area",
				options: [...new Set(logs.map((l) => l.table_name))],
				value: (r) => r.table_name
			}, {
				label: "Action",
				options: [
					"INSERT",
					"UPDATE",
					"DELETE"
				],
				value: (r) => r.action
			}],
			columns: [
				{
					header: "When",
					value: (r) => dateTime(r.created_at)
				},
				{
					header: "User",
					value: (r) => r.changed_by ? who.get(r.changed_by) ?? r.changed_by.slice(0, 8) : "System"
				},
				{
					header: "Action",
					value: (r) => r.action
				},
				{
					header: "Area",
					value: (r) => r.table_name.replace(/_/g, " ")
				},
				{
					header: "Record",
					value: (r) => label(r)
				}
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: !!open,
			onOpenChange: (o) => !o && setOpen(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "max-h-[85vh] overflow-y-auto sm:max-w-3xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: [
					open?.action,
					" · ",
					open?.table_name
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 text-xs sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-1 font-semibold",
						children: "Before"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "overflow-auto rounded bg-muted p-2",
						children: JSON.stringify(open?.old_data, null, 2) ?? "—"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-1 font-semibold",
						children: "After"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "overflow-auto rounded bg-muted p-2",
						children: JSON.stringify(open?.new_data, null, 2) ?? "—"
					})] })]
				})]
			})
		})
	] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "audit",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Audit, {})
});
//#endregion
export { SplitComponent as component };
