import { o as __toESM } from "../_runtime.mjs";
import { r as rpc } from "./db-Bfzbu74W.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as cva } from "../_libs/class-variance-authority.mjs";
import { n as useSuspenseQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as useQueryClient } from "../_libs/tanstack__react-query2.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ui-C27RgPSo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ROLE_LABELS = {
	admin: "Administrator",
	managing_director: "Managing Director",
	accounts_manager: "Accounts Manager",
	procurement_manager: "Procurement Manager",
	warehouse_manager: "Warehouse Manager",
	export_manager: "Export Manager",
	hr_manager: "HR Manager",
	sales_manager: "Sales Manager",
	staff: "Staff"
};
var GUEST_ACCESS = {
	user_id: "guest",
	full_name: "SeaTrade User",
	email: "",
	roles: ["admin"],
	is_admin: true,
	permissions: {}
};
var accessQuery = {
	queryKey: ["access"],
	queryFn: async () => {
		try {
			return await rpc("my_access") ?? GUEST_ACCESS;
		} catch {
			return GUEST_ACCESS;
		}
	}
};
var Ctx = (0, import_react.createContext)(null);
function AccessProvider({ children }) {
	const { data } = useSuspenseQuery(accessQuery);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value: data,
		children
	});
}
function useAccess() {
	const a = (0, import_react.useContext)(Ctx);
	if (!a) throw new Error("useAccess outside AccessProvider");
	const can = (m, action = "view") => a.is_admin || Boolean(a.permissions[m]?.[action]);
	return {
		...a,
		can
	};
}
/** Suspense data hook: the route shows its pending state until the data arrives. */
function useData(key, fn) {
	return useSuspenseQuery({
		queryKey: key,
		queryFn: fn
	}).data;
}
/** Runs a save or workflow action, shows the outcome, and refreshes every screen's data. */
function useAction(fn, success) {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: fn,
		onSuccess: async () => {
			toast.success(success);
			await qc.invalidateQueries();
		},
		onError: (e) => toast.error(e.message)
	});
}
var badgeVariants = cva("inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2", {
	variants: { variant: {
		default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
		secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
		destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
		outline: "text-foreground"
	} },
	defaultVariants: { variant: "default" }
});
function Badge({ className, variant, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn(badgeVariants({ variant }), className),
		...props
	});
}
function PageHeader({ title, description, actions, demo }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "truncate text-2xl font-semibold tracking-tight text-foreground",
					children: title
				}), demo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoBadge, {})]
			}), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: description
			})]
		}), actions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: actions
		})]
	});
}
function DemoBadge() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "rounded border border-warning/50 bg-warning/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-warning-foreground",
		children: "Demo data"
	});
}
function Kpi({ label, value, sub, icon: Icon, tone = "default" }) {
	const toneCls = {
		default: "bg-secondary text-primary",
		teal: "bg-accent text-accent-foreground",
		success: "bg-success/12 text-success",
		warning: "bg-warning/20 text-warning-foreground",
		danger: "bg-destructive/10 text-destructive"
	}[tone];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border bg-card p-4 shadow-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-wide text-muted-foreground",
					children: label
				}), Icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("grid size-8 shrink-0 place-items-center rounded-md", toneCls),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xl font-semibold tabular text-foreground",
				children: value
			}),
			sub && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted-foreground",
				children: sub
			})
		]
	});
}
function Panel({ title, actions, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("rounded-lg border bg-card shadow-card", className),
		children: [(title || actions) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3",
			children: [title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-semibold text-foreground",
				children: title
			}), actions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: actions
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-4",
			children
		})]
	});
}
var STATUS_TONE = {
	Draft: "bg-muted text-muted-foreground",
	Pending: "bg-warning/20 text-warning-foreground",
	Approved: "bg-accent text-accent-foreground",
	Unpaid: "bg-warning/20 text-warning-foreground",
	"Partially Paid": "bg-accent text-accent-foreground",
	"Partially Received": "bg-accent text-accent-foreground",
	Paid: "bg-success/15 text-success",
	Received: "bg-success/15 text-success",
	Passed: "bg-success/15 text-success",
	Completed: "bg-success/15 text-success",
	Delivered: "bg-success/15 text-success",
	Active: "bg-success/15 text-success",
	Available: "bg-success/15 text-success",
	Present: "bg-success/15 text-success",
	Posted: "bg-success/15 text-success",
	Failed: "bg-destructive/10 text-destructive",
	Rejected: "bg-destructive/10 text-destructive",
	Cancelled: "bg-destructive/10 text-destructive",
	Absent: "bg-destructive/10 text-destructive",
	Reversed: "bg-destructive/10 text-destructive",
	Void: "bg-destructive/10 text-destructive",
	Terminated: "bg-destructive/10 text-destructive",
	Depleted: "bg-muted text-muted-foreground",
	Overdue: "bg-destructive/10 text-destructive"
};
function Status({ value }) {
	const v = value ?? "—";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "outline",
		className: cn("whitespace-nowrap border-transparent font-medium", STATUS_TONE[v] ?? "bg-secondary text-secondary-foreground"),
		children: v
	});
}
function KV({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
		className: "grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3",
		children: items.map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: "text-xs text-muted-foreground",
				children: k
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				className: "mt-0.5 break-words font-medium text-foreground",
				children: v || "—"
			})]
		}, k))
	});
}
//#endregion
export { PageHeader as a, Status as c, useData as d, Kpi as i, useAccess as l, DemoBadge as n, Panel as o, KV as r, ROLE_LABELS as s, AccessProvider as t, useAction as u };
