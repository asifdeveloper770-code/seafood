import { n as createFileRoute, t as lazyRouteComponent } from "../_libs/@tanstack/react-router~router-I7r6YVIG~dashboard-BOGJFxb1~reports-BxCX5yj2~procuremen~hz01154a+[...].mjs";
import { t as pageHead } from "./head-ziMNsPFt.mjs";
import { n as string, t as object } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reports-LPncIFZ-.js
var $$splitComponentImporter = () => import("./reports-BxCX5yj2.mjs");
var Route = createFileRoute("/_authenticated/reports")({
	validateSearch: object({ r: string().optional() }),
	head: () => pageHead("Reports", "Procurement, inventory, export, finance and HR reports with Excel, CSV and PDF export."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
