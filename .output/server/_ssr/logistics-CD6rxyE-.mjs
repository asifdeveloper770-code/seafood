import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client--I4tNu6-.mjs";
import { i as unwrap, r as rpc } from "./db-Bfzbu74W.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-D-6iHynp.mjs";
import { t as CircleCheck } from "../_libs/lucide-react13.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-B2zMFGs3.mjs";
import { f as today, i as dateTime, l as n, o as kg, r as date, s as money } from "./format-Cx2qdv2-.mjs";
import { a as PageHeader, c as Status, d as useData, i as Kpi, l as useAccess, u as useAction } from "./ui-C27RgPSo.mjs";
import { c as strOpts, l as useLookups, r as FormDialog, s as opt } from "./lookups-C6s3F14U.mjs";
import { t as CrudTable } from "./crud-CkXKbpO3.mjs";
import { t as Guard } from "./guard-DN0ICbtK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/logistics-CD6rxyE-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Logistics() {
	const { can } = useAccess();
	const edit = can("logistics", "edit");
	const lk = useLookups();
	const trips = useData(["trips"], () => unwrap(supabase.from("transport_trips").select("*").order("trip_date", { ascending: false })));
	const grns = useData(["grn-lite"], () => unwrap(supabase.from("goods_receipts").select("id, grn_number, receipt_date").order("receipt_date", { ascending: false }).limit(100)));
	const orders = useData(["order-lite"], () => unwrap(supabase.from("export_orders").select("id, order_number").order("order_date", { ascending: false }).limit(100)));
	const veh = new Map(lk.vehicles.map((v) => [v.id, v.registration_no]));
	const drv = new Map(lk.drivers.map((d) => [d.id, d.full_name]));
	const ven = new Map(lk.vendors.map((v) => [v.id, v.name]));
	const grn = new Map(grns.map((g) => [g.id, g.grn_number]));
	const ord = new Map(orders.map((o) => [o.id, o.order_number]));
	const [confirm, setConfirm] = (0, import_react.useState)(null);
	const complete = useAction((v) => rpc("complete_trip", {
		p_trip: confirm?.id,
		p_received_by: v["received_by"],
		p_bank: v["bank"] || null,
		p_date: v["date"]
	}), "Delivery confirmed");
	const monthStart = today().slice(0, 8) + "01";
	const vendorOpt = [{
		value: "",
		label: "Own fleet"
	}, ...opt(lk.vendors, (v) => v.id, (v) => v.name)];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Logistics & transportation",
			description: "Transport costs are tracked against procurement receipts and export shipments.",
			demo: true
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Scheduled trips",
					value: trips.filter((t) => t.status === "Scheduled").length,
					tone: "teal"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "In transit",
					value: trips.filter((t) => t.status === "In Transit").length
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Transport cost this month",
					value: money(trips.filter((t) => t.trip_date >= monthStart && t.status !== "Cancelled").reduce((s, t) => s + n(t.cost), 0))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					label: "Unpaid transport",
					value: money(trips.filter((t) => !t.paid && t.status !== "Cancelled").reduce((s, t) => s + n(t.cost), 0)),
					tone: "warning"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "trips",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
					className: "flex h-auto flex-wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "trips",
							children: "Trips & deliveries"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "vehicles",
							children: "Vehicles"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "drivers",
							children: "Drivers"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "vendors",
							children: "Transport vendors & forwarders"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "trips",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
						tableName: "transport_trips",
						order: "trip_date",
						title: "Trip",
						exportName: "transport-trips",
						rows: trips,
						canEdit: edit,
						filters: [{
							label: "Type",
							options: [
								"Procurement Pickup",
								"Warehouse Transfer",
								"Export Dispatch"
							],
							value: (r) => r.trip_type
						}, {
							label: "Status",
							options: [
								"Scheduled",
								"In Transit",
								"Delivered",
								"Cancelled"
							],
							value: (r) => r.status
						}],
						extraActions: (r) => edit && r.status !== "Delivered" && r.status !== "Cancelled" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => setConfirm(r),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }), " Confirm delivery"]
						}) : null,
						toFormValues: (r) => ({
							trip_type: r.trip_type,
							trip_date: r.trip_date,
							vehicle_id: r.vehicle_id ?? "",
							driver_id: r.driver_id ?? "",
							vendor_id: r.vendor_id ?? "",
							pickup_location: r.pickup_location,
							dropoff_location: r.dropoff_location,
							goods_receipt_id: r.goods_receipt_id ?? "",
							export_order_id: r.export_order_id ?? "",
							cost: r.cost,
							status: r.status,
							notes: r.notes
						}),
						fields: [
							{
								name: "trip_type",
								label: "Trip type",
								type: "select",
								options: strOpts([
									"Procurement Pickup",
									"Warehouse Transfer",
									"Export Dispatch"
								])
							},
							{
								name: "trip_date",
								label: "Delivery schedule date",
								type: "date",
								required: true
							},
							{
								name: "vehicle_id",
								label: "Vehicle",
								type: "select",
								options: opt(lk.vehicles, (v) => v.id, (v) => `${v.registration_no} (${v.vehicle_type})`)
							},
							{
								name: "driver_id",
								label: "Driver",
								type: "select",
								options: opt(lk.drivers, (d) => d.id, (d) => d.full_name)
							},
							{
								name: "vendor_id",
								label: "Transport vendor",
								type: "select",
								options: vendorOpt
							},
							{
								name: "cost",
								label: "Transport cost (PKR)",
								type: "number"
							},
							{
								name: "pickup_location",
								label: "Pickup location"
							},
							{
								name: "dropoff_location",
								label: "Drop-off location"
							},
							{
								name: "goods_receipt_id",
								label: "Procurement receipt (GRN)",
								type: "select",
								options: [{
									value: "",
									label: "—"
								}, ...opt(grns, (g) => g.id, (g) => `${g.grn_number} · ${date(g.receipt_date)}`)]
							},
							{
								name: "export_order_id",
								label: "Export shipment",
								type: "select",
								options: [{
									value: "",
									label: "—"
								}, ...opt(orders, (o) => o.id, (o) => o.order_number)]
							},
							{
								name: "status",
								label: "Status",
								type: "select",
								options: strOpts([
									"Scheduled",
									"In Transit",
									"Cancelled"
								])
							},
							{
								name: "notes",
								label: "Notes",
								type: "textarea"
							}
						],
						defaults: {
							trip_type: "Procurement Pickup",
							trip_date: today(),
							vehicle_id: "",
							driver_id: "",
							vendor_id: "",
							cost: 0,
							pickup_location: "",
							dropoff_location: "",
							goods_receipt_id: "",
							export_order_id: "",
							status: "Scheduled",
							notes: ""
						},
						columns: [
							{
								header: "Trip",
								value: (r) => r.trip_number,
								className: "font-medium"
							},
							{
								header: "Date",
								value: (r) => date(r.trip_date)
							},
							{
								header: "Type",
								value: (r) => r.trip_type
							},
							{
								header: "Route",
								value: (r) => `${r.pickup_location} → ${r.dropoff_location}`,
								className: "max-w-xs truncate"
							},
							{
								header: "Vehicle",
								value: (r) => veh.get(r.vehicle_id ?? "")
							},
							{
								header: "Driver",
								value: (r) => drv.get(r.driver_id ?? "")
							},
							{
								header: "Vendor",
								value: (r) => ven.get(r.vendor_id ?? "") ?? "Own fleet"
							},
							{
								header: "Linked to",
								value: (r) => grn.get(r.goods_receipt_id ?? "") ?? ord.get(r.export_order_id ?? "") ?? "—"
							},
							{
								header: "Cost",
								align: "right",
								value: (r) => n(r.cost),
								cell: (r) => money(r.cost)
							},
							{
								header: "Paid",
								value: (r) => r.paid ? "Yes" : "No"
							},
							{
								header: "Delivered",
								value: (r) => r.delivered_at ? `${dateTime(r.delivered_at)}${r.received_by ? ` · ${r.received_by}` : ""}` : "—"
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
					value: "vehicles",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
						tableName: "vehicles",
						order: "registration_no",
						ascending: true,
						title: "Vehicle",
						exportName: "vehicles",
						canEdit: edit,
						toFormValues: (r) => ({
							...r,
							vendor_id: r.vendor_id ?? ""
						}),
						fields: [
							{
								name: "registration_no",
								label: "Registration no.",
								required: true
							},
							{
								name: "vehicle_type",
								label: "Type",
								type: "select",
								options: strOpts([
									"Reefer Truck",
									"Insulated Pickup",
									"Reefer Container Trailer",
									"Van"
								])
							},
							{
								name: "capacity_kg",
								label: "Capacity (KG)",
								type: "number"
							},
							{
								name: "vendor_id",
								label: "Owner",
								type: "select",
								options: vendorOpt
							},
							{
								name: "status",
								label: "Status",
								type: "select",
								options: strOpts([
									"Available",
									"On Trip",
									"Maintenance"
								])
							},
							{
								name: "refrigerated",
								label: "Refrigerated",
								type: "switch"
							}
						],
						defaults: {
							registration_no: "",
							vehicle_type: "Reefer Truck",
							capacity_kg: 0,
							vendor_id: "",
							status: "Available",
							refrigerated: true
						},
						columns: [
							{
								header: "Registration",
								value: (r) => r.registration_no,
								className: "font-mono text-xs"
							},
							{
								header: "Type",
								value: (r) => r.vehicle_type
							},
							{
								header: "Capacity",
								align: "right",
								value: (r) => n(r.capacity_kg),
								cell: (r) => kg(r.capacity_kg)
							},
							{
								header: "Refrigerated",
								value: (r) => r.refrigerated ? "Yes" : "No"
							},
							{
								header: "Owner",
								value: (r) => ven.get(r.vendor_id ?? "") ?? "Own fleet"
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
					value: "drivers",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
						tableName: "drivers",
						order: "full_name",
						ascending: true,
						title: "Driver",
						exportName: "drivers",
						canEdit: edit,
						toFormValues: (r) => ({
							...r,
							vendor_id: r.vendor_id ?? ""
						}),
						fields: [
							{
								name: "full_name",
								label: "Name",
								required: true
							},
							{
								name: "phone",
								label: "Phone"
							},
							{
								name: "license_no",
								label: "Licence no."
							},
							{
								name: "vendor_id",
								label: "Employer",
								type: "select",
								options: vendorOpt
							},
							{
								name: "active",
								label: "Active",
								type: "switch"
							}
						],
						defaults: {
							full_name: "",
							phone: "",
							license_no: "",
							vendor_id: "",
							active: true
						},
						columns: [
							{
								header: "Driver",
								value: (r) => r.full_name
							},
							{
								header: "Phone",
								value: (r) => r.phone
							},
							{
								header: "Licence",
								value: (r) => r.license_no
							},
							{
								header: "Employer",
								value: (r) => ven.get(r.vendor_id ?? "") ?? "Own fleet"
							},
							{
								header: "Status",
								value: (r) => r.active ? "Active" : "Inactive",
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.active ? "Active" : "Inactive" })
							}
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "vendors",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudTable, {
						tableName: "transport_vendors",
						order: "name",
						ascending: true,
						title: "Vendor",
						exportName: "transport-vendors",
						canEdit: edit,
						fields: [
							{
								name: "name",
								label: "Name",
								required: true
							},
							{
								name: "service_type",
								label: "Service",
								type: "select",
								options: strOpts([
									"Transporter",
									"Freight Forwarder",
									"Clearing Agent"
								])
							},
							{
								name: "contact_person",
								label: "Contact person"
							},
							{
								name: "phone",
								label: "Phone"
							},
							{
								name: "active",
								label: "Active",
								type: "switch"
							},
							{
								name: "notes",
								label: "Notes",
								type: "textarea"
							}
						],
						defaults: {
							name: "",
							service_type: "Transporter",
							contact_person: "",
							phone: "",
							active: true,
							notes: ""
						},
						columns: [
							{
								header: "Vendor",
								value: (r) => r.name
							},
							{
								header: "Service",
								value: (r) => r.service_type
							},
							{
								header: "Contact",
								value: (r) => `${r.contact_person} · ${r.phone}`
							},
							{
								header: "Status",
								value: (r) => r.active ? "Active" : "Inactive",
								cell: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: r.active ? "Active" : "Inactive" })
							}
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormDialog, {
			open: !!confirm,
			onOpenChange: (o) => !o && setConfirm(null),
			title: `Confirm delivery — ${confirm?.trip_number ?? ""}`,
			description: confirm ? `Transport cost ${money(confirm.cost)}. Choose an account to pay it now, or leave blank to pay later.` : void 0,
			fields: [
				{
					name: "received_by",
					label: "Received by",
					required: true
				},
				{
					name: "date",
					label: "Delivery date",
					type: "date",
					required: true
				},
				{
					name: "bank",
					label: "Pay transport cost from (optional)",
					type: "select",
					options: [{
						value: "",
						label: "Pay later"
					}, ...opt(lk.banks, (b) => b.id, (b) => b.name)]
				}
			],
			initial: {
				received_by: "",
				date: today(),
				bank: ""
			},
			onSubmit: (v) => complete.mutateAsync(v),
			submitLabel: "Confirm delivery"
		})
	] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guard, {
	module: "logistics",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logistics, {})
});
//#endregion
export { SplitComponent as component };
