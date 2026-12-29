import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-D-6iHynp.mjs";
import { t as Plus } from "../_libs/lucide-react22.mjs";
import { t as Trash2 } from "../_libs/lucide-react26.mjs";
import { t as Input } from "./input-8rrR9Z54.mjs";
import { a as SelectTrigger, i as SelectItem, n as Select, o as SelectValue, r as SelectContent } from "./data-table-DAANfGjB.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/lines-editor-BjTrkk-3.js
var import_jsx_runtime = require_jsx_runtime();
var emptyLine = () => ({
	commodity_id: "",
	quantity_kg: "",
	rate: "",
	grade: "A"
});
function LinesEditor({ lines, setLines, commodities, rateLabel, onCommodity }) {
	const upd = (i, patch) => setLines(lines.map((l, j) => j === i ? {
		...l,
		...patch
	} : l));
	const total = lines.reduce((s, l) => s + Number(l.quantity_kg || 0) * Number(l.rate || 0), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hidden grid-cols-[2fr_1fr_1fr_0.6fr_auto] gap-2 text-xs font-medium text-muted-foreground sm:grid",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Commodity" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Quantity (KG)" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rateLabel }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Grade" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-9" })
				]
			}),
			lines.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2 sm:grid-cols-[2fr_1fr_1fr_0.6fr_auto]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: l.commodity_id,
						onValueChange: (v) => upd(i, {
							commodity_id: v,
							...onCommodity && !l.rate ? { rate: onCommodity(v) } : {}
						}),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "col-span-2 sm:col-span-1",
							"aria-label": `Line ${i + 1} commodity`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select commodity" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: commodities.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: c.value,
							children: c.label
						}, c.value)) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "number",
						step: "any",
						min: 0,
						"aria-label": `Line ${i + 1} quantity`,
						placeholder: "KG",
						value: l.quantity_kg,
						onChange: (e) => upd(i, { quantity_kg: e.target.value })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "number",
						step: "any",
						min: 0,
						"aria-label": `Line ${i + 1} rate`,
						placeholder: rateLabel,
						value: l.rate,
						onChange: (e) => upd(i, { rate: e.target.value })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						"aria-label": `Line ${i + 1} grade`,
						value: l.grade,
						onChange: (e) => upd(i, { grade: e.target.value })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						size: "icon",
						"aria-label": `Remove line ${i + 1}`,
						disabled: lines.length === 1,
						onClick: () => setLines(lines.filter((_, j) => j !== i)),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
					})
				]
			}, i)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "button",
					variant: "outline",
					size: "sm",
					onClick: () => setLines([...lines, emptyLine()]),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Add line"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-sm font-medium tabular",
					children: ["Total: ", total.toLocaleString("en-US", { maximumFractionDigits: 2 })]
				})]
			})
		]
	});
}
var validLines = (lines) => lines.filter((l) => l.commodity_id && Number(l.quantity_kg) > 0);
//#endregion
export { emptyLine as n, validLines as r, LinesEditor as t };
