import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bell, BookOpen, Boxes, Factory, FileBarChart, Fish, History, LayoutDashboard, Settings, ShoppingCart, Ship, Truck, Users, Wallet, Handshake,
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from "@/components/ui/sidebar";
import { useAccess, type Module } from "@/hooks/use-access";
import { LogoMark } from "./logo";

type Item = { title: string; url: string; icon: typeof Fish; module: Module };
const groups: { label: string; items: Item[] }[] = [
  { label: "Overview", items: [{ title: "Dashboard", url: "/dashboard", icon: LayoutDashboard, module: "dashboard" }] },
  {
    label: "Operations",
    items: [
      { title: "Commodities", url: "/commodities", icon: Fish, module: "commodities" },
      { title: "Procurement", url: "/procurement", icon: ShoppingCart, module: "procurement" },
      { title: "Inventory", url: "/inventory", icon: Boxes, module: "inventory" },
      { title: "Processing & QC", url: "/processing", icon: Factory, module: "processing" },
      { title: "Exports & Shipments", url: "/exports", icon: Ship, module: "exports" },
      { title: "Customers & CRM", url: "/crm", icon: Handshake, module: "crm" },
      { title: "Logistics", url: "/logistics", icon: Truck, module: "logistics" },
    ],
  },
  {
    label: "Finance",
    items: [
      { title: "Accounting", url: "/accounting", icon: BookOpen, module: "accounting" },
      { title: "Reports", url: "/reports", icon: FileBarChart, module: "reports" },
    ],
  },
  {
    label: "People",
    items: [
      { title: "HR & Attendance", url: "/hr", icon: Users, module: "hr" },
      { title: "Payroll", url: "/payroll", icon: Wallet, module: "payroll" },
    ],
  },
  {
    label: "System",
    items: [
      { title: "Notifications", url: "/notifications", icon: Bell, module: "dashboard" },
      { title: "Settings", url: "/settings", icon: Settings, module: "settings" },
      { title: "Audit trail", url: "/audit", icon: History, module: "audit" },
    ],
  },
];

export function AppSidebar() {
  const { state, isMobile, setOpenMobile } = useSidebar();
  const collapsed = state === "collapsed" && !isMobile;
  const path = useRouterState({ select: (r) => r.location.pathname });
  const { can } = useAccess();
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2.5 px-1 py-1.5">
          <LogoMark className="size-8 shrink-0" />
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-sidebar-accent-foreground">SeaTrade ERP</p>
              <p className="truncate text-[11px] text-sidebar-foreground/70">Seafood export management</p>
            </div>
          )}
        </div>
      </SidebarHeader>
      <SidebarContent>
        {groups.map((g) => {
          const items = g.items.filter((i) => can(i.module));
          if (!items.length) return null;
          return (
            <SidebarGroup key={g.label}>
              <SidebarGroupLabel className="text-sidebar-foreground/50">{g.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((i) => {
                    const active = path === i.url || path.startsWith(`${i.url}/`);
                    return (
                      <SidebarMenuItem key={i.url}>
                        <SidebarMenuButton asChild isActive={active} tooltip={i.title}>
                          <Link to={i.url} onClick={() => setOpenMobile(false)}>
                            <i.icon className="size-4" />
                            <span>{i.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          );
        })}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        {!collapsed && <p className="px-2 text-[11px] text-sidebar-foreground/60">Base currency PKR · Karachi</p>}
      </SidebarFooter>
    </Sidebar>
  );
}
