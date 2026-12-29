import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { a as supabase, d as require_react, l as require_jsx_runtime, t as cn } from "./utils-BXy3gMoN.js";
import { a as Panel, c as useData, d as useAccess, i as PageHeader, o as Status, r as Kpi, s as useAction } from "./ui-C1Q-XUYN.js";
import { i as unwrap, r as rpc } from "./db-Bn6e-sDw.js";
import { L as createLucideIcon } from "./dist-CyeHULZt.js";
import { t as ArrowRightLeft } from "./arrow-right-left-CM592cxL.js";
import { k as ChevronRight } from "./dropdown-menu-ClQ8cT-R.js";
import { c as SelectItem, h as ChevronDown, l as SelectTrigger, o as Select, s as SelectContent, t as DataTable, u as SelectValue } from "./data-table-BXhQO_JZ.js";
import { t as ConfirmButton } from "./confirm-uz3hsx97.js";
import { t as Plus } from "./plus-OK_bugpK.js";
import { t as Guard } from "./guard-CuVAat6E.js";
import { t as Trash2 } from "./trash-2-VOh3BMjW.js";
import { t as Undo2 } from "./undo-2-RxktHwzn.js";
import { t as Input } from "./input-DexfqyDE.js";
import { t as Button } from "./button-8IxZYsIb.js";
import { t as Checkbox } from "./checkbox-Bs53WPG4.js";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, t as Dialog } from "./dialog-BHITw0id.js";
import { t as Label } from "./label-BwS8DYHa.js";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CmgDLysT.js";
import { a as fc, f as today, l as n, r as date, s as money } from "./format-Cx2qdv2-.js";
import { a as useLookups, i as strOpts, o as FormDialog, r as opt } from "./lookups-3FvI5Q-E.js";
import { t as CrudTable } from "./crud-DcnKTXux.js";
import { t as FinancialStatements } from "./financial-statements-D7KYzej4.js";
import { t as PayButton } from "./payments-BHcJzbvG.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowDownToLine = createLucideIcon("arrow-down-to-line", [
	["path", {
		d: "M12 17V3",
		key: "1cwfxf"
	}],
	["path", {
		d: "m6 11 6 6 6-6",
		key: "12ii2o"
	}],
	["path", {
		d: "M19 21H5",
		key: "150jfl"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowUpFromLine = createLucideIcon("arrow-up-from-line", [
	["path", {
		d: "m18 9-6-6-6 6",
		key: "kcunyi"
	}],
	["path", {
		d: "M12 3v14",
		key: "7cf3v8"
	}],
	["path", {
		d: "M5 21h14",
		key: "11awu3"
	}]
]);
//#endregion
//#region src/routes/_authenticated/accounting.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var REVERSIBLE = [
	"Manual",
	"Bank Deposit",
	"Bank Withdrawal",
	"Bank Transfer"
];
function Accounting() {
	const { can } = useAccess();
	const edit = can("accounting", "edit");
	const lk = useLookups();
	const entries = useData(["journal"], () => unwrap(supabase.from("journal_entries").select("id, entry_number, entry_date, description, reference_type, status, lines:journal_entry_lines(id, debit, credit, memo, account:chart_of_accounts(code, name))").order("entry_date", { ascending: false }).order("entry_number", { ascending: false }).limit(1e3)));
	const balances = useData(["acct-bal"], () => rpc("account_balances", {
		p_from: "1900-01-01",
		p_to: "2999-12-31"
	}));
	const invoices = useData(["all-invoices"], () => unwrap(supabase.from("invoices").select("id, invoice_number, type, invoice_date, due_date, total, paid, status, currency_code, exchange_rate, customer:customers(company_name), supplier:suppliers(name)").order("invoice_date", { ascending: false })));
	const expenses = useData(["expenses"], () => unwrap(supabase.from("expenses").select("id, expense_number, expense_date, description, payee, amount, account:chart_of_accounts(code, name), bank:bank_accounts(name)").order("expense_date", { ascending: false })));
	const rates = useData(["latest-rates"], async () => {
		const r = await unwrap(supabase.from("exchange_rates").select("currency_code, rate, rate_date").order("rate_date", { ascending: false }));
		const m = {};
		for (const x of r) if (!(x.currency_code in m)) m[x.currency_code] = n(x.rate);
		return m;
	});
	const bal = new Map(balances.map((b) => [b.account_id, n(b.opening) + n(b.debit) - n(b.credit)]));
	const [expanded, setExpanded] = (0, import_react.useState)(null);
	const [jeOpen, setJeOpen] = (0, import_react.useState)(false);
	const [expOpen, setExpOpen] = (0, import_react.useState)(false);
	const [bankTx, setBankTx] = (0, import_react.useState)(null);
	const [recon, setRecon] = (0, import_react.useState)(lk.banks[1]?.id ?? lk.banks[0]?.id ?? "");
	const reverse = useAction((id) => rpc("reverse_journal_entry", {
		p_id: id,
		p_date: today()
	}), "Reversal entry posted");
	const addExp = useAction((v) => rpc("record_expense", {
		p_account: v["account"],
		p_amount: v["amount"],
		p_date: v["date"],
		p_bank: v["bank"],
		p_description: v["description"],
		p_payee: v["payee"]
	}), "Expense recorded and posted");
	const doBank = useAction((v) => rpc("bank_transaction", {
		p_type: bankTx,
		p_bank: v["bank"],
		p_amount: v["amount"],
		p_date: v["date"],
		p_description: v["description"],
		p_other_bank: v["other"] || null,
		p_contra_account: v["contra"] || null
	}), "Bank transaction posted");
	const sales = invoices.filter((i) => i.type === "Sales");
	const bills = invoices.filter((i) => i.type === "Purchase");
	const isOpen = (s) => s === "Unpaid" || s === "Partially Paid";
	const arPkr = sales.filter((i) => isOpen(i.status)).reduce((s, i) => s + (n(i.total) - n(i.paid)) * n(i.exchange_rate), 0);
	const unrealized = sales.filter((i) => isOpen(i.status) && i.currency_code !== "PKR").reduce((s, i) => s + (n(i.total) - n(i.paid)) * ((rates[i.currency_code] ?? n(i.exchange_rate)) - n(i.exchange_rate)), 0);
	const ap = bills.filter((i) => isOpen(i.status)).reduce((s, i) => s + n(i.total) - n(i.paid), 0);
	const cash = lk.banks.reduce((s, b) => s + (bal.get(b.account_id) ?? 0), 0);
	const overdue = sales.filter((i) => isOpen(i.status) && i.due_date < today()).length;
	const expenseAccounts = lk.accounts.filter((a) => a.type === "Operating Expense" || a.type === "Cost of Goods Sold");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Accounting",
			description: "Double-entry bookkeeping. Every posted entry balances; posted entries are corrected only by reversal.",
			demo: true,
			actions: edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				onClick: () => setExpOpen(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Record expense"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setJeOpen(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Journal entry"]
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6 grid grid-cols-2 gap-3 lg:grid-cols-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Cash and bank",
					value: money(cash),
					tone: "teal"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Receivables",
					value: money(arPkr),
					sub: `${overdue} overdue invoice(s)`,
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Unrealized FX on receivables",
					value: money(unrealized),
					sub: "At latest rates, not posted",
					tone: unrealized >= 0 ? "success" : "danger"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Payables",
					value: money(ap),
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Journal entries",
					value: entries.length
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "journal",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
					className: "flex h-auto flex-wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "journal",
							children: "General ledger"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "ar",
							children: "Receivables"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "ap",
							children: "Payables"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "bank",
							children: "Cash & bank"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "expenses",
							children: "Expenses"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "coa",
							children: "Chart of accounts"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "statements",
							children: "Financial statements"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "journal",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: entries,
						rowKey: (r) => r.id,
						exportName: "general-ledger",
						filters: [{
							label: "Source",
							options: [...new Set(entries.map((e) => e.reference_type))],
							value: (r) => r.reference_type
						}],
						onRowClick: (r) => setExpanded(expanded === r.id ? null : r.id),
						columns: [
							{
								header: "",
								value: () => "",
								cell: (r) => expanded === r.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
							},
							{
								header: "Entry",
								value: (r) => r.entry_number,
								className: "font-mono text-xs"
							},
							{
								header: "Date",
								value: (r) => date(r.entry_date)
							},
							{
								header: "Description",
								value: (r) => r.description,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "max-w-xl whitespace-normal",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: r.description }), expanded === r.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
										className: "mt-2 w-full text-xs",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: r.lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-t",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: cn("py-1", n(l.credit) > 0 && "pl-6"),
													children: [
														l.account?.code,
														" ",
														l.account?.name,
														l.memo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-muted-foreground",
															children: [" · ", l.memo]
														}) : null
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-1 text-right tabular",
													children: n(l.debit) ? money(l.debit) : ""
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-1 text-right tabular",
													children: n(l.credit) ? money(l.credit) : ""
												})
											]
										}, l.id)) })
									})]
								})
							},
							{
								header: "Source",
								value: (r) => r.reference_type
							},
							{
								header: "Amount",
								align: "right",
								value: (r) => r.lines.reduce((s, l) => s + n(l.debit), 0),
								cell: (r) => money(r.lines.reduce((s, l) => s + n(l.debit), 0))
							},
							{
								header: "Status",
								value: (r) => r.status,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.status })
							},
							{
								header: "",
								value: () => "",
								cell: (r) => edit && r.status === "Posted" && REVERSIBLE.includes(r.reference_type) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									onClick: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmButton, {
										title: `Reverse ${r.entry_number}?`,
										description: "A new entry with opposite debits and credits is posted today. The original stays in the ledger marked Reversed.",
										onConfirm: () => reverse.mutateAsync(r.id),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "ghost",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, { className: "size-4" }), " Reverse"]
										})
									})
								}) : null
							}
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "ar",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: sales,
						rowKey: (r) => r.id,
						exportName: "customer-invoices",
						filters: [{
							label: "Status",
							options: [
								"Unpaid",
								"Partially Paid",
								"Paid"
							],
							value: (r) => r.status
						}],
						columns: [
							{
								header: "Invoice",
								value: (r) => r.invoice_number,
								className: "font-medium"
							},
							{
								header: "Customer",
								value: (r) => r.customer?.company_name
							},
							{
								header: "Date",
								value: (r) => date(r.invoice_date)
							},
							{
								header: "Due",
								value: (r) => date(r.due_date),
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isOpen(r.status) && r.due_date < today() ? "font-medium text-destructive" : "",
									children: date(r.due_date)
								})
							},
							{
								header: "Total",
								align: "right",
								value: (r) => n(r.total),
								cell: (r) => fc(r.total, r.currency_code)
							},
							{
								header: "Received",
								align: "right",
								value: (r) => n(r.paid),
								cell: (r) => fc(r.paid, r.currency_code)
							},
							{
								header: "Outstanding",
								align: "right",
								value: (r) => n(r.total) - n(r.paid),
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: fc(n(r.total) - n(r.paid), r.currency_code) })
							},
							{
								header: "Booked rate",
								align: "right",
								value: (r) => n(r.exchange_rate)
							},
							{
								header: "Unrealized FX",
								align: "right",
								value: (r) => isOpen(r.status) ? (n(r.total) - n(r.paid)) * ((rates[r.currency_code] ?? n(r.exchange_rate)) - n(r.exchange_rate)) : 0,
								cell: (r) => isOpen(r.status) && r.currency_code !== "PKR" ? money((n(r.total) - n(r.paid)) * ((rates[r.currency_code] ?? n(r.exchange_rate)) - n(r.exchange_rate))) : "—"
							},
							{
								header: "Status",
								value: (r) => r.status,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: isOpen(r.status) && r.due_date < today() ? "Overdue" : r.status })
							},
							{
								header: "",
								value: () => "",
								cell: (r) => edit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PayButton, { inv: r }) : null
							}
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "ap",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: bills,
						rowKey: (r) => r.id,
						exportName: "supplier-bills",
						filters: [{
							label: "Status",
							options: [
								"Unpaid",
								"Partially Paid",
								"Paid"
							],
							value: (r) => r.status
						}],
						columns: [
							{
								header: "Bill",
								value: (r) => r.invoice_number,
								className: "font-medium"
							},
							{
								header: "Supplier",
								value: (r) => r.supplier?.name
							},
							{
								header: "Date",
								value: (r) => date(r.invoice_date)
							},
							{
								header: "Payment due",
								value: (r) => date(r.due_date),
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isOpen(r.status) && r.due_date < today() ? "font-medium text-destructive" : "",
									children: date(r.due_date)
								})
							},
							{
								header: "Amount",
								align: "right",
								value: (r) => n(r.total),
								cell: (r) => money(r.total)
							},
							{
								header: "Paid",
								align: "right",
								value: (r) => n(r.paid),
								cell: (r) => money(r.paid)
							},
							{
								header: "Outstanding",
								align: "right",
								value: (r) => n(r.total) - n(r.paid),
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: money(n(r.total) - n(r.paid)) })
							},
							{
								header: "Status",
								value: (r) => r.status,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.status })
							},
							{
								header: "",
								value: () => "",
								cell: (r) => edit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PayButton, { inv: r }) : null
							}
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "bank",
					className: "mt-4 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
							children: lk.banks.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border bg-card p-4 shadow-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs uppercase tracking-wide text-muted-foreground",
										children: [
											b.account_type,
											" · ",
											b.currency_code
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-medium",
										children: b.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-xl font-semibold tabular",
										children: money(bal.get(b.account_id))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Ledger balance in PKR"
									})
								]
							}, b.id))
						}),
						edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									onClick: () => setBankTx("Deposit"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownToLine, { className: "size-4" }), " Deposit"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									onClick: () => setBankTx("Withdrawal"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpFromLine, { className: "size-4" }), " Withdrawal"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									onClick: () => setBankTx("Transfer"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "size-4" }), " Transfer"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
							title: "Bank and cash account setup",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-3 text-xs text-muted-foreground",
								children: "Create a separate Asset account in Chart of accounts first, then link it here. Each bank/cash account uses its own ledger account."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
								tableName: "bank_accounts",
								order: "name",
								ascending: true,
								title: "Bank account",
								canEdit: edit,
								canDelete: false,
								fields: [
									{
										name: "name",
										label: "Account name",
										required: true
									},
									{
										name: "bank_name",
										label: "Bank name"
									},
									{
										name: "account_number",
										label: "Account number"
									},
									{
										name: "account_type",
										label: "Type",
										type: "select",
										required: true,
										options: strOpts(["Bank", "Cash"])
									},
									{
										name: "currency_code",
										label: "Currency",
										type: "select",
										required: true,
										options: opt(lk.currencies, (c) => c.code, (c) => c.code)
									},
									{
										name: "account_id",
										label: "Linked ledger account",
										type: "select",
										required: true,
										options: opt(lk.accounts.filter((a) => a.type === "Asset"), (a) => a.id, (a) => `${a.code} ${a.name}`)
									},
									{
										name: "active",
										label: "Active",
										type: "switch"
									}
								],
								defaults: {
									name: "",
									bank_name: "",
									account_number: "",
									account_type: "Bank",
									currency_code: "PKR",
									account_id: "",
									active: true
								},
								columns: [
									{
										header: "Name",
										value: (r) => r.name
									},
									{
										header: "Bank",
										value: (r) => r.bank_name
									},
									{
										header: "Account number",
										value: (r) => r.account_number
									},
									{
										header: "Currency",
										value: (r) => r.currency_code
									},
									{
										header: "Type",
										value: (r) => r.account_type
									}
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reconciliation, {
							bankId: recon,
							setBankId: setRecon,
							banks: lk.banks,
							edit
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "expenses",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: expenses,
						rowKey: (r) => r.id,
						exportName: "expenses",
						filters: [{
							label: "Category",
							options: expenseAccounts.map((a) => a.name),
							value: (r) => r.account?.name
						}],
						columns: [
							{
								header: "Expense",
								value: (r) => r.expense_number,
								className: "font-mono text-xs"
							},
							{
								header: "Date",
								value: (r) => date(r.expense_date)
							},
							{
								header: "Category",
								value: (r) => r.account?.name
							},
							{
								header: "Description",
								value: (r) => r.description
							},
							{
								header: "Payee",
								value: (r) => r.payee
							},
							{
								header: "Paid from",
								value: (r) => r.bank?.name
							},
							{
								header: "Amount",
								align: "right",
								value: (r) => n(r.amount),
								cell: (r) => money(r.amount)
							}
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "coa",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
						tableName: "chart_of_accounts",
						order: "code",
						ascending: true,
						title: "Account",
						exportName: "chart-of-accounts",
						canEdit: edit,
						canDelete: false,
						filters: [{
							label: "Type",
							options: [
								"Asset",
								"Liability",
								"Equity",
								"Revenue",
								"Cost of Goods Sold",
								"Operating Expense"
							],
							value: (r) => r.type
						}],
						fields: [
							{
								name: "code",
								label: "Code",
								required: true
							},
							{
								name: "name",
								label: "Account name",
								required: true
							},
							{
								name: "type",
								label: "Type",
								type: "select",
								required: true,
								options: strOpts([
									"Asset",
									"Liability",
									"Equity",
									"Revenue",
									"Cost of Goods Sold",
									"Operating Expense"
								])
							},
							{
								name: "active",
								label: "Active",
								type: "switch"
							},
							{
								name: "description",
								label: "Description",
								type: "textarea"
							}
						],
						defaults: {
							code: "",
							name: "",
							type: "Operating Expense",
							active: true,
							description: ""
						},
						columns: [
							{
								header: "Code",
								value: (r) => r.code,
								className: "font-mono text-xs"
							},
							{
								header: "Account",
								value: (r) => r.name
							},
							{
								header: "Type",
								value: (r) => r.type
							},
							{
								header: "Balance",
								align: "right",
								value: (r) => bal.get(r.id) ?? 0,
								cell: (r) => {
									const b = bal.get(r.id) ?? 0;
									const normal = [
										"Asset",
										"Cost of Goods Sold",
										"Operating Expense"
									].includes(r.type) ? b : -b;
									return money(normal);
								}
							},
							{
								header: "System",
								value: (r) => r.is_system ? "Used by workflows" : ""
							}
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "statements",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinancialStatements, {})
				})
			]
		}),
		jeOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JournalDialog, {
			accounts: lk.accounts,
			onClose: () => setJeOpen(false)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
			open: expOpen,
			onOpenChange: setExpOpen,
			title: "Record expense",
			fields: [
				{
					name: "account",
					label: "Expense category",
					type: "select",
					required: true,
					options: opt(expenseAccounts, (a) => a.id, (a) => `${a.code} ${a.name}`)
				},
				{
					name: "amount",
					label: "Amount (PKR)",
					type: "number",
					required: true
				},
				{
					name: "date",
					label: "Date",
					type: "date",
					required: true
				},
				{
					name: "bank",
					label: "Paid from",
					type: "select",
					required: true,
					options: opt(lk.banks, (b) => b.id, (b) => b.name)
				},
				{
					name: "payee",
					label: "Payee"
				},
				{
					name: "description",
					label: "Description",
					type: "textarea"
				}
			],
			initial: {
				account: "",
				amount: "",
				date: today(),
				bank: lk.banks.find((b) => b.account_type === "Bank")?.id ?? "",
				payee: "",
				description: ""
			},
			onSubmit: (v) => addExp.mutateAsync(v),
			submitLabel: "Record and post"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
			open: !!bankTx,
			onOpenChange: (o) => !o && setBankTx(null),
			title: `Bank ${bankTx?.toLowerCase() ?? ""}`,
			fields: [
				{
					name: "bank",
					label: bankTx === "Deposit" ? "Into account" : "From account",
					type: "select",
					required: true,
					options: opt(lk.banks, (b) => b.id, (b) => b.name)
				},
				...bankTx === "Transfer" ? [{
					name: "other",
					label: "To account",
					type: "select",
					required: true,
					options: opt(lk.banks, (b) => b.id, (b) => b.name)
				}] : [{
					name: "contra",
					label: bankTx === "Deposit" ? "Source (credit account)" : "Purpose (debit account)",
					type: "select",
					required: true,
					options: opt(lk.accounts.filter((a) => !lk.banks.some((b) => b.account_id === a.id)), (a) => a.id, (a) => `${a.code} ${a.name}`)
				}],
				{
					name: "amount",
					label: "Amount (PKR)",
					type: "number",
					required: true
				},
				{
					name: "date",
					label: "Date",
					type: "date",
					required: true
				},
				{
					name: "description",
					label: "Description"
				}
			],
			initial: {
				bank: "",
				other: "",
				contra: "",
				amount: "",
				date: today(),
				description: ""
			},
			onSubmit: (v) => doBank.mutateAsync(v),
			submitLabel: "Post"
		})
	] });
}
function Reconciliation({ bankId, setBankId, banks, edit }) {
	const bank = banks.find((b) => b.id === bankId);
	const lines = useData(["recon", bank?.account_id ?? ""], () => bank ? unwrap(supabase.from("journal_entry_lines").select("id, debit, credit, reconciled, entry:journal_entries!inner(entry_number, entry_date, description)").eq("account_id", bank.account_id).order("id")) : Promise.resolve([]));
	const toggle = useAction(({ id, v }) => rpc("set_reconciled", {
		p_line: id,
		p_value: v
	}), "Reconciliation updated");
	const sorted = [...lines].sort((a, b) => (b.entry?.entry_date ?? "").localeCompare(a.entry?.entry_date ?? ""));
	const book = lines.reduce((s, l) => s + n(l.debit) - n(l.credit), 0);
	const cleared = lines.filter((l) => l.reconciled).reduce((s, l) => s + n(l.debit) - n(l.credit), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		title: "Bank reconciliation",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
			value: bankId,
			onValueChange: setBankId,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
				className: "h-8 w-56",
				"aria-label": "Account to reconcile",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: banks.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: b.id,
				children: b.name
			}, b.id)) })]
		}),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex flex-wrap gap-6 text-sm tabular",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Book balance ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: money(book) })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Cleared (matched to statement) ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: money(cleared) })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Uncleared ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: money(book - cleared) })] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			rows: sorted,
			rowKey: (r) => r.id,
			exportName: "bank-reconciliation",
			filters: [{
				label: "Cleared",
				options: ["Cleared", "Uncleared"],
				value: (r) => r.reconciled ? "Cleared" : "Uncleared"
			}],
			columns: [
				{
					header: "Cleared",
					value: (r) => r.reconciled ? "Yes" : "No",
					cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
						"aria-label": "Cleared",
						disabled: !edit,
						checked: r.reconciled,
						onCheckedChange: (c) => toggle.mutate({
							id: r.id,
							v: c === true
						})
					})
				},
				{
					header: "Date",
					value: (r) => date(r.entry?.entry_date)
				},
				{
					header: "Entry",
					value: (r) => r.entry?.entry_number,
					className: "font-mono text-xs"
				},
				{
					header: "Description",
					value: (r) => r.entry?.description,
					className: "max-w-md truncate"
				},
				{
					header: "Deposit",
					align: "right",
					value: (r) => n(r.debit),
					cell: (r) => n(r.debit) ? money(r.debit) : ""
				},
				{
					header: "Withdrawal",
					align: "right",
					value: (r) => n(r.credit),
					cell: (r) => n(r.credit) ? money(r.credit) : ""
				}
			]
		})]
	});
}
function JournalDialog({ accounts, onClose }) {
	const [d, setD] = (0, import_react.useState)(today());
	const [desc, setDesc] = (0, import_react.useState)("");
	const [lines, setLines] = (0, import_react.useState)([{
		account_id: "",
		debit: "",
		credit: "",
		memo: ""
	}, {
		account_id: "",
		debit: "",
		credit: "",
		memo: ""
	}]);
	const dr = lines.reduce((s, l) => s + Number(l.debit || 0), 0);
	const cr = lines.reduce((s, l) => s + Number(l.credit || 0), 0);
	const balanced = dr > 0 && Math.abs(dr - cr) < .005;
	const post = useAction(() => rpc("create_journal_entry", {
		p_date: d,
		p_description: desc,
		p_lines: lines.filter((l) => l.account_id).map((l) => ({
			account_id: l.account_id,
			debit: Number(l.debit || 0),
			credit: Number(l.credit || 0),
			memo: l.memo
		}))
	}), "Journal entry posted");
	const upd = (i, k, v) => setLines(lines.map((l, j) => j === i ? {
		...l,
		[k]: v
	} : l));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90vh] overflow-y-auto sm:max-w-3xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Manual journal entry" }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-[10rem_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "je-d",
							children: "Date"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "je-d",
							type: "date",
							value: d,
							onChange: (e) => setD(e.target.value)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "je-desc",
							children: "Description"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "je-desc",
							value: desc,
							onChange: (e) => setDesc(e.target.value)
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [lines.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2 sm:grid-cols-[2fr_1fr_1fr_1.2fr_auto]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: l.account_id,
								onValueChange: (v) => upd(i, "account_id", v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "col-span-2 sm:col-span-1",
									"aria-label": `Line ${i + 1} account`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Account" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: accounts.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
									value: a.id,
									children: [
										a.code,
										" ",
										a.name
									]
								}, a.id)) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								min: 0,
								placeholder: "Debit",
								"aria-label": `Line ${i + 1} debit`,
								value: l.debit,
								onChange: (e) => upd(i, "debit", e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								min: 0,
								placeholder: "Credit",
								"aria-label": `Line ${i + 1} credit`,
								value: l.credit,
								onChange: (e) => upd(i, "credit", e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								placeholder: "Memo",
								"aria-label": `Line ${i + 1} memo`,
								value: l.memo,
								onChange: (e) => upd(i, "memo", e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								"aria-label": "Remove line",
								disabled: lines.length <= 2,
								onClick: () => setLines(lines.filter((_, j) => j !== i)),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
							})
						]
					}) }, i)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => setLines([...lines, {
							account_id: "",
							debit: "",
							credit: "",
							memo: ""
						}]),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Add line"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("rounded-md p-3 text-sm tabular", balanced ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"),
					children: [
						"Debits ",
						money(dr),
						" · Credits ",
						money(cr),
						" · ",
						balanced ? "Balanced" : `Difference ${money(dr - cr)}`
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: onClose,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: !balanced || !desc || post.isPending,
					onClick: () => post.mutate(void 0, { onSuccess: onClose }),
					children: "Post entry"
				})] })
			]
		})
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "accounting",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accounting, {})
});
//#endregion
export { SplitComponent as component };
