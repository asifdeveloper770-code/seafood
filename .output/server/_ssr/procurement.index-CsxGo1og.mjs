import { t as supabase } from "./client-DSzeReva.mjs";
import { i as unwrap } from "./db-Dmn-gQeR.mjs";
import { n as createFileRoute, t as lazyRouteComponent } from "../_libs/@tanstack/react-router~router-I7r6YVIG~dashboard-BOGJFxb1~reports-BxCX5yj2~procuremen~hz01154a+[...].mjs";
import { t as pageHead } from "./head-ziMNsPFt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/procurement.index-CsxGo1og.js
var $$splitComponentImporter = () => import("./procurement.index-mrJDhX1F.mjs");
var Route = createFileRoute("/_authenticated/procurement/")({
	head: () => pageHead("Procurement", "Suppliers, purchase orders, goods received and supplier bills."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var purchaseOrdersQuery = () => unwrap(supabase.from("purchase_orders").select("id, po_number, order_date, expected_date, status, supplier:suppliers(name), items:purchase_order_items(quantity_kg, received_kg, amount)").order("order_date", { ascending: false }));
//#endregion
export { purchaseOrdersQuery as n, Route as t };
