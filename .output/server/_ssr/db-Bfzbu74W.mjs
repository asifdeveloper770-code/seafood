import { t as supabase } from "./client--I4tNu6-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/db-Bfzbu74W.js
/** Unwraps a Supabase response, turning database errors into readable exceptions. */
async function unwrap(p) {
	const { data, error } = await p;
	if (error) throw new Error(cleanError(error.message));
	return data ?? [];
}
function cleanError(msg) {
	if (msg.includes("row-level security") || msg.includes("permission denied")) return "You do not have permission to perform this action.";
	if (msg.includes("duplicate key")) return "A record with the same code or number already exists.";
	if (msg.includes("violates foreign key") && msg.includes("delete")) return "This record is used elsewhere and cannot be deleted.";
	if (msg.includes("violates foreign key")) return "This record is linked to other records and cannot be removed.";
	if (msg.includes("reserved_not_above_stock")) return "That would leave less stock than is already reserved.";
	return msg;
}
/** Calls a workflow function; every stock and money movement goes through these. */
async function rpc(fn, args = {}) {
	const { data, error } = await supabase.rpc(fn, args);
	if (error) throw new Error(cleanError(error.message));
	return data;
}
async function uploadDocument(folder, file) {
	const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
	const path = `${folder}/${Date.now()}-${safe}`;
	const { error } = await supabase.storage.from("documents").upload(path, file);
	if (error) throw new Error(cleanError(error.message));
	return path;
}
async function openDocument(path) {
	const { data, error } = await supabase.storage.from("documents").createSignedUrl(path, 120);
	if (error || !data) throw new Error("Could not open the file.");
	window.open(data.signedUrl, "_blank", "noopener");
}
/** Reads complete report datasets, even when the data API returns fewer rows than requested. */
async function allRows(query) {
	const rows = [];
	let offset = 0;
	for (;;) {
		const page = await unwrap(query.range(offset, offset + 499));
		if (!page.length) break;
		rows.push(...page);
		offset += page.length;
	}
	return rows;
}
//#endregion
export { uploadDocument as a, unwrap as i, openDocument as n, rpc as r, allRows as t };
