import { useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, FileText, FolderOpen, Save, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { openDocument, supabase, unwrap, uploadDocument } from "@/lib/db";
import { date, money, n, today } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { useAccess } from "@/hooks/use-access";
import { CrudTable, insertRow, updateRow } from "@/components/erp/crud";
import { useAction, useData } from "@/components/erp/data";
import { DataTable } from "@/components/erp/data-table";
import { FormDialog } from "@/components/erp/form-dialog";
import { Guard } from "@/components/erp/guard";
import { opt, strOpts, useLookups } from "@/components/erp/lookups";
import { Kpi, PageHeader, Status } from "@/components/erp/ui";

export const Route = createFileRoute("/_authenticated/hr")({
  head: () => pageHead("HR & attendance", "Employees, attendance and leave."),
  component: () => (
    <Guard module="hr">
      <Hr />
    </Guard>
  ),
});

type Emp = {
  id: string; employee_code: string; full_name: string; phone: string; email: string; cnic: string; address: string; department_id: string | null; designation: string; joining_date: string; status: string;
  basic_salary: number; allowances: number; overtime_rate: number; bank_name: string; bank_account_no: string; emergency_contact_name: string; emergency_contact_phone: string;
};
const ATT = ["Present", "Late", "Half-day", "Absent", "Leave", "Holiday"];

function Hr() {
  const { can } = useAccess();
  const edit = can("hr", "edit");
  const lk = useLookups();
  const emps = useData<Emp[]>(["employees"], () => unwrap(supabase.from("employees").select("*").order("employee_code")));
  const leaves = useData(["leaves"], () => unwrap(supabase.from("leaves").select("*, employee:employees(full_name, employee_code)").order("start_date", { ascending: false })));
  const dept = new Map(lk.departments.map((d) => [d.id, d.name]));
  const [docsFor, setDocsFor] = useState<Emp | null>(null);
  const [leaveOpen, setLeaveOpen] = useState(false);
  const addLeave = useAction((v: Record<string, unknown>) => insertRow("leaves", v as never), "Leave application submitted");
  const decide = useAction(({ id, status }: { id: string; status: string }) => updateRow("leaves", id, { status }), "Leave application updated");
  const active = emps.filter((e) => e.status === "Active");

  return (
    <div>
      <PageHeader title="HR & attendance" description="Employee records, daily attendance, leave applications and attendance reports." demo />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Employees" value={emps.length} />
        <Kpi label="Active" value={active.length} tone="success" />
        <Kpi label="Monthly payroll cost" value={money(active.reduce((s, e) => s + n(e.basic_salary) + n(e.allowances), 0))} />
        <Kpi label="Pending leave requests" value={leaves.filter((l) => l.status === "Pending").length} tone="warning" />
      </div>
      <Tabs defaultValue="employees">
        <TabsList className="flex h-auto flex-wrap">
          <TabsTrigger value="employees">Employees</TabsTrigger>
          <TabsTrigger value="attendance">Daily attendance</TabsTrigger>
          <TabsTrigger value="report">Attendance report</TabsTrigger>
          <TabsTrigger value="leave">Leave</TabsTrigger>
        </TabsList>
        <TabsContent value="employees" className="mt-4">
          <CrudTable<Emp>
            tableName="employees"
            order="employee_code"
            ascending
            title="Employee"
            exportName="employees"
            canEdit={edit}
            canDelete={false}
            rows={emps}
            filters={[
              { label: "Department", options: lk.departments.map((d) => d.name), value: (r) => dept.get(r.department_id ?? "") },
              { label: "Status", options: ["Active", "On Leave", "Resigned", "Terminated"], value: (r) => r.status },
            ]}
            extraActions={(r) => <Button variant="ghost" size="icon" aria-label={`Documents for ${r.full_name}`} onClick={() => setDocsFor(r)}><FolderOpen className="size-4" /></Button>}
            fields={[
              { name: "full_name", label: "Full name", required: true },
              { name: "cnic", label: "CNIC", placeholder: "42101-1234567-1" },
              { name: "phone", label: "Phone" },
              { name: "email", label: "Email", type: "email" },
              { name: "department_id", label: "Department", type: "select", required: true, options: opt(lk.departments, (d) => d.id, (d) => d.name) },
              { name: "designation", label: "Designation" },
              { name: "joining_date", label: "Joining date", type: "date", required: true },
              { name: "status", label: "Employment status", type: "select", options: strOpts(["Active", "On Leave", "Resigned", "Terminated"]) },
              { name: "basic_salary", label: "Basic salary (PKR / month)", type: "number" },
              { name: "allowances", label: "Allowances (PKR / month)", type: "number" },
              { name: "overtime_rate", label: "Overtime rate (PKR / hour)", type: "number" },
              { name: "bank_name", label: "Bank name" },
              { name: "bank_account_no", label: "Bank account number" },
              { name: "emergency_contact_name", label: "Emergency contact" },
              { name: "emergency_contact_phone", label: "Emergency contact phone" },
              { name: "address", label: "Address", type: "textarea" },
            ]}
            defaults={{ full_name: "", cnic: "", phone: "", email: "", department_id: "", designation: "", joining_date: today(), status: "Active", basic_salary: 0, allowances: 0, overtime_rate: 0, bank_name: "", bank_account_no: "", emergency_contact_name: "", emergency_contact_phone: "", address: "" }}
            columns={[
              { header: "ID", value: (r) => r.employee_code, className: "font-mono text-xs" },
              { header: "Name", value: (r) => r.full_name, cell: (r) => <div><p className="font-medium">{r.full_name}</p><p className="text-xs text-muted-foreground">{r.designation}</p></div> },
              { header: "Department", value: (r) => dept.get(r.department_id ?? "") },
              { header: "CNIC", value: (r) => r.cnic },
              { header: "Phone", value: (r) => r.phone },
              { header: "Joined", value: (r) => date(r.joining_date) },
              { header: "Basic", align: "right", value: (r) => n(r.basic_salary), cell: (r) => money(r.basic_salary) },
              { header: "Allowances", align: "right", value: (r) => n(r.allowances), cell: (r) => money(r.allowances) },
              { header: "Status", value: (r) => r.status, cell: (r) => <Status value={r.status} /> },
            ]}
          />
        </TabsContent>
        <TabsContent value="attendance" className="mt-4"><DailyAttendance emps={active} dept={dept} edit={edit} /></TabsContent>
        <TabsContent value="report" className="mt-4"><AttendanceReport emps={emps} dept={dept} /></TabsContent>
        <TabsContent value="leave" className="mt-4">
          <DataTable
            rows={leaves}
            rowKey={(r) => r.id}
            exportName="leave-applications"
            filters={[{ label: "Status", options: ["Pending", "Approved", "Rejected"], value: (r) => r.status }, { label: "Type", options: ["Annual", "Sick", "Casual", "Unpaid"], value: (r) => r.leave_type }]}
            toolbar={edit && <Button size="sm" onClick={() => setLeaveOpen(true)}>New leave application</Button>}
            columns={[
              { header: "Employee", value: (r) => r.employee?.full_name },
              { header: "Type", value: (r) => r.leave_type },
              { header: "From", value: (r) => date(r.start_date) },
              { header: "To", value: (r) => date(r.end_date) },
              { header: "Days", align: "right", value: (r) => Math.round((new Date(r.end_date).getTime() - new Date(r.start_date).getTime()) / 864e5) + 1 },
              { header: "Reason", value: (r) => r.reason },
              { header: "Status", value: (r) => r.status, cell: (r) => <Status value={r.status} /> },
              { header: "", value: () => "", cell: (r) => edit && r.status === "Pending" ? (
                <div className="flex gap-1">
                  <Button size="sm" variant="outline" onClick={() => decide.mutate({ id: r.id, status: "Approved" })}><Check className="size-4" /> Approve</Button>
                  <Button size="sm" variant="ghost" onClick={() => decide.mutate({ id: r.id, status: "Rejected" })}><X className="size-4" /> Reject</Button>
                </div>
              ) : null },
            ]}
          />
        </TabsContent>
      </Tabs>
      <FormDialog open={leaveOpen} onOpenChange={setLeaveOpen} title="Leave application"
        fields={[
          { name: "employee_id", label: "Employee", type: "select", required: true, options: opt(active, (e) => e.id, (e) => `${e.full_name} (${e.employee_code})`) },
          { name: "leave_type", label: "Leave type", type: "select", options: strOpts(["Annual", "Sick", "Casual", "Unpaid"]) },
          { name: "start_date", label: "From", type: "date", required: true },
          { name: "end_date", label: "To", type: "date", required: true },
          { name: "reason", label: "Reason", type: "textarea" },
        ]}
        initial={{ employee_id: "", leave_type: "Annual", start_date: today(), end_date: today(), reason: "" }}
        onSubmit={(v) => addLeave.mutateAsync(v)} submitLabel="Submit" />
      {docsFor && <EmployeeDocs emp={docsFor} edit={edit} onClose={() => setDocsFor(null)} />}
    </div>
  );
}

function DailyAttendance({ emps, dept, edit }: { emps: Emp[]; dept: Map<string, string>; edit: boolean }) {
  const [d, setD] = useState(today());
  const rows = useData(["attendance", d], () => unwrap(supabase.from("attendance").select("*").eq("att_date", d)));
  const existing = useMemo(() => new Map(rows.map((r) => [r.employee_id, r])), [rows]);
  const [draft, setDraft] = useState<Record<string, { status: string; check_in: string; check_out: string; overtime_hours: string }>>({});
  const get = (id: string) => draft[id] ?? { status: existing.get(id)?.status ?? "Present", check_in: existing.get(id)?.check_in?.slice(0, 5) ?? "09:00", check_out: existing.get(id)?.check_out?.slice(0, 5) ?? "18:00", overtime_hours: String(existing.get(id)?.overtime_hours ?? 0) };
  const set = (id: string, patch: Partial<ReturnType<typeof get>>) => setDraft({ ...draft, [id]: { ...get(id), ...patch } });
  const save = useAction(async () => {
    const payload = emps.map((e) => {
      const v = get(e.id);
      const absent = v.status === "Absent" || v.status === "Leave" || v.status === "Holiday";
      return { employee_id: e.id, att_date: d, status: v.status, check_in: absent ? null : v.check_in || null, check_out: absent ? null : v.check_out || null, overtime_hours: Number(v.overtime_hours || 0) };
    });
    await unwrap(supabase.from("attendance").upsert(payload, { onConflict: "employee_id,att_date" }));
    setDraft({});
  }, "Attendance saved");
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-1"><Label htmlFor="att-d">Date</Label><Input id="att-d" type="date" value={d} onChange={(e) => { setD(e.target.value); setDraft({}); }} className="w-44" /></div>
        <p className="pb-2 text-sm text-muted-foreground">{rows.length ? `${rows.length} records saved for this day` : "Not recorded yet — defaults shown"}</p>
        {edit && <Button className="ml-auto" disabled={save.isPending} onClick={() => save.mutate(undefined)}><Save className="size-4" /> Save attendance</Button>}
      </div>
      <DataTable rows={emps} rowKey={(r) => r.id} filters={[{ label: "Department", options: [...new Set([...dept.values()])], value: (r) => dept.get(r.department_id ?? "") }]} columns={[
        { header: "Employee", value: (r) => r.full_name, cell: (r) => <div><p className="font-medium">{r.full_name}</p><p className="text-xs text-muted-foreground">{dept.get(r.department_id ?? "")}</p></div> },
        { header: "Status", value: (r) => get(r.id).status, cell: (r) => (
          <Select value={get(r.id).status} onValueChange={(v) => set(r.id, { status: v })} disabled={!edit}>
            <SelectTrigger className="h-8 w-32" aria-label={`Status for ${r.full_name}`}><SelectValue /></SelectTrigger>
            <SelectContent>{ATT.map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)}</SelectContent>
          </Select>
        ) },
        { header: "Check-in", value: (r) => get(r.id).check_in, cell: (r) => <Input type="time" className="h-8 w-28" aria-label={`Check-in for ${r.full_name}`} disabled={!edit} value={get(r.id).check_in} onChange={(e) => set(r.id, { check_in: e.target.value })} /> },
        { header: "Check-out", value: (r) => get(r.id).check_out, cell: (r) => <Input type="time" className="h-8 w-28" aria-label={`Check-out for ${r.full_name}`} disabled={!edit} value={get(r.id).check_out} onChange={(e) => set(r.id, { check_out: e.target.value })} /> },
        { header: "Overtime (h)", value: (r) => get(r.id).overtime_hours, cell: (r) => <Input type="number" min={0} step="0.5" className="h-8 w-20" aria-label={`Overtime for ${r.full_name}`} disabled={!edit} value={get(r.id).overtime_hours} onChange={(e) => set(r.id, { overtime_hours: e.target.value })} /> },
      ]} />
    </div>
  );
}

