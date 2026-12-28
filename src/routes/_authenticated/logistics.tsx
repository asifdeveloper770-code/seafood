import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { rpc, supabase, unwrap } from "@/lib/db";
import { date, dateTime, kg, money, n, today } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { useAccess } from "@/hooks/use-access";
import { CrudTable } from "@/components/erp/crud";
import { useAction, useData } from "@/components/erp/data";
import { FormDialog } from "@/components/erp/form-dialog";
import { Guard } from "@/components/erp/guard";
import { opt, strOpts, useLookups } from "@/components/erp/lookups";
import { Kpi, PageHeader, Status } from "@/components/erp/ui";

export const Route = createFileRoute("/_authenticated/logistics")({
  head: () => pageHead("Logistics", "Vehicles, drivers, transport vendors, trips and delivery confirmation."),
  component: () => (
    <Guard module="logistics">
      <Logistics />
    </Guard>
  ),
});

type Trip = {
  id: string; trip_number: string; trip_type: string; trip_date: string; vehicle_id: string | null; driver_id: string | null; vendor_id: string | null; pickup_location: string; dropoff_location: string;
  goods_receipt_id: string | null; export_order_id: string | null; cost: number; status: string; delivered_at: string | null; received_by: string; paid: boolean; notes: string;
};
type Vehicle = { id: string; registration_no: string; vehicle_type: string; capacity_kg: number; refrigerated: boolean; vendor_id: string | null; status: string };
type Driver = { id: string; full_name: string; phone: string; license_no: string; vendor_id: string | null; active: boolean };
type Vendor = { id: string; name: string; service_type: string; contact_person: string; phone: string; notes: string; active: boolean };

