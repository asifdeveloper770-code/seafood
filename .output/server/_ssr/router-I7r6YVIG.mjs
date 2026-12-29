import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-DSzeReva.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query2.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core3.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { j as redirect } from "../_libs/@tanstack/react-router~server-DWtP3AmI~router-I7r6YVIG~settings-C7GR_nnv~route-DEqmwI~gjoqkxfe+[...].mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-I7r6YVIG~settings-C7GR_nnv~route-DEqmwIG2~dashboard-BOG~ke2no304+[...].mjs";
import { n as HeadContent, r as createRouter, t as Scripts } from "../_libs/@tanstack/react-router~router-I7r6YVIG+[...].mjs";
import { n as createFileRoute, r as createRootRouteWithContext, t as lazyRouteComponent } from "../_libs/@tanstack/react-router~router-I7r6YVIG~dashboard-BOGJFxb1~reports-BxCX5yj2~procuremen~hz01154a+[...].mjs";
import { n as Outlet } from "../_libs/@tanstack/react-router~server-DWtP3AmI~router-I7r6YVIG~route-DEqmwIG2+[...].mjs";
import { t as useRouter } from "../_libs/tanstack__react-router2.mjs";
import { t as pageHead } from "./head-ziMNsPFt.mjs";
import { t as Route$17 } from "./crm.customers._id-C4Rj4qcg.mjs";
import { t as Route$18 } from "./dashboard-BOhyuLmZ.mjs";
import { t as Route$19 } from "./exports._id-Cdpy5BPa.mjs";
import { t as Route$20 } from "./payroll._id-1LdoBD6J.mjs";
import { t as Route$21 } from "./procurement.index-CsxGo1og.mjs";
import { t as Route$22 } from "./procurement.po._id-D8PvtkQh.mjs";
import { t as Route$23 } from "./procurement.suppliers._id-D2n1Aqvt.mjs";
import { t as Route$24 } from "./reports-LPncIFZ-.mjs";
import { t as PageLoading } from "./page-loading-DFXRaLpI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-I7r6YVIG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var styles_default = "/assets/styles-CPYMSCZa.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				error instanceof Error && error.message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 rounded-md border border-border bg-muted/50 px-3 py-2 text-xs text-muted-foreground",
					children: error.message
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$16 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "SeaTrade ERP — Seafood Export Management" },
			{
				name: "description",
				content: "Complete control over your seafood export business: procurement, inventory, processing, exports, finance, HR and payroll."
			},
			{
				name: "author",
				content: "SeaTrade ERP"
			},
			{
				property: "og:title",
				content: "SeaTrade ERP — Seafood Export Management"
			},
			{
				property: "og:description",
				content: "Complete control over your seafood export business: procurement, inventory, processing, exports, finance, HR and payroll."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:site",
				content: "@Lovable"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.svg",
				type: "image/svg+xml"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$16.useRouteContext();
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		try {
			const { data } = supabase.auth.onAuthStateChange((event) => {
				if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
				router.invalidate();
				if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
			});
			return () => data.subscription.unsubscribe();
		} catch (err) {
			console.error("Failed to subscribe to auth state changes:", err);
			return;
		}
	}, [router, queryClient]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			richColors: true,
			position: "top-right"
		})]
	});
}
var Route$15 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "SeaTrade ERP — Seafood Export Management" },
		{
			name: "description",
			content: "Procurement, inventory, processing, exports, accounting, HR and payroll for seafood exporters."
		},
		{
			property: "og:title",
			content: "SeaTrade ERP — Seafood Export Management"
		},
		{
			property: "og:description",
			content: "Procurement, inventory, processing, exports, accounting, HR and payroll for seafood exporters."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	beforeLoad: () => {
		throw redirect({ to: "/dashboard" });
	}
});
var $$splitComponentImporter$14 = () => import("./route-DEqmwIG2.mjs");
var Route$14 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async () => {
		let user = null;
		try {
			const { data } = await supabase.auth.getUser();
			user = data.user;
		} catch {
			user = null;
		}
		if (!user) throw redirect({ to: "/auth" });
	},
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./auth-CcZ1UFVX.mjs");
var Route$13 = createFileRoute("/auth")({
	ssr: false,
	head: () => ({ meta: [
		{ title: "Sign in — SeaTrade ERP" },
		{
			name: "description",
			content: "Sign in to SeaTrade ERP, the seafood export management platform."
		},
		{
			property: "og:title",
			content: "Sign in — SeaTrade ERP"
		},
		{
			property: "og:description",
			content: "Sign in to SeaTrade ERP, the seafood export management platform."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	beforeLoad: async () => {
		let user = null;
		try {
			const { data } = await supabase.auth.getUser();
			user = data.user;
		} catch {
			user = null;
		}
		if (user) throw redirect({ to: "/dashboard" });
	},
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./reset-password-CHRNEJS5.mjs");
var Route$12 = createFileRoute("/reset-password")({
	ssr: false,
	head: () => ({ meta: [
		{ title: "Set a new password — SeaTrade ERP" },
		{
			name: "description",
			content: "Choose a new password for your SeaTrade ERP account."
		},
		{
			property: "og:title",
			content: "Set a new password — SeaTrade ERP"
		},
		{
			property: "og:description",
			content: "Choose a new password for your SeaTrade ERP account."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./accounting-Dsjbj2aM.mjs");
var Route$11 = createFileRoute("/_authenticated/accounting")({
	head: () => pageHead("Accounting", "Double-entry general ledger, receivables, payables, cash and bank."),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./audit-bp8WdrDj.mjs");
var Route$10 = createFileRoute("/_authenticated/audit")({
	head: () => pageHead("Audit trail", "Who changed what and when."),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./commodities-Bk7Jm4fn.mjs");
var Route$9 = createFileRoute("/_authenticated/commodities")({
	head: () => pageHead("Commodities", "Seafood products, grades and specifications."),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./hr-D7Z3L0ox.mjs");
var Route$8 = createFileRoute("/_authenticated/hr")({
	head: () => pageHead("HR & attendance", "Employees, attendance and leave."),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./inventory-DWfArm_F.mjs");
var Route$7 = createFileRoute("/_authenticated/inventory")({
	head: () => pageHead("Inventory", "Batches, warehouses, stock movements and traceability."),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./logistics-CqP9E7nY.mjs");
var Route$6 = createFileRoute("/_authenticated/logistics")({
	head: () => pageHead("Logistics", "Vehicles, drivers, transport vendors, trips and delivery confirmation."),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./notifications-WwPJV_em.mjs");
var Route$5 = createFileRoute("/_authenticated/notifications")({
	head: () => pageHead("Notifications", "Alerts for stock, payments, shipments, quality and payroll."),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./processing-BHoOfbGF.mjs");
var Route$4 = createFileRoute("/_authenticated/processing")({
	head: () => pageHead("Processing & quality control", "Processing batches, yields and quality inspections."),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./settings-C7GR_nnv.mjs");
var Route$3 = createFileRoute("/_authenticated/settings")({
	head: () => pageHead("Settings", "Company, users, permissions, currencies and master data."),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./crm.index-CSmp3RG-.mjs");
var Route$2 = createFileRoute("/_authenticated/crm/")({
	head: () => pageHead("Customers & CRM", "International buyers, sales pipeline and communications."),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./exports.index-CaUr9dlV.mjs");
var Route$1 = createFileRoute("/_authenticated/exports/")({
	head: () => pageHead("Exports & shipments", "Export orders, shipments, documentation and profitability."),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./payroll.index-B_KYmD6M.mjs");
var Route = createFileRoute("/_authenticated/payroll/")({
	head: () => pageHead("Payroll", "Monthly payroll runs, salary slips, advances and deduction rules."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$15.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$16
});
var AuthenticatedRouteRoute = Route$14.update({
	id: "/_authenticated",
	getParentRoute: () => Route$16
});
var AuthRoute = Route$13.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$16
});
var ResetPasswordRoute = Route$12.update({
	id: "/reset-password",
	path: "/reset-password",
	getParentRoute: () => Route$16
});
var AuthenticatedAccountingRoute = Route$11.update({
	id: "/accounting",
	path: "/accounting",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAuditRoute = Route$10.update({
	id: "/audit",
	path: "/audit",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedCommoditiesRoute = Route$9.update({
	id: "/commodities",
	path: "/commodities",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedDashboardRoute = Route$18.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedHrRoute = Route$8.update({
	id: "/hr",
	path: "/hr",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedInventoryRoute = Route$7.update({
	id: "/inventory",
	path: "/inventory",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedLogisticsRoute = Route$6.update({
	id: "/logistics",
	path: "/logistics",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedNotificationsRoute = Route$5.update({
	id: "/notifications",
	path: "/notifications",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedProcessingRoute = Route$4.update({
	id: "/processing",
	path: "/processing",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedReportsRoute = Route$24.update({
	id: "/reports",
	path: "/reports",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedSettingsRoute = Route$3.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedCrmIndexRoute = Route$2.update({
	id: "/crm/",
	path: "/crm/",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedExportsIndexRoute = Route$1.update({
	id: "/exports/",
	path: "/exports/",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedExportsIdRoute = Route$19.update({
	id: "/exports/$id",
	path: "/exports/$id",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedPayrollIndexRoute = Route.update({
	id: "/payroll/",
	path: "/payroll/",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedRouteRouteChildren = {
	AuthenticatedAccountingRoute,
	AuthenticatedAuditRoute,
	AuthenticatedCommoditiesRoute,
	AuthenticatedDashboardRoute,
	AuthenticatedHrRoute,
	AuthenticatedInventoryRoute,
	AuthenticatedLogisticsRoute,
	AuthenticatedNotificationsRoute,
	AuthenticatedProcessingRoute,
	AuthenticatedReportsRoute,
	AuthenticatedSettingsRoute,
	AuthenticatedExportsIdRoute,
	AuthenticatedPayrollIdRoute: Route$20.update({
		id: "/payroll/$id",
		path: "/payroll/$id",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedCrmIndexRoute,
	AuthenticatedExportsIndexRoute,
	AuthenticatedPayrollIndexRoute,
	AuthenticatedProcurementIndexRoute: Route$21.update({
		id: "/procurement/",
		path: "/procurement/",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedCrmCustomersIdRoute: Route$17.update({
		id: "/crm/customers/$id",
		path: "/crm/customers/$id",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedProcurementPoIdRoute: Route$22.update({
		id: "/procurement/po/$id",
		path: "/procurement/po/$id",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedProcurementSuppliersIdRoute: Route$23.update({
		id: "/procurement/suppliers/$id",
		path: "/procurement/suppliers/$id",
		getParentRoute: () => AuthenticatedRouteRoute
	})
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren),
	AuthRoute,
	ResetPasswordRoute
};
var routeTree = Route$16._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient({ defaultOptions: { queries: {
		staleTime: 3e4,
		retry: 1
	} } });
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0,
		defaultPendingComponent: PageLoading,
		defaultPendingMs: 150
	});
};
//#endregion
export { getRouter };
