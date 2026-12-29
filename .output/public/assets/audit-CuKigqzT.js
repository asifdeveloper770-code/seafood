import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { a as supabase, d as require_react, l as require_jsx_runtime } from "./utils-DUqdwNLx.js";
import { c as useData, i as PageHeader } from "./ui-DD0MRfP-.js";
import { i as unwrap } from "./db-CTt_lIus.js";
import { t as DataTable } from "./data-table-C6P4JZh4.js";
import { t as Guard } from "./guard-_0CYJyi5.js";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, t as Dialog } from "./dialog-CENnCh11.js";
import { i as dateTime } from "./format-Cx2qdv2-.js";
//#region src/routes/_authenticated/audit.tsx?tsr-split=component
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