function Logistics() {
  const { can } = useAccess();
  const edit = can("logistics", "edit");
  const lk = useLookups();
  const trips = useData<Trip[]>(["trips"], () => unwrap(supabase.from("transport_trips").select("*").order("trip_date", { ascending: false })));
  const grns = useData(["grn-lite"], () => unwrap(supabase.from("goods_receipts").select("id, grn_number, receipt_date").order("receipt_date", { ascending: false }).limit(100)));
  const orders = useData(["order-lite"], () => unwrap(supabase.from("export_orders").select("id, order_number").order("order_date", { ascending: false }).limit(100)));
  const veh = new Map(lk.vehicles.map((v) => [v.id, v.registration_no]));
  const drv = new Map(lk.drivers.map((d) => [d.id, d.full_name]));
  const ven = new Map(lk.vendors.map((v) => [v.id, v.name]));
  const grn = new Map(grns.map((g) => [g.id, g.grn_number]));
  const ord = new Map(orders.map((o) => [o.id, o.order_number]));
  const [confirm, setConfirm] = useState<Trip | null>(null);
  const complete = useAction((v: Record<string, unknown>) => rpc("complete_trip", { p_trip: confirm?.id, p_received_by: v["received_by"], p_bank: v["bank"] || null, p_date: v["date"] }), "Delivery confirmed");
  const monthStart = today().slice(0, 8) + "01";
  const vendorOpt = [{ value: "", label: "Own fleet" }, ...opt(lk.vendors, (v) => v.id, (v) => v.name)];

  return (
    <div>
      <PageHeader title="Logistics & transportation" description="Transport costs are tracked against procurement receipts and export shipments." demo />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Scheduled trips" value={trips.filter((t) => t.status === "Scheduled").length} tone="teal" />
        <Kpi label="In transit" value={trips.filter((t) => t.status === "In Transit").length} />
        <Kpi label="Transport cost this month" value={money(trips.filter((t) => t.trip_date >= monthStart && t.status !== "Cancelled").reduce((s, t) => s + n(t.cost), 0))} />
        <Kpi label="Unpaid transport" value={money(trips.filter((t) => !t.paid && t.status !== "Cancelled").reduce((s, t) => s + n(t.cost), 0))} tone="warning" />
      </div>
      <Tabs defaultValue="trips">
        <TabsList className="flex h-auto flex-wrap">
          <TabsTrigger value="trips">Trips & deliveries</TabsTrigger>
          <TabsTrigger value="vehicles">Vehicles</TabsTrigger>
          <TabsTrigger value="drivers">Drivers</TabsTrigger>
          <TabsTrigger value="vendors">Transport vendors & forwarders</TabsTrigger>
        </TabsList>
        <TabsContent value="trips" className="mt-4">
          <CrudTable<Trip>
            tableName="transport_trips"
            order="trip_date"
            title="Trip"
            exportName="transport-trips"
            rows={trips}
            canEdit={edit}
            filters={[{ label: "Type", options: ["Procurement Pickup", "Warehouse Transfer", "Export Dispatch"], value: (r) => r.trip_type }, { label: "Status", options: ["Scheduled", "In Transit", "Delivered", "Cancelled"], value: (r) => r.status }]}
            extraActions={(r) => edit && r.status !== "Delivered" && r.status !== "Cancelled" ? <Button size="sm" variant="outline" onClick={() => setConfirm(r)}><CheckCircle2 className="size-4" /> Confirm delivery</Button> : null}
            toFormValues={(r) => ({ trip_type: r.trip_type, trip_date: r.trip_date, vehicle_id: r.vehicle_id ?? "", driver_id: r.driver_id ?? "", vendor_id: r.vendor_id ?? "", pickup_location: r.pickup_location, dropoff_location: r.dropoff_location, goods_receipt_id: r.goods_receipt_id ?? "", export_order_id: r.export_order_id ?? "", cost: r.cost, status: r.status, notes: r.notes })}
            fields={[
              { name: "trip_type", label: "Trip type", type: "select", options: strOpts(["Procurement Pickup", "Warehouse Transfer", "Export Dispatch"]) },
              { name: "trip_date", label: "Delivery schedule date", type: "date", required: true },
              { name: "vehicle_id", label: "Vehicle", type: "select", options: opt(lk.vehicles, (v) => v.id, (v) => `${v.registration_no} (${v.vehicle_type})`) },
              { name: "driver_id", label: "Driver", type: "select", options: opt(lk.drivers, (d) => d.id, (d) => d.full_name) },
              { name: "vendor_id", label: "Transport vendor", type: "select", options: vendorOpt },
              { name: "cost", label: "Transport cost (PKR)", type: "number" },
              { name: "pickup_location", label: "Pickup location" },
              { name: "dropoff_location", label: "Drop-off location" },
              { name: "goods_receipt_id", label: "Procurement receipt (GRN)", type: "select", options: [{ value: "", label: "—" }, ...opt(grns, (g) => g.id, (g) => `${g.grn_number} · ${date(g.receipt_date)}`)] },
              { name: "export_order_id", label: "Export shipment", type: "select", options: [{ value: "", label: "—" }, ...opt(orders, (o) => o.id, (o) => o.order_number)] },
              { name: "status", label: "Status", type: "select", options: strOpts(["Scheduled", "In Transit", "Cancelled"]) },
              { name: "notes", label: "Notes", type: "textarea" },
            ]}
            defaults={{ trip_type: "Procurement Pickup", trip_date: today(), vehicle_id: "", driver_id: "", vendor_id: "", cost: 0, pickup_location: "", dropoff_location: "", goods_receipt_id: "", export_order_id: "", status: "Scheduled", notes: "" }}
            columns={[
              { header: "Trip", value: (r) => r.trip_number, className: "font-medium" },
              { header: "Date", value: (r) => date(r.trip_date) },
              { header: "Type", value: (r) => r.trip_type },
              { header: "Route", value: (r) => `${r.pickup_location} → ${r.dropoff_location}`, className: "max-w-xs truncate" },
              { header: "Vehicle", value: (r) => veh.get(r.vehicle_id ?? "") },
              { header: "Driver", value: (r) => drv.get(r.driver_id ?? "") },
              { header: "Vendor", value: (r) => ven.get(r.vendor_id ?? "") ?? "Own fleet" },
              { header: "Linked to", value: (r) => grn.get(r.goods_receipt_id ?? "") ?? ord.get(r.export_order_id ?? "") ?? "—" },
              { header: "Cost", align: "right", value: (r) => n(r.cost), cell: (r) => money(r.cost) },
              { header: "Paid", value: (r) => (r.paid ? "Yes" : "No") },
              { header: "Delivered", value: (r) => (r.delivered_at ? `${dateTime(r.delivered_at)}${r.received_by ? ` · ${r.received_by}` : ""}` : "—") },
              { header: "Status", value: (r) => r.status, cell: (r) => <Status value={r.status} /> },
            ]}
          />
        </TabsContent>
        <TabsContent value="vehicles" className="mt-4">
          <CrudTable<Vehicle> tableName="vehicles" order="registration_no" ascending title="Vehicle" exportName="vehicles" canEdit={edit}
            toFormValues={(r) => ({ ...r, vendor_id: r.vendor_id ?? "" })}
            fields={[
              { name: "registration_no", label: "Registration no.", required: true },
              { name: "vehicle_type", label: "Type", type: "select", options: strOpts(["Reefer Truck", "Insulated Pickup", "Reefer Container Trailer", "Van"]) },
              { name: "capacity_kg", label: "Capacity (KG)", type: "number" },
              { name: "vendor_id", label: "Owner", type: "select", options: vendorOpt },
              { name: "status", label: "Status", type: "select", options: strOpts(["Available", "On Trip", "Maintenance"]) },
              { name: "refrigerated", label: "Refrigerated", type: "switch" },
            ]}
            defaults={{ registration_no: "", vehicle_type: "Reefer Truck", capacity_kg: 0, vendor_id: "", status: "Available", refrigerated: true }}
            columns={[
              { header: "Registration", value: (r) => r.registration_no, className: "font-mono text-xs" },
              { header: "Type", value: (r) => r.vehicle_type },
              { header: "Capacity", align: "right", value: (r) => n(r.capacity_kg), cell: (r) => kg(r.capacity_kg) },
              { header: "Refrigerated", value: (r) => (r.refrigerated ? "Yes" : "No") },
              { header: "Owner", value: (r) => ven.get(r.vendor_id ?? "") ?? "Own fleet" },
              { header: "Status", value: (r) => r.status, cell: (r) => <Status value={r.status} /> },
            ]} />
        </TabsContent>
        <TabsContent value="drivers" className="mt-4">
          <CrudTable<Driver> tableName="drivers" order="full_name" ascending title="Driver" exportName="drivers" canEdit={edit}
            toFormValues={(r) => ({ ...r, vendor_id: r.vendor_id ?? "" })}
            fields={[
              { name: "full_name", label: "Name", required: true },
              { name: "phone", label: "Phone" },
              { name: "license_no", label: "Licence no." },
              { name: "vendor_id", label: "Employer", type: "select", options: vendorOpt },
              { name: "active", label: "Active", type: "switch" },
            ]}
            defaults={{ full_name: "", phone: "", license_no: "", vendor_id: "", active: true }}
            columns={[
              { header: "Driver", value: (r) => r.full_name },
              { header: "Phone", value: (r) => r.phone },
              { header: "Licence", value: (r) => r.license_no },
              { header: "Employer", value: (r) => ven.get(r.vendor_id ?? "") ?? "Own fleet" },
              { header: "Status", value: (r) => (r.active ? "Active" : "Inactive"), cell: (r) => <Status value={r.active ? "Active" : "Inactive"} /> },
            ]} />
        </TabsContent>
        <TabsContent value="vendors" className="mt-4">
          <CrudTable<Vendor> tableName="transport_vendors" order="name" ascending title="Vendor" exportName="transport-vendors" canEdit={edit}
            fields={[
              { name: "name", label: "Name", required: true },
              { name: "service_type", label: "Service", type: "select", options: strOpts(["Transporter", "Freight Forwarder", "Clearing Agent"]) },
              { name: "contact_person", label: "Contact person" },
              { name: "phone", label: "Phone" },
              { name: "active", label: "Active", type: "switch" },
              { name: "notes", label: "Notes", type: "textarea" },
            ]}
            defaults={{ name: "", service_type: "Transporter", contact_person: "", phone: "", active: true, notes: "" }}
            columns={[
              { header: "Vendor", value: (r) => r.name },
              { header: "Service", value: (r) => r.service_type },
              { header: "Contact", value: (r) => `${r.contact_person} · ${r.phone}` },
              { header: "Status", value: (r) => (r.active ? "Active" : "Inactive"), cell: (r) => <Status value={r.active ? "Active" : "Inactive"} /> },
            ]} />
        </TabsContent>
      </Tabs>
      <FormDialog open={!!confirm} onOpenChange={(o) => !o && setConfirm(null)} title={`Confirm delivery — ${confirm?.trip_number ?? ""}`}
        description={confirm ? `Transport cost ${money(confirm.cost)}. Choose an account to pay it now, or leave blank to pay later.` : undefined}
        fields={[
          { name: "received_by", label: "Received by", required: true },
          { name: "date", label: "Delivery date", type: "date", required: true },
          { name: "bank", label: "Pay transport cost from (optional)", type: "select", options: [{ value: "", label: "Pay later" }, ...opt(lk.banks, (b) => b.id, (b) => b.name)] },
        ]}
        initial={{ received_by: "", date: today(), bank: "" }}
        onSubmit={(v) => complete.mutateAsync(v)} submitLabel="Confirm delivery" />
    </div>
  );
}