function AttendanceReport({ emps, dept }: { emps: Emp[]; dept: Map<string, string> }) {
  const [month, setMonth] = useState(today().slice(0, 7));
  const start = `${month}-01`;
  const endD = new Date(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0);
  const end = `${month}-${String(endD.getDate()).padStart(2, "0")}`;
  const rows = useData(["att-report", month], () => unwrap(supabase.from("attendance").select("employee_id, status, overtime_hours").gte("att_date", start).lte("att_date", end)));
  const per = emps.map((e) => {
    const r = rows.filter((x) => x.employee_id === e.id);
    const c = (s: string) => r.filter((x) => x.status === s).length;
    return { id: e.id, name: e.full_name, dept: dept.get(e.department_id ?? "") ?? "", present: c("Present"), late: c("Late"), half: c("Half-day"), absent: c("Absent"), leave: c("Leave"), ot: r.reduce((s, x) => s + n(x.overtime_hours), 0), days: r.length };
  });
  type P = (typeof per)[number];
  const byDept = [...new Set(per.map((p) => p.dept))].map((d) => {
    const ps = per.filter((p) => p.dept === d);
    const s = (k: keyof P) => ps.reduce((a, p) => a + Number(p[k]), 0);
    return { id: d, name: d, dept: d, present: s("present"), late: s("late"), half: s("half"), absent: s("absent"), leave: s("leave"), ot: s("ot"), days: s("days") };
  });
  const cols = (first: string) => [
    { header: first, value: (r: P) => r.name },
    { header: "Present", align: "right" as const, value: (r: P) => r.present },
    { header: "Late", align: "right" as const, value: (r: P) => r.late },
    { header: "Half-day", align: "right" as const, value: (r: P) => r.half },
    { header: "Absent", align: "right" as const, value: (r: P) => r.absent },
    { header: "Leave", align: "right" as const, value: (r: P) => r.leave },
    { header: "Overtime (h)", align: "right" as const, value: (r: P) => r.ot },
    { header: "Attendance %", align: "right" as const, value: (r: P) => (r.days ? Math.round(((r.present + r.late + r.half * 0.5) / r.days) * 1000) / 10 : 0), cell: (r: P) => (r.days ? `${(((r.present + r.late + r.half * 0.5) / r.days) * 100).toFixed(1)}%` : "—") },
  ];
  return (
    <div className="space-y-4">
      <div className="space-y-1"><Label htmlFor="rep-m">Month</Label><Input id="rep-m" type="month" value={month} onChange={(e) => setMonth(e.target.value)} className="w-44" /></div>
      <h3 className="text-sm font-semibold">Department-wise</h3>
      <DataTable rows={byDept} rowKey={(r) => r.id} searchable={false} exportName={`attendance-by-department-${month}`} columns={cols("Department")} />
      <h3 className="text-sm font-semibold">Employee-wise</h3>
      <DataTable rows={per} rowKey={(r) => r.id} exportName={`attendance-by-employee-${month}`} filters={[{ label: "Department", options: byDept.map((d) => d.name), value: (r) => r.dept }]} columns={cols("Employee")} />
    </div>
  );
}

