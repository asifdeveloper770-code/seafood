import type { ReactNode } from "react";
import { ShieldAlert } from "lucide-react";
import { useAccess, type Module } from "@/hooks/use-access";

export function Guard({ module, children }: { module: Module; children: ReactNode }) {
  const { can } = useAccess();
  if (!can(module)) {
    return (
      <div className="mx-auto mt-16 max-w-md rounded-lg border bg-card p-8 text-center shadow-card">
        <ShieldAlert className="mx-auto size-8 text-muted-foreground" />
        <h1 className="mt-3 text-lg font-semibold">You don't have access to this area</h1>
        <p className="mt-1 text-sm text-muted-foreground">Ask an Administrator to give your role access in Settings → Permissions.</p>
      </div>
    );
  }
  return <>{children}</>;
}
