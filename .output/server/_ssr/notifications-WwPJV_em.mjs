import { t as supabase } from "./client-DSzeReva.mjs";
import { i as unwrap } from "./db-Dmn-gQeR.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-D-6iHynp.mjs";
import { n as Info, r as CheckCheck, t as OctagonAlert } from "../_libs/lucide-react9.mjs";
import { t as TriangleAlert } from "../_libs/lucide-react27.mjs";
import { t as DataTable } from "./data-table-DAANfGjB.mjs";
import { i as dateTime } from "./format-Cx2qdv2-.mjs";
import { a as PageHeader, l as useAccess, u as useAction } from "./ui-BVgrBanT.mjs";
import { t as useRouter } from "../_libs/tanstack__react-router2.mjs";
import { t as useNotifications } from "./notifications-BLhXuqOr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notifications-WwPJV_em.js
var import_jsx_runtime = require_jsx_runtime();
var LABEL = {
	low_stock: "Low inventory",
	holding_time: "Holding time",
	unusual_adjustment: "Unusual adjustment",
	supplier_payment_due: "Supplier payment",
	customer_invoice_overdue: "Overdue invoice",
	shipment_upcoming: "Upcoming shipment",
	shipment_delayed: "Delayed shipment",
	documents_pending: "Pending documents",
	quality_issue: "Quality issue",
	payroll_pending_approval: "Payroll approval",
	salary_payment_due: "Salary payment"
};
function Notifications() {
	const list = useNotifications();
	const router = useRouter();
	const { user_id } = useAccess();
	const markAll = useAction(async () => {
		const unread = list.filter((n) => !n.is_read);
		if (unread.length) await unwrap(supabase.from("notification_reads").upsert(unread.map((n) => ({
			notification_id: n.id,
			user_id
		})), { onConflict: "notification_id,user_id" }));
	}, "All alerts marked as read");
	const markOne = useAction((id) => unwrap(supabase.from("notification_reads").upsert({
		notification_id: id,
		user_id
	}, { onConflict: "notification_id,user_id" })), "Marked as read");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Notification center",
		description: "Alerts are generated from live records and filtered by your role's access and notification preferences.",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "outline",
			onClick: () => markAll.mutate(void 0),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "size-4" }), " Mark all read"]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
		rows: list,
		rowKey: (r) => r.id,
		exportName: "alerts",
		filters: [{
			label: "Type",
			options: [...new Set(list.map((n) => LABEL[n.type] ?? n.type))],
			value: (r) => LABEL[r.type] ?? r.type
		}, {
			label: "Severity",
			options: [
				"critical",
				"warning",
				"info"
			],
			value: (r) => r.severity
		}],
		onRowClick: (r) => {
			if (!r.is_read) markOne.mutate(r.id);
			router.history.push(r.link);
		},
		columns: [
			{
				header: "",
				value: (r) => r.severity,
				cell: (r) => r.severity === "critical" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OctagonAlert, { className: "size-4 text-destructive" }) : r.severity === "warning" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4 text-warning-foreground" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "size-4 text-teal" })
			},
			{
				header: "Alert",
				value: (r) => r.title,
				cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("whitespace-normal", !r.is_read && "font-semibold"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: r.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-normal text-muted-foreground",
						children: r.message
					})]
				})
			},
			{
				header: "Type",
				value: (r) => LABEL[r.type] ?? r.type
			},
			{
				header: "Raised",
				value: (r) => dateTime(r.created_at)
			},
			{
				header: "Read",
				value: (r) => r.is_read ? "Read" : "Unread"
			}
		]
	})] });
}
//#endregion
export { Notifications as component };
