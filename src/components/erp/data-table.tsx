import { useMemo, useState, type ReactNode } from "react";
import { Download, FileSpreadsheet, FileText, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { exportCsv, exportPdf, exportXlsx } from "@/lib/export";
import { cn } from "@/lib/utils";

export type Column<T> = {
  header: string;
  value: (row: T) => string | number | null | undefined;
  cell?: ((row: T) => ReactNode) | undefined;
  align?: "right" | "left" | undefined;
  className?: string | undefined;
};

export type Filter<T> = { label: string; options: string[]; value: (row: T) => string | null | undefined };

const PAGE = 25;

export function DataTable<T>({
  rows,
  columns,
  exportName,
  filters = [],
  toolbar,
  onRowClick,
  emptyText = "No records found.",
  rowKey,
  searchable = true,
}: {
  rows: T[];
  columns: Column<T>[];
  exportName?: string | undefined;
  filters?: Filter<T>[] | undefined;
  toolbar?: ReactNode;
  onRowClick?: ((row: T) => void) | undefined;
  emptyText?: string | undefined;
  rowKey: (row: T) => string;
  searchable?: boolean | undefined;
}) {
  const [q, setQ] = useState("");
  const [fv, setFv] = useState<Record<number, string>>({});
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter((r) => {
      for (const [i, v] of Object.entries(fv)) {
        const f = filters[Number(i)];
        if (f && v !== "__all" && f.value(r) !== v) return false;
      }
      if (!s) return true;
      return columns.some((c) => String(c.value(r) ?? "").toLowerCase().includes(s));
    });
  }, [rows, q, fv, filters, columns]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const cur = Math.min(page, pages - 1);
  const shown = filtered.slice(cur * PAGE, cur * PAGE + PAGE);

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-2">
          {searchable && (
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
              <Input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder="Search…" className="pl-8" aria-label="Search records" />
            </div>
          )}
          {filters.map((f, i) => (
            <Select key={f.label} value={fv[i] ?? "__all"} onValueChange={(v) => { setFv((p) => ({ ...p, [i]: v })); setPage(0); }}>
              <SelectTrigger className="w-full sm:w-44" aria-label={f.label}>
                <SelectValue placeholder={f.label} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="__all">All {f.label.toLowerCase()}</SelectItem>
                {f.options.map((o) => (
                  <SelectItem key={o} value={o}>{o}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {toolbar}
          {exportName && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm"><Download className="size-4" /> Export</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => void exportXlsx(exportName, columns, filtered)}><FileSpreadsheet className="size-4" /> Excel (.xlsx)</DropdownMenuItem>
                <DropdownMenuItem onClick={() => exportCsv(exportName, columns, filtered)}><FileText className="size-4" /> CSV</DropdownMenuItem>
                <DropdownMenuItem onClick={() => void exportPdf(exportName, columns, filtered, `${filtered.length} records`)}><FileText className="size-4" /> PDF</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
      <div className="overflow-x-auto rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/60 hover:bg-muted/60">
              {columns.map((c) => (
                <TableHead key={c.header} className={cn("whitespace-nowrap text-xs font-semibold uppercase tracking-wide", c.align === "right" && "text-right")}>{c.header}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {shown.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="py-10 text-center text-muted-foreground">{emptyText}</TableCell>
              </TableRow>
            ) : (
              shown.map((r) => (
                <TableRow key={rowKey(r)} className={cn(onRowClick && "cursor-pointer")} onClick={onRowClick ? () => onRowClick(r) : undefined}>
                  {columns.map((c) => (
                    <TableCell key={c.header} className={cn("whitespace-nowrap", c.align === "right" && "text-right tabular", c.className)}>
                      {c.cell ? c.cell(r) : (c.value(r) ?? "—")}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{filtered.length} record{filtered.length === 1 ? "" : "s"}</span>
        {pages > 1 && (
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled={cur === 0} onClick={() => setPage(cur - 1)}>Previous</Button>
            <span>Page {cur + 1} of {pages}</span>
            <Button variant="outline" size="sm" disabled={cur >= pages - 1} onClick={() => setPage(cur + 1)}>Next</Button>
          </div>
        )}
      </div>
    </div>
  );
}