function EmployeeDocs({ emp, edit, onClose }: { emp: Emp; edit: boolean; onClose: () => void }) {
  const docs = useData(["emp-docs", emp.id], () => unwrap(supabase.from("employee_documents").select("*").eq("employee_id", emp.id).order("uploaded_at", { ascending: false })));
  const input = useRef<HTMLInputElement>(null);
  const [type, setType] = useState("CNIC copy");
  const upload = useAction(async (f: File) => {
    const path = await uploadDocument(`employees/${emp.id}`, f);
    await unwrap(supabase.from("employee_documents").insert({ employee_id: emp.id, doc_type: type, file_name: f.name, file_path: path }));
  }, "Document uploaded");
  const del = useAction(async (d: { id: string; file_path: string }) => {
    await supabase.storage.from("documents").remove([d.file_path]);
    await unwrap(supabase.from("employee_documents").delete().eq("id", d.id));
  }, "Document removed");
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader><DialogTitle>Documents — {emp.full_name}</DialogTitle></DialogHeader>
        {edit && (
          <div className="flex gap-2">
            <Select value={type} onValueChange={setType}>
              <SelectTrigger aria-label="Document type"><SelectValue /></SelectTrigger>
              <SelectContent>{["CNIC copy", "Appointment letter", "Contract", "Educational certificate", "Medical certificate", "Other"].map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
            </Select>
            <input ref={input} type="file" className="hidden" aria-label="Employee document file" onChange={(e) => { const f = e.target.files?.[0]; if (f) upload.mutate(f); e.target.value = ""; }} />
            <Button variant="outline" disabled={upload.isPending} onClick={() => input.current?.click()}><Upload className="size-4" /> Upload</Button>
          </div>
        )}
        <div className="divide-y rounded-md border">
          {docs.map((d) => (
            <div key={d.id} className="flex items-center justify-between gap-2 px-3 py-2 text-sm">
              <div className="min-w-0"><p className="font-medium">{d.doc_type}</p><p className="truncate text-xs text-muted-foreground">{d.file_name}</p></div>
              <div className="flex shrink-0">
                <Button size="sm" variant="ghost" onClick={() => openDocument(d.file_path).catch((e: Error) => toast.error(e.message))}><FileText className="size-4" /> Open</Button>
                {edit && <Button size="icon" variant="ghost" aria-label="Remove document" onClick={() => del.mutate(d)}><Trash2 className="size-4 text-destructive" /></Button>}
              </div>
            </div>
          ))}
          {docs.length === 0 && <p className="p-3 text-sm text-muted-foreground">No documents yet.</p>}
        </div>
      </DialogContent>
    </Dialog>
  );
}
