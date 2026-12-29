import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-DSzeReva.mjs";
import { i as unwrap } from "./db-Dmn-gQeR.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-D-6iHynp.mjs";
import { t as Pencil } from "../_libs/lucide-react21.mjs";
import { t as Plus } from "../_libs/lucide-react22.mjs";
import { t as Trash2 } from "../_libs/lucide-react26.mjs";
import { t as DataTable } from "./data-table-DAANfGjB.mjs";
import { d as useData, u as useAction } from "./ui-BVgrBanT.mjs";
import { t as ConfirmButton } from "./confirm-DIUBhTNG.mjs";
import { r as FormDialog } from "./lookups-tCHa6Z6P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/crud-BUxkH4Wk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var table = (name) => supabase.from(name);
async function insertRow(name, values) {
	return unwrap(table(name).insert(values).select().single());
}
async function updateRow(name, id, values, key = "id") {
	return unwrap(table(name).update(values).eq(key, id).select().single());
}
async function deleteRow(name, id, key = "id") {
	return unwrap(table(name).delete().eq(key, id));
}
/** List + create/edit/delete for a simple master-data table. */
function CrudTable({ tableName, select = "*", order = "created_at", ascending = false, columns, fields, defaults, canEdit, canDelete = canEdit, title, exportName, filters, onRowClick, rows: givenRows, toFormValues, extraActions, toolbar, idKey = "id", allowCreate = true }) {
	const fetched = useData([
		tableName,
		select,
		order
	], () => unwrap(table(tableName).select(select).order(order, { ascending })));
	const rows = givenRows ?? fetched;
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [open, setOpen] = (0, import_react.useState)(false);
	const save = useAction((v) => editing ? updateRow(tableName, editing.id, v, idKey) : insertRow(tableName, v), `${title} saved`);
	const del = useAction((id) => deleteRow(tableName, id, idKey), `${title} deleted`);
	const initial = editing ? toFormValues ? toFormValues(editing) : Object.fromEntries(fields.map((f) => [f.name, editing[f.name] ?? ""])) : defaults;
	const actionCol = canEdit || extraActions ? [{
		header: "Actions",
		value: () => "",
		align: "right",
		cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex justify-end gap-1",
			onClick: (e) => e.stopPropagation(),
			children: [
				extraActions?.(r),
				canEdit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					"aria-label": `Edit ${title.toLowerCase()}`,
					onClick: () => {
						setEditing(r);
						setOpen(true);
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
				}),
				canDelete && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmButton, {
					title: `Delete this ${title.toLowerCase()}?`,
					description: "Records already used in transactions cannot be deleted.",
					onConfirm: () => del.mutateAsync(r.id),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": `Delete ${title.toLowerCase()}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-destructive" })
					})
				})
			]
		})
	}] : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
		rows,
		columns: [...columns, ...actionCol],
		exportName,
		filters,
		onRowClick,
		rowKey: (r) => r.id,
		toolbar: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [toolbar, canEdit && allowCreate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			size: "sm",
			onClick: () => {
				setEditing(null);
				setOpen(true);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }),
				" New ",
				title.toLowerCase()
			]
		})] })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
		open,
		onOpenChange: setOpen,
		title: editing ? `Edit ${title.toLowerCase()}` : `New ${title.toLowerCase()}`,
		fields,
		initial,
		onSubmit: (v) => save.mutateAsync(v)
	})] });
}
//#endregion
export { updateRow as i, deleteRow as n, insertRow as r, CrudTable as t };
