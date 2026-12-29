import { o as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-D-6iHynp.mjs";
import { r as Check } from "../_libs/lucide-react10.mjs";
import { a as ChevronUp, i as Download, n as FileText, o as ChevronDown, r as FileSpreadsheet, t as Search } from "../_libs/lucide-react11.mjs";
import { t as Input } from "./input-8rrR9Z54.mjs";
import { n as DropdownMenuContent, o as DropdownMenuTrigger, r as DropdownMenuItem, t as DropdownMenu } from "./dropdown-menu-TBdkJACB.mjs";
import { a as SelectItemIndicator, c as SelectPortal, d as SelectSeparator$1, f as SelectTrigger$1, i as SelectItem$1, l as SelectScrollDownButton$1, m as SelectViewport, n as SelectContent$1, o as SelectItemText, p as SelectValue$1, r as SelectIcon, s as SelectLabel$1, t as Select$1, u as SelectScrollUpButton$1 } from "../_libs/@radix-ui/react-select~settings-C7GR_nnv~reports-BxCX5yj2~procurement.suppliers._id-6~d32juugj+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/data-table-DAANfGjB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Select = Select$1;
var SelectValue = SelectValue$1;
var SelectTrigger = import_react.forwardRef(({ className, size = "default", children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger$1, {
	ref,
	"data-size": size,
	className: cn("flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[size=sm]:h-8 data-[placeholder]:text-muted-foreground focus:outline-hidden focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectIcon, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 opacity-50" })
	})]
}));
SelectTrigger.displayName = SelectTrigger$1.displayName;
var SelectScrollUpButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" })
}));
SelectScrollUpButton.displayName = SelectScrollUpButton$1.displayName;
var SelectScrollDownButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })
}));
SelectScrollDownButton.displayName = SelectScrollDownButton$1.displayName;
var SelectContent = import_react.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent$1, {
	ref,
	className: cn("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)", position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", className),
	position,
	...props,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewport, {
			className: cn("p-1", position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton, {})
	]
}) }));
SelectContent.displayName = SelectContent$1.displayName;
var SelectLabel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", className),
	...props
}));
SelectLabel.displayName = SelectLabel$1.displayName;
var SelectItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem$1, {
	ref,
	className: cn("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm focus:outline-hidden focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemText, { children })]
}));
SelectItem.displayName = SelectItem$1.displayName;
var SelectSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
SelectSeparator.displayName = SelectSeparator$1.displayName;
var Table = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "relative w-full overflow-auto",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
		ref,
		className: cn("w-full caption-bottom text-sm", className),
		...props
	})
}));
Table.displayName = "Table";
var TableHeader = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
	ref,
	className: cn("[&_tr]:border-b", className),
	...props
}));
TableHeader.displayName = "TableHeader";
var TableBody = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
	ref,
	className: cn("[&_tr:last-child]:border-0", className),
	...props
}));
TableBody.displayName = "TableBody";
var TableFooter = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", {
	ref,
	className: cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className),
	...props
}));
TableFooter.displayName = "TableFooter";
var TableRow = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
	ref,
	className: cn("border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted", className),
	...props
}));
TableRow.displayName = "TableRow";
var TableHead = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
	ref,
	className: cn("h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
	...props
}));
TableHead.displayName = "TableHead";
var TableCell = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
	ref,
	className: cn("p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
	...props
}));
TableCell.displayName = "TableCell";
var TableCaption = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
	ref,
	className: cn("mt-4 text-sm text-muted-foreground", className),
	...props
}));
TableCaption.displayName = "TableCaption";
function downloadBlob(blob, filename) {
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => URL.revokeObjectURL(url), 3e4);
}
function matrix(cols, rows) {
	return rows.map((r) => cols.map((c) => c.value(r) ?? ""));
}
function exportCsv(name, cols, rows) {
	const esc = (v) => {
		const s = String(v);
		return /[",\n]/.test(s) ? `"${s.replace(/"/g, "\"\"")}"` : s;
	};
	const lines = [cols.map((c) => esc(c.header)).join(","), ...matrix(cols, rows).map((r) => r.map(esc).join(","))];
	downloadBlob(new Blob(["﻿" + lines.join("\n")], { type: "text/csv;charset=utf-8" }), `${name}.csv`);
}
async function exportXlsx(name, cols, rows) {
	const { default: writeXlsxFile } = await import("../_libs/write-excel-file.mjs").then((n) => n.t);
	downloadBlob(await writeXlsxFile([cols.map((c) => ({
		value: c.header,
		fontWeight: "bold"
	})), ...matrix(cols, rows).map((r) => r.map((v) => ({ value: v })))], { columns: cols.map(() => ({ width: 18 })) }).toBlob(), `${name}.xlsx`);
}
async function exportPdf(title, cols, rows, subtitle) {
	const { jsPDF } = await import("../_libs/jspdf.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()));
	const { default: autoTable } = await import("../_libs/jspdf-autotable.mjs").then((n) => n.t);
	const doc = new jsPDF({ orientation: cols.length > 6 ? "landscape" : "portrait" });
	doc.setFontSize(14);
	doc.text(title, 14, 16);
	doc.setFontSize(9);
	doc.setTextColor(110);
	doc.text(`SeaTrade ERP · ${subtitle ?? ""} · Generated ${(/* @__PURE__ */ new Date()).toLocaleString("en-GB")}`, 14, 22);
	autoTable(doc, {
		startY: 27,
		head: [cols.map((c) => c.header)],
		body: matrix(cols, rows).map((r) => r.map(String)),
		styles: { fontSize: 8 },
		headStyles: { fillColor: [
			24,
			38,
			74
		] }
	});
	doc.save(`${title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.pdf`);
}
/** A simple branded document (invoice, payslip, statement). */
async function exportDocumentPdf(opts) {
	const { jsPDF } = await import("../_libs/jspdf.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()));
	const { default: autoTable } = await import("../_libs/jspdf-autotable.mjs").then((n) => n.t);
	const doc = new jsPDF();
	doc.setFillColor(24, 38, 74);
	doc.rect(0, 0, 210, 30, "F");
	doc.setTextColor(255);
	doc.setFontSize(15);
	doc.text(opts.company.name, 14, 13);
	doc.setFontSize(8);
	doc.text(`${opts.company.address}  ·  ${opts.company.phone}  ·  ${opts.company.email}`, 14, 21);
	doc.setFontSize(13);
	doc.text(opts.title.toUpperCase(), 196, 13, { align: "right" });
	doc.setFontSize(9);
	doc.text(opts.number, 196, 21, { align: "right" });
	doc.setTextColor(30);
	doc.setFontSize(9);
	doc.text(opts.partyTitle, 14, 42);
	opts.partyLines.forEach((l, i) => doc.text(l, 14, 48 + i * 5));
	opts.meta.forEach(([k, v], i) => {
		doc.setTextColor(110);
		doc.text(k, 130, 42 + i * 5);
		doc.setTextColor(30);
		doc.text(v, 196, 42 + i * 5, { align: "right" });
	});
	const y = Math.max(48 + opts.partyLines.length * 5, 42 + opts.meta.length * 5) + 6;
	autoTable(doc, {
		startY: y,
		head: [opts.table.head],
		body: opts.table.body,
		styles: { fontSize: 8.5 },
		headStyles: { fillColor: [
			24,
			38,
			74
		] }
	});
	let ty = (doc.lastAutoTable?.finalY ?? y + 20) + 8;
	opts.totals.forEach(([k, v]) => {
		doc.text(k, 130, ty);
		doc.text(v, 196, ty, { align: "right" });
		ty += 6;
	});
	if (opts.footer) {
		doc.setTextColor(120);
		doc.setFontSize(8);
		doc.text(opts.footer, 14, 285);
	}
	doc.save(`${opts.number}.pdf`);
}
var PAGE = 25;
function DataTable({ rows, columns, exportName, filters = [], toolbar, onRowClick, emptyText = "No records found.", rowKey, searchable = true }) {
	const [q, setQ] = (0, import_react.useState)("");
	const [fv, setFv] = (0, import_react.useState)({});
	const [page, setPage] = (0, import_react.useState)(0);
	const filtered = (0, import_react.useMemo)(() => {
		const s = q.trim().toLowerCase();
		return rows.filter((r) => {
			for (const [i, v] of Object.entries(fv)) {
				const f = filters[Number(i)];
				if (f && v !== "__all" && f.value(r) !== v) return false;
			}
			if (!s) return true;
			return columns.some((c) => String(c.value(r) ?? "").toLowerCase().includes(s));
		});
	}, [
		rows,
		q,
		fv,
		filters,
		columns
	]);
	const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
	const cur = Math.min(page, pages - 1);
	const shown = filtered.slice(cur * PAGE, cur * PAGE + PAGE);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-1 flex-wrap items-center gap-2",
					children: [searchable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full sm:w-64",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-2.5 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: q,
							onChange: (e) => {
								setQ(e.target.value);
								setPage(0);
							},
							placeholder: "Search…",
							className: "pl-8",
							"aria-label": "Search records"
						})]
					}), filters.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: fv[i] ?? "__all",
						onValueChange: (v) => {
							setFv((p) => ({
								...p,
								[i]: v
							}));
							setPage(0);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "w-full sm:w-44",
							"aria-label": f.label,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: f.label })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
							value: "__all",
							children: ["All ", f.label.toLowerCase()]
						}), f.options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: o,
							children: o
						}, o))] })]
					}, f.label))]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [toolbar, exportName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), " Export"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
						align: "end",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
								onClick: () => void exportXlsx(exportName, columns, filtered),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "size-4" }), " Excel (.xlsx)"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
								onClick: () => exportCsv(exportName, columns, filtered),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" }), " CSV"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
								onClick: () => void exportPdf(exportName, columns, filtered, `${filtered.length} records`),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" }), " PDF"]
							})
						]
					})] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto rounded-md border bg-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, {
					className: "bg-muted/60 hover:bg-muted/60",
					children: columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: cn("whitespace-nowrap text-xs font-semibold uppercase tracking-wide", c.align === "right" && "text-right"),
						children: c.header
					}, c.header))
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: columns.length,
					className: "py-10 text-center text-muted-foreground",
					children: emptyText
				}) }) : shown.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, {
					className: cn(onRowClick && "cursor-pointer"),
					onClick: onRowClick ? () => onRowClick(r) : void 0,
					children: columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: cn("whitespace-nowrap", c.align === "right" && "text-right tabular", c.className),
						children: c.cell ? c.cell(r) : c.value(r) ?? "—"
					}, c.header))
				}, rowKey(r))) })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					filtered.length,
					" record",
					filtered.length === 1 ? "" : "s"
				] }), pages > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							disabled: cur === 0,
							onClick: () => setPage(cur - 1),
							children: "Previous"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Page ",
							cur + 1,
							" of ",
							pages
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							disabled: cur >= pages - 1,
							onClick: () => setPage(cur + 1),
							children: "Next"
						})
					]
				})]
			})
		]
	});
}
//#endregion
export { SelectTrigger as a, exportDocumentPdf as c, SelectItem as i, exportPdf as l, Select as n, SelectValue as o, SelectContent as r, exportCsv as s, DataTable as t, exportXlsx as u };
