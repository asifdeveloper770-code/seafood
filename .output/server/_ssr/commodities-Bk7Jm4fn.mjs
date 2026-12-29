import { t as supabase } from "./client-DSzeReva.mjs";
import { i as unwrap } from "./db-Dmn-gQeR.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-B2zMFGs3.mjs";
import { l as n, o as kg, s as money, t as amt } from "./format-Cx2qdv2-.mjs";
import { a as PageHeader, c as Status, d as useData, l as useAccess } from "./ui-BVgrBanT.mjs";
import { c as strOpts, l as useLookups } from "./lookups-tCHa6Z6P.mjs";
import { t as CrudTable } from "./crud-BUxkH4Wk.mjs";
import { t as Guard } from "./guard-CgihcNVP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/commodities-Bk7Jm4fn.js
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	"Crab",
	"Lobster",
	"Shrimp",
	"Prawn",
	"Other Seafood"
];
function Commodities() {
	const { can } = useAccess();
	const edit = can("commodities", "edit");
	const lk = useLookups();
	const stock = useData(["v_commodity_stock"], () => unwrap(supabase.from("v_commodity_stock").select("*")));
	const units = useData(["units"], () => unwrap(supabase.from("units").select("abbreviation").order("name")));
	const byId = new Map(stock.map((s) => [s.commodity_id, s]));
	const gradeOpts = (attr) => [{
		value: "",
		label: "—"
	}, ...lk.grades.filter((g) => g.attribute === attr).map((g) => ({
		value: g.value,
		label: g.value
	}))];
	const fields = [
		{
			name: "name",
			label: "Commodity name",
			required: true
		},
		{
			name: "sku",
			label: "Product code / SKU",
			required: true
		},
		{
			name: "category",
			label: "Category",
			type: "select",
			options: strOpts(CATEGORIES),
			required: true
		},
		{
			name: "unit",
			label: "Unit of measurement",
			type: "select",
			options: units.map((u) => ({
				value: u.abbreviation ?? "",
				label: u.abbreviation ?? ""
			}))
		},
		{
			name: "purchase_price",
			label: "Purchase price (PKR / unit)",
			type: "number"
		},
		{
			name: "selling_price",
			label: "Selling price",
			type: "number"
		},
		{
			name: "selling_currency",
			label: "Selling currency",
			type: "select",
			options: lk.currencies.map((c) => ({
				value: c.code,
				label: c.code
			}))
		},
		{
			name: "min_stock_level",
			label: "Minimum stock level",
			type: "number"
		},
		{
			name: "grade",
			label: "Product grade",
			type: "select",
			options: gradeOpts("Grade"),
			keepBlank: true
		},
		{
			name: "condition",
			label: "Live or processed",
			type: "select",
			options: gradeOpts("Condition"),
			keepBlank: true
		},
		{
			name: "species",
			label: "Species",
			type: "select",
			options: gradeOpts("Species"),
			keepBlank: true
		},
		{
			name: "weight_category",
			label: "Weight category",
			type: "select",
			options: gradeOpts("Weight category"),
			keepBlank: true
		},
		{
			name: "size",
			label: "Size"
		},
		{
			name: "quality_class",
			label: "Quality classification",
			type: "select",
			options: gradeOpts("Quality classification"),
			keepBlank: true
		},
		{
			name: "holding_days",
			label: "Holding time / shelf life (days)",
			type: "number",
			help: "Used for holding-time and expiry alerts"
		},
		{
			name: "active",
			label: "Active",
			type: "switch"
		},
		{
			name: "description",
			label: "Product description",
			type: "textarea"
		},
		{
			name: "quality_specs",
			label: "Quality specifications",
			type: "textarea"
		},
		{
			name: "storage_requirements",
			label: "Storage requirements",
			type: "textarea"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Commodities",
		description: "Seafood products, grading attributes, pricing and stock levels.",
		demo: true
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
		defaultValue: "list",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
				value: "list",
				children: "Commodities"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
				value: "grades",
				children: "Grading categories"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "list",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
					tableName: "commodities",
					order: "name",
					ascending: true,
					title: "Commodity",
					exportName: "commodities",
					canEdit: edit,
					fields,
					defaults: {
						name: "",
						sku: "",
						category: "Crab",
						unit: "KG",
						purchase_price: 0,
						selling_price: 0,
						selling_currency: "USD",
						min_stock_level: 0,
						grade: "A",
						condition: "Live",
						species: "",
						weight_category: "",
						size: "",
						quality_class: "",
						holding_days: 7,
						active: true,
						description: "",
						quality_specs: "",
						storage_requirements: ""
					},
					filters: [{
						label: "Category",
						options: CATEGORIES,
						value: (r) => r.category
					}],
					columns: [
						{
							header: "SKU",
							value: (r) => r.sku,
							className: "font-mono text-xs"
						},
						{
							header: "Commodity",
							value: (r) => r.name,
							cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: r.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									r.species,
									r.weight_category,
									r.size
								].filter(Boolean).join(" · ") || r.description
							})] })
						},
						{
							header: "Category",
							value: (r) => r.category
						},
						{
							header: "Grade",
							value: (r) => `${r.grade} · ${r.condition}`
						},
						{
							header: "On hand",
							align: "right",
							value: (r) => n(byId.get(r.id)?.on_hand_kg),
							cell: (r) => {
								const q = n(byId.get(r.id)?.on_hand_kg);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: q < r.min_stock_level ? "font-semibold text-destructive" : "",
									children: kg(q)
								});
							}
						},
						{
							header: "Available",
							align: "right",
							value: (r) => n(byId.get(r.id)?.available_kg),
							cell: (r) => kg(byId.get(r.id)?.available_kg)
						},
						{
							header: "Min level",
							align: "right",
							value: (r) => r.min_stock_level,
							cell: (r) => kg(r.min_stock_level)
						},
						{
							header: "Purchase",
							align: "right",
							value: (r) => r.purchase_price,
							cell: (r) => money(r.purchase_price)
						},
						{
							header: "Avg cost",
							align: "right",
							value: (r) => r.average_cost,
							cell: (r) => money(r.average_cost)
						},
						{
							header: "Selling",
							align: "right",
							value: (r) => r.selling_price,
							cell: (r) => `${r.selling_currency} ${amt(r.selling_price)}`
						},
						{
							header: "Status",
							value: (r) => r.active ? "Active" : "Inactive",
							cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.active ? "Active" : "Inactive" })
						}
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
				value: "grades",
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-sm text-muted-foreground",
					children: "Configure grading attributes (species, weight category, size, grade, condition, quality classification) and add your own categories."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
					tableName: "commodity_grades",
					order: "attribute",
					ascending: true,
					title: "Grade",
					exportName: "grading-categories",
					canEdit: edit,
					fields: [
						{
							name: "attribute",
							label: "Attribute (e.g. Size, Grade, or a new one)",
							required: true
						},
						{
							name: "value",
							label: "Value",
							required: true
						},
						{
							name: "applies_to",
							label: "Applies to",
							type: "select",
							options: strOpts(["All", ...CATEGORIES])
						},
						{
							name: "sort_order",
							label: "Sort order",
							type: "number"
						}
					],
					defaults: {
						attribute: "",
						value: "",
						applies_to: "Crab",
						sort_order: 0
					},
					filters: [{
						label: "Attribute",
						options: [...new Set(lk.grades.map((g) => g.attribute))],
						value: (r) => r.attribute
					}],
					columns: [
						{
							header: "Attribute",
							value: (r) => r.attribute
						},
						{
							header: "Value",
							value: (r) => r.value
						},
						{
							header: "Applies to",
							value: (r) => r.applies_to
						},
						{
							header: "Order",
							value: (r) => r.sort_order,
							align: "right"
						}
					]
				})]
			})
		]
	})] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "commodities",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Commodities, {})
});
//#endregion
export { SplitComponent as component };
