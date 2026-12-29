import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client--I4tNu6-.mjs";
import { i as unwrap, r as rpc } from "./db-Bfzbu74W.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-D-6iHynp.mjs";
import { t as ArrowLeft } from "../_libs/lucide-react4.mjs";
import { r as Check } from "../_libs/lucide-react10.mjs";
import { t as FileDown } from "../_libs/lucide-react16.mjs";
import { t as Pencil } from "../_libs/lucide-react21.mjs";
import { t as Wallet } from "../_libs/lucide-react30.mjs";
import { c as exportDocumentPdf, t as DataTable } from "./data-table-DAANfGjB.mjs";
import { c as monthLabel, f as today, l as n, r as date, s as money } from "./format-Cx2qdv2-.mjs";
import { a as PageHeader, c as Status, d as useData, i as Kpi, l as useAccess, u as useAction } from "./ui-C27RgPSo.mjs";
import { t as ConfirmButton } from "./confirm-DIUBhTNG.mjs";
import { l as useLookups, r as FormDialog, s as opt } from "./lookups-C6s3F14U.mjs";
import { t as Guard } from "./guard-DN0ICbtK.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-BDBqkoj-~settings-YfgjNK_S~route-JGBNsfLu~dashboard-ujR~owy9naz2+[...].mjs";
import { t as Route } from "./payroll._id-xUeVFK_S.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/payroll._id-cH13rEJp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PayrollRun() {
	const { id } = Route.useParams();
	const { can } = useAccess();
	const edit = can("payroll", "edit");
	const lk = useLookups();
	const run = useData(["payroll-run", id], () => unwrap(supabase.from("payroll_runs").select("*").eq("id", id).maybeSingle()));
	const slips = useData(["payslips", id], () => unwrap(supabase.from("payroll").select("*, employee:employees(full_name, employee_code, designation, cnic, bank_name, bank_account_no, department:departments(name))").eq("payroll_run_id", id)));
	const company = useData(["company-full"], () => unwrap(supabase.from("company_settings").select("*").maybeSingle()));
	const [adj, setAdj] = (0, import_react.useState)(null);
	const [payOpen, setPayOpen] = (0, import_react.useState)(false);
	const approve = useAction(() => rpc("approve_payroll", { p_run: id }), "Payroll approved and salary expense posted");
	const regen = useAction(() => rpc("generate_payroll", { p_month: run && "period_month" in run ? run.period_month : today() }), "Payroll recalculated");
	const pay = useAction((v) => rpc("pay_payroll", {
		p_run: id,
		p_bank: v["bank"],
		p_date: v["date"]
	}), "Salaries paid and posted");
	const update = useAction((v) => rpc("update_payslip", {
		p_id: adj?.id,
		p_bonus: v["bonus"],
		p_other_deductions: v["other"]
	}), "Payslip updated");
	if (!run || !("id" in run)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "Payroll run not found."
	});
	const sorted = [...slips].sort((a, b) => (a.employee?.employee_code ?? "").localeCompare(b.employee?.employee_code ?? ""));
	async function slipPdf(s) {
		if (!run || !("id" in run)) return;
		const c = company && "name" in company ? company : null;
		const br = Array.isArray(s.breakdown) ? s.breakdown : [];
		await exportDocumentPdf({
			title: "Salary slip",
			number: `${run.run_number}-${s.employee?.employee_code ?? ""}`,
			company: {
				name: c?.name ?? "",
				address: c?.address ?? "",
				phone: c?.phone ?? "",
				email: c?.email ?? ""
			},
			partyTitle: "Employee",
			partyLines: [
				`${s.employee?.full_name ?? ""} (${s.employee?.employee_code ?? ""})`,
				`${s.employee?.designation ?? ""} · ${s.employee?.department?.name ?? ""}`,
				`CNIC ${s.employee?.cnic ?? ""}`,
				`${s.employee?.bank_name ?? ""} ${s.employee?.bank_account_no ?? ""}`
			],
			meta: [
				["Pay period", monthLabel(run.period_month)],
				["Working days", String(s.working_days)],
				["Days present", String(s.present_days)],
				["Absent / unpaid leave", `${s.absent_days} / ${s.unpaid_leave_days}`],
				["Overtime hours", String(s.overtime_hours)],
				["Status", s.payment_status]
			],
			table: {
				head: [
					"Earnings",
					"Amount",
					"Deductions",
					"Amount"
				],
				body: (() => {
					const earn = [
						["Basic salary", n(s.basic)],
						["Allowances", n(s.allowances)],
						["Overtime", n(s.overtime_pay)],
						["Bonus", n(s.bonus)]
					];
					const ded = [
						["Absence / unpaid leave", n(s.absence_deduction)],
						...br.map((b) => [b.name, n(b.amount)]),
						["Advance / loan recovery", n(s.loan_deduction)],
						["Other deductions", n(s.other_deductions)]
					];
					const rows = Math.max(earn.length, ded.length);
					return Array.from({ length: rows }, (_, i) => [
						earn[i]?.[0] ?? "",
						earn[i] ? money(earn[i]?.[1]) : "",
						ded[i]?.[0] ?? "",
						ded[i] ? money(ded[i]?.[1]) : ""
					]);
				})()
			},
			totals: [
				["Gross salary", money(s.gross)],
				["Total deductions", money(n(s.gross) - n(s.net))],
				["Net salary", money(s.net)]
			],
			footer: "This is a system-generated salary slip."
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/payroll",
				className: "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Payroll"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: `Payroll ${monthLabel(run.period_month)}`,
				description: `${run.run_number} · ${slips.length} employees`,
				demo: true,
				actions: edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [run.status === "Draft" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => regen.mutate(void 0),
					children: "Recalculate"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmButton, {
					title: "Approve this payroll?",
					description: "Salary expense and payables are posted to the accounts. Payslips can no longer be adjusted.",
					onConfirm: () => approve.mutateAsync(void 0),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }), " Approve payroll"] })
				})] }), run.status === "Approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => setPayOpen(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-4" }), " Record salary payment"]
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3 lg:grid-cols-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Status",
						value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: run.status }),
						sub: run.approved_at ? `Approved ${date(run.approved_at)}` : void 0
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Gross",
						value: money(run.total_gross)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Deductions",
						value: money(run.total_deductions)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Net pay",
						value: money(run.total_net),
						tone: "teal"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Paid on",
						value: date(run.paid_date)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				rows: sorted,
				rowKey: (r) => r.id,
				exportName: `payroll-${run.period_month.slice(0, 7)}`,
				columns: [
					{
						header: "Employee",
						value: (r) => r.employee?.full_name,
						cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: r.employee?.full_name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								r.employee?.employee_code,
								" · ",
								r.employee?.department?.name
							]
						})] })
					},
					{
						header: "Present",
						align: "right",
						value: (r) => `${n(r.present_days)}/${r.working_days}`
					},
					{
						header: "Absent",
						align: "right",
						value: (r) => n(r.absent_days) + n(r.unpaid_leave_days)
					},
					{
						header: "OT h",
						align: "right",
						value: (r) => n(r.overtime_hours)
					},
					{
						header: "Basic",
						align: "right",
						value: (r) => n(r.basic),
						cell: (r) => money(r.basic)
					},
					{
						header: "Allowances",
						align: "right",
						value: (r) => n(r.allowances),
						cell: (r) => money(r.allowances)
					},
					{
						header: "Overtime",
						align: "right",
						value: (r) => n(r.overtime_pay),
						cell: (r) => money(r.overtime_pay)
					},
					{
						header: "Bonus",
						align: "right",
						value: (r) => n(r.bonus),
						cell: (r) => money(r.bonus)
					},
					{
						header: "Absence ded.",
						align: "right",
						value: (r) => n(r.absence_deduction),
						cell: (r) => money(r.absence_deduction)
					},
					{
						header: "Gross",
						align: "right",
						value: (r) => n(r.gross),
						cell: (r) => money(r.gross)
					},
					{
						header: "Tax & statutory",
						align: "right",
						value: (r) => n(r.statutory_deductions),
						cell: (r) => money(r.statutory_deductions)
					},
					{
						header: "Advance rec.",
						align: "right",
						value: (r) => n(r.loan_deduction),
						cell: (r) => money(r.loan_deduction)
					},
					{
						header: "Other ded.",
						align: "right",
						value: (r) => n(r.other_deductions),
						cell: (r) => money(r.other_deductions)
					},
					{
						header: "Net",
						align: "right",
						value: (r) => n(r.net),
						cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: money(r.net) })
					},
					{
						header: "Payment",
						value: (r) => r.payment_status,
						cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.payment_status })
					},
					{
						header: "",
						value: () => "",
						cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-1",
							children: [edit && run.status === "Draft" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "ghost",
								"aria-label": `Adjust ${r.employee?.full_name ?? ""}`,
								onClick: () => setAdj(r),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => void slipPdf(r),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-4" }), " Slip"]
							})]
						})
					}
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
				open: !!adj,
				onOpenChange: (o) => !o && setAdj(null),
				title: `Adjust payslip — ${adj?.employee?.full_name ?? ""}`,
				fields: [{
					name: "bonus",
					label: "Bonus (PKR)",
					type: "number"
				}, {
					name: "other",
					label: "Other authorised deductions (PKR)",
					type: "number"
				}],
				initial: {
					bonus: adj?.bonus ?? 0,
					other: adj?.other_deductions ?? 0
				},
				onSubmit: (v) => update.mutateAsync(v)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
				open: payOpen,
				onOpenChange: setPayOpen,
				title: "Record salary payment",
				description: `Net salaries of ${money(run.total_net)} are paid and posted.`,
				fields: [{
					name: "bank",
					label: "Paid from",
					type: "select",
					required: true,
					options: opt(lk.banks, (b) => b.id, (b) => b.name)
				}, {
					name: "date",
					label: "Payment date",
					type: "date",
					required: true
				}],
				initial: {
					bank: lk.banks.find((b) => b.account_type === "Bank")?.id ?? "",
					date: today()
				},
				onSubmit: (v) => pay.mutateAsync(v),
				submitLabel: "Pay salaries"
			})
		]
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "payroll",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PayrollRun, {})
});
//#endregion
export { SplitComponent as component };
