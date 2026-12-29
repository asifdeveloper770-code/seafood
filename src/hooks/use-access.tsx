import { createContext, useContext, type ReactNode } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { rpc } from "@/lib/db";

export type Module =
  | "dashboard" | "commodities" | "procurement" | "inventory" | "processing" | "exports" | "crm"
  | "accounting" | "hr" | "payroll" | "logistics" | "reports" | "settings" | "audit";

export type Access = {
  user_id: string;
  full_name: string | null;
  email: string | null;
  roles: string[];
  is_admin: boolean;
  permissions: Partial<Record<Module, { view: boolean; edit: boolean }>>;
};

export const ROLE_LABELS: Record<string, string> = {
  admin: "Administrator",
  managing_director: "Managing Director",
  accounts_manager: "Accounts Manager",
  procurement_manager: "Procurement Manager",
  warehouse_manager: "Warehouse Manager",
  export_manager: "Export Manager",
  hr_manager: "HR Manager",
  sales_manager: "Sales Manager",
  staff: "Staff",
};

const GUEST_ACCESS: Access = {
  user_id: "guest",
  full_name: "SeaTrade User",
  email: "",
  roles: ["admin"],
  is_admin: true,
  permissions: {},
};

export const accessQuery = {
  queryKey: ["access"],
  queryFn: async (): Promise<Access> => {
    try {
      const data = await rpc<Access | null>("my_access");
      return data ?? GUEST_ACCESS;
    } catch {
      return GUEST_ACCESS;
    }
  },
};

const Ctx = createContext<Access | null>(null);

export function AccessProvider({ children }: { children: ReactNode }) {
  const { data } = useSuspenseQuery(accessQuery);
  return <Ctx.Provider value={data}>{children}</Ctx.Provider>;
}

export function useAccess() {
  const a = useContext(Ctx);
  if (!a) throw new Error("useAccess outside AccessProvider");
  const can = (m: Module, action: "view" | "edit" = "view") => a.is_admin || Boolean(a.permissions[m]?.[action]);
  return { ...a, can };
}
