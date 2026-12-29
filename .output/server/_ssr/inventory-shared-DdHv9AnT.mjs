import { t as supabase } from "./client--I4tNu6-.mjs";
import { i as unwrap, r as rpc } from "./db-Bfzbu74W.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, t as Dialog } from "./dialog-B0JGVOUV.mjs";
import { o as kg, r as date } from "./format-Cx2qdv2-.mjs";
import { d as useData } from "./ui-C27RgPSo.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-BDBqkoj-~settings-YfgjNK_S~route-JGBNsfLu~dashboard-ujR~owy9naz2+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/inventory-shared-DdHv9AnT.js
var import_jsx_runtime = require_jsx_runtime();
var batchesQuery = () => unwrap(supabase.from("inventory_batches").select("id, batch_number, grade, condition, received_date, expiry_date, initial_kg, quantity_kg, reserved_kg, unit_cost, status, commodity:commodities(id, name, category), warehouse:warehouses(id, name), supplier:suppliers(name)").order("received_date", { ascending: false }).order("batch_number", { ascending: false }));
function TraceDialog({ batch, onClose }) {
	const t = useData(["trace", batch.id], () => rpc("batch_trace", { p_batch: batch.id }));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90vh] overflow-y-auto sm:max-w-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Traceability — batch ", batch.batch_number] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "relative space-y-4 border-l pl-5",
				children: [
					t.origin.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -left-1.5 mt-1.5 size-3 rounded-full bg-teal" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-medium",
							children: [
								"Batch ",
								o.batch_number,
								" · ",
								o.condition,
								" · ",
								kg(o.initial_kg)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								o.processing ? `Processed in ${o.processing} (yield ${o.yield_pct ?? 0}%) · ` : "",
								o.supplier ? `Purchased from ${o.supplier}` : "",
								o.po ? ` on ${o.po}` : "",
								o.grn ? ` / ${o.grn}` : "",
								" · ",
								o.warehouse,
								" · ",
								date(o.received_date)
							]
						})
					] }, o.batch_number)),
					t.derived.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -left-1.5 mt-1.5 size-3 rounded-full bg-chart-2" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-medium",
							children: [
								"Derived batch ",
								d.batch_number,
								" · ",
								d.condition
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								kg(d.initial_kg),
								" created · ",
								kg(d.quantity_kg),
								" remaining · ",
								d.warehouse
							]
						})
					] }, d.batch_number)),
					t.exports.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -left-1.5 mt-1.5 size-3 rounded-full bg-success" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-medium",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/exports/$id",
									params: { id: e.order_id },
									className: "text-teal hover:underline",
									children: e.order_number
								}),
								" · ",
								e.customer,
								" (",
								e.country,
								")"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								kg(e.quantity_kg),
								" from batch ",
								e.batch_number,
								" · allocation ",
								e.status.toLowerCase(),
								" · order ",
								e.order_status
							]
						})
					] }, `${e.order_id}-${i}`)),
					t.exports.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-xs text-muted-foreground",
						children: "Not yet allocated to any export order."
					})
				]
			})]
		})
	});
}
//#endregion
export { batchesQuery as n, TraceDialog as t };
