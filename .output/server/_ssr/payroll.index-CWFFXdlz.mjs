import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client--I4tNu6-.mjs";
import { i as unwrap, r as rpc } from "./db-Bfzbu74W.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-D-6iHynp.mjs";
import { t as Plus } from "../_libs/lucide-react22.mjs";
import { t as DataTable } from "./data-table-DAANfGjB.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-B2zMFGs3.mjs";
import { c as monthLabel, f as today, l as n, r as date, s as money } from "./format-Cx2qdv2-.mjs";
import { a as PageHeader, c as Status, d as useData, i as Kpi, l as useAccess, u as useAction } from "./ui-C27RgPSo.mjs";
import { c as strOpts, l as useLookups, r as FormDialog, s as opt } from "./lookups-C6s3F14U.mjs";
import { t as CrudTable } from "./crud-CkXKbpO3.mjs";
import { t as Guard } from "./guard-DN0ICbtK.mjs";
import { t as useNavigate } from "../_libs/tanstack__react-router4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/payroll.index-CWFFXdlz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Payroll() {
	const { can } = useAccess();
	const edit = can("payroll", "edit");
	const navigate = useNavigate();
	const lk = useLookups();
	const runs = useData(["payroll-runs"], () => unwrap(supabase.from("payroll_runs").select("*").order("period_month", { ascending: false })));
	const loans = useData(["loans"], () => unwrap(supabase.from("employee_loans").select("*, employee:employees(full_name, employee_code)").order("issue_date", { ascending: false })));
	const emps = useData(["employees-lite"], () => unwrap(supabase.from("employees").select("id, full_name, employee_code, status").order("employee_code")));
	const [genOpen, setGenOpen] = (0, import_react.useState)(false);
	const [loanOpen, setLoanOpen] = (0, import_react.useState)(false);
	const gen = useAction(async (v) => {
		const id = await rpc("generate_payroll", { p_month: `${String(v["month"])}-01` });
		navigate({
			to: "/payroll/$id",
			params: { id }
		});
	}, "Payroll calculated from attendance");
	const loan = useAction((v) => rpc("issue_employee_loan", {
		p_employee: v["employee"],
		p_type: v["type"],
		p_amount: v["amount"],
		p_installment: v["installment"],
		p_date: v["date"],
		p_bank: v["bank"]
	}), "Advance issued and posted");
	const paid = runs.filter((r) => r.status === "Paid");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Payroll",
			description: "Select month → attendance → salary & allowances → deductions → review & approve → slips → payment → accounting entries.",
			demo: true,
			actions: edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setGenOpen(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Run payroll"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Awaiting approval",
					value: runs.filter((r) => r.status === "Draft").length,
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Approved, unpaid",
					value: money(runs.filter((r) => r.status === "Approved").reduce((s, r) => s + n(r.total_net), 0)),
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Net salaries paid (all runs)",
					value: money(paid.reduce((s, r) => s + n(r.total_net), 0))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Outstanding advances",
					value: money(loans.reduce((s, l) => s + n(l.balance), 0))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "runs",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "runs",
						children: "Payroll runs"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "loans",
						children: "Advances & loans"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "rules",
						children: "Tax & statutory rules"
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "runs",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: runs,
						rowKey: (r) => r.id,
						exportName: "payroll-history",
						onRowClick: (r) => void navigate({
							to: "/payroll/$id",
							params: { id: r.id }
						}),
						columns: [
							{
								header: "Run",
								value: (r) => r.run_number,
								className: "font-medium"
							},
							{
								header: "Month",
								value: (r) => monthLabel(r.period_month)
							},
							{
								header: "Gross",
								align: "right",
								value: (r) => n(r.total_gross),
								cell: (r) => money(r.total_gross)
							},
							{
								header: "Deductions",
								align: "right",
								value: (r) => n(r.total_deductions),
								cell: (r) => money(r.total_deductions)
							},
							{
								header: "Net pay",
								align: "right",
								value: (r) => n(r.total_net),
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: money(r.total_net) })
							},
							{
								header: "Paid on",
								value: (r) => date(r.paid_date)
							},
							{
								header: "Status",
								value: (r) => r.status,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.status })
							}
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "loans",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: loans,
						rowKey: (r) => r.id,
						exportName: "employee-advances",
						toolbar: edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							onClick: () => setLoanOpen(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Issue advance / loan"]
						}),
						columns: [
							{
								header: "Employee",
								value: (r) => r.employee?.full_name
							},
							{
								header: "Type",
								value: (r) => r.loan_type
							},
							{
								header: "Issued",
								value: (r) => date(r.issue_date)
							},
							{
								header: "Amount",
								align: "right",
								value: (r) => n(r.amount),
								cell: (r) => money(r.amount)
							},
							{
								header: "Monthly installment",
								align: "right",
								value: (r) => n(r.monthly_installment),
								cell: (r) => money(r.monthly_installment)
							},
							{
								header: "Balance",
								align: "right",
								value: (r) => n(r.balance),
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: money(r.balance) })
							},
							{
								header: "Status",
								value: (r) => n(r.balance) > 0 ? "Active" : "Repaid",
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: n(r.balance) > 0 ? "Active" : "Paid" })
							}
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "rules",
					className: "mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-3 text-sm text-muted-foreground",
						children: "Rates are configurable — the sample rules below are placeholders, not official rates. They apply to payroll generated after a change."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
						tableName: "deduction_rules",
						order: "name",
						ascending: true,
						title: "Deduction rule",
						canEdit: edit,
						fields: [
							{
								name: "name",
								label: "Rule name",
								required: true,
								full: true
							},
							{
								name: "calc_type",
								label: "Calculation",
								type: "select",
								options: [{
									value: "percent",
									label: "Percentage"
								}, {
									value: "fixed",
									label: "Fixed amount"
								}]
							},
							{
								name: "basis",
								label: "Based on",
								type: "select",
								options: [{
									value: "basic",
									label: "Basic salary"
								}, {
									value: "gross",
									label: "Gross salary"
								}]
							},
							{
								name: "value",
								label: "Rate (%) or amount (PKR)",
								type: "number"
							},
							{
								name: "min_salary",
								label: "Applies from salary of (PKR)",
								type: "number"
							},
							{
								name: "active",
								label: "Active",
								type: "switch"
							}
						],
						defaults: {
							name: "",
							calc_type: "percent",
							basis: "gross",
							value: 0,
							min_salary: 0,
							active: true
						},
						columns: [
							{
								header: "Rule",
								value: (r) => r.name
							},
							{
								header: "Calculation",
								value: (r) => r.calc_type === "percent" ? `${r.value}% of ${r.basis}` : `${money(r.value)} fixed`
							},
							{
								header: "Threshold",
								align: "right",
								value: (r) => n(r.min_salary),
								cell: (r) => money(r.min_salary)
							},
							{
								header: "Status",
								value: (r) => r.active ? "Active" : "Inactive",
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.active ? "Active" : "Inactive" })
							}
						]
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
			open: genOpen,
			onOpenChange: setGenOpen,
			title: "Run payroll",
			description: "Salaries are calculated from attendance, approved unpaid leave, overtime, advances and the active deduction rules. Re-running a draft month recalculates it.",
			fields: [{
				name: "month",
				label: "Payroll month",
				type: "month",
				required: true
			}],
			initial: { month: today().slice(0, 7) },
			onSubmit: (v) => gen.mutateAsync(v),
			submitLabel: "Calculate payroll"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
			open: loanOpen,
			onOpenChange: setLoanOpen,
			title: "Issue advance or loan",
			description: "Recovered automatically through payroll installments.",
			fields: [
				{
					name: "employee",
					label: "Employee",
					type: "select",
					required: true,
					options: opt(emps.filter((e) => e.status === "Active"), (e) => e.id, (e) => `${e.full_name} (${e.employee_code})`)
				},
				{
					name: "type",
					label: "Type",
					type: "select",
					options: strOpts(["Advance", "Loan"])
				},
				{
					name: "amount",
					label: "Amount (PKR)",
					type: "number",
					required: true
				},
				{
					name: "installment",
					label: "Monthly installment (PKR)",
					type: "number",
					required: true
				},
				{
					name: "date",
					label: "Issue date",
					type: "date",
					required: true
				},
				{
					name: "bank",
					label: "Paid from",
					type: "select",
					required: true,
					options: opt(lk.banks, (b) => b.id, (b) => b.name)
				}
			],
			initial: {
				employee: "",
				type: "Advance",
				amount: "",
				installment: "",
				date: today(),
				bank: lk.banks.find((b) => b.account_type === "Bank")?.id ?? ""
			},
			onSubmit: (v) => loan.mutateAsync(v),
			submitLabel: "Issue and post"
		})
	] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "payroll",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Payroll, {})
});
//#endregion
export { SplitComponent as component };
