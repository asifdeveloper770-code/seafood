import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client--I4tNu6-.mjs";
import { a as uploadDocument, i as unwrap, r as rpc } from "./db-Bfzbu74W.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-D-6iHynp.mjs";
import { t as Plus } from "../_libs/lucide-react22.mjs";
import { t as Save } from "../_libs/lucide-react24.mjs";
import { t as Upload } from "../_libs/lucide-react29.mjs";
import { t as X } from "../_libs/lucide-react31.mjs";
import { t as Checkbox } from "./checkbox-PapCBNFB.mjs";
import { a as SelectTrigger, i as SelectItem, n as Select, o as SelectValue, r as SelectContent, t as DataTable } from "./data-table-DAANfGjB.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-B2zMFGs3.mjs";
import { f as today, r as date } from "./format-Cx2qdv2-.mjs";
import { a as PageHeader, c as Status, d as useData, l as useAccess, o as Panel, s as ROLE_LABELS, u as useAction } from "./ui-C27RgPSo.mjs";
import { c as strOpts, i as FormFields, l as useLookups, o as cleanValues, s as opt, t as DOC_TYPES } from "./lookups-C6s3F14U.mjs";
import { i as updateRow, n as deleteRow, r as insertRow, t as CrudTable } from "./crud-CkXKbpO3.mjs";
import { t as Guard } from "./guard-DN0ICbtK.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-BDBqkoj-~settings-YfgjNK_S~route-JGBNsfLu~dashboard-ujR~owy9naz2+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-YfgjNK_S.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MODULES = [
	"dashboard",
	"commodities",
	"procurement",
	"inventory",
	"processing",
	"exports",
	"crm",
	"accounting",
	"hr",
	"payroll",
	"logistics",
	"reports",
	"settings",
	"audit"
];
var ROLES = Object.keys(ROLE_LABELS).filter((r) => r !== "admin");
var NOTIF_TYPES = [
	["low_stock", "Low inventory"],
	["holding_time", "Holding time"],
	["unusual_adjustment", "Unusual inventory adjustments"],
	["supplier_payment_due", "Pending supplier payments"],
	["customer_invoice_overdue", "Overdue customer invoices"],
	["shipment_upcoming", "Upcoming shipments"],
	["shipment_delayed", "Delayed shipments"],
	["documents_pending", "Pending export documents"],
	["quality_issue", "Processing quality issues"],
	["payroll_pending_approval", "Payroll pending approval"],
	["salary_payment_due", "Salary payment reminders"]
];
function Settings$1() {
	const { can, is_admin } = useAccess();
	const edit = can("settings", "edit");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "System settings",
		description: "Company profile, users and permissions, currencies and master data."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
		defaultValue: "company",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
				className: "flex h-auto flex-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "company",
						children: "Company"
					}),
					is_admin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "users",
						children: "Users & roles"
					}),
					is_admin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "permissions",
						children: "Permissions"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "notifications",
						children: "Notification preferences"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "finance",
						children: "Financial year & currencies"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "master",
						children: "Master data"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "documents",
						children: "Document requirements"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "numbering",
						children: "Document numbering"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "company",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Company, { edit })
			}),
			is_admin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "users",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users$1, {})
			}),
			is_admin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "permissions",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Permissions, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "notifications",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotifPrefs, { edit })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "finance",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Finance, { edit })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "master",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Master, { edit })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "documents",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocReqs, { edit })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "numbering",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Numbering, { edit })
			})
		]
	})] });
}
function Company({ edit }) {
	const c = useData(["company-full"], () => unwrap(supabase.from("company_settings").select("*").maybeSingle()));
	const fields = [
		{
			name: "name",
			label: "Company name",
			required: true
		},
		{
			name: "ntn",
			label: "NTN / tax number"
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
			name: "tagline",
			label: "Tagline",
			full: true
		},
		{
			name: "address",
			label: "Address",
			type: "textarea"
		},
		{
			name: "demo_mode",
			label: "Show DEMO DATA labels",
			type: "switch"
		}
	];
	const init = c && "id" in c ? {
		name: c.name,
		ntn: c.ntn,
		phone: c.phone,
		email: c.email,
		tagline: c.tagline,
		address: c.address,
		demo_mode: c.demo_mode
	} : {};
	const [v, setV] = (0, import_react.useState)(init);
	const save = useAction(() => updateRow("company_settings", "1", {
		...cleanValues(fields, v),
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	}), "Company settings saved");
	const file = (0, import_react.useRef)(null);
	const logo = useAction(async (f) => {
		const path = await uploadDocument("company", f);
		await updateRow("company_settings", "1", { logo_path: path });
	}, "Logo uploaded");
	const [logoUrl, setLogoUrl] = (0, import_react.useState)(null);
	const logoPath = c && "logo_path" in c ? c.logo_path : null;
	(0, import_react.useEffect)(() => {
		if (logoPath) supabase.storage.from("documents").createSignedUrl(logoPath, 3600).then((r) => setLogoUrl(r.data?.signedUrl ?? null));
	}, [logoPath]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Company information",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				disabled: !edit,
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormFields, {
					fields,
					values: v,
					onChange: (k, x) => setV({
						...v,
						[k]: x
					})
				}), edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => save.mutate(void 0),
					disabled: save.isPending,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-4" }), " Save"]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "Company logo",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid aspect-video place-items-center rounded-md border bg-muted",
					children: logoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: logoUrl,
						alt: "Company logo",
						className: "max-h-28 object-contain"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: "No logo uploaded"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: file,
					type: "file",
					accept: "image/*",
					className: "hidden",
					"aria-label": "Logo file",
					onChange: (e) => {
						const f = e.target.files?.[0];
						if (f) {
							setLogoUrl(null);
							logo.mutate(f);
						}
						e.target.value = "";
					}
				}),
				edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					className: "mt-3 w-full",
					onClick: () => file.current?.click(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }), " Upload logo"]
				})
			]
		})]
	});
}
function Users$1() {
	const users = useData(["admin-users"], () => rpc("admin_list_users"));
	const { user_id } = useAccess();
	const [pick, setPick] = (0, import_react.useState)({});
	const add = useAction(({ uid, role }) => insertRow("user_roles", {
		user_id: uid,
		role
	}), "Role assigned");
	const remove = useAction(async ({ uid, role }) => unwrap(supabase.from("user_roles").delete().eq("user_id", uid).eq("role", role)), "Role removed");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		title: "Users and roles",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-muted-foreground",
			children: "People create their own account on the sign-in page; assign their roles here. A user can hold several roles."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			rows: users,
			rowKey: (r) => r.id,
			columns: [
				{
					header: "User",
					value: (r) => r.full_name,
					cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: r.full_name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: r.email
					})] })
				},
				{
					header: "Joined",
					value: (r) => date(r.created_at)
				},
				{
					header: "Roles",
					value: (r) => r.roles.join(", "),
					cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1",
						children: r.roles.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 rounded bg-secondary px-2 py-0.5 text-xs",
							children: [ROLE_LABELS[role] ?? role, !(r.id === user_id && role === "admin") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": `Remove ${ROLE_LABELS[role] ?? role}`,
								onClick: () => remove.mutate({
									uid: r.id,
									role
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3" })
							})]
						}, role))
					})
				},
				{
					header: "Add role",
					value: () => "",
					cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: pick[r.id] ?? "",
							onValueChange: (v) => setPick({
								...pick,
								[r.id]: v
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "h-8 w-48",
								"aria-label": `Role for ${r.full_name}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Choose role" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: Object.entries(ROLE_LABELS).filter(([k]) => !r.roles.includes(k)).map(([k, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: k,
								children: l
							}, k)) })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							disabled: !pick[r.id],
							onClick: () => add.mutate({
								uid: r.id,
								role: pick[r.id] ?? ""
							}),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
						})]
					})
				}
			]
		})]
	});
}
function Permissions() {
	const rows = useData(["role-perms"], () => unwrap(supabase.from("role_permissions").select("*")));
	const get = (role, m) => rows.find((r) => r.role === role && r.module === m);
	const set = useAction(async ({ role, module, field, value }) => {
		const cur = get(role, module);
		const next = {
			can_view: cur?.can_view ?? false,
			can_edit: cur?.can_edit ?? false,
			[field]: value
		};
		if (field === "can_edit" && value) next.can_view = true;
		if (field === "can_view" && !value) next.can_edit = false;
		await unwrap(supabase.from("role_permissions").upsert({
			role,
			module,
			...next
		}, { onConflict: "role,module" }));
	}, "Permission updated");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		title: "Role permissions",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-muted-foreground",
			children: "Administrators always have full access. Changes take effect immediately and are enforced by the database for every request."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto rounded-md border",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "bg-muted/60",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "p-2 text-left",
						children: "Module"
					}), ROLES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "p-2 text-center font-semibold",
						children: ROLE_LABELS[r]
					}, r))] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: MODULES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "p-2 font-medium capitalize",
						children: m
					}), ROLES.map((r) => {
						const p = get(r, m);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "p-2 text-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										"aria-label": `${ROLE_LABELS[r]} view ${m}`,
										checked: p?.can_view ?? false,
										onCheckedChange: (c) => set.mutate({
											role: r,
											module: m,
											field: "can_view",
											value: c === true
										})
									}), "View"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										"aria-label": `${ROLE_LABELS[r]} edit ${m}`,
										checked: p?.can_edit ?? false,
										onCheckedChange: (c) => set.mutate({
											role: r,
											module: m,
											field: "can_edit",
											value: c === true
										})
									}), "Edit"]
								})]
							})
						}, r);
					})]
				}, m)) })]
			})
		})]
	});
}
function NotifPrefs({ edit }) {
	const rows = useData(["notif-prefs"], () => unwrap(supabase.from("notification_preferences").select("*")));
	const enabled = (role, t) => rows.find((r) => r.role === role && r.type === t)?.enabled ?? true;
	const set = useAction(({ role, type, value }) => unwrap(supabase.from("notification_preferences").upsert({
		role,
		type,
		enabled: value
	}, { onConflict: "role,type" })), "Preference saved");
	const roles = Object.keys(ROLE_LABELS);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		title: "Notification preferences by role",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-muted-foreground",
			children: "A role only sees alerts for modules it can view. Untick to mute an alert type for that role."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto rounded-md border",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "bg-muted/60",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "p-2 text-left",
						children: "Alert"
					}), roles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "p-2 text-center",
						children: ROLE_LABELS[r]
					}, r))] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: NOTIF_TYPES.map(([t, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "p-2 font-medium",
						children: l
					}), roles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "p-2 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							"aria-label": `${l} for ${ROLE_LABELS[r]}`,
							disabled: !edit,
							checked: enabled(r, t),
							onCheckedChange: (c) => set.mutate({
								role: r,
								type: t,
								value: c === true
							})
						})
					}, r))]
				}, t)) })]
			})
		})]
	});
}
function Finance({ edit }) {
	const lk = useLookups();
	const currencies = useData(["currencies-all"], async () => (await unwrap(supabase.from("currencies").select("*").order("code"))).map((c) => ({
		...c,
		id: c.code
	})));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Financial years",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
					tableName: "financial_years",
					order: "start_date",
					title: "Financial year",
					canEdit: edit,
					fields: [
						{
							name: "name",
							label: "Name",
							required: true
						},
						{
							name: "start_date",
							label: "Start",
							type: "date",
							required: true
						},
						{
							name: "end_date",
							label: "End",
							type: "date",
							required: true
						},
						{
							name: "is_current",
							label: "Current year",
							type: "switch"
						}
					],
					defaults: {
						name: "",
						start_date: "",
						end_date: "",
						is_current: false
					},
					columns: [
						{
							header: "Year",
							value: (r) => r.name
						},
						{
							header: "Start",
							value: (r) => date(r.start_date)
						},
						{
							header: "End",
							value: (r) => date(r.end_date)
						},
						{
							header: "Current",
							value: (r) => r.is_current ? "Yes" : "",
							cell: (r) => r.is_current ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: "Active" }) : ""
						}
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Currencies (base currency: PKR)",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CurrencyTable, {
					rows: currencies,
					edit
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Exchange rates (PKR per unit) — transaction-date rates",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
					tableName: "exchange_rates",
					order: "rate_date",
					title: "Exchange rate",
					exportName: "exchange-rates",
					canEdit: edit,
					filters: [{
						label: "Currency",
						options: lk.currencies.map((c) => c.code),
						value: (r) => r.currency_code
					}],
					fields: [
						{
							name: "currency_code",
							label: "Currency",
							type: "select",
							required: true,
							options: opt(lk.currencies.filter((c) => c.code !== "PKR"), (c) => c.code, (c) => c.code)
						},
						{
							name: "rate_date",
							label: "Date",
							type: "date",
							required: true
						},
						{
							name: "rate",
							label: "Rate (PKR)",
							type: "number",
							required: true
						}
					],
					defaults: {
						currency_code: "USD",
						rate_date: today(),
						rate: ""
					},
					columns: [
						{
							header: "Currency",
							value: (r) => r.currency_code
						},
						{
							header: "Date",
							value: (r) => date(r.rate_date)
						},
						{
							header: "Rate",
							align: "right",
							value: (r) => r.rate
						}
					]
				})
			})
		]
	});
}
function CurrencyTable({ rows, edit }) {
	const add = useAction((v) => insertRow("currencies", v), "Currency added");
	const toggle = useAction((c) => updateRow("currencies", c.code, { active: !c.active }, "code"), "Currency updated");
	const del = useAction((c) => deleteRow("currencies", c.code, "code"), "Currency removed");
	const [v, setV] = (0, import_react.useState)({
		code: "",
		name: "",
		symbol: ""
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			rows,
			rowKey: (r) => r.code,
			searchable: false,
			columns: [
				{
					header: "Code",
					value: (r) => r.code
				},
				{
					header: "Name",
					value: (r) => r.name
				},
				{
					header: "Symbol",
					value: (r) => r.symbol
				},
				{
					header: "Status",
					value: (r) => r.is_base ? "Base" : r.active ? "Active" : "Inactive",
					cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.is_base ? "Base currency" : r.active ? "Active" : "Inactive" })
				},
				{
					header: "",
					value: () => "",
					cell: (r) => edit && !r.is_base ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "ghost",
							onClick: () => toggle.mutate(r),
							children: r.active ? "Deactivate" : "Activate"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "ghost",
							onClick: () => del.mutate(r),
							children: "Delete"
						})]
					}) : null
				}
			]
		}), edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end gap-2 rounded-md border p-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormFields, {
					fields: [
						{
							name: "code",
							label: "Code (e.g. GBP)",
							required: true
						},
						{
							name: "name",
							label: "Name",
							required: true
						},
						{
							name: "symbol",
							label: "Symbol"
						}
					],
					values: v,
					onChange: (k, x) => setV({
						...v,
						[k]: x
					})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				disabled: !v["code"] || !v["name"],
				onClick: () => add.mutate({
					code: String(v["code"]).toUpperCase(),
					name: v["name"] ?? "",
					symbol: v["symbol"] ?? ""
				}, { onSuccess: () => setV({
					code: "",
					name: "",
					symbol: ""
				}) }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Add currency"]
			})]
		})]
	});
}
function Master({ edit }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 xl:grid-cols-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Countries",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
					tableName: "countries",
					order: "name",
					ascending: true,
					title: "Country",
					canEdit: edit,
					fields: [
						{
							name: "name",
							label: "Country",
							required: true
						},
						{
							name: "code",
							label: "ISO code"
						},
						{
							name: "active",
							label: "Active",
							type: "switch"
						}
					],
					defaults: {
						name: "",
						code: "",
						active: true
					},
					columns: [{
						header: "Country",
						value: (r) => r.name
					}, {
						header: "Code",
						value: (r) => r.code
					}]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Departments",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
					tableName: "departments",
					order: "name",
					ascending: true,
					title: "Department",
					canEdit: edit,
					fields: [{
						name: "name",
						label: "Department",
						required: true
					}, {
						name: "active",
						label: "Active",
						type: "switch"
					}],
					defaults: {
						name: "",
						active: true
					},
					columns: [{
						header: "Department",
						value: (r) => r.name
					}]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Units of measurement",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
					tableName: "units",
					order: "name",
					ascending: true,
					title: "Unit",
					canEdit: edit,
					fields: [{
						name: "name",
						label: "Unit",
						required: true
					}, {
						name: "abbreviation",
						label: "Abbreviation",
						required: true
					}],
					defaults: {
						name: "",
						abbreviation: ""
					},
					columns: [{
						header: "Unit",
						value: (r) => r.name
					}, {
						header: "Abbreviation",
						value: (r) => r.abbreviation
					}]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Payment methods",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
					tableName: "payment_methods",
					order: "name",
					ascending: true,
					title: "Payment method",
					canEdit: edit,
					fields: [{
						name: "name",
						label: "Method",
						required: true
					}, {
						name: "active",
						label: "Active",
						type: "switch"
					}],
					defaults: {
						name: "",
						active: true
					},
					columns: [{
						header: "Method",
						value: (r) => r.name
					}]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Tax configurations (payroll deductions)",
				className: "xl:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
					tableName: "deduction_rules",
					order: "name",
					ascending: true,
					title: "Tax rule",
					canEdit: edit || false,
					fields: [
						{
							name: "name",
							label: "Name",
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
								label: "Fixed"
							}]
						},
						{
							name: "basis",
							label: "Basis",
							type: "select",
							options: [{
								value: "basic",
								label: "Basic"
							}, {
								value: "gross",
								label: "Gross"
							}]
						},
						{
							name: "value",
							label: "Rate / amount",
							type: "number"
						},
						{
							name: "min_salary",
							label: "Threshold (PKR)",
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
							value: (r) => r.calc_type === "percent" ? `${r.value}% of ${r.basis}` : `PKR ${r.value}`
						},
						{
							header: "Threshold",
							value: (r) => r.min_salary
						}
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-3 text-sm xl:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: "Also configured in their modules:"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/commodities",
						className: "text-teal hover:underline",
						children: "Commodities & product grades"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/inventory",
						className: "text-teal hover:underline",
						children: "Warehouses"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/accounting",
						className: "text-teal hover:underline",
						children: "Chart of accounts & bank accounts"
					})
				]
			})
		]
	});
}
function DocReqs({ edit }) {
	const lk = useLookups();
	const ctry = new Map(lk.countries.map((c) => [c.id, c.name]));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		title: "Export document requirements",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-muted-foreground",
			children: "Set which documents each shipment needs by destination country and commodity category. Leave country or category blank to apply to all. Orders cannot reach \"Ready for Dispatch\" until the required documents are uploaded."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
			tableName: "document_requirements",
			order: "doc_type",
			ascending: true,
			title: "Requirement",
			canEdit: edit,
			toFormValues: (r) => ({
				doc_type: r.doc_type,
				country_id: r.country_id ?? "",
				commodity_category: r.commodity_category ?? "",
				required: r.required
			}),
			fields: [
				{
					name: "doc_type",
					label: "Document",
					type: "select",
					required: true,
					options: strOpts(DOC_TYPES)
				},
				{
					name: "country_id",
					label: "Destination country",
					type: "select",
					options: [{
						value: "",
						label: "All countries"
					}, ...opt(lk.countries, (c) => c.id, (c) => c.name)]
				},
				{
					name: "commodity_category",
					label: "Commodity category",
					type: "select",
					options: [{
						value: "",
						label: "All categories"
					}, ...strOpts([
						"Crab",
						"Lobster",
						"Shrimp",
						"Prawn",
						"Other Seafood"
					])]
				},
				{
					name: "required",
					label: "Required",
					type: "switch"
				}
			],
			defaults: {
				doc_type: "Health Certificate",
				country_id: "",
				commodity_category: "",
				required: true
			},
			columns: [
				{
					header: "Document",
					value: (r) => r.doc_type
				},
				{
					header: "Country",
					value: (r) => r.country_id ? ctry.get(r.country_id) : "All countries"
				},
				{
					header: "Commodity",
					value: (r) => r.commodity_category || "All categories"
				},
				{
					header: "Required",
					value: (r) => r.required ? "Yes" : "No"
				}
			]
		})]
	});
}
function Numbering({ edit }) {
	const rows = useData(["doc-seq"], async () => (await unwrap(supabase.from("doc_sequences").select("*").order("label"))).map((r) => ({
		...r,
		id: r.doc_type
	})));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: "Document numbering",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
			tableName: "doc_sequences",
			order: "label",
			ascending: true,
			title: "Numbering",
			rows,
			idKey: "doc_type",
			allowCreate: false,
			canEdit: edit,
			canDelete: false,
			fields: [
				{
					name: "prefix",
					label: "Prefix",
					required: true
				},
				{
					name: "next_number",
					label: "Next number",
					type: "number"
				},
				{
					name: "padding",
					label: "Digits",
					type: "number"
				}
			],
			defaults: {
				prefix: "",
				next_number: 1,
				padding: 4
			},
			columns: [
				{
					header: "Document",
					value: (r) => r.label
				},
				{
					header: "Prefix",
					value: (r) => r.prefix
				},
				{
					header: "Next number",
					value: (r) => `${r.prefix}${String(r.next_number).padStart(r.padding, "0")}`
				}
			]
		})
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "settings",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings$1, {})
});
//#endregion
export { SplitComponent as component };
