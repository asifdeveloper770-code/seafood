import { supabase, unwrap } from "@/lib/db";
import { useData } from "./data";
import type { Option } from "./form-dialog";

/** Shared reference lists for dropdowns. */
export function useLookups() {
  return useData(["lookups"], async () => {
    const [commodities, suppliers, customers, warehouses, countries, currencies, departments, banks, accounts, methods, vendors, vehicles, drivers, grades] = await Promise.all([
      unwrap(supabase.from("commodities").select("id, name, sku, category, unit, selling_price, selling_currency, active").order("name")),
      unwrap(supabase.from("suppliers").select("id, name, code, active").order("name")),
      unwrap(supabase.from("customers").select("id, company_name, code, currency_code, country_id, payment_terms_days").order("company_name")),
      unwrap(supabase.from("warehouses").select("id, name, code, active").order("code")),
      unwrap(supabase.from("countries").select("id, name").order("name")),
      unwrap(supabase.from("currencies").select("code, name").eq("active", true).order("code")),
      unwrap(supabase.from("departments").select("id, name").order("name")),
      unwrap(supabase.from("bank_accounts").select("id, name, account_type, currency_code, account_id").eq("active", true).order("name")),
      unwrap(supabase.from("chart_of_accounts").select("id, code, name, type").eq("active", true).order("code")),
      unwrap(supabase.from("payment_methods").select("name").eq("active", true).order("name")),
      unwrap(supabase.from("transport_vendors").select("id, name, service_type").order("name")),
      unwrap(supabase.from("vehicles").select("id, registration_no, vehicle_type").order("registration_no")),
      unwrap(supabase.from("drivers").select("id, full_name").order("full_name")),
      unwrap(supabase.from("commodity_grades").select("attribute, value, sort_order").order("sort_order")),
    ]);
    return { commodities, suppliers, customers, warehouses, countries, currencies, departments, banks, accounts, methods, vendors, vehicles, drivers, grades };
  });
}

export const opt = <T,>(rows: T[], value: (r: T) => string, label: (r: T) => string): Option[] => rows.map((r) => ({ value: value(r), label: label(r) }));
export const strOpts = (xs: readonly string[]): Option[] => xs.map((x) => ({ value: x, label: x }));
export const EXPORT_STATUSES = ["Draft", "Order Confirmed", "Stock Allocated", "Processing", "Quality Approved", "Packed", "Documentation Pending", "Ready for Dispatch", "Dispatched", "In Transit", "Customs Clearance", "Delivered", "Completed", "Cancelled"];
export const DOC_TYPES = ["Commercial Invoice", "Packing List", "Certificate of Origin", "Health Certificate", "Phytosanitary Certificate", "Seafood Inspection Certificate", "Customs Goods Declaration", "Bill of Lading / Airway Bill", "Live Aquatic Animal Quarantine Certificate", "Halal Certificate", "Importer Registration Certificate", "Other"];
