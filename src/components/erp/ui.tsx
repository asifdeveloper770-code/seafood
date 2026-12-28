import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function PageHeader({ title, description, actions, demo }: { title: string; description?: string | undefined; actions?: ReactNode; demo?: boolean | undefined }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h1 className="truncate text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
          {demo && <DemoBadge />}
        </div>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function DemoBadge() {
  return (
    <span className="rounded border border-warning/50 bg-warning/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-warning-foreground">
      Demo data
    </span>
  );
}

export function Kpi({ label, value, sub, icon: Icon, tone = "default" }: { label: string; value: ReactNode; sub?: ReactNode; icon?: LucideIcon | undefined; tone?: "default" | "teal" | "success" | "warning" | "danger" | undefined }) {
  const toneCls = {
    default: "bg-secondary text-primary",
    teal: "bg-accent text-accent-foreground",
    success: "bg-success/12 text-success",
    warning: "bg-warning/20 text-warning-foreground",
    danger: "bg-destructive/10 text-destructive",
  }[tone];
  return (
    <div className="rounded-lg border bg-card p-4 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
        {Icon && (
          <span className={cn("grid size-8 shrink-0 place-items-center rounded-md", toneCls)}>
            <Icon className="size-4" />
          </span>
        )}
      </div>
      <p className="mt-2 text-xl font-semibold tabular text-foreground">{value}</p>
      {sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}
    </div>
  );
}

export function Panel({ title, actions, children, className }: { title?: string | undefined; actions?: ReactNode; children: ReactNode; className?: string | undefined }) {
  return (
    <section className={cn("rounded-lg border bg-card shadow-card", className)}>
      {(title || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3">
          {title && <h2 className="text-sm font-semibold text-foreground">{title}</h2>}
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </div>
      )}
      <div className="p-4">{children}</div>
    </section>
  );
}

const STATUS_TONE: Record<string, string> = {
  Draft: "bg-muted text-muted-foreground",
  Pending: "bg-warning/20 text-warning-foreground",
  Approved: "bg-accent text-accent-foreground",
  Unpaid: "bg-warning/20 text-warning-foreground",
  "Partially Paid": "bg-accent text-accent-foreground",
  "Partially Received": "bg-accent text-accent-foreground",
  Paid: "bg-success/15 text-success",
  Received: "bg-success/15 text-success",
  Passed: "bg-success/15 text-success",
  Completed: "bg-success/15 text-success",
  Delivered: "bg-success/15 text-success",
  Active: "bg-success/15 text-success",
  Available: "bg-success/15 text-success",
  Present: "bg-success/15 text-success",
  Posted: "bg-success/15 text-success",
  Failed: "bg-destructive/10 text-destructive",
  Rejected: "bg-destructive/10 text-destructive",
  Cancelled: "bg-destructive/10 text-destructive",
  Absent: "bg-destructive/10 text-destructive",
  Reversed: "bg-destructive/10 text-destructive",
  Void: "bg-destructive/10 text-destructive",
  Terminated: "bg-destructive/10 text-destructive",
  Depleted: "bg-muted text-muted-foreground",
  Overdue: "bg-destructive/10 text-destructive",
};

export function Status({ value }: { value: string | null | undefined }) {
  const v = value ?? "—";
  return (
    <Badge variant="outline" className={cn("whitespace-nowrap border-transparent font-medium", STATUS_TONE[v] ?? "bg-secondary text-secondary-foreground")}>
      {v}
    </Badge>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="rounded-md border border-dashed p-8 text-center text-sm text-muted-foreground">{children}</div>;
}

export function KV({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([k, v]) => (
        <div key={k} className="min-w-0">
          <dt className="text-xs text-muted-foreground">{k}</dt>
          <dd className="mt-0.5 break-words font-medium text-foreground">{v || "—"}</dd>
        </div>
      ))}
    </dl>
  );
}
