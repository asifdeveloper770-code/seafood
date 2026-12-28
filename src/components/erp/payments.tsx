import { useState } from "react";
import { Button } from "@/components/ui/button";
import { rpc } from "@/lib/db";
import { amt, n, today } from "@/lib/format";
import { useAction } from "./data";
import { FormDialog } from "./form-dialog";
import { opt, strOpts, useLookups } from "./lookups";
import { supabase, unwrap } from "@/lib/db";

export type InvoiceLite = { id: string; invoice_number: string; total: number; paid: number; currency_code: string; exchange_rate: number; status: string; type: string };

export function PayButton({ inv, label }: { inv: InvoiceLite; label?: string }) {
  const [open, setOpen] = useState(false);
  const lk = useLookups();
  const due = n(inv.total) - n(inv.paid);
  const isSales = inv.type === "Sales";
  const pay = useAction(
    (v: Record<string, unknown>) =>
      isSales
        ? rpc("record_customer_payment", { p_invoice: inv.id, p_amount: v["amount"], p_rate: v["rate"], p_date: v["date"], p_bank: v["bank"], p_method: v["method"], p_reference: v["reference"] })
        : rpc("record_supplier_payment", { p_invoice: inv.id, p_amount: v["amount"], p_date: v["date"], p_bank: v["bank"], p_method: v["method"], p_reference: v["reference"] }),
    isSales ? "Payment received and posted" : "Supplier payment recorded and posted",
  );
  const [rate, setRate] = useState<number | null>(null);
  if (inv.status === "Paid" || inv.status === "Void") return null;
  async function openDialog() {
    if (isSales && inv.currency_code !== "PKR") {
      const r = await unwrap(supabase.from("exchange_rates").select("rate").eq("currency_code", inv.currency_code).order("rate_date", { ascending: false }).limit(1));
      setRate(n(r[0]?.rate) || n(inv.exchange_rate));
    } else setRate(1);
    setOpen(true);
  }
  return (
    <>
      <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); void openDialog(); }}>{label ?? (isSales ? "Receive payment" : "Pay")}</Button>
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title={isSales ? `Receive payment — ${inv.invoice_number}` : `Pay supplier bill — ${inv.invoice_number}`}
        description={`Outstanding: ${inv.currency_code} ${amt(due)}${isSales && inv.currency_code !== "PKR" ? ` · booked at ${inv.exchange_rate} PKR` : ""}`}
        fields={[
          { name: "amount", label: `Amount (${inv.currency_code})`, type: "number", required: true },
          ...(isSales ? [{ name: "rate", label: "Exchange rate on payment date (PKR)", type: "number" as const, required: true, help: "The difference to the invoice rate is posted as realized exchange gain or loss." }] : []),
          { name: "date", label: "Payment date", type: "date", required: true },
          { name: "bank", label: isSales ? "Received into" : "Paid from", type: "select", required: true, options: opt(lk.banks, (b) => b.id, (b) => `${b.name} (${b.currency_code})`) },
          { name: "method", label: "Method", type: "select", options: strOpts(lk.methods.map((m) => m.name)) },
          { name: "reference", label: "Reference" },
        ]}
        initial={{ amount: due, rate: rate ?? 1, date: today(), bank: lk.banks.find((b) => (isSales ? b.currency_code !== "PKR" : b.account_type === "Bank"))?.id ?? "", method: isSales ? "Telegraphic Transfer (TT)" : "Bank Transfer", reference: "" }}
        onSubmit={(v) => pay.mutateAsync(v)}
        submitLabel="Record payment"
      />
    </>
  );
}
