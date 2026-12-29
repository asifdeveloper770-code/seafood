import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client--I4tNu6-.mjs";
import { i as unwrap } from "./db-Bfzbu74W.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-D-6iHynp.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-B0JGVOUV.mjs";
import { t as Input } from "./input-8rrR9Z54.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { a as SelectTrigger, i as SelectItem, n as Select, o as SelectValue, r as SelectContent } from "./data-table-DAANfGjB.mjs";
import { d as useData } from "./ui-C27RgPSo.mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/radix-ui__react-switch.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/lookups-C6s3F14U.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
	className: cn("peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: cn("pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0") })
}));
Switch.displayName = Switch$1.displayName;
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var NONE = "__none";
function FormFields({ fields, values, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
		children: fields.map((f) => {
			const id = `f-${f.name}`;
			const v = values[f.name];
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("space-y-1.5", (f.full || f.type === "textarea") && "sm:col-span-2"),
				children: [f.type === "switch" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 pt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						id,
						checked: Boolean(v),
						onCheckedChange: (c) => onChange(f.name, c)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: id,
						children: f.label
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
					htmlFor: id,
					children: [f.label, f.required && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-destructive",
						children: " *"
					})]
				}), f.type === "select" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: v == null || v === "" ? (f.options ?? []).some((o) => o.value === "") ? NONE : "" : String(v),
					onValueChange: (x) => onChange(f.name, x === NONE ? "" : x),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						id,
						"aria-label": f.label,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: f.placeholder ?? "Select…" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: (f.options ?? []).map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: o.value || NONE,
						children: o.label
					}, o.value || NONE)) })]
				}) : f.type === "textarea" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id,
					value: v == null ? "" : String(v),
					onChange: (e) => onChange(f.name, e.target.value),
					rows: 3,
					placeholder: f.placeholder
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id,
					type: f.type ?? "text",
					step: f.step ?? (f.type === "number" ? "any" : void 0),
					min: f.min,
					value: v == null ? "" : String(v),
					onChange: (e) => onChange(f.name, e.target.value),
					placeholder: f.placeholder
				})] }), f.help && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: f.help
				})]
			}, f.name);
		})
	});
}
/** Casts form strings back to numbers for number fields and blanks to null. */
function cleanValues(fields, values) {
	const out = {};
	for (const f of fields) {
		const v = values[f.name];
		if (f.type === "number") out[f.name] = v === "" || v == null ? 0 : Number(v);
		else if (f.type === "switch") out[f.name] = Boolean(v);
		else if ((f.type === "date" || f.type === "select" || f.type === "time" || f.type === "month") && (v === "" || v == null)) out[f.name] = f.keepBlank ? "" : null;
		else out[f.name] = v == null ? "" : v;
	}
	return out;
}
function FormDialog({ open, onOpenChange, title, description, fields, initial, onSubmit, submitLabel = "Save", children, wide }) {
	const [values, setValues] = (0, import_react.useState)(initial);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (open) setValues(initial);
	}, [open]);
	const missing = fields.filter((f) => f.required && (values[f.name] === "" || values[f.name] == null));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: cn("max-h-[90vh] overflow-y-auto", wide ? "sm:max-w-3xl" : "sm:max-w-xl"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: title }), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: description })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: async (e) => {
					e.preventDefault();
					if (missing.length) return;
					setBusy(true);
					try {
						await onSubmit(cleanValues(fields, values));
						onOpenChange(false);
					} catch {} finally {
						setBusy(false);
					}
				},
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormFields, {
						fields,
						values,
						onChange: (k, v) => setValues((p) => ({
							...p,
							[k]: v
						}))
					}),
					children,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => onOpenChange(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: busy || missing.length > 0,
						children: busy ? "Saving…" : submitLabel
					})] })
				]
			})]
		})
	});
}
/** Shared reference lists for dropdowns. */
function useLookups() {
	return useData(["lookups"], async () => {
		const [commodities, suppliers, customers, warehouses, countries, currencies, departments, banks, accounts, methods, vendors, vehicles, drivers, grades] = await Promise.all([
			unwrap(supabase.from("commodities").select("id, name, sku, category, unit, selling_price, selling_currency, active").order("name")),
			unwrap(supabase.from("suppliers").select("id, name, code, active").order("name")),
			unwrap(supabase.from("customers").select("id, company_name, code, currency_code, country_id, payment_terms_days").order("company_name")),
			unwrap(supabase.from("warehouses").select("id, name, code, active").order("code")),
			unwrap(supabase.from("countries").select("id, name").order("name")),
			unwrap(supabase.from("currencies").select("code, name").eq("active", true).order("code")),
			unwrap(supabase.from("departments").select("id, name").order("name")),
			unwrap(supabase.from("bank_accounts").select("id, name, account_type, currency_code, account_id").eq("active", true).order("name")),
			unwrap(supabase.from("chart_of_accounts").select("id, code, name, type").eq("active", true).order("code")),
			unwrap(supabase.from("payment_methods").select("name").eq("active", true).order("name")),
			unwrap(supabase.from("transport_vendors").select("id, name, service_type").order("name")),
			unwrap(supabase.from("vehicles").select("id, registration_no, vehicle_type").order("registration_no")),
			unwrap(supabase.from("drivers").select("id, full_name").order("full_name")),
			unwrap(supabase.from("commodity_grades").select("attribute, value, sort_order").order("sort_order"))
		]);
		return {
			commodities,
			suppliers,
			customers,
			warehouses,
			countries,
			currencies,
			departments,
			banks,
			accounts,
			methods,
			vendors,
			vehicles,
			drivers,
			grades
		};
	});
}
var opt = (rows, value, label) => rows.map((r) => ({
	value: value(r),
	label: label(r)
}));
var strOpts = (xs) => xs.map((x) => ({
	value: x,
	label: x
}));
var EXPORT_STATUSES = [
	"Draft",
	"Order Confirmed",
	"Stock Allocated",
	"Processing",
	"Quality Approved",
	"Packed",
	"Documentation Pending",
	"Ready for Dispatch",
	"Dispatched",
	"In Transit",
	"Customs Clearance",
	"Delivered",
	"Completed",
	"Cancelled"
];
var DOC_TYPES = [
	"Commercial Invoice",
	"Packing List",
	"Certificate of Origin",
	"Health Certificate",
	"Phytosanitary Certificate",
	"Seafood Inspection Certificate",
	"Customs Goods Declaration",
	"Bill of Lading / Airway Bill",
	"Live Aquatic Animal Quarantine Certificate",
	"Halal Certificate",
	"Importer Registration Certificate",
	"Other"
];
//#endregion
export { Textarea as a, strOpts as c, FormFields as i, useLookups as l, EXPORT_STATUSES as n, cleanValues as o, FormDialog as r, opt as s, DOC_TYPES as t };
