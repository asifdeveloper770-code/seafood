import { n as createFileRoute, t as lazyRouteComponent } from "../_libs/@tanstack/react-router~router-BDBqkoj-~dashboard-ujRMbzWW~reports-BA_5T8Vw~procuremen~dbv3iblr+[...].mjs";
import { t as pageHead } from "./head-ziMNsPFt.mjs";
import { n as string, t as object } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-BQdXuOMl.js
var $$splitComponentImporter = () => import("./dashboard-ujRMbzWW.mjs");
var search = object({
	range: string().optional(),
	from: string().optional(),
	to: string().optional()
});
var Route = createFileRoute("/_authenticated/dashboard")({
	validateSearch: search,
	head: () => pageHead("Dashboard", "Executive KPIs for sales, stock, exports and people."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
