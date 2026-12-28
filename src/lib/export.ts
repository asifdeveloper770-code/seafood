export type ExportColumn = { header: string; value: (row: never) => string | number | null | undefined };

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

type Col<T> = { header: string; value: (row: T) => string | number | null | undefined };

function matrix<T>(cols: Col<T>[], rows: T[]) {
  return rows.map((r) => cols.map((c) => c.value(r) ?? ""));
}

export function exportCsv<T>(name: string, cols: Col<T>[], rows: T[]) {
  const esc = (v: string | number) => {
    const s = String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [cols.map((c) => esc(c.header)).join(","), ...matrix(cols, rows).map((r) => r.map(esc).join(","))];
  downloadBlob(new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8" }), `${name}.csv`);
}

export async function exportXlsx<T>(name: string, cols: Col<T>[], rows: T[]) {
  const { default: writeXlsxFile } = await import("write-excel-file/browser");
  const data = [
    cols.map((c) => ({ value: c.header, fontWeight: "bold" as const })),
    ...matrix(cols, rows).map((r) => r.map((v) => ({ value: v }))),
  ];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const blob: Blob = await (writeXlsxFile as any)(data, { columns: cols.map(() => ({ width: 18 })) }).toBlob();
  downloadBlob(blob, `${name}.xlsx`);
}

export async function exportPdf<T>(title: string, cols: Col<T>[], rows: T[], subtitle?: string) {
  const { jsPDF } = await import("jspdf");
  const { default: autoTable } = await import("jspdf-autotable");
  const doc = new jsPDF({ orientation: cols.length > 6 ? "landscape" : "portrait" });
  doc.setFontSize(14);
  doc.text(title, 14, 16);
  doc.setFontSize(9);
  doc.setTextColor(110);
  doc.text(`SeaTrade ERP · ${subtitle ?? ""} · Generated ${new Date().toLocaleString("en-GB")}`, 14, 22);
  autoTable(doc, {
    startY: 27,
    head: [cols.map((c) => c.header)],
    body: matrix(cols, rows).map((r) => r.map(String)),
    styles: { fontSize: 8 },
    headStyles: { fillColor: [24, 38, 74] },
  });
  doc.save(`${title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.pdf`);
}

export type DocLine = [string, string];
/** A simple branded document (invoice, payslip, statement). */
export async function exportDocumentPdf(opts: {
  title: string;
  number: string;
  company: { name: string; address: string; phone: string; email: string };
  partyTitle: string;
  partyLines: string[];
  meta: DocLine[];
  table: { head: string[]; body: string[][] };
  totals: DocLine[];
  footer?: string;
}) {
  const { jsPDF } = await import("jspdf");
  const { default: autoTable } = await import("jspdf-autotable");
  const doc = new jsPDF();
  doc.setFillColor(24, 38, 74);
  doc.rect(0, 0, 210, 30, "F");
  doc.setTextColor(255);
  doc.setFontSize(15);
  doc.text(opts.company.name, 14, 13);
  doc.setFontSize(8);
  doc.text(`${opts.company.address}  ·  ${opts.company.phone}  ·  ${opts.company.email}`, 14, 21);
  doc.setFontSize(13);
  doc.text(opts.title.toUpperCase(), 196, 13, { align: "right" });
  doc.setFontSize(9);
  doc.text(opts.number, 196, 21, { align: "right" });
  doc.setTextColor(30);
  doc.setFontSize(9);
  doc.text(opts.partyTitle, 14, 42);
  opts.partyLines.forEach((l, i) => doc.text(l, 14, 48 + i * 5));
  opts.meta.forEach(([k, v], i) => {
    doc.setTextColor(110);
    doc.text(k, 130, 42 + i * 5);
    doc.setTextColor(30);
    doc.text(v, 196, 42 + i * 5, { align: "right" });
  });
  const y = Math.max(48 + opts.partyLines.length * 5, 42 + opts.meta.length * 5) + 6;
  autoTable(doc, { startY: y, head: [opts.table.head], body: opts.table.body, styles: { fontSize: 8.5 }, headStyles: { fillColor: [24, 38, 74] } });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let ty = ((doc as any).lastAutoTable?.finalY ?? y + 20) + 8;
  opts.totals.forEach(([k, v]) => {
    doc.text(k, 130, ty);
    doc.text(v, 196, ty, { align: "right" });
    ty += 6;
  });
  if (opts.footer) {
    doc.setTextColor(120);
    doc.setFontSize(8);
    doc.text(opts.footer, 14, 285);
  }
  doc.save(`${opts.number}.pdf`);
}
