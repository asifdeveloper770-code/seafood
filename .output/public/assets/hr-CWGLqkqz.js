import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { a as supabase, d as require_react, i as toast, l as require_jsx_runtime } from "./utils-BXy3gMoN.js";
import { c as useData, d as useAccess, i as PageHeader, o as Status, r as Kpi, s as useAction } from "./ui-C1Q-XUYN.js";
import { a as uploadDocument, i as unwrap, n as openDocument } from "./db-Bn6e-sDw.js";
import { L as createLucideIcon } from "./dist-CyeHULZt.js";
import { A as Check } from "./dropdown-menu-ClQ8cT-R.js";
import { c as SelectItem, l as SelectTrigger, o as Select, p as FileText, s as SelectContent, t as DataTable, u as SelectValue } from "./data-table-BXhQO_JZ.js";
import { t as Save } from "./save-B_W6aDks.js";
import { t as Guard } from "./guard-CuVAat6E.js";
import { t as Trash2 } from "./trash-2-VOh3BMjW.js";
import { t as Upload } from "./upload-CnanYTwt.js";
import { u as X } from "./dist-BlYHV6wl.js";
import { t as Input } from "./input-DexfqyDE.js";
import { t as Button } from "./button-8IxZYsIb.js";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, t as Dialog } from "./dialog-BHITw0id.js";
import { t as Label } from "./label-BwS8DYHa.js";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CmgDLysT.js";
import { f as today, l as n, r as date, s as money } from "./format-Cx2qdv2-.js";
import { a as useLookups, i as strOpts, o as FormDialog, r as opt } from "./lookups-3FvI5Q-E.js";
import { i as updateRow, r as insertRow, t as CrudTable } from "./crud-DcnKTXux.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FolderOpen = createLucideIcon("folder-open", [["path", {
	d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
	key: "usdka0"
}]]);
//#endregion
//#region src/routes/_authenticated/hr.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ATT = [
	"Present",
	"Late",
	"Half-day",
	"Absent",
	"Leave",
	"Holiday"
];
function Hr() {
	const { can } = useAccess();
	const edit = can("hr", "edit");
	const lk = useLookups();
	const emps = useData(["employees"], () => unwrap(supabase.from("employees").select("*").order("employee_code")));
	const leaves = useData(["leaves"], () => unwrap(supabase.from("leaves").select("*, employee:employees(full_name, employee_code)").order("start_date", { ascending: false })));
	const dept = new Map(lk.departments.map((d) => [d.id, d.name]));
	const [docsFor, setDocsFor] = (0, import_react.useState)(null);
	const [leaveOpen, setLeaveOpen] = (0, import_react.useState)(false);
	const addLeave = useAction((v) => insertRow("leaves", v), "Leave application submitted");
	const decide = useAction(({ id, status }) => updateRow("leaves", id, { status }), "Leave application updated");
	const active = emps.filter((e) => e.status === "Active");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "HR & attendance",
			description: "Employee records, daily attendance, leave applications and attendance reports.",
			demo: true
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Employees",
					value: emps.length
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Active",
					value: active.length,
					tone: "success"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Monthly payroll cost",
					value: money(active.reduce((s, e) => s + n(e.basic_salary) + n(e.allowances), 0))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Pending leave requests",
					value: leaves.filter((l) => l.status === "Pending").length,
					tone: "warning"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "employees",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
					className: "flex h-auto flex-wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "employees",
							children: "Employees"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "attendance",
							children: "Daily attendance"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "report",
							children: "Attendance report"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "leave",
							children: "Leave"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "employees",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
						tableName: "employees",
						order: "employee_code",
						ascending: true,
						title: "Employee",
						exportName: "employees",
						canEdit: edit,
						canDelete: false,
						rows: emps,
						filters: [{
							label: "Department",
							options: lk.departments.map((d) => d.name),
							value: (r) => dept.get(r.department_id ?? "")
						}, {
							label: "Status",
							options: [
								"Active",
								"On Leave",
								"Resigned",
								"Terminated"
							],
							value: (r) => r.status
						}],
						extraActions: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							"aria-label": `Documents for ${r.full_name}`,
							onClick: () => setDocsFor(r),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "size-4" })
						}),
						fields: [
							{
								name: "full_name",
								label: "Full name",
								required: true
							},
							{
								name: "cnic",
								label: "CNIC",
								placeholder: "42101-1234567-1"
							},
							{
								name: "phone",
								label: "Phone"
							},
							{
								name: "email",
								label: "Email",
								type: "email"
							},
							{
								name: "department_id",
								label: "Department",
								type: "select",
								required: true,
								options: opt(lk.departments, (d) => d.id, (d) => d.name)
							},
							{
								name: "designation",
								label: "Designation"
							},
							{
								name: "joining_date",
								label: "Joining date",
								type: "date",
								required: true
							},
							{
								name: "status",
								label: "Employment status",
								type: "select",
								options: strOpts([
									"Active",
									"On Leave",
									"Resigned",
									"Terminated"
								])
							},
							{
								name: "basic_salary",
								label: "Basic salary (PKR / month)",
								type: "number"
							},
							{
								name: "allowances",
								label: "Allowances (PKR / month)",
								type: "number"
							},
							{
								name: "overtime_rate",
								label: "Overtime rate (PKR / hour)",
								type: "number"
							},
							{
								name: "bank_name",
								label: "Bank name"
							},
							{
								name: "bank_account_no",
								label: "Bank account number"
							},
							{
								name: "emergency_contact_name",
								label: "Emergency contact"
							},
							{
								name: "emergency_contact_phone",
								label: "Emergency contact phone"
							},
							{
								name: "address",
								label: "Address",
								type: "textarea"
							}
						],
						defaults: {
							full_name: "",
							cnic: "",
							phone: "",
							email: "",
							department_id: "",
							designation: "",
							joining_date: today(),
							status: "Active",
							basic_salary: 0,
							allowances: 0,
							overtime_rate: 0,
							bank_name: "",
							bank_account_no: "",
							emergency_contact_name: "",
							emergency_contact_phone: "",
							address: ""
						},
						columns: [
							{
								header: "ID",
								value: (r) => r.employee_code,
								className: "font-mono text-xs"
							},
							{
								header: "Name",
								value: (r) => r.full_name,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: r.full_name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: r.designation
								})] })
							},
							{
								header: "Department",
								value: (r) => dept.get(r.department_id ?? "")
							},
							{
								header: "CNIC",
								value: (r) => r.cnic
							},
							{
								header: "Phone",
								value: (r) => r.phone
							},
							{
								header: "Joined",
								value: (r) => date(r.joining_date)
							},
							{
								header: "Basic",
								align: "right",
								value: (r) => n(r.basic_salary),
								cell: (r) => money(r.basic_salary)
							},
							{
								header: "Allowances",
								align: "right",
								value: (r) => n(r.allowances),
								cell: (r) => money(r.allowances)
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
					value: "attendance",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DailyAttendance, {
						emps: active,
						dept,
						edit
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "report",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AttendanceReport, {
						emps,
						dept
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "leave",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: leaves,
						rowKey: (r) => r.id,
						exportName: "leave-applications",
						filters: [{
							label: "Status",
							options: [
								"Pending",
								"Approved",
								"Rejected"
							],
							value: (r) => r.status
						}, {
							label: "Type",
							options: [
								"Annual",
								"Sick",
								"Casual",
								"Unpaid"
							],
							value: (r) => r.leave_type
						}],
						toolbar: edit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							onClick: () => setLeaveOpen(true),
							children: "New leave application"
						}),
						columns: [
							{
								header: "Employee",
								value: (r) => r.employee?.full_name
							},
							{
								header: "Type",
								value: (r) => r.leave_type
							},
							{
								header: "From",
								value: (r) => date(r.start_date)
							},
							{
								header: "To",
								value: (r) => date(r.end_date)
							},
							{
								header: "Days",
								align: "right",
								value: (r) => Math.round((new Date(r.end_date).getTime() - new Date(r.start_date).getTime()) / 864e5) + 1
							},
							{
								header: "Reason",
								value: (r) => r.reason
							},
							{
								header: "Status",
								value: (r) => r.status,
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.status })
							},
							{
								header: "",
								value: () => "",
								cell: (r) => edit && r.status === "Pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: "outline",
										onClick: () => decide.mutate({
											id: r.id,
											status: "Approved"
										}),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }), " Approve"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: "ghost",
										onClick: () => decide.mutate({
											id: r.id,
											status: "Rejected"
										}),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), " Reject"]
									})]
								}) : null
							}
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
			open: leaveOpen,
			onOpenChange: setLeaveOpen,
			title: "Leave application",
			fields: [
				{
					name: "employee_id",
					label: "Employee",
					type: "select",
					required: true,
					options: opt(active, (e) => e.id, (e) => `${e.full_name} (${e.employee_code})`)
				},
				{
					name: "leave_type",
					label: "Leave type",
					type: "select",
					options: strOpts([
						"Annual",
						"Sick",
						"Casual",
						"Unpaid"
					])
				},
				{
					name: "start_date",
					label: "From",
					type: "date",
					required: true
				},
				{
					name: "end_date",
					label: "To",
					type: "date",
					required: true
				},
				{
					name: "reason",
					label: "Reason",
					type: "textarea"
				}
			],
			initial: {
				employee_id: "",
				leave_type: "Annual",
				start_date: today(),
				end_date: today(),
				reason: ""
			},
			onSubmit: (v) => addLeave.mutateAsync(v),
			submitLabel: "Submit"
		}),
		docsFor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmployeeDocs, {
			emp: docsFor,
			edit,
			onClose: () => setDocsFor(null)
		})
	] });
}
function DailyAttendance({ emps, dept, edit }) {
	const [d, setD] = (0, import_react.useState)(today());
	const rows = useData(["attendance", d], () => unwrap(supabase.from("attendance").select("*").eq("att_date", d)));
	const existing = (0, import_react.useMemo)(() => new Map(rows.map((r) => [r.employee_id, r])), [rows]);
	const [draft, setDraft] = (0, import_react.useState)({});
	const get = (id) => draft[id] ?? {
		status: existing.get(id)?.status ?? "Present",
		check_in: existing.get(id)?.check_in?.slice(0, 5) ?? "09:00",
		check_out: existing.get(id)?.check_out?.slice(0, 5) ?? "18:00",
		overtime_hours: String(existing.get(id)?.overtime_hours ?? 0)
	};
	const set = (id, patch) => setDraft({
		...draft,
		[id]: {
			...get(id),
			...patch
		}
	});
	const save = useAction(async () => {
		const payload = emps.map((e) => {
			const v = get(e.id);
			const absent = v.status === "Absent" || v.status === "Leave" || v.status === "Holiday";
			return {
				employee_id: e.id,
				att_date: d,
				status: v.status,
				check_in: absent ? null : v.check_in || null,
				check_out: absent ? null : v.check_out || null,
				overtime_hours: Number(v.overtime_hours || 0)
			};
		});
		await unwrap(supabase.from("attendance").upsert(payload, { onConflict: "employee_id,att_date" }));
		setDraft({});
	}, "Attendance saved");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "att-d",
						children: "Date"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "att-d",
						type: "date",
						value: d,
						onChange: (e) => {
							setD(e.target.value);
							setDraft({});
						},
						className: "w-44"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "pb-2 text-sm text-muted-foreground",
					children: rows.length ? `${rows.length} records saved for this day` : "Not recorded yet — defaults shown"
				}),
				edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "ml-auto",
					disabled: save.isPending,
					onClick: () => save.mutate(void 0),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-4" }), " Save attendance"]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			rows: emps,
			rowKey: (r) => r.id,
			filters: [{
				label: "Department",
				options: [.../* @__PURE__ */ new Set([...dept.values()])],
				value: (r) => dept.get(r.department_id ?? "")
			}],
			columns: [
				{
					header: "Employee",
					value: (r) => r.full_name,
					cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: r.full_name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: dept.get(r.department_id ?? "")
					})] })
				},
				{
					header: "Status",
					value: (r) => get(r.id).status,
					cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: get(r.id).status,
						onValueChange: (v) => set(r.id, { status: v }),
						disabled: !edit,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "h-8 w-32",
							"aria-label": `Status for ${r.full_name}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: ATT.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: a,
							children: a
						}, a)) })]
					})
				},
				{
					header: "Check-in",
					value: (r) => get(r.id).check_in,
					cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "time",
						className: "h-8 w-28",
						"aria-label": `Check-in for ${r.full_name}`,
						disabled: !edit,
						value: get(r.id).check_in,
						onChange: (e) => set(r.id, { check_in: e.target.value })
					})
				},
				{
					header: "Check-out",
					value: (r) => get(r.id).check_out,
					cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "time",
						className: "h-8 w-28",
						"aria-label": `Check-out for ${r.full_name}`,
						disabled: !edit,
						value: get(r.id).check_out,
						onChange: (e) => set(r.id, { check_out: e.target.value })
					})
				},
				{
					header: "Overtime (h)",
					value: (r) => get(r.id).overtime_hours,
					cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "number",
						min: 0,
						step: "0.5",
						className: "h-8 w-20",
						"aria-label": `Overtime for ${r.full_name}`,
						disabled: !edit,
						value: get(r.id).overtime_hours,
						onChange: (e) => set(r.id, { overtime_hours: e.target.value })
					})
				}
			]
		})]
	});
}
function AttendanceReport({ emps, dept }) {
	const [month, setMonth] = (0, import_react.useState)(today().slice(0, 7));
	const start = `${month}-01`;
	const endD = new Date(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0);
	const end = `${month}-${String(endD.getDate()).padStart(2, "0")}`;
	const rows = useData(["att-report", month], () => unwrap(supabase.from("attendance").select("employee_id, status, overtime_hours").gte("att_date", start).lte("att_date", end)));
	const per = emps.map((e) => {
		const r = rows.filter((x) => x.employee_id === e.id);
		const c = (s) => r.filter((x) => x.status === s).length;
		return {
			id: e.id,
			name: e.full_name,
			dept: dept.get(e.department_id ?? "") ?? "",
			present: c("Present"),
			late: c("Late"),
			half: c("Half-day"),
			absent: c("Absent"),
			leave: c("Leave"),
			ot: r.reduce((s, x) => s + n(x.overtime_hours), 0),
			days: r.length
		};
	});
	const byDept = [...new Set(per.map((p) => p.dept))].map((d) => {
		const ps = per.filter((p) => p.dept === d);
		const s = (k) => ps.reduce((a, p) => a + Number(p[k]), 0);
		return {
			id: d,
			name: d,
			dept: d,
			present: s("present"),
			late: s("late"),
			half: s("half"),
			absent: s("absent"),
			leave: s("leave"),
			ot: s("ot"),
			days: s("days")
		};
	});
	const cols = (first) => [
		{
			header: first,
			value: (r) => r.name
		},
		{
			header: "Present",
			align: "right",
			value: (r) => r.present
		},
		{
			header: "Late",
			align: "right",
			value: (r) => r.late
		},
		{
			header: "Half-day",
			align: "right",
			value: (r) => r.half
		},
		{
			header: "Absent",
			align: "right",
			value: (r) => r.absent
		},
		{
			header: "Leave",
			align: "right",
			value: (r) => r.leave
		},
		{
			header: "Overtime (h)",
			align: "right",
			value: (r) => r.ot
		},
		{
			header: "Attendance %",
			align: "right",
			value: (r) => r.days ? Math.round((r.present + r.late + r.half * .5) / r.days * 1e3) / 10 : 0,
			cell: (r) => r.days ? `${((r.present + r.late + r.half * .5) / r.days * 100).toFixed(1)}%` : "—"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "rep-m",
					children: "Month"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "rep-m",
					type: "month",
					value: month,
					onChange: (e) => setMonth(e.target.value),
					className: "w-44"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-semibold",
				children: "Department-wise"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				rows: byDept,
				rowKey: (r) => r.id,
				searchable: false,
				exportName: `attendance-by-department-${month}`,
				columns: cols("Department")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-semibold",
				children: "Employee-wise"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				rows: per,
				rowKey: (r) => r.id,
				exportName: `attendance-by-employee-${month}`,
				filters: [{
					label: "Department",
					options: byDept.map((d) => d.name),
					value: (r) => r.dept
				}],
				columns: cols("Employee")
			})
		]
	});
}
function EmployeeDocs({ emp, edit, onClose }) {
	const docs = useData(["emp-docs", emp.id], () => unwrap(supabase.from("employee_documents").select("*").eq("employee_id", emp.id).order("uploaded_at", { ascending: false })));
	const input = (0, import_react.useRef)(null);
	const [type, setType] = (0, import_react.useState)("CNIC copy");
	const upload = useAction(async (f) => {
		const path = await uploadDocument(`employees/${emp.id}`, f);
		await unwrap(supabase.from("employee_documents").insert({
			employee_id: emp.id,
			doc_type: type,
			file_name: f.name,
			file_path: path
		}));
	}, "Document uploaded");
	const del = useAction(async (d) => {
		await supabase.storage.from("documents").remove([d.file_path]);
		await unwrap(supabase.from("employee_documents").delete().eq("id", d.id));
	}, "Document removed");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Documents — ", emp.full_name] }) }),
				edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: type,
							onValueChange: setType,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								"aria-label": "Document type",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: [
								"CNIC copy",
								"Appointment letter",
								"Contract",
								"Educational certificate",
								"Medical certificate",
								"Other"
							].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: t,
								children: t
							}, t)) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: input,
							type: "file",
							className: "hidden",
							"aria-label": "Employee document file",
							onChange: (e) => {
								const f = e.target.files?.[0];
								if (f) upload.mutate(f);
								e.target.value = "";
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							disabled: upload.isPending,
							onClick: () => input.current?.click(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }), " Upload"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "divide-y rounded-md border",
					children: [docs.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 px-3 py-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: d.doc_type
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-xs text-muted-foreground",
								children: d.file_name
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => openDocument(d.file_path).catch((e) => toast.error(e.message)),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" }), " Open"]
							}), edit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "ghost",
								"aria-label": "Remove document",
								onClick: () => del.mutate(d),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-destructive" })
							})]
						})]
					}, d.id)), docs.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "p-3 text-sm text-muted-foreground",
						children: "No documents yet."
					})]
				})
			]
		})
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "hr",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hr, {})
});
//#endregion
export { SplitComponent as component };
