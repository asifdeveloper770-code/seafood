import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { a as supabase, d as require_react, l as require_jsx_runtime } from "./utils-BXy3gMoN.js";
import { c as useData, s as useAction } from "./ui-C1Q-XUYN.js";
import { i as unwrap } from "./db-Bn6e-sDw.js";
import { t as DataTable } from "./data-table-BXhQO_JZ.js";
import { n as Pencil, t as ConfirmButton } from "./confirm-uz3hsx97.js";
import { t as Plus } from "./plus-OK_bugpK.js";
import { t as Trash2 } from "./trash-2-VOh3BMjW.js";
import { t as Button } from "./button-8IxZYsIb.js";
import { o as FormDialog } from "./lookups-3FvI5Q-E.js";
//#region src/components/erp/crud.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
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
