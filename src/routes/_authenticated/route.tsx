import { Suspense } from "react";
import { createFileRoute, Link, Outlet, redirect, useNavigate, useRouter } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Bell, LogOut, UserRound } from "lucide-react";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { supabase } from "@/integrations/supabase/client";
import { rpc, unwrap } from "@/lib/db";
import { AccessProvider, ROLE_LABELS, useAccess } from "@/hooks/use-access";
import { AppSidebar } from "@/components/erp/app-sidebar";
import { PageLoading } from "@/components/erp/page-loading";
import { DemoBadge } from "@/components/erp/ui";
import { useData } from "@/components/erp/data";
import { useNotifications } from "@/components/erp/notifications";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated")({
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
  component: Layout,
});

function Layout() {
  return (
    <Suspense fallback={<div className="p-8"><PageLoading /></div>}>
      <AccessProvider>
        <SidebarProvider>
          <div className="flex min-h-screen w-full">
            <AppSidebar />
            <SidebarInset className="min-w-0 bg-background">
              <TopBar />
              <main className="min-w-0 flex-1 p-4 md:p-6 lg:p-8">
                <Suspense fallback={<PageLoading />}>
                  <Outlet />
                </Suspense>
              </main>
            </SidebarInset>
          </div>
        </SidebarProvider>
      </AccessProvider>
    </Suspense>
  );
}

function TopBar() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const access = useAccess();
  const company = useData(["company"], () => unwrap(supabase.from("company_settings").select("name, demo_mode").maybeSingle()));
  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  }
  const name = access.full_name || access.email || "Account";
  return (
    <header className="no-print sticky top-0 z-20 flex h-14 items-center gap-3 border-b bg-card/90 px-3 backdrop-blur md:px-5">
      <SidebarTrigger aria-label="Toggle sidebar" />
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <span className="truncate text-sm font-medium text-foreground">{company && "name" in company ? company.name : "SeaTrade ERP"}</span>
        {company && "demo_mode" in company && company.demo_mode && <DemoBadge />}
      </div>
      <Suspense fallback={<Button variant="ghost" size="icon" aria-label="Notifications"><Bell className="size-4" /></Button>}>
        <NotificationBell />
      </Suspense>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="gap-2 px-2" aria-label="Account menu">
            <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">{name.slice(0, 1).toUpperCase()}</span>
            <span className="hidden max-w-36 truncate text-sm md:inline">{name}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-60">
          <DropdownMenuLabel>
            <p className="truncate">{name}</p>
            <p className="truncate text-xs font-normal text-muted-foreground">{access.roles.map((r) => ROLE_LABELS[r] ?? r).join(", ") || "No role"}</p>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled><UserRound className="size-4" /> {access.email}</DropdownMenuItem>
          <DropdownMenuItem onClick={() => void signOut()}><LogOut className="size-4" /> Sign out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}

function NotificationBell() {
  const list = useNotifications();
  const router = useRouter();
  const unread = list.filter((n) => !n.is_read).length;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label={`Notifications (${unread} unread)`}>
          <Bell className="size-4" />
          {unread > 0 && <span className="absolute -right-0.5 -top-0.5 grid min-w-4 place-items-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-destructive-foreground">{unread}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="border-b px-3 py-2 text-sm font-semibold">Alerts</div>
        <div className="max-h-80 overflow-y-auto">
          {list.slice(0, 8).map((n) => (
            <button type="button" key={n.id} onClick={() => router.history.push(n.link)} className="block w-full border-b px-3 py-2 text-left last:border-0 hover:bg-muted">
              <p className={cn("text-xs font-semibold", n.severity === "critical" ? "text-destructive" : n.severity === "warning" ? "text-warning-foreground" : "text-foreground")}>{n.title}</p>
              <p className="text-xs text-muted-foreground">{n.message}</p>
            </button>
          ))}
          {list.length === 0 && <p className="p-4 text-center text-xs text-muted-foreground">No alerts</p>}
        </div>
        <Link to="/notifications" className="block border-t px-3 py-2 text-center text-xs font-medium text-teal hover:underline">Open notification center</Link>
      </PopoverContent>
    </Popover>
  );
}
