import { a as supabase, l as require_jsx_runtime, t as cn } from "./utils-BXy3gMoN.js";
import { t as useRouter } from "./useRouter-D_Xf9_gk.js";
import { d as useAccess, i as PageHeader, s as useAction } from "./ui-C1Q-XUYN.js";
import { i as unwrap } from "./db-Bn6e-sDw.js";
import { L as createLucideIcon } from "./dist-CyeHULZt.js";
import { t as DataTable } from "./data-table-BXhQO_JZ.js";
import { t as TriangleAlert } from "./triangle-alert-BUffa0b7.js";
import { t as Button } from "./button-8IxZYsIb.js";
import { i as dateTime } from "./format-Cx2qdv2-.js";
import { t as useNotifications } from "./notifications-CcGR3Jer.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CheckCheck = createLucideIcon("check-check", [["path", {
	d: "M18 6 7 17l-5-5",
	key: "116fxf"
}], ["path", {
	d: "m22 10-7.5 7.5L13 16",
	key: "ke71qq"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Info = createLucideIcon("info", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M12 16v-4",
		key: "1dtifu"
	}],
	["path", {
		d: "M12 8h.01",
		key: "e9boi3"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var OctagonAlert = createLucideIcon("octagon-alert", [
	["path", {
		d: "M12 16h.01",
		key: "1drbdi"
	}],
	["path", {
		d: "M12 8v4",
		key: "1got3b"
	}],
	["path", {
		d: "M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",
		key: "1fd625"
	}]
]);
//#endregion
//#region src/routes/_authenticated/notifications.tsx?tsr-split=component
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
